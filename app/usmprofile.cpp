// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
/*
    Copyright (C) 2004-2011 Martin Jolicoeur (snmpb1@gmail.com) 

    This file is part of the SnmpB project 
    (http://sourceforge.net/projects/snmpb)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/
#include "usmprofile.h"
#include "dialogdraft.h"
#include "agent.h"
#include "protectedstore.h"

#include <QTemporaryFile>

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
    currentprofile = NULL;

    USM* usm = s->AgentObj()->GetUSMObj();
    int numusers = 0;
    const UsmUserNameTableEntry * v3user = usm->peek_first_user();
    while (v3user)
    {
        QString _name(v3user->usmUserSecurityName.get_printable());
        USMProfile *newuser = new USMProfile(&up, &_name);

        QString ap = QString::fromLatin1((const char*)v3user->authPassword, 
                                         v3user->authPasswordLength);
        QString pp = QString::fromLatin1((const char*)v3user->privPassword, 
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

void USMProfileManager::Execute (void)
{
    // The page must match the highlighted row. setCurrentItem() alone does not
    // deliver currentItemChanged for a tree that has never been shown, so the
    // dialog could open with one user highlighted and another user's name and
    // passwords in the fields (measured before this was added).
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

    if(upw.exec() == QDialog::Accepted)
    {
        USM* usm = s->AgentObj()->GetUSMObj();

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
            usm->add_usm_user(OctetStr(users[i]->GetName().toLatin1().data()),
                              UiAuthToLibAuth(users[i]->GetAuthProto()),
                              UiPrivToLibPriv(users[i]->GetPrivProto()),
                              OctetStr((const unsigned char *)users[i]->GetAuthPass().toLatin1().data(), 
                                       users[i]->GetAuthPass().toLatin1().length()), 
                              OctetStr((const unsigned char *)users[i]->GetPrivPass().toLatin1().data(), 
                                       users[i]->GetPrivPass().toLatin1().length()));
        }

        // ... then save it to file. save_users only writes a plaintext
        // path, so it writes the temporary file and the protected form is
        // published over usm_users.dat from there (an encrypted envelope,
        // or plaintext owner-only where the OS has no credential store).
        QTemporaryFile plain;
        if (plain.open())
        {
            usm->save_users(plain.fileName().toLatin1().data());
            switch (ProtectedStore::Publish(plain.fileName(),
                                            s->GetUsmUsersConfigFile(),
                                            UsmCredentialPurpose))
            {
            case ProtectedStore::PublishResult::Encrypted:
            case ProtectedStore::PublishResult::PlainFallback:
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
            qWarning("SnmpB: could not create the temporary file for "
                     "storing the USM users; the change exists in this "
                     "session only");
        }

        draft.commit();
    }
}

QVector<USMProfileState> USMProfileManager::SnapshotUsers(void) const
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

void USMProfileManager::SetSecName(void)
{
    if (currentprofile)
        currentprofile->SetSecName();
}

void USMProfileManager::SetAuthProto(void)
{
    if (currentprofile)
        currentprofile->SetAuthProto();
}

void USMProfileManager::SetAuthPass(void)
{
    if (currentprofile)
        currentprofile->SetAuthPass();
}

void USMProfileManager::SetPrivProto(void)
{
    if (currentprofile)
        currentprofile->SetPrivProto();
}

void USMProfileManager::SetPrivPass(void)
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

void USMProfileManager::Add(void)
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

void USMProfileManager::Delete(void)
{
    QTreeWidgetItem *p = NULL;

    for (int i = 0; i < users.count(); i++) 
    {
        if (currentprofile && (users[i] == currentprofile))
        {
            // Delete the profile (removes from the list)
            delete users.takeAt(i);
            currentprofile = NULL;
            // Readjust the currentprofile pointer with the new current widget item
            if ((p = up.ProfileTree->currentItem()) != NULL)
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

QStringList USMProfileManager::GetUsersList(void)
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

QTreeWidgetItem *USMProfile::GetUserWidgetItem(void)
{
    return user;
}

void USMProfile::SetName(QString n)
{
    name = n;
    up->SecName->setText(name);  
}

QString USMProfile::GetName(void)
{
    return name;
}

void USMProfile::SetSecName(void)
{
    name = up->SecName->text();
    user->setText(0, name);
}

void USMProfile::SetAuthProto(void)
{
    authproto = up->AuthProtocol->currentIndex();
}

int USMProfile::GetAuthProto(void)
{
    return authproto;
}

void USMProfile::SetAuthPass(void)
{
    authpass = up->AuthPass->text();
}

QString USMProfile::GetAuthPass(void)
{
    return authpass;
}

void USMProfile::SetPrivProto(void)
{
    privproto = up->PrivProtocol->currentIndex();
}

int USMProfile::GetPrivProto(void)
{
    return privproto;
}

void USMProfile::SetPrivPass(void)
{
    privpass = up->PrivPass->text();
}

QString USMProfile::GetPrivPass(void)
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

