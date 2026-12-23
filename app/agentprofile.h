// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef AGENTPROFILE_H
#define AGENTPROFILE_H

#include "snmpb.h"
#include "ui_agentprofile.h"
#include <QDialog>
#include <QTreeWidget>
#include <QList>
#include <QLineEdit>
#include <QSettings>
#include <QVector>

class QFile;

class QLineEdit;
class AgentProfile: public QObject
{
    Q_OBJECT
    
public:
    AgentProfile(Ui_AgentProfile *uiap, QString *n = nullptr);
    ~AgentProfile();

    int IsPartOfAgentProfile(QTreeWidgetItem *item);
    int SelectAgentProfile(QTreeWidgetItem * item);
    QTreeWidgetItem *GetGeneralWidgetItem();
    void ProtocolV1Support(bool checked);
    void ProtocolV2Support(bool checked);
    void ProtocolV3Support(bool checked);

    void GetSupportedProtocol(bool *v1, bool *v2, bool *v3flag);
    void SetSupportedProtocol(bool v1, bool v2, bool v3flag);
    void ApplySupportedProtocol();

    void SetName(QString n);
    QString GetName();
    void SetProfileName();

    void SetAddress();
    void SetAddress(QString a) {address = a;};
    QString GetAddress();
    // Comma-separated addresses in one profile form an address group;
    // single-address profiles return a one-element list.
    QStringList GetAddresses() const;
    void SetPortNumber();
    QString GetPort();
    void SetTarget(QString a, QString p);

    // Transport is a per-profile property (ADR 0006): the address type selects
    // the engine's transport, so nothing above this layer changes. The value is
    // persisted as its name ("udp"/"tcp"/"tls"), so the numeric values only
    // order the profile-dialog combo.
    enum class Transport { Udp = 0, Tcp = 1, Tls = 2 };
    void SetTransport();
    void SetTransport(int index)
        {
            transport = (index == static_cast<int>(Transport::Tls))
                            ? Transport::Tls
                      : (index == static_cast<int>(Transport::Tcp))
                            ? Transport::Tcp
                            : Transport::Udp;
        }
    void SetTransport(Transport t) { transport = t; }
    Transport GetTransport() const { return transport; }
    bool UsesTcp() const { return transport == Transport::Tcp; }
    bool UsesTls() const { return transport == Transport::Tls; }
    QString GetTransportName() const
        {
            return transport == Transport::Tls ? QStringLiteral("tls")
                 : transport == Transport::Tcp ? QStringLiteral("tcp")
                                               : QStringLiteral("udp");
        }

    void SetRetries();
    int GetRetries();
    void SetTimeout();
    int GetTimeout();
    void SetRetriesTimeout(int r, int t);
    
    bool SetComm(QLineEdit *edit, QString &dest);
    void SetReadComm();
    QString GetReadComm();
    void SetWriteComm();
    QString GetWriteComm();
    void SetComms(QString r, QString w);
    
    void SetMaxRepetitions();
    int GetMaxRepetitions();
    void SetNonRepeaters();
    int GetNonRepeaters();
    void SetBulk(int mr, int nr);

    void SetSecName();
    QString GetSecName();
    void SetSecLevel();
    int GetSecLevel();
    void SetUser(QString u, int l);

    void SetContextName();
    QString GetContextName();
    void SetContextEngineID();
    QString GetContextEngineID();
    void SetContext(QString n, QString id);

    // TLS (RFC 6353) profile material. TLS means SNMPv3 with TSM: there is
    // no USM user, the certificate is the identity (ADR 0006).
    void SetTlsCert();
    QString GetTlsCert() const { return tlscert; }
    void SetTlsKey();
    QString GetTlsKey() const { return tlskey; }
    void SetTlsKeyPass();
    QString GetTlsKeyPass() const { return tlspass; }
    void SetTlsCa();
    QString GetTlsCa() const { return tlsca; }
    void SetTlsSecName();
    QString GetTlsSecName() const { return tlssecname; }
    void SetTlsIdentity();
    QString GetTlsIdentity() const { return tlsidentity; }
    void SetTlsPin();
    QString GetTlsPin() const { return tlspin; }
    void SetTlsMinVersion();
    int GetTlsMinVersion() const { return tlsminversion; }
    void SetTlsVerifyIdentity();
    bool GetTlsVerifyIdentity() const { return tlsverify; }
    void SetTls(QString cert, QString key, QString pass, QString ca,
                QString tlsSecName, QString identity, QString pin,
                int minversion, bool verify);
    void ApplyTransportUi();
    void ApplyTlsWidgets();
    bool ValidateTls(QString *error) const;

protected:
    Ui_AgentProfile *ap;

    QTreeWidgetItem *general;
    QTreeWidgetItem *v1v2c;
    QTreeWidgetItem *bulk;
    QTreeWidgetItem *v3;
    QTreeWidgetItem *tls;

    // The in-place defaults mirror AgentProfileState's: a profile built
    // without the dialog (the fresh-install seed, the polls' snapshot
    // restore) must carry the same values a stored profile would, not
    // heap garbage. The uninitialised members were latent until a
    // Windows heap handed the GETBULK pager a negative page budget
    // ("Bad value for max-repetitions") on a box whose store could not
    // be decrypted and reseeding ran.
    bool v1support = true;
    bool v2support = true;
    bool v3support = false;
    QString name;
    QString address;
    QString port;
    Transport transport = Transport::Udp;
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
    AgentProfile::Transport transport = AgentProfile::Transport::Udp;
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
    void Execute();
    QStringList GetAgentsList();
    void SetSelectedAgent(QString a);
    AgentProfile *GetAgentProfile(QString a);
    void Add(QString name, QString address, QString port,
             bool isv1, bool isv2c, bool isv3, QString clonefrom);

signals:
    void AgentProfileListChanged();

protected:
    QAction *addAct;
    QAction *deleteAct;

protected slots:
    void ProtocolV1Support(bool checked);
    void ProtocolV2Support(bool checked);
    void ProtocolV3Support(bool checked);
    void SetProfileName();
    void SetAddress();
    void SetPortNumber();
    void SetTransport();
    void SetRetries();
    void SetTimeout();
    void SetReadComm();
    void SetWriteComm();
    void SetMaxRepetitions();
    void SetNonRepeaters();
    void SetSecName();
    void SetSecLevel();
    void SetContextName();
    void SetContextEngineID();
    void SetTlsCert();
    void SetTlsKey();
    void SetTlsKeyPass();
    void SetTlsCa();
    void SetTlsSecName();
    void SetTlsIdentity();
    void SetTlsPin();
    void SetTlsMinVersion();
    void SetTlsVerifyIdentity();
    void BrowseTlsCert();
    void BrowseTlsKey();
    void BrowseTlsCa();
    void SelectedAgentProfile( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void AgentProfileNameChange(QTreeWidgetItem * item, int column);
    void Add();
    void Delete();
    void ContextMenu ( const QPoint & );

private:
    void ReadConfigFile();
    void WriteConfigFile();

    // The browse dialog behind the three TLS material fields; takes the
    // field, the profile's getter and setter, and the dialog texts.
    void BrowseTlsFile(QLineEdit *field, QString (AgentProfile::*get)() const,
                       void (AgentProfile::*set)(), const QString &title,
                       const QString &filter);

    // The dialog edits the live profile objects, because every widget is wired
    // to a setter on one. That is fine while it is open -- it is modal -- but
    // Cancel must put the process back exactly where it was. These two are the
    // two halves of that promise.
    QVector<AgentProfileState> SnapshotProfiles() const;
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
    QFile *working;

    AgentProfile* currentprofile;
    QList<AgentProfile *> agents;
};

#endif /* AGENTPROFILE_H */
