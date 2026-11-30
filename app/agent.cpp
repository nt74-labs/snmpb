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
#include "valueformatter.h"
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

typedef struct
{
    Vb vb;
    int syntax;
    QString val;
} vb_data;

Q_DECLARE_METATYPE(vb_data);

// C Callback functions for snmp++
void callback_walk(int reason, Snmp *, Pdu &pdu, SnmpTarget &target, void *cd)
{
    if (cd)
    {
        // just call the real callback member function...
        ((Agent*)cd)->AsyncCallback(reason, pdu, target, 1);
    }
}

void callback_set(int reason, Snmp *, Pdu &pdu, SnmpTarget &target, void *cd)
{
    if (cd)
    {
        // just call the real callback member function...
        ((Agent*)cd)->AsyncCallbackSet(reason, pdu, target);
    }
}

void callback(int reason, Snmp *, Pdu &pdu, SnmpTarget &target, void *cd)
{
    if (cd)
    {
        // just call the real callback member function...
        ((Agent*)cd)->AsyncCallback(reason, pdu, target, 0);
    }
}

Agent::Agent(Snmpb *snmpb)
{
    s = snmpb;

    int status, status2;

    walk_policy = MibModule::AutomaticLoadingPolicy::Default;

    tls_configured = false;
    traps = nullptr;
    v3mp = nullptr;
    trapcount = 1;

    Snmp::socket_startup();  // Initialize socket subsystem

    bool v4 = s->PreferencesObj()->GetEnableIPv4();
    bool v6 = s->PreferencesObj()->GetEnableIPv6();

    start_err = ""; 
    start_result = true;

    // Create our SNMP session object
    if (v4 && v6)
    {
        snmp = new SnmpbSession(status, UdpAddress("0.0.0.0"), UdpAddress("::"));
        if (status != SNMP_CLASS_SUCCESS)
        {
            status2 = status;
            // Try dropping IPv6. A construction that reported failure has
            // still allocated its object; reassigning the pointer without
            // deleting it would leak it.
            delete snmp;
            snmp = new SnmpbSession(status, UdpAddress("0.0.0.0"));
            if (status != SNMP_CLASS_SUCCESS)
            {
                start_err = tr("Could not create IPv4 session.\n%1")
                                    .arg(Snmp::error_msg(status));
                // Disable IPv4, for the current run only
                s->PreferencesObj()->SetEnableIPv4(false);
                // Try dropping IPv4
                delete snmp;
                snmp = new SnmpbSession(status, UdpAddress("::"));
                if (status != SNMP_CLASS_SUCCESS)
                {
                    start_err = tr("Could not create IPv4 and IPv6 sessions.\n%1\nAborting.")
                                        .arg(Snmp::error_msg(status));
                    start_result = false;
                    return;
                }
            }
            else
            {
                start_err = tr("Could not create IPv6 session.\n%1")
                                    .arg(Snmp::error_msg(status2));
                // Disable IPv6, for the current run only
                s->PreferencesObj()->SetEnableIPv6(false);
            }
        }
    }
    else if (v4)
    {
        snmp = new SnmpbSession(status, UdpAddress("0.0.0.0"));
        if (status != SNMP_CLASS_SUCCESS)
        {
            start_err = tr("Could not create IPv4 session.\n%1\nAborting.")
                                .arg(Snmp::error_msg(status));
            start_result = false;
            return;
        }
    }
    else if (v6)
    {
        snmp = new SnmpbSession(status, UdpAddress("::"));
        if (status != SNMP_CLASS_SUCCESS)
        {
            start_err = tr("Could not create IPv6 session.\n%1\nAborting.")
                                .arg(Snmp::error_msg(status));
            start_result = false;
            return;
        }
    }
    else
    {
        start_err = tr("No transport protocol enabled. Aborting.");
        start_result = false;
        return;
    }

    // Notification reception runs on sockets we own -- see the comment at the
    // top of app/trapreceiver.h for why Snmp::notify_register() cannot be used
    // with snmp++ 4.0.x. A failure here is not fatal: the browser works
    // without traps, and the reason is kept for the trap panel.
    traps = new TrapReceiver(snmp, this);
    traps->SetCallbacks(&Agent::TrapNotificationCallback,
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

    // The notification sockets first (they use the session), then the
    // session -- the snmp++ graph behind it (transport mappings, which close
    // their sockets, the event list, the notify queues) goes with it -- then
    // the v3 message processor, which owns the USM and the security models.
    // The varbinds form's Ui struct is ours (the dialog itself is parented
    // to the tree and goes with the window).
    //
    // Before the session dies: ~Snmp answers every still-outstanding
    // request with a SESSION_DESTROYED callback, and the callbacks touch
    // the query view -- already freed, because the main window is gone by
    // the time ~Snmpb runs. Responses have no reader left; drop them.
    shutting_down = true;
    delete traps;
    delete snmp;
    delete v3mp;
    delete vbui;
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

    return traps->Start(addresses, error);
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
    if (!traps)
        return;

    if (!enabled)
    {
        traps->Stop();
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
    return traps && traps->IsRunning();
}

QString Agent::GetTrapReceiverStatus() const
{
    if (!traps || !traps->IsRunning())
    {
        return trap_error.isEmpty() ? tr("not listening")
                                    : tr("reception disabled: %1").arg(trap_error);
    }
    return tr("listening on %1").arg(traps->Describe());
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
    RearmPump();
}

void Agent::StopTimer()
{
    // Suspends the deadline timer while a modal dialog is up (the automatic
    // MIB-loading prompt emits StopAgentTimer for this). The socket
    // notifiers stay enabled on purpose: a response arriving during the
    // dialog is processed by the next pump instead of waiting for the
    // dialog to close.
    deadline_timer.stop();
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
    connect(s->MainUI()->MIBTree, &MibView::TableViewFromOid,
            this, &Agent::TableViewFrom);
    connect(s->MainUI()->MIBTree, &MibView::VarbindsFromOid,
            this, &Agent::VarbindsFrom);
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
            this, &Agent::Varbinds);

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

    vbui = new Ui_Varbinds();
    vbd = new QDialog(s->MainUI()->MIBTree); 
    vbui->setupUi(vbd);
    connect(vbui->NewOp, &QPushButton::clicked, this, &Agent::VarbindsNew);
    connect(vbui->EditOp, &QPushButton::clicked, this, &Agent::VarbindsEdit);
    connect(vbui->DeleteOp, &QPushButton::clicked, this, &Agent::VarbindsDelete);
    connect(vbui->DeleteAllOp, &QPushButton::clicked, this, &Agent::VarbindsDeleteAll);
    connect(vbui->MoveUpOp, &QPushButton::clicked, this, &Agent::VarbindsMoveUp);
    connect(vbui->MoveDownOp, &QPushButton::clicked, this, &Agent::VarbindsMoveDown);
    connect(vbui->QuitOp, &QPushButton::clicked, this, &Agent::VarbindsQuit);
    connect(vbui->GetOp, &QPushButton::clicked, this, &Agent::VarbindsGet);
    connect(vbui->GetNextOp, &QPushButton::clicked, this, &Agent::VarbindsGetNext);
    connect(vbui->GetBulkOp, &QPushButton::clicked, this, &Agent::VarbindsGetBulk);
    connect(vbui->SetOp, &QPushButton::clicked, this, &Agent::VarbindsSet);
    connect(vbui->VarbindsList, &QTreeWidget::itemSelectionChanged,
            this, &Agent::VarbindsSelected);
    connect(vbui->VarbindsList, &QTreeWidget::itemDoubleClicked,
            this, &Agent::VarbindsEdit);

    connect(&deadline_timer, &QTimer::timeout, this, &Agent::PumpEvents);
    
    // This installation's SNMPv3 engine identity: generated once, kept
    // in the settings (RFC 3411 wants an engine to retain it across
    // restarts). The boot counter is keyed by the same value, so the
    // counter survives exactly as long as the identity does.
    const QByteArray engineBytes = SnmpBEngineId::LoadOrCreate();
    OctetStr engineId(
        reinterpret_cast<const unsigned char *>(engineBytes.constData()),
        static_cast<unsigned long>(engineBytes.size()));
    unsigned int snmpEngineBoots = 0;

    status = getBootCounter(s->GetBootCounterConfigFile().toLatin1().data(), 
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
    status = saveBootCounter(s->GetBootCounterConfigFile().toLatin1().data(), 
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
    v3mp = new v3MP(engineId, snmpEngineBoots, status);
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
    snmp->set_mpv3(v3mp);

    // The v3MP creates a USM object, get the pointer to it
    USM *usm = v3mp->get_usm();
    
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
                usm->load_users(plainPath.toLatin1().data());
                // A pre-envelope plaintext file upgrades on this start
                // (see the agent-profile loader for the same rule).
                ProtectedStore::Publish(plainPath,
                                        s->GetUsmUsersConfigFile(),
                                        UsmCredentialPurpose);
            }
            break;
        case ProtectedStore::Read::TempPath:
            usm->load_users(plainPath.toLatin1().data());
            break;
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

int Agent::Setup(const QString& oid, Request *req, bool usevblist)
{
    if (!snmp)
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
    const bool ok = SetupForProfile(ap, proto, oid, req, usevblist, &error);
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
                            Request *req, bool usevblist,
                            QString *error)
{
    if (!snmp)
    {
        *error = tr("The SNMP session is not ready. Check the startup "
                    "message in the Log tab.");
        return false;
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
        theoid = ConfigPduFromSettings(version3, oid, raw_pdu, ap, usevblist);
    }
    else
    {
        // For SNMPv1/v2c we need a CTarget
        target.reset(new CTarget(*address));

        if (proto == version2c)
        {
            ConfigTargetFromSettings(version2c, target.get(), ap);
            theoid = ConfigPduFromSettings(version2c, oid, raw_pdu, ap,
                                           usevblist);
        }
        else
        {
            ConfigTargetFromSettings(version1, target.get(), ap);
            theoid = ConfigPduFromSettings(version1, oid, raw_pdu, ap,
                                           usevblist);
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
    // The request's budget is recorded here as well: the timeout wording
    // (GateResponse) names what a silent agent was given to answer in.
    request_timeout = qMax(1, ap->GetTimeout());
    request_retries = qMax(0, ap->GetRetries());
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
    // help, because ConfigureTls short-circuits on unchanged settings.
    // Dropping the mappings here makes the NEXT request rebuild them
    // (tls_configured = false) and reconnect.
    // Only stream transports are affected; UDP has no connection to lose.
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
    if (!snmp || !TlsProfileSelected())
        return;
    // The dead TLS socket was watched by a notifier; drop it now (this is a
    // failure path -- no send follows that would re-derive the fd set).
    snmp->RemoveTlsMappings();
    RearmPump();
    tls_configured = false;
    tls_engine_ids.clear();
}

void Agent::ReportSendFailure(QueryResultModel *results, const char *request,
                              int status)
{
    NoteTransportFailure(status);
    results->setStatus(tr("Could not send the %1 request: %2")
                           .arg(QLatin1String(request), ErrorText(status)), true);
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

    QueryResultModel *results = s->MainUI()->Query->results();
    results->beginRun(tr("Query started"));

    if (WalkIsSingleObject(oid))
    {
        const int status = snmp->get(*req.pdu, *req.target);
        // The blocking-call convention (see SendRequest): an answer comes
        // back as 0 or as the response PDU's error-status. A REPORT PDU or
        // an out-of-range MP/USM code is not an answer (see Answered).
        if (Answered(status, *req.pdu))
        {
            AsyncCallback(SNMP_CLASS_ASYNC_RESPONSE, *req.pdu, *req.target, 0);
            // The callback may have found a real failure (a REPORT, an empty
            // response, a PDU error-status); do not paper over it with the
            // explanation.
            if (!results->statusIsError())
                results->setStatus(tr("Finished: 1 request(s), 1 object(s) — a "
                                      "single object with nothing below it, so "
                                      "GET was used."));
        }
        else if (req.pdu->get_type() == sNMP_PDU_REPORT)
        {
            results->setStatus(ReportReason(*req.pdu), true);
        }
        else
        {
            ReportSendFailure(results, "GET", status);
        }
        return;
    }

    AgentProfile *ap = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->AgentProfile->currentText());
    MibModule::AutomaticLoadingPolicy policy = s->MibModuleObj()->LoadingPolicy();
    s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::None);

    requests = 0;
    objects = 0;
    stop = false;
    emit StartWalk(true);

    const Oid root = theoid;

    // Every page must advance past the OID it was seeded with: the
    // re-seed at the loop's end otherwise repeats one identical request
    // forever, and this walk runs on the GUI thread, so Stop cannot
    // reach it.
    Oid walk_seed(root);
    while (!stop)
    {
        const int status = snmp->get_bulk(
            *req.pdu, *req.target, ap ? ap->GetNonRepeaters() : 0,
            ap ? ap->GetMaxRepetitions() : 10);
        if (status < 0) // transport or session failure; see SendRequest
        {
            ReportSendFailure(results, "next GETBULK", status);
            break;
        }

        if (req.pdu->get_error_status())
        {
            results->setStatus(Snmp::error_msg(req.pdu->get_error_status()), true);
            break;
        }
        const int count = req.pdu->get_vb_count();
        if (count == 0)
        {
            results->setStatus(tr("The response contained no variable bindings"),
                               true);
            break;
        }
        Vb last;
        int inScope = 0;
        for (int i = 0; i < count; i++)
        {
            Vb vb;
            req.pdu->get_vb(vb, i);
            if (vb.get_syntax() == sNMP_SYNTAX_ENDOFMIBVIEW)
                break;
            Oid current;
            vb.get_oid(current);
            // GETBULK is lexicographic: once an OID leaves the subtree, so
            // has the walk -- and every vb after that one does too.
            if (current.nCompare(root.len(), root))
                break;
            last = vb;
            inScope++;
        }

        // The page that ends the walk usually carries in-scope rows ahead
        // of the vb that left the subtree or ended the view; rendering only
        // whole pages dropped them. Trim the tail and render the prefix
        // through the same callback the async path uses. The callback owns
        // the request and object counters, so the summary counts what was
        // shown, not what the transport carried.
        if (inScope > 0)
        {
            req.pdu->trim(count - inScope);
            AsyncCallback(SNMP_CLASS_ASYNC_RESPONSE, *req.pdu, *req.target, 0);
        }

        if (inScope < count)
            break;

        Oid next_seed;
        last.get_oid(next_seed);
        if (!(walk_seed < next_seed))
        {
            results->setStatus(
                tr("OID not increasing: the walk stopped at %1")
                    .arg(next_seed.get_printable()), true);
            break;
        }
        walk_seed = next_seed;

        req.pdu->set_vblist(&last, 1);
    }

    const QString summary = stop
        ? tr("Stopped after %1 request(s), %2 object(s)")
              .arg(requests).arg(objects)
        : tr("Finished: %1 request(s), %2 object(s)")
              .arg(requests).arg(objects);
    // The error paths above have already said what went wrong (a send
    // failure, a PDU error); the summary must not paper over those.
    if (!results->statusIsError())
        results->setStatus(summary, false);

    s->MibModuleObj()->SetLoadingPolicy(policy);
    emit StartWalk(false);
}

void Agent::ConfigureTransport(AgentProfile *ap, const Address &target)
{
    if (!snmp || (!ap->UsesTcp() && !ap->UsesTls()))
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
        snmp->get_transport_mappings();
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
    TlsSettings wanted = TlsSettings::FromProfile(ap);
    if (tls_configured && wanted == tls_settings)
        return true;

    if (!wanted.Validate(error))
        return false;

    const QByteArray cert = wanted.certFile.toLocal8Bit();
    const QByteArray key =
        (wanted.keyFile.isEmpty() ? wanted.certFile : wanted.keyFile)
            .toLocal8Bit();
    const QByteArray ca = wanted.caFile.toLocal8Bit();
    const QByteArray passphrase = wanted.passphrase.toLocal8Bit();
    const QByteArray identity = wanted.identity.toLocal8Bit();

    tls_callback.SetPin(wanted.pin.toLatin1());

    // One mapping per address family: the session selects a mapping by
    // address type and IP version, and TLSTM is a client and a server in one
    // object. Port 0 means "never listen"; bind addresses are selectors only.
    const char *families[] = { "0.0.0.0", "::" };
    std::vector<TransportMapping *> mappings;
    for (const char *family : families)
    {
        TLSTM *tls = new TLSTM(TcpAddress(family), cert.constData(),
                               key.constData(), ca.constData(),
                               &tls_callback);
        tls->set_key_passphrase(passphrase.constData());
        tls->set_min_tls_version(wanted.minVersion == 13 ? "TLSv1.3"
                                                         : "TLSv1.2");
        if (!identity.isEmpty())
            tls->set_server_identity(identity.constData());
        tls->set_verify_server_identity(wanted.verifyIdentity);
        tls->set_connect_timeout(
            static_cast<unsigned int>(qMax(1, ap->GetTimeout())) * 1000u);
        mappings.push_back(tls);
    }

    snmp->ReplaceTlsMappings(mappings);
    // The new connection's socket joins the session's fd set; the next send
    // would arm it anyway, but a TLS reconfiguration without an immediate
    // send is possible and the old fd must not linger.
    RearmPump();
    tls_settings = wanted;
    tls_configured = true;
    return true;
}

QString Agent::TlsLastError() const
{
    if (!snmp)
        return QString();
    for (TransportMapping *mapping : snmp->get_transport_mappings())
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
        (status == SNMP_CLASS_TIMEOUT && tls_configured))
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
    probe.set_security_name(ap->GetTlsSecName().toLatin1().constData());

    const int status = snmp->get(discovery, probe);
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
            utarget->set_security_name(ap->GetTlsSecName().toLatin1().data());
        }
        else
        {
            utarget->set_security_model(SNMP_SECURITY_MODEL_USM);
            utarget->set_security_name(ap->GetSecName().toLatin1().data());
        }
    }
    else if ((v == version1) || (v == version2c))
    {
        CTarget *ctarget = (CTarget *)t;
        // set the community
        ctarget->set_readcommunity( ap->GetReadComm().toLatin1().data());
        ctarget->set_writecommunity( ap->GetWriteComm().toLatin1().data());
    }

    // Set the version
    t->set_version(v);

    // Set retries and timeout values
    t->set_retry(ap->GetRetries());
    t->set_timeout(100 * ap->GetTimeout());
}

Oid Agent::ConfigPduFromSettings(snmp_version v, const QString& oid, 
                                 Pdu *p, AgentProfile *ap, bool usevblist)
{
    Vb vb;
    Oid oidobj(oid.toLatin1().data());

    if (usevblist == true)
    {
        p->clear();
        p->set_vblist(vblist.data(), vblist.size());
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
        p->set_context_name(ap->GetContextName().toLatin1().data());
        p->set_context_engine_id(ap->GetContextEngineID().toLatin1().data());
    }

    return oidobj;
}

// The event-driven pump. snmp++ keeps every outstanding request on its
// message queue and documents that an application driving it from an event
// loop must call SNMPProcessPendingEvents() while waiting for responses.
// A poll timer burning idle CPU and putting a fixed floor under every
// response is the wrong shape; instead a QSocketNotifier per session socket
// wakes the pump when a response arrives, and a QTimer armed from snmp++'s
// own next-timeout answer fires only when a retry or timeout is actually
// pending. With nothing outstanding, neither exists.
void Agent::PumpEvents()
{
    // snmp++ holds pevents_mutex across the whole pump, so a nested call
    // would deadlock inside the library rather than merely re-enter here:
    // a modal dialog's event loop can run while a callback is on the
    // stack, and the old poll timer happily fired inside it.
    if (pumping)
        return;
    pumping = true;
    snmp->get_eventListHolder()->SNMPProcessPendingEvents();
    pumping = false;

    // The message queue just changed (responses consumed, retries
    // re-armed, possibly a walk's next request sent from a callback):
    // re-derive both wake-up sources from snmp++'s state.
    RearmPump();
}

void Agent::RearmPump()
{
    SyncNotifiers();
    ArmDeadline();
}

void Agent::SyncNotifiers()
{
    fd_set readfds, writefds, exceptfds;
    int maxfds = 0;
    FD_ZERO(&readfds);
    FD_ZERO(&writefds);
    FD_ZERO(&exceptfds);
    snmp->get_eventListHolder()->SNMPGetFdSets(maxfds, readfds, writefds,
                                              exceptfds);

    // snmp++'s message queue fills readfds only (its write/except sets are
    // ignored), and lists a socket only while messages for it are
    // outstanding -- so with an empty queue the app has no snmp wake-ups
    // at all. The numeric iteration mirrors snmp++'s own HandleEvents(),
    // which walks the same range.
    QSet<int> wanted;
    for (int fd = 0; fd < maxfds; ++fd)
        if (FD_ISSET(fd, &readfds))
            wanted.insert(fd);

    for (int fd : wanted)
    {
        if (read_notifiers.contains(fd))
            continue;
        QSocketNotifier *notifier =
            new QSocketNotifier(fd, QSocketNotifier::Read, this);
        connect(notifier, &QSocketNotifier::activated,
                this, &Agent::PumpEvents);
        read_notifiers.insert(fd, notifier);
    }

    for (auto it = read_notifiers.begin(); it != read_notifiers.end();)
    {
        if (!wanted.contains(it.key()))
        {
            // deleteLater, not delete: a sync can run from the tail of a
            // pump that an activation of the very notifier being removed
            // started.
            it.value()->setEnabled(false);
            it.value()->deleteLater();
            it = read_notifiers.erase(it);
        }
        else
        {
            ++it;
        }
    }
}

void Agent::ArmDeadline()
{
    // snmp++ answers in hundredths of seconds (an old units accident: the
    // target-class timeouts are centiseconds), with UINT_MAX for "nothing
    // pending" and 0 for "already due". The pump processes everything due
    // right before this runs, so 0 can only be a rounding artifact; one
    // more tick is the cheapest safe answer.
    const unsigned long centisecs =
        snmp->get_eventListHolder()->SNMPGetNextTimeout();
    if (centisecs == UINT_MAX)
    {
        deadline_timer.stop();
        return;
    }

    qint64 msecs = static_cast<qint64>(centisecs) * 10;
    if (msecs < 1)
        msecs = 1;
    deadline_timer.start(static_cast<int>(qMin<qint64>(msecs, INT_MAX)));
}

ValueFormatting::View Agent::GetValueView(const MibNodeInfo *node, Vb *vb)
{
    const MibTypeInfo *type = node ? node->Type() : nullptr;

    if (type && type->IsImplicit() &&
        (type->BaseType() != MibBaseType::Enum) &&
        (type->BaseType() != MibBaseType::Bits))
        type = Mib()->ParentType(type);

    if (type)
    {
        MibValue value;
        value.type = type->BaseType();
        const MibBackend *mib = Mib();

        switch (value.type)
        {
        case MibBaseType::Unsigned32:
        {
            unsigned long raw = 0;
            vb->get_value(raw);
            value.unsignedValue = raw;

            // A TIMETICKS object is declared Unsigned32 in some MIBs, but the
            // tag on the wire is what it is: a duration in hundredths of a
            // second, not a count. Rendering it as a number would be wrong by
            // two orders of magnitude to anyone reading "123456789".
            if (vb->get_syntax() == sNMP_SYNTAX_TIMETICKS)
                return ValueFormatting::Ticks(raw);

            return mib->RenderValue(value, type);
        }
        case MibBaseType::Integer32:
        case MibBaseType::Enum:
        {
            long raw = 0;
            vb->get_value(raw);
            value.signedValue = raw;
            return mib->RenderValue(value, type);
        }
        case MibBaseType::ObjectIdentifier:
        {
            Oid val;
            vb->get_value(val);

            for (unsigned int i = 0; i < val.len(); i++)
                value.oid.append(val[i]);

            // An empty OID list is not an OID value; an empty cell is more
            // honest than ".0".
            if (value.oid.isEmpty())
                return ValueFormatting::View();

            return mib->RenderValue(value, type);
        }
        case MibBaseType::OctetString:
        case MibBaseType::Bits: /* Always OCTETS case in the switch below */
        {
            switch(vb->get_syntax())
            {
            case sNMP_SYNTAX_OCTETS:
            {
                static unsigned char buf[5000];
                unsigned long len = 0;
                vb->get_value(buf, len, sizeof(buf));
                value.bytes = QByteArray(reinterpret_cast<const char *>(buf),
                                         static_cast<int>(len));
                return mib->RenderValue(value, type);
            }
            case sNMP_SYNTAX_OPAQUE:
            case sNMP_SYNTAX_IPADDR:
            {
                // Both print as text in snmp++; an IpAddress deserves the
                // address kind so a caller can treat it as one.
                const QString printable =
                    QString::fromLatin1(vb->get_printable_value());

                ValueFormatting::View view;
                view.kind = (vb->get_syntax() == sNMP_SYNTAX_IPADDR)
                                ? ValueFormatting::Kind::Address
                                : ValueFormatting::Kind::Text;
                view.pretty = printable;
                view.full = printable;
                view.raw = printable;
                return view;
            }
            default:
                break;
            }
            // A BITS/OCTETS object whose varbind did not arrive as octets
            // (an agent that answered with a counter, a proxy that rewrote the
            // syntax) still deserves the numeric attempt below rather than a
            // bare printable string. This is the historical fall-through
            // chain, now written down for the compiler.
            [[fallthrough]];
        }
        case MibBaseType::Unsigned64:
        {
            Counter64 cntr64;
            if (vb->get_value(cntr64) == SNMP_CLASS_SUCCESS)
            {
                value.unsignedValue = snmpb::Counter64ToULL(cntr64);
                return mib->RenderValue(value, type);
            }
        }
        case MibBaseType::Unknown:
        default:
            break;
        }
    }

    // The MIB has nothing to say about this varbind: show what the wire said,
    // and mark it as text so no caller treats it as a number.
    ValueFormatting::View view;
    view.kind = ValueFormatting::Kind::Text;
    view.pretty = QString::fromLatin1(vb->get_printable_value());
    view.full = view.pretty;
    view.raw = view.pretty;
    return view;
}

QString Agent::GetPrintableValue(const MibNodeInfo *node, Vb *vb)
{
    return GetValueView(node, vb).pretty;
}

// One synchronous GET for the watch list. The table walk already does
// synchronous round trips on this thread, so one more blocking request for
// a handful of pinned values is the same trade the table view made: simple,
// ordered, and no second event loop to keep alive.
Agent::SingleResult Agent::GetSingleValue(const QString &oid,
                                          ValueFormatting::View *view,
                                          QString *error)
{
    Request req;

    if (Setup(oid, &req) < 0)
    {
        // Setup() reported the concrete cause (address, TLS material) in its
        // own dialog; the row still needs a status naming what did not happen.
        *error = tr("The request was not built: the current agent profile "
                    "cannot be used (see the message just shown).");
        return SingleResult::RequestFailed;
    }

    return SingleGet(std::move(req), view, error);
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
    Request req;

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

    // On failure `req` is untouched -- SetupForProfile's locals owned and
    // freed both objects -- so there is nothing to clean up here.
    if (!SetupForProfile(ap, proto, oid, &req, false, error))
        return SingleResult::RequestFailed;

    return SingleGet(std::move(req), view, error);
}

// The request/response half shared by both single-GET paths above: send,
// classify the failure, render the answer through the formatter the result
// table uses. Takes ownership of the request; it lives until the return.
Agent::SingleResult Agent::SingleGet(Request req,
                                     ValueFormatting::View *view,
                                     QString *error)
{
    const int status = snmp->get(*req.pdu, *req.target);
    // The blocking call returns the PDU's error-status when the agent
    // answered and a negative class code when it did not (see
    // SendRequest). A REPORT PDU or an out-of-range MP/USM code is no
    // answer either (see Answered) -- polls and watches read through
    // here, so a v3 REPORT must not look like a successful probe.
    const bool answered = Answered(status, *req.pdu);
    const int pdu_error = answered ? req.pdu->get_error_status()
                                   : SNMP_ERROR_SUCCESS;
    Vb vb;
    if (answered)
        req.pdu->get_vb(vb, 0);

    if (!answered)
    {
        if (req.pdu->get_type() == sNMP_PDU_REPORT)
            *error = ReportReason(*req.pdu);
        else
            *error = tr("The agent did not answer: %1").arg(ErrorText(status));
        return SingleResult::RequestFailed;
    }

    if (pdu_error != SNMP_ERROR_SUCCESS)
    {
        *error = tr("The agent refused the request: %1")
                     .arg(Snmp::error_msg(pdu_error));
        return SingleResult::AgentRefused;
    }

    switch (vb.get_syntax())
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

    Oid wire_oid;
    vb.get_oid(wire_oid);
    *view = GetValueView(GetNodeFromOid(wire_oid), &vb);
    return SingleResult::Answered;
}

// Longest-prefix MIB lookup: an instance OID resolves to the object that
// defines it.
const MibNodeInfo *Agent::GetNodeFromOid(Oid &oid)
{
    const int oidlen = oid.len();

    if (oidlen <= 0)
        return nullptr;

    QVector<quint32> subids;
    subids.reserve(oidlen);

    for (int idx = 0; idx < oidlen; idx++)
        subids.append(oid[idx]);

    return Mib()->NodeByOid(subids);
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

    return traps->Reply(fd, ipdu, target);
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
QString Agent::ReportReason(Pdu &pdu) const
{
    // The REPORT's single varbind is the counter that failed (usmStats
    // WrongDigests, NotInTimeWindows, UnsupportedSecLevels, ...), and snmp++
    // can name it -- that name is the whole diagnostic value here.
    if (pdu.get_vb_count() == 0)
        return tr("The agent rejected the request");

    Vb report_vb;
    pdu.get_vb(report_vb, 0);
    return tr("The agent rejected the request: %1")
               .arg(Snmp::error_msg(report_vb.get_oid()));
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
                                        SnmpTarget &target)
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
                .arg(request_timeout)
                .arg(request_retries), true);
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

void Agent::AsyncCallback(int reason, Pdu &pdu,
                          SnmpTarget &target, int iswalk)
{
    if (shutting_down)
        return;
    QueryResultModel *results = s->MainUI()->Query->results();
    int vb_error = 0;
    int status;
    Vb vb;   // empty Vb
    int z = 0;
    // Set when a walk's first response leaves the subtree: names what the
    // agent does have and fills the "0 object(s)" summary (see the end label).
    QString walk_empty_note;

    int start_index = 0;
    int pdu_error = 0;
    int pdu_index = 0;
    const ResponseGate gate =
        GateResponse(pdu, results, reason, iswalk, target);
    if (gate.exit == ResponseGate::End)
        goto end;
    if (gate.exit != ResponseGate::Proceed)
        goto cleanup;
    start_index = gate.start_index;
    pdu_error = gate.pdu_error;
    pdu_index = gate.pdu_index;

    requests++;

    for ( z=start_index; z < pdu.get_vb_count(); z++)
    {
        pdu.get_vb( vb, z );

        vb_error = vb.get_syntax();

        // The walk reached the end of what the agent serves. That is a normal
        // end, not an error.
        if (vb_error == sNMP_SYNTAX_ENDOFMIBVIEW)
            goto end;

        Oid tmp;
        vb.get_oid(tmp);

        if ((vb_error != sNMP_SYNTAX_NOSUCHOBJECT) &&
            (vb_error != sNMP_SYNTAX_NOSUCHINSTANCE))
            vb_error = 0;

        // Stop there if we're out of scope. If this is the first response and
        // nothing was taken from it, the agent is telling us that the subtree
        // is empty: remember its next object so the summary can say so instead
        // of a bare "0 object(s)" — that is the difference between "nothing
        // there" and "the walk did not work".
        if (iswalk && tmp.nCompare(theoid.len(), theoid))
        {
            if ((objects == 0) && walk_empty_note.isEmpty())
                walk_empty_note = tr("nothing at or below %1; the agent's next "
                                     "object is %2")
                                      .arg(theoid.get_printable(),
                                           tmp.get_printable());
            goto end;
        }

        objects++;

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
        if (!errorText.isEmpty() && !iswalk)
        {
            const MibNodeInfo *requested = GetNodeFromOid(theoid);
            if (requested &&
                MibInstanceSuffix(requested,
                    QString::fromLatin1(theoid.get_printable())).isEmpty())
            {
                if (requested->Kind() == MibKind::Scalar)
                    errorText += tr(" — %1 is the node of a scalar; its "
                                    "instance is %1.0")
                                     .arg(theoid.get_printable());
                else
                    errorText += tr(" — %1 is a %2 node, not an instance; "
                                    "use Get Next, Bulk or Walk to reach "
                                    "the instances below it")
                                     .arg(theoid.get_printable(),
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

    // Walk request, reissue a get_bulk ...
    if (iswalk && (stop == false))
    {

        // The page's last varbind seeds the next request, and it must
        // strictly advance past the previous seed: an agent answering at
        // or below the OID it was asked for -- or a profile whose
        // NonRepeaters covers the single seed -- otherwise repeats one
        // identical request forever, and only Stop could end it. snmpwalk
        // stops with the same words.
        {
            Oid next_seed;
            vb.get_oid(next_seed);
            if (walk_last_valid && !(walk_last_oid < next_seed))
            {
                results->setStatus(
                    tr("OID not increasing: the walk stopped at %1")
                        .arg(next_seed.get_printable()), true);
                goto end;
            }
            walk_last_oid = next_seed;
        }
        // Issue next get_bulk ...
        // last vb becomes seed of next request
        pdu.set_vblist(&vb, 1);

        // Now do an async get_bulk
        AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                            (s->MainUI()->AgentProfile->currentText());
        status = snmp->get_bulk(pdu, target, ap?ap->GetNonRepeaters():0,
                                ap?ap->GetMaxRepetitions():10,
                                callback_walk, this);

        // Could we send it?
        if (status == SNMP_CLASS_SUCCESS)
        {
            RearmPump();
            return;
        }

        ReportSendFailure(results, "next GETBULK", status);
        goto cleanup;
    }

end:
    {
        QString summary;

        if (iswalk && (objects == 0) && !stop)
        {
            // A walk that returns nothing is a result, not a failure: say what
            // the agent does have, so an empty table cannot be mistaken for a
            // broken query. `walk_empty_note` is set when the first response
            // already left the subtree; without it the agent ended the view.
            summary = walk_empty_note.isEmpty()
                ? tr("Finished: 0 object(s): the agent returned nothing at or "
                     "below %1.").arg(theoid.get_printable())
                : tr("Finished: 0 object(s): %1.").arg(walk_empty_note);
        }
        else
        {
            summary = stop
                ? tr("Stopped after %1 request(s), %2 object(s)")
                      .arg(requests).arg(objects)
                : tr("Finished: %1 request(s), %2 object(s)")
                      .arg(requests).arg(objects);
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
    // The pump re-derives its wake-up sources after every pump; a completed
    // request just means the next re-derivation finds nothing pending and
    // the app goes silent until the user asks for more.
    RearmPump();

    // A walk disabled automatic MIB loading for its own duration; put the
    // configured policy back. Other operations still discard the "Yes to All"
    // answer, which was only ever meant for the operation that asked.
    if (iswalk)
        s->MibModuleObj()->SetLoadingPolicy(walk_policy);
    else
        s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::Default);

    emit StartWalk(false);
    s->MainUI()->actionStop->setEnabled(false);
}

void Agent::AsyncCallbackSet(int reason, Pdu &pdu, SnmpTarget &target)
{
    if (shutting_down)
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
    const ResponseGate gate = GateResponse(pdu, results, reason, 0, target);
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

        objects++;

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
        results->setStatus(tr("Set finished: %1 object(s)").arg(objects));
    else
        results->setStatus(tr("Set failed: %1").arg(last_error), true);

cleanup:
    // The pump re-derives its wake-up sources after every pump; a completed
    // request just means the next re-derivation finds nothing pending and
    // the app goes silent until the user asks for more.
    RearmPump();
}

void Agent::WalkFrom(const QString& oid)
{
    if (TlsProfileSelected())
    {
        WalkTls(oid);
        return;
    }

    int status;

    // Initialize agent & pdu objects
    Request req;
    if (Setup(oid, &req) < 0)
        return;

    // Start a new result set ...
    s->MainUI()->Query->results()->beginRun(tr("Query started"));

    // One object with nothing below it (a scalar's instance, a table cell):
    // a GETBULK walk would return nothing at all. Answer with the value and
    // say why. See WalkIsSingleObject().
    if (WalkIsSingleObject(oid))
    {
        const int status = snmp->get(*req.pdu, *req.target);
        if (status == SNMP_CLASS_SUCCESS)
        {
            AsyncCallback(SNMP_CLASS_ASYNC_RESPONSE, *req.pdu, *req.target, 0);
            // The callback may have found a real failure (a REPORT, an empty
            // response); do not paper over it with the explanation.
            QueryResultModel *results = s->MainUI()->Query->results();
            if (!results->statusIsError())
                results->setStatus(
                    tr("Finished: 1 request(s), 1 object(s) — a single object with "
                       "nothing below it, so GET was used."));
        }
        else
        {
            ReportSendFailure(s->MainUI()->Query->results(), "GET", status);
        }
        return;
    }
    walk_policy = s->MibModuleObj()->LoadingPolicy();
    s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::None);

    // No mid-walk MIB loading: LoadBestModule() would put a modal question in
    // front of a running walk (once per unknown module) and each accepted
    // answer rebuilds the tree, collapsing what the user had open. Names come
    // from the modules already loaded; the rest are shown numerically, which
    // is what every other browser does for an OID it cannot resolve.

    // Clear some global vars
    requests = 0;
    objects  = 0;
    stop = false;
    emit StartWalk(true);
    // The walk's seed bookkeeping starts at the requested OID: the first
    // page must strictly advance past it (see AsyncCallback).
    walk_last_oid = theoid;
    walk_last_valid = true;
    s->MainUI()->actionStop->setEnabled(true);
 
    // Now do an async get_bulk
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    status = snmp->get_bulk(*req.pdu, *req.target, ap?ap->GetNonRepeaters():0,
                            ap?ap->GetMaxRepetitions():10,
                            callback_walk, this);

    // Could we send it?
    if (status == SNMP_CLASS_SUCCESS)
    {
        RearmPump();
    }
    else
    {
        ReportSendFailure(s->MainUI()->Query->results(), "GETBULK", status);
    }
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
        return snmp->get(*req.pdu, *req.target);
    case SnmpOp::GetNext:
        return snmp->get_next(*req.pdu, *req.target);
    case SnmpOp::GetBulk:
        return snmp->get_bulk(*req.pdu, *req.target,
                              ap ? ap->GetNonRepeaters() : 0,
                              ap ? ap->GetMaxRepetitions() : 10);
    case SnmpOp::Set:
        return snmp->set(*req.pdu, *req.target);
    }
    return SNMP_CLASS_INTERNAL_ERROR; // the switch covers all four
}

int Agent::SendAsync(Request &req, SnmpOp op)
{
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    const snmp_callback cb = (op == SnmpOp::Set) ? callback_set : callback;

    switch(op)
    {
    case SnmpOp::Get:
        return snmp->get(*req.pdu, *req.target, cb, this);
    case SnmpOp::GetNext:
        return snmp->get_next(*req.pdu, *req.target, cb, this);
    case SnmpOp::GetBulk:
        return snmp->get_bulk(*req.pdu, *req.target,
                              ap ? ap->GetNonRepeaters() : 0,
                              ap ? ap->GetMaxRepetitions() : 10, cb, this);
    case SnmpOp::Set:
        return snmp->set(*req.pdu, *req.target, cb, this);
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

void Agent::SendRequest(const QString &oid, bool usevblist, SnmpOp op)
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

    // Initialize agent & pdu objects
    Request req;
    if (Setup(request_oid, &req, usevblist) < 0)
        return;

    // Start a new result set ...
    s->MainUI()->Query->results()->beginRun(op == SnmpOp::Set
        ? tr("Set started") : tr("Query started"));

    // Clear some global vars
    requests = 0;
    objects  = 0;
    stop = false;

    const bool tls = TlsProfileSelected();
    const int status = tls ? SendBlocking(req, op) : SendAsync(req, op);

    // snmp++'s blocking calls return the PDU's error-status as the call
    // status when the agent *answered* -- "an error status is a valid pdu,
    // the caller needs to know about it" (uxsnmp.cpp) -- and a negative
    // SNMP_CLASS_* code only when the request never completed. The async
    // send is queue-only and never returns a positive code, so one test
    // separates both worlds here: only a negative status means "could not
    // send"; a positive one still has a response to render, and the
    // callback reports its error-status the way the async run would.
    if (status < 0)
    {
        ReportSendFailure(s->MainUI()->Query->results(), RequestNoun(op),
                          status);
        return;
    }

    // TLS/TSM answered synchronously: render the response now. The async
    // paths arm the pump and wait for the callback.
    if (tls)
    {
        if (op == SnmpOp::Set)
            AsyncCallbackSet(SNMP_CLASS_ASYNC_RESPONSE, *req.pdu, *req.target);
        else
            AsyncCallback(SNMP_CLASS_ASYNC_RESPONSE, *req.pdu, *req.target, 0);
    }
    else
        RearmPump();
}

void Agent::Get(const QString& oid, bool usevblist)
{
    SendRequest(oid, usevblist, SnmpOp::Get);
}

void Agent::GetNext(const QString& oid, bool usevblist)
{
    SendRequest(oid, usevblist, SnmpOp::GetNext);
}

void Agent::GetBulk(const QString& oid, bool usevblist)
{
    SendRequest(oid, usevblist, SnmpOp::GetBulk);
}

void Agent::Set(const QString& oid, bool usevblist)
{
    SendRequest(oid, usevblist, SnmpOp::Set);
}

void Agent::SetFrom(const QString& oid)
{
    // Create and run the mib selection dialog
    MibSelection ms(s, s->MainUI()->MIBTree, "Set Value", MibSelectionFlag::Set | MibSelectionFlag::Value);

    if (ms.run(oid))
    {
        Vb *vb = ms.GetVarbind();
        if (vb)
        {
            vblist.clear();
            vblist += *vb;
            Set(ms.GetOid(), true);
        }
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
            vblist.clear();
            vblist += *vb;
            Set(ms.GetOid(), true);
        }
    }
}

void Agent::Stop()
{
    stop = true;
}

// Deliberately synchronous rather than async: the query table needs the
// complete column list up front (beginTable() lays the model out before the
// first row arrives), and one function holding the whole walk keeps the
// header, the row loop and the status line from drifting apart. The cost is
// that the UI does not repaint while a table walk runs; an async version
// would need a staged request machine that buffers rows between callbacks.
// Revisit if long table walks over slow TLS agents become a reported
// problem.
void Agent::TableViewFrom(const QString& oid)
{
    // Initialize agent & pdu objects
    Request req;
    Vb tvb;
    Oid toid;
    int rows = 0;

    if (Setup(oid, &req) < 0)
        return;

    QueryTableModel *table = s->MainUI()->Query->table();

    // Clear some global vars
    requests = 0;
    objects  = 0;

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

    /* Build the table header. The node list is kept: the cell loop needs the
       same column order, and re-walking Child()/Sibling() for every row was
       an avoidable cost. */
    QStringList columns;
    QVector<const MibNodeInfo *> column_nodes;
    for (const MibNodeInfo *node = mib->Child(pnode); node != nullptr;
         node = mib->Sibling(node))
    {
        columns << node->Name();
        column_nodes << node;
    }

    table->beginTable(tr("Instance"), columns);
    table->setStatus(tr("Collecting table objects…"));

    /* Get next on the parent to find the first entry. */
    tvb.set_oid(poid);
    req.pdu->set_vblist(&tvb, 1);

    Oid roid(poid);
    int first = 1;

    // The OID the row locator was last seeded with; checked in the loop.
    Oid row_seed(poid);

    // Now do a sync get_next. Keep its status: a table request that fails at
    // the transport (or is rejected by v3) must not end the loop silently and
    // report "Finished: 0 row(s)", which reads like an empty table instead of
    // a failure.
    QString stop_reason;
    int next_status = snmp->get_next(*req.pdu, *req.target);
    while (next_status == SNMP_CLASS_SUCCESS)
    {
        if (req.pdu->get_type() == sNMP_PDU_REPORT)
        {
            stop_reason = ReportReason(*req.pdu);
            break;
        }

        req.pdu->get_vb(tvb, 0);
        toid = tvb.get_oid();

        if (first) /* Get the column id we'll iterate on */
        {
            first = 0; /* reset the flag */
            unsigned long column = 0;
            if (!SnmpBTableWalk::LocatorColumn(poid, toid, &column))
            {
                /* Not an instance under this row entry: an empty table,
                   not a failure -- and never a read past the OID. */
                break;
            }
            roid += column;
        }

        // A varbind exception (endOfMibView) applies to v2 only
        if ( tvb.get_syntax() == sNMP_SYNTAX_ENDOFMIBVIEW )
            break;

        /* Stop once the OID leaves the walked column's scope: the walk is done. */
        if (toid.nCompare(roid.len(), roid))
            break;

        /* The row locator must strictly advance: an agent returning the
           OID it was asked for repeats the request forever on the GUI
           thread. snmpwalk stops with the same words. */
        if (!(row_seed < toid))
        {
            stop_reason = tr("OID not increasing: the agent returned %1 "
                             "again").arg(toid.get_printable());
            break;
        }
        row_seed = toid;
        /* Get the instance part */
        const QString rowOid = QString::fromLatin1(roid.get_printable());
        const QString vbOid = QString::fromLatin1(tvb.get_printable_oid());
        QString instance;
        if (vbOid.startsWith(rowOid) && (vbOid.size() > rowOid.size() + 1))
            instance = vbOid.mid(rowOid.size() + 1);   /* past the '.' */

        /* Loop thru all columns of that instance and build the row.
           One GET carries the whole row: with one request per cell a 50x22
           ifTable costs 1 100 round trips, which is minutes on a remote or
           bandwidth-limited agent. v2c marks a missing column per varbind;
           v1 fails the entire PDU (noSuchName), so there the old per-cell
           path stays as a fallback. */
        QStringList cells;
        QStringList raws;   // exact scalars for the CSV export's raw twins
        QVector<Vb> row_vbs(column_nodes.size());
        for (int i = 0; i < column_nodes.size(); i++)
        {
            toid = Oid (column_nodes[i]->OidString().toLatin1().data());
            toid += instance.toLatin1().data();
            row_vbs[i].set_oid(toid);
        }

        req.pdu->set_vblist(row_vbs.data(), row_vbs.size());
        int status = snmp->get(*req.pdu, *req.target);

        if (req.pdu->get_type() == sNMP_PDU_REPORT)
        {
            stop_reason = ReportReason(*req.pdu);
            break;
        }

        const int error = req.pdu->get_error_status();

        // Same convention as SendRequest, with the Answered() guard: a
        // REPORT never reaches here (handled above), and a status above
        // the PDU error range is an MP/USM code, not an answer.
        const bool answered = Answered(status, *req.pdu);
        if (answered)
            req.pdu->get_vblist(row_vbs.data(), row_vbs.size());

        const bool row_failed = !answered ||
                                ((error != SNMP_ERROR_SUCCESS) &&
                                 (error != SNMP_ERROR_NO_SUCH_NAME));
        const bool v1_missing_column = answered &&
                                       (error == SNMP_ERROR_NO_SUCH_NAME);

        if (v1_missing_column)
        {
            // v1: one missing column poisons the PDU, so ask cell by cell and
            // let each one fail (or succeed) on its own.
            for (int i = 0; i < column_nodes.size(); i++)
            {
                Vb svb;
                toid = Oid (column_nodes[i]->OidString().toLatin1().data());
                toid += instance.toLatin1().data();
                svb.set_oid(toid);
                req.pdu->set_vblist(&svb, 1);

                const int cell_status = snmp->get(*req.pdu, *req.target);
                req.pdu->get_vb(svb, 0);

                if ((req.pdu->get_error_status() == SNMP_ERROR_NO_SUCH_NAME) ||
                    (svb.get_syntax() == sNMP_SYNTAX_NOSUCHOBJECT) ||
                    (svb.get_syntax() == sNMP_SYNTAX_NOSUCHINSTANCE) ||
                    (cell_status != SNMP_CLASS_SUCCESS))
                {
                    cells << tr("not available");
                    raws << QString();
                }
                else
                {
                    const ValueFormatting::View view =
                        GetValueView(column_nodes[i], &svb);
                    cells << view.pretty;
                    raws << view.raw;
                }
            }
        }
        else if (row_failed)
        {
            // Timeout, tooBig, an authorization error: one more request per
            // column would only repeat the failure, so the row is reported as
            // unavailable and the walk moves on.
            for (int i = 0; i < column_nodes.size(); i++)
            {
                cells << tr("not available");
                raws << QString();
            }
        }
        else
        {
            for (int i = 0; i < column_nodes.size(); i++)
            {
                Vb &svb = row_vbs[i];
                if ((svb.get_syntax() == sNMP_SYNTAX_NOSUCHOBJECT) ||
                    (svb.get_syntax() == sNMP_SYNTAX_NOSUCHINSTANCE) ||
                    (svb.get_syntax() == sNMP_SYNTAX_ENDOFMIBVIEW))
                {
                    cells << tr("not available");
                    raws << QString();
                }
                else
                {
                    const ValueFormatting::View view =
                        GetValueView(column_nodes[i], &svb);
                    cells << view.pretty;
                    raws << view.raw;
                }
            }
        }

        table->appendRow(instance, cells, raws);
        rows++;

        // Next get_next round trip
        req.pdu->set_vblist(&tvb, 1);
        next_status = snmp->get_next(*req.pdu, *req.target);
    }

    if (!stop_reason.isEmpty())
        table->setStatus(stop_reason, true);
    // A v1 agent answers noSuchName to the get_next that steps past the
    // last row -- the normal end of the table, not a failure (the blocking
    // call returns it as a positive status; see SendRequest). Everything
    // else non-zero genuinely could not read the table to the end.
    else if (next_status != SNMP_CLASS_SUCCESS &&
             next_status != SNMP_ERROR_NO_SUCH_NAME)
        table->setStatus(tr("Could not read the table: %1")
                             .arg(ErrorText(next_status)), true);
    else
        table->setStatus(tr("Finished: %1 row(s)").arg(rows));
}

QString Agent::GetValueString(MibSelection &ms, Vb* vb)
{
    // Get the printable value, with an exception for the ENUMs and C64
    if (!ms.GetValue().isEmpty())
    {
        const MibTypeInfo *type = ms.GetNode() ? ms.GetNode()->Type() : nullptr;

        if (type && (type->BaseType() == MibBaseType::Enum) && 
            (ms.GetSyntaxCode() == sNMP_SYNTAX_INT32))
        {
            return GetPrintableValue(ms.GetNode(), vb);
        }
        else
            if (ms.GetSyntaxCode() == sNMP_SYNTAX_CNTR64)
            {    
                Counter64 cntr64;
                if (vb->get_value(cntr64) == SNMP_CLASS_SUCCESS)
                {
                    MibValue value;
                    value.type = MibBaseType::Unsigned64;
                    value.unsignedValue = snmpb::Counter64ToULL(cntr64);
                    return Mib()->RenderValue(value, nullptr).pretty;
                }
            }
            else
                return vb->get_printable_value();
    }

    return "";
}

void Agent::Varbinds()
{
    vbui->GetBulkOp->setEnabled(s->MainUI()->AgentProtoV1->isChecked()!=true);
    vbd->exec(); 
}

void Agent::VarbindsFrom(const QString& oid)
{
    // Do a background run of the mib selection dialog
    MibSelection ms(s, vbd, tr("New VarBind"), MibSelectionFlags());

    ms.bgrun(oid);

    Vb *vb = ms.GetVarbind();
    if (vb)
    {
        QStringList sl;
        sl << ms.GetName() << ms.GetOid() 
           << ms.GetSyntaxLabel() << GetValueString(ms, vb);

        vb_data data;
        data.vb = *vb;
        data.syntax = ms.GetSyntaxCode();
        data.val = ms.GetValue();
        QTreeWidgetItem *qtwi = new QTreeWidgetItem(sl);
        QVariant qv;
        qv.setValue(data);
        qtwi->setData(0, Qt::UserRole, qv);
        vbui->VarbindsList->addTopLevelItem(qtwi);
        
        vbui->VarbindsList->setCurrentItem(qtwi); 

        vbui->SNMPOps->setEnabled(true);
        vbui->GetBulkOp->setEnabled(s->MainUI()->AgentProtoV1->isChecked()!=true);
    }

    vbd->exec(); 
}

void Agent::VarbindsNew()
{
    // Create and run the mib selection dialog
    MibSelection ms(s, vbd, tr("New VarBind"), MibSelectionFlag::Set | MibSelectionFlag::Value);

    if (ms.run())
    {
        Vb *vb = ms.GetVarbind();
        if (vb)
        {
            QStringList sl;
            sl << ms.GetName() << ms.GetOid() 
               << ms.GetSyntaxLabel() << GetValueString(ms, vb);

            vb_data data;
            data.vb = *vb;
            data.syntax = ms.GetSyntaxCode();
            data.val = ms.GetValue();
            QTreeWidgetItem *qtwi = new QTreeWidgetItem(sl);
            QVariant qv;
            qv.setValue(data);
            qtwi->setData(0, Qt::UserRole, qv);
            vbui->VarbindsList->addTopLevelItem(qtwi);

            vbui->SNMPOps->setEnabled(true);
            vbui->GetBulkOp->setEnabled(s->MainUI()->AgentProtoV1->isChecked()!=true);
        }
    }
}

void Agent::VarbindsEdit()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();
    if (items.size() != 1)
    {
        QMessageBox::critical( nullptr, tr("Edit VarBind"),
                tr("Select a single variable binding"), QMessageBox::Ok);
        return;
    }

    // Create and run the mib selection dialog
    MibSelection ms(s, vbd, tr("Edit VarBind"), MibSelectionFlag::Set | MibSelectionFlag::Value);

    vb_data data = items[0]->data(0, Qt::UserRole).value<vb_data>();

    if (ms.run(items[0]->text(1), data.syntax, data.val))
    {
        Vb *vb = ms.GetVarbind();
        if (vb)
        {
            items[0]->setText(0, ms.GetName());
            items[0]->setText(1, ms.GetOid());
            items[0]->setText(2, ms.GetSyntaxLabel());
            items[0]->setText(3, GetValueString(ms, vb));
 
            data.vb = *vb;
            data.syntax = ms.GetSyntaxCode();
            data.val = ms.GetValue();
            QVariant qv;
            qv.setValue(data);
            items[0]->setData(0, Qt::UserRole, qv);
        }
    }
}

void Agent::VarbindsDelete()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();

    QTreeWidgetItem *next = vbl->itemBelow(items[items.size()-1]);
    if (!next)
        next = vbl->itemAbove(items[items.size()-1]);

    for (int i = 0; i < items.size(); i++)
        delete vbl->takeTopLevelItem(vbl->indexOfTopLevelItem(items[i]));

    if (next)
        vbl->setCurrentItem(next); 

    if (vbui->VarbindsList->topLevelItemCount() == 0)
        vbui->SNMPOps->setEnabled(false);
}

void Agent::VarbindsDeleteAll()
{
    vbui->VarbindsList->clear();

    if (vbui->VarbindsList->topLevelItemCount() == 0)
        vbui->SNMPOps->setEnabled(false);
}

// External C function
bool CompareItemPositions(QTreeWidgetItem *i1, QTreeWidgetItem *i2)
{
    return (i1->treeWidget()->indexOfTopLevelItem(i1) < 
            i1->treeWidget()->indexOfTopLevelItem(i2));
}

void Agent::VarbindsMoveUp()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();
    bool cleared = false;

    std::sort(items.begin(), items.end(), CompareItemPositions);

    for (int i = 0; i < items.size(); i++)
    {
        int idx = vbl->indexOfTopLevelItem(items[i]);
        int previdx = vbl->indexOfTopLevelItem(vbl->itemAbove(items[i]));

        if (previdx >= 0)
        {
            if (!cleared)
            {
                vbl->clearSelection();
                cleared = true;
            }

            QTreeWidgetItem *item = vbl->takeTopLevelItem(idx);

            vbl->insertTopLevelItem(previdx, item);
            item->setSelected(true);
        }
        else
            break;
    }
}

void Agent::VarbindsMoveDown()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();
    bool cleared = false;

    std::sort(items.begin(), items.end(), CompareItemPositions);

    for (int i = items.size()-1; i >= 0; i--)
    {
        int idx = vbl->indexOfTopLevelItem(items[i]);
        int nextidx = vbl->indexOfTopLevelItem(vbl->itemBelow(items[i]));

        if (nextidx > 0)
        {
            if (!cleared)
            {
                vbl->clearSelection();
                cleared = true;
            }

            QTreeWidgetItem *item = vbl->takeTopLevelItem(idx);

            vbl->insertTopLevelItem(nextidx, item);
            item->setSelected(true);
        }
        else
            break;
    }
}

void Agent::VarbindsQuit()
{
    vbd->accept();
}

void Agent::VarbindsBuildList()
{
    QTreeWidget *vbl = vbui->VarbindsList;

    vblist.clear();

    for(int i = 0; i < vbl->topLevelItemCount(); i++)
        vblist += vbl->topLevelItem(i)->data(0, Qt::UserRole).value<vb_data>().vb; 
}

void Agent::VarbindsGet()
{
    // Build the vblist
    VarbindsBuildList();

    // Do the operation 
    Get("", true);
}

void Agent::VarbindsGetNext()
{
    // Build the vblist
    VarbindsBuildList();

    // Do the operation 
    GetNext("", true);
}

void Agent::VarbindsGetBulk()
{
    // Build the vblist
    VarbindsBuildList();

    // Do the operation 
    GetBulk("", true);
}

void Agent::VarbindsSet()
{
    // Build the vblist
    VarbindsBuildList();

    // Do the operation 
    Set("", true);
}

// Controls buttons to gray out
void Agent::VarbindsSelected()
{
    QList<QTreeWidgetItem *> items = vbui->VarbindsList->selectedItems();

    if (items.isEmpty())
    {
        vbui->EditOp->setEnabled(false);
        vbui->DeleteOp->setEnabled(false);
        vbui->MoveUpOp->setEnabled(false);
        vbui->MoveDownOp->setEnabled(false);
    }
    else
    {
        vbui->EditOp->setEnabled(true);
        vbui->DeleteOp->setEnabled(true);
        vbui->MoveUpOp->setEnabled(true);
        vbui->MoveDownOp->setEnabled(true);
    }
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
    while (snmp->get_next(*req.pdu, *req.target) == SNMP_CLASS_SUCCESS)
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

    // Wait for the result and then query the proper instance
    res = dprompt.exec();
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


