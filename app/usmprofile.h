// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef USMPROFILE_H
#define USMPROFILE_H

#include "snmpb.h"
#include "ui_usmprofile.h"
#include <QDialog>
#include <QTreeWidget>
#include <QList>
#include <QVector>

class USMProfile: public QObject
{
    Q_OBJECT
    
public:
    USMProfile(Ui_USMProfile *uiup, QString *n = nullptr);
    ~USMProfile();

    int IsPartOfUSMProfile(QTreeWidgetItem *item);
    int SelectUSMProfile(QTreeWidgetItem * item);
    QTreeWidgetItem *GetUserWidgetItem();

    void SetName(QString n);
    QString GetName();
    void SetSecName();

    void SetAuthProto();
    int GetAuthProto();
    void SetAuthPass();
    QString GetAuthPass();
    void SetPrivProto();
    int GetPrivProto();
    void SetPrivPass();
    QString GetPrivPass();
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
    void Execute();

    QStringList GetUsersList();

    /* The profiles as the engines read them (stage 3b): the receiver's
     * USM seeding takes these verbatim - the protocol ints are the
     * store's own, the passphrases still UTF-8. */
    QVector<USMProfileState> Users() const;

    /* The running USM table's user names (the simulator's combo) and
     * its rows with the passphrases and the snmp++ protocol constants
     * as plain ints. The reads touch snmp++'s USM and therefore live in
     * this snmp++-side translation unit: the two stacks' headers cannot
     * share one. */
    QStringList EngineUserNames();
    struct EngineUsmRow
    {
        QString name;
        int authproto = 0;      // snmp++'s SNMP_AUTHPROTOCOL_*
        int privproto = 0;      // snmp++'s SNMP_PRIVPROTOCOL_*
        QByteArray authpass;
        QByteArray privpass;
    };
    QVector<EngineUsmRow> EngineUsmTable();

protected:
    QAction *addAct;
    QAction *deleteAct;

protected slots:
    void SetSecName();
    void SetAuthProto();
    void SetAuthPass();
    void SetPrivProto();
    void SetPrivPass();
    void SelectedUSMProfile( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void USMSecNameChange(QTreeWidgetItem * item, int column);
    void Add();
    void Delete();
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
    QVector<USMProfileState> SnapshotUsers() const;
    void RestoreUsers(const QVector<USMProfileState> &states,
                      const QString &selectName);

    Snmpb *s;
    Ui_USMProfile up;
    QDialog upw;

    USMProfile* currentprofile;
    QList<USMProfile *> users;
};

#endif /* USMPROFILE_H */
