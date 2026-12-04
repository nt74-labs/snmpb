// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The Tools menu's test agent (roadmap 12.4 follow-up): a small read-only
// SNMPv1/v2c agent the application can be pointed at. It exists because a
// this one answers slowly, drops every Nth request or truncates a
// response when told to, which is exactly what the client's timeout,
// retry and TCP partial-read paths need as a counterpart.
//
// The responder is a pure function of the request PDU and the view, so
// its semantics (GET exact match, GETNEXT successor, GETBULK repetition)
// are unit-tested without sockets; the dialog adds the transport.

#ifndef TESTAGENT_H
#define TESTAGENT_H

#include <QDialog>
#include <QElapsedTimer>
#include <QHash>

#include <functional>

class QCheckBox;
class QIODevice;
class QHideEvent;
class QLabel;
class QLineEdit;
class QPlainTextEdit;
class QShowEvent;
class QSpinBox;
class QUdpSocket;
class QTcpServer;
class QTcpSocket;

// The responder lives in testagentresponder.h: widget-free, linked
// into the unit test without this dialog.
#include "testagentresponder.h"

class TestAgentDialog : public QDialog
{
    Q_OBJECT

public:
    explicit TestAgentDialog(QWidget *parent = nullptr);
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
    QString TlsBind();

    QUdpSocket *udp_ = nullptr;
    QTcpServer *tcp_ = nullptr;
    // A TlsListener (defined in testagent.cpp); held as the base
    // because the header must stay free of the TLS includes.
    QTcpServer *tls_ = nullptr;
    // SNMP over TCP has no framing (RFC 3417 s3): one message per
    // segment, but a sender may split it. Per-peer partial-message
    // buffers; TLS sockets (QSslSocket is a QTcpSocket) share the same
    // framing code.
    QHash<QIODevice *, QByteArray> tcp_buf_;

    QVector<SnmpBTestAgent::ViewEntry> view_;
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
    QLineEdit *tls_cert_ = nullptr;
    QLineEdit *tls_key_ = nullptr;
    QLineEdit *tls_pass_ = nullptr;
    QLineEdit *tls_ca_ = nullptr;
    QCheckBox *tls_require_client_ = nullptr;
    QLineEdit *community_ = nullptr;
    QSpinBox *dropEvery_ = nullptr;
    QCheckBox *truncate_ = nullptr;
    // The three zones that answer "is it active" at a glance: a persistent
    // status row (green when listening, red when a bind failed), a counter
    // row, and a scrollable event log.
    QLabel *status_ = nullptr;
    QLabel *counters_ = nullptr;
    QPlainTextEdit *events_ = nullptr;
    long requests_ = 0;
    long answers_ = 0;
};

#endif  // TESTAGENT_H
