// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The Tools menu's agent simulator: a small SNMP device the
// application can point at. It answers requests (slowly, dropping
// every Nth, truncating responses when told to) and sends
// notifications (traps and informs, v1/v2c/v3), which is exactly what
// the client's timeout, retry and TCP partial-read paths and the trap
// receiver need as a counterpart.
//
// The responder and the sender's wire shapes are pure functions of
// their inputs (agentsimresponder.h, agentsimsender.h), so their
// semantics are unit-tested without sockets; the dialog adds the
// transport. The sender rides net-snmp (ADR 0010 stage 2), the
// receiver-side engine is net-snmp's (stage 3 flipped it).

#ifndef AGENTSIMULATOR_H
#define AGENTSIMULATOR_H

#include <QDialog>
#include <QElapsedTimer>
#include <QHash>
#include <QHostAddress>

#include "agentsimsender.h"
#include "agentsimsendwire.h"

#include <functional>

class QCheckBox;
class QComboBox;
class QIODevice;
class QCheckBox;
class QIODevice;
class QHideEvent;
class QLabel;
class QLineEdit;
class QPlainTextEdit;
class QPushButton;
class QShowEvent;
class QTimer;
class QSpinBox;
class QUdpSocket;
class QTcpServer;
class QTcpSocket;

// The responder lives in agentsimresponder.h: widget-free, linked
// into the unit test without this dialog.
#include "agentsimresponder.h"
#include "agentsimresponder.h"

class Snmpb;
class AgentSimulatorDialog : public QDialog
{
    Q_OBJECT

public:
    explicit AgentSimulatorDialog(Snmpb *snmpb, QWidget *parent = nullptr,
                                  bool sender_only = false);
    ~AgentSimulatorDialog() override;
    // The Tools -> Trap Sender entry point: the same sender section without
    // the responder. Prefills the notification OID selected in the MIB tree.
    void PrefillNotification(const QString &oid);
    // Automated-verification hook: enable TLS with a certificate pair
    // before the dialog shows. Regular users configure the same fields
    // in the UI.
    void SetTlsFixture(bool on, const QString &cert, const QString &key);
    // Port overrides for the same hook (0 = keep the dialog default).
    void SetFixturePorts(int udp, int tcp, int tls);

private slots:
    void ReadUdp();
    void AcceptTcp();
    void AcceptTls();
    void ReadTcp();
    void TcpGone(QObject *socket);

    // The "Sends traps" section (ADR 0010 stage 2): the burst runs on
    // the dialog's timer, one notification per tick with the delay
    // knobs spacing them; the pump timer drains the sender session's
    // sockets so informs are answered and retransmit while it runs.
    void SendClicked();
    void SendTick();
    void PumpTick();

private:
    void showEvent(QShowEvent *event) override;
    void hideEvent(QHideEvent *event) override;
    // Rebinds per the port / protocol knobs; the status row reports the
    // Rebinds per the port / protocol knobs; the status row reports the
    // result. Community edits re-run it too: the RFC 3584 byte check and
    // the LED live here.
    void RestartListener();

private:
    // Decodes one datagram and hands the encoded answer to `send` (with
    // the fault knobs applied: delay re-schedules, drop skips, truncate
    // shortens). An undecodable datagram or a wrong community sends
    // nothing.
    void Handle(const QByteArray &datagram,
                const std::function<void(const QByteArray &)> &send);
    void Count(const QString &line);
    // Appends a line to the SNMPB_TEST_AGENT_LOG file, when set.
    void MirrorToFixtureLog(const QString &line);
    // Loads the TLS certificate material and binds the TLS listener;
    // empty return = bound, otherwise the reason for the LED.
    QString TlsBind(QTcpServer *listener, QHostAddress bind_address);

    // The sender's side (ADR 0010 stage 2): the widgets read into a
    // NotificationSpec; the session opens per destination/credential
    // change and stays open for the dialog's lifetime, pumped while
    // the dialog is visible.
    bool BuildSendSpec(AgentSim::NotificationSpec *spec, QString *error);
    bool EnsureSendSession(const AgentSim::NotificationSpec &spec,
                           QString *error);
    void CloseSendSession();
    // The responder's notification hooks reuse the Sends traps
    // configuration on their own session so a burst stays untouched.
    bool SendHookTrap(AgentSim::HookEvent event);
    bool EnsureHookSession(const AgentSim::NotificationSpec &spec,
                           QString *error);
    void CloseHookSession();
    void FillUsmUsers();
    void FinishSending(const QString &summary);
    // Saved sender presets: destination, version, USM user, OID, payload and
    // timing; the community and passphrases are deliberately not stored.
    struct SenderPreset
    {
        QString name;
        QString host;
        int port = 162;
        int version = 1;
        QString usm;
        int level = 0;
        int preset = 6;
        QString oid;
        int specific = 0;
        QString enterprise;
        bool inform = false;
        QString payload;
        int timeout = 5;
        int retries = 2;
    };
    void LoadSavedPresets();
    void FillSavedPresets();
    void PersistSavedPresets() const;
    void ApplySavedPreset(int index);
    void SaveSavedPreset();
    void DeleteSavedPreset();
    // The app's USM table entries as net-snmp protocol OIDs; empty
    // vectors mean "none" (noAuth / noPriv).
    // The app's USM table's protocol constants (the historical value
    // model's neutral enums (the engine maps them onto its own arrays).
    static AgentSim::AuthProto ToAuthProto(int libProto);
    static AgentSim::PrivProto ToPrivProto(int libProto);
    // Maps the wire unit's delivery verdicts onto the event log.
    static void SendEventTrampoline(void *magic,
                                    AgentSimWire::SendEvent event,
                                    int reqid);

    QUdpSocket *udp_ = nullptr;
    QTcpServer *tcp_ = nullptr;
    // A TlsListener (defined in agentsimulator.cpp); held as the base
    // because the header must stay free of the TLS includes.
    QTcpServer *tls_ = nullptr;
    // The IPv6 twins: one socket per stack (the trap receiver binds
    // udp/udp6 the same way). Null-binding twins stay idle when the
    // IPv6 checkbox is off; each reports its own bind result on the
    // status row.
    QUdpSocket *udp6_ = nullptr;
    QTcpServer *tcp6_ = nullptr;
    QTcpServer *tls6_ = nullptr;
    // SNMP over TCP has no framing (RFC 3417 s3): one message per
    // segment, but a sender may split it. Per-peer partial-message
    // buffers; TLS sockets (QSslSocket is a QTcpSocket) share the same
    // framing code.
    QHash<QIODevice *, QByteArray> tcp_buf_;

    QVector<AgentSim::ViewEntry> view_;
    QElapsedTimer uptime_;

    QSpinBox *rows_ = nullptr;
    QSpinBox *delay_min_ = nullptr;
    QSpinBox *delay_max_ = nullptr;
    QSpinBox *bulk_cap_ = nullptr;
    QSpinBox *udp_port_ = nullptr;
    QSpinBox *tcp_port_ = nullptr;
    QCheckBox *udp_on_ = nullptr;
    QCheckBox *tcp_on_ = nullptr;
    QCheckBox *tls_on_ = nullptr;
    QSpinBox *tls_port_ = nullptr;
    // RFC 3417 s5 gives the transport a UDP port number; both stacks
    // use the same one. Off by default: the rig's benches are IPv4.
    QCheckBox *v6_on_ = nullptr;
    QLineEdit *tls_cert_ = nullptr;
    QLineEdit *tls_key_ = nullptr;
    QLineEdit *tls_pass_ = nullptr;
    QLineEdit *tls_ca_ = nullptr;
    QCheckBox *tls_require_client_ = nullptr;
    QLineEdit *community_ = nullptr;
    QSpinBox *dropEvery_ = nullptr;
    QCheckBox *truncate_ = nullptr;
    QCheckBox *hook_get_ = nullptr;
    QCheckBox *hook_set_ = nullptr;
    // The three zones that answer "is it active" at a glance: a persistent
    // status row (green when listening, red when a bind failed), a counter
    // row, and a scrollable event log.
    QLabel *status_ = nullptr;
    QLabel *counters_ = nullptr;
    QPlainTextEdit *events_ = nullptr;

    // The sender section's widgets and wire state.
    Snmpb *s_ = nullptr;
    bool sender_only_ = false;
    QLineEdit *send_host_ = nullptr;
    QSpinBox *send_port_ = nullptr;
    QComboBox *send_version_ = nullptr;
    QLineEdit *send_community_ = nullptr;
    QComboBox *send_usm_ = nullptr;
    QComboBox *send_level_ = nullptr;
    QComboBox *send_preset_ = nullptr;
    QLineEdit *send_oid_ = nullptr;
    QSpinBox *send_specific_ = nullptr;
    QLineEdit *send_enterprise_ = nullptr;
    QCheckBox *send_inform_ = nullptr;
    QPlainTextEdit *send_payload_ = nullptr;
    QSpinBox *send_count_ = nullptr;
    QSpinBox *send_timeout_ = nullptr;
    QSpinBox *send_retries_ = nullptr;
    QComboBox *send_saved_ = nullptr;
    QVector<SenderPreset> saved_presets_;
    QSpinBox *send_delay_min_ = nullptr;
    QSpinBox *send_delay_max_ = nullptr;
    QSpinBox *send_drop_ = nullptr;
    QPushButton *send_button_ = nullptr;
    QTimer *send_pump_ = nullptr;
    struct snmp_session *send_session_ = nullptr;
    AgentSim::NotificationSpec send_spec_;   // the spec the session was opened for
    bool send_session_ok_ = false;
    bool sending_ = false;
    int send_seq_ = 0;
    int send_sent_ = 0;
    int send_dropped_ = 0;
    struct snmp_session *hook_session_ = nullptr;
    AgentSim::NotificationSpec hook_spec_;
    bool hook_session_ok_ = false;
    long requests_ = 0;
    long answers_ = 0;
};

#endif  // AGENTSIMULATOR_H
