// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include "usmprofile.h"
#include "dialogdraft.h"
#include "agent.h"
#include "protectedstore.h"

#include <QMessageBox>
#include <QTemporaryDir>
#include <QTemporaryFile>
#include <QFile>
#include <QTextStream>

namespace {

/* The stored user file's format is the snmp++ USM name table's (the
 * stage-1 adapter wrote it; the engine's SeedUsers parses the same
 * records): one user per six lines - the user name, the security
 * name, the auth passphrase, the priv passphrase (each hex-encoded,
 * UTF-8 underneath), then the auth and priv protocol id strings
 * ("HMAC-SHA", "AES128", ... or "none"). */
const QStringList kStoreAuthIds{
    QStringLiteral("none"),
    QStringLiteral("HMAC-MD5"),          QStringLiteral("HMAC-SHA"),
    QStringLiteral("HMAC-128-SHA-224"),  QStringLiteral("HMAC-192-SHA-256"),
    QStringLiteral("HMAC-256-SHA-384"),  QStringLiteral("HMAC-384-SHA-512"),
};
const QStringList kStorePrivIds{
    QStringLiteral("none"),   QStringLiteral("DES"),
    QStringLiteral("IDEA"),   QStringLiteral("3DESEDE"),
    QStringLiteral("AES128"), QStringLiteral("AES192"),
    QStringLiteral("AES256"),
};

/* The Privacy Protocol combo offers only the protocols the bundled
 * net-snmp implements. The store keeps the snmp++-style protocol ids
 * (kStorePrivIds' indexes: 2 is IDEA, 3 is 3DESEDE, 4-6 are AES), so the
 * combo index is not the protocol id and both directions translate. A
 * stored IDEA or 3DES user opens as None: the library cannot honor it. */
const int kPrivUiIds[] = { 0, 1, 4, 5, 6 };
const int kPrivUiCount = int(sizeof(kPrivUiIds) / sizeof(kPrivUiIds[0]));

int PrivProtoForUiIndex(int index)
{
    if (index < 0 || index >= kPrivUiCount)
        return 0;
    return kPrivUiIds[index];
}

int PrivUiIndexForProto(int proto)
{
    for (int i = 0; i < kPrivUiCount; ++i)
        if (kPrivUiIds[i] == proto)
            return i;
    return 0;
}

QByteArray HexDecode(const QString &hex)
{
    return QByteArray::fromHex(hex.toLatin1());
}
// Used by ReadUsers below; declared here so the file compiles in order.
QVector<USMProfileState> ReadStoreUsers(const QString &);

// Read the USM users through the decryption path: an encrypted store
// file is materialized into a temporary plaintext copy for the read;
// a plaintext file is read as-is. Callers never need to know whether
// the store is encrypted.

QVector<USMProfileState> ReadUsers(const QString &path)
{
    QTemporaryFile plain;
    QString plainPath;
    switch (ProtectedStore::MaterializeForRead(
                path, UsmCredentialPurpose, &plain, &plainPath))
    {
    case ProtectedStore::Read::PlainPath:
    case ProtectedStore::Read::TempPath:
        return ReadStoreUsers(plainPath);
    default:
        return {};
    }
}


// The optional seventh store line a user record may carry: the
// trap-sender engine binding. "-" means none; "0x" plus hex bytes is
// the sender's engine ID. Bare-hex name lines can never match either
// shape, so a seven-line file and a six-line file are told apart
// without a version marker.
bool IsBindingLine(const QString &line)
{
    const QString t = line.trimmed();
    return t == QLatin1String("-") || t.startsWith(QLatin1String("0x"));
}
QVector<USMProfileState> ReadStoreUsers(const QString &path)
{
    QVector<USMProfileState> states;
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly | QIODevice::Text))
        return states;

    QStringList lines;
    QTextStream stream(&file);
    while (!stream.atEnd())
        lines.append(stream.readLine());

    for (int i = 0; i + 5 < lines.size(); i += 6)
    {
        USMProfileState state;
        state.name = QString::fromUtf8(HexDecode(lines.at(i)));
        state.authproto = kStoreAuthIds.indexOf(lines.at(i + 4).trimmed());
        state.authpass = QString::fromUtf8(HexDecode(lines.at(i + 2)));
        state.privproto = kStorePrivIds.indexOf(lines.at(i + 5).trimmed());
        state.privpass = QString::fromUtf8(HexDecode(lines.at(i + 3)));
        if (state.authproto < 0 || state.privproto < 0)
        {
            // A record the parse cannot honor is skipped -- including
            // its optional binding line, if the writer that produced
            // it was this version.
            i += (i + 6 < lines.size() && IsBindingLine(lines.at(i + 6)))
                ? 1 : 0;
            continue;
        }
        // The optional seventh line: "-" (no binding) or "0x<hex>".
        // Older files stop at six lines per record; the next line then
        // belongs to the next record and never starts with "0x" or
        // equals "-", because name lines are bare hex.
        if (i + 6 < lines.size() && IsBindingLine(lines.at(i + 6)))
        {
            const QString binding = lines.at(i + 6).trimmed();
            if (binding != QLatin1String("-"))
                state.trapEngineId = QByteArray::fromHex(
                    binding.mid(2).toLatin1());
            i += 1;
        }
        states.append(state);
    }
    return states;
}

bool WriteStoreUsers(const QString &path,
                    const QVector<USMProfileState> &states)
{
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text))
        return false;
    QTextStream stream(&file);
    for (const USMProfileState &state : states)
    {
        // The seventh line is the trap-sender engine binding: "-" for
        // none, "0x" plus hex bytes for the sender's engine ID. The
        // "0x" prefix is what ReadStoreUsers keys on -- name lines are
        // bare hex and can never match it.
        const QString binding = state.trapEngineId.isEmpty()
            ? QStringLiteral("-")
            : QStringLiteral("0x") +
                  QString::fromLatin1(state.trapEngineId.toHex());
        stream << state.name.toUtf8().toHex() << "\n"
               << state.name.toUtf8().toHex() << "\n"
               << state.authpass.toUtf8().toHex() << "\n"
               << state.privpass.toUtf8().toHex() << "\n"
               << kStoreAuthIds.value(state.authproto) << "\n"
               << kStorePrivIds.value(state.privproto) << "\n"
               << binding << "\n";
    }
    return true;
}

// The plaintext fallback changes the at-rest protection of a stored
// credential file, and it must not be something a user only learns from
// stderr. Status line, once per process: visible for as long as the
// condition holds, and deliberately not a modal -- the same announcement
// from a headless run or an automated UI sweep must not wedge the
// process waiting for a click (protectedstore.cpp logs it once too).
// The same helper exists in agentprofile.cpp for the other credential
// file.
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

} // namespace

USMProfileManager::~USMProfileManager()
{
    // Same ownership shape as the agent profiles: plain heap objects owned
    // by the manager, deleted while the dialog (and its tree) is still alive.
    qDeleteAll(users);
    users.clear();
}

USMProfileManager::USMProfileManager(Snmpb *snmpb)
{
    s = snmpb;

    up.setupUi(&upw);

    // Set some properties for the USM Profile TreeView
    up.ProfileTree->header()->hide();
    up.ProfileTree->setSortingEnabled( false );
    up.ProfileTree->header()->setSortIndicatorShown( false );
    up.ProfileTree->setAllColumnsShowFocus( false );
    // Reading surfaces are framed by the shared card stylesheet, not by a
    // per-dialog legacy WinPanel.
    up.ProfileTree->setFrameShape(QFrame::NoFrame);
    up.ProfileTree->setRootIsDecorated( true );

    // Create context menu actions
    up.ProfileTree->setContextMenuPolicy (Qt::CustomContextMenu);
    connect(up.ProfileTree, &QTreeWidget::customContextMenuRequested,
            this, &USMProfileManager::ContextMenu);
    addAct = new QAction(tr("&New USM profile"), this);
    connect(addAct, &QAction::triggered, this, &USMProfileManager::Add);
    deleteAct = new QAction(tr("&Delete USM profile"), this);
    connect(deleteAct, &QAction::triggered, this, &USMProfileManager::Delete);

    connect(up.ProfileTree, &QTreeWidget::currentItemChanged,
            this, &USMProfileManager::SelectedUSMProfile);
    connect(up.ProfileTree, &QTreeWidget::itemChanged,
            this, &USMProfileManager::USMSecNameChange);
    connect(up.SecName, &QLineEdit::editingFinished,
            this, &USMProfileManager::SetSecName);
    connect(up.AuthProtocol, &QComboBox::currentIndexChanged,
            this, &USMProfileManager::SetAuthProto);
    connect(up.AuthPass, &QLineEdit::editingFinished,
            this, &USMProfileManager::SetAuthPass);
    connect(up.PrivProtocol, &QComboBox::currentIndexChanged,
            this, &USMProfileManager::SetPrivProto);
    connect(up.PrivPass, &QLineEdit::editingFinished,
            this, &USMProfileManager::SetPrivPass);
    connect(up.TrapEngineId, &QLineEdit::editingFinished,
            this, &USMProfileManager::SetTrapEngineId);

    // Loop & load all stored USM profiles. The store's records are the
    // source of truth (stage 6a-4): the dialog reads the same
    // snmp++-format user file the startup and the engine's user
    // seeding parse - six hex/text lines per user. The engine keeps no
    // second copy: it seeds from this file per identity.
    currentprofile = nullptr;

    int numusers = 0;
    for (const USMProfileState &state : ReadUsers(
             s->GetUsmUsersConfigFile()))
    {
        QString name = state.name;
        USMProfile *newuser = new USMProfile(&up, &name);
        // The store writes passphrases as UTF-8 (see Execute()); the
        // decode here is the write's mirror.
        newuser->SetSecurity(state.authproto, state.authpass,
                             state.privproto, state.privpass);
        newuser->SetTrapEngineIdBytes(state.trapEngineId);
        users.append(newuser);
        numusers++;
    }

    if (numusers != 0)
       up.ProfileTree->setCurrentItem(up.ProfileTree->topLevelItem(0));
}

void USMProfileManager::Execute ()
{
    // The page must match the highlighted row. setCurrentItem() alone does not
    // deliver currentItemChanged for a tree that has never been shown, so the
    // dialog could open with one user highlighted and another user's name and
    // passwords in the fields.
    QTreeWidgetItem *item = up.ProfileTree->currentItem();
    if (!item && up.ProfileTree->topLevelItemCount() > 0)
        item = up.ProfileTree->topLevelItem(0);
    if (item)
    {
        up.ProfileTree->setCurrentItem(item);
        SelectedUSMProfile(item, nullptr);
    }

    // Same rule as the agent profiles: the setters write into the live list,
    // and Cancel must put it back. The user table and the file are only
    // touched on accept, so restoring the list is the whole revert.
    const QString selected = currentprofile ? currentprofile->GetName() : QString();
    const QVector<USMProfileState> before = SnapshotUsers();
    DialogDraft draft([this, before, selected]() {
        RestoreUsers(before, selected);
    });

    // With an empty store no row exists, so every field edit is discarded
    // (the setters all require a currentprofile) while OK would still
    // rewrite the store from the empty list. Auto-draft the first user
    // instead: the dialog opens with a selected row the fields bind to,
    // which is what the user was trying to type into anyway. Add() puts
    // the focus in SecName with its text selected for overtyping.
    if (up.ProfileTree->topLevelItemCount() == 0)
    {
        Add();
        // setCurrentItem() inside Add() does not deliver
        // currentItemChanged for a tree that has never been shown;
        // bind the fields explicitly.
        QTreeWidgetItem *firstUser = up.ProfileTree->currentItem();
        if (firstUser)
            SelectedUSMProfile(firstUser, nullptr);
    }

    if(upw.exec() == QDialog::Accepted)
    {
        // An auto-drafted row the user never named (empty store, OK
        // without typing) must not reach the engine table or the
        // store: RFC 3414 security names are non-empty. Drop
        // blank-named users before the rebuild.
        for (int i = users.size() - 1; i >= 0; --i)
        {
            if (users[i]->GetName().trimmed().isEmpty())
            {
                delete users[i];
                users.removeAt(i);
            }
        }

        // The store's records are the users on accept (stage 6a-4):
        // the same six-line file the startup loads and the engine's
        // SeedUsers parses. The engine's table grows from the same
        // list, so the wire and the store cannot drift apart.
        //
        // The publish path keeps its hard-won shape (see the previous
        // comment): a private directory holding a plain file name, the
        // save checked, the protected store updated only after a
        // verified save.
        QTemporaryDir workdir;
        if (workdir.isValid())
        {
            const QString plainPath = workdir.path()
                                          + QLatin1String("/usm_users.txt");
            const bool saved =
                WriteStoreUsers(plainPath, Users());
            if (!saved)
            {
                qWarning("SnmpB: could not store the USM users; the "
                         "change exists in this session only");
            }
            else
            {
                // The dialog's accepted list is the source of truth for
                // this session too: reload the engine's USM table from
                // the same file before the protected store handoff, so
                // added/edited/removed users work without a restart.
                QString engine_error;
                if (!s->AgentObj()->GetEngine()->SeedUsers(plainPath,
                                                           &engine_error))
                    qWarning("SnmpB: could not seed the USM users: %s",
                             qPrintable(engine_error));
                switch (ProtectedStore::Publish(plainPath,
                                                s->GetUsmUsersConfigFile(),
                                                UsmCredentialPurpose))
                {
                case ProtectedStore::PublishResult::Encrypted:
                    break;
                case ProtectedStore::PublishResult::PlainFallback:
                    WarnPlaintextFallbackOnce(s, tr("USM users"));
                    break;
                case ProtectedStore::PublishResult::StoreUnavailable:
                    // Status line, not a modal: same reasoning as the agent
                    // profile save -- a modal from teardown wedges headless
                    // runs, and the refusal itself already guarantees the
                    // file on disk is unchanged. The log carries the same
                    // text (protectedstore.cpp).
                    s->MainUI()->Query->showMessage(
                        tr("SnmpB could not save the USM users: the operating "
                           "system's credential store could not be reached, "
                           "for example because the keyring is locked. "
                           "Nothing was written; the users on disk are "
                           "unchanged."),
                        true);
                    break;
                case ProtectedStore::PublishResult::Failed:
                    qWarning("SnmpB: could not update %s; the last USM "
                             "change exists in this session only",
                             qPrintable(s->GetUsmUsersConfigFile()));
                    break;
                }
            }
        }
        else
        {
            qWarning("SnmpB: could not create a private directory for "
                     "storing the USM users; the change exists in this "
                     "session only");
        }

        draft.commit();
    }
}

QStringList USMProfileManager::EngineUserNames()
{
    QStringList names;
    for (const USMProfileState &state :
         ReadUsers(s->GetUsmUsersConfigFile()))
        names.append(state.name);
    return names;
}

QVector<USMProfileManager::EngineUsmRow> USMProfileManager::EngineUsmTable()
{
    QVector<EngineUsmRow> rows;
    for (const USMProfileState &state :
         ReadUsers(s->GetUsmUsersConfigFile()))
    {
        EngineUsmRow row;
        row.name = state.name;
        row.authproto = state.authproto;
        row.privproto = state.privproto;
        row.authpass = state.authpass.toUtf8();
        row.privpass = state.privpass.toUtf8();
        rows.append(row);
    }
    return rows;
}

QVector<USMProfileState> USMProfileManager::Users() const
{
    return SnapshotUsers();
}

QVector<USMProfileState> USMProfileManager::SnapshotUsers() const
{
    QVector<USMProfileState> states;
    states.reserve(users.size());

    for (USMProfile *user : users)
    {
        USMProfileState state;
        state.name = user->GetName();
        state.authproto = user->GetAuthProto();
        state.authpass = user->GetAuthPass();
        state.privproto = user->GetPrivProto();
        state.privpass = user->GetPrivPass();
        // Raw bytes: the state is the store's shape, so the dialog's
        // "0x" text form never leaks in here.
        state.trapEngineId = user->GetTrapEngineIdBytes();
        states.append(state);
    }

    return states;
}

void USMProfileManager::RestoreUsers(const QVector<USMProfileState> &states,
                                     const QString &selectName)
{
    currentprofile = nullptr;

    {
        QSignalBlocker blocked(up.ProfileTree);

        qDeleteAll(users);
        users.clear();

        for (const USMProfileState &state : states)
        {
            USMProfile *user = new USMProfile(&up);
            user->SetSecurity(state.authproto, state.authpass,
                              state.privproto, state.privpass);
            user->SetName(state.name);
            user->SetTrapEngineIdBytes(state.trapEngineId);
            users.append(user);
        }
    }

    USMProfile *restored = users.isEmpty() ? nullptr : users.first();
    for (USMProfile *user : users)
    {
        if (user->GetName() == selectName)
        {
            restored = user;
            break;
        }
    }

    if (restored)
    {
        currentprofile = restored;
        up.ProfileTree->setCurrentItem(restored->GetUserWidgetItem());
        SelectedUSMProfile(restored->GetUserWidgetItem(), nullptr);
    }
}

void USMProfileManager::SetSecName()
{
    if (currentprofile)
        currentprofile->SetSecName();
}

void USMProfileManager::SetAuthProto()
{
    if (currentprofile)
        currentprofile->SetAuthProto();
}

void USMProfileManager::SetAuthPass()
{
    if (currentprofile)
        currentprofile->SetAuthPass();
}

void USMProfileManager::SetPrivProto()
{
    if (currentprofile)
        currentprofile->SetPrivProto();
}

void USMProfileManager::SetPrivPass()
{
    if (currentprofile)
        currentprofile->SetPrivPass();
}

void USMProfileManager::SetTrapEngineId()
{
    if (currentprofile)
        currentprofile->SetTrapEngineId(up.TrapEngineId->text());
}

void USMProfileManager::ContextMenu ( const QPoint &pos )
{    
    QMenu menu(tr("Actions"), up.ProfileTree);

    menu.addAction(addAct);
    menu.addAction(deleteAct);

    menu.exec(up.ProfileTree->mapToGlobal(pos));
}

void USMProfileManager::Add()
{
    USMProfile * newuser = new USMProfile(&up);
    // Set default values
    newuser->SetSecurity(0, "", 0, "");
 
    users.append(newuser);

    // Select the new item and change the focus to change its name ...
    up.ProfileTree->setCurrentItem(newuser->GetUserWidgetItem());
    up.SecName->setFocus(Qt::OtherFocusReason);  
    up.SecName->selectAll();  
}

void USMProfileManager::Delete()
{
    QTreeWidgetItem *p = nullptr;

    for (int i = 0; i < users.count(); i++) 
    {
        if (currentprofile && (users[i] == currentprofile))
        {
            // Delete the profile (removes from the list)
            delete users.takeAt(i);
            currentprofile = nullptr;
            // Readjust the currentprofile pointer with the new current widget item
            if ((p = up.ProfileTree->currentItem()) != nullptr)
            {
                for (int j = 0; j < users.count(); j++)
                {
                    if (users[j]->IsPartOfUSMProfile(p))
                    {
                        currentprofile = users[j];
                        break;
                    }
                }
            }
            break;
        }
    }
}

void USMProfileManager::SelectedUSMProfile(QTreeWidgetItem * item, QTreeWidgetItem *)
{
    for (int i = 0; i < users.count(); i++) 
    {
        if (users[i]->IsPartOfUSMProfile(item))
        {
            currentprofile = users[i];
            users[i]->SelectUSMProfile(item);
            return;
        }
    }
}

void USMProfileManager::USMSecNameChange(QTreeWidgetItem * item, int column)
{
    if (column != 0)
        return;

    for (int i = 0; i < users.count(); i++) 
    {
        if (users[i]->IsPartOfUSMProfile(item))
        {
            users[i]->SetName(item->text(0));
            return;
        }
    }
}





QStringList USMProfileManager::GetUsersList()
{
    QStringList sl;

    for(int i = 0; i < users.size(); i++)
        sl << users[i]->GetName();

    return sl;
}

USMProfile::USMProfile(Ui_USMProfile *uiup, QString *n)
{
    up = uiup;

    user = new QTreeWidgetItem(up->ProfileTree);

    if (n)
    {
        // Same rule as AgentProfile: a QString goes to setText directly;
        // the toLatin1().data() round trip mojibaked non-ASCII names.
        user->setText(0, *n);
        SetName(*n);
    }
    else
    {
        user->setText(0, "newuser");
        SetName("newuser");
    }
}

USMProfile::~USMProfile()
{
    delete user;
}

int USMProfile::SelectUSMProfile(QTreeWidgetItem * item)
{
    if (item == user)
    {
        up->SecName->setText(name);
        up->AuthProtocol->setCurrentIndex(authproto);
        up->AuthPass->setText(authpass);
        up->PrivProtocol->setCurrentIndex(PrivUiIndexForProto(privproto));
        up->PrivPass->setText(privpass);
        up->TrapEngineId->setText(
            trapengineid.isEmpty()
                ? QString()
                : QStringLiteral("0x") +
                      QString::fromLatin1(trapengineid.toHex()));
        return 1;
    }

    return 0;
}

int USMProfile::IsPartOfUSMProfile(QTreeWidgetItem * item)
{
    if (item == user)
        return 1;
    else
        return 0;
}

QTreeWidgetItem *USMProfile::GetUserWidgetItem()
{
    return user;
}

void USMProfile::SetName(QString n)
{
    name = n;
    up->SecName->setText(name);  
}

QString USMProfile::GetName()
{
    return name;
}

void USMProfile::SetSecName()
{
    name = up->SecName->text();
    user->setText(0, name);
}

void USMProfile::SetAuthProto()
{
    authproto = up->AuthProtocol->currentIndex();
}

int USMProfile::GetAuthProto()
{
    return authproto;
}

// RFC 3414 section 11.2: a passphrase is at least 8 octets, and A.2
// localizes the key from the passphrase's UTF-8 bytes, so non-ASCII
// characters count more than one octet each. An empty passphrase stays
// legal: that is how a noAuthNoPriv profile says "none". On a violation
// the edit reverts to the value in force, like AgentProfile::SetComm.
static bool SetPass(QLineEdit *edit, QString &dest)
{
    const QString text = edit->text();
    QString why;
    if (!text.isEmpty() && text.toUtf8().size() < 8)
        why = USMProfile::tr("The passphrase is shorter than 8 octets"
                             " (RFC 3414's minimum; it is localized from"
                             " its UTF-8 bytes, and non-ASCII characters"
                             " count more than one byte each).");
    if (!why.isEmpty())
    {
        QMessageBox::warning(nullptr, USMProfile::tr("SnmpB"), why,
                             QMessageBox::Ok);
        edit->setText(dest);        // revert to the value in force
        return false;
    }
    dest = text;
    return true;
}

void USMProfile::SetAuthPass()
{
    SetPass(up->AuthPass, authpass);
}

QString USMProfile::GetAuthPass()
{
    return authpass;
}

void USMProfile::SetPrivProto()
{
    privproto = PrivProtoForUiIndex(up->PrivProtocol->currentIndex());
}

int USMProfile::GetPrivProto()
{
    return privproto;
}

void USMProfile::SetPrivPass()
{
    SetPass(up->PrivPass, privpass);
}

QString USMProfile::GetPrivPass()
{
    return privpass;
}

void USMProfile::SetSecurity(int aprot, QString apass, int pprot, QString ppass)
{
    authproto = aprot;
    authpass = apass;
    privproto = pprot;
    privpass = ppass;
}

// The trap-sender engine binding dialog form: "0x" plus hex bytes, or
// empty. RFC 3411 s3.2.1 caps an engine ID at 128 octets. A violation
// reverts the field to the value in force -- the same contract SetPass
// applies to passphrases.
void USMProfile::SetTrapEngineId(const QString &text)
{
    const QString t = text.trimmed().toLower();
    if (t.isEmpty())
    {
        trapengineid.clear();
        up->TrapEngineId->setText(QString());
        return;
    }
    const bool reject = !t.startsWith(QLatin1String("0x")) ||
                        t.size() < 3 || t.size() > 2 + 2 * 128;
    const QByteArray bytes =
        reject ? QByteArray()
               : QByteArray::fromHex(t.mid(2).toLatin1());
    if (reject || bytes.isEmpty() || bytes.size() > 128)
    {
        up->TrapEngineId->setText(
            trapengineid.isEmpty()
                ? QString()
                : QStringLiteral("0x") +
                      QString::fromLatin1(trapengineid.toHex()));
        return;
    }
    trapengineid = bytes;
    // Canonical lowercase hex, so the stored and shown forms agree.
    up->TrapEngineId->setText(
        QStringLiteral("0x") + QString::fromLatin1(bytes.toHex()));
}

QString USMProfile::GetTrapEngineId() const
{
    return trapengineid.isEmpty()
        ? QString()
        : QStringLiteral("0x") + QString::fromLatin1(trapengineid.toHex());
}

QByteArray USMProfile::GetTrapEngineIdBytes() const
{
    return trapengineid;
}

void USMProfile::SetTrapEngineIdBytes(const QByteArray &bytes)
{
    trapengineid = bytes;
}

