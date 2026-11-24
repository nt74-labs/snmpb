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
#ifndef USMPROFILE_H
#define USMPROFILE_H

#include "snmpb.h"
#include "ui_usmprofile.h"
#include <qdialog.h>
#include <qtreewidget.h>
#include <qlist.h>
#include <QVector>

class USMProfile: public QObject
{
    Q_OBJECT
    
public:
    USMProfile(Ui_USMProfile *uiup, QString *n = NULL);
    ~USMProfile();

    int IsPartOfUSMProfile(QTreeWidgetItem *item);
    int SelectUSMProfile(QTreeWidgetItem * item);
    QTreeWidgetItem *GetUserWidgetItem(void);

    void SetName(QString n);
    QString GetName(void);
    void SetSecName(void);

    void SetAuthProto(void);
    int GetAuthProto(void);
    void SetAuthPass(void);
    QString GetAuthPass(void);
    void SetPrivProto(void);
    int GetPrivProto(void);
    void SetPrivPass(void);
    QString GetPrivPass(void);
    void SetSecurity(int aprot, QString apass, int pprot, QString ppass);

protected:
    Ui_USMProfile *up;

    QTreeWidgetItem *user;

    QString name;
    int authproto;
    QString authpass;
    int privproto;
    QString privpass;
};

// The USM user fields the dialog can change, copied before it opens. A
// rejected dialog restores them; an accepted one rebuilds the snmp++ table and
// the file.
struct USMProfileState
{
    QString name;
    int authproto = 0;
    QString authpass;
    int privproto = 0;
    QString privpass;
};

class USMProfileManager: public QObject
{
    Q_OBJECT

public:
    USMProfileManager(Snmpb *snmpb);
    ~USMProfileManager();
    void Execute(void);

    QStringList GetUsersList(void);

protected:
    QAction *addAct;
    QAction *deleteAct;

protected slots:
    void SetSecName(void);
    void SetAuthProto(void);
    void SetAuthPass(void);
    void SetPrivProto(void);
    void SetPrivPass(void);
    void SelectedUSMProfile( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void USMSecNameChange(QTreeWidgetItem * item, int column);
    void Add(void);
    void Delete(void);
    void ContextMenu ( const QPoint & );

    // Convertion utilities
    int UiAuthToLibAuth(int prot);
    int LibAuthToUiAuth(int prot);
    int UiPrivToLibPriv(int prot);
    int LibPrivToUiPriv(int prot);

private:
    // USM profiles are edited in place by the dialog's setters, exactly like
    // agent profiles. Cancel restores these, so a rejected passphrase change
    // never reaches the running USM table.
    QVector<USMProfileState> SnapshotUsers(void) const;
    void RestoreUsers(const QVector<USMProfileState> &states,
                      const QString &selectName);

    Snmpb *s;
    Ui_USMProfile up;
    QDialog upw;

    USMProfile* currentprofile;
    QList<USMProfile *> users;
};

#endif /* USMPROFILE_H */
