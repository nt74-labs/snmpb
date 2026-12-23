// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include "agentprofile.h"
#include "usmprofile.h"
#include "tlssupport.h"
#include "dialogdraft.h"
#include "netaddress.h"
#include "apppaths.h"
#include "secureconfig.h"
#include <QMessageBox>
#include <QDateTime>
#include <QUuid>
#include <QApplication>
#include <QDir>
#include <QFileDialog>
#include <QFileInfo>
#include <QRegularExpression>
#include <QIntValidator>
#include <QRegularExpressionValidator>
#include <QFileInfo>

#include "protectedstore.h"
#if defined(Q_OS_WIN)
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#else
#include <cerrno>
#include <csignal>
#include <sys/types.h>
#endif

namespace {

bool ProcessAlive(qint64 pid)
{
    if (pid <= 0)
        return false;
#if defined(Q_OS_WIN)
    HANDLE handle = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE,
                                static_cast<DWORD>(pid));
    if (!handle)
        return false;
    DWORD code = 0;
    const bool alive = GetExitCodeProcess(handle, &code) && code == STILL_ACTIVE;
    CloseHandle(handle);
    return alive;
#else
    if (::kill(static_cast<pid_t>(pid), 0) == 0)
        return true;
    return errno == EPERM;
#endif
}


// The plaintext fallback changes the at-rest protection of a stored
// credential file, and it must not be something a user only learns from
// stderr. Status line, once per process: visible for as long as the
// condition holds, and deliberately not a modal -- the same announcement
// from a headless run or an automated UI sweep must not wedge the
// process waiting for a click (protectedstore.cpp logs it once too).
void WarnPlaintextFallbackOnce(Snmpb *snmpb, const QString &what)
{
    static bool said = false;
    if (said)
        return;
    said = true;
    snmpb->MainUI()->Query->showMessage(
        QObject::tr("No operating-system credential store is available "
                    "here, so the %1 stay on disk as plain text, "
                    "readable only by your user account. A machine with "
                    "a keyring or keychain stores them encrypted.")
            .arg(what),
        false);
}
// Populating a page is not an edit, so the widgets whose set*() emits a
// connected signal get blocked while the page is filled: the transport combo,
// the spin boxes, the protocol check boxes and the TLS version/verify pair.
// The line edits are deliberately NOT blocked: blocking a QLineEdit's signals
// also stops it repainting, so the page would show a stale name, address and
// port while the tree already highlights the new profile.

} // namespace

AgentProfileManager::~AgentProfileManager()
{
    // The profiles are plain heap objects (no Qt parent): the manager owns
    // them. This runs in the destructor body, i.e. before the `apw` dialog
    // member is destroyed -- the rows the profiles hold live in that
    // dialog's tree, and ~AgentProfile() must not touch a deleted tree.
    qDeleteAll(agents);
    agents.clear();

    // Explicit order, not member-destruction order: QSettings must flush
    // (a no-op, every save already synced) while the working file still
    // exists, and the working file's cleanup must run after that. As
    // parented QObjects both would die after the members, in the wrong
    // order. The working file is a plain QFile at a unique path, so its
    // cleanup is an explicit remove by name.
    delete settings;
    settings = nullptr;
    const QString workingName = working ? working->fileName() : QString();
    delete working;
    working = nullptr;
    if (!workingName.isEmpty())
        QFile::remove(workingName);
}

AgentProfileManager::AgentProfileManager(Snmpb *snmpb)
{
    s = snmpb;

    // The settings live on a plaintext working file (QTemporaryFile: 0600,
    // removed with the manager); agents.ini on disk is its encrypted
    // envelope. Anything the stored file holds -- an envelope from a
    // previous run, or plaintext from a build before this existed -- is
    // materialized into the working file first, so QSettings neither sees
    // nor writes the stored form.
    // The decrypted working copy lives beside the encrypted file in the
    // application's data directory -- not in the shared-scoped system
    // temp -- as a plain QFile at a unique path, owner-restricted.
    //
    // It was a QTemporaryFile once, and that class is exactly why the
    // first real profile save ever attempted published an empty file:
    // on Windows, QTemporaryFile-created files refuse the QSaveFile
    // replacement every QSettings::sync() performs -- reproduced in
    // tst_protectedstore as AccessError, "access denied", with every
    // handle released, while a file created the plain QFile way takes
    // the same sync without complaint. A QFile here keeps QSettings's
    // atomic saves working; QUuid supplies the unique name, destruction
    // removes it, and crash orphans older than a day are swept here
    // before a new name is chosen (younger files can only belong to a
    // second running instance).
    const QString dataDir = AppPaths::DataDir();
    const QDateTime sweepLine = QDateTime::currentDateTime().addDays(-1);
    for (const QFileInfo &old :
         QDir(dataDir).entryInfoList({QStringLiteral("agents-*.ini")},
                                     QDir::Files))
    {
        bool ok = false;
        const qint64 pid =
            old.fileName()
                .section(QLatin1Char('-'), 1, 1)
                .toLongLong(&ok);
        // A crash leaves the plaintext working copy behind; its file
        // name carries the owner pid, so the next start can remove it as
        // soon as that process is gone. Keep the age sweep for names
        // without a pid (older builds) and for pid reuse.
        if (ok && !ProcessAlive(pid))
            QFile::remove(old.absoluteFilePath());
        else if (old.lastModified() < sweepLine)
            QFile::remove(old.absoluteFilePath());
    }

    working = new QFile(dataDir + QStringLiteral("/agents-")
                        + QString::number(QCoreApplication::applicationPid())
                        + QLatin1Char('-')
                        + QUuid::createUuid().toString(QUuid::Id128)
                        + QStringLiteral(".ini"));
    if (!working->open(QIODevice::ReadWrite))
    {
        qWarning("SnmpB: could not create the temporary working file for "
                 "the agent profiles");
        delete working;
        working = nullptr;
        return;
    }
    RestrictToOwner(working->fileName());
    QString plainPath;
    switch (ProtectedStore::MaterializeForRead(s->GetAgentsConfigFile(),
                                               AgentsCredentialPurpose,
                                               working, &plainPath))
    {
    case ProtectedStore::Read::TempPath:
    case ProtectedStore::Read::Undecryptable:
        // Undecryptable was moved aside and warned about; start empty.
        break;
    case ProtectedStore::Read::StoreUnavailable:
        // The envelope is intact, but the store holding its key cannot be
        // reached right now (locked, refused). Start the session empty and
        // write nothing: the stored file decrypts again once the store
        // answers, and no code below may migrate or rewrite it
        // (protectedstore.h).
        break;
    case ProtectedStore::Read::PlainPath:
        if (QFile::exists(plainPath))
        {
            QFile stored(plainPath);
            if (stored.open(QIODevice::ReadOnly))
            {
                working->write(stored.readAll());
                working->flush();
            }
            // A pre-envelope file (an older build wrote it) upgrades on
            // this start, before the first profile edit; on a machine
            // without an OS store Publish stores the same plaintext,
            // owner-only, which is the correct form there.
            ProtectedStore::Publish(working->fileName(),
                                    s->GetAgentsConfigFile(),
                                    AgentsCredentialPurpose);
        }
        break;
    }
    settings = new QSettings(working->fileName(), QSettings::IniFormat);
    // The content is materialized; release the handle so QSettings's
    // atomic saves are the only writer on the path for the rest of the
    // session.
    working->close();

    ap.setupUi(&apw);

    // Set some properties for the Agent Profile TreeView
    ap.ProfileTree->header()->hide();
    ap.ProfileTree->setSortingEnabled( false );
    ap.ProfileTree->header()->setSortIndicatorShown( false );
    ap.ProfileTree->setLineWidth( 2 );
    ap.ProfileTree->setAllColumnsShowFocus( false );
    ap.ProfileTree->setFrameShape(QFrame::WinPanel);
    ap.ProfileTree->setFrameShadow(QFrame::Plain);
    ap.ProfileTree->setRootIsDecorated( true );

    // Create context menu actions
    ap.ProfileTree->setContextMenuPolicy (Qt::CustomContextMenu);
    connect(ap.ProfileTree, &QTreeWidget::customContextMenuRequested,
            this, &AgentProfileManager::ContextMenu);
    addAct = new QAction(tr("&New agent profile"), this);
    connect(addAct, &QAction::triggered, this,
            qOverload<>(&AgentProfileManager::Add));
    deleteAct = new QAction(tr("&Delete agent profile"), this);
    connect(deleteAct, &QAction::triggered, this, &AgentProfileManager::Delete);

    connect(ap.ProfileTree, &QTreeWidget::currentItemChanged,
            this, &AgentProfileManager::SelectedAgentProfile);
    connect(ap.ProfileTree, &QTreeWidget::itemChanged,
            this, &AgentProfileManager::AgentProfileNameChange);
    connect(ap.V1, &QCheckBox::toggled,
            this, &AgentProfileManager::ProtocolV1Support);
    connect(ap.V2, &QCheckBox::toggled,
            this, &AgentProfileManager::ProtocolV2Support);
    connect(ap.V3, &QCheckBox::toggled,
            this, &AgentProfileManager::ProtocolV3Support);
    connect(ap.ProfileName, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetProfileName);
    connect(ap.Address, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetAddress);

    // An agent is addressed by an IP literal or a DNS name, so the field
    // accepts the characters either can contain and nothing else. A space, a
    // "/" or a stray "c" that is not a name at all is caught on accept, with a
    // message that names the profile -- a live validator cannot say "this name
    // does not resolve" without doing a DNS lookup on every keystroke.
    ap.Address->setValidator(new QRegularExpressionValidator(
        QRegularExpression(QStringLiteral("^[A-Za-z0-9_.:%\\[\\] ,-]*$")),
        ap.Address));
    ap.Address->setToolTip(
        tr("IP address, IPv6 literal ([::1]), or DNS name "
           "(switch-01.example.net); separate multiple addresses with "
           "commas for an address group"));
    // The port is numeric by definition: catch a typo while typing instead
    // of at accept (the full 1..65535 check still runs on accept, and
    // privileged ports stay allowed -- binding them is the OS's business).
    ap.Port->setValidator(new QIntValidator(1, 65535, ap.Port));
    connect(ap.Port, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetPortNumber);
    connect(ap.Transport, &QComboBox::currentIndexChanged,
            this, &AgentProfileManager::SetTransport);
    connect(ap.Retries, &QSpinBox::valueChanged,
            this, &AgentProfileManager::SetRetries);
    connect(ap.Timeout, &QSpinBox::valueChanged,
            this, &AgentProfileManager::SetTimeout);
    connect(ap.ReadComm, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetReadComm);
    connect(ap.WriteComm, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetWriteComm);
    connect(ap.MaxRepetitions, &QSpinBox::valueChanged,
            this, &AgentProfileManager::SetMaxRepetitions);
    connect(ap.NonRepeaters, &QSpinBox::valueChanged,
            this, &AgentProfileManager::SetNonRepeaters);
    connect(ap.SecName, &QComboBox::currentIndexChanged,
            this, &AgentProfileManager::SetSecName);
    connect(ap.SecLevel, &QComboBox::currentIndexChanged,
            this, &AgentProfileManager::SetSecLevel);
    connect(ap.ContextName, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetContextName);
    connect(ap.ContextEngineID, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetContextEngineID);
    connect(ap.TlsCert, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetTlsCert);
    connect(ap.TlsKey, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetTlsKey);
    connect(ap.TlsKeyPass, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetTlsKeyPass);
    connect(ap.TlsCa, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetTlsCa);
    connect(ap.TlsSecName, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetTlsSecName);
    connect(ap.TlsIdentity, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetTlsIdentity);
    connect(ap.TlsPin, &QLineEdit::editingFinished,
            this, &AgentProfileManager::SetTlsPin);
    connect(ap.TlsMinVersion, &QComboBox::currentIndexChanged,
            this, &AgentProfileManager::SetTlsMinVersion);
    connect(ap.TlsVerify, &QCheckBox::toggled,
            this, &AgentProfileManager::SetTlsVerifyIdentity);
    connect(ap.TlsCertBrowse, &QToolButton::clicked,
            this, &AgentProfileManager::BrowseTlsCert);
    connect(ap.TlsKeyBrowse, &QToolButton::clicked,
            this, &AgentProfileManager::BrowseTlsKey);
    connect(ap.TlsCaBrowse, &QToolButton::clicked,
            this, &AgentProfileManager::BrowseTlsCa);

    // First-run history, kept in one place: this used to create the
    // "minimum config of localhost" profiles here, in the constructor,
    // through a broken Add/Rename/Write/Delete dance that published an
    // empty agents.ini and deleted what it had added -- killing every
    // other first-run gate on the way out. The seed now lives at the end
    // of ReadConfigFile(), as data, where it also survives review.

    currentprofile = nullptr; 

    // Loop & load all stored agent profiles
    ReadConfigFile();

    if (agents.size() != 0)
       ap.ProfileTree->setCurrentItem(ap.ProfileTree->topLevelItem(0));
}

void AgentProfileManager::ReadConfigFile ()
{
    int size = settings->beginReadArray("agents");
    for (int i = 0; i < size; i++)
    {
        settings->setArrayIndex(i);
        QString _name = settings->value("name").toString();
        AgentProfile *newagent = new AgentProfile(&ap, &_name);
        newagent->SetSupportedProtocol(settings->value("v1").toBool(), 
                                       settings->value("v2").toBool(), 
                                       settings->value("v3").toBool());
        newagent->SetTarget(settings->value("address").toString(),
                            settings->value("port").toString());
        // Absent in older profiles: UDP, the protocol default.
        const QString transport =
            settings->value("transport", QStringLiteral("udp")).toString();
        newagent->SetTransport(
            transport == QStringLiteral("tls")
                ? AgentProfile::Transport::Tls
                : transport == QStringLiteral("tcp")
                      ? AgentProfile::Transport::Tcp
                      : AgentProfile::Transport::Udp);
        newagent->SetRetriesTimeout(settings->value("retries").toInt(),
                                    settings->value("timeout").toInt());
        newagent->SetComms(settings->value("readcomm").toString(),
                           settings->value("writecomm").toString());
        newagent->SetBulk(settings->value("maxrepetitions").toInt(),
                          settings->value("nonrepeaters").toInt());
        newagent->SetUser(settings->value("secname").toString(), 
                          settings->value("seclevel").toInt());
        newagent->SetContext(settings->value("contextname").toString(), 
                             settings->value("contextengineid").toString());
        newagent->SetTls(settings->value("tlscert").toString(),
                         settings->value("tlskey").toString(),
                         settings->value("tlspass").toString(),
                         settings->value("tlsca").toString(),
                         settings->value("tlssecname").toString(),
                         settings->value("tlsidentity").toString(),
                         settings->value("tlspin").toString(),
                         settings->value("tlsminversion", 12).toInt(),
                         settings->value("tlsverify", true).toBool());
        // TLS is SNMPv3 + TSM; a hand-edited profile cannot make it v1/v2c.
        if (newagent->UsesTls())
            newagent->SetSupportedProtocol(false, false, true);
        agents.append(newagent);
    }
    settings->endArray();

    // First run: no stored file has ever existed, and every operation
    // needs an agent to talk to -- without a profile the application can
    // browse MIBs but answer nothing, and inventing an address is the
    // first thing a new user would otherwise be forced to do. Seed the
    // one target that is always meaningful: this machine, on the
    // standard port, with both classic protocol versions enabled so
    // switching between v1 and v2c is a checkbox in the profile dialog.
    // "public" is the community a local agent answers with and the one
    // every SNMP guide assumes; a real network replaces the profile with
    // its own names. The seed is in memory only -- never written by
    // itself. The gate is the empty result itself, not file existence:
    // an older binary or a crash mid-save can publish an empty envelope
    // just as easily as a deliberate wipe, and "the user chose this"
    // cannot be told apart from "the state was lost". So whenever a
    // session loads zero profiles, it gets the localhost floor again.
    if (size == 0)
    {
        // Upstream seeded two demo profiles here; keeping both names,
        // as plain data.
        QString name = QStringLiteral("localhost");
        AgentProfile *newagent = new AgentProfile(&ap, &name);
        newagent->SetSupportedProtocol(true, true, false);
        newagent->SetTarget(QStringLiteral("127.0.0.1"),
                            QStringLiteral("161"));
        newagent->SetComms(QStringLiteral("public"),
                           QStringLiteral("private"));
        agents.append(newagent);

        name = QStringLiteral("localhostipv6");
        AgentProfile *ip6agent = new AgentProfile(&ap, &name);
        ip6agent->SetSupportedProtocol(true, true, false);
        ip6agent->SetTarget(QStringLiteral("::1"),
                            QStringLiteral("161"));
        ip6agent->SetComms(QStringLiteral("public"),
                           QStringLiteral("private"));
        agents.append(ip6agent);
    }
}

void AgentProfileManager::WriteConfigFile ()
{
    bool v1, v2, v3;
    settings->beginWriteArray("agents");
    settings->remove("");
    for (int i = 0; i < agents.size(); i++)
    {
        settings->setArrayIndex(i);
        settings->setValue("name", agents[i]->GetName());
        agents[i]->GetSupportedProtocol(&v1, &v2, &v3);
        settings->setValue("v1", v1);
        settings->setValue("v2", v2);
        settings->setValue("v3", v3);
        settings->setValue("address", agents[i]->GetAddress());
        settings->setValue("port", agents[i]->GetPort());
        settings->setValue("transport", agents[i]->GetTransportName());
        settings->setValue("retries", agents[i]->GetRetries());
        settings->setValue("timeout", agents[i]->GetTimeout());
        settings->setValue("readcomm", agents[i]->GetReadComm());
        settings->setValue("writecomm", agents[i]->GetWriteComm());
        settings->setValue("maxrepetitions", agents[i]->GetMaxRepetitions());
        settings->setValue("nonrepeaters", agents[i]->GetNonRepeaters());
        settings->setValue("secname", agents[i]->GetSecName());
        settings->setValue("seclevel", agents[i]->GetSecLevel());
        settings->setValue("contextname", agents[i]->GetContextName());
        settings->setValue("contextengineid", agents[i]->GetContextEngineID());
        settings->setValue("tlscert", agents[i]->GetTlsCert());
        settings->setValue("tlskey", agents[i]->GetTlsKey());
        settings->setValue("tlspass", agents[i]->GetTlsKeyPass());
        settings->setValue("tlsca", agents[i]->GetTlsCa());
        settings->setValue("tlssecname", agents[i]->GetTlsSecName());
        settings->setValue("tlsidentity", agents[i]->GetTlsIdentity());
        settings->setValue("tlspin", agents[i]->GetTlsPin());
        settings->setValue("tlsminversion", agents[i]->GetTlsMinVersion());
        settings->setValue("tlsverify", agents[i]->GetTlsVerifyIdentity());
    }
    settings->endArray();

    // Flush to the working file, then publish it as the protected form of
    // agents.ini (encrypted envelope, or plaintext owner-only where the OS
    // has no credential store -- Publish reports which and warns once).
    settings->sync();
    switch (ProtectedStore::Publish(working->fileName(),
                                    s->GetAgentsConfigFile(),
                                    AgentsCredentialPurpose))
    {
    case ProtectedStore::PublishResult::Encrypted:
        break;
    case ProtectedStore::PublishResult::PlainFallback:
        WarnPlaintextFallbackOnce(s, tr("agent profiles"));
        break;
    case ProtectedStore::PublishResult::StoreUnavailable:
        // Status line, not a modal: this save also happens during app
        // teardown, where a modal would wedge a headless run for good --
        // the smoke boot, the automated UI sweep -- and annoy a desktop
        // user on quit. The refusal itself is the security property:
        // nothing was written, the envelope on disk is unchanged. This
        // is only the announcement of that fact.
        s->MainUI()->Query->showMessage(
            tr("SnmpB could not save the agent profiles: the operating "
               "system's credential store could not be reached, for "
               "example because the keyring is locked. Nothing was "
               "written; the profiles on disk are unchanged."),
            true);
        break;
    case ProtectedStore::PublishResult::Failed:
        qWarning("SnmpB: could not update %s; the last profile change "
                 "exists in this session only",
                 qPrintable(s->GetAgentsConfigFile()));
        break;
    }
}

void AgentProfileManager::Execute ()
{
    // The dialog must open on the profile the application is working with, and
    // the page must match the highlighted row. Neither can be left to the
    // tree's currentItemChanged signal: the menu action never names a
    // profile, and Qt does not deliver the change for a tree that has not
    // been shown yet. Populate explicitly before the dialog is shown.
    QTreeWidgetItem *item = ap.ProfileTree->currentItem();
    if (!item && ap.ProfileTree->topLevelItemCount() > 0)
        item = ap.ProfileTree->topLevelItem(0);
    if (item)
    {
        ap.ProfileTree->setCurrentItem(item);
        SelectedAgentProfile(item, nullptr);
    }

    // Fill-in loaded user names
    // Filling the combo is not an edit. currentIndexChanged would otherwise
    // call SetSecName() and write the first user into whichever profile
    // happened to be current when the dialog opened.
    QString cpn;
    if (currentprofile)
        cpn = currentprofile->GetSecName();
    {
        QSignalBlocker blocker(ap.SecName);
        ap.SecName->clear();
        ap.SecName->addItems(s->UPManagerObj()->GetUsersList());
        const int idx = currentprofile ? ap.SecName->findText(cpn) : -1;
        ap.SecName->setCurrentIndex(idx >= 0 ? idx : 0);
    }

    // Every setter in this dialog writes into the live profile object, because
    // that is what the agent already uses. The snapshot makes the dialog a
    // draft: Cancel, Escape and the window close button all end in
    // RestoreProfiles(), so nothing the user typed survives a rejection.
    const QString selected = currentprofile ? currentprofile->GetName() : QString();
    const QVector<AgentProfileState> before = SnapshotProfiles();
    DialogDraft draft([this, before, selected]() {
        RestoreProfiles(before, selected);
    });

    while (apw.exec() == QDialog::Accepted)
    {
        // A profile that cannot be used is refused here, while the user is
        // still in the dialog that caused it -- not later, as a query failure
        // that names neither the profile nor the field.
        QString error;
        if (!ValidateProfiles(&error))
        {
            QMessageBox::critical(&apw, tr("Agent profile"), error);
            continue;
        }

        bool valid = true;
        for (int i = 0; i < agents.count(); i++)
        {
            if (agents[i]->UsesTls() && !agents[i]->ValidateTls(&error))
            {
                QMessageBox::critical(
                    &apw, tr("TLS profile"),
                    tr("Profile \"%1\" cannot be used yet:\n\n%2")
                        .arg(agents[i]->GetName(), error));
                valid = false;
                break;
            }
        }
        if (!valid)
            continue;   // keep the dialog open with the user's values

        WriteConfigFile();
        emit AgentProfileListChanged();
        draft.commit();
        break;
    }
}

void AgentProfileManager::SetSelectedAgent(QString a)
{
    QTreeWidgetItem *item;
    for (int i = 0; i < ap.ProfileTree->topLevelItemCount(); i++)
    {
        item = ap.ProfileTree->topLevelItem(i);
        if (item->text(0) == a)
        {
            ap.ProfileTree->setCurrentItem(item);
            // Populate here as well: while the dialog is closed the tree has
            // never been shown, and setCurrentItem() alone does not reach
            // SelectedAgentProfile() in that state, so the page would keep the
            // profile it displayed last.
            SelectedAgentProfile(item, nullptr);
            break;
        }
    }
}

AgentProfile *AgentProfileManager::GetAgentProfile(QString a)
{
    for (int i = 0; i < agents.size(); i++)
    {
        if (agents[i]->GetName() == a)
            return agents[i];
    }
    return nullptr;
}

void AgentProfileManager::ProtocolV1Support(bool checked)
{
    if (currentprofile)
        currentprofile->ProtocolV1Support(checked);
}

void AgentProfileManager::ProtocolV2Support(bool checked)
{
    if (currentprofile)
        currentprofile->ProtocolV2Support(checked);
}

void AgentProfileManager::ProtocolV3Support(bool checked)
{
    if (currentprofile)
        currentprofile->ProtocolV3Support(checked);
}

void AgentProfileManager::SetProfileName()
{
    if (currentprofile)
        currentprofile->SetProfileName();
}

void AgentProfileManager::SetAddress()
{
    if (currentprofile)
        currentprofile->SetAddress();
}

void AgentProfileManager::SetPortNumber()
{
    if (currentprofile)
        currentprofile->SetPortNumber();
}

void AgentProfileManager::SetTransport()
{
    if (currentprofile)
        currentprofile->SetTransport();
}

void AgentProfileManager::SetRetries()
{
    if (currentprofile)
        currentprofile->SetRetries();
}

void AgentProfileManager::SetTimeout()
{
    if (currentprofile)
        currentprofile->SetTimeout();
}

void AgentProfileManager::SetReadComm()
{
    if (currentprofile)
        currentprofile->SetReadComm();
}

void AgentProfileManager::SetWriteComm()
{
    if (currentprofile)
        currentprofile->SetWriteComm();
}

void AgentProfileManager::SetMaxRepetitions()
{
    if (currentprofile)
        currentprofile->SetMaxRepetitions();
}

void AgentProfileManager::SetNonRepeaters()
{
    if (currentprofile)
        currentprofile->SetNonRepeaters();
}

void AgentProfileManager::SetSecName()
{
    if (currentprofile)
        currentprofile->SetSecName();
}

void AgentProfileManager::SetSecLevel()
{
    if (currentprofile)
        currentprofile->SetSecLevel();
}

void AgentProfileManager::SetContextName()
{
    if (currentprofile)
        currentprofile->SetContextName();
}

void AgentProfileManager::SetContextEngineID()
{
    if (currentprofile)
        currentprofile->SetContextEngineID();
}

void AgentProfileManager::SetTlsCert()
{
    if (currentprofile)
        currentprofile->SetTlsCert();
}

void AgentProfileManager::SetTlsKey()
{
    if (currentprofile)
        currentprofile->SetTlsKey();
}

void AgentProfileManager::SetTlsKeyPass()
{
    if (currentprofile)
        currentprofile->SetTlsKeyPass();
}

void AgentProfileManager::SetTlsCa()
{
    if (currentprofile)
        currentprofile->SetTlsCa();
}

void AgentProfileManager::SetTlsSecName()
{
    if (currentprofile)
        currentprofile->SetTlsSecName();
}

void AgentProfileManager::SetTlsIdentity()
{
    if (currentprofile)
        currentprofile->SetTlsIdentity();
}

void AgentProfileManager::SetTlsPin()
{
    if (currentprofile)
        currentprofile->SetTlsPin();
}

void AgentProfileManager::SetTlsMinVersion()
{
    if (currentprofile)
        currentprofile->SetTlsMinVersion();
}

void AgentProfileManager::SetTlsVerifyIdentity()
{
    if (currentprofile)
        currentprofile->SetTlsVerifyIdentity();
}

// The three TLS material fields share one browse dialog: it starts in the
// current value's directory, writes the chosen path into the field and
// stores it on the profile.
void AgentProfileManager::BrowseTlsFile(
    QLineEdit *field, QString (AgentProfile::*get)() const,
    void (AgentProfile::*set)(), const QString &title, const QString &filter)
{
    const QString start = currentprofile ? (currentprofile->*get)() : QString();
    const QString file = QFileDialog::getOpenFileName(
        &apw, title,
        start.isEmpty() ? QDir::homePath() : QFileInfo(start).absolutePath(),
        filter);
    if (file.isEmpty())
        return;
    field->setText(file);
    if (currentprofile)
        (currentprofile->*set)();
}

void AgentProfileManager::BrowseTlsCert()
{
    BrowseTlsFile(ap.TlsCert, &AgentProfile::GetTlsCert,
                  &AgentProfile::SetTlsCert,
                  tr("Select the TLS client certificate"),
                  tr("PEM files (*.pem *.crt *.cer);;All files (*)"));
}

void AgentProfileManager::BrowseTlsKey()
{
    BrowseTlsFile(ap.TlsKey, &AgentProfile::GetTlsKey,
                  &AgentProfile::SetTlsKey,
                  tr("Select the TLS client private key"),
                  tr("PEM files (*.pem *.key);;All files (*)"));
}

void AgentProfileManager::BrowseTlsCa()
{
    BrowseTlsFile(ap.TlsCa, &AgentProfile::GetTlsCa,
                  &AgentProfile::SetTlsCa,
                  tr("Select the TLS trust store (a CA file, or type a directory)"),
                  tr("PEM files (*.pem *.crt);;All files (*)"));
}

void AgentProfileManager::ContextMenu ( const QPoint &pos )
{    
    QMenu menu(tr("Actions"), ap.ProfileTree);

    menu.addAction(addAct);
    menu.addAction(deleteAct);

    menu.exec(ap.ProfileTree->mapToGlobal(pos));
}

void AgentProfileManager::Add()
{
    AgentProfile * newagent = new AgentProfile(&ap);
    // Set default values
    newagent->SetSupportedProtocol(true, false, false); // SNMPV1 only
    newagent->SetTarget("127.0.0.1", "161");
    newagent->SetTransport(AgentProfile::Transport::Udp);
    newagent->SetRetriesTimeout(1, 3);
    // Read defaults to the universal "public", write to the conventional
    // "private"; both are what SNMP guides and stock agents assume.
    newagent->SetComms("public", "private");
    newagent->SetBulk(10, 0);
    newagent->SetUser("", 0);
    newagent->SetContext("", "");
    newagent->SetTls("", "", "", "", "", "", "", 12, true);

    agents.append(newagent);

    // Select the new item and change the focus to change its name ...
    ap.ProfileTree->setCurrentItem(newagent->GetGeneralWidgetItem());
    ap.ProfileName->setFocus(Qt::OtherFocusReason);  
    ap.ProfileName->selectAll();  
}

void AgentProfileManager::Add(QString name, QString address, QString port,
                              bool isv1, bool isv2c, bool isv3, QString clonefrom)
{
    AgentProfile *clone;

    // Protection for duplicate entries (based on agent name)
    if (!(clone = GetAgentProfile(clonefrom)) || GetAgentProfile(name))
        return;

    // Create new agent based on parameters ...
    AgentProfile * newagent = new AgentProfile(&ap, &name);
    newagent->SetSupportedProtocol(isv1, isv2c, isv3);
    newagent->SetTarget(address, port);

    // Copy all other values from the clone 
    newagent->SetTransport(clone->GetTransport());
    newagent->SetRetriesTimeout(clone->GetRetries(), clone->GetTimeout());
    newagent->SetComms(clone->GetReadComm(), clone->GetWriteComm());
    newagent->SetBulk(clone->GetMaxRepetitions(), clone->GetNonRepeaters());
    newagent->SetUser(clone->GetSecName(), clone->GetSecLevel());
    newagent->SetContext(clone->GetContextName(), clone->GetContextEngineID());
    newagent->SetTls(clone->GetTlsCert(), clone->GetTlsKey(),
                     clone->GetTlsKeyPass(), clone->GetTlsCa(),
                     clone->GetTlsSecName(), clone->GetTlsIdentity(),
                     clone->GetTlsPin(), clone->GetTlsMinVersion(),
                     clone->GetTlsVerifyIdentity());
    agents.append(newagent);

    // Write to config file and notify everybody that the list changed ...
    WriteConfigFile();
    emit AgentProfileListChanged();
}

void AgentProfileManager::Delete()
{
    QTreeWidgetItem *p = nullptr;

    for (int i = 0; i < agents.count(); i++) 
    {
        if (currentprofile && (agents[i] == currentprofile))
        {
            // Delete the profile (removes from the list)
            delete agents.takeAt(i);
            currentprofile = nullptr;
            // Readjust the currentprofile pointer with the new current widget item
            if ((p = ap.ProfileTree->currentItem()) != nullptr)
            {
                for (int j = 0; j < agents.count(); j++)
                {
                    if (agents[j]->IsPartOfAgentProfile(p))
                    {
                        currentprofile = agents[j];
                        break;
                    }
                }
            }
            break;
        }
    }
}

void AgentProfileManager::SelectedAgentProfile(QTreeWidgetItem * item, QTreeWidgetItem *)
{
    for (int i = 0; i < agents.count(); i++) 
    {
        if (agents[i]->IsPartOfAgentProfile(item))
        {
            currentprofile = agents[i];
            agents[i]->SelectAgentProfile(item);
            return;
        }
    }
}

void AgentProfileManager::AgentProfileNameChange(QTreeWidgetItem * item, int column)
{
    if (column != 0)
        return;

    for (int i = 0; i < agents.count(); i++) 
    {
        if (agents[i]->IsPartOfAgentProfile(item))
        {
            agents[i]->SetName(item->text(0));
            return;
        }
    }
}

QStringList AgentProfileManager::GetAgentsList()
{
    QStringList sl;

    for(int i = 0; i < agents.size(); i++)
        sl << agents[i]->GetName();

    return sl;
}

QVector<AgentProfileState> AgentProfileManager::SnapshotProfiles() const
{
    QVector<AgentProfileState> states;
    states.reserve(agents.size());

    for (AgentProfile *profile : agents)
    {
        AgentProfileState state;
        state.name = profile->GetName();
        profile->GetSupportedProtocol(&state.v1, &state.v2, &state.v3);
        state.address = profile->GetAddress();
        state.port = profile->GetPort();
        state.transport = profile->GetTransport();
        state.retries = profile->GetRetries();
        state.timeout = profile->GetTimeout();
        state.readcomm = profile->GetReadComm();
        state.writecomm = profile->GetWriteComm();
        state.maxrepetitions = profile->GetMaxRepetitions();
        state.nonrepeaters = profile->GetNonRepeaters();
        state.secname = profile->GetSecName();
        state.seclevel = profile->GetSecLevel();
        state.contextname = profile->GetContextName();
        state.contextengineid = profile->GetContextEngineID();
        state.tlscert = profile->GetTlsCert();
        state.tlskey = profile->GetTlsKey();
        state.tlspass = profile->GetTlsKeyPass();
        state.tlsca = profile->GetTlsCa();
        state.tlssecname = profile->GetTlsSecName();
        state.tlsidentity = profile->GetTlsIdentity();
        state.tlspin = profile->GetTlsPin();
        state.tlsminversion = profile->GetTlsMinVersion();
        state.tlsverify = profile->GetTlsVerifyIdentity();
        states.append(state);
    }

    return states;
}

void AgentProfileManager::RestoreProfiles(const QVector<AgentProfileState> &states,
                                          const QString &selectName)
{
    currentprofile = nullptr;

    // Rebuilding is deliberately wholesale. A profile added during the dialog
    // owns a tree item, a profile deleted during it took its item with it, and
    // a profile edited during it carries values the user has now rejected; the
    // one operation that undoes all three is "make the list be what it was".
    {
        QSignalBlocker blocked(ap.ProfileTree);

        qDeleteAll(agents);
        agents.clear();

        for (const AgentProfileState &state : states)
        {
            AgentProfile *profile = new AgentProfile(&ap);

            // Transport first: a TLS profile forces SNMPv3, and the protocol
            // flags captured from the user must be what is restored, not what
            // the transport implies mid-way through.
            profile->SetTransport(state.transport);
            profile->SetSupportedProtocol(state.v1, state.v2, state.v3);
            profile->SetTarget(state.address, state.port);
            profile->SetRetriesTimeout(state.retries, state.timeout);
            profile->SetComms(state.readcomm, state.writecomm);
            profile->SetBulk(state.maxrepetitions, state.nonrepeaters);
            profile->SetUser(state.secname, state.seclevel);
            profile->SetContext(state.contextname, state.contextengineid);
            profile->SetTls(state.tlscert, state.tlskey, state.tlspass,
                            state.tlsca, state.tlssecname, state.tlsidentity,
                            state.tlspin, state.tlsminversion, state.tlsverify);
            profile->SetName(state.name);

            agents.append(profile);
        }
    }

    AgentProfile *restored = agents.isEmpty() ? nullptr : agents.first();
    for (AgentProfile *profile : agents)
    {
        if (profile->GetName() == selectName)
        {
            restored = profile;
            break;
        }
    }

    if (restored)
    {
        currentprofile = restored;
        ap.ProfileTree->setCurrentItem(restored->GetGeneralWidgetItem());
        SelectedAgentProfile(restored->GetGeneralWidgetItem(), nullptr);
    }
}

bool AgentProfileManager::ValidateProfiles(QString *error) const
{
    for (AgentProfile *profile : agents)
    {
        const QString name = profile->GetName().isEmpty()
                                 ? tr("(unnamed profile)")
                                 : profile->GetName();

        // A blank address is a template profile: allowed, just not queryable.
        // A non-blank one must be something this machine can actually reach;
        // a comma-separated group checks every member.
        const QString address = profile->GetAddress().trimmed();
        if (address.isEmpty())
            continue;

        for (const QString &member : profile->GetAddresses())
        {
            const QString problem = NetAddress::DescribeProblem(member);
            if (!problem.isEmpty())
            {
                *error = tr("Profile \"%1\" cannot be used yet:\n\n%2")
                             .arg(name, problem);
                return false;
            }
        }

        if (!NetAddress::IsValidPort(profile->GetPort()))
        {
            *error = tr("Profile \"%1\" has an invalid port \"%2\".\n\n"
                        "A port is a number between 1 and 65535: SNMP uses 161 "
                        "for queries and 162 for notifications.")
                         .arg(name, profile->GetPort());
            return false;
        }
    }

    return true;
}

AgentProfile::AgentProfile(Ui_AgentProfile *uiap, QString *n)
{
    ap = uiap;

    // Old profiles have no transport key; UDP is the protocol default.
    transport = Transport::Udp;

    tlsminversion = 12;
    tlsverify = true;

    general = new QTreeWidgetItem(ap->ProfileTree);

    if (n)
    {
        // The name is already a QString: setText(0, n->toLatin1().data())
        // encoded it Latin-1 and decoded the bytes as UTF-8, so every
        // non-ASCII character in a profile name became mojibake.
        general->setText(0, *n);
        SetName(*n);
    }
    else
    {
        general->setText(0, "newagent");
        SetName("newagent");
    }

    v1v2c = new QTreeWidgetItem(general);
    v1v2c->setText(0, "Snmpv1/v2c");
    bulk = new QTreeWidgetItem(general);
    bulk->setText(0, "GETBULK");
    v3 = new QTreeWidgetItem(general);
    v3->setText(0, "SnmpV3");
    tls = new QTreeWidgetItem(general);
    tls->setText(0, "TLS");
    tls->setHidden(true);
}

AgentProfile::~AgentProfile()
{
    delete v1v2c;
    delete bulk;
    delete v3;
    delete tls;
    delete general;
}

void AgentProfile::ProtocolV1Support(bool checked)
{
    if (!checked && 
        (ap->V2->checkState() == Qt::Unchecked) && 
        (ap->V3->checkState() == Qt::Unchecked))
    {
        QMessageBox::critical(nullptr,
                              tr("SnmpB error"),
                              tr("At least one protocol must be selected\n"),
                              QMessageBox::Ok);
        ap->V1->setCheckState(Qt::Checked); 
        return;
    }

    if (ap->V2->checkState() == Qt::Unchecked)
    {
        if (checked)
            v1v2c->setHidden(false);
        else
            v1v2c->setHidden(true);
    }

    v1support = checked;
}

void AgentProfile::ProtocolV2Support(bool checked)
{
    if (!checked && 
        (ap->V1->checkState() == Qt::Unchecked) && 
        (ap->V3->checkState() == Qt::Unchecked))
    {
        QMessageBox::critical(nullptr,
                              tr("SnmpB error"),
                              tr("At least one protocol must be selected\n"),
                              QMessageBox::Ok);
        ap->V2->setCheckState(Qt::Checked);
        return;
    }

    if (ap->V1->checkState() == Qt::Unchecked)
    {
        if (checked)
            v1v2c->setHidden(false);
        else
            v1v2c->setHidden(true);
    }

    if (ap->V3->checkState() == Qt::Unchecked)
    {
        if (checked)
            bulk->setHidden(false);
        else
            bulk->setHidden(true);
    }

    v2support = checked;
}

void AgentProfile::ProtocolV3Support(bool checked)
{
    if (!checked && 
        (ap->V1->checkState() == Qt::Unchecked) && 
        (ap->V2->checkState() == Qt::Unchecked))
    {
        QMessageBox::critical(nullptr,
                              tr("SnmpB error"),
                              tr("At least one protocol must be selected\n"),
                              QMessageBox::Ok);
        ap->V3->setCheckState(Qt::Checked); 
        return;
    }

    if (checked)
        v3->setHidden(false);
    else
        v3->setHidden(true);

    if (ap->V2->checkState() == Qt::Unchecked)
    {
        if (checked)
            bulk->setHidden(false);
        else
            bulk->setHidden(true);
    }

    v3support = checked;
}

int AgentProfile::SelectAgentProfile(QTreeWidgetItem * item)
{
    // Selecting a profile displays it; it does not edit it. Only the widgets
    // listed in the namespace comment above are blocked, never the line edits
    // (see there for why).
    QSignalBlocker transportBlocked(ap->Transport);
    QSignalBlocker retriesBlocked(ap->Retries);
    QSignalBlocker timeoutBlocked(ap->Timeout);
    QSignalBlocker secNameBlocked(ap->SecName);
    QSignalBlocker secLevelBlocked(ap->SecLevel);
    QSignalBlocker tlsMinVersionBlocked(ap->TlsMinVersion);
    QSignalBlocker tlsVerifyBlocked(ap->TlsVerify);

    if (item == general)
    {
        ap->ProfileProps->setCurrentIndex(0);

        ApplySupportedProtocol();
        ap->ProfileName->setText(name);
        ap->Address->setText(address);
        ap->Port->setText(port);
        ap->Transport->setCurrentIndex(
            transport == Transport::Tls ? 2
            : transport == Transport::Tcp ? 1 : 0);
        ApplyTransportUi();
        ap->Retries->setValue(retries);
        ap->Timeout->setValue(timeout);

        return 1;
    }
    else
    if (item == v1v2c)
    {
        ap->ProfileProps->setCurrentIndex(1);

        ap->ReadComm->setText(readcomm);
        ap->WriteComm->setText(writecomm);

        return 1;
    }
    else
    if (item == bulk)
    {
        ap->ProfileProps->setCurrentIndex(2);

        ap->MaxRepetitions->setValue(maxrepetitions);
        ap->NonRepeaters->setValue(nonrepeaters);

        return 1;
    }
    else
    if (item == v3)
    {
        ap->ProfileProps->setCurrentIndex(3);

        ap->SecName->setCurrentIndex(ap->SecName->findText(secname));
        ap->SecLevel->setCurrentIndex(seclevel);
        ap->ContextName->setText(contextname);
        ap->ContextEngineID->setText(contextengineid);
        // TLS carries its identity in the certificate: there is no USM user
        // to edit for this profile. Context fields still apply.
        ap->V3User->setEnabled(!UsesTls());

        return 1;
    }
    else
    if (item == tls)
    {
        ap->ProfileProps->setCurrentIndex(4);
        ApplyTlsWidgets();
        return 1;
    }

    return 0;
}

void AgentProfile::ApplyTransportUi()
{
    const bool tlsSelected = UsesTls();

    tls->setHidden(!tlsSelected);
    ap->V1->setEnabled(!tlsSelected);
    ap->V2->setEnabled(!tlsSelected);
    ap->V3->setEnabled(!tlsSelected);
    ap->V3User->setEnabled(!tlsSelected && v3support);

    if (!tlsSelected && ap->ProfileProps->currentWidget() == ap->ProfileTls)
        ap->ProfileProps->setCurrentIndex(0);
}

void AgentProfile::ApplyTlsWidgets()
{
    ap->TlsCert->setText(tlscert);
    ap->TlsKey->setText(tlskey);
    ap->TlsKeyPass->setText(tlspass);
    ap->TlsCa->setText(tlsca);
    ap->TlsSecName->setText(tlssecname);
    ap->TlsIdentity->setText(tlsidentity);
    ap->TlsPin->setText(tlspin);
    ap->TlsMinVersion->setCurrentIndex(tlsminversion == 13 ? 1 : 0);
    ap->TlsVerify->setChecked(tlsverify);
}

void AgentProfile::ApplySupportedProtocol()
{
    // Applying a profile's protocol set to the check boxes must not be routed
    // back through the manager's toggled() slots: those write into whatever
    // profile happens to be current, which is how a cloned profile used to
    // overwrite the profile it was cloned from.
    QSignalBlocker v1Blocked(ap->V1);
    QSignalBlocker v2Blocked(ap->V2);
    QSignalBlocker v3Blocked(ap->V3);

    // Order is important: first set the ones that are supported ...
    if (v1support)
    {
        ap->V1->setCheckState(Qt::Checked); 
        ProtocolV1Support(v1support);
    }
    if (v2support)
    {
        ap->V2->setCheckState(Qt::Checked); 
        ProtocolV2Support(v2support);
    }
    if (v3support)
    {
        ap->V3->setCheckState(Qt::Checked); 
        ProtocolV3Support(v3support);
    }
    // ... then the ones that are not. This avoids the message box protection
    if (!v1support)
    {
        ap->V1->setCheckState(Qt::Unchecked);
        ProtocolV1Support(v1support);
    }
    if (!v2support)
    {
        ap->V2->setCheckState(Qt::Unchecked);
        ProtocolV2Support(v2support);
    }
    if (!v3support)
    {
        ap->V3->setCheckState(Qt::Unchecked);
        ProtocolV3Support(v3support);
    }
}

int AgentProfile::IsPartOfAgentProfile(QTreeWidgetItem * item)
{
    if ((item == general) || (item == v1v2c) || (item == bulk) ||
        (item == v3) || (item == tls))
        return 1;
    else
        return 0;
}

QTreeWidgetItem *AgentProfile::GetGeneralWidgetItem()
{
    return general;
}

void AgentProfile::GetSupportedProtocol(bool *v1, bool *v2, bool *v3flag)
{
    if (v1) *v1 = v1support;
    if (v2) *v2 = v2support;
    if (v3flag) *v3flag = v3support;
}

void AgentProfile::SetSupportedProtocol(bool v1, bool v2, bool v3flag)
{
    v1support = v1;
    v2support = v2;
    v3support = v3flag;

    ApplySupportedProtocol();
}

void AgentProfile::SetName(QString n)
{
    name = n;
    ap->ProfileName->setText(name);  
}

QString AgentProfile::GetName()
{
    return name;
}

void AgentProfile::SetProfileName()
{
    name = ap->ProfileName->text();
    general->setText(0, name);
}

void AgentProfile::SetAddress()
{
    QStringList cleaned;
    for (const QString &part : ap->Address->text().split(QLatin1Char(','),
                                                         Qt::SkipEmptyParts))
    {
        const QString trimmed = part.trimmed();
        if (!trimmed.isEmpty())
            cleaned << NetAddress::Normalized(trimmed);
    }
    address = cleaned.join(QStringLiteral(", "));
    ap->Address->setText(address);
}

QString AgentProfile::GetAddress()
{
    return address;
}

QStringList AgentProfile::GetAddresses() const
{
    QStringList result;
    for (const QString &part : address.split(QLatin1Char(','), Qt::SkipEmptyParts))
    {
        const QString trimmed = part.trimmed();
        if (!trimmed.isEmpty())
            result << trimmed;
    }
    if (result.isEmpty())
        result << QString();
    return result;
}

void AgentProfile::SetPortNumber()
{
    port = ap->Port->text();
}

QString AgentProfile::GetPort()
{
    return port;
}

void AgentProfile::SetTarget(QString a, QString p)
{
    address = NetAddress::Normalized(a);
    port = p; 
}

void AgentProfile::SetTransport()
{
    const int index = ap->Transport->currentIndex();
    transport = (index == static_cast<int>(Transport::Tls)) ? Transport::Tls
              : (index == static_cast<int>(Transport::Tcp)) ? Transport::Tcp
                                                            : Transport::Udp;

    if (transport == Transport::Tls)
    {
        // TLS means SNMPv3 with TSM (RFC 5591). v1/v2c cannot be carried, and
        // there is no USM user to select: the certificate is the identity.
        v1support = false;
        v2support = false;
        v3support = true;
        ApplySupportedProtocol();
        ap->V3->setCheckState(Qt::Checked);
    }
    ApplyTransportUi();
}

void AgentProfile::SetRetries()
{
    retries = ap->Retries->value();
}

int AgentProfile::GetRetries()
{
    return retries;
}

void AgentProfile::SetTimeout()
{
    timeout = ap->Timeout->value();
}

int AgentProfile::GetTimeout()
{
    return timeout;
}

void AgentProfile::SetRetriesTimeout(int r, int t)
{
    retries = r;
    timeout = t;
}

// The community goes on the wire as UTF-8 bytes (RFC 3411's
// SnmpAdminString, the framework's type for these identifiers, is UTF-8;
// every string survives unchanged), and RFC 3584 bounds
// snmpCommunityName at 1..255 octets -- counted in bytes, so a non-ASCII
// community reaches the bound sooner than its character count suggests.
bool AgentProfile::SetComm(QLineEdit *edit, QString &dest)
{
    const QString text = edit->text();
    QString why;
    if (text.isEmpty())
        why = tr("The community must not be empty (RFC 3584 bounds "
                 "it at 1..255 octets).");
    else if (text.toUtf8().size() > 255)
        why = tr("The community is longer than 255 bytes on the wire "
                 "(RFC 3584's bound; non-ASCII characters count more "
                 "than one byte each).");
    if (!why.isEmpty())
    {
        QMessageBox::warning(nullptr, tr("SnmpB"), why, QMessageBox::Ok);
        edit->setText(dest);        // revert to the value in force
        return false;
    }
    dest = text;
    return true;
}

void AgentProfile::SetReadComm()
{
    SetComm(ap->ReadComm, readcomm);
}

QString AgentProfile::GetReadComm()
{
    return readcomm;
}

void AgentProfile::SetWriteComm()
{
    SetComm(ap->WriteComm, writecomm);
}

QString AgentProfile::GetWriteComm()
{
    return writecomm;
}

void AgentProfile::SetComms(QString r, QString w)
{
    readcomm = r;
    writecomm = w;
}

void AgentProfile::SetMaxRepetitions()
{
    maxrepetitions = ap->MaxRepetitions->value();
}

int AgentProfile::GetMaxRepetitions()
{
    return maxrepetitions;
}

void AgentProfile::SetNonRepeaters()
{
    nonrepeaters = ap->NonRepeaters->value();
}

int AgentProfile::GetNonRepeaters()
{
    return nonrepeaters;
}

void AgentProfile::SetBulk(int mr, int nr)
{
    maxrepetitions = mr;
    nonrepeaters = nr;
}

void AgentProfile::SetSecName()
{
    secname = ap->SecName->itemText(ap->SecName->currentIndex());
}

QString AgentProfile::GetSecName()
{
    return secname;
}

void AgentProfile::SetSecLevel()
{
    seclevel = ap->SecLevel->currentIndex();
}

int AgentProfile::GetSecLevel()
{
    return seclevel;
}

void AgentProfile::SetUser(QString u, int l)
{
    secname = u;
    seclevel = l;
}

void AgentProfile::SetContextName()
{
    contextname = ap->ContextName->text();
}

QString AgentProfile::GetContextName()
{
    return contextname;
}

void AgentProfile::SetContextEngineID()
{
    // RFC 3411 section 3.2: snmpEngineID is 5..32 octets. The field holds
    // hex text (the app's own engine ID and the TLS discovery result are
    // shown the same way); the send site decodes it to the octets that go
    // on the wire. Empty stays legal: the engine then fills the context
    // engine ID from discovery.
    const QString text = ap->ContextEngineID->text().trimmed();
    QString why;
    if (!text.isEmpty())
    {
        static const QRegularExpression hex(
            QStringLiteral("^([0-9a-fA-F]{2})+$"));
        if (!hex.match(text).hasMatch())
            why = tr("The context engine ID must be an even number of"
                     " hexadecimal digits (for example"
                     " 80001f8880e9c1f96b132c0600000000).");
        else if (QByteArray::fromHex(text.toLatin1()).size() < 5 ||
                 QByteArray::fromHex(text.toLatin1()).size() > 32)
            why = tr("The context engine ID decodes to %1 octets but"
                     " RFC 3411 bounds snmpEngineID at 5..32.")
                      .arg(QByteArray::fromHex(text.toLatin1()).size());
    }
    if (!why.isEmpty())
    {
        QMessageBox::warning(nullptr, tr("SnmpB"), why, QMessageBox::Ok);
        ap->ContextEngineID->setText(contextengineid);  // value in force
        return;
    }
    contextengineid = text;
}

QString AgentProfile::GetContextEngineID()
{
    return contextengineid;
}

void AgentProfile::SetContext(QString n, QString id)
{
    contextname = n;
    contextengineid = id;
}


void AgentProfile::SetTlsCert()
{
    tlscert = ap->TlsCert->text().trimmed();
}

void AgentProfile::SetTlsKey()
{
    tlskey = ap->TlsKey->text().trimmed();
}

void AgentProfile::SetTlsKeyPass()
{
    tlspass = ap->TlsKeyPass->text();
}

void AgentProfile::SetTlsCa()
{
    tlsca = ap->TlsCa->text().trimmed();
}

void AgentProfile::SetTlsSecName()
{
    tlssecname = ap->TlsSecName->text().trimmed();
}

void AgentProfile::SetTlsIdentity()
{
    tlsidentity = ap->TlsIdentity->text().trimmed();
}

void AgentProfile::SetTlsPin()
{
    tlspin = ap->TlsPin->text().trimmed();
}

void AgentProfile::SetTlsMinVersion()
{
    tlsminversion = (ap->TlsMinVersion->currentIndex() == 1) ? 13 : 12;
}

void AgentProfile::SetTlsVerifyIdentity()
{
    tlsverify = ap->TlsVerify->isChecked();
}

void AgentProfile::SetTls(QString cert, QString key, QString pass, QString ca,
                          QString tlsSecName, QString identity, QString pin,
                          int minversion, bool verify)
{
    tlscert = cert;
    tlskey = key;
    tlspass = pass;
    tlsca = ca;
    tlssecname = tlsSecName;
    tlsidentity = identity;
    tlspin = pin;
    tlsminversion = (minversion == 13) ? 13 : 12;
    tlsverify = verify;
}

bool AgentProfile::ValidateTls(QString *error) const
{
    return TlsSettings::FromProfile(this).Validate(error);
}
