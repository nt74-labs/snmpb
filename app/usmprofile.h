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
    // The optional trap-sender engine binding; an empty string clears
    // it. The line edit speaks "0x<hex>", the state holds raw bytes.
    void SetTrapEngineId(const QString &text);
    QString GetTrapEngineId() const;
    QByteArray GetTrapEngineIdBytes() const;
    void SetTrapEngineIdBytes(const QByteArray &bytes);

protected:
    Ui_USMProfile *up;

    QTreeWidgetItem *user;

    QString name;
    int authproto;
    QString authpass;
    int privproto;
    QString privpass;
    QByteArray trapengineid;
};

// The USM user fields the dialog can change, copied before it opens. A
// rejected dialog restores them; an accepted one rewrites the user store
// (the running engine re-seeds from it on its next listen or send).
struct USMProfileState
{
    QString name;
    int authproto = 0;
    QString authpass;
    int privproto = 0;
    QString privpass;
    // Raw bytes of the sender engine ID (no 0x prefix). Empty: the
    // user has no trap-sender binding and works for requests and
    // informs only.
    QByteArray trapEngineId;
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
     * its rows with the passphrases and the USM protocol constants as
     * plain ints. The reads walk the user store directly (the
     * snmp++-format file both engines read -- ADR 0010's migration
     * contract), so no wire-layer header needs to share this TU. */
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
    void SetTrapEngineId();
    void SelectedUSMProfile( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void USMSecNameChange(QTreeWidgetItem * item, int column);
    void Add();
    void Delete();
    void ContextMenu ( const QPoint & );

    // Conversion utilities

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
