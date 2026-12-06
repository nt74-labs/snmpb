// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QMessageBox>
#include <QDate>
#include <QDialog>

#include "mibview.h"
#include "snmpcompat.h"
#include "protectedstore.h"
#include <QFile>
#include <QTemporaryFile>
#include <algorithm>
#include "agent.h"
#include "vbview.h"
#include "snmpengine_snmpplusplus_conv.h"
#include "valueformatter.h"
#include "valueparser.h"
#include "syntaxnames.h"
#include "mibbackend.h"
#include "mibmodule.h"
#include "engineid.h"
#include <snmp_pp/tcp_transport_mapping.h>
#include "querymodels.h"
#include "preferences.h"
#include "mibselection.h"
#include "tablewalk.h"
#include <QSet>
#include <QSocketNotifier>
#include <climits>


// C Callback functions for snmp++

Agent::Agent(Snmpb *snmpb)
{
    s = snmpb;

    trapcount = 1;

    Snmp::socket_startup();  // Initialize socket subsystem

    start_err = "";
    start_result = true;

    // The engine owns the snmp++ wire layer (ADR 0010 stage 1); the
    // request paths still reach the concrete pieces through it until
    // slices 1b-1d move them behind the interface.
    engine = new SnmpB::SnmpPlusPlusEngine(this);
    session = engine->Session();

    // Create the SNMP session object. The transport ladder (try both
    // stacks, fall back per stack) lives in SnmpSession; a stack it had
    // to drop is disabled here for the current run only.
    bool v4 = s->PreferencesObj()->GetEnableIPv4();
    bool v6 = s->PreferencesObj()->GetEnableIPv6();
    start_result = session->Create(v4, v6, &start_err);
    if (!start_result)
        return;
    s->PreferencesObj()->SetEnableIPv4(v4);
    s->PreferencesObj()->SetEnableIPv6(v6);

    // The trap panel's callbacks: the receiver is owned by the session
    // (roadmap 12.4 step 4b), the decoded traps belong to this controller.
    session->Traps()->SetCallbacks(&Agent::TrapNotificationCallback,
                        &Agent::TrapRejectCallback, this);

    QString traperr;
    if (!StartTrapReceiver(&traperr))
        trap_error = traperr;
}

Agent::~Agent()
{
    // First: release the log singleton. The session objects log while they
    // are destroyed (USM/AuthPriv announce their protocols going away), and
    // our AgentLog subclass writes to the Log tab -- which is already gone
    // when these destructors run (the main window outlives nothing here).
    // After cleanup(), DefaultLog::log() falls back to a stdout logger, so
    // teardown logging stays visible and harmless. The later cleanup() call
    // in ~Snmpb is then a no-op.
    DefaultLog::cleanup();

    // The session next: ~SnmpSession tears down the notification sockets
    // (they use the session), then the session -- the snmp++ graph behind
    // it (transport mappings, which close their sockets, the event list,
    // the notify queues) goes with it -- then the v3 message processor,
    // which owns the USM and the security models.
    //
    // Inside ~SnmpSession, before the session dies: ~Snmp answers every
    // still-outstanding request with a SESSION_DESTROYED callback, and the
    // callbacks touch the query view -- already freed, because the main
    // window is gone by the time ~Snmpb runs. Responses have no reader
    delete session;

    // The varbinds form's Ui struct is ours (the dialog itself is parented
    // to the tree and goes with the window).
    delete varbinds;
}

bool Agent::GetStartupResult(QString &err)
{
    err = start_err;
    return start_result;
}

bool Agent::StartTrapReceiver(QString *error)
{
    QVector<UdpAddress> addresses;

    if (s->PreferencesObj()->GetEnableIPv4())
    {
        UdpAddress address("0.0.0.0");
        address.set_port(s->PreferencesObj()->GetTrapPort4());
        addresses.append(address);
    }
    if (s->PreferencesObj()->GetEnableIPv6())
    {
        UdpAddress address("::");
        address.set_port(s->PreferencesObj()->GetTrapPort6());
        addresses.append(address);
    }

    return session->Traps()->Start(addresses, error);
}

void Agent::RestartTrapReceiver()
{
    // Only re-open what was open. Stopping the receiver is how a user hands
    // the port to another tool; changing an unrelated preference afterwards
    // must not take it back behind their back.
    if (IsTrapReceiverEnabled())
    {
        SetTrapReceiverEnabled(true);   // re-opens on the new ports, emits
        return;
    }

    emit TrapReceiverChanged();
}

void Agent::SetTrapReceiverEnabled(bool enabled)
{
    if (!session->Traps())
        return;

    if (!enabled)
    {
        session->Traps()->Stop();
        trap_error.clear();
        emit TrapReceiverChanged();
        return;
    }

    QString error;
    if (StartTrapReceiver(&error))
        trap_error.clear();
    else
        trap_error = error;

    emit TrapReceiverChanged();
}

bool Agent::IsTrapReceiverEnabled() const
{
    return session->Traps() && session->Traps()->IsRunning();
}

QString Agent::GetTrapReceiverStatus() const
{
    if (!session->Traps() || !session->Traps()->IsRunning())
    {
        return trap_error.isEmpty() ? tr("not listening")
                                    : tr("reception disabled: %1").arg(trap_error);
    }
    return tr("listening on %1").arg(session->Traps()->Describe());
}

// Two plain C thunks, because TrapReceiver has no business knowing about Qt
// signals for snmp++ types that are not registered meta-types.
void Agent::TrapNotificationCallback(void *context, SnmpSocket fd, Pdu &pdu,
                                     SnmpTarget &target)
{
    static_cast<Agent *>(context)->AsyncCallbackTrap(SNMP_CLASS_NOTIFICATION,
                                                     pdu, target, fd);
}

void Agent::TrapRejectCallback(void *context, int status,
                               const UdpAddress &from)
{
    static_cast<Agent *>(context)->AddRejectedTrap(status, from);
}

// A notification that arrived but could not be decoded (unknown USM user, bad
// digest, undecodable packet). It is shown in the trap log rather than dropped:
// "nothing arrives" and "arrives and is rejected" look identical otherwise,
// and the difference is the whole answer while debugging traps.
void Agent::AddRejectedTrap(int status, const UdpAddress &from)
{
    if (!s->TrapObj())
        return;

    const QString reason = Snmp::error_msg(status);
    QString empty;

    QStringList values;
    values << QString("%1").arg(trapcount++, 4)
           << QDate::currentDate().toString(Qt::ISODate)
           << QTime::currentTime().toString(Qt::ISODate)
           << QStringLiteral("-")          // no sysUpTime: nothing was decoded
           << tr("Rejected")
           << tr("Rejected")
           << tr("Unknown")
           // Address without the port, like a decoded notification: the port has
           // its own column. A transport failure has no source at all.
           << (from.valid() ? QString::fromLatin1(IpAddress(from).get_printable())
                            : QStringLiteral("-"))
           << (from.valid() ? QString::number(from.get_port())
                            : QStringLiteral("-"));

    Oid noid;
    s->TrapObj()->Add(noid, values, empty, empty, empty, empty, empty,
                      QString(),
                      tr("Notification rejected: %1").arg(reason));
}

void Agent::StartTrapTimer()
{
    // Legacy name from the polled design: notification reception does not go
    // through the session pump at all (see the comment at the top of
    // app/trapreceiver.h), so there is nothing periodic to start. The trap
    // receiver changed its ports just now; re-derive the pump's wake-up
    // sources in case the change touched the session's fd set.
    engine->RearmPump();
}

void Agent::StopTimer()
{
    // Suspends the deadline timer while a modal dialog is up (the automatic
    // MIB-loading prompt emits StopAgentTimer for this). The socket
    // notifiers stay enabled on purpose: a response arriving during the
    // dialog is processed by the next pump instead of waiting for the
    // dialog to close.
    engine->SuspendDeadline();
}

// The snmp++ boot-counter functions answer with one of half a dozen negative
// codes. Printing the number, as 2.0 did, tells a user nothing they can act
// on: -5 is "could not create the file", which is a permissions problem, while
// -1 is "the file has no entry for this installation", which is normal on a
// first run. Name the cause so the message has a remedy.
static QString BootCounterProblem(int status)
{
    switch (status) {
    case SNMPv3_NO_ENTRY_ERROR:
        return Agent::tr("the file has no entry for this installation");
    case SNMPv3_FILEOPEN_ERROR:
        return Agent::tr("the file could not be opened");
    case SNMPv3_TOO_LONG_ERROR:
        return Agent::tr("the stored engine ID is too long");
    case SNMPv3_FILE_ERROR:
        return Agent::tr("the file is damaged");
    case SNMPv3_FILECREATE_ERROR:
        return Agent::tr("the file could not be created (is the directory "
                         "writable?)");
    case SNMPv3_FILERENAME_ERROR:
        return Agent::tr("the new file could not be moved into place");
    default:
        return Agent::tr("status %1").arg(status);
    }
}

void Agent::Init()
{
    int status;

    // The varbinds dialog before any connect that names it as receiver.
    varbinds = new VarbindsDialog(s);
    // Connect some signals
    connect(s->MainUI()->MIBTree, &MibView::WalkFromOid,
            this, &Agent::WalkFrom);
    connect(s->MainUI()->MIBTree, &MibView::GetFromOid,
            this, &Agent::GetFrom);
    connect(s->MainUI()->MIBTree, &MibView::GetFromOidPromptInstance,
            this, &Agent::GetFromPromptInstance);
    connect(s->MainUI()->MIBTree, &MibView::GetFromOidSelectInstance,
            this, &Agent::GetFromSelectInstance);
    connect(s->MainUI()->MIBTree, &MibView::SetFromOid,
            this, &Agent::SetFrom);
    connect(s->MainUI()->MIBTree, &MibView::Stop, this, &Agent::Stop);
    // A listener socket that died mid-reception must not leave the trap
    // panel claiming reception is live: the receiver drops it and says
    // so; log the reason and refresh the status label.
    connect(session->Traps(), &TrapReceiver::ListenerDied, this,
            [this](const QString &where)
    {
        s->MainUI()->LogOutput->appendPlainText(
            tr("Trap reception on %1 stopped: the socket failed "
               "permanently.").arg(where));
        emit TrapReceiverChanged();
    });
    connect(s->MainUI()->MIBTree, &MibView::TableViewFromOid,
            this, &Agent::TableViewFrom);
    connect(s->MainUI()->MIBTree, &MibView::VarbindsFromOid,
            varbinds, &VarbindsDialog::RunFrom);
    connect(s->MainUI()->AgentSettings, &QPushButton::clicked,
            this, &Agent::ShowAgentSettings);
    connect(s->APManagerObj(), &AgentProfileManager::AgentProfileListChanged,
            this, &Agent::AgentProfileListChange);

    // A reload can redefine any object: its syntax, access, description and
    // even its OID. The descriptions already handed to the result model are
    // snapshots, but the cache must not answer with a pre-reload copy.
    connect(s->MibModuleObj(), &MibModule::ModulesChanged, this,
            [this]() { object_details.clear(); });
    connect(this, &Agent::StartWalk,
            s->MainUI()->MIBTree, &MibView::SetWalkInProgress);
    connect(s->MainUI()->actionStop, &QAction::triggered, this, &Agent::Stop);
    connect(s->MainUI()->actionMultipleVarbinds, &QAction::triggered,
            varbinds, &VarbindsDialog::Run);

    // Select the default profile from preferences
    QString cp;
    int prefproto = s->PreferencesObj()->GetCurrentProfile(cp);
    // Fill-in the list of agent profiles from profiles manager
    AgentProfileListChange();
    SelectAgentProfile(&cp, prefproto);
    s->MainUI()->MIBTree->SetCurrentAgentIsV1(
        s->MainUI()->AgentProtoV1->isChecked()?true:false);

    // then connect the signals (order is important)
    // SelectAgentProfile takes (QString*, int) with defaults; the string
    // form reached the nullary elision moc registers, which a plain
    // pointer-to-member cannot express. The lambda reproduces it: drop the
    // combo index, apply the selected profile.
    connect(s->MainUI()->AgentProfile, &QComboBox::currentIndexChanged,
            this, [this](int) { SelectAgentProfile(); });
    connect(s->MainUI()->AgentProtoV1, &QCheckBox::toggled,
            this, &Agent::SelectAgentProto);
    connect(s->MainUI()->AgentProtoV2, &QCheckBox::toggled,
            this, &Agent::SelectAgentProto);
    connect(s->MainUI()->AgentProtoV3, &QCheckBox::toggled,
            this, &Agent::SelectAgentProto);


    // (The pump's wake-up wiring lives in SnmpSession.)
    
    // This installation's SNMPv3 engine identity: generated once, kept
    // in the settings (RFC 3411 wants an engine to retain it across
    // restarts). The boot counter is keyed by the same value, so the
    // counter survives exactly as long as the identity does.
    const QByteArray engineBytes = SnmpBEngineId::LoadOrCreate();
    OctetStr engineId(
        reinterpret_cast<const unsigned char *>(engineBytes.constData()),
        static_cast<unsigned long>(engineBytes.size()));
    unsigned int snmpEngineBoots = 0;

    status = getBootCounter(s->GetBootCounterConfigFile().toLocal8Bit().constData(), 
                            engineId, snmpEngineBoots);
    if ((status != SNMPv3_OK) && (status < SNMPv3_FILEOPEN_ERROR))
    {
        const QString err = tr("The SNMPv3 engine boot counter could not be "
                               "read from %1:\n%2.\n\n"
                               "SNMPv3 requests still work; the counter starts "
                               "from zero, so an agent that remembers this "
                               "client may answer NotInTimeWindow until it is "
                               "relearned.")
                                .arg(s->GetBootCounterConfigFile(),
                                     BootCounterProblem(status));
        s->MainUI()->LogOutput->appendPlainText(err);
        QMessageBox::warning(nullptr, tr("SnmpB"), err, QMessageBox::Ok);
    }
    
    // increase the boot counter
    snmpEngineBoots++;
    
    // save the boot counter
    status = saveBootCounter(s->GetBootCounterConfigFile().toLocal8Bit().constData(), 
                             engineId, snmpEngineBoots);
    if (status != SNMPv3_OK)
    {
        const QString err = tr("The SNMPv3 engine boot counter could not be "
                               "written to %1:\n%2.\n\n"
                               "Fix the permissions of that directory. Without "
                               "the counter, an agent may reject this client's "
                               "requests as replays after a restart.")
                                .arg(s->GetBootCounterConfigFile(),
                                     BootCounterProblem(status));
        s->MainUI()->LogOutput->appendPlainText(err);
        QMessageBox::warning(nullptr, tr("SnmpB"), err, QMessageBox::Ok);
    }
    
    // If _SNMPv3 is enabled we MUST create ONE v3MP object!
    v3MP *v3mp = new v3MP(engineId, snmpEngineBoots, status);
    session->AdoptV3MP(v3mp);
    if (status != SNMPv3_MP_OK)
    {
        const QString err = tr("The SNMPv3 message processing model could not "
                               "be created: %1.\n\n"
                               "SNMPv1 and v2c are unaffected; SNMPv3 requests "
                               "will fail until this is fixed.")
                                .arg(Snmp::error_msg(status));
        s->MainUI()->LogOutput->appendPlainText(err);
        QMessageBox::warning(nullptr, tr("SnmpB"), err, QMessageBox::Ok);
    }
    
    // Snmp was constructed in the Agent constructor, before this engine
    // existed, so it holds no v3MP. Without this the first v3 request
    // dereferences a null engine (v3MP::get_security_model) and the process
    // dies; v2c never looks at the pointer, which is why it went unnoticed.
    Sess()->set_mpv3(v3mp);

    // The v3MP creates a USM object, get the pointer to it
    USM *usm = session->GetUSMObj();
    
    // Load the USM users from a file, if any. The stored file may be an
    // encrypted envelope, which load_users cannot read: materialize it into
    // a temporary plaintext file first (protectedstore.h).
    {
        QTemporaryFile plain;
        QString plainPath;
        switch (ProtectedStore::MaterializeForRead(
                    s->GetUsmUsersConfigFile(), UsmCredentialPurpose,
                    &plain, &plainPath))
        {
        case ProtectedStore::Read::PlainPath:
            if (QFile::exists(plainPath))
            {
                const int loaded =
                    usm->load_users(plainPath.toLocal8Bit().constData());
                if (loaded != SNMPv3_USM_OK)
                    s->MainUI()->LogOutput->appendPlainText(
                        tr("The USM user file %1 could not be loaded "
                           "(%2). SNMPv3 requests will fail with Unknown "
                           "SecurityName until the users are re-entered.")
                            .arg(plainPath).arg(loaded));
                // A pre-envelope plaintext file upgrades on this start
                // (see the agent-profile loader for the same rule).
                ProtectedStore::Publish(plainPath,
                                        s->GetUsmUsersConfigFile(),
                                        UsmCredentialPurpose);
            }
            break;
        case ProtectedStore::Read::TempPath:
        {
            const int loaded =
                usm->load_users(plainPath.toLocal8Bit().constData());
            if (loaded != SNMPv3_USM_OK)
                s->MainUI()->LogOutput->appendPlainText(
                    tr("The USM user file %1 could not be loaded (%2). "
                       "SNMPv3 requests will fail with Unknown "
                       "SecurityName until the users are re-entered.")
                        .arg(plainPath).arg(loaded));
            break;
        }
        case ProtectedStore::Read::Undecryptable:
            // Moved aside and warned about by MaterializeForRead; start
            // with no USM users, like a fresh install.
            break;
        case ProtectedStore::Read::StoreUnavailable:
            // The store that holds the envelope's key cannot be reached --
            // a locked keyring, a refused prompt. The file is intact and
            // untouched; start with no USM users and write nothing, so the
            // next start on a working keyring finds the users again
            // (protectedstore.h refuses the downgrade).
            break;
        }
    }

    // Bound the engine-ID discovery cache explicitly instead of living with
    // the library default (50 000 entries): a GUI debugger talks to a handful
    // of agents, not a fleet. The USM time table holds entries that
    // *unauthenticated* received messages create during engine discovery, and
    // the limit is what stops an unauthenticated peer from growing it without
    // bound (the library's own header cites CWE-770). Entries for engines
    // that sent an authenticated message are never evicted by the limit, so
    // tightening it cannot break an agent we actually talk to. The v3MP
    // engine-ID table (the other growth surface, for RESPONSE/REPORT engine
    // IDs) has the same kind of knob, but its member is private in this
    // snmp++ version and only add_to_engine_id_table() is exposed, so its
    // default of 50 000 stands -- an upstream note, not app-fixable.
    usm->set_max_discovered_engine_ids(1024);
}

void Agent::ShowAgentSettings()
{
     s->APManagerObj()->SetSelectedAgent(s->MainUI()->AgentProfile->currentText()); 
     s->APManagerObj()->Execute();
}

void Agent::AgentProfileListChange()
{
    int prefproto = -1;
    if (s->MainUI()->AgentProtoV1->isChecked()) prefproto = 0;
    else if (s->MainUI()->AgentProtoV2->isChecked()) prefproto = 1;
    else if (s->MainUI()->AgentProtoV3->isChecked()) prefproto = 2;

    QString cap = s->MainUI()->AgentProfile->currentText();
    s->MainUI()->AgentProfile->clear();
    s->MainUI()->AgentProfile->addItems(s->APManagerObj()->GetAgentsList());
    if (cap.isEmpty() == false)
    {
        int idx = s->MainUI()->AgentProfile->findText(cap);
        s->MainUI()->AgentProfile->setCurrentIndex(idx>0?idx:0);
        if (idx < 0) prefproto = -1;
    }
    else
        prefproto = -1;

    SelectAgentProfile(nullptr, prefproto);
}

void Agent::SelectAgentProto()
{
    int prefproto = -1;
    if (s->MainUI()->AgentProtoV1->isChecked()) prefproto = 0;
    else if (s->MainUI()->AgentProtoV2->isChecked()) prefproto = 1;
    else if (s->MainUI()->AgentProtoV3->isChecked()) prefproto = 2;

    s->MainUI()->MIBTree->SetCurrentAgentIsV1(prefproto==0?true:false);

    SelectAgentProfile(nullptr, prefproto);
}

void Agent::SelectAgentProfile(QString *prefprofile, int prefproto)
{
    // GetAgentProfile takes the QString name as-is. The old
    // prefprofile->toLatin1() encoded it Latin-1, which QString then
    // decoded as UTF-8, and it mixed QByteArray and QString in one
    // ternary.
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (prefprofile?*prefprofile:
                         s->MainUI()->AgentProfile->currentText());
    if (ap)
    {
        bool v1,v2,v3;
        int selectedproto = -1;
        ap->GetSupportedProtocol(&v1, &v2, &v3);

        s->MainUI()->AgentProtoV1->setEnabled(v1);
        s->MainUI()->AgentProtoV2->setEnabled(v2);
        s->MainUI()->AgentProtoV3->setEnabled(v3);

        if ((prefproto == 0) && v1)
        {
            s->MainUI()->AgentProtoV1->setChecked(true);
            selectedproto = 0;
        }
        else 
        if ((prefproto == 1) && v2)
        {
            s->MainUI()->AgentProtoV2->setChecked(true);
            selectedproto = 1;
        }
        else
        if ((prefproto == 2) && v3)
        {
            s->MainUI()->AgentProtoV3->setChecked(true);
            selectedproto = 2;
        }
        else
        if (v1)
        {
            s->MainUI()->AgentProtoV1->setChecked(true);
            selectedproto = 0;
        }
        else
        if (v2)
        {
            s->MainUI()->AgentProtoV2->setChecked(true);
            selectedproto = 1;
        }
        else
        if (v3)
        {
            s->MainUI()->AgentProtoV3->setChecked(true);
            selectedproto = 2;
        }

        if (prefprofile)
        {
            // The agent profile is loaded from the preference file, 
            // update the combobox
            int index = s->MainUI()->AgentProfile->findText(*prefprofile);
            s->MainUI()->AgentProfile->setCurrentIndex(index);
            s->PreferencesObj()->SaveCurrentProfile(*prefprofile, prefproto);
        }
        else
        {
            // The agent is selected by the user, save it in the preference file
            QString selectedprofile = s->MainUI()->AgentProfile->currentText();
            s->PreferencesObj()->SaveCurrentProfile(selectedprofile, selectedproto);
        }
    }
    else
    {
        s->MainUI()->AgentProtoV1->setEnabled(false);
        s->MainUI()->AgentProtoV2->setEnabled(false);
        s->MainUI()->AgentProtoV3->setEnabled(false);
    }
}

// The operation contexts are owned by the Agent's list; the callbacks
// borrow. A context lives until its own callback ends the operation --
// for a walk that is the page whose scope check or EndOfMibView closes
// it, for a query the single response. A new operation appends its own
// entry; it never resets what an older one still owns.
OperationContext *Agent::NewOperation(const Request &req, int iswalk)
{
    ops.push_back(std::make_unique<OperationContext>(this));
    OperationContext *ctx = ops.back().get();
    ctx->iswalk = iswalk;
    ctx->root = req.oid;
    ctx->timeout = req.timeout;
    ctx->retries = req.retries;
    return ctx;
}

void Agent::EndOperation(OperationContext *ctx)
{
    for (auto it = ops.begin(); it != ops.end(); ++it)
        if (it->get() == ctx)
        {
            ops.erase(it);
            return;
        }
}

int Agent::Setup(const QString& oid, Request *req, const QVector<Vb> *vbs)
{
    if (!Sess())
        return -1;

    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    if (!ap)
        return -1;

    // The protocol the radio buttons select; the profile only records what
    // the agent supports.
    int proto = version1;
    if (s->MainUI()->AgentProtoV3->isChecked())
        proto = version3;
    else if (s->MainUI()->AgentProtoV2->isChecked())
        proto = version2c;

    QString error;
    const bool ok = SetupForProfile(ap, proto, oid, vbs, req, &error);
    if (!ok && !error.isEmpty())
    {
        // The interactive paths keep the modal report the user just asked
        // for; background callers (the polls) read `error` instead.
        QMessageBox::warning(nullptr, tr("SnmpB"), error, QMessageBox::Ok);
    }
    return ok ? 0 : -1;
}

// The UI-free core of every request setup: one profile, one protocol
// version, one OID. Everything that can go wrong lands in `error` as a
// cause-first sentence -- no dialogs, because the caller may be a timer
// driven poll that must never block the GUI on a dead agent.
bool Agent::SetupForProfile(AgentProfile *ap, int proto, const QString &oid,
                            const QVector<Vb> *vbs, Request *req,
                            QString *error)
{
    if (!Sess())
    {
        *error = tr("The SNMP session is not ready. Check the startup "
                    "message in the Log tab.");
        return false;
    }

    // The OID text is the user's field, and every request path funnels
    // through here: reject an unusable one before any PDU is built, with
    // the cause named, instead of sending a zero-length-OID PDU and
    // failing inside the library. With explicit varbinds the OID text is
    // not what goes on the wire (ConfigPduFromSettings skips it).
    if (vbs == nullptr || vbs->isEmpty())
    {
        const QString oid_error = SnmpBValueParser::ValidateOid(oid);
        if (!oid_error.isEmpty())
        {
            *error = tr("The OID of this request is not valid: %1")
                         .arg(oid_error);
            return false;
        }
    }

    // Create an address object from the entered values. The address type
    // selects the snmp++ transport mapping: UdpAddress picks the datagram
    // mapping, TcpAddress the RFC 3430 client mapping (ADR 0006). Nothing
    // above this point -- PDU building, the query view, the table view --
    // needs to know which one is in use.
    QString address_str(ap->GetAddress() + "/" + ap->GetPort());
    const QByteArray address_bytes = address_str.toLatin1();

    UdpAddress udp_address;
    TcpAddress tcp_address;
    TlsAddress tls_address;
    Address *address = nullptr;
    if (ap->UsesTls())
    {
        // TLSTM carries SNMPv3 with the Transport Security Model (RFC 5591).
        // A v1/v2c TLS request is not a thing the protocol defines, so say so
        // instead of sending a message the agent will discard.
        if (proto != version3)
        {
            *error = tr("The TLS profile \"%1\" requires SNMPv3 (TSM). "
                        "Select SNMPv3 for this agent.").arg(ap->GetName());
            return false;
        }
        tls_address = TlsAddress(address_bytes.constData());
        address = &tls_address;
    }
    else if (ap->UsesTcp())
    {
        tcp_address = TcpAddress(address_bytes.constData());
        address = &tcp_address;
    }
    else
    {
        udp_address = UdpAddress(address_bytes.constData());
        address = &udp_address;
    }

    // check if the address is valid
    // One problem here: if a hostname is entered, a blocking DNS lookup
    // is done by the address object.
    if (!address->valid())
    {
        *error = tr("Invalid address or DNS name: %1").arg(ap->GetAddress());
        return false;
    }

    if (ap->UsesTls())
    {
        QString tls_error;
        if (!ConfigureTls(ap, &tls_error))
        {
            *error = tr("The TLS settings of profile \"%1\" cannot be "
                        "used: %2").arg(ap->GetName(), tls_error);
            return false;
        }
    }

    ConfigureTransport(ap, *address);

    Pdu *raw_pdu = new Pdu();
    std::unique_ptr<Pdu> pdu(raw_pdu);

    // The target type follows the protocol version: v3 speaks USM to a
    // UTarget, v1/v2c community to a CTarget. Both flavours are held
    // through the base, so any failure below frees whichever was built.
    std::unique_ptr<SnmpTarget> target;

    if (proto == version3)
    {
        // For SNMPv3 we need a UTarget object
        target.reset(new UTarget(*address));

        ConfigTargetFromSettings(version3, target.get(), ap);
        ConfigPduFromSettings(version3, oid, raw_pdu, ap, vbs);
    }
    else
    {
        // For SNMPv1/v2c we need a CTarget
        target.reset(new CTarget(*address));

        if (proto == version2c)
        {
            ConfigTargetFromSettings(version2c, target.get(), ap);
            ConfigPduFromSettings(version2c, oid, raw_pdu, ap, vbs);
        }
        else
        {
            ConfigTargetFromSettings(version1, target.get(), ap);
            ConfigPduFromSettings(version1, oid, raw_pdu, ap, vbs);
        }
    }

    if (ap->UsesTls())
    {
        QString tls_error;
        if (!EnsureTlsContext(ap, *address, raw_pdu, &tls_error))
        {
            *error = tr("Could not establish the TLS context of profile "
                        "\"%1\": %2").arg(ap->GetName(), tls_error);
            // Nothing has been handed to the caller: the locals above own
            // both objects, so failing here frees them by construction.
            return false;
        }
    }

    // Success: transfer ownership to the caller's handle. Every failure
    // above returned without writing `req`, so its members stayed null.
    // The request carries everything an operation needs later -- the OID
    // it addresses and the budget the profile gave it (12.4 step 2) --
    // and writes no Agent member: the controller mirrors the budget into
    // old request_timeout/request_retries until step 3 hands each
    // operation its own context.
    req->oid = Oid(oid.toLatin1().constData());
    req->timeout = qMax(1, ap->GetTimeout());
    req->retries = qMax(0, ap->GetRetries());
    req->target = std::move(target);
    req->pdu = std::move(pdu);

    return true;
}

bool Agent::TlsProfileSelected() const
{
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->AgentProfile->currentText());
    return ap && ap->UsesTls();
}

void Agent::NoteTransportFailure(int status)
{
    // snmp++ keeps a failed stream connection in its transport mapping: the
    // TLSTM object holds the dead socket and every later request writes into
    // it again, so one dropped TLS connection would otherwise end TLS for
    // the rest of the session -- and re-selecting the profile would not
    // help, because the mapping install short-circuits on unchanged
    // settings. Dropping the mappings here makes the NEXT request rebuild
    // them and reconnect. Only stream transports are affected; UDP has no
    // connection to lose.
    switch (status)
    {
    case SNMP_CLASS_TL_FAILED:
    case SNMP_CLASS_TL_UNSUPPORTED:
    case SNMP_CLASS_TL_IN_USE:
    case SNMP_CLASS_TL_ACCESS_DENIED:
        break;
    default:
        return;
    }
    if (!Sess() || !TlsProfileSelected())
        return;
    // The dead TLS socket was watched by a notifier; the engine drops the
    // mappings and re-arms the pump (this is a failure path -- no send
    // follows that would re-derive the fd set).
    engine->ResetTlsMappings();
    tls_engine_ids.clear();
}

void Agent::NoteTransportFailureEvent(SnmpB::EngineEvent event)
{
    // The same reset NoteTransportFailure performs, keyed on the
    // neutral delivery event: a dead TLS mapping must not end TLS for
    // the rest of the session. Only stream transports are affected;
    // UDP has no connection to lose.
    switch (event)
    {
    case SnmpB::EngineEvent::TransportFailure:
    case SnmpB::EngineEvent::TransportUnsupported:
    case SnmpB::EngineEvent::TransportInUse:
    case SnmpB::EngineEvent::TransportAccessDenied:
        break;
    default:
        return;
    }
    if (!Sess() || !TlsProfileSelected())
        return;
    engine->ResetTlsMappings();
    tls_engine_ids.clear();
}

void Agent::ReportSendFailure(QueryResultModel *results, const char *request,
                              int status)
{
    NoteTransportFailure(status);
    results->setStatus(tr("Could not send the %1 request: %2")
                           .arg(QLatin1String(request), ErrorText(status)), true);
}

void Agent::ReportSendFailure(QueryResultModel *results, const char *request,
                              const QString &detail)
{
    results->setStatus(tr("Could not send the %1 request: %2")
                           .arg(QLatin1String(request), detail), true);
}

bool Agent::WalkIsSingleObject(const QString &oid)
{
    // A scalar's instance and a table cell are leaves: the agent's next object
    // is already outside the subtree, so GETNEXT returns nothing and the user
    // gets an empty table for a node that plainly has a value. snmpwalk and the
    // reference browsers answer such a request with the object itself; so does
    // this, and the status line says why.
    //
    // "Unknown to the MIB" is not the same thing: the agent may still have the
    // object, so that case is left to the walk, which explains itself when the
    // first response leaves the subtree.
    Oid id(oid.toLatin1().constData());
    const MibNodeInfo *node = GetNodeFromOid(id);
    if (!node)
        return false;
    if ((node->Kind() != MibKind::Scalar) && (node->Kind() != MibKind::Column))
        return false;

    return !MibInstanceSuffix(node, QString::fromLatin1(id.get_printable()))
                .isEmpty();
}

void Agent::WalkTls(const QString &oid)
{
    Request req;
    if (Setup(oid, &req) < 0)
        return;

    // The wire side: bind the engine to the same target the request
    // carries (stage 1b-ii-3; the adapter owns the construction from
    // here).
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(oid, &target, &bind_error))
        return;

    QueryResultModel *results = s->MainUI()->Query->results();
    results->beginRun(tr("Query started"));

    if (WalkIsSingleObject(oid))
    {
        OperationContext *ctx = NewOperation(req);

        // One blocking GET through the seam; the reply renders through
        // the neutral body.
        SnmpB::EnginePdu request;
        request.type = SnmpB::EnginePduType::Get;
        SnmpB::EngineVb request_vb;
        request_vb.oid = oid;
        request.vbs.push_back(std::move(request_vb));

        SnmpB::EnginePdu response;
        QString status_text;
        const SnmpB::EngineStatus status =
            engine->SendBlocking(request, &response, &status_text);
        // The blocking-call convention (see SendRequest): an answer comes
        // back as EngineStatus::Answered - the engine has already folded
        // the REPORT and out-of-range MP/USM cases into the other states.
        if (status == SnmpB::EngineStatus::Answered)
        {
            AsyncCallbackEngine(SnmpB::EngineEvent::Response, response,
                                QString(), ctx);
            // The callback may have found a real failure (a REPORT, an empty
            // response, a PDU error-status); do not paper over it with the
            // explanation.
            if (!results->statusIsError())
                results->setStatus(tr("Finished: 1 request(s), 1 object(s) — a "
                                      "single object with nothing below it, so "
                                      "GET was used."));
        }
        else if (response.type == SnmpB::EnginePduType::Report)
        {
            results->setStatus(VbReportReason(response), true);
            EndOperation(ctx);
        }
        else
        {
            ReportSendFailure(results, "GET", status_text);
            EndOperation(ctx);
        }
    }


    // The synchronous page loop owns its context: each page is rendered
    // through the callback, which must not free it (see own), and the
    // counters accumulate here across pages for the final summary.
    OperationContext *ctx = NewOperation(req);
    ctx->own = false;
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->AgentProfile->currentText());
    ctx->nonrepeaters = ap ? ap->GetNonRepeaters() : 0;
    ctx->maxrepetitions = ap ? ap->GetMaxRepetitions() : 10;
    MibModule::AutomaticLoadingPolicy policy = s->MibModuleObj()->LoadingPolicy();
    s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::None);

    stop = false;
    emit StartWalk(true);

    // The walk's root is what this operation asked for (12.4 step 3): the
    // old `theoid` member was last written by whatever ran before.
    const Oid root = req.oid;
    int total_requests = 0;
    int total_objects = 0;

    // Every page must advance past the OID it was seeded with: the
    // re-seed at the loop's end otherwise repeats one identical request
    // forever, and this walk runs on the GUI thread, so Stop cannot
    // reach it.
    Oid walk_seed(root);
    while (!stop)
    while (!stop)
    {
        // One blocking page through the seam: the seed, the page
        // budget.
        SnmpB::EnginePdu request;
        request.type = SnmpB::EnginePduType::GetBulk;
        request.nonrepeaters = ctx->nonrepeaters;
        request.maxrepetitions = ctx->maxrepetitions;
        SnmpB::EngineVb seed_vb;
        seed_vb.oid = QString::fromLatin1(walk_seed.get_printable());
        request.vbs.push_back(std::move(seed_vb));

        SnmpB::EnginePdu response;
        QString status_text;
        const SnmpB::EngineStatus status =
            engine->SendBlocking(request, &response, &status_text);
        // Blocking sends answer with EngineStatus::Answered when the
        // agent's reply came back (0..18, the engine has folded the
        // REPORT and USM-positive cases into the other states already).
        if (status != SnmpB::EngineStatus::Answered)
        {
            ReportSendFailure(results, "next GETBULK", status_text);
            break;
        }

        if (response.errorStatus)
        {
            results->setStatus(Snmp::error_msg(response.errorStatus), true);
            break;
        }
        const int count = static_cast<int>(response.vbs.size());
        if (count == 0)
        {
            results->setStatus(tr("The response contained no variable bindings"),
                               true);
            break;
        }
        QString last_oid;
        int inScope = 0;
        for (int i = 0; i < count; i++)
        {
            const SnmpB::EngineVb &vb = response.vbs[i];
            if (vb.syntax == sNMP_SYNTAX_ENDOFMIBVIEW)
                break;
            Oid current(vb.oid.toLatin1().constData());
            // GETBULK is lexicographic: once an OID leaves the subtree, so
            // has the walk -- and every vb after that one does too.
            if (current.nCompare(root.len(), root))
                break;
            last_oid = vb.oid;
            inScope++;
        }

        // The page that ends the walk usually carries in-scope rows ahead
        // of the vb that left the subtree or ended the view; rendering only
        // whole pages dropped them. Trim the tail and render the prefix
        // through the same neutral body the async path uses. The page's
        // counters are read back after the callback returns (the caller
        // owns this context, see own) and accumulate into the loop's
        // totals for the final summary.
        if (inScope > 0)
        {
            SnmpB::EnginePdu page;
            page.type = SnmpB::EnginePduType::Response;
            page.vbs.assign(response.vbs.begin(),
                            response.vbs.begin() + inScope);
            ctx->requests = 0;
            ctx->objects = 0;
            AsyncCallbackEngine(SnmpB::EngineEvent::Response, page,
                                QString(), ctx);
            total_requests += ctx->requests;
            total_objects += ctx->objects;
        }

        if (inScope < count)
            break;

        Oid next_seed(last_oid.toLatin1().constData());
        if (!(walk_seed < next_seed))
        {
            results->setStatus(
                tr("OID not increasing: the walk stopped at %1")
                    .arg(next_seed.get_printable()), true);
            break;
        }
        walk_seed = next_seed;
    }

    const QString summary = stop
        ? tr("Stopped after %1 request(s), %2 object(s)")
              .arg(total_requests).arg(total_objects)
        : tr("Finished: %1 request(s), %2 object(s)")
              .arg(total_requests).arg(total_objects);
    // The error paths above have already said what went wrong (a send
    // failure, a PDU error); the summary must not paper over those.
    if (!results->statusIsError())
        results->setStatus(summary, false);

    s->MibModuleObj()->SetLoadingPolicy(policy);
    EndOperation(ctx);
    emit StartWalk(false);
}

void Agent::ConfigureTransport(AgentProfile *ap, const Address &target)
{
    if (!Sess() || (!ap->UsesTcp() && !ap->UsesTls()))
        return;

    // The session owns one stream mapping per bound address family. Give the
    // one this target uses a connect bound no longer than the profile's
    // timeout: without it a filtered port holds the GUI thread for the
    // kernel's SYN timeout, with it the
    // request fails with a transport error inside the user's own timeout.
    const unsigned int milliseconds =
        static_cast<unsigned int>(qMax(1, ap->GetTimeout())) * 1000u;
    const Address::addr_type type =
        ap->UsesTls() ? Address::type_tls : Address::type_tcp;

    const std::vector<TransportMapping *> &mappings =
        Sess()->get_transport_mappings();
    for (TransportMapping *mapping : mappings)
    {
        if (mapping && (mapping->get_addr_type() == type) &&
            (mapping->get_address().get_ip_version() ==
             target.get_ip_version()))
        {
            if (TcpTransportMapping *tcp =
                    dynamic_cast<TcpTransportMapping *>(mapping))
            {
                snmpb::SetConnectTimeout(tcp, milliseconds);
                // Same stall protection for the data direction: a peer
                // that accepts and then sends nothing must not hold the
                // GUI thread past the profile's budget (patch 0011).
                snmpb::SetReceiveTimeout(tcp, milliseconds);
            }
            else if (TLSTM *tls = dynamic_cast<TLSTM *>(mapping))
                tls->set_connect_timeout(milliseconds);
        }
    }
}

bool Agent::ConfigureTls(AgentProfile *ap, QString *error)
{
    // The implementation lives on the engine (stage 1b-ii-1): the
    // mappings it installs are the ones its Open() drives.
    return engine->EnsureTlsMappings(TlsSettings::FromProfile(ap),
                                     ap->GetTimeout(), error);
}

QString Agent::TlsLastError() const
{
    if (!Sess())
        return QString();
    for (TransportMapping *mapping : Sess()->get_transport_mappings())
    {
        if (!mapping || mapping->get_addr_type() != Address::type_tls)
            continue;
        if (TLSTM *tls = dynamic_cast<TLSTM *>(mapping))
        {
            const std::string &reason = tls->get_last_error();
            if (!reason.empty())
                return QString::fromStdString(reason);
        }
    }
    return QString();
}

QString Agent::ErrorText(int status) const
{
    QString text = Snmp::error_msg(status);
    if ((status == SNMP_CLASS_TL_FAILED) ||
        (status == SNMP_CLASS_TL_UNSUPPORTED) ||
        status == SNMP_CLASS_TIMEOUT)
    {
        const QString detail = TlsLastError();
        if (!detail.isEmpty() && !text.contains(detail))
            text += QStringLiteral(" — ") + detail;
    }
    return text;
}

bool Agent::DiscoverTlsEngineId(AgentProfile *ap, const Address &target,
                                QByteArray *engineId, QString *error)
{
    // RFC 5591 has no authoritative engine ID and no discovery of its own.
    // RFC 5343 is the interoperable way to learn it: send a GET of
    // snmpEngineID.0 with the well-known localEngineID as contextEngineID.
    // snmp++ fills that value when the PDU's contextEngineID is empty.
    Pdu discovery;
    Vb vb;
    vb.set_oid("1.3.6.1.6.3.10.2.1.1.0");
    discovery += vb;
    discovery.set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);

    UTarget probe(target);
    probe.set_version(version3);
    probe.set_retry(0);
    // Discovery is one small round trip; never hold the window for the full
    // profile timeout when the agent does not answer it.
    probe.set_timeout(qMin(qMax(1, ap->GetTimeout()), 2) * 100);
    probe.set_security_model(SNMP_SECURITY_MODEL_TSM);
    probe.set_security_name(ap->GetTlsSecName().toUtf8().constData());

    const int status = Sess()->get(discovery, probe);
    if (status != SNMP_CLASS_SUCCESS)
    {
        // A generic timeout is ambiguous: the connection may never have come
        // up (wrong port, firewall, TLS alert swallowed) or it may have come up
        // and the agent simply does not answer snmpEngineID.0. Both need an
        // answer, and the manual override fixes the second one, so the message
        // names both possibilities instead of guessing.
        if (status == SNMP_CLASS_TIMEOUT)
        {
            *error = tr("The agent at %1:%2 did not answer the RFC 5343 "
                        "engine-ID request:\n%3\n\n"
                        "Either the TLS connection never came up, or it did and "
                        "the agent does not answer snmpEngineID.0. Check that the "
                        "agent serves TLS on that port, and that it trusts this "
                        "client certificate; if both hold, enter the agent's "
                        "engine ID in the profile's SNMPv3 context field.")
                         .arg(ap->GetAddress())
                         .arg(ap->GetPort())
                         .arg(ErrorText(status));
            return false;
        }

        // Anything else is a transport verdict about the connection itself.
        *error = tr("The TLS connection to %1:%2 failed before the engine ID "
                    "exchange:\n%3\n\nCheck that the agent accepts TLS on that "
                    "port, and that it trusts this client certificate.")
                     .arg(ap->GetAddress())
                     .arg(ap->GetPort())
                     .arg(ErrorText(status));
        return false;
    }
    if (discovery.get_vb_count() < 1)
    {
        *error = tr("The agent's engine ID reply contained no varbind.\n\n"
                    "Enter the agent's engine ID in the profile's SNMPv3 "
                    "context field.");
        return false;
    }

    Vb reply;
    discovery.get_vb(reply, 0);
    Oid oid;
    reply.get_oid(oid);
    if (oid != Oid("1.3.6.1.6.3.10.2.1.1.0"))
    {
        *error = tr("The agent answered the engine ID request with %1.\n\n"
                    "Enter the agent's engine ID in the profile's SNMPv3 "
                    "context field.")
                     .arg(QString::fromLatin1(oid.get_printable()));
        return false;
    }

    OctetStr value;
    reply.get_value(value);
    if (value.len() == 0)
    {
        *error = tr("The agent returned an empty engine ID.\n\n"
                    "Enter the agent's engine ID in the profile's SNMPv3 "
                    "context field.");
        return false;
    }
    *engineId = QByteArray(reinterpret_cast<const char *>(value.data()),
                           static_cast<int>(value.len()));
    return true;
}

bool Agent::EnsureTlsContext(AgentProfile *ap, const Address &target, Pdu *pdu,
                             QString *error)
{
    // An explicit context engine ID is an advanced override (the profile's
    // SNMPv3 context field); trust it and skip discovery.
    if (!ap->GetContextEngineID().trimmed().isEmpty())
        return true;

    const QString key = QStringLiteral("%1/%2")
                            .arg(ap->GetAddress(), ap->GetPort());
    QByteArray engineId = tls_engine_ids.value(key);
    if (engineId.isEmpty())
    {
        if (!DiscoverTlsEngineId(ap, target, &engineId, error))
            return false;
        tls_engine_ids.insert(key, engineId);
    }

    OctetStr value(reinterpret_cast<const unsigned char *>(engineId.constData()),
                   static_cast<unsigned long>(engineId.size()));
    pdu->set_context_engine_id(value);
    return true;
}

void Agent::ConfigTargetFromSettings(snmp_version v, SnmpTarget *t, 
                                     AgentProfile *ap)
{
    if (v == version3)
    {
        UTarget *utarget = (UTarget *)t;
        if (ap->UsesTls())
        {
            // RFC 5591: the certificate, not a USM user, is the identity.
            utarget->set_security_model(SNMP_SECURITY_MODEL_TSM);
            utarget->set_security_name(ap->GetTlsSecName().toUtf8().constData());
        }
        else
        {
            utarget->set_security_model(SNMP_SECURITY_MODEL_USM);
            utarget->set_security_name(ap->GetSecName().toUtf8().constData());
        }
    }
    else if ((v == version1) || (v == version2c))
    {
        CTarget *ctarget = (CTarget *)t;
        // set the community
        // Communities and security names go on the wire as UTF-8
        // bytes: RFC 3411's SnmpAdminString (the framework's type
        // for these identifiers) is UTF-8, and byte-exactness
        // means an operator typing the same string into a UTF-8
        // agent config matches. The RFC 3584 byte bound is
        // enforced where the profile is edited (AgentProfile::SetComm).
        ctarget->set_readcommunity( ap->GetReadComm().toUtf8().constData());
        ctarget->set_writecommunity( ap->GetWriteComm().toUtf8().constData());
    }

    // Set the version
    t->set_version(v);

    // Set retries and timeout values
    t->set_retry(ap->GetRetries());
    t->set_timeout(100 * ap->GetTimeout());
}

Oid Agent::ConfigPduFromSettings(snmp_version v, const QString& oid,
                                 Pdu *p, AgentProfile *ap,
                                 const QVector<Vb> *vbs)
{
    Vb vb;
    Oid oidobj(oid.toLatin1().data());

    if (vbs != nullptr && !vbs->isEmpty())
    {
        p->clear();
        p->set_vblist(vbs->data(), vbs->size());
    }
    else
    {
        // Set the Oid part of the Vb & add it to pdu
        vb.set_oid(oidobj);
        p->clear();
        *p += vb;
    }

    if (v == version3)
    {
        // set the security level to use
        if (ap->UsesTls())
        {
            // TLS provides authentication and privacy; asking for less would
            // make the agent's TSM reject the message (RFC 5591 §4.2.1).
            p->set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);
        }
        else if (ap->GetSecLevel() == 0/*"noAuthNoPriv"*/)
            p->set_security_level(SNMP_SECURITY_LEVEL_NOAUTH_NOPRIV);
        else if (ap->GetSecLevel() == 1/*"authNoPriv"*/)
            p->set_security_level(SNMP_SECURITY_LEVEL_AUTH_NOPRIV);
        else
            p->set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);

        // Not needed, as snmp++ will set it, if the user does not set it
        p->set_context_name(ap->GetContextName().toUtf8().constData());
        // The profile stores the context engine ID as hex text (the same
        // way the app's own engine ID and the TLS discovery result are
        // shown); the wire wants the decoded octets, like the TLS path.
        // A value that is not clean hex (a profile from before the
        // boundary validation) decodes to nothing and discovery fills it.
        const QByteArray ctx_engine_id = QByteArray::fromHex(
            ap->GetContextEngineID().toLatin1());
        if (!ctx_engine_id.isEmpty())
            p->set_context_engine_id(OctetStr(
                reinterpret_cast<const unsigned char *>(
                    ctx_engine_id.constData()),
                static_cast<unsigned long>(ctx_engine_id.size())));
    }

    return oidobj;
}

// The event-driven pump moved into SnmpSession (roadmap 12.4 step 4b):
// it only touches session state. Agent calls engine->RearmPump() after
// every send and callback, exactly where PumpEvents() used to be called.

// Rendered value/name layer, shared with the trap log, the MIB selection
// dialog and the panels: the bodies live in vbview.cpp, widget-free and
// unit-tested (roadmap 12.4 step 1). The wrappers keep every caller
// unchanged.
ValueFormatting::View Agent::GetValueView(const MibNodeInfo *node, Vb *vb)
{
    return VbValueView(node, vb);
}

QString Agent::GetPrintableValue(const MibNodeInfo *node, Vb *vb)
{
    return VbPrintableValue(node, vb);
}

// One synchronous GET for the watch list. The table walk already does
// synchronous round trips on this thread, so one more blocking request for
// a handful of pinned values is the same trade the table view made: simple,
// ordered, and no second event loop to keep alive.
Agent::SingleResult Agent::GetSingleValue(const QString &oid,
                                          ValueFormatting::View *view,
                                          QString *error)
{
    SnmpB::EngineTarget target;

    if (!SetupSingleUi(oid, &target, error))
    {
        // The setup reported the concrete cause (address, TLS material)
        // in its own dialog; the row still needs a status naming what did
        // not happen.
        *error = tr("The request was not built: the current agent profile "
                    "cannot be used (see the message just shown).");
        return SingleResult::RequestFailed;
    }

    return SingleGet(target, oid, view, error);
}

// One synchronous GET against a *named* agent profile, independent of what
// the Remote SNMP Agent box currently shows. This is what a poll is: an
// autonomous monitor that keeps asking its own agents while the user works
// somewhere else, so the profile comes from the poll's definition and the
// protocol from what the profile itself supports (v3, then v2c, then v1).
// No dialogs -- a timer driven caller reports failures in its status cells.
Agent::SingleResult Agent::GetSingleValueForProfile(const QString &profile,
                                                    const QString &oid,
                                                    ValueFormatting::View *view,
                                                    QString *error)
{
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile(profile);
    if (!ap)
    {
        *error = tr("The agent profile \"%1\" no longer exists. Re-add it "
                    "or remove this series from the poll.").arg(profile);
        return SingleResult::RequestFailed;
    }

    // The profile's own protocol support, most secure first — but v3 only
    // when the profile can actually name a USM user: a v3 request without a
    // security name is noise the engine rejects ("Unknown SecurityName"),
    // which is exactly what a profile with the v3 box ticked and no user
    // configured would otherwise produce every tick.
    bool v1 = false, v2 = false, v3 = false;
    ap->GetSupportedProtocol(&v1, &v2, &v3);
    if (v3 && ap->GetSecName().trimmed().isEmpty())
        v3 = false;
    const int proto = v3 ? version3 : (v2 ? version2c : version1);

    SnmpB::EngineTarget target;
    if (!SetupSingle(ap, proto, oid, &target, error))
        return SingleResult::RequestFailed;

    return SingleGet(target, oid, view, error);
}

// The setup half the single-GET paths share, split like Setup and
// SetupForProfile: the Ui form derives the current profile and protocol
// and keeps the modal report the interactive paths expect; the core
// validates, maps the profile onto the engine-neutral target and binds
// the engine (stage 1b-ii-1). No dialogs in the core, because the caller
// may be a timer driven poll that must never block the GUI on a dead
// agent.
bool Agent::SetupSingleUi(const QString &oid, SnmpB::EngineTarget *target,
                          QString *error)
{
    if (!Sess())
        return false;

    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    if (!ap)
        return false;

    // The protocol the radio buttons select; the profile only records what
    // the agent supports.
    int proto = version1;
    if (s->MainUI()->AgentProtoV3->isChecked())
        proto = version3;
    else if (s->MainUI()->AgentProtoV2->isChecked())
        proto = version2c;

    if (!SetupSingle(ap, proto, oid, target, error))
    {
        if (!error->isEmpty())
        {
            // The interactive paths keep the modal report the user just
            // asked for; background callers (the polls) read `error`
            // instead.
            QMessageBox::warning(nullptr, tr("SnmpB"), *error,
                                 QMessageBox::Ok);
        }
        return false;
    }
    return true;
}

bool Agent::SetupSingle(AgentProfile *ap, int proto, const QString &oid,
                        SnmpB::EngineTarget *target, QString *error)
{
    // The OID text is the user's field: reject an unusable one before any
    // request is built, with the cause named.
    const QString oid_error = SnmpBValueParser::ValidateOid(oid);
    if (!oid_error.isEmpty())
    {
        *error = tr("The OID of this request is not valid: %1")
                     .arg(oid_error);
        return false;
    }

    // A v1/v2c TLS request is not a thing the protocol defines, so say so
    // instead of sending a message the agent will discard.
    if (ap->UsesTls() && proto != version3)
    {
        *error = tr("The TLS profile \"%1\" requires SNMPv3 (TSM). "
                    "Select SNMPv3 for this agent.").arg(ap->GetName());
        return false;
    }

    // The profile mapped onto the engine-neutral target: the wire fields
    // only, the adapter builds its own objects from them.
    target->addressText = ap->GetAddress() + "/" + ap->GetPort();
    target->version = (proto == version3) ? SnmpB::EngineVersion::V3
                      : ((proto == version2c) ? SnmpB::EngineVersion::V2c
                                              : SnmpB::EngineVersion::V1);
    target->readCommunity = ap->GetReadComm();
    target->writeCommunity = ap->GetWriteComm();
    target->securityName = ap->GetSecName();
    target->securityLevel = ap->GetSecLevel();
    target->contextName = ap->GetContextName();
    target->contextEngineId = QByteArray::fromHex(
        ap->GetContextEngineID().toLatin1());
    target->timeout = ap->GetTimeout();
    target->retries = ap->GetRetries();
    target->transport =
        ap->UsesTls() ? SnmpB::EngineTarget::Transport::Tls
        : (ap->UsesTcp() ? SnmpB::EngineTarget::Transport::Tcp
                         : SnmpB::EngineTarget::Transport::Udp);
    target->tls = TlsSettings::FromProfile(ap);

    // The TLS material is checked with the profile's name in the
    // sentence, as SetupForProfile reported it; the adapter re-validates
    // inside Open (idempotent).
    if (target->transport == SnmpB::EngineTarget::Transport::Tls)
    {
        QString tls_error;
        if (!target->tls.Validate(&tls_error))
        {
            *error = tr("The TLS settings of profile \"%1\" cannot be "
                        "used: %2").arg(ap->GetName(), tls_error);
            return false;
        }
    }

    if (!engine->Open(*target, error))
        return false;
    return true;
}

// The request/response half shared by both single-GET paths above: one
// blocking round trip through the engine, then classify the failure and
// render the answer through the formatter the result table uses.
Agent::SingleResult Agent::SingleGet(const SnmpB::EngineTarget &target,
                                     const QString &oid,
                                     ValueFormatting::View *view,
                                     QString *error)
{
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::Get;
    SnmpB::EngineVb request_vb;
    request_vb.oid = oid;
    request.vbs.push_back(request_vb);

    SnmpB::EnginePdu response;
    QString status_text;
    const SnmpB::EngineStatus status =
        engine->SendBlocking(request, &response, &status_text);

    if (status != SnmpB::EngineStatus::Answered)
    {
        *error = tr("The agent did not answer: %1").arg(status_text);
        return SingleResult::RequestFailed;
    }

    // A REPORT PDU is no answer (see Answered) -- polls and watches read
    // through here, so a v3 REPORT must not look like a successful probe.
    if (response.type == SnmpB::EnginePduType::Report)
    {
        *error = VbReportReason(response);
        return SingleResult::RequestFailed;
    }

    if (response.errorStatus != SNMP_ERROR_SUCCESS)
    {
        *error = tr("The agent refused the request: %1")
                     .arg(Snmp::error_msg(response.errorStatus));
        return SingleResult::AgentRefused;
    }

    if (response.vbs.empty())
    {
        // An answered PDU without varbinds renders an empty text cell,
        // as the old default-varbind path did.
        view->kind = ValueFormatting::Kind::Text;
        return SingleResult::Answered;
    }

    const SnmpB::EngineVb &vb = response.vbs[0];
    switch (vb.syntax)
    {
    case sNMP_SYNTAX_NOSUCHOBJECT:
        *error = tr("No Such Object");
        return SingleResult::AgentRefused;
    case sNMP_SYNTAX_NOSUCHINSTANCE:
        *error = tr("No Such Instance");
        return SingleResult::AgentRefused;
    case sNMP_SYNTAX_ENDOFMIBVIEW:
        *error = tr("End of MIB View");
        return SingleResult::AgentRefused;
    default:
        break;
    }

    Oid wire_oid(vb.oid.toLatin1().constData());
    *view = VbValueView(VbNodeFromOid(wire_oid), vb);
    return SingleResult::Answered;
}
// Longest-prefix MIB lookup: an instance OID resolves to the object that
// defines it.
const MibNodeInfo *Agent::GetNodeFromOid(Oid &oid)
{
    return VbNodeFromOid(oid);
}

// Answer an INFORM from the socket the request arrived on, with the
// response a notification receiver owes the sender (RFC 3417). It also
// runs for INFORMs that arrive before the trap window exists: the
// sender holds retransmission timers that read silence as a timeout,
// whether or not a receiver has a window to log the message in.
//
// Answer from the arrival socket. Snmp::response() would not: in snmp++
// 4.0.x its fd argument is unused and the reply leaves from the
// session's own socket, which the originator discards as coming from
// the wrong port -- the inform then "times out" even though we answered.
int Agent::AnswerInform(SnmpSocket fd, Pdu &pdu, SnmpTarget &target)
{
    // Copy the PDU object to feed back in the response
    Pdu ipdu = pdu;
    TimeTicks ts;
    pdu.get_notify_timestamp(ts);
    Vb t(Oid("1.3.6.1.2.1.1.3.0"));
    t.set_value(ts);
    Oid id;
    pdu.get_notify_id(id);
    Vb d(Oid("1.3.6.1.6.3.1.1.4.1.0"));
    d.set_value(id);
    ipdu.trim(pdu.get_vb_count()); // Remove all varbinds first
    ipdu += t; ipdu += d;
    for (int i=0; i < pdu.get_vb_count(); i++)
        ipdu += pdu[i];

    return session->Traps()->Reply(fd, ipdu, target);
}

void Agent::AsyncCallbackTrap(int reason, Pdu &pdu, SnmpTarget &target,
                              SnmpSocket fd)
{
    // The sockets are open before the trap window exists (see the comment in
    // Snmpb::Snmpb), and the Qt event loop runs inside the startup dialogs, so
    // a notification can arrive here first. Traps are dropped: the log has
    // nowhere to put them yet. An INFORM is not dropped -- it demands a
    // response (RFC 3417), and the sender's retransmission timers read
    // silence as a timeout -- so it is answered from here, window or not.
    if (!s->TrapObj())
    {
        if ((reason == SNMP_CLASS_NOTIFICATION) &&
            (pdu.get_type() == sNMP_PDU_INFORM) && !pdu.get_error_status())
            AnswerInform(fd, pdu, target);
        return;
    }

    Vb vb;
    GenAddress addr;
    TimeTicks ts;
    Oid id;
    int status = 0;
                
    // Bad message type or if there's an error in the pdu, bail out ...
    if ((reason != SNMP_CLASS_NOTIFICATION) || pdu.get_error_status())
        return;
    
    // Create string objects and collect info below
    QString no, date, time, timestamp, nottype, 
            msgtype, version, agtaddr, agtport, 
            community, seclevel, ctxname, ctxid, msgid;
    
    target.get_address(addr);
    // A v1 trap names the sending agent inside the PDU. The UDP source is
    // only the last hop -- a forwarder or a NAT shows itself there, not
    // the agent -- so the PDU's word wins whenever it carries one.
    QString enterprise;
    if (pdu.get_type() == sNMP_PDU_V1TRAP)
    {
        GenAddress v1agent;
        if (pdu.get_v1_trap_address(v1agent))
            addr = v1agent;
        Oid ent;
        if (pdu.get_notify_enterprise(ent))
            enterprise = QString::fromLatin1(ent.get_printable());
    }

    IpAddress agent(addr);
    UdpAddress agentUDP(addr);
    
    no = QString("%1").arg(trapcount, 4);
    date = QDate::currentDate().toString(Qt::ISODate);
    time = QTime::currentTime().toString(Qt::ISODate);  
    pdu.get_notify_timestamp(ts);
    timestamp = ts.get_printable();
  
    pdu.get_notify_id(id);
    const MibNodeInfo *node = GetNodeFromOid(id);
    if (node)
        nottype = MibNameWithInstance(node,
                                      QString::fromLatin1(id.get_printable()));
    else
        nottype = id.get_printable();
      
    switch(pdu.get_type())
    {
    case sNMP_PDU_V1TRAP:
        msgtype = "Trap(v1)";
        break;
    case sNMP_PDU_TRAP:
        msgtype = "Trap(v2)";
        break;
    case sNMP_PDU_INFORM:
        msgtype = "Inform";
        break;
    case sNMP_PDU_REPORT:
        msgtype = "Report";
        break;
    default:
        msgtype = "Unknown";
        break;
    }
  
    switch(target.get_version())
    {
    case version1:
        version = "SNMPv1";
        break;
    case version2c:
        version = "SNMPv2c";
        break;
    case version3:
        version = "SNMPv3";
        // SNMPv3 carries notifications in the v2 PDU format; "Trap(v2)" beside
        // an SNMPv3 version column reads like a protocol mix-up.
        if (msgtype == "Trap(v2)")
            msgtype = "Trap";
        break;
    default:
        version = "Unknown";
        break;
    }
    
    const char *add = agent.get_printable();
    const char *name;

    if ((s->PreferencesObj()->GetShowAgentName() == true) &&
        ((name = agent.friendly_name(status)) != nullptr) &&
        (strlen(name) != 0))
        agtaddr = QString("%1/%2").arg(name).arg(add);
    else
        agtaddr = add;
    
    agtport = QString("%1").arg(agentUDP.get_port());
            
    if (target.get_type() == SnmpTarget::type_ctarget)
    {
        community = ((CTarget*)&target)->get_readcommunity();
    }
    else
    {
        ctxname = pdu.get_context_name().get_printable();
        ctxid = pdu.get_context_engine_id().get_printable();
        msgid = QString::number(pdu.get_message_id());
        switch(pdu.get_security_level())
        {
            case SNMP_SECURITY_LEVEL_NOAUTH_NOPRIV:
                seclevel = "NoAuthNoPriv";
            break;
            case SNMP_SECURITY_LEVEL_AUTH_NOPRIV:
                seclevel = "AuthNoPriv";
            break;
            case SNMP_SECURITY_LEVEL_AUTH_PRIV:
                seclevel = "AuthPriv";
            break;
            default:
                seclevel = "Unknown";
        }
    }

    // Add the trap ...
    QStringList values;
    values << no << date << time << timestamp << nottype 
           << msgtype << version << agtaddr << agtport;
    TrapItem *ti = s->TrapObj()->Add(id, values, community, seclevel, 
                                     ctxname, ctxid, msgid, enterprise);
 
    // Now, loop thru all varbinds and extract info ...
    for (int i=0; i < pdu.get_vb_count(); i++)
    {
        pdu.get_vb(vb, i);
        ti->AddVarBind(vb);
    }
  
    // If its an inform, we have to reply ...
    if (pdu.get_type() == sNMP_PDU_INFORM)
    {
        const int reply = AnswerInform(fd, pdu, target);
        if (reply != SNMP_CLASS_SUCCESS)
            ti->SetError(tr("INFORM not answered: %1").arg(Snmp::error_msg(reply)));
    }

    trapcount++;
}

// Turns one varbind into a result row. The MIB work (finding the defining
// module, loading it when this OID came from a subtree that was not loaded
// yet, naming the type) stays here: the models hold finished strings and know
// nothing about agents or MIBs.
// The framing stays here so the strings keep the Agent translation
// context; the body lives in vbview.cpp (roadmap 12.4 step 1).
QString Agent::ReportReason(Pdu &pdu) const
{
    return VbReportReason(pdu);
}

bool Agent::RejectReportPdu(Pdu &pdu, QueryResultModel *results)
{
    if (pdu.get_type() != sNMP_PDU_REPORT)
        return false;

    results->setStatus(ReportReason(pdu), true);
    return true;
}

// See the declaration in agent.h for why a REPORT and an out-of-range
// status both count as "no answer".
bool Agent::Answered(int status, const Pdu &pdu)
{
    if (pdu.get_type() == sNMP_PDU_REPORT)
        return false;
    // 0 = success; 1..18 = the response PDU's error-status, which snmp++'s
    // blocking calls return as the call status (uxsnmp.cpp). Anything
    // above that is an snmp++ MP/USM code (e.g. SNMPv3_USM_ERROR 1401+),
    // not something an agent sent.
    return status >= SNMP_CLASS_SUCCESS && status <= 18;
}

QueryResultEntry Agent::MakeResultEntry(Vb &vb, const QString &errorText)
{
    QueryResultEntry entry;

    Oid oid;
    vb.get_oid(oid);

    const QString oidString = QString::fromLatin1(vb.get_printable_oid());
    entry.oid = QueryResultModel::normalizeOid(oidString);

    if (!errorText.isEmpty())
    {
        entry.status = errorText;
        return entry;
    }

    entry.type = SyntaxNames::Label(vb.get_syntax());
    entry.wireType = entry.type;
    entry.syntax = vb.get_syntax();

    // Keep the octets as sent. The table shows the rendered text; the row
    // inspector can show the same value as a hex dump, which is the only way to
    // answer "did the agent send UTF-8, Latin-1, or something with a trailing
    // NUL?" without guessing from the text.
    switch (vb.get_syntax())
    {
    case sNMP_SYNTAX_OCTETS:
    case sNMP_SYNTAX_OPAQUE:
    case sNMP_SYNTAX_IPADDR:
    {
        // One buffer, static: a walk calls this for every varbind and the
        // largest legal SNMP value is the UDP payload, not more than this.
        static unsigned char raw[65535];
        unsigned long len = 0;

        if ((vb.get_value(raw, len, sizeof(raw)) == SNMP_CLASS_SUCCESS) &&
            (len > 0))
            entry.raw = QByteArray(reinterpret_cast<const char *>(raw),
                                   static_cast<int>(len));
        break;
    }
    default:
        break;
    }

    const MibNodeInfo *node = nullptr;

    // A walk can leave the loaded tree; each round either loads the module that
    // explains the OID or ends the loop. The counter only guards against a
    // backend that reports success without learning anything.
    for (int attempt = 0; attempt < 8; attempt++)
    {
        node = GetNodeFromOid(oid);

        if (!node)
        {
            const QString module =
                s->MibModuleObj()->LoadBestModule(oid.get_printable());
            if (module.isEmpty())
                break;

            s->MainUI()->Query->results()->setStatus(tr("Loading %1…").arg(module));
            continue;
        }

        // Only a whole-sub-identifier suffix is an instance of this node; a
        // partial match means the defining module is still missing.
        if (MibInstanceSuffix(node, oidString) != QLatin1String(".0"))
        {
            const QString module =
                s->MibModuleObj()->LoadBestModule(oid.get_printable());
            if (!module.isEmpty())
            {
                s->MainUI()->Query->results()->setStatus(tr("Loading %1…").arg(module));
                continue;
            }
        }

        // A value that is itself an OID is only readable once its target is
        // known.
        const MibTypeInfo *type = node->Type();
        if (type && (type->BaseType() == MibBaseType::ObjectIdentifier))
        {
            Oid value_oid;
            vb.get_value(value_oid);

            const QString module =
                s->MibModuleObj()->LoadBestModule(value_oid.get_printable());
            if (!module.isEmpty())
            {
                s->MainUI()->Query->results()->setStatus(tr("Loading %1…").arg(module));
                continue;
            }
        }

        break;
    }

    if (!node)
    {
        entry.value = QString::fromLatin1(vb.get_printable_value());
        return entry;
    }

    entry.name = MibNameWithInstance(node, oidString);
    entry.objectOid = node->OidString();

    // The object half of the inspector. Cached by object OID because a walk
    // asks for the same column once per row; QString sharing makes every copy
    // after the first one a pointer assignment, not a DESCRIPTION per row.
    const QString objectOid = node->OidString();
    auto cached = object_details.constFind(objectOid);
    if (cached == object_details.constEnd())
        cached = object_details.insert(objectOid, DescribeNode(node, Mib()));
    entry.object = cached.value();

    // A cell knows its table only by walking up the MIB: column -> row ->
    // table. The row inspector uses it to offer Table View for a cell, which
    // is the row a user actually clicked.
    switch (node->Kind())
    {
    case MibKind::Column:
    {
        const MibNodeInfo *row = Mib()->Parent(node);
        const MibNodeInfo *table = row ? Mib()->Parent(row) : nullptr;

        if (table && (table->Kind() == MibKind::Table))
            entry.tableOid = table->OidString();
        break;
    }
    case MibKind::Row:
    {
        const MibNodeInfo *table = Mib()->Parent(node);

        if (table && (table->Kind() == MibKind::Table))
            entry.tableOid = table->OidString();
        break;
    }
    default:
        break;
    }

    // The textual convention is what a user recognizes ("DisplayString",
    // "InterfaceIndex"); the wire syntax from above stays only when the MIB
    // has no name for the type.
    const MibTypeInfo *type = node->Type();
    if (type && !type->Name().isEmpty())
        entry.type = type->Name();

    // One rendering, kept whole: the cell takes the pretty line, the
    // tooltip and the inspector take the rest.
    const ValueFormatting::View view = GetValueView(node, &vb);
    entry.value = view.pretty;
    entry.valueFull = view.full;
    entry.valueRaw = view.raw;
    entry.unit = view.unit;
    entry.detail = view.detail;
    entry.valueKind = static_cast<int>(view.kind);

    return entry;
}

// The neutral form: the same row assembly, reading the converted
// varbind. The snmp++ form converts and delegates; this one is what
// the engine-delivered replies run through.
QueryResultEntry Agent::MakeResultEntry(const SnmpB::EngineVb &evb,
                                        const QString &errorText)
{
    QueryResultEntry entry;

    Oid oid(evb.oid.toLatin1().constData());

    const QString oidString = evb.oid;
    entry.oid = QueryResultModel::normalizeOid(oidString);

    if (!errorText.isEmpty())
    {
        entry.status = errorText;
        return entry;
    }

    entry.type = SyntaxNames::Label(evb.syntax);
    entry.wireType = entry.type;
    entry.syntax = evb.syntax;

    // Keep the octets as sent. The table shows the rendered text; the row
    // inspector can show the same value as a hex dump, which is the only way to
    // answer "did the agent send UTF-8, Latin-1, or something with a trailing
    // NUL?" without guessing from the text. The conversion already capped
    // and carried the octets, OPAQUE and IPADDR alike.
    switch (evb.syntax)
    {
    case sNMP_SYNTAX_OCTETS:
    case sNMP_SYNTAX_OPAQUE:
    case sNMP_SYNTAX_IPADDR:
        entry.raw = evb.bytes;
        break;
    default:
        break;
    }

    const MibNodeInfo *node = nullptr;

    // A walk can leave the loaded tree; each round either loads the module that
    // explains the OID or ends the loop. The counter only guards against a
    // backend that reports success without learning anything.
    for (int attempt = 0; attempt < 8; attempt++)
    {
        node = GetNodeFromOid(oid);

        if (!node)
        {
            const QString module =
                s->MibModuleObj()->LoadBestModule(oidString);
            if (module.isEmpty())
                break;

            s->MainUI()->Query->results()->setStatus(tr("Loading %1…").arg(module));
            continue;
        }

        // Only a whole-sub-identifier suffix is an instance of this node; a
        // partial match means the defining module is still missing.
        if (MibInstanceSuffix(node, oidString) != QLatin1String(".0"))
        {
            const QString module =
                s->MibModuleObj()->LoadBestModule(oidString);
            if (!module.isEmpty())
            {
                s->MainUI()->Query->results()->setStatus(tr("Loading %1…").arg(module));
                continue;
            }
        }

        // A value that is itself an OID is only readable once its target is
        // known.
        const MibTypeInfo *type = node->Type();
        if (type && (type->BaseType() == MibBaseType::ObjectIdentifier))
        {
            // The value's OID, joined from the neutral components.
            QString value_oid_string;
            for (int i = 0; i < evb.oidValue.size(); i++)
            {
                if (i)
                    value_oid_string += QLatin1Char('.');
                value_oid_string += QString::number(evb.oidValue.at(i));
            }

            const QString module =
                s->MibModuleObj()->LoadBestModule(value_oid_string);
            if (!module.isEmpty())
            {
                s->MainUI()->Query->results()->setStatus(tr("Loading %1…").arg(module));
                continue;
            }
        }

        break;
    }

    if (!node)
    {
        entry.value = evb.printable;
        return entry;
    }

    entry.name = MibNameWithInstance(node, oidString);
    entry.objectOid = node->OidString();

    // The object half of the inspector. Cached by object OID because a walk
    // asks for the same column once per row; QString sharing makes every copy
    // after the first one a pointer assignment, not a DESCRIPTION per row.
    const QString objectOid = node->OidString();
    auto cached = object_details.constFind(objectOid);
    if (cached == object_details.constEnd())
        cached = object_details.insert(objectOid, DescribeNode(node, Mib()));
    entry.object = cached.value();

    // A cell knows its table only by walking up the MIB: column -> row ->
    // table. The row inspector uses it to offer Table View for a cell, which
    // is the row a user actually clicked.
    switch (node->Kind())
    {
    case MibKind::Column:
    {
        const MibNodeInfo *row = Mib()->Parent(node);
        const MibNodeInfo *table = row ? Mib()->Parent(row) : nullptr;

        if (table && (table->Kind() == MibKind::Table))
            entry.tableOid = table->OidString();
        break;
    }
    case MibKind::Row:
    {
        const MibNodeInfo *table = Mib()->Parent(node);

        if (table && (table->Kind() == MibKind::Table))
            entry.tableOid = table->OidString();
        break;
    }
    default:
        break;
    }

    // The textual convention is what a user recognizes ("DisplayString",
    // "InterfaceIndex"); the wire syntax from above stays only when the MIB
    // has no name for the type.
    const MibTypeInfo *type = node->Type();
    if (type && !type->Name().isEmpty())
        entry.type = type->Name();

    // One rendering, kept whole: the cell takes the pretty line, the
    // tooltip and the inspector take the rest.
    const ValueFormatting::View view = VbValueView(node, evb);
    entry.value = view.pretty;
    entry.valueFull = view.full;
    entry.valueRaw = view.raw;
    entry.unit = view.unit;
    entry.detail = view.detail;
    entry.valueKind = static_cast<int>(view.kind);

    return entry;
}

// The printable form of the agent a request went to, for the timeout
// wording: snmp++ renders UDP targets as "udp:127.0.0.1/161".
static QString TimeoutLabel(const SnmpTarget &target)
{
    GenAddress address;
    if (!target.get_address(address) || !address.valid())
        return QStringLiteral("the agent");
    return QString::fromLatin1(address.get_printable());
}

Agent::ResponseGate Agent::GateResponse(Pdu &pdu, QueryResultModel *results,
                                        int reason, int iswalk,
                                        SnmpTarget &target,
                                        const OperationContext &ctx)
{
    ResponseGate gate;

    switch(reason)
    {
    case SNMP_CLASS_NOTIFICATION:
    case SNMP_CLASS_ASYNC_RESPONSE:
    case SNMP_CLASS_SESSION_DESTROYED:
        break;
    case SNMP_CLASS_TIMEOUT:
        // The budget is part of the diagnosis: "no response in 3s x 2
        // retries" and "no response in 30s" are different problems. The
        // target label names which agent stayed silent -- with several
        // profiles, the wrong one being obvious is half the answer.
        results->setStatus(
            tr("Timeout: no response from %1 after %2s x %3 retries")
                .arg(TimeoutLabel(target))
                .arg(ctx.timeout)
                .arg(ctx.retries), true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    case SNMP_CLASS_TL_FAILED:
    case SNMP_CLASS_TL_UNSUPPORTED:
    case SNMP_CLASS_TL_IN_USE:
    case SNMP_CLASS_TL_ACCESS_DENIED:
        // A TCP connection that cannot be opened or that the peer closed.
        // Saying "no response received" here would blame the agent's protocol
        // handling for what is a transport failure. The dead TLS mapping is
        // dropped, so the next request reconnects (NoteTransportFailure).
        NoteTransportFailure(reason);
        results->setStatus(tr("Transport error: %1")
                               .arg(ErrorText(reason)), true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    default:
        results->setStatus(tr("No response received: %1")
                               .arg(ErrorText(reason)), true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    }

    if (RejectReportPdu(pdu, results))
    {
        gate.exit = ResponseGate::Cleanup;
        return gate;
    }

    // Look at the error status of the Pdu
    gate.pdu_error = pdu.get_error_status();

    if (gate.pdu_error)
    {
        if (iswalk && (gate.pdu_error == SNMP_ERROR_NO_SUCH_NAME))
        {
            gate.exit = ResponseGate::End;
            return gate;
        }

        gate.pdu_index = pdu.get_error_index();
        // An indexed error is still an answer: the render loop annotates
        // the varbind it names (and ends there), and the varbinds before
        // it are the agent's real answers. The old code hid those behind
        // a skipped start_index while counting them anyway -- the summary
        // reported rows that were never drawn.
        if (gate.pdu_index <= 0)
        {
            results->setStatus(Snmp::error_msg(gate.pdu_error), true);
            gate.exit = ResponseGate::Cleanup;
            return gate;
        }
    }

    // The Pdu must contain at least one Vb
    if (pdu.get_vb_count() == 0)
    {
        results->setStatus(tr("The response contained no variable bindings"),
                           true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    }

    return gate;
}

// The neutral gate, for replies delivered through the engine seam: the
// same classification and wording as GateResponse, keyed on the neutral
// delivery event and reading the converted PDU. The engine's own
// failure wording arrives in `detail`.
Agent::ResponseGate Agent::GateResponseEngine(SnmpB::EngineEvent event,
                                              const SnmpB::EnginePdu &pdu,
                                              const QString &detail,
                                              QueryResultModel *results,
                                              const OperationContext &ctx)
{
    ResponseGate gate;

    switch (event)
    {
    case SnmpB::EngineEvent::Response:
    case SnmpB::EngineEvent::Notification:
    case SnmpB::EngineEvent::SessionDestroyed:
        break;
    case SnmpB::EngineEvent::Timeout:
        // The budget is part of the diagnosis: "no response in 3s x 2
        // retries" and "no response in 30s" are different problems. The
        // target label names which agent stayed silent -- with several
        // profiles, the wrong one being obvious is half the answer.
        results->setStatus(
            tr("Timeout: no response from %1 after %2s x %3 retries")
                .arg(engine->TargetLabel())
                .arg(ctx.timeout)
                .arg(ctx.retries), true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    case SnmpB::EngineEvent::TransportFailure:
    case SnmpB::EngineEvent::TransportUnsupported:
    case SnmpB::EngineEvent::TransportInUse:
    case SnmpB::EngineEvent::TransportAccessDenied:
        // A TCP connection that cannot be opened or that the peer closed.
        // Saying "no response received" here would blame the agent's protocol
        // handling for what is a transport failure. The dead TLS mapping is
        // dropped, so the next request reconnects (NoteTransportFailure).
        NoteTransportFailureEvent(event);
        results->setStatus(tr("Transport error: %1").arg(detail), true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    case SnmpB::EngineEvent::Failure:
        results->setStatus(tr("No response received: %1").arg(detail), true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    }

    // A v3 REPORT is not an answer.
    if (pdu.type == SnmpB::EnginePduType::Report)
    {
        results->setStatus(VbReportReason(pdu), true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    }

    // Look at the error status of the PDU
    gate.pdu_error = pdu.errorStatus;

    if (gate.pdu_error)
    {
        if (ctx.iswalk && (gate.pdu_error == SNMP_ERROR_NO_SUCH_NAME))
        {
            gate.exit = ResponseGate::End;
            return gate;
        }

        gate.pdu_index = pdu.errorIndex;
        // An indexed error is still an answer: the render loop annotates
        // the varbind it names (and ends there), and the varbinds before
        // it are the agent's real answers. The old code hid those behind
        // a skipped start_index while counting them anyway -- the summary
        // reported rows that were never drawn.
        if (gate.pdu_index <= 0)
        {
            results->setStatus(Snmp::error_msg(gate.pdu_error), true);
            gate.exit = ResponseGate::Cleanup;
            return gate;
        }
    }

    // The PDU must contain at least one varbind
    if (pdu.vbs.empty())
    {
        results->setStatus(tr("The response contained no variable bindings"),
                           true);
        gate.exit = ResponseGate::Cleanup;
        return gate;
    }

    return gate;
}

void Agent::AsyncCallback(int reason, Pdu &pdu,
                          SnmpTarget &target, OperationContext *ctx)
{
    if (engine->ShuttingDown())
        return;

    // The legacy callers (the walk, the TLS render, the table walk)
    // deliver snmp++ shapes; convert once and run the neutral body.
    const SnmpB::EngineEvent event =
        SnmpB::SnmpPlusPlusEngine::EventFromReason(reason);
    QString detail;
    if (event != SnmpB::EngineEvent::Response &&
        event != SnmpB::EngineEvent::Notification)
        detail = ErrorText(reason);

    const bool reissue =
        AsyncCallbackEngine(event, SnmpB::ToEnginePdu(pdu), detail, ctx);
    if (!reissue)
        return;

    // The walk continuation moved behind the seam (stage 1b-ii-3a): no
    // legacy caller delivers walk pages any more. The TLS render - the
    // only remaining legacy path - never continues.
}

// The SET renderer, neutral form (stage 1b-ii-3): the same loop and
// wording as AsyncCallbackSet, for replies delivered through the
// engine seam.
void Agent::AsyncCallbackSetEngine(SnmpB::EngineEvent event,
                                   const SnmpB::EnginePdu &pdu,
                                   const QString &detail,
                                   OperationContext *ctx)
{
    if (engine->ShuttingDown())
        return;
    QueryResultModel *results = s->MainUI()->Query->results();
    int vb_error = 0;
    int z = 0;
    QString last_error;

    int start_index = 0;
    int pdu_error = 0;
    int pdu_index = 0;
    // iswalk is 0, so the gate cannot answer End.
    const ResponseGate gate =
        GateResponseEngine(event, pdu, detail, results, *ctx);
    if (gate.exit != ResponseGate::Proceed)
        goto cleanup;
    start_index = gate.start_index;
    pdu_error = gate.pdu_error;
    pdu_index = gate.pdu_index;

    for ( z=start_index; z < (int)pdu.vbs.size(); z++)
    {
        const SnmpB::EngineVb &vb = pdu.vbs[z];

        vb_error = vb.syntax;

        if (vb_error == sNMP_SYNTAX_ENDOFMIBVIEW)
            break;

        if ((vb_error != sNMP_SYNTAX_NOSUCHOBJECT) &&
            (vb_error != sNMP_SYNTAX_NOSUCHINSTANCE))
            vb_error = 0;

        ctx->objects++;

        if (pdu_error && (z+1 == pdu_index))
            last_error = Snmp::error_msg(pdu_error);
        else if (vb_error == sNMP_SYNTAX_NOSUCHOBJECT)
            last_error = tr("No Such Object");
        else if (vb_error == sNMP_SYNTAX_NOSUCHINSTANCE)
            last_error = tr("No Such Instance");

        results->appendEntry(MakeResultEntry(vb, last_error));

        if (!last_error.isEmpty())
            break;
    }

    if (last_error.isEmpty())
        results->setStatus(tr("Set finished: %1 object(s)").arg(ctx->objects));
    else
        results->setStatus(tr("Set failed: %1").arg(last_error), true);

cleanup:
    CleanupOperation(ctx);
}
// The neutral body every response callback runs through (stage
// 1b-ii-2): the reply is already converted into the engine-neutral
// shape and the failure wording the engine chose is in `detail`.
// Returns true when a walk must issue its next page - the snmp++
// caller reissues, the engine path never continues.
bool Agent::AsyncCallbackEngine(SnmpB::EngineEvent event,
                                const SnmpB::EnginePdu &pdu,
                                const QString &detail,
                                OperationContext *ctx)
{
    QueryResultModel *results = s->MainUI()->Query->results();
    int vb_error = 0;
    int z = 0;
    // Set when a walk's first response leaves the subtree: names what the
    // agent does have and fills the "0 object(s)" summary (see the end label).
    QString walk_empty_note;

    int start_index = 0;
    int pdu_error = 0;
    int pdu_index = 0;
    const ResponseGate gate =
        GateResponseEngine(event, pdu, detail, results, *ctx);
    if (gate.exit == ResponseGate::End)
        goto end;
    if (gate.exit != ResponseGate::Proceed)
        goto cleanup;
    start_index = gate.start_index;
    pdu_error = gate.pdu_error;
    pdu_index = gate.pdu_index;

    ctx->requests++;

    for ( z=start_index; z < (int)pdu.vbs.size(); z++)
    {
        const SnmpB::EngineVb &vb = pdu.vbs[z];

        vb_error = vb.syntax;

        // The walk reached the end of what the agent serves. That is a normal
        // end, not an error.
        if (vb_error == sNMP_SYNTAX_ENDOFMIBVIEW)
            goto end;

        Oid tmp(vb.oid.toLatin1().constData());

        if ((vb_error != sNMP_SYNTAX_NOSUCHOBJECT) &&
            (vb_error != sNMP_SYNTAX_NOSUCHINSTANCE))
            vb_error = 0;

        // Stop there if we're out of scope. If this is the first response and
        // nothing was taken from it, the agent is telling us that the subtree
        // is empty: remember its next object so the summary can say so instead
        // of a bare "0 object(s)" — that is the difference between "nothing
        // there" and "the walk did not work".
        if (ctx->iswalk && tmp.nCompare(ctx->root.len(), ctx->root))
        {
            if ((ctx->objects == 0) && walk_empty_note.isEmpty())
                walk_empty_note = tr("nothing at or below %1; the agent's next "
                                     "object is %2")
                                      .arg(ctx->root.get_printable(),
                                           tmp.get_printable());
            goto end;
        }

        ctx->objects++;

        QString errorText;
        if (pdu_error && (z+1 == pdu_index))
            errorText = Snmp::error_msg(pdu_error);
        else if (vb_error == sNMP_SYNTAX_NOSUCHOBJECT)
            errorText = tr("No Such Object");
        else if (vb_error == sNMP_SYNTAX_NOSUCHINSTANCE)
            errorText = tr("No Such Instance");

        // The agent's refusal reads differently when the OID names a node
        // rather than an instance (RFC 2578: a scalar is instantiated as
        // "<node>.0"; a group or table has no instance at all). Say what
        // the OID is and what would name an instance, instead of leaving
        // the library's bare "variable does not exist". Walks keep the
        // plain text: their rows talk about the agent's tree, not about
        // the request box.
        if (!errorText.isEmpty() && !ctx->iswalk)
        {
            const MibNodeInfo *requested = GetNodeFromOid(ctx->root);
            if (requested &&
                MibInstanceSuffix(requested,
                    QString::fromLatin1(ctx->root.get_printable())).isEmpty())
            {
                if (requested->Kind() == MibKind::Scalar)
                    errorText += tr(" — %1 is the node of a scalar; its "
                                    "instance is %1.0")
                                     .arg(ctx->root.get_printable());
                else
                    errorText += tr(" — %1 is a %2 node, not an instance; "
                                    "use Get Next, Bulk or Walk to reach "
                                    "the instances below it")
                                     .arg(ctx->root.get_printable(),
                                          requested->Kind() == MibKind::Table
                                              ? tr("table") :
                                          requested->Kind() == MibKind::Column
                                              ? tr("table column")
                                              : tr("group"));
            }
        }
        const QueryResultEntry entry = MakeResultEntry(vb, errorText);
        results->appendEntry(entry);

        // An exception on a resolvable varbind ends the operation: for a walk
        // the agent has nothing further to serve, and for a GET the response is
        // already complete.
        if (!errorText.isEmpty() && !entry.name.isEmpty())
            goto end;
    } // for

    // Walk continuation: the page's last varbind seeds the next request,
    // and it must strictly advance past the previous seed: an agent
    // answering at or below the OID it was asked for -- or a profile whose
    // NonRepeaters covers the single seed -- otherwise repeats one
    // identical request forever, and only Stop could end it. snmpwalk
    // stops with the same words.
    if (ctx->iswalk && (stop == false))
    {
        Oid next_seed(pdu.vbs.back().oid.toLatin1().constData());
        if (ctx->walk_last_valid && !(ctx->walk_last_oid < next_seed))
        {
            results->setStatus(
                tr("OID not increasing: the walk stopped at %1")
                    .arg(next_seed.get_printable()), true);
            goto end;
        }
        ctx->walk_last_oid = next_seed;
        return true;
    }

end:
    {
        QString summary;

        if (ctx->iswalk && (ctx->objects == 0) && !stop)
        {
            // A walk that returns nothing is a result, not a failure: say what
            // the agent does have, so an empty table cannot be mistaken for a
            // broken query. `walk_empty_note` is set when the first response
            // already left the subtree; without it the agent ended the view.
            summary = walk_empty_note.isEmpty()
                ? tr("Finished: 0 object(s): the agent returned nothing at or "
                     "below %1.").arg(ctx->root.get_printable())
                : tr("Finished: 0 object(s): %1.").arg(walk_empty_note);
        }
        else
        {
            summary = stop
                ? tr("Stopped after %1 request(s), %2 object(s)")
                      .arg(ctx->requests).arg(ctx->objects)
                : tr("Finished: %1 request(s), %2 object(s)")
                      .arg(ctx->requests).arg(ctx->objects);
        }

        // Duplicates are normal for a bulk walk and worth reporting: they are
        // what a table that prints the same instance twice looks like.
        if (results->duplicateCount() > 0)
            summary += tr(", %1 duplicate OID(s) collapsed")
                           .arg(results->duplicateCount());

        // A walk that stalled on a non-increasing OID has already said
        // so; a Finished summary must not paper over it.
        if (!results->statusIsError())
            results->setStatus(summary);
    }
cleanup:
    CleanupOperation(ctx);
    return false;
}

// The shared tail of a finished operation (the cleanup label of the
// render callbacks): the context dies (unless the caller owns it), the
// pump re-derives its wake-up sources, the walk's loading policy goes
// back.
void Agent::CleanupOperation(OperationContext *ctx)
{
    // The operation is over (or the callback decided the status line is
    // already set): its context dies here -- unless the caller owns it
    // (the synchronous page loop, see OperationContext::own).
    if (ctx->own)
        EndOperation(ctx);
    // The pump re-derives its wake-up sources after every pump; a completed
    // request just means the next re-derivation finds nothing pending and
    // the app goes silent until the user asks for more.
    engine->RearmPump();

    // A walk disabled automatic MIB loading for its own duration; put the
    // configured policy back. Other operations still discard the "Yes to All"
    // answer, which was only ever meant for the operation that asked.
    if (ctx->iswalk)
        s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
    else
        s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::Default);

    emit StartWalk(false);
    s->MainUI()->actionStop->setEnabled(false);
}

// The engine-delivered events land here (stage 1b-ii-3): the neutral
// body runs, and a walk that must continue issues its next page
// through the seam.
void Agent::EngineResponseDelivered(SnmpB::EngineEvent event,
                                    const SnmpB::EnginePdu &pdu,
                                    const QString &detail, void *cbdata)
{
    OperationContext *ctx = static_cast<OperationContext *>(cbdata);
    if (!AsyncCallbackEngine(event, pdu, detail, ctx))
        return;
    ContinueWalk(ctx);
}

// The walk's next page: the seed the neutral body stored, the page
// budget the context captured (12.4 step 3: the continuation must not
// re-read the profile combo box, because the user may have switched
// profiles while the walk runs).
void Agent::ContinueWalk(OperationContext *ctx)
{
    QueryResultModel *results = s->MainUI()->Query->results();

    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetBulk;
    request.nonrepeaters = ctx->nonrepeaters;
    request.maxrepetitions = ctx->maxrepetitions;
    SnmpB::EngineVb seed;
    seed.oid = QString::fromLatin1(ctx->walk_last_oid.get_printable());
    request.vbs.push_back(std::move(seed));

    QString send_error;
    const bool queued = engine->SendAsync(request,
        [this](SnmpB::EngineEvent event, const SnmpB::EnginePdu &pdu,
               const QString &detail, void *cbdata)
        { EngineResponseDelivered(event, pdu, detail, cbdata); },
        ctx, &send_error);
    if (!queued)
    {
        // Could not send it: no callback will come, so the walk ends
        // here.
        ReportSendFailure(results, "next GETBULK", send_error);
        CleanupOperation(ctx);
        return;
    }
    engine->RearmPump();
}

void Agent::AsyncCallbackSet(int reason, Pdu &pdu, SnmpTarget &target,
                             OperationContext *ctx)
{
    if (engine->ShuttingDown())
        return;
    QueryResultModel *results = s->MainUI()->Query->results();
    int vb_error = 0;
    int z = 0;
    QString last_error;
    Vb vb;   // empty Vb
    (void)target;

    int start_index = 0;
    int pdu_error = 0;
    int pdu_index = 0;
    // iswalk is 0, so the gate cannot answer End.
    const ResponseGate gate = GateResponse(pdu, results, reason, 0, target, *ctx);
    if (gate.exit != ResponseGate::Proceed)
        goto cleanup;
    start_index = gate.start_index;
    pdu_error = gate.pdu_error;
    pdu_index = gate.pdu_index;

    for ( z=start_index; z < pdu.get_vb_count(); z++)
    {
        pdu.get_vb( vb, z );

        vb_error = vb.get_syntax();

        if (vb_error == sNMP_SYNTAX_ENDOFMIBVIEW)
            break;

        if ((vb_error != sNMP_SYNTAX_NOSUCHOBJECT) &&
            (vb_error != sNMP_SYNTAX_NOSUCHINSTANCE))
            vb_error = 0;

        ctx->objects++;

        if (pdu_error && (z+1 == pdu_index))
            last_error = Snmp::error_msg(pdu_error);
        else if (vb_error == sNMP_SYNTAX_NOSUCHOBJECT)
            last_error = tr("No Such Object");
        else if (vb_error == sNMP_SYNTAX_NOSUCHINSTANCE)
            last_error = tr("No Such Instance");

        results->appendEntry(MakeResultEntry(vb, last_error));

        if (!last_error.isEmpty())
            break;
    }

    if (last_error.isEmpty())
        results->setStatus(tr("Set finished: %1 object(s)").arg(ctx->objects));
    else
        results->setStatus(tr("Set failed: %1").arg(last_error), true);

cleanup:
    if (ctx->own)
        EndOperation(ctx);
    // The pump re-derives its wake-up sources after every pump; a completed
    // request just means the next re-derivation finds nothing pending and
    // the app goes silent until the user asks for more.
    engine->RearmPump();
}

void Agent::WalkFrom(const QString& oid)
{
    if (TlsProfileSelected())
    {
        WalkTls(oid);
        return;
    }
    if (TlsProfileSelected())
    {
        WalkTls(oid);
        return;
    }

    // Initialize agent & pdu objects
    Request req;
    if (Setup(oid, &req) < 0)
    Request req;
    if (Setup(oid, &req) < 0)
        return;

    // The wire side: bind the engine to the same target the request
    // carries (stage 1b-ii-3; the adapter owns the construction from
    // here). SetupSingleUi re-validates what Setup just checked and
    // opens the engine's session; both pass or neither reports.
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(oid, &target, &bind_error))
        return;
    // Start a new result set ...
    s->MainUI()->Query->results()->beginRun(tr("Query started"));

    // One object with nothing below it (a scalar's instance, a table cell):
    // a GETBULK walk would return nothing at all. Answer with the value and
    // say why. See WalkIsSingleObject().
    if (WalkIsSingleObject(oid))
    {
        OperationContext *ctx = NewOperation(req);

        // One blocking GET through the seam; the reply renders through
        // the neutral body.
        SnmpB::EnginePdu request;
        request.type = SnmpB::EnginePduType::Get;
        SnmpB::EngineVb request_vb;
        request_vb.oid = oid;
        request.vbs.push_back(std::move(request_vb));

        SnmpB::EnginePdu response;
        QString status_text;
        const SnmpB::EngineStatus status =
            engine->SendBlocking(request, &response, &status_text);
        if (status == SnmpB::EngineStatus::Answered)
        {
            AsyncCallbackEngine(SnmpB::EngineEvent::Response, response,
                                QString(), ctx);
            // The callback may have found a real failure (a REPORT, an empty
            // response); do not paper over it with the explanation.
            QueryResultModel *results = s->MainUI()->Query->results();
            if (!results->statusIsError())
                results->setStatus(
                    tr("Finished: 1 request(s), 1 object(s) — a single object with "
                       "nothing below it, so GET was used."));
        }
        else if (response.type == SnmpB::EnginePduType::Report)
        {
            s->MainUI()->Query->results()->setStatus(
                VbReportReason(response), true);
            EndOperation(ctx);
        }
        else
        {
            ReportSendFailure(s->MainUI()->Query->results(), "GET", status_text);
            EndOperation(ctx);
        }
        return;
    }
    // The walk's context captures everything the pages will need (12.4
    // step 3): the loading policy to restore, the page budget, the seed.
    // Nothing is re-read while the walk runs.
    OperationContext *ctx = NewOperation(req, 1);
    ctx->policy = s->MibModuleObj()->LoadingPolicy();
    s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::None);

    // No mid-walk MIB loading: LoadBestModule() would put a modal question in
    // front of a running walk (once per unknown module) and each accepted
    // answer rebuilds the tree, collapsing what the user had open. Names come
    // from the modules already loaded; the rest are shown numerically, which
    // is what every other browser does for an OID it cannot resolve.

    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    ctx->nonrepeaters = ap ? ap->GetNonRepeaters() : 0;
    ctx->maxrepetitions = ap ? ap->GetMaxRepetitions() : 10;

    stop = false;
    emit StartWalk(true);
    // The walk's seed bookkeeping starts at the requested OID: the first
    // page must strictly advance past it (see AsyncCallback).
    ctx->walk_last_oid = req.oid;
    ctx->walk_last_valid = true;
    s->MainUI()->actionStop->setEnabled(true);

    // Now do an async get_bulk, through the seam: the reply pages
    // arrive through the pump and continue via EngineResponseDelivered.
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetBulk;
    request.nonrepeaters = ctx->nonrepeaters;
    request.maxrepetitions = ctx->maxrepetitions;
    SnmpB::EngineVb seed;
    seed.oid = oid;
    request.vbs.push_back(std::move(seed));

    QString send_error;
    const bool queued = engine->SendAsync(request,
        [this](SnmpB::EngineEvent event, const SnmpB::EnginePdu &pdu,
               const QString &detail, void *cbdata)
        { EngineResponseDelivered(event, pdu, detail, cbdata); },
        ctx, &send_error);
    if (!queued)
    {
        // Could not send it: no callback will come, so the walk ends
        // here and the loading policy goes back even though nothing was
        // read.
        ReportSendFailure(s->MainUI()->Query->results(), "GETBULK",
                          send_error);
        s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
        EndOperation(ctx);
        return;
    }
    engine->RearmPump();
}

void Agent::GetFrom(const QString& oid, int op)
{
    switch(op)
    {
    case 0:
        Get(oid);
        break;
    case 1:
        GetNext(oid);
        break;
    case 2:
        GetBulk(oid);
        break;
    default:
        break;
    }
}

int Agent::SendBlocking(Request &req, SnmpOp op)
{
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());

    switch(op)
    {
    case SnmpOp::Get:
        return Sess()->get(*req.pdu, *req.target);
    case SnmpOp::GetNext:
        return Sess()->get_next(*req.pdu, *req.target);
    case SnmpOp::GetBulk:
        return Sess()->get_bulk(*req.pdu, *req.target,
                              ap ? ap->GetNonRepeaters() : 0,
                              ap ? ap->GetMaxRepetitions() : 10);
    case SnmpOp::Set:
        return Sess()->set(*req.pdu, *req.target);
    }
    return SNMP_CLASS_INTERNAL_ERROR; // the switch covers all four
}


const char *Agent::RequestNoun(SnmpOp op) const
{
    switch(op)
    {
    case SnmpOp::Get:     return "GET";
    case SnmpOp::GetNext: return "GETNEXT";
    case SnmpOp::GetBulk: return "GETBULK";
    case SnmpOp::Set:     return "SET";
    }
    return "";
}

void Agent::SendRequest(const QString &oid, const QVector<Vb> *vbs,
                        SnmpOp op)
{
    // A Get addresses one instance (RFC 2578 s7.1.13: a scalar OBJECT-TYPE
    // is instantiated as its OID plus ".0"; RFC 3416 carries the instance
    // in the varbind name). A node picked in the tree or typed without a
    // suffix would round-trip as a guaranteed noSuchName/noSuchInstance,
    // so the common case is resolved the way the reference browsers do it
    // and the instance is named instead. GetNext, GetBulk and Walk keep
    // the OID verbatim: a node is a legal seed for all three.
    QString request_oid = oid;
    if (op == SnmpOp::Get)
    {
        Oid probe(oid.toLatin1().constData());
        const MibNodeInfo *node = GetNodeFromOid(probe);
        if (node && node->Kind() == MibKind::Scalar &&
            MibInstanceSuffix(node, oid).isEmpty())
            request_oid = oid + QStringLiteral(".0");
    }

    // The TLS/TSM render stays on the legacy send until its slice moves
    // it (ADR 0008 section 6: TLS/TSM requests render synchronously).
    // Everything else - including SET, whose varbind values round-trip
    // exactly through the neutral payload - rides the seam.
    if (TlsProfileSelected())
    {
        SendRequestLegacy(request_oid, vbs, op);
        return;
    }

    // The engine path (stage 1b-ii-2): the setup still validates and
    // fills the operation's context; the wire send and the reply
    // delivery go through the seam.
    Request req;
    if (Setup(request_oid, &req, vbs) < 0)
        return;

    // The operation's own context (12.4 step 3): the request OID and the
    // budget travel with the request; the callback reads them there.
    OperationContext *ctx = NewOperation(req);

    // Start a new result set ...
    s->MainUI()->Query->results()->beginRun(tr("Query started"));

    stop = false;

    // The wire side: bind the engine to the target the request carries
    // (the walks do the same via their setup; the adapter owns the
    // construction from here). SetupSingleUi re-validates what Setup
    // just checked and reports its cause in its own dialog.
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(request_oid, &target, &bind_error))
    {
        EndOperation(ctx);
        return;
    }

    // The neutral request: the varbinds as names (the GET family sends
    // valueless varbinds; the explicit-varbind forms keep their OIDs).
    SnmpB::EnginePdu request;
    request.type = (op == SnmpOp::Get)     ? SnmpB::EnginePduType::Get
                 : (op == SnmpOp::GetNext) ? SnmpB::EnginePduType::GetNext
                                           : SnmpB::EnginePduType::GetBulk;
    if (vbs != nullptr && !vbs->isEmpty())
    {
        for (const Vb &vb : *vbs)
        {
            SnmpB::EngineVb evb;
            SnmpB::ToEngineVb(vb, &evb);
            request.vbs.push_back(std::move(evb));
        }
    }
    else
    {
        SnmpB::EngineVb evb;
        evb.oid = request_oid;
        request.vbs.push_back(std::move(evb));
    }

    // The GetBulk page budget: the profile's, captured now (the
    // continuation reads the context, not the combo box).
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    request.nonrepeaters = ap ? ap->GetNonRepeaters() : 0;
    request.maxrepetitions = ap ? ap->GetMaxRepetitions() : 10;

    QString send_error;
    const bool queued = engine->SendAsync(request,
        [this, op](SnmpB::EngineEvent event, const SnmpB::EnginePdu &pdu,
                   const QString &detail, void *cbdata)
        {
            // The SET renderer has its own wording ("Set finished");
            // dispatch it here, exactly where the legacy path did.
            if (op == SnmpOp::Set)
                AsyncCallbackSetEngine(event, pdu, detail,
                                       static_cast<OperationContext *>(cbdata));
            else
                AsyncCallbackEngine(event, pdu, detail,
                                    static_cast<OperationContext *>(cbdata));
        },
        ctx, &send_error);
    if (!queued)
    {
        ReportSendFailure(s->MainUI()->Query->results(), RequestNoun(op),
                          send_error);
        EndOperation(ctx);
        return;
    }

    // The reply arrives through the pump; the wake-up sources are
    // re-derived now that a request is pending.
    engine->RearmPump();
}

// The legacy send: the body SendRequest carried before the engine path
// existed, verbatim. It serves the TLS/TSM blocking render (ADR 0008
// section 6) and SET until their slices move them behind the interface.
void Agent::SendRequestLegacy(const QString &oid, const QVector<Vb> *vbs,
                              SnmpOp op)
{
    // Initialize agent & pdu objects
    Request req;
    if (Setup(oid, &req, vbs) < 0)
        return;

    // The operation's own context (12.4 step 3): the request OID and the
    // budget travel with the request; the callback reads them there.
    OperationContext *ctx = NewOperation(req);

    // Start a new result set ...
    s->MainUI()->Query->results()->beginRun(op == SnmpOp::Set
        ? tr("Set started") : tr("Query started"));

    stop = false;
    // TLS/TSM requests always run the blocking render here (ADR 0008
    // section 6): SendRequestLegacy is only reached for TLS profiles.
    const int status = SendBlocking(req, op);

    // snmp++'s blocking calls return the PDU's error-status as the call
    // status when the agent *answered* -- "an error status is a valid pdu,
    // the caller needs to know about it" (uxsnmp.cpp) -- and a negative
    // SNMP_CLASS_* code only when the request never completed. The async
    // send is stricter on both ends: it returns SNMP_CLASS_SUCCESS when the
    // message was queued, and anything else means the message processor
    // refused the message BEFORE it was queued -- a negative SNMP_CLASS_*
    // code, or a positive USM error (SNMPv3_USM_MIN_ERROR..MAX_ERROR, e.g.
    // 1404 Unknown SecurityName) that the v3 engine discovery produces on
    // the second build attempt. No queue entry means no callback can ever
    // fire, so treating such a status as "sent" parked the status line at
    // "Query started" until an unrelated request pumped the queue.
    const bool answered_or_queued =
        (status >= 0 &&
         !(status >= SNMPv3_USM_MIN_ERROR &&
           status <= SNMPv3_USM_MAX_ERROR));
    if (!answered_or_queued)
    {
        ReportSendFailure(s->MainUI()->Query->results(), RequestNoun(op),
                          status);
        EndOperation(ctx);
        return;
    }

    // TLS/TSM answered synchronously: render the response now.
    if (op == SnmpOp::Set)
        AsyncCallbackSet(SNMP_CLASS_ASYNC_RESPONSE, *req.pdu, *req.target,
                         ctx);
    else
        AsyncCallback(SNMP_CLASS_ASYNC_RESPONSE, *req.pdu, *req.target,
                      ctx);
}

void Agent::Get(const QString& oid)
{
    SendRequest(oid, nullptr, SnmpOp::Get);
}

void Agent::GetNext(const QString& oid)
{
    SendRequest(oid, nullptr, SnmpOp::GetNext);
}

void Agent::GetBulk(const QString& oid)
{
    SendRequest(oid, nullptr, SnmpOp::GetBulk);
}

// The multi-varbind forms (12.4 step 4): the list travels with the
// request; the OID stays empty because each varbind names its own.
void Agent::Get(const QVector<Vb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::Get);
}

void Agent::GetNext(const QVector<Vb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::GetNext);
}

void Agent::GetBulk(const QVector<Vb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::GetBulk);
}

void Agent::Set(const QVector<Vb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::Set);
}

void Agent::SetFrom(const QString& oid)
{
    // Create and run the mib selection dialog
    MibSelection ms(s, s->MainUI()->MIBTree, "Set Value", MibSelectionFlag::Set | MibSelectionFlag::Value);

    if (ms.run(oid))
    {
        Vb *vb = ms.GetVarbind();
        if (vb)
            Set(QVector<Vb>{*vb});
    }
}

void Agent::SetFromValue(const QString& oid, int syntax, const QString& value)
{
    MibSelection ms(s, s->MainUI()->MIBTree, "Set Value", MibSelectionFlag::Set | MibSelectionFlag::Value);

    // Only text is prefilled. For an enumeration the editor is a combo box
    // keyed on the numeric value, and the rendered form ("up(1)") would be
    // read as 0 and preselect the wrong entry. A blank field is honest; a
    // silently wrong one is not.
    const QString initial = (syntax == sNMP_SYNTAX_OCTETS) ? value : QString();

    if (ms.run(oid, syntax, initial))
    {
        Vb *vb = ms.GetVarbind();
        if (vb)
        {
            Set(QVector<Vb>{*vb});
        }
    }
}

void Agent::Stop()
{
    stop = true;
}

// The table view is a staged asynchronous walk (12.4 step 4c): each round
// is one request whose callback comes back through the pump, so the UI
// repaints and Stop works while a large or slow table fills. The machine
// lives in TableWalkContext; this function lays the model out and starts
// the locator round.
void Agent::TableViewFrom(const QString& oid)
{
    Request req;

    if (Setup(oid, &req) < 0)
        return;

    QueryTableModel *table = s->MainUI()->Query->table();

    /* The walk starts at the selected node: its OID and its backend node. */
    Oid poid(oid.toLatin1().data());
    const MibNodeInfo *pnode = GetNodeFromOid(poid);
    const MibBackend *mib = Mib();

    /* The walk only makes sense from a table or a row entry. */
    if (!pnode ||
        ((pnode->Kind() != MibKind::Row) &&
         (pnode->Kind() != MibKind::Table)))
    {
        table->setStatus(tr("Aborting: the selection is not a table or a row"), true);
        return;
    }

    /* If the oid is the table element, get the row entry element */
    if (pnode->Kind() == MibKind::Table)
    {
        pnode = mib->Child(pnode);
        if (!pnode)
        {
            table->setStatus(tr("Aborting: the table has no row"), true);
            return;
        }

        poid = Oid (pnode->OidString().toLatin1().data());
    }

    /* Build the table header. Column names and OIDs are copied as strings:
       the rounds arrive over separate event-loop turns, and a MIB reload
       mid-walk must not leave the machine holding node pointers that the
       rebuild freed. */
    QStringList columns;
    QStringList column_oids;
    for (const MibNodeInfo *node = mib->Child(pnode); node != nullptr;
         node = mib->Sibling(node))
    {
        columns << node->Name();
        column_oids << node->OidString();
    }

    table->beginTable(tr("Instance"), columns);
    table->setStatus(tr("Collecting table objects…"));

    TableWalkContext *ctx = NewTableOperation(req);
    ctx->row_entry = poid;
    ctx->row_seed = poid;       // the locator answer must advance past it

    ctx->column_oids = column_oids;
    ctx->version = req.target->get_version();
    // No mid-walk MIB loading, same as a walk: a modal question must not
    // appear between the rounds of a running table.
    ctx->policy = s->MibModuleObj()->LoadingPolicy();
    s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::None);

    stop = false;
    emit StartWalk(true);
    s->MainUI()->actionStop->setEnabled(true);

    // The wire side: bind the engine to the same target the request
    // carries (stage 1b-ii-3b; the adapter owns the construction from
    // here).
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(oid, &target, &bind_error))
    {
        // The setup reported its cause in its own dialog; the walk ends
        // here and the loading policy goes back.
        s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
        EndOperation(ctx);
        return;
    }

    // Locator round: one get_next on the row entry names the column the
    // walk will iterate on, through the seam.
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetNext;
    SnmpB::EngineVb locator;
    locator.oid = QString::fromLatin1(poid.get_printable());
    request.vbs.push_back(std::move(locator));

    QString send_error;
    const bool queued = engine->SendAsync(request,
        [this](SnmpB::EngineEvent event, const SnmpB::EnginePdu &pdu,
               const QString &detail, void *cbdata)
        {
            AsyncCallbackTableEngine(event, pdu, detail,
                                     static_cast<TableWalkContext *>(cbdata));
        },
        ctx, &send_error);
    if (queued)
    {
        engine->RearmPump();
        return;
    }

    // Could not send it: no callback will come, so the walk ends here and
    // the loading policy goes back even though nothing was read.
    table->setStatus(TableFailureTextEngine(SnmpB::EngineEvent::Failure,
                                            send_error, ctx), true);
    s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
    EndOperation(ctx);
}

// The failure wording the results view uses (GateResponse), for the table
// view's status line: a timeout names the budget and the agent, a transport
// failure is named as a transport failure and drops the dead mapping so the
// next request reconnects.
QString Agent::TableFailureText(int reason, SnmpTarget &target,
                                const TableWalkContext *ctx)
{
    switch (reason)
    {
    case SNMP_CLASS_TIMEOUT:
        return tr("Timeout: no response from %1 after %2s x %3 retries")
            .arg(TimeoutLabel(target))
            .arg(ctx->timeout)
            .arg(ctx->retries);
    case SNMP_CLASS_TL_FAILED:
    case SNMP_CLASS_TL_UNSUPPORTED:
    case SNMP_CLASS_TL_IN_USE:
    case SNMP_CLASS_TL_ACCESS_DENIED:
        NoteTransportFailure(reason);
        return tr("Transport error: %1").arg(ErrorText(reason));
    default:
        return tr("No response received: %1").arg(ErrorText(reason));
    }
}

// The neutral form, for rounds delivered through the engine seam: the
// same wording, keyed on the delivery event, the engine's wording in
// `detail`, the peer label from the bound target.
QString Agent::TableFailureTextEngine(SnmpB::EngineEvent event,
                                      const QString &detail,
                                      const TableWalkContext *ctx)
{
    switch (event)
    {
    case SnmpB::EngineEvent::Timeout:
        return tr("Timeout: no response from %1 after %2s x %3 retries")
            .arg(engine->TargetLabel())
            .arg(ctx->timeout)
            .arg(ctx->retries);
    case SnmpB::EngineEvent::TransportFailure:
    case SnmpB::EngineEvent::TransportUnsupported:
    case SnmpB::EngineEvent::TransportInUse:
    case SnmpB::EngineEvent::TransportAccessDenied:
        NoteTransportFailureEvent(event);
        return tr("Transport error: %1").arg(detail);
    default:
        return tr("No response received: %1").arg(detail);
    }
}

TableWalkContext *Agent::NewTableOperation(const Request &req)
{
    ops.push_back(std::make_unique<TableWalkContext>(this));
    TableWalkContext *ctx = static_cast<TableWalkContext *>(ops.back().get());
    ctx->root = req.oid;
    ctx->timeout = req.timeout;
    ctx->retries = req.retries;
    return ctx;
}

// One round of the table walk. Each case sends the next request and returns
// -- the next callback enters the following state -- or jumps to the end
// labels, which write the status line and retire the context. The
// behaviours and their wording match the synchronous walk this replaced:
// same scope rule, same strict-advance guard, same v1 per-cell fallback,
// same "Finished: N row(s)".
// One table-walk round sent through the seam. False = the send was
// refused (no callback will come); the walk ends with the named
// request in the reason.
bool Agent::ContinueTable(TableWalkContext *ctx,
                          const SnmpB::EnginePdu &request,
                          const char *request_name)
{
    QString send_error;
    const bool queued = engine->SendAsync(request,
        [this](SnmpB::EngineEvent event, const SnmpB::EnginePdu &pdu,
               const QString &detail, void *cbdata)
        {
            AsyncCallbackTableEngine(event, pdu, detail,
                                     static_cast<TableWalkContext *>(cbdata));
        },
        ctx, &send_error);
    if (!queued)
    {
        ctx->stop_reason = tr("Could not read the table: could not send %1")
                               .arg(QLatin1String(request_name));
        return false;
    }
    engine->RearmPump();
    return true;
}

// One round of the table walk (stage 1b-ii-3b: the rounds ride the
// engine seam, the replies arrive as the neutral PDU). Each case sends
// the next request and returns -- the next callback enters the
// following state -- or jumps to the end labels, which write the status
// line and retire the context. The behaviours and their wording match
// the synchronous walk this replaced: same scope rule, same
// strict-advance guard, same v1 per-cell fallback, same "Finished: N
// row(s)".
void Agent::AsyncCallbackTableEngine(SnmpB::EngineEvent event,
                                     const SnmpB::EnginePdu &pdu,
                                     const QString &detail,
                                     TableWalkContext *ctx)
{
    if (engine->ShuttingDown())
        return;

    QueryTableModel *table = s->MainUI()->Query->table();

    if (stop)
        goto stopped;

    switch (ctx->state)
    {
    case TableWalkContext::State::Locator:
    {
        ctx->requests++;
        if (pdu.type == SnmpB::EnginePduType::Report)
        {
            ctx->stop_reason = VbReportReason(pdu);
            goto finish;
        }
        if (event != SnmpB::EngineEvent::Response &&
            event != SnmpB::EngineEvent::SessionDestroyed)
        {
            ctx->stop_reason = TableFailureTextEngine(event, detail, ctx);
            goto finish;
        }

        // An empty reply ends the walk the same way a default varbind
        // did: no instance under the row entry, an empty table.
        if (pdu.vbs.empty())
            goto finish;
        const SnmpB::EngineVb &vb = pdu.vbs[0];
        Oid toid(vb.oid.toLatin1().constData());

        // Not an instance under this row entry (or endOfMibView): an empty
        // table, a normal end, never a read past the OID (see tablewalk.h).
        unsigned long column = 0;
        if (vb.syntax == sNMP_SYNTAX_ENDOFMIBVIEW ||
            !SnmpBTableWalk::LocatorColumn(ctx->row_entry, toid, &column))
            goto finish;

        ctx->scope = ctx->row_entry;
        ctx->scope += column;
        ctx->row_seed = toid;
        ctx->state = TableWalkContext::State::Row;

        {
            SnmpB::EnginePdu request;
            request.type = SnmpB::EnginePduType::GetNext;
            SnmpB::EngineVb seed;
            seed.oid = vb.oid;
            request.vbs.push_back(std::move(seed));
            if (ContinueTable(ctx, request, "the first row request"))
                return;
        }
        goto finish;
    }

    case TableWalkContext::State::Row:
    {
        ctx->requests++;
        if (pdu.type == SnmpB::EnginePduType::Report)
        {
            ctx->stop_reason = VbReportReason(pdu);
            goto finish;
        }
        if (event != SnmpB::EngineEvent::Response &&
            event != SnmpB::EngineEvent::SessionDestroyed)
        {
            ctx->stop_reason = TableFailureTextEngine(event, detail, ctx);
            goto finish;
        }

        if (pdu.vbs.empty())
            goto finish;    // an empty reply: the column is exhausted
        const SnmpB::EngineVb &vb = pdu.vbs[0];
        Oid toid(vb.oid.toLatin1().constData());

        if (vb.syntax == sNMP_SYNTAX_ENDOFMIBVIEW)
            goto finish;    // the column is exhausted: normal end

        // Out of the walked column's scope: the table is done.
        if (toid.nCompare(ctx->scope.len(), ctx->scope))
            goto finish;

        // The row locator must strictly advance: an agent returning the OID
        // it was asked for repeats the request forever. snmpwalk stops with
        // the same words.
        if (!(ctx->row_seed < toid))
        {
            ctx->stop_reason = tr("OID not increasing: the agent returned %1 "
                                  "again").arg(toid.get_printable());
            goto finish;
        }
        ctx->row_seed = toid;

        // The instance part, past the scope prefix and its '.'.
        const QString rowOid =
            QString::fromLatin1(ctx->scope.get_printable());
        const QString vbOid = QString::fromLatin1(toid.get_printable());
        if (vbOid.startsWith(rowOid) && (vbOid.size() > rowOid.size() + 1))
            ctx->instance = vbOid.mid(rowOid.size() + 1);
        else
            ctx->instance.clear();

        // One GET carries the whole row: with one request per cell a 50x22
        // ifTable costs 1 100 round trips. v2c marks a missing column per
        // varbind; v1 fails the entire PDU (noSuchName), so there the
        // per-cell fallback below stays.
        ctx->row_oids.clear();
        for (int i = 0; i < ctx->column_oids.size(); i++)
            ctx->row_oids << ctx->column_oids[i] + QLatin1Char('.') +
                              ctx->instance;
        ctx->state = TableWalkContext::State::Cells;

        {
            SnmpB::EnginePdu request;
            request.type = SnmpB::EnginePduType::Get;
            for (const QString &row_oid : ctx->row_oids)
            {
                SnmpB::EngineVb cell;
                cell.oid = row_oid;
                request.vbs.push_back(std::move(cell));
            }
            if (ContinueTable(ctx, request, "a row request"))
                return;
        }
        goto finish;
    }

    case TableWalkContext::State::Cells:
    {
        ctx->requests++;
        if (pdu.type == SnmpB::EnginePduType::Report)
        {
            ctx->stop_reason = VbReportReason(pdu);
            goto finish;
        }

        const int error = pdu.errorStatus;
        const bool answered = (event == SnmpB::EngineEvent::Response ||
                               event == SnmpB::EngineEvent::SessionDestroyed);

        // v1: one missing column poisons the PDU, so ask cell by cell and
        // let each one fail (or succeed) on its own.
        if (answered && ctx->version == version1 &&
            error == SNMP_ERROR_NO_SUCH_NAME)
        {
            ctx->cell_i = 0;
            ctx->state = TableWalkContext::State::Cell;
            {
                SnmpB::EnginePdu request;
                request.type = SnmpB::EnginePduType::Get;
                SnmpB::EngineVb cell;
                cell.oid = ctx->row_oids[0];
                request.vbs.push_back(std::move(cell));
                if (ContinueTable(ctx, request, "a cell request"))
                    return;
            }
            goto finish;
        }

        if (!answered ||
            ((error != SNMP_ERROR_SUCCESS) &&
             (error != SNMP_ERROR_NO_SUCH_NAME)))
        {
            // Timeout, tooBig, an authorization error: asking cell by cell
            // would only repeat the failure once per column. The old
            // synchronous walk appended a row of "not available" here and
            // let the next locator round hit the same failure; this walk
            // stops instead -- the status line says why, and no junk row is
            // filed under a table that was never readable.
            if (answered)
                ctx->stop_reason = tr("Could not read the table: %1")
                                       .arg(Snmp::error_msg(error));
            else
                ctx->stop_reason = TableFailureTextEngine(event, detail, ctx);
            goto finish;
        }

        for (int i = 0; i < ctx->column_oids.size() && i < (int)pdu.vbs.size();
             i++)
        {
            const SnmpB::EngineVb &svb = pdu.vbs[i];
            if ((svb.syntax == sNMP_SYNTAX_NOSUCHOBJECT) ||
                (svb.syntax == sNMP_SYNTAX_NOSUCHINSTANCE) ||
                (svb.syntax == sNMP_SYNTAX_ENDOFMIBVIEW))
            {
                ctx->cells << tr("not available");
                ctx->raws << QString();
            }
            else
            {
                Oid coid(ctx->column_oids[i].toLatin1().constData());
                const MibNodeInfo *node = GetNodeFromOid(coid);
                const ValueFormatting::View view = VbValueView(node, svb);
                ctx->cells << view.pretty;
                ctx->raws << view.raw;
            }
        }
        goto row_done;
    }

    case TableWalkContext::State::Cell:
    {
        ctx->requests++;
        const bool unavailable =
            (event != SnmpB::EngineEvent::Response &&
             event != SnmpB::EngineEvent::SessionDestroyed) ||
            (pdu.type == SnmpB::EnginePduType::Report) ||
            pdu.vbs.empty() ||
            (pdu.errorStatus == SNMP_ERROR_NO_SUCH_NAME) ||
            (pdu.vbs[0].syntax == sNMP_SYNTAX_NOSUCHOBJECT) ||
            (pdu.vbs[0].syntax == sNMP_SYNTAX_NOSUCHINSTANCE);
        if (unavailable)
        {
            ctx->cells << tr("not available");
            ctx->raws << QString();
        }
        else
        {
            Oid coid(ctx->column_oids[ctx->cell_i].toLatin1().constData());
            const MibNodeInfo *node = GetNodeFromOid(coid);
            const ValueFormatting::View view = VbValueView(node, pdu.vbs[0]);
            ctx->cells << view.pretty;
            ctx->raws << view.raw;
        }

        ctx->cell_i++;
        if (ctx->cell_i < ctx->column_oids.size())
        {
            SnmpB::EnginePdu request;
            request.type = SnmpB::EnginePduType::Get;
            SnmpB::EngineVb cell;
            cell.oid = ctx->row_oids[ctx->cell_i];
            request.vbs.push_back(std::move(cell));
            if (ContinueTable(ctx, request, "a cell request"))
                return;
        }
        goto row_done;
    }
    }

row_done:
    table->appendRow(ctx->instance, ctx->cells, ctx->raws);
    ctx->rows++;
    ctx->cells.clear();
    ctx->raws.clear();

    // Next locator round, seeded with the row locator that produced this
    // row.
    ctx->state = TableWalkContext::State::Row;
    {
        SnmpB::EnginePdu request;
        request.type = SnmpB::EnginePduType::GetNext;
        SnmpB::EngineVb seed;
        seed.oid = QString::fromLatin1(ctx->row_seed.get_printable());
        request.vbs.push_back(std::move(seed));
        if (ContinueTable(ctx, request, "the next row request"))
            return;
    }

finish:
    if (ctx->stop_reason.isEmpty())
        table->setStatus(tr("Finished: %1 row(s)").arg(ctx->rows));
    else
        table->setStatus(ctx->stop_reason, true);
    goto tail;

stopped:
    table->setStatus(tr("Stopped after %1 request(s), %2 row(s)")
                         .arg(ctx->requests).arg(ctx->rows));

tail:
    // The loading policy goes back whatever happened; the walk is over and
    // no callback will come for this context.
    s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
    EndOperation(ctx);
    engine->RearmPump();
    emit StartWalk(false);
    s->MainUI()->actionStop->setEnabled(false);
}

// The varbinds dialog is a class of its own (12.4 step 4); these two are
// the entry points the MIB tree and the Tools menu were wired to.
void Agent::Varbinds()
{
    varbinds->Run();
}

void Agent::VarbindsFrom(const QString& oid)
{
    varbinds->RunFrom(oid);
}
int Agent::SelectTableInstance(const QString& oid, QString& outinstance)
{
    // Initialize agent & pdu objects
    Request req;
    Vb tvb;
    Oid toid;
    int res = 0;

    if (Setup(oid, &req) < 0)
        return res;

    /* The walk starts at the selected column: its OID and its backend node. */
    Oid roid(oid.toLatin1().data());
    const MibNodeInfo *pnode = GetNodeFromOid(roid);

    /* No compiled node covers this OID (GetNodeFromOid answers null);
       every other call site guards, this one must too. */
    if (!pnode)
        return res;

    /* Only a column entry defines a walkable instance set. */
    if (pnode->Kind() != MibKind::Column)
        return res;

    /* Get next on the parent to find the first entry. */
    tvb.set_oid(roid);
    req.pdu->set_vblist(&tvb, 1);

    // The OID the locator was last seeded with; checked in the loop.
    Oid col_seed(roid);

    // The instance selection dialog: shown while the walk runs, one row
    // per instance found.
    QDialog dlist(s->MainUI()->MIBTree, Qt::WindowTitleHint);
    dlist.resize(220, 250);
    QGridLayout gl1(&dlist);
    QGridLayout gl2;
    QLabel label(tr("Select the table instance to query"), &dlist);
    gl2.addWidget(&label, 0, 0, 1, 1);
    QListWidget ilist(&dlist);
    gl2.addWidget(&ilist, 1, 0, 1, 1);
    QDialogButtonBox box(QDialogButtonBox::Ok, Qt::Horizontal, &dlist);
    gl2.addWidget(&box, 2, 0, 1, 1);
    gl1.addLayout(&gl2, 0, 0, 1, 1);
    dlist.setWindowTitle(tr("Select Instance"));
    QMetaObject::connectSlotsByName(&dlist);
    connect(&ilist, &QListWidget::itemDoubleClicked, &dlist, &QDialog::accept);
    connect(&box, &QDialogButtonBox::accepted, &dlist, &QDialog::accept);
    dlist.setModal(true);
    dlist.show();
    dlist.raise();
    dlist.activateWindow();

    // Walk the column with sync get_next calls while the dialog collects
    // one row per instance.
    while (Sess()->get_next(*req.pdu, *req.target) == SNMP_CLASS_SUCCESS)
    {
        req.pdu->get_vb(tvb, 0);
        toid = tvb.get_oid();

        // A varbind exception (endOfMibView) applies to v2 only
        if ( tvb.get_syntax() == sNMP_SYNTAX_ENDOFMIBVIEW )
            break;

        /* Stop once the OID leaves the walked column's scope: the walk is done. */
        if (toid.nCompare(roid.len(), roid))
            break;

        /* The locator must strictly advance: an agent answering get_next
           with the OID it was given repeats the same request forever on
           the GUI thread. Silence is the only report this walk can make:
           the dialog keeps the rows already collected. */
        if (!(col_seed < toid))
            break;
        col_seed = toid;

        /* Get & print the instance part. Walking the
         * arcs numerically cannot leave the buffer, and an OID equal
         * to the walked root no longer reaches here: the seed check
         * above ends the walk, so the root is never listed as an
         * instance. */
        QString suffix;
        for (unsigned long i = roid.len(); i < toid.len(); i++)
        {
            if (!suffix.isEmpty())
                suffix += QLatin1Char('.');
            suffix += QString::number(toid[i]);
        }
        if (!suffix.isEmpty())
            ilist.addItem(suffix);
        // Set up the next get_next round trip
        req.pdu->set_vblist(&tvb, 1);
    }

    // Wait for the result
    dlist.exec();

    if (ilist.selectedItems().size() != 0)
    {
        outinstance = ilist.selectedItems().at(0)->text();
        res = 1;
    }
    else
    {
        outinstance = "";
        res = 0;
    }

    return res;
}

void Agent::GetFromSelectInstance(const QString& oid, int op)
{
    int res = 0;
    QString inst;

    // Pop-up the selection dialog
    res = SelectTableInstance(oid, inst);

    // Then query the proper instance
    switch(op)
    {
    case 0:
        Get(oid + (res?("." + inst):".0"));
        break;
    case 1:
        GetNext(oid + (res?("." + inst):".0"));
        break;
    case 2:
        GetBulk(oid + (res?("." + inst):".0"));
        break;
    default:
        break;
    }
}

// Callback when the linedit edition is finished in the prompt dialog.
void Agent::GetTypedTableInstance()
{
    tinstresult = le->text();
}

void Agent::GetFromPromptInstance(const QString& oid, int op)
{
    int res;

    QDialog dprompt(s->MainUI()->MIBTree, Qt::WindowTitleHint);
    dprompt.resize(370, 60);
    QGridLayout gl(&dprompt);
    QLabel label(tr("Type the table instance to query"), &dprompt);
    gl.addWidget(&label, 0, 0, 1, 1);
    QDialogButtonBox box(QDialogButtonBox::Ok, Qt::Vertical, &dprompt);
    gl.addWidget(&box, 0, 1, 2, 1);
    le = new QLineEdit(&dprompt);
    le->setFocus(Qt::OtherFocusReason);
    gl.addWidget(le, 1, 0, 1, 1);
    dprompt.setWindowTitle(tr("Type an Instance"));
    QObject::connect(&box, &QDialogButtonBox::accepted, &dprompt, &QDialog::accept);
    QMetaObject::connectSlotsByName(&dprompt);
    connect(le, &QLineEdit::editingFinished,
            this, &Agent::GetTypedTableInstance);

    // Wait for the result and then query the proper instance. Cancel
    // must query nothing: the old code fell through to the ".0" branch
    // and sent a request with the previous prompt's leftover instance.
    tinstresult.clear();
    res = dprompt.exec();
    if (res == QDialog::Rejected)
        return;
    switch(op)
    {
    case 0:
        Get(oid + (res?("." + tinstresult):".0"));
        break;
    case 1:
        GetNext(oid + (res?("." + tinstresult):".0"));
        break;
    case 2:
        GetBulk(oid + (res?("." + tinstresult):".0"));
        break;
    default:
        break;
    }

    delete le;
}


