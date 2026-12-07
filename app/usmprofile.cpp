// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include "usmprofile.h"
#include "dialogdraft.h"
#include "agent.h"
#include "protectedstore.h"

#include <QMessageBox>
#include <QTemporaryDir>

namespace {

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
    up.ProfileTree->setLineWidth( 2 );
    up.ProfileTree->setAllColumnsShowFocus( false );
    up.ProfileTree->setFrameShape(QFrame::WinPanel);
    up.ProfileTree->setFrameShadow(QFrame::Plain);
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

    // Loop & load all stored USM profiles
    currentprofile = nullptr;

    USM* usm = s->AgentObj()->GetUSMObj();
    int numusers = 0;
    const UsmUserNameTableEntry * v3user = usm->peek_first_user();
    while (v3user)
    {
        QString _name(v3user->usmUserSecurityName.get_printable());
        USMProfile *newuser = new USMProfile(&up, &_name);

        // The store writes passphrases as UTF-8 (see Execute()); decode
        // them the same way. The old fromLatin1 read every byte as one
        // character, and pressing OK re-encoded the mojibake to UTF-8 --
        // doubling every non-ASCII byte sequence and silently breaking
        // USM authentication (the localized key is derived from the
        // passphrase).
        QString ap = QString::fromUtf8((const char*)v3user->authPassword,
                                       v3user->authPasswordLength);
        QString pp = QString::fromUtf8((const char*)v3user->privPassword,
                                       v3user->privPasswordLength);
        newuser->SetSecurity(LibAuthToUiAuth(v3user->usmUserAuthProtocol), ap,
                             LibPrivToUiPriv(v3user->usmUserPrivProtocol), pp);

        users.append(newuser);
        numusers++;

        v3user = usm->peek_next_user(v3user);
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
    // and Cancel must put it back. The snmp++ table and the file are only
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
        USM* usm = s->AgentObj()->GetUSMObj();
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


        // First, loop & delete the entire user table
        const UsmUserNameTableEntry * v3user = usm->peek_first_user();
        while (v3user)
        {
            const UsmUserNameTableEntry *v3temp = v3user;

            v3user = usm->peek_next_user(v3temp);

            usm->delete_usm_user(v3temp->usmUserSecurityName);
        }

        // ... then rebuild it, using the stored profiles
        for (int i = 0; i < users.size(); i++)
        {
            // RFC 3414: passphrases are localized to a key from their
            // UTF-8 encoding; the security name is an SnmpAdminString,
            // also UTF-8 (RFC 3411). Must match the target-side
            // conversion in agent.cpp.
            usm->add_usm_user(OctetStr(users[i]->GetName().toUtf8().constData()),
                              UiAuthToLibAuth(users[i]->GetAuthProto()),
                              UiPrivToLibPriv(users[i]->GetPrivProto()),
                              OctetStr((const unsigned char *)users[i]->GetAuthPass().toUtf8().constData(), 
                                       users[i]->GetAuthPass().toUtf8().length()), 
                              OctetStr((const unsigned char *)users[i]->GetPrivPass().toUtf8().constData(), 
                                       users[i]->GetPrivPass().toUtf8().length()));
        }

        // ... then save it to file. save_users writes "<file>.tmp" and
        // moves it into place with unlink + rename (usm_v3.cpp), which
        // cannot run against a path that is itself an open QTemporaryFile:
        // the unlink fails on our open handle, the rename fails on the
        // leftover target, and the (empty) QTemporaryFile then got
        // published as the encrypted store -- the user vanished after a
        // restart while %TEMP% kept the plaintext. So: a private directory
        // (owner-only where the OS supports it) holding a plain file name,
        // the return value checked, and the protected store updated only
        // after a verified save.
        QTemporaryDir workdir;
        if (workdir.isValid())
        {
            const QString plainPath = workdir.path()
                                          + QLatin1String("/usm_users.txt");
            const int saved = usm->save_users(
                plainPath.toLocal8Bit().constData());
            if (saved != SNMPv3_USM_OK)
            {
                qWarning("SnmpB: could not store the USM users (snmp++ "
                         "error %d); the change exists in this session "
                         "only", saved);
            }
            else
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
    USM *usm = s->AgentObj()->GetUSMObj();
    if (!usm)
        return names;
    for (const UsmUserNameTableEntry *u = usm->peek_first_user(); u;
         u = usm->peek_next_user(u))
        names.append(QString::fromLatin1(
            u->usmUserSecurityName.get_printable()));
    return names;
}

QVector<USMProfileManager::EngineUsmRow> USMProfileManager::EngineUsmTable()
{
    QVector<EngineUsmRow> rows;
    USM *usm = s->AgentObj()->GetUSMObj();
    if (!usm)
        return rows;
    for (const UsmUserNameTableEntry *u = usm->peek_first_user(); u;
         u = usm->peek_next_user(u))
    {
        EngineUsmRow row;
        row.name = QString::fromLatin1(
            u->usmUserSecurityName.get_printable());
        row.authproto = u->usmUserAuthProtocol;
        row.privproto = u->usmUserPrivProtocol;
        row.authpass = QByteArray((const char *) u->authPassword,
                                  int(u->authPasswordLength));
        row.privpass = QByteArray((const char *) u->privPassword,
                                  int(u->privPasswordLength));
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
                for (int i = 0; i < users.count(); i++) 
                {
                    if (users[i]->IsPartOfUSMProfile(p))
                    {
                        currentprofile = users[i];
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

int USMProfileManager::UiAuthToLibAuth(int prot)
{
    switch(prot)
    {
        case 0: return SNMP_AUTHPROTOCOL_NONE;
        case 1: return SNMP_AUTHPROTOCOL_HMACMD5;
        case 2: return SNMP_AUTHPROTOCOL_HMACSHA;
        case 3: return SNMP_AUTHPROTOCOL_HMAC128SHA224;
        case 4: return SNMP_AUTHPROTOCOL_HMAC192SHA256;
        case 5: return SNMP_AUTHPROTOCOL_HMAC256SHA384;
        case 6: return SNMP_AUTHPROTOCOL_HMAC384SHA512;
        default:
            break;
    }

    return SNMP_AUTHPROTOCOL_NONE;
}

int USMProfileManager::LibAuthToUiAuth(int prot)
{
    switch(prot)
    {
        case SNMP_AUTHPROTOCOL_NONE: return 0;
        case SNMP_AUTHPROTOCOL_HMACMD5: return 1;
        case SNMP_AUTHPROTOCOL_HMACSHA: return 2;
        case SNMP_AUTHPROTOCOL_HMAC128SHA224: return 3;
        case SNMP_AUTHPROTOCOL_HMAC192SHA256: return 4;
        case SNMP_AUTHPROTOCOL_HMAC256SHA384: return 5;
        case SNMP_AUTHPROTOCOL_HMAC384SHA512: return 6;
        default:
            break;
    }

    return 0;
}

int USMProfileManager::UiPrivToLibPriv(int prot)
{
    switch(prot)
    {
        case 0: return SNMP_PRIVPROTOCOL_NONE;
        case 1: return SNMP_PRIVPROTOCOL_DES;
        case 2: return SNMP_PRIVPROTOCOL_3DESEDE;
        case 3: return SNMP_PRIVPROTOCOL_IDEA;
        case 4: return SNMP_PRIVPROTOCOL_AES128;
        case 5: return SNMP_PRIVPROTOCOL_AES192;
        case 6: return SNMP_PRIVPROTOCOL_AES256;
        default:
            break;
    }

    return SNMP_PRIVPROTOCOL_NONE;
}

int USMProfileManager::LibPrivToUiPriv(int prot)
{
    switch(prot)
    {
        case SNMP_PRIVPROTOCOL_NONE: return 0;
        case SNMP_PRIVPROTOCOL_DES: return 1;
        case SNMP_PRIVPROTOCOL_3DESEDE: return 2;
        case SNMP_PRIVPROTOCOL_IDEA: return 3;
        case SNMP_PRIVPROTOCOL_AES128: return 4;
        case SNMP_PRIVPROTOCOL_AES192: return 5;
        case SNMP_PRIVPROTOCOL_AES256: return 6;
        default:
            break;
    }

    return 0;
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
        up->PrivProtocol->setCurrentIndex(privproto);
        up->PrivPass->setText(privpass);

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
    privproto = up->PrivProtocol->currentIndex();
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

