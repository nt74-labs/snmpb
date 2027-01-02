// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QApplication>
#include <QInputDialog>
#include <QLineEdit>
#include <QMessageBox>
#include <QDate>
#include <QDateTime>
#include <QSettings>
#include <QDialog>

#include "mibview.h"
#include "protectedstore.h"
#include <QFile>
#include <QTemporaryFile>
#include <algorithm>
#include "agent.h"

#include "usmprofile.h"
#include "snmpengine.h"
#include "vbview.h"
#include "valueformatter.h"
#include "valueparser.h"
#include "syntaxnames.h"
#include "mibbackend.h"
#include "mibmodule.h"
#include "engineid.h"
#include "querymodels.h"
#include "preferences.h"
#include "netaddress.h"
#include "privilegedports.h"
#include "tablewalk.h"
#include "mibselection.h"
#include <QSet>
#include <QHostInfo>
#include <QHostAddress>
#include <QSocketNotifier>
#include <QTimer>
#include <climits>


// The Agent: the request engine's owner (net-snmp behind the seam, ADR
// 0010), plus the delivery callbacks the engine invokes.

Agent::Agent(Snmpb *snmpb)
{
    s = snmpb;

    trapcount = 1;

    // The flipped engine (ADR 0010 stage 6b): net-snmp behind the seam,
    // built by the adapter's factory (the app's TU cannot name either
    // adapter's headers - and only one adapter remains). Sessions open
    // per target at Open; listeners bind per trap-port spec; there is
    // no startup transport ladder to fail - a preference the OS cannot
    // serve shows up as that listener's own error text.
    engine = SnmpB::CreateNetSnmpEngine(this);

    // The trap receiver lives on the engine (stage 1c); its delivery
    // callback lands in TrapDelivered.
    trap_enabled_ = QSettings().value("network/trapenabled", true).toBool();
    if (trap_enabled_)
    {
        QString traperr;
        if (!StartTrapReceiver(&traperr))
            trap_error = traperr;
    }
}

void Agent::EnsureTrapCount(unsigned int next)
{
    if (next > trapcount)
        trapcount = next;
}
Agent::~Agent()
{
    // The engine dies first (the snmp++ excision removed its session
    // graph teardown with it): an outstanding request's
    // SESSION_DESTROYED-era callbacks must not touch freed UI, and the
    // adapter's shutting_down_ flag answers that the same way.

    delete engine;

    // The varbinds form's Ui struct is ours (the dialog itself is parented
    // to the tree and goes with the window).
    delete varbinds;
}

bool Agent::GetStartupResult(QString &err)
{
    // With one engine there is no startup transport ladder that could
    // fail: the engine builds lazily per target, and the trap receiver
    // reports its own bind errors in the status line.
    err = QString();
    return true;
}

bool Agent::StartTrapReceiver(QString *error, bool allowElevation)
{
    Q_UNUSED(allowElevation)
    // "udp:162" binds all IPv4 interfaces, "udp6:162" all IPv6; a specific
    // interface address becomes "udp:ADDR:PORT" (or "udp6:[ADDR]:PORT") and
    // uses only that address family's port. The preferences disable the
    // stack as before.
    const auto specFor = [](const QString &protocol, const QString &address,
                            int port) {
        if (address.isEmpty())
            return QStringLiteral("%1:%2").arg(protocol).arg(port);
        if (protocol == QLatin1String("udp6"))
            return QStringLiteral("udp6:[%1]:%2").arg(address).arg(port);
        return QStringLiteral("udp:%1:%2").arg(address).arg(port);
    };
    const QString bindAddress = s->PreferencesObj()->GetTrapBindAddress();
    QStringList specs;
    if (bindAddress.isEmpty())
    {
        if (s->PreferencesObj()->GetEnableIPv4())
            specs << specFor(QStringLiteral("udp"), QString(),
                             s->PreferencesObj()->GetTrapPort4());
        if (s->PreferencesObj()->GetEnableIPv6())
            specs << specFor(QStringLiteral("udp6"), QString(),
                             s->PreferencesObj()->GetTrapPort6());
    }
    else
    {
        QHostAddress address;
        const bool parsed = address.setAddress(bindAddress);
        const bool isV6 =
            (parsed && address.protocol() == QAbstractSocket::IPv6Protocol) ||
            (!parsed && bindAddress.contains(QLatin1Char(':')));
        if (isV6)
        {
            if (s->PreferencesObj()->GetEnableIPv6())
                specs << specFor(QStringLiteral("udp6"), bindAddress,
                                 s->PreferencesObj()->GetTrapPort6());
        }
        else if (s->PreferencesObj()->GetEnableIPv4())
        {
            specs << specFor(QStringLiteral("udp"), bindAddress,
                             s->PreferencesObj()->GetTrapPort4());
        }
    }
    if (specs.isEmpty())
        return true;

#ifdef Q_OS_LINUX
    if (allowElevation)
    {
        QString privilegeError;
        const auto askPassword = [](const QString &prompt, bool *ok)
        {
            return QInputDialog::getText(QApplication::activeWindow(),
                                         QStringLiteral("SnmpB"), prompt,
                                         QLineEdit::Password, QString(), ok);
        };
        if (!SnmpB::PrivilegedPorts::Acquire(specs, &privilegeError,
                                             askPassword))
        {
            *error = privilegeError;
            return false;
        }
    }
#endif

    // The receiver's USM users: the profile store, verbatim (the
    // protocol ints are the store's own space, the passphrases UTF-8;
    // the engine localizes the keys, RFC 3414). The manager does not
    // exist yet during startup - the receiver restarts once it does
    // (snmpb.cpp), and the users land then.
    QVector<SnmpB::EngineUsmUser> users;
    const auto states = s->UPManagerObj() ? s->UPManagerObj()->Users()
                                          : QVector<USMProfileState>();
    for (const USMProfileState &state : states)
    {
        if (state.name.trimmed().isEmpty())
            continue;   // the dialog's blank auto-row, RFC 3414 forbids
        SnmpB::EngineUsmUser user;
        user.name = state.name;
        user.authProto = state.authproto;
        user.authPass = state.authpass;
        user.privProto = state.privproto;
        user.privPass = state.privpass;
        // The binding must survive this copy: the receiver seeds its
        // sender-localized clone from it (the state already holds
        // raw bytes).
        user.trapEngineId = state.trapEngineId;
        users.append(user);
    }

    return engine->Listen(specs, users,
        [](const SnmpB::EngineNotification &note, void *cbdata)
        { static_cast<Agent *>(cbdata)->TrapDelivered(note); },
        this, error);
}
void Agent::RestartTrapReceiver()
{
    // Only re-open what was open. Stopping the receiver is how a user hands
    // the port to another tool; changing an unrelated preference afterwards
    // must not take it back behind their back.
    if (trap_enabled_)
    {
        SetTrapReceiverEnabled(true);   // re-opens on the new ports, emits
        return;
    }

    emit TrapReceiverChanged();
}

void Agent::SetTrapReceiverEnabled(bool enabled)
{
    trap_enabled_ = enabled;
    {
        QSettings settings;
        settings.setValue("network/trapenabled", enabled);
        settings.sync();
    }
    if (!enabled)
    {
        engine->Unlisten();
        trap_error.clear();
        emit TrapReceiverChanged();
        return;
    }
    // Release the current sockets before the new ones bind: on Windows a
    // second bind of the same port fails while the old socket is held, and
    // on Linux the privileged helper needs the port free for the same
    // reason.
    engine->Unlisten();

    QString error;
    if (StartTrapReceiver(&error, true))
        trap_error.clear();
    else
        trap_error = error;

    emit TrapReceiverChanged();
}

bool Agent::IsTrapReceiverEnabled() const
{
    return trap_enabled_;
}

bool Agent::IsTrapReceiverListening() const
{
    return engine->IsListening();
}

void Agent::ReleaseTrapReceiverForRestart()
{
    engine->Unlisten();
}

QString Agent::GetTrapReceiverStatus() const
{
    if (!engine->IsListening())
    {
        if (!trap_enabled_)
            return tr("not listening");
        return trap_error.isEmpty() ? tr("not listening")
                                    : tr("reception disabled: %1").arg(trap_error);
    }
    return tr("listening on %1").arg(engine->ListenerDescribe());
}


// A notification that arrived but could not be decoded (unknown USM user, bad
// digest, undecodable packet). It is shown in the trap log rather than dropped:
// "nothing arrives" and "arrives and is rejected" look identical otherwise,
// and the difference is the whole answer while debugging traps.
void Agent::AddRejectedTrap(const SnmpB::EngineNotification &note)
{
    if (!s->TrapObj())
        return;

    const QString reason = note.detail;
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
           << (note.sourceAddress.isEmpty()
                   ? QStringLiteral("-") : note.sourceAddress)
           << (note.sourceAddress.isEmpty()
                   ? QStringLiteral("-")
                   : QString::number(note.sourcePort));

    TrapItem *ti = s->TrapObj()->Add(
        QString(), values, empty, empty, empty, empty, empty,
        QString(), tr("Notification rejected: %1").arg(reason));
    s->TrapObj()->NotificationComplete(ti);
}
void Agent::StartTrapTimer()
{
    // Legacy name from the polled design: notification reception does not go
    // through the session pump at all (see the comment at the top of
    // app/netsnmptrapreceive.h), so there is nothing periodic to start. The trap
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

void Agent::Init()
{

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


    // (The pump's wake-up wiring lives in the engine itself.)
    
    // This installation's SNMPv3 engine identity: generated once, kept
    // in the settings (RFC 3411 wants an engine to retain it across
    // restarts). The boot counter is keyed by the same value, so the
    // counter survives exactly as long as the identity does. The
    // engine owns the file formats and the v3 processor; this side
    // owns the identity policy and the words around a failure.
    const QByteArray engineBytes = SnmpBEngineId::LoadOrCreate();
    QString engine_error;

    unsigned int snmpEngineBoots = engine->BootCounterLoad(
        s->GetBootCounterConfigFile(), engineBytes, &engine_error);
    if (!engine_error.isEmpty())
    {
        const QString err = tr("The SNMPv3 engine boot counter could not be "
                               "read from %1:\n%2.\n\n"
                               "SNMPv3 requests still work; the counter starts "
                               "from zero, so an agent that remembers this "
                               "client may answer NotInTimeWindow until it is "
                               "relearned.")
                                .arg(s->GetBootCounterConfigFile(),
                                     engine_error);
        s->MainUI()->LogOutput->appendPlainText(err);
        QMessageBox::warning(nullptr, tr("SnmpB"), err, QMessageBox::Ok);
    }

    // increase the boot counter
    snmpEngineBoots++;

    // save the boot counter
    if (!engine->BootCounterSave(s->GetBootCounterConfigFile(), engineBytes,
                                 snmpEngineBoots, &engine_error))
    {
        const QString err = tr("The SNMPv3 engine boot counter could not be "
                               "written to %1:\n%2.\n\n"
                               "Fix the permissions of that directory. Without "
                               "the counter, an agent may reject this client's "
                               "requests as replays after a restart.")
                                .arg(s->GetBootCounterConfigFile(),
                                     engine_error);
        s->MainUI()->LogOutput->appendPlainText(err);
        QMessageBox::warning(nullptr, tr("SnmpB"), err, QMessageBox::Ok);
    }

    if (!engine->LocalEngineId(engineBytes, snmpEngineBoots, &engine_error))
    {
        const QString err = tr("The SNMPv3 message processing model could not "
                               "be created: %1.\n\n"
                               "SNMPv1 and v2c are unaffected; SNMPv3 requests "
                               "will fail until this is fixed.")
                                .arg(engine_error);
        s->MainUI()->LogOutput->appendPlainText(err);
        QMessageBox::warning(nullptr, tr("SnmpB"), err, QMessageBox::Ok);
    }

    // Load the USM users from a file, if any. The stored file may be an
    // encrypted envelope, which the engine's loader cannot read:
    // materialize it into a temporary plaintext file first
    // (protectedstore.h).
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
                if (!engine->SeedUsers(plainPath, &engine_error))
                    s->MainUI()->LogOutput->appendPlainText(
                        tr("The USM user file %1 could not be loaded "
                           "(%2). SNMPv3 requests will fail with Unknown "
                           "SecurityName until the users are re-entered.")
                            .arg(plainPath, engine_error));
                // A pre-envelope plaintext file upgrades on this start
                // (see the agent-profile loader for the same rule).
                ProtectedStore::Publish(plainPath,
                                        s->GetUsmUsersConfigFile(),
                                        UsmCredentialPurpose);
            }
            break;
        case ProtectedStore::Read::TempPath:
            if (!engine->SeedUsers(plainPath, &engine_error))
                s->MainUI()->LogOutput->appendPlainText(
                    tr("The USM user file %1 could not be loaded (%2). "
                       "SNMPv3 requests will fail with Unknown "
                       "SecurityName until the users are re-entered.")
                        .arg(plainPath, engine_error));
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

void Agent::EndOperation(OperationContext *ctx)
{
    for (auto it = ops.begin(); it != ops.end(); ++it)
        if (it->get() == ctx)
        {
            ops.erase(it);
            return;
        }
}

// The agent's error-status words (0..18, RFC 3416 / RFC 2576), in the
// spelling the status lines and log tabs have always shown - snmp++'s
// own table, kept verbatim (uxsnmp.cpp's pErrs) so no sentence an
// operator has matched a log against changes with the engine swap.
QString ErrorStatusText(int status)
{
    switch (status)
    {
    case 0:  return QStringLiteral("Success");
    case 1:  return QStringLiteral("SNMP: Response PDU Too Big");
    case 2:  return QStringLiteral("SNMP: Variable does not exist");
    case 3:  return QStringLiteral("SNMP: Cannot modify variable: Bad Value");
    case 4:  return QStringLiteral("SNMP: Cannot modify object, Read Only");
    case 5:  return QStringLiteral("SNMP: Cannot perform operation, General Error");
    case 6:  return QStringLiteral("SNMP: Cannot access variable, No Access");
    case 7:  return QStringLiteral("SNMP: Cannot create/modify variable, Wrong Type");
    case 8:  return QStringLiteral("SNMP: Cannot create/set variable, Wrong Length");
    case 9:  return QStringLiteral("SNMP: Cannot create/set variable, Wrong Encoding");
    case 10: return QStringLiteral("SNMP: Cannot create/set variable, Wrong Value");
    case 11: return QStringLiteral("SNMP: Cannot create variable, Creation Not Allowed");
    case 12: return QStringLiteral("SNMP: Cannot create/set variable, Inconsistent Value");
    case 13: return QStringLiteral("SNMP: Cannot create/set variable, Resource Unavailable");
    case 14: return QStringLiteral("SNMP: Cannot create/set variable, Commit Failed");
    case 15: return QStringLiteral("SNMP: Cannot create/set variable, Undo Failed");
    case 16: return QStringLiteral("SNMP: Cannot perform operation, Authorization Error");
    case 17: return QStringLiteral("SNMP: Cannot create/set variable, Not Writable");
    case 18: return QStringLiteral("SNMP: Cannot create variable, Inconsistent Name");
    default: return QStringLiteral("SNMP: Unknown Error Status");
    }
}

// The protocol picker's ints, snmp++'s version1/version2c/version3 value
// space (the requests' proto parameter and TableWalkContext::version).
constexpr int kProtoV1 = 1;
constexpr int kProtoV2c = 2;
constexpr int kProtoV3 = 3;

// Lexicographic dotted-OID compare, the snmp++ Oid::operator< the walk
// guards used (numeric per arc, not text: "10" > "9").
bool OidLessThan(const QString &a, const QString &b)
{
    const QStringList as = a.split(QLatin1Char('.'), Qt::SkipEmptyParts);
    const QStringList bs = b.split(QLatin1Char('.'), Qt::SkipEmptyParts);
    const int count = qMin(as.size(), bs.size());
    for (int i = 0; i < count; i++)
    {
        const quint64 av = as.at(i).toULongLong();
        const quint64 bv = bs.at(i).toULongLong();
        if (av != bv)
            return av < bv;
    }
    return as.size() < bs.size();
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
    const MibNodeInfo *node = GetNodeFromOid(oid);
    if (!node)
        return false;
    if ((node->Kind() != MibKind::Scalar) && (node->Kind() != MibKind::Column))
        return false;

    return !MibInstanceSuffix(node, oid).isEmpty();
}




QString Agent::GetPrintableValue(const MibNodeInfo *node,
                                 const SnmpB::EngineVb *vb)
{
    if (!vb)
        return QString();
    return VbValueView(node, *vb).pretty;
}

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
    const int proto = v3 ? kProtoV3 : (v2 ? kProtoV2c : kProtoV1);

    SnmpB::EngineTarget target;
    if (!SetupSingle(ap, proto, oid, &target, error))
        return SingleResult::RequestFailed;

    return SingleGet(target, oid, view, error);
}

// The setup half the single-GET paths share: the Ui form derives the
// current profile and protocol and keeps the modal report the interactive
// paths expect; the core validates, maps the profile onto the
// engine-neutral target and binds the engine. No dialogs in the core,
// because the caller may be a timer driven poll.
bool Agent::SetupSingleUi(const QString &oid, SnmpB::EngineTarget *target,
                          QString *error, bool validate_oid)
{
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    if (!ap)
        return false;

    // The protocol the radio buttons select; the profile only records what
    // the agent supports.
    int proto = kProtoV1;
    if (s->MainUI()->AgentProtoV3->isChecked())
        proto = kProtoV3;
    else if (s->MainUI()->AgentProtoV2->isChecked())
        proto = kProtoV2c;

    if (!SetupSingle(ap, proto, oid, target, error, validate_oid))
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
                        SnmpB::EngineTarget *target, QString *error,
                        bool validate_oid)
{
    // The OID text is the user's field: reject an unusable one before any
    // request is built, with the cause named. Explicit-varbind requests
    // carry their own OIDs instead (SendRequest validated them).
    if (validate_oid)
    {
        const QString oid_error = SnmpBValueParser::ValidateOid(oid);
        if (!oid_error.isEmpty())
        {
            *error = tr("The OID of this request is not valid: %1")
                         .arg(oid_error);
            return false;
        }
    }

    // A v1/v2c TLS request is not a thing the protocol defines, so say so
    // instead of sending a message the agent will discard.
    if (ap->UsesTls() && proto != kProtoV3)
    {
        *error = tr("The TLS profile \"%1\" requires SNMPv3 (TSM). "
                    "Select SNMPv3 for this agent.").arg(ap->GetName());
        return false;
    }

    // The profile mapped onto the engine-neutral target: the wire fields
    // only, the adapter builds its own objects from them.
    target->addressText = NetAddress::Normalized(ap->GetAddresses().value(0)) +
                          QLatin1Char('/') + ap->GetPort().trimmed();
    target->version = (proto == kProtoV3) ? SnmpB::EngineVersion::V3
                      : ((proto == kProtoV2c) ? SnmpB::EngineVersion::V2c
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

Agent::SingleResult Agent::SingleGet(const SnmpB::EngineTarget &target,
                                     const QString &oid,
                                     ValueFormatting::View *view,
                                     QString *error)
{
    Q_UNUSED(target)
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::Get;
    SnmpB::EngineVb request_vb;
    // The shared scalar-instance rule, not a verbatim relay: this path is
    // the silent background consumers (poll ticks, watch refreshes), whose
    // seed OIDs come from stored definitions rather than a dialog the user
    // can correct when the agent complains. A poll or watch named with the
    // bare scalar node used to send the node verbatim and record a
    // noSuchName every tick; it now names the instance, and an explicit
    // instance seed still passes through untouched.
    request_vb.oid = MibInstantiatedOid(MibNodeForOid(oid), oid);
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

    if (response.errorStatus != 0)
    {
        *error = tr("The agent refused the request: %1")
                     .arg(ErrorStatusText(response.errorStatus));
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
    case 0x80:   // noSuchObject
        *error = tr("No Such Object");
        return SingleResult::AgentRefused;
    case 0x81:   // noSuchInstance
        *error = tr("No Such Instance");
        return SingleResult::AgentRefused;
    case 0x82:   // endOfMibView
        *error = tr("End of MIB View");
        return SingleResult::AgentRefused;
    default:
        break;
    }

    *view = VbValueView(VbNodeFromOid(vb.oid), vb);
    return SingleResult::Answered;
}

// Longest-prefix MIB lookup: an instance OID resolves to the object
// that defines it.
const MibNodeInfo *Agent::GetNodeFromOid(const QString &oid)
{
    return VbNodeFromOid(oid);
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
    if (!TlsProfileSelected())
        return;
    // A failed TLS session is closed by the engine; the next Open
    // rebuilds it from the profile.
    engine->ResetTlsMappings();
}

bool Agent::TlsProfileSelected() const
{
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->AgentProfile->currentText());
    return ap && ap->UsesTls();
}

void Agent::ReportSendFailure(QueryResultModel *results, const char *request,
                              const QString &detail)
{
    results->setStatus(tr("Could not send the %1 request: %2")
                           .arg(QLatin1String(request), detail), true);
}

// The engine delivered a notification (or a rejected message): the
// decode happened in the adapter, this renders the log row and answers
// INFORMs (RFC 3417). An INFORM is answered even before the trap window
// exists: the sender holds retransmission timers that read silence as a
// timeout.
void Agent::TrapDelivered(const SnmpB::EngineNotification &note)
{
    // The sockets are open before the trap window exists (see the comment in
    // Snmpb::Snmpb), and the Qt event loop runs inside the startup dialogs, so
    // a notification can arrive here first. Traps are dropped: the log has
    // nowhere to put them yet. An INFORM is not dropped -- it demands a
    // response (RFC 3417), and the sender's retransmission timers read
    // silence as a timeout -- so it is answered from here, window or not.
    if (!s->TrapObj())
    {
        if (note.detail.isEmpty() &&
            note.pdu.type == SnmpB::EnginePduType::Inform &&
            !note.pdu.errorStatus)
        {
            QString reply_error;
            AnswerInform(note, &reply_error);
        }
        return;
    }

    // A message that could not be decoded: the reason is the whole
    // answer (the adapter fills `detail` only on the reject path).
    if (!note.detail.isEmpty())
    {
        AddRejectedTrap(note);
        return;
    }

    QString no, date, time, timestamp, nottype,
            msgtype, version, agtaddr, agtport,
            community, seclevel, ctxname, ctxid, msgid;

    // A v1 trap names the sending agent inside the PDU. The UDP source is
    // only the last hop -- a forwarder or a NAT shows itself there, not
    // the agent -- so the PDU's word wins whenever it carries one; the
    // adapter already applied that rule to the source address.
    QString enterprise = note.pdu.v1Enterprise;

    no = QString("%1").arg(trapcount, 4);
    date = QDate::currentDate().toString(Qt::ISODate);
    time = QTime::currentTime().toString(Qt::ISODate);
    timestamp = ValueFormatting::Ticks(note.pdu.timestamp).pretty;

    const MibNodeInfo *node = GetNodeFromOid(note.pdu.notifyId);
    if (node)
        nottype = MibNameWithInstance(node, note.pdu.notifyId);
    else
        nottype = note.pdu.notifyId;

    switch (note.pdu.type)
    {
    case SnmpB::EnginePduType::V1Trap: msgtype = "Trap(v1)"; break;
    case SnmpB::EnginePduType::Trap:   msgtype = "Trap(v2)"; break;
    case SnmpB::EnginePduType::Inform: msgtype = "Inform";   break;
    case SnmpB::EnginePduType::Report: msgtype = "Report";   break;
    default:                           msgtype = "Unknown";  break;
    }

    switch (note.version)
    {
    case SnmpB::EngineVersion::V1:  version = "SNMPv1";  break;
    case SnmpB::EngineVersion::V2c: version = "SNMPv2c"; break;
    case SnmpB::EngineVersion::V3:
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

    // The source column: reverse-resolved when the log shows agent names.
    // QHostInfo::fromName is the synchronous lookup the old helper did;
    // the trap path already owns this thread for as long as the row
    // build takes, so a slow resolver costs what it always did.
    if (s->PreferencesObj()->GetShowAgentName() == true)
    {
        const QString name = QHostInfo::fromName(note.sourceAddress).hostName();
        if (!name.isEmpty() && name != note.sourceAddress)
            agtaddr = QStringLiteral("%1/%2").arg(name, note.sourceAddress);
        else
            agtaddr = note.sourceAddress;
    }
    else
        agtaddr = note.sourceAddress;

    agtport = QString::number(note.sourcePort);

    if (note.version == SnmpB::EngineVersion::V3)
    {
        ctxname = note.pdu.contextName;
        // The context engine id shows as hex, the way the OctetStr
        // printable rendered it.
        ctxid = QString::fromLatin1(note.pdu.contextEngineId.toHex());
        msgid = QString::number(note.pdu.messageId);
        switch (note.securityLevel)
        {
        case 1:  seclevel = "NoAuthNoPriv"; break;
        case 2:  seclevel = "AuthNoPriv";   break;
        case 3:  seclevel = "AuthPriv";     break;
        default: seclevel = "Unknown";      break;
        }
    }
    else
        community = note.community;

    // Add the trap ...
    QStringList values;
    values << no << date << time << timestamp << nottype
           << msgtype << version << agtaddr << agtport;
    TrapItem *ti = s->TrapObj()->Add(note.pdu.notifyId, values, community,
                                     seclevel, ctxname, ctxid, msgid,
                                     enterprise);

    // Now, loop thru all varbinds and extract info ...
    for (const SnmpB::EngineVb &vb : note.pdu.vbs)
        ti->AddVarBind(vb);

    // If its an inform, we have to reply ...
    if (note.pdu.type == SnmpB::EnginePduType::Inform)
    {
        QString reply_error;
        if (!AnswerInform(note, &reply_error))
            ti->SetError(tr("INFORM not answered: %1").arg(reply_error));
    }

    s->TrapObj()->NotificationComplete(ti);
    trapcount++;
}


bool Agent::AnswerInform(const SnmpB::EngineNotification &note,
                         QString *error)
{
    SnmpB::EnginePdu reply;
    reply.type = SnmpB::EnginePduType::Response;
    reply.requestId = note.pdu.requestId;

    SnmpB::EngineVb uptime;
    uptime.oid = QStringLiteral("1.3.6.1.2.1.1.3.0");
    uptime.syntax = SyntaxTags::TimeTicks;
    uptime.unsignedValue = note.pdu.timestamp;
    reply.vbs.push_back(std::move(uptime));

    SnmpB::EngineVb trapoid;
    trapoid.oid = QStringLiteral("1.3.6.1.6.3.1.1.4.1.0");
    trapoid.syntax = SyntaxTags::Oid;
    const QStringList parts =
        note.pdu.notifyId.split('.', Qt::SkipEmptyParts);
    for (const QString &part : parts)
        trapoid.oidValue.append(part.toUInt());
    reply.vbs.push_back(std::move(trapoid));

    for (const SnmpB::EngineVb &vb : note.pdu.vbs)
        reply.vbs.push_back(vb);

    return engine->ReplyInform(reply, note.sourceAddress,
                               note.sourcePort, error);
}

// Turns one varbind into a result row. The MIB work (finding the defining
// module, loading it when this OID came from a subtree that was not loaded
// yet, naming the type) stays here: the models hold finished strings and know
// nothing about agents or MIBs.
// The framing stays here so the strings keep the Agent translation
// context; the body lives in vbview.cpp.


// See the declaration in agent.h for why a REPORT and an out-of-range
// status both count as "no answer".


// The MIB half of an entry: symbolic name, the object's own OID, the
// inspector's OBJECT-TYPE clauses and the type label. Shared by the
// wire-built entries and the table-cell inspector, which starts from
// the metadata a table walk stored instead of a live varbind.
void Agent::FillEntryMibDetails(QueryResultEntry *entry,
                                const MibNodeInfo *node,
                                const QString &oidString)
{
    entry->name = MibNameWithInstance(node, oidString);
    entry->objectOid = node->OidString();

    // The object half of the inspector. Cached by object OID because a walk
    // asks for the same column once per row; QString sharing makes every copy
    // after the first one a pointer assignment, not a DESCRIPTION per row.
    const QString objectOid = node->OidString();
    auto cached = object_details.constFind(objectOid);
    if (cached == object_details.constEnd())
        cached = object_details.insert(objectOid, DescribeNode(node, Mib()));
    entry->object = cached.value();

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
            entry->tableOid = table->OidString();
        break;
    }
    case MibKind::Row:
    {
        const MibNodeInfo *table = Mib()->Parent(node);

        if (table && (table->Kind() == MibKind::Table))
            entry->tableOid = table->OidString();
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
        entry->type = type->Name();
}

// An inspector opened on a table-view cell. The model kept the cell's
// OID, wire syntax, raw octets and rendered text from the walk that
// filled it; this rebuilds the full entry the inspector expects, with
// the same MIB half a result row carries. No module loading happens
// here: the cell exists because its module was already loaded for the
// walk.
void Agent::ShowCellDetails(const QString &oid, int syntax,
                            const QByteArray &raw, const QString &value,
                            bool present)
{
    QueryResultEntry entry;
    entry.oid = QueryResultModel::normalizeOid(oid);
    entry.syntax = syntax;
    entry.type = SyntaxNames::Label(syntax);
    entry.wireType = entry.type;
    entry.value = value;
    entry.valueFull = value;

    // Keep the octets, same as a wire-built entry: the hex view is the
    // only way to tell encodings apart.
    switch (syntax)
    {
    case SyntaxTags::Octets:
    case SyntaxTags::Opaque:
    case SyntaxTags::IpAddress:
        entry.raw = raw;
        break;
    default:
        break;
    }

    const MibNodeInfo *node = GetNodeFromOid(entry.oid);
    if (node)
        FillEntryMibDetails(&entry, node, entry.oid);

    s->MainUI()->Query->showCellEntry(entry, present);
}


// The neutral form: the same row assembly, reading the converted
// varbind. Synchronous; this one is what
// the engine-delivered replies run through.
QueryResultEntry Agent::MakeResultEntry(const SnmpB::EngineVb &evb,
                                        const QString &errorText)
{
    QueryResultEntry entry;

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
    case SyntaxTags::Octets:
    case SyntaxTags::Opaque:
    case SyntaxTags::IpAddress:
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
        node = GetNodeFromOid(oidString);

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
        const ValueFormatting::View view = VbValueView(nullptr, evb);
        entry.value = view.pretty;
        entry.valueFull = view.full;
        entry.valueRaw = view.raw;
        entry.valueKind = static_cast<int>(view.kind);
        return entry;
    }

    FillEntryMibDetails(&entry, node, oidString);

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
        if (ctx.iswalk && (gate.pdu_error == 2))   // noSuchName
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
            results->setStatus(ErrorStatusText(gate.pdu_error), true);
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

        if (vb_error == 0x82)   // endOfMibView
            break;

        if ((vb_error != 0x80) &&   // noSuchObject
            (vb_error != 0x81))      // noSuchInstance
            vb_error = 0;

        ctx->objects++;

        if (pdu_error && (z+1 == pdu_index))
            last_error = ErrorStatusText(pdu_error);
        else if (vb_error == 0x80)   // noSuchObject
            last_error = tr("No Such Object");
        else if (vb_error == 0x81)   // noSuchInstance
            last_error = tr("No Such Instance");

        QueryResultEntry entry = MakeResultEntry(vb, last_error);
        entry.agent = ctx->groupAgent;
        results->appendEntry(entry);

        if (!last_error.isEmpty())
            break;
    }

    if (last_error.isEmpty())
        results->setStatus(tr("Set finished: %1 object(s)").arg(ctx->objects));
    else
        results->setStatus(tr("Set failed: %1").arg(last_error), true);

    if (!stop && last_error.isEmpty() && ContinueGroup(ctx))
        return;
cleanup:
    CleanupOperation(ctx);
}
// The neutral body every response callback runs through (stage
// 1b-ii-2): the reply is already converted into the engine-neutral
// shape and the failure wording the engine chose is in `detail`.
// Returns true when a walk must issue its next page; the engine path
// never continues on its own.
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
        if (vb_error == 0x82)   // endOfMibView
            goto end;

        if ((vb_error != 0x80) &&   // noSuchObject
            (vb_error != 0x81))     // noSuchInstance
            vb_error = 0;

        // Stop there if we're out of scope. If this is the first response and
        // nothing was taken from it, the agent is telling us that the subtree
        // is empty: remember its next object so the summary can say so instead
        // of a bare "0 object(s)" — that is the difference between "nothing
        // there" and "the walk did not work".
        if (ctx->iswalk &&
            !(vb.oid == ctx->root ||
              vb.oid.startsWith(ctx->root + QLatin1Char('.'))))
        {
            if ((ctx->objects == 0) && walk_empty_note.isEmpty())
                walk_empty_note = tr("nothing at or below %1; the agent's next "
                                     "object is %2")
                                      .arg(ctx->root, vb.oid);
            goto end;
        }

        ctx->objects++;

        QString errorText;
        if (pdu_error && (z+1 == pdu_index))
            errorText = ErrorStatusText(pdu_error);
        else if (vb_error == 0x80)   // noSuchObject
            errorText = tr("No Such Object");
        else if (vb_error == 0x81)   // noSuchInstance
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
                MibInstanceSuffix(requested, ctx->root).isEmpty())
            {
                if (requested->Kind() == MibKind::Scalar)
                    errorText += tr(" — %1 is the node of a scalar; its "
                                    "instance is %1.0")
                                     .arg(ctx->root);
                else
                    errorText += tr(" — %1 is a %2 node, not an instance; "
                                    "use Get Next, Bulk or Walk to reach "
                                    "the instances below it")
                                     .arg(ctx->root,
                                          requested->Kind() == MibKind::Table
                                              ? tr("table") :
                                          requested->Kind() == MibKind::Column
                                              ? tr("table column")
                                              : tr("group"));
            }
        }
        QueryResultEntry entry = MakeResultEntry(vb, errorText);
        entry.agent = ctx->groupAgent;
        results->appendEntry(entry);

        // A scoped refresh answers the surface the operator is looking
        // at. The table view rewrites the cell that holds this OID in
        // place; the inspector follows through showCellEntry, which is a
        // no-op unless it is bound to exactly this cell. An error answer
        // reaches the inspector but leaves the shown value alone.
        if (ctx->scoped)
        {
            s->MainUI()->Query->table()->patchCellByOid(entry);
            s->MainUI()->Query->showCellEntry(entry, false);
        }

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
        const QString next_seed = pdu.vbs.back().oid;
        if (ctx->walk_last_valid && !OidLessThan(ctx->walk_last_oid, next_seed))
        {
            results->setStatus(
                tr("OID not increasing: the walk stopped at %1")
                    .arg(next_seed), true);
            goto end;
        }
        ctx->walk_last_oid = next_seed;
        /* Progress, so a two-minute walk is not a silent window: the status
         * line the operator is already watching, and the busy bar the view
         * shows for as long as those updates keep coming. Stop keeps working;
         * a modal question here is what the walk must never do. */
        {
            const QString progress = WalkProgressText(ctx, tr("Walking"),
                                                      tr("objects"),
                                                      ctx->objects);
            if (!progress.isEmpty())
            {
                results->setStatus(progress);
                results->pulseProgress();
            }
        }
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
                     "below %1.").arg(ctx->root)
                : tr("Finished: 0 object(s): %1.").arg(walk_empty_note);
        }
        else
        {
            const int shownRequests = ctx->totalRequests + ctx->requests;
            const int shownObjects = ctx->totalObjects + ctx->objects;
            summary = stop
                ? tr("Stopped after %1 request(s), %2 object(s)")
                      .arg(shownRequests).arg(shownObjects)
                : tr("Finished: %1 request(s), %2 object(s)")
                      .arg(shownRequests).arg(shownObjects);
        }

        // Duplicates are normal for a bulk walk and worth reporting: they are
        // what a table that prints the same instance twice looks like.
        if (results->duplicateCount() > 0)
            summary += tr(", %1 duplicate OID(s) collapsed")
                           .arg(results->duplicateCount());

        // A walk that stalled on a non-increasing OID has already said
        // A scoped refresh never rewrites the status line: the summary on
        // it belongs to the run the operator is still reading. The row
        // itself already carries the refresh's outcome.
        if (!results->statusIsError() && !ctx->scoped)
            results->setStatus(summary);
    }
    if (!stop && !results->statusIsError() && ContinueGroup(ctx))
        return false;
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

// The progress line a running walk or table walk shows. Refreshes at most four
// times a second: the status label is read, not measured, and one update per
// page would be one per 25 objects. The rate is live, the elapsed time grows,
// and past a threshold the line says how to get out -- the honest substitute
// for a size estimate an SNMP agent cannot give.
QString Agent::WalkProgressText(OperationContext *ctx, const QString &verb,
                                const QString &noun, qint64 done)
{
    /* obj/row counts beyond this are where an operator needs to know that
     * stopping is possible and normal, not a failure. */
    const qint64 noisy = 5000;

    const qint64 now = QDateTime::currentMSecsSinceEpoch();
    if (ctx->started_ms == 0)
        ctx->started_ms = now;
    if ((ctx->progress_ms != 0) && ((now - ctx->progress_ms) < 250))
        return QString();
    ctx->progress_ms = now;

    const qint64 ms = qMax<qint64>(1, now - ctx->started_ms);
    const qint64 rate = qRound64((done * 1000.0) / ms);

    QString text = tr("%1: %2 %3, %4/s, %5 s")
                       .arg(verb)
                       .arg(done)
                       .arg(noun)
                       .arg(rate)
                       .arg(ms / 1000);
    if (done >= noisy)
        text += tr(" - large result, Esc stops it");
    return text;
}

// The walk's next page: the seed the neutral body stored, the page
// budget the context captured (12.4 step 3: the continuation must not
// re-read the profile combo box, because the user may have switched
// profiles while the walk runs).
void Agent::ContinueWalk(OperationContext *ctx)
{
    QueryResultModel *results = s->MainUI()->Query->results();

    SnmpB::EnginePdu request;
    // v1 carries no GETBULK PDU: page GETBULK on v2c/v3, step GETNEXT
    // on v1, same end rules either way.
    request.type = ctx->walkv1 ? SnmpB::EnginePduType::GetNext
                               : SnmpB::EnginePduType::GetBulk;
    request.nonrepeaters = ctx->nonrepeaters;
    request.maxrepetitions = ctx->maxrepetitions;
    SnmpB::EngineVb seed;
    seed.oid = ctx->walk_last_oid;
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


void Agent::WalkFrom(const QString& oid)
{
    // The wire side (stage 6a-2): the engine opens the same target the
    // old Setup built; the operation's context gets its budget from
    // the target. TLS rides the same async pages - the TSM
    // detour is gone.
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(oid, &target, &bind_error))
        return;
    // Start a new result set ...
    s->MainUI()->Query->results()->beginRun(tr("Query started"));
    // Results replace any table surface: the pane goes back to its
    // translated name.
    s->MainUI()->QueryL->setText(
        qApp->translate("MainW", "Query Results"));

    // One object with nothing below it (a scalar's instance, a table cell):
    // a GETBULK walk would return nothing at all. Answer with the value and
    // say why. See WalkIsSingleObject().
    if (WalkIsSingleObject(oid))
    {
        ops.push_back(std::make_unique<OperationContext>(this));
        OperationContext *ctx = ops.back().get();
        ctx->root = oid;
        ctx->timeout = qMax(1, target.timeout);
        ctx->retries = qMax(0, target.retries);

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
    ops.push_back(std::make_unique<OperationContext>(this));
    OperationContext *ctx = ops.back().get();
    ctx->iswalk = 1;
    ctx->root = oid;
    ctx->timeout = qMax(1, target.timeout);
    ctx->retries = qMax(0, target.retries);
    ctx->policy = s->MibModuleObj()->LoadingPolicy();
    AgentProfile *groupProfile = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->AgentProfile->currentText());
    if (groupProfile)
    {
        ctx->groupTargets = groupProfile->GetAddresses();
        ctx->groupPort = groupProfile->GetPort().trimmed();
        ctx->groupTemplate = target;
        ctx->groupAgent = target.addressText;
        ctx->groupIsWalk = true;
    }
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
    ctx->walkv1 = (target.version == SnmpB::EngineVersion::V1);

    stop = false;
    emit StartWalk(true);
    // The walk's seed bookkeeping starts at the requested OID: the first
    // page must strictly advance past it (see AsyncCallback).
    ctx->walk_last_oid = oid;
    ctx->walk_last_valid = true;
    s->MainUI()->actionStop->setEnabled(true);

    // Now send the walk's first page through the seam: GETBULK on
    // v2c/v3, a GETNEXT step on a v1 profile (same request the
    // continuation sends). Reply pages arrive through the pump and
    // continue via EngineResponseDelivered.
    SnmpB::EnginePdu request;
    request.type = ctx->walkv1 ? SnmpB::EnginePduType::GetNext
                               : SnmpB::EnginePduType::GetBulk;
    request.nonrepeaters = ctx->nonrepeaters;
    request.maxrepetitions = ctx->maxrepetitions;
    SnmpB::EngineVb seed;
    seed.oid = oid;
    request.vbs.push_back(std::move(seed));
    ctx->groupRequest = request;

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

// The neutral request PDU for one query operation: the command, the
// varbinds (the GET family sends valueless ones named by the OID text;
// the explicit-varbind forms keep theirs) and the GetBulk page budget.
// Shared by the async send and the TLS blocking render, so both
// branches send the same wire request.
SnmpB::EnginePdu Agent::MakeRequestPdu(SnmpOp op, const QString &oid,
                                       const QVector<SnmpB::EngineVb> *vbs)
{
    SnmpB::EnginePdu request;
    request.type = (op == SnmpOp::Get)     ? SnmpB::EnginePduType::Get
                 : (op == SnmpOp::GetNext) ? SnmpB::EnginePduType::GetNext
                 : (op == SnmpOp::Set)     ? SnmpB::EnginePduType::Set
                                           : SnmpB::EnginePduType::GetBulk;
    if (vbs != nullptr && !vbs->isEmpty())
    {
        for (const SnmpB::EngineVb &vb : *vbs)
            request.vbs.push_back(vb);
    }
    else
    {
        SnmpB::EngineVb evb;
        evb.oid = oid;
        request.vbs.push_back(std::move(evb));
    }

    // The GetBulk page budget: the profile's, captured now (the
    // continuation reads the context, not the combo box).
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile
                        (s->MainUI()->AgentProfile->currentText());
    request.nonrepeaters = ap ? ap->GetNonRepeaters() : 0;
    request.maxrepetitions = ap ? ap->GetMaxRepetitions() : 10;
    return request;
}

void Agent::SendRequest(const QString &oid,
                        const QVector<SnmpB::EngineVb> *vbs,
                        SnmpOp op, bool scoped)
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
        request_oid = MibInstantiatedOid(GetNodeFromOid(oid), oid);

    // The explicit-varbind forms (Set Value, Multiple Varbinds) name
    // their own OIDs: the empty `oid` is not a request OID, so validate
    // each varbind instead and tell the setup to skip the field check.
    const bool explicit_vbs = vbs != nullptr && !vbs->isEmpty();
    if (explicit_vbs)
    {
        for (const SnmpB::EngineVb &vb : *vbs)
        {
            const QString oid_error = SnmpBValueParser::ValidateOid(vb.oid);
            if (!oid_error.isEmpty())
            {
                QMessageBox::warning(nullptr, tr("SnmpB"),
                    tr("The OID of this request is not valid: %1")
                        .arg(oid_error), QMessageBox::Ok);
                return;
            }
        }
    }

    // The wire side (stage 6a-3): the setup validates and fills the
    // operation's context; the wire send and the reply delivery go
    // through the seam. Every transport rides the same async path -
    // the snmp++ TLS detour (a msgID the TSM response did not carry)
    // is gone; net-snmp's TSM answers with the id the pending map keys
    // on.
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(request_oid, &target, &bind_error, !explicit_vbs))
        return;

    ops.push_back(std::make_unique<OperationContext>(this));
    OperationContext *ctx = ops.back().get();
    ctx->root = request_oid;
    ctx->timeout = qMax(1, target.timeout);
    ctx->retries = qMax(0, target.retries);
    ctx->scoped = scoped ? 1 : 0;

    // A full operation starts a new result set; a scoped refresh patches
    // the one on screen instead.
    if (!scoped)
    {
        s->MainUI()->Query->results()->beginRun(tr("Query started"));
        // Results replace any table surface: the pane goes back to its
        // translated name.
        s->MainUI()->QueryL->setText(
            qApp->translate("MainW", "Query Results"));
    }

    stop = false;

    SnmpB::EnginePdu request = MakeRequestPdu(op, request_oid, vbs);
    AgentProfile *groupProfile = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->AgentProfile->currentText());
    if (groupProfile)
    {
        ctx->groupTargets = groupProfile->GetAddresses();
        ctx->groupPort = groupProfile->GetPort().trimmed();
        ctx->groupTemplate = target;
        ctx->groupAgent = target.addressText;
        ctx->groupIsSet = (op == SnmpOp::Set);
    }
    ctx->groupRequest = request;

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


void Agent::RefreshOid(const QString& oid)
{
    // The scoped form of a GET: same request on the wire, but the answer
    // patches the row the operator is looking at instead of clearing the
    // result set (see OperationContext::scoped).
    SendRequest(oid, nullptr, SnmpOp::Get, /*scoped=*/true);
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
void Agent::Get(const QVector<SnmpB::EngineVb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::Get);
}

void Agent::GetNext(const QVector<SnmpB::EngineVb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::GetNext);
}

void Agent::GetBulk(const QVector<SnmpB::EngineVb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::GetBulk);
}

void Agent::Set(const QVector<SnmpB::EngineVb> &vbs)
{
    SendRequest("", &vbs, SnmpOp::Set);
}

void Agent::SetFrom(const QString& oid)
{
    // Create and run the mib selection dialog
    MibSelection ms(s, s->MainUI()->MIBTree, "Set Value", MibSelectionFlag::Set | MibSelectionFlag::Value);

    if (ms.run(oid))
    {
        const SnmpB::EngineVb *vb = ms.GetVarbind();
        if (vb)
            Set(QVector<SnmpB::EngineVb>{*vb});
    }
}

void Agent::SetFromValue(const QString& oid, int syntax, const QString& value)
{
    MibSelection ms(s, s->MainUI()->MIBTree, "Set Value", MibSelectionFlag::Set | MibSelectionFlag::Value);

    // Only text is prefilled. For an enumeration the editor is a combo box
    // keyed on the numeric value, and the rendered form ("up(1)") would be
    // read as 0 and preselect the wrong entry. A blank field is honest; a
    // silently wrong one is not.
    const QString initial = (syntax == SyntaxTags::Octets) ? value : QString();

    if (ms.run(oid, syntax, initial))
    {
        const SnmpB::EngineVb *vb = ms.GetVarbind();
        if (vb)
        {
            Set(QVector<SnmpB::EngineVb>{*vb});
        }
    }
}

void Agent::SetRowStatus(const QString& oid, int value)
{
    SnmpB::EngineVb vb;
    vb.oid = oid;
    vb.syntax = SyntaxTags::Int32;
    vb.signedValue = value;
    Set(QVector<SnmpB::EngineVb>{vb});
}

void Agent::Stop()
{
    stop = true;
}


static QString SnapshotRawValue(const SnmpB::EngineVb &vb)
{
    switch (vb.syntax)
    {
    case SyntaxTags::Int32:
        return QString::number(vb.signedValue);
    case SyntaxTags::Counter32:
    case SyntaxTags::Gauge32:
    case SyntaxTags::TimeTicks:
    case SyntaxTags::Counter64:
        return QString::number(vb.unsignedValue);
    case SyntaxTags::Octets:
    case SyntaxTags::Opaque:
    case SyntaxTags::IpAddress:
    case SyntaxTags::Bits:
        return QString::fromLatin1(vb.bytes.toHex());
    case SyntaxTags::Oid:
    {
        QString joined;
        for (int i = 0; i < vb.oidValue.size(); i++)
        {
            if (i)
                joined += QLatin1Char('.');
            joined += QString::number(vb.oidValue.at(i));
        }
        return joined;
    }
    default:
        return vb.printable;
    }
}

bool Agent::TakeSnapshot(const QStringList &rootsIn)
{
    lastSnapshotError_.clear();
    if (!ops.empty())
    {
        lastSnapshotError_ = tr("Another operation is already running.");
        emit SnapshotFinished(false);
        return false;
    }

    QStringList roots = rootsIn;
    if (roots.isEmpty())
    {
        static const char *const defaults[] = {
            "1.3.6.1.2.1.1",     // system
            "1.3.6.1.2.1.2",     // interfaces
            "1.3.6.1.2.1.4",     // IP
            "1.3.6.1.2.1.6",     // TCP
            "1.3.6.1.2.1.7",     // UDP
            "1.3.6.1.2.1.25.1",  // host resources system
            "1.3.6.1.2.1.25.2"   // host resources storage
        };
        for (const char *root : defaults)
            roots << QString::fromLatin1(root);
    }
    for (const QString &root : roots)
    {
        const QString oidError = SnmpBValueParser::ValidateOid(root);
        if (!oidError.isEmpty())
        {
            lastSnapshotError_ = tr("The OID of this request is not valid: %1")
                                     .arg(oidError);
            emit SnapshotFinished(false);
            return false;
        }
    }

    SnmpB::EngineTarget target;
    QString error;
    if (!SetupSingleUi(roots.first(), &target, &error))
    {
        lastSnapshotError_.clear();
        return false;
    }

    ops.push_back(std::make_unique<SnapshotContext>(this));
    SnapshotContext *ctx = static_cast<SnapshotContext *>(ops.back().get());
    ctx->roots = roots;
    ctx->rootIndex = 0;
    ctx->current = roots.first();
    ctx->timeout = qMax(1, target.timeout);
    ctx->retries = qMax(0, target.retries);
    ctx->policy = s->MibModuleObj()->LoadingPolicy();
    s->MibModuleObj()->SetLoadingPolicy(
        MibModule::AutomaticLoadingPolicy::None);
    ctx->snapshot.agent = target.addressText;
    ctx->snapshot.createdAt =
        QDateTime::currentDateTimeUtc().toString(Qt::ISODate);

    stop = false;
    emit StartWalk(true);
    s->MainUI()->actionStop->setEnabled(true);
    SendSnapshotNext(ctx);
    return true;
}

void Agent::SendSnapshotNext(SnapshotContext *ctx)
{
    if (stop)
    {
        ctx->failed = true;
        ctx->error = tr("Snapshot stopped.");
        FinishSnapshot(ctx);
        return;
    }

    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetNext;
    SnmpB::EngineVb seed;
    seed.oid = ctx->current;
    request.vbs.push_back(std::move(seed));

    QString sendError;
    const bool queued = engine->SendAsync(request,
        [this](SnmpB::EngineEvent event, const SnmpB::EnginePdu &pdu,
               const QString &detail, void *cbdata)
        {
            SnapshotResponseDelivered(
                event, pdu, detail, static_cast<SnapshotContext *>(cbdata));
        },
        ctx, &sendError);
    if (!queued)
    {
        ctx->failed = true;
        ctx->error = sendError;
        FinishSnapshot(ctx);
        return;
    }
    engine->RearmPump();
}

void Agent::SnapshotResponseDelivered(SnmpB::EngineEvent event,
                                      const SnmpB::EnginePdu &pdu,
                                      const QString &detail,
                                      SnapshotContext *ctx)
{
    if (engine->ShuttingDown())
        return;
    if (stop)
    {
        ctx->failed = true;
        ctx->error = tr("Snapshot stopped.");
        FinishSnapshot(ctx);
        return;
    }
    if (event != SnmpB::EngineEvent::Response)
    {
        ctx->failed = true;
        ctx->error = detail.isEmpty() ? tr("Snapshot failed.") : detail;
        FinishSnapshot(ctx);
        return;
    }
    if (pdu.type == SnmpB::EnginePduType::Report)
    {
        ctx->failed = true;
        ctx->error = VbReportReason(pdu);
        FinishSnapshot(ctx);
        return;
    }
    if (pdu.errorStatus != 0)
    {
        ctx->failed = true;
        ctx->error = ErrorStatusText(pdu.errorStatus);
        FinishSnapshot(ctx);
        return;
    }
    if (pdu.vbs.empty())
    {
        AdvanceSnapshotRoot(ctx);
        return;
    }

    const SnmpB::EngineVb &first = pdu.vbs.front();
    const QString root = ctx->roots.at(ctx->rootIndex);
    const bool exception =
        first.syntax == 0x80 || first.syntax == 0x81 || first.syntax == 0x82;
    if (exception || first.oid == ctx->current ||
        (first.oid != root &&
         !first.oid.startsWith(root + QLatin1Char('.'))))
    {
        AdvanceSnapshotRoot(ctx);
        return;
    }

    const QString raw = SnapshotRawValue(first);
    DeviceSnapshot::Entry entry;
    entry.oid = first.oid;
    entry.type = SyntaxNames::CsvField(first.syntax);
    entry.value = first.printable.isEmpty() ? raw : first.printable;
    entry.raw = raw;
    ctx->objects.insert(entry.oid, entry);
    ctx->current = first.oid;
    SendSnapshotNext(ctx);
}

void Agent::AdvanceSnapshotRoot(SnapshotContext *ctx)
{
    ctx->rootIndex++;
    if (ctx->rootIndex >= ctx->roots.size())
    {
        FinishSnapshot(ctx);
        return;
    }
    ctx->current = ctx->roots.at(ctx->rootIndex);
    SendSnapshotNext(ctx);
}

void Agent::FinishSnapshot(SnapshotContext *ctx)
{
    const bool ok = !ctx->failed;
    if (ok)
    {
        ctx->snapshot.objects.clear();
        for (auto it = ctx->objects.constBegin();
             it != ctx->objects.constEnd(); ++it)
            ctx->snapshot.objects.append(it.value());
        lastSnapshot_ = ctx->snapshot;
        lastSnapshotError_.clear();
    }
    else
        lastSnapshotError_ = ctx->error;

    s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
    engine->RearmPump();
    EndOperation(ctx);
    emit StartWalk(false);
    s->MainUI()->actionStop->setEnabled(false);
    emit SnapshotFinished(ok);
}

bool Agent::ContinueGroup(OperationContext *ctx)
{
    if (ctx->groupTargets.size() <= 1 ||
        ctx->groupIndex + 1 >= ctx->groupTargets.size() || stop)
        return false;

    // Called from inside the net-snmp response callback. Opening the next
    // target closes the current session, and snmp_sess_close() under
    // snmp_sess_timeout() corrupts the library's request iteration; defer
    // the target switch to the next event-loop turn, after the pump and
    // callback have unwound.
    const int next = ctx->groupIndex + 1;
    QTimer::singleShot(0, this, [this, ctx, next] {
        StartGroupTarget(ctx, next);
    });
    return true;
}

void Agent::StartGroupTarget(OperationContext *ctx, int next)
{
    if (stop)
    {
        s->MainUI()->Query->results()->setStatus(
            tr("Stopped after %1 request(s), %2 object(s)")
                .arg(ctx->totalRequests + ctx->requests)
                .arg(ctx->totalObjects + ctx->objects));
        CleanupOperation(ctx);
        return;
    }

    SnmpB::EngineTarget target = ctx->groupTemplate;
    target.addressText = NetAddress::Normalized(ctx->groupTargets.at(next)) +
                         QLatin1Char('/') + ctx->groupPort;
    QString openError;
    if (!engine->Open(target, &openError))
    {
        s->MainUI()->Query->results()->setStatus(
            tr("Could not open %1: %2").arg(target.addressText, openError),
            true);
        CleanupOperation(ctx);
        return;
    }
    ctx->totalRequests += ctx->requests;
    ctx->totalObjects += ctx->objects;
    ctx->groupIndex = next;
    ctx->groupAgent = target.addressText;
    ctx->requests = 0;
    ctx->objects = 0;
    ctx->walk_last_oid = ctx->root;
    ctx->walk_last_valid = true;
    ctx->progress_ms = 0;
    ctx->started_ms = 0;

    QString sendError;
    const bool queued = engine->SendAsync(ctx->groupRequest,
        [this](SnmpB::EngineEvent event, const SnmpB::EnginePdu &pdu,
               const QString &detail, void *cbdata)
        {
            OperationContext *context = static_cast<OperationContext *>(cbdata);
            if (context->groupIsWalk)
                EngineResponseDelivered(event, pdu, detail, context);
            else if (context->groupIsSet)
                AsyncCallbackSetEngine(event, pdu, detail, context);
            else
                AsyncCallbackEngine(event, pdu, detail, context);
        },
        ctx, &sendError);
    if (!queued)
    {
        s->MainUI()->Query->results()->setStatus(
            tr("Could not send to %1: %2").arg(target.addressText, sendError),
            true);
        CleanupOperation(ctx);
        return;
    }
    engine->RearmPump();
}

// The table view is a staged asynchronous walk (12.4 step 4c): each round
// is one request whose callback comes back through the pump, so the UI
// repaints and Stop works while a large or slow table fills. The machine
// lives in TableWalkContext; this function lays the model out and starts
// the locator round.
void Agent::TableViewFrom(const QString& oid)
{
    /* The wire side first (stage 6a-2): the same target the request
     * carried, on the engine. */
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(oid, &target, &bind_error))
        return;

    QueryTableModel *table = s->MainUI()->Query->table();

    /* The walk starts at the selected node: its OID and its backend node. */
    const MibNodeInfo *pnode = GetNodeFromOid(oid);
    const MibBackend *mib = Mib();

    /* The walk only makes sense from a table or a row entry. */
    if (!pnode ||
        ((pnode->Kind() != MibKind::Row) &&
         (pnode->Kind() != MibKind::Table)))
    {
        table->setStatus(tr("Aborting: the selection is not a table or a row"), true);
        return;
    }


    /* The pane names the live surface. Capture the table's display name
       before the descend to the row entry below replaces the pointer. */
    const QString table_display_name = pnode->Name();
    /* If the oid is the table element, get the row entry element */
    QString row_entry_oid;
    if (pnode->Kind() == MibKind::Table)
    {
        pnode = mib->Child(pnode);
        if (!pnode)
        {
            table->setStatus(tr("Aborting: the table has no row"), true);
            return;
        }

        row_entry_oid = pnode->OidString();
    }
    else
    {
        row_entry_oid = oid;
    }

    /* Build the table header. Column names and OIDs are copied as strings:
       the rounds arrive over separate event-loop turns, and a MIB reload
       mid-walk must not leave the machine holding node pointers that the
       rebuild freed. */
    QStringList columns;
    QStringList column_oids;
    QString row_status_oid;
    for (const MibNodeInfo *node = mib->Child(pnode); node != nullptr;
         node = mib->Sibling(node))
    {
        columns << node->Name();
        column_oids << node->OidString();
        const MibTypeInfo *type = node->Type();
        if (type && type->IsImplicit())
        {
            if (const MibTypeInfo *parent = mib->ParentType(type))
                type = parent;
        }
        if (type)
        {
            const QString type_name = type->Name();
            if (type_name.compare(QLatin1String("RowStatus"),
                                  Qt::CaseInsensitive) == 0 ||
                type_name.compare(QLatin1String("EntryStatus"),
                                  Qt::CaseInsensitive) == 0)
                row_status_oid = node->OidString();
        }
    }

    table->setTableOid(oid);
    table->setRowStatusOid(row_status_oid);
    table->beginTable(tr("Instance"), columns);

    /* "<agent> - <table>": the names are runtime values (profile and MIB
       node), so no translation. A results run resets the label at its
       beginRun call sites. */
    s->MainUI()->QueryL->setText(
        QStringLiteral("%1 - %2")
            .arg(s->MainUI()->AgentProfile->currentText().trimmed(),
                 table_display_name));
    table->setStatus(tr("Collecting table objects…"));

    ops.push_back(std::make_unique<TableWalkContext>(this));
    TableWalkContext *ctx =
        static_cast<TableWalkContext *>(ops.back().get());
    ctx->iswalk = 1;
    ctx->root = oid;
    ctx->timeout = qMax(1, target.timeout);
    ctx->retries = qMax(0, target.retries);
    ctx->row_entry = row_entry_oid;
    ctx->row_seed = row_entry_oid;   // the locator answer must advance past it

    ctx->column_oids = column_oids;
    ctx->version = target.version == SnmpB::EngineVersion::V3
        ? kProtoV3
        : target.version == SnmpB::EngineVersion::V2c ? kProtoV2c
                                                      : kProtoV1;
    AgentProfile *groupProfile = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->AgentProfile->currentText());
    if (groupProfile)
    {
        ctx->groupTargets = groupProfile->GetAddresses();
        ctx->groupPort = groupProfile->GetPort().trimmed();
        ctx->groupTemplate = target;
        ctx->groupAgent = target.addressText;
    }
    // No mid-walk MIB loading, same as a walk: a modal question must not
    // appear between the rounds of a running table.
    ctx->policy = s->MibModuleObj()->LoadingPolicy();
    s->MibModuleObj()->SetLoadingPolicy(MibModule::AutomaticLoadingPolicy::None);

    stop = false;
    emit StartWalk(true);
    s->MainUI()->actionStop->setEnabled(true);

    // Locator round: one get_next on the row entry names the column the
    // walk will iterate on, through the seam.
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetNext;
    SnmpB::EngineVb locator;
    locator.oid = row_entry_oid;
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

        // Not an instance under this row entry (or endOfMibView): an empty
        // table, a normal end, never a read past the OID (see tablewalk.h).
        QString column;
        if (vb.syntax == 0x82 ||   // endOfMibView
            !SnmpBTableWalk::LocatorColumn(ctx->row_entry, vb.oid, &column))
            goto finish;

        ctx->scope = ctx->row_entry + QLatin1Char('.') + column;
        // The locator's GETNEXT already consumed the first instance of
        // its column; start the row scan at the column node itself so
        // the first row is not skipped (a one-row table showed none).
        ctx->row_seed = ctx->scope;
        ctx->state = TableWalkContext::State::Row;

        {
            SnmpB::EnginePdu request;
            request.type = SnmpB::EnginePduType::GetNext;
            SnmpB::EngineVb seed;
            seed.oid = ctx->scope;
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

        if (vb.syntax == 0x82)   // endOfMibView
            goto finish;    // the column is exhausted: normal end

        // Out of the walked column's scope: the table is done.
        if (!vb.oid.startsWith(ctx->scope + QLatin1Char('.')))
            goto finish;

        // The row locator must strictly advance: an agent returning the OID
        // it was asked for repeats the request forever. snmpwalk stops with
        // the same words.
        if (!OidLessThan(ctx->row_seed, vb.oid))
        {
            ctx->stop_reason = tr("OID not increasing: the agent returned %1 "
                                  "again").arg(vb.oid);
            goto finish;
        }
        ctx->row_seed = vb.oid;

        // The instance part, past the scope prefix and its '.'.
        if (vb.oid.size() > ctx->scope.size() + 1)
            ctx->instance = vb.oid.mid(ctx->scope.size() + 1);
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
        if (answered && ctx->version == kProtoV1 &&
            error == 2)   // noSuchName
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
            (error != 0 && error != 2))   // success and noSuchName
        {
            // Timeout, tooBig, an authorization error: asking cell by cell
            // would only repeat the failure once per column. The old
            // synchronous walk appended a row of "not available" here and
            // let the next locator round hit the same failure; this walk
            // stops instead -- the status line says why, and no junk row is
            // filed under a table that was never readable.
            if (answered)
                ctx->stop_reason = tr("Could not read the table: %1")
                                       .arg(ErrorStatusText(error));
            else
                ctx->stop_reason = TableFailureTextEngine(event, detail, ctx);
            goto finish;
        }

        for (int i = 0; i < ctx->column_oids.size() && i < (int)pdu.vbs.size();
             i++)
        {
            const SnmpB::EngineVb &svb = pdu.vbs[i];
            if ((svb.syntax == 0x80) ||   // noSuchObject
                (svb.syntax == 0x81) ||   // noSuchInstance
                (svb.syntax == 0x82))     // endOfMibView
            {
                ctx->cells << tr("not available");
                ctx->raws << QString();
                ctx->cell_oids << ctx->row_oids.value(i);
                ctx->cell_syntaxes << 0;
                ctx->cell_raw << QByteArray();
            }
            else
            {
                const MibNodeInfo *node =
                    GetNodeFromOid(ctx->column_oids[i]);
                const ValueFormatting::View view = VbValueView(node, svb);
                ctx->cells << view.pretty;
                ctx->raws << view.raw;
                ctx->cell_oids << ctx->row_oids.value(i);
                ctx->cell_syntaxes << svb.syntax;
                ctx->cell_raw << svb.bytes;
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
            (pdu.errorStatus == 2) ||   // noSuchName
            (pdu.vbs[0].syntax == 0x80) ||   // noSuchObject
            (pdu.vbs[0].syntax == 0x81);      // noSuchInstance
        const int cell_i = ctx->cell_i;
        ctx->cell_oids << ctx->row_oids.value(cell_i);
        if (unavailable)
        {
            ctx->cells << tr("not available");
            ctx->raws << QString();
            ctx->cell_syntaxes << 0;
            ctx->cell_raw << QByteArray();
        }
        else
        {
            const MibNodeInfo *node =
                GetNodeFromOid(ctx->column_oids[ctx->cell_i]);
            const ValueFormatting::View view = VbValueView(node, pdu.vbs[0]);
            ctx->cells << view.pretty;
            ctx->raws << view.raw;
            ctx->cell_syntaxes << pdu.vbs[0].syntax;
            ctx->cell_raw << pdu.vbs[0].bytes;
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
    {
        const QString instanceLabel = ctx->groupTargets.size() > 1
            ? ctx->groupAgent + QStringLiteral(" / ") + ctx->instance
            : ctx->instance;
        table->appendRow(instanceLabel, ctx->cells, ctx->raws,
                         ctx->cell_oids, ctx->cell_syntaxes, ctx->cell_raw);
    }
    ctx->rows++;
    /* Rows arrive one at a time here, so the count is the honest measure of
     * how far a large table has got. Same status line, same busy bar. */
    {
        const QString progress = WalkProgressText(ctx, tr("Collecting"),
                                                 tr("rows"), ctx->rows);
        if (!progress.isEmpty())
        {
            table->setStatus(progress);
            table->pulseProgress();
        }
    }
    ctx->cells.clear();
    ctx->raws.clear();
    ctx->cell_oids.clear();
    ctx->cell_syntaxes.clear();
    ctx->cell_raw.clear();

    // Next locator round, seeded with the row locator that produced this
    // row.
    ctx->state = TableWalkContext::State::Row;
    {
        SnmpB::EnginePdu request;
        request.type = SnmpB::EnginePduType::GetNext;
        SnmpB::EngineVb seed;
        seed.oid = ctx->row_seed;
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
    if (!stop && ctx->stop_reason.isEmpty() &&
        ctx->groupTargets.size() > 1 &&
        ctx->groupIndex + 1 < ctx->groupTargets.size())
    {
        const int next = ctx->groupIndex + 1;
        QTimer::singleShot(0, this, [this, ctx, next] {
            StartTableGroup(ctx, next);
        });
        return;
    }
    // The loading policy goes back whatever happened; the walk is over and
    // no callback will come for this context.
    s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
    EndOperation(ctx);
    engine->RearmPump();
    emit StartWalk(false);
    s->MainUI()->actionStop->setEnabled(false);
}

void Agent::StartTableGroup(TableWalkContext *ctx, int next)
{
    QueryTableModel *table = s->MainUI()->Query->table();
    auto finishGroup = [&] {
        s->MibModuleObj()->SetLoadingPolicy(ctx->policy);
        EndOperation(ctx);
        engine->RearmPump();
        emit StartWalk(false);
        s->MainUI()->actionStop->setEnabled(false);
    };

    if (stop)
    {
        table->setStatus(tr("Stopped after %1 request(s), %2 row(s)")
                             .arg(ctx->requests).arg(ctx->rows));
        finishGroup();
        return;
    }

    SnmpB::EngineTarget target = ctx->groupTemplate;
    target.addressText = NetAddress::Normalized(ctx->groupTargets.at(next)) +
                         QLatin1Char('/') + ctx->groupPort;
    QString openError;
    if (!engine->Open(target, &openError))
    {
        ctx->stop_reason = tr("Could not open %1: %2")
                               .arg(target.addressText, openError);
        table->setStatus(ctx->stop_reason, true);
        finishGroup();
        return;
    }

    ctx->groupIndex = next;
    ctx->groupAgent = target.addressText;
    ctx->state = TableWalkContext::State::Locator;
    ctx->scope.clear();
    ctx->row_seed = ctx->row_entry;
    ctx->instance.clear();
    ctx->cells.clear();
    ctx->raws.clear();
    ctx->cell_oids.clear();
    ctx->cell_syntaxes.clear();
    ctx->cell_raw.clear();
    ctx->cell_i = 0;
    ctx->requests = 0;
    ctx->stop_reason.clear();

    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetNext;
    SnmpB::EngineVb seed;
    seed.oid = ctx->row_entry;
    request.vbs.push_back(std::move(seed));
    if (ContinueTable(ctx, request, "the group locator request"))
        return;

    if (ctx->stop_reason.isEmpty())
        ctx->stop_reason = tr("Could not send the group locator request");
    table->setStatus(ctx->stop_reason, true);
    finishGroup();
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
    int res = 0;
    QString toid;

    /* The instance picker's round trips ride the engine (stage 6a-2):
     * the walk's loop is synchronous, but the dialog only needs the
     * rows in order before it opens, so a blocking GetNext per row is
     * the simple shape - the engine's timeout is the same budget the
     * interactive walk used. */
    SnmpB::EngineTarget target;
    QString bind_error;
    if (!SetupSingleUi(oid, &target, &bind_error))
        return res;

    /* The walk starts at the selected column: its OID and its backend node. */
    const QString roid_text = oid;
    const MibNodeInfo *pnode = GetNodeFromOid(oid);

    /* No compiled node covers this OID (GetNodeFromOid answers null);
       every other call site guards, this one must too. */
    if (!pnode)
        return res;

    /* Only a column entry defines a walkable instance set. */
    if (pnode->Kind() != MibKind::Column)
        return res;

    // The OID the locator was last seeded with; checked in the loop.
    QString col_seed = roid_text;

    // The instance selection dialog: shown while the walk runs, one row
    // per instance found.
    // Default dialog flags: Qt::WindowTitleHint alone strips the close
    // button and system menu on Windows. Named for the F1 focus map.
    QDialog dlist(s->MainUI()->MIBTree);
    dlist.setObjectName(QStringLiteral("SelectInstanceDialog"));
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

    // Walk the column with blocking get_next rounds while the dialog
    // collects one row per instance.
    bool walking = true;
    while (walking)
    {
        SnmpB::EnginePdu request;
        request.type = SnmpB::EnginePduType::GetNext;
        SnmpB::EngineVb locator;
        locator.oid = col_seed;
        request.vbs.push_back(std::move(locator));

        SnmpB::EnginePdu response;
        QString status_text;
        if (engine->SendBlocking(request, &response, &status_text) !=
                SnmpB::EngineStatus::Answered ||
            response.vbs.size() != 1)
            break;

        const SnmpB::EngineVb &answer = response.vbs.front();
        // A varbind exception (endOfMibView) applies to v2 only
        if (answer.syntax == 0x82)
            break;

        /* Stop once the OID leaves the walked column's scope: the walk is done. */
        if (!answer.oid.startsWith(roid_text + QLatin1Char('.')))
            break;

        toid = answer.oid;

        /* The locator must strictly advance: an agent answering get_next
           with the OID it was given repeats the same request forever on
           the GUI thread. Silence is the only report this walk can make:
           the dialog keeps the rows already collected. */
        if (!OidLessThan(col_seed, toid))
            break;
        col_seed = toid;
        walking = false;   // replaced at the loop's tail

        /* Get & print the instance part. The primer keeps the numeric
         * arcs only (no textual names mid-OID), and an OID equal to
         * the walked root no longer reaches here: the seed check above
         * ends the walk, so the root is never listed as an
         * instance. */
        QString suffix = toid.mid(roid_text.length());
        if (suffix.startsWith(QLatin1Char('.')))
            suffix.remove(0, 1);
        if (!suffix.isEmpty())
            ilist.addItem(suffix);
        // Set up the next get_next round trip
        walking = true;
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
    res = SelectTableInstance(oid, inst);
    if (!res)
        return;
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

    // Default dialog flags; see the instance list dialog above.
    QDialog dprompt(s->MainUI()->MIBTree);
    dprompt.setObjectName(QStringLiteral("TypeInstanceDialog"));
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


