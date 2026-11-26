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
#ifndef AGENTPROFILE_H
#define AGENTPROFILE_H

#include "snmpb.h"
#include "ui_agentprofile.h"
#include <qdialog.h>
#include <qtreewidget.h>
#include <qlist.h>
#include <qlineedit.h>
#include <qsettings.h>
#include <QVector>

class QTemporaryFile;

class AgentProfile: public QObject
{
    Q_OBJECT
    
public:
    AgentProfile(Ui_AgentProfile *uiap, QString *n = NULL);
    ~AgentProfile();

    int IsPartOfAgentProfile(QTreeWidgetItem *item);
    int SelectAgentProfile(QTreeWidgetItem * item);
    QTreeWidgetItem *GetGeneralWidgetItem(void);
    void ProtocolV1Support(bool checked);
    void ProtocolV2Support(bool checked);
    void ProtocolV3Support(bool checked);

    void GetSupportedProtocol(bool *v1, bool *v2, bool *v3);
    void SetSupportedProtocol(bool v1, bool v2, bool v3);
    void ApplySupportedProtocol(void);

    void SetName(QString n);
    QString GetName(void);
    void SetProfileName(void);

    void SetAddress(void);
    void SetAddress(QString a) {address = a;};
    QString GetAddress(void);
    void SetPortNumber(void);
    QString GetPort(void);
    void SetTarget(QString a, QString p);

    // Transport is a per-profile property (ADR 0006): the address type selects
    // the snmp++ mapping, so nothing above this layer changes.
    enum Transport { UdpTransport = 0, TcpTransport = 1, TlsTransport = 2 };
    void SetTransport(void);
    void SetTransport(int t)
        {
            transport = (t == TlsTransport) ? TlsTransport
                      : (t == TcpTransport) ? TcpTransport
                                            : UdpTransport;
        };
    int GetTransport(void) { return transport; }
    bool UsesTcp(void) const { return transport == TcpTransport; }
    bool UsesTls(void) const { return transport == TlsTransport; }
    QString GetTransportName(void) const
        {
            return transport == TlsTransport ? QStringLiteral("tls")
                 : transport == TcpTransport ? QStringLiteral("tcp")
                                             : QStringLiteral("udp");
        }

    void SetRetries(void);
    int GetRetries(void);
    void SetTimeout(void);
    int GetTimeout(void);
    void SetRetriesTimeout(int r, int t);
    
    void SetReadComm(void);
    QString GetReadComm(void);
    void SetWriteComm(void);
    QString GetWriteComm(void);
    void SetComms(QString r, QString w);
    
    void SetMaxRepetitions(void);
    int GetMaxRepetitions(void);
    void SetNonRepeaters(void);
    int GetNonRepeaters(void);
    void SetBulk(int mr, int nr);

    void SetSecName(void);
    QString GetSecName(void);
    void SetSecLevel(void);
    int GetSecLevel(void);
    void SetUser(QString u, int l);

    void SetContextName(void);
    QString GetContextName(void);
    void SetContextEngineID(void);
    QString GetContextEngineID(void);
    void SetContext(QString n, QString id);

    // TLS (RFC 6353) profile material. TLS means SNMPv3 with TSM: there is
    // no USM user, the certificate is the identity (ADR 0006).
    void SetTlsCert(void);
    QString GetTlsCert(void) const { return tlscert; }
    void SetTlsKey(void);
    QString GetTlsKey(void) const { return tlskey; }
    void SetTlsKeyPass(void);
    QString GetTlsKeyPass(void) const { return tlspass; }
    void SetTlsCa(void);
    QString GetTlsCa(void) const { return tlsca; }
    void SetTlsSecName(void);
    QString GetTlsSecName(void) const { return tlssecname; }
    void SetTlsIdentity(void);
    QString GetTlsIdentity(void) const { return tlsidentity; }
    void SetTlsPin(void);
    QString GetTlsPin(void) const { return tlspin; }
    void SetTlsMinVersion(void);
    int GetTlsMinVersion(void) const { return tlsminversion; }
    void SetTlsVerifyIdentity(void);
    bool GetTlsVerifyIdentity(void) const { return tlsverify; }
    void SetTls(QString cert, QString key, QString pass, QString ca,
                QString secname, QString identity, QString pin,
                int minversion, bool verify);
    void ApplyTransportUi(void);
    void ApplyTlsWidgets(void);
    bool ValidateTls(QString *error) const;

protected:
    Ui_AgentProfile *ap;

    QTreeWidgetItem *general;
    QTreeWidgetItem *v1v2c;
    QTreeWidgetItem *bulk;
    QTreeWidgetItem *v3;
    QTreeWidgetItem *tls;

    bool v1support;
    bool v2support;
    bool v3support;
    QString name;
    QString address;
    QString port;
    int transport;
    int retries;
    int timeout;
    QString readcomm;
    QString writecomm;
    int maxrepetitions;
    int nonrepeaters;
    QString secname;
    int seclevel;
    QString contextname;
    QString contextengineid;
    QString tlscert;
    QString tlskey;
    QString tlspass;
    QString tlsca;
    QString tlssecname;
    QString tlsidentity;
    QString tlspin;
    int tlsminversion;
    bool tlsverify;
};

// Every field the profile dialog can change, copied out before the dialog is
// shown. A rejected dialog restores this; an accepted one is written to disk.
// Kept as plain values rather than a clone of AgentProfile because a clone
// would carry its own QTreeWidgetItems and the two copies would fight over the
// same tree.
struct AgentProfileState
{
    QString name;
    bool v1 = true;
    bool v2 = false;
    bool v3 = false;
    QString address;
    QString port;
    int transport = AgentProfile::UdpTransport;
    int retries = 1;
    int timeout = 3;
    QString readcomm;
    QString writecomm;
    int maxrepetitions = 10;
    int nonrepeaters = 0;
    QString secname;
    int seclevel = 0;
    QString contextname;
    QString contextengineid;
    QString tlscert;
    QString tlskey;
    QString tlspass;
    QString tlsca;
    QString tlssecname;
    QString tlsidentity;
    QString tlspin;
    int tlsminversion = 12;
    bool tlsverify = true;
};

class AgentProfileManager: public QObject
{
    Q_OBJECT

public:
    AgentProfileManager(Snmpb *snmpb);
    ~AgentProfileManager();
    void Execute(void);
    QStringList GetAgentsList(void);
    void SetSelectedAgent(QString a);
    AgentProfile *GetAgentProfile(QString a);
    void Add(QString name, QString address, QString port,
             bool isv1, bool isv2c, bool isv3, QString clonefrom);

signals:
    void AgentProfileListChanged(void);

protected:
    QAction *addAct;
    QAction *deleteAct;

protected slots:
    void ProtocolV1Support(bool checked);
    void ProtocolV2Support(bool checked);
    void ProtocolV3Support(bool checked);
    void SetProfileName(void);
    void SetAddress(void);
    void SetPortNumber(void);
    void SetTransport(void);
    void SetRetries(void);
    void SetTimeout(void);
    void SetReadComm(void);
    void SetWriteComm(void);
    void SetMaxRepetitions(void);
    void SetNonRepeaters(void);
    void SetSecName(void);
    void SetSecLevel(void);
    void SetContextName(void);
    void SetContextEngineID(void);
    void SetTlsCert(void);
    void SetTlsKey(void);
    void SetTlsKeyPass(void);
    void SetTlsCa(void);
    void SetTlsSecName(void);
    void SetTlsIdentity(void);
    void SetTlsPin(void);
    void SetTlsMinVersion(void);
    void SetTlsVerifyIdentity(void);
    void BrowseTlsCert(void);
    void BrowseTlsKey(void);
    void BrowseTlsCa(void);
    void SelectedAgentProfile( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void AgentProfileNameChange(QTreeWidgetItem * item, int column);
    void Add(void);
    void Delete(void);
    void ContextMenu ( const QPoint & );

private:
    void ReadConfigFile(void);
    void WriteConfigFile(void);

    // The browse dialog behind the three TLS material fields; takes the
    // field, the profile's getter and setter, and the dialog texts.
    void BrowseTlsFile(QLineEdit *field, QString (AgentProfile::*get)() const,
                       void (AgentProfile::*set)(), const QString &title,
                       const QString &filter);

    // The dialog edits the live profile objects, because every widget is wired
    // to a setter on one. That is fine while it is open -- it is modal -- but
    // Cancel must put the process back exactly where it was. These two are the
    // two halves of that promise.
    QVector<AgentProfileState> SnapshotProfiles(void) const;
    void RestoreProfiles(const QVector<AgentProfileState> &states,
                         const QString &selectName);

    // Address/port checks for every profile, in the words the user needs at
    // the moment of accepting. Empty error means "all usable".
    bool ValidateProfiles(QString *error) const;

private:
    Snmpb *s;
    Ui_AgentProfile ap;
    QDialog apw;
    QSettings *settings;

    // The plaintext working file QSettings reads and writes; agents.ini on
    // disk is its encrypted envelope, published on every save (see
    // protectedstore.h). Created in the constructor, removed with the
    // manager -- never left on disk between runs.
    QTemporaryFile *working;

    AgentProfile* currentprofile;
    QList<AgentProfile *> agents;
};

#endif /* AGENTPROFILE_H */
