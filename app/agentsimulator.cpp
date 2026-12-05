// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The Tools menu's agent simulator: sockets, knobs, counters. The responder
// lives in agentsimresponder.cpp (see agentsimulator.h for what the tool is
// for).

#include "agentsimulator.h"

#include <QCheckBox>
#include <QElapsedTimer>
#include <QFile>
#include <QHostAddress>
#include <QPointer>
#include <QLineEdit>
#include <QUdpSocket>
#include <QFileDialog>
#include <QFormLayout>
#include <QHBoxLayout>
#include <QLabel>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QSpinBox>
#include <QTcpServer>
#include <QTcpSocket>
#include <QRandomGenerator>
#include <QTimer>
#include <QVBoxLayout>

#include <QtNetwork/QSslCertificate>
#include <QtNetwork/QSslConfiguration>
#include <QtNetwork/QSslKey>
#include <QtNetwork/QSslSocket>

#include <snmp_pp/snmp_pp.h>
#include <snmp_pp/snmpmsg.h>

namespace
{
// The defaults behind the dialog's knobs. 10161 needs no privilege and
// does not collide with the rig's real agents on 161.
const char *kCommunity = "public";
const quint16 kPort = 10161;

// A TCP server that upgrades every accepted socket to TLS with the
// configured identity. QSslServer (Qt 6.4+) does the same, but it
// delivered the encrypted connection non-deterministically on the test
// rig (the handshake completed while newConnection() never fired), so
// the listener uses the explicit incomingConnection path instead.
class TlsListener : public QTcpServer
{
public:
    explicit TlsListener(QObject *parent = nullptr)
        : QTcpServer(parent) {}
    QSslConfiguration cfg;

protected:
    void incomingConnection(qintptr descriptor) override
    {
        auto *socket = new QSslSocket(this);
        if (!socket->setSocketDescriptor(descriptor))
        {
            delete socket;
            return;
        }
        socket->setSslConfiguration(cfg);
        addPendingConnection(socket);
        socket->startServerEncryption();
    }
};
}

// ---------------------------------------------------------------------------
// The dialog: sockets, knobs, counters.
// ---------------------------------------------------------------------------

AgentSimulatorDialog::AgentSimulatorDialog(QWidget *parent)
    : QDialog(parent)
{
    // Named for the F1 focus map and the manual screenshot hook; a
    // programmatic dialog has no .ui file to set it.
    setObjectName(QStringLiteral("AgentSimulatorDialog"));
    setWindowTitle(tr("SnmpB Agent Simulator"));
    setModal(false);

    auto *form = new QFormLayout;
    rows_ = new QSpinBox(this);
    rows_->setRange(1, 1000);
    rows_->setValue(50);
    form->addRow(tr("Table rows"), rows_);
    // A randomized range, not one fixed value (iReasoning's simulator
    // uses the same idea): a constant delay is a degenerate test.
    delay_min_ = new QSpinBox(this);
    delay_min_->setRange(0, 10000);
    delay_min_->setValue(0);
    delay_min_->setSuffix(tr(" ms"));
    form->addRow(tr("Minimum delay before each answer"), delay_min_);
    delay_max_ = new QSpinBox(this);
    delay_max_->setRange(0, 10000);
    delay_max_->setValue(0);
    delay_max_->setSuffix(tr(" ms"));
    form->addRow(tr("Maximum delay before each answer"), delay_max_);
    bulk_cap_ = new QSpinBox(this);
    bulk_cap_->setRange(1, 500);
    bulk_cap_->setValue(100);
    form->addRow(tr("GETBULK response cap (varbinds)"), bulk_cap_);
    // One port per listener: three independent knobs read better than
    // a shared field that silently moves two listeners, and the same
    // port number stays legal for UDP and TCP (different IP protocols).
    udp_port_ = new QSpinBox(this);
    udp_port_->setRange(1024, 65535);
    udp_port_->setValue(kPort);
    form->addRow(tr("UDP port"), udp_port_);
    tcp_port_ = new QSpinBox(this);
    tcp_port_->setRange(1024, 65535);
    tcp_port_->setValue(kPort);
    form->addRow(tr("TCP port"), tcp_port_);
    udp_on_ = new QCheckBox(tr("Listen on UDP"), this);
    udp_on_->setChecked(true);
    tcp_on_ = new QCheckBox(tr("Listen on TCP"), this);
    tcp_on_->setChecked(true);
    tls_on_ = new QCheckBox(tr("Listen on TLS (SNMP over TLS)"), this);
    form->addRow(tr("Transports"), udp_on_);
    form->addRow(QString(), tcp_on_);
    form->addRow(QString(), tls_on_);
    // 10162, not the RFC 6353 port 10161: the TCP listener defaults to
    // the same port number, and two TCP-based listeners cannot share it.
    // Move TLS to 10161 when TCP is off.
    tls_port_ = new QSpinBox(this);
    tls_port_->setRange(1024, 65535);
    tls_port_->setValue(10162);
    form->addRow(tr("TLS port"), tls_port_);
    // The server identity: clients validate this certificate against
    // their trust anchor (RFC 6353 s5.3.1 server identity).
    tls_cert_ = new QLineEdit(this);
    tls_key_ = new QLineEdit(this);
    tls_pass_ = new QLineEdit(this);
    tls_pass_->setEchoMode(QLineEdit::Password);
    tls_ca_ = new QLineEdit(this);
    auto *cert_pick = new QHBoxLayout;
    cert_pick->addWidget(tls_cert_);
    QPushButton *browse = new QPushButton(tr("..."), this);
    browse->setToolTip(tr("PEM certificate file"));
    cert_pick->addWidget(browse);
    connect(browse, &QPushButton::clicked, this, [this]
    {
        const QString f = QFileDialog::getOpenFileName(
            this, tr("Server certificate (PEM)"), tls_cert_->text());
        if (!f.isEmpty())
            tls_cert_->setText(f);
    });
    form->addRow(tr("Server certificate"), cert_pick);
    auto *key_pick = new QHBoxLayout;
    key_pick->addWidget(tls_key_);
    browse = new QPushButton(tr("..."), this);
    browse->setToolTip(tr("PEM private key file"));
    key_pick->addWidget(browse);
    connect(browse, &QPushButton::clicked, this, [this]
    {
        const QString f = QFileDialog::getOpenFileName(
            this, tr("Server private key (PEM)"), tls_key_->text());
        if (!f.isEmpty())
            tls_key_->setText(f);
    });
    form->addRow(tr("Server key"), key_pick);
    form->addRow(tr("Key passphrase"), tls_pass_);
    auto *ca_pick = new QHBoxLayout;
    ca_pick->addWidget(tls_ca_);
    browse = new QPushButton(tr("..."), this);
    browse->setToolTip(tr("PEM CA bundle used to verify client "
                          "certificates"));
    ca_pick->addWidget(browse);
    connect(browse, &QPushButton::clicked, this, [this]
    {
        const QString f = QFileDialog::getOpenFileName(
            this, tr("Client CA bundle (PEM)"), tls_ca_->text());
        if (!f.isEmpty())
            tls_ca_->setText(f);
    });
    form->addRow(tr("Client CA bundle"), ca_pick);
    tls_require_client_ = new QCheckBox(
        tr("Require a client certificate"), this);
    form->addRow(QString(), tls_require_client_);
    community_ = new QLineEdit(kCommunity, this);
    community_->setMaxLength(255);   // RFC 3584: snmpCommunityName 1..255
    form->addRow(tr("Community"), community_);
    connect(udp_port_, &QSpinBox::valueChanged, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tcp_port_, &QSpinBox::valueChanged, this,
            &AgentSimulatorDialog::RestartListener);
    // The community is re-read per request, but the LED and the RFC 3584
    // byte check live in RestartListener: re-evaluate on edits too.
    connect(community_, &QLineEdit::textChanged, this,
            &AgentSimulatorDialog::RestartListener);
    connect(udp_on_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tcp_on_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tls_on_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tls_port_, &QSpinBox::valueChanged, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tls_require_client_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    // Certificate material is reloaded on every restart, so edits to
    // the paths re-evaluate the TLS listener too.
    for (QLineEdit *field : {tls_cert_, tls_key_, tls_pass_, tls_ca_})
        connect(field, &QLineEdit::textChanged, this,
                &AgentSimulatorDialog::RestartListener);
    dropEvery_ = new QSpinBox(this);
    dropEvery_->setRange(0, 100);
    dropEvery_->setValue(0);
    dropEvery_->setSpecialValueText(tr("never"));
    form->addRow(tr("Drop every Nth request"), dropEvery_);
    truncate_ = new QCheckBox(tr("Send only half of each answer"), this);
    form->addRow(tr("Faults"), truncate_);

    status_ = new QLabel(this);
    // Per-transport colouring: a rich-text label lets the working
    // transports stay green while only the broken one is red.
    status_->setTextFormat(Qt::RichText);
    counters_ = new QLabel(this);
    events_ = new QPlainTextEdit(this);
    events_->setReadOnly(true);
    events_->setMaximumBlockCount(200);

    auto *close = new QPushButton(tr("Close"), this);
    // QDialog makes every child button autoDefault, so pressing Enter
    // anywhere in the dialog (finishing a community edit, committing a
    // spinbox value) would close the agent. The Close button must be an
    // explicit click, never an accidental Enter.
    close->setAutoDefault(false);
    close->setDefault(false);
    close->setToolTip(tr("Closing this window stops the agent and "
                         "releases the ports."));
    connect(close, &QPushButton::clicked, this, &QDialog::close);

    auto *layout = new QVBoxLayout(this);
    layout->addLayout(form);
    layout->addWidget(status_);
    layout->addWidget(counters_);
    layout->addWidget(events_);
    layout->addWidget(close, 0, Qt::AlignRight);

    // Changing the row count rebuilds the view; the knobs apply live.
    connect(rows_, &QSpinBox::valueChanged, this, [this](int v)
            { view_ = AgentSim::BuildView(v); });

    uptime_.start();
    view_ = AgentSim::BuildView(rows_->value());

    udp_ = new QUdpSocket(this);
    connect(udp_, &QUdpSocket::readyRead, this, &AgentSimulatorDialog::ReadUdp);
    tcp_ = new QTcpServer(this);
    connect(tcp_, &QTcpServer::newConnection, this,
            &AgentSimulatorDialog::AcceptTcp);
    tls_ = new TlsListener(this);
    connect(tls_, &QTcpServer::newConnection, this,
            &AgentSimulatorDialog::AcceptTls);
    RestartListener();
}

void AgentSimulatorDialog::SetTlsFixture(bool on, const QString &cert,
                                    const QString &key)
{
    tls_on_->setChecked(on);
    tls_cert_->setText(cert);
    tls_key_->setText(key);
}

void AgentSimulatorDialog::SetFixturePorts(int udp, int tcp, int tls)
{
    if (udp > 0)
        udp_port_->setValue(udp);
    if (tcp > 0)
        tcp_port_->setValue(tcp);
    if (tls > 0)
        tls_port_->setValue(tls);
}

void AgentSimulatorDialog::RestartListener()
{
    udp_->close();
    tcp_->close();
    tls_->close();
    // The maxLength above counts QChars, but the wire (and AgentProfile's
    // SetComm) count UTF-8 octets: a 255-character non-ASCII community
    // would exceed RFC 3584's bound. The red LED names the real limit.
    const QString community = community_->text();
    if (community.isEmpty())
    {
        status_->setStyleSheet("color: #b71c1c; font-weight: bold;");
        status_->setText(tr("Not listening: the community must not be "
                            "empty (RFC 3584 bounds it at 1..255)."));
        return;
    }
    if (community.toUtf8().size() > 255)
    {
        status_->setStyleSheet("color: #b71c1c; font-weight: bold;");
        status_->setText(tr("Not listening: the community is %1 bytes on"
                            " the wire, over RFC 3584's 255 (non-ASCII"
                            " characters count more than one byte"
                            " each).").arg(community.toUtf8().size()));
        return;
    }
    const quint16 udp = static_cast<quint16>(udp_port_->value());
    const quint16 tcp = static_cast<quint16>(tcp_port_->value());
    const quint16 tls = static_cast<quint16>(tls_port_->value());

    // TLS runs over TCP, so the two TCP-based listeners cannot share a
    // port number. The OS would reject the second bind anyway; naming
    // the conflict beats a generic "bind failed". UDP may legally share
    // its port number with both: different IP protocol.
    QString tls_state;
    const bool tls_port_conflict = tls_on_->isChecked() &&
        tcp_on_->isChecked() && tcp == tls;
    if (tls_on_->isChecked() && !tls_port_conflict)
        tls_state = TlsBind();

    const bool udp_ok = udp_on_->isChecked() &&
                        udp_->bind(QHostAddress::AnyIPv4, udp);
    const bool tcp_ok = tcp_on_->isChecked() &&
                        tcp_->listen(QHostAddress::AnyIPv4, tcp);
    const bool tls_ok = tls_on_->isChecked() && !tls_port_conflict &&
                        tls_state.isEmpty();

    // The status row is the agent's LED: every enabled transport is
    // listed with its port, green when bound, red with the reason when
    // not -- so a conflict never hides the transports that do work.
    const auto span = [](bool ok, const QString &text)
    {
        return QStringLiteral("<span style=\"color:%1;\">%2</span>")
            .arg(ok ? "#2e7d32" : "#b71c1c", text.toHtmlEscaped());
    };
    QStringList parts;
    if (udp_on_->isChecked())
        parts << (udp_ok
            ? span(true, tr("udp port %1").arg(udp))
            : span(false, tr("udp port %1: %2")
                             .arg(udp).arg(udp_->errorString())));
    if (tcp_on_->isChecked())
        parts << (tcp_ok
            ? span(true, tr("tcp port %1").arg(tcp))
            : span(false, tr("tcp port %1: %2")
                             .arg(tcp).arg(tcp_->errorString())));
    if (tls_on_->isChecked())
    {
        if (tls_port_conflict)
            parts << span(false, tr("tls port %1: TCP and TLS are both "
                "TCP-based and cannot share this port; give one of them "
                "another port").arg(tls));
        else
            parts << (tls_ok
                ? span(true, tr("tls port %1").arg(tls))
                : span(false, tr("tls port %1: %2")
                                 .arg(tls).arg(tls_state)));
    }
    if (parts.isEmpty())
    {
        // Every transport checkbox is off: nothing is listening, and the
        // all-ok computation below would call that success.
        status_->setStyleSheet("color: #b71c1c; font-weight: bold;");
        status_->setText(tr("Not listening: no transport is enabled."));
        MirrorToFixtureLog(status_->text());
        return;
    }
    const bool all_ok = (!udp_on_->isChecked() || udp_ok) &&
                        (!tcp_on_->isChecked() || tcp_ok) &&
                        (!tls_on_->isChecked() || tls_ok);
    status_->setStyleSheet(all_ok
        ? "color: #2e7d32; font-weight: bold;"
        : "font-weight: bold;");
    status_->setText(tr("Listening on %1, community \"%2\"")
                         .arg(parts.join(", "))
                         .arg(community_->text().toHtmlEscaped()));
    // The mirrored fixture log must not carry the community: the file is
    // world-readable by default. The GUI LED keeps showing it.
    MirrorToFixtureLog(tr("Listening on %1").arg(parts.join(", ")));
    if (!udp_ok && udp_on_->isChecked())
        Count(tr("Cannot listen on udp:%1: %2")
                  .arg(udp).arg(udp_->errorString()));
    if (!tcp_ok && tcp_on_->isChecked())
        Count(tr("Cannot listen on tcp:%1: %2")
                  .arg(tcp).arg(tcp_->errorString()));
    if (tls_port_conflict)
        Count(tr("Cannot listen on tls:%1: the port is in use by the "
                 "TCP listener").arg(tls));
}

// The Close button's tooltip promises "closing this window stops the
// agent and releases the ports", and macOS honoured that promise
// because its audit never left the dialog open -- but nothing in the
// code did: QDialog::close() only hides, the dialog object stays
// alive as a member of Snmpb, and the sockets kept UDP+TCP bound and
// answering with the dialog invisible (Linux audit bug B3). Hiding
// covers every close path (the button, the window manager, Alt+F4);
// re-showing rebinds through RestartListener below.
void AgentSimulatorDialog::hideEvent(QHideEvent *)
{
    udp_->close();
    tcp_->close();
    tls_->close();
    // QTcpServer::close() releases the listening socket but leaves
    // already-accepted connections alive; close those too (their
    // disconnected -> deleteLater wiring cleans them up), and drop the
    // per-peer buffers the reads keyed by socket.
    const auto sockets = findChildren<QTcpSocket *>();
    for (QTcpSocket *socket : sockets)
        socket->close();
    tcp_buf_.clear();
    status_->setStyleSheet("color: #b71c1c; font-weight: bold;");
    status_->setText(tr("Not listening: the dialog is closed; the "
                        "ports are released."));
}

// A hidden dialog stopped its listeners (above); re-showing restarts
// them with the knobs as they now stand. The constructor's initial
// RestartListener already bound once -- this second pass just closes
// and rebinds, which is cheap and keeps one code path.
void AgentSimulatorDialog::showEvent(QShowEvent *)
{
    RestartListener();
}

// Loads the certificate material and binds the TLS listener. Returns an
// empty string on success, otherwise the reason (shown in the LED).
QString AgentSimulatorDialog::TlsBind()
{
    QFile cert_file(tls_cert_->text());
    if (tls_cert_->text().isEmpty() || !cert_file.open(QIODevice::ReadOnly))
        return tr("certificate file not readable");
    const QSslCertificate cert(&cert_file, QSsl::Pem);
    if (cert.isNull())
        return tr("certificate is not a valid PEM certificate");

    QFile key_file(tls_key_->text());
    if (tls_key_->text().isEmpty() || !key_file.open(QIODevice::ReadOnly))
        return tr("key file not readable");
    const QSslKey key(&key_file, QSsl::Rsa, QSsl::Pem,
                      QSsl::PrivateKey, tls_pass_->text().toUtf8());
    QSslKey any_key;
    if (key.isNull())
    {
        // The first parse assumed RSA; EC keys are the common modern
        // alternative. One retry, not a format matrix.
        key_file.seek(0);
        any_key = QSslKey(&key_file, QSsl::Ec, QSsl::Pem,
                          QSsl::PrivateKey, tls_pass_->text().toUtf8());
        if (any_key.isNull())
            return tr("key is not a readable PEM key (wrong passphrase?)");
    }

    QSslConfiguration cfg = QSslConfiguration::defaultConfiguration();
    cfg.setLocalCertificateChain({cert});
    cfg.setPrivateKey(key.isNull() ? any_key : key);
    if (!tls_ca_->text().isEmpty())
    {
        QFile ca_file(tls_ca_->text());
        if (!ca_file.open(QIODevice::ReadOnly))
            return tr("client CA file not readable");
        const auto cas = QSslCertificate::fromDevice(&ca_file, QSsl::Pem);
        if (cas.isEmpty())
            return tr("client CA file holds no PEM certificates");
        cfg.setCaCertificates(cas);
        // QueryPeer asks for a client certificate but accepts its
        // absence; only the explicit checkbox turns absence into a
        // handshake failure.
        cfg.setPeerVerifyMode(tls_require_client_->isChecked()
                                  ? QSslSocket::VerifyPeer
                                  : QSslSocket::QueryPeer);
    }
    else if (tls_require_client_->isChecked())
        return tr("a client CA bundle is needed to verify client "
                  "certificates");
    cfg.setPeerVerifyDepth(4);
    static_cast<TlsListener *>(tls_)->cfg = cfg;

    if (!tls_->listen(QHostAddress::AnyIPv4,
                      static_cast<quint16>(tls_port_->value())))
        return tls_->errorString();
    Count(tr("TLS listening on port %1").arg(tls_port_->value()));
    return {};
}

void AgentSimulatorDialog::AcceptTls()
{
    // Sockets are queued at TCP accept; the handshake then runs
    // asynchronously and the encrypted() signal opens the data path.
    while (tls_->hasPendingConnections())
    {
        QSslSocket *socket =
            qobject_cast<QSslSocket *>(tls_->nextPendingConnection());
        if (!socket)
            continue;
        connect(socket, &QSslSocket::encrypted, this, [this, socket]
        {
            Count(tr("TLS connection from %1:%2")
                      .arg(socket->peerAddress().toString())
                      .arg(socket->peerPort()));
        });
        // Verification failures are fatal by default; log them so a
        // refused client has a visible reason.
        connect(socket, &QSslSocket::sslErrors, this,
                [this, socket](const QList<QSslError> &errors)
        {
            for (const QSslError &e : errors)
                Count(tr("TLS %1:%2: %3")
                          .arg(socket->peerAddress().toString())
                          .arg(socket->peerPort()).arg(e.errorString()));
        });
        connect(socket, &QObject::destroyed, this, &AgentSimulatorDialog::TcpGone);
        connect(socket, &QTcpSocket::disconnected, socket,
                &QObject::deleteLater);
        connect(socket, &QTcpSocket::readyRead, this,
                &AgentSimulatorDialog::ReadTcp);
    }
}

void AgentSimulatorDialog::MirrorToFixtureLog(const QString &line)
{
    // Automated-verification hook (SNMPB_TEST_AGENT family): mirror log
    // and status lines to a file so a harness reads results without
    // screen scraping.
    const QByteArray log_path = qgetenv("SNMPB_TEST_AGENT_LOG");
    if (log_path.isEmpty())
        return;
    QFile log(QString::fromLocal8Bit(log_path));
    if (log.open(QIODevice::WriteOnly | QIODevice::Append
                 | QIODevice::Text))
    {
        log.write(line.toUtf8());
        log.write("\n");
    }
}

void AgentSimulatorDialog::Count(const QString &line)
{
    events_->appendPlainText(line);
    MirrorToFixtureLog(line);
    counters_->setText(tr("Requests: %1, answered: %2, dropped: %3")
                           .arg(requests_)
                           .arg(answers_)
                           .arg(requests_ - answers_));
}

void AgentSimulatorDialog::ReadUdp()
{
    while (udp_->hasPendingDatagrams())
    {
        QByteArray datagram;
        datagram.resize(int(udp_->pendingDatagramSize()));
        QHostAddress from;
        quint16 port = 0;
        udp_->readDatagram(datagram.data(), datagram.size(), &from, &port);
        Handle(datagram, [this, from, port](const QByteArray &answer)
               { udp_->writeDatagram(answer, from, port); });
    }
}

void AgentSimulatorDialog::AcceptTcp()
{
    while (tcp_->hasPendingConnections())
    {
        QTcpSocket *socket = tcp_->nextPendingConnection();
        connect(socket, &QObject::destroyed, this, &AgentSimulatorDialog::TcpGone);
        connect(socket, &QTcpSocket::disconnected, socket,
                &QObject::deleteLater);
        connect(socket, &QTcpSocket::readyRead, this,
                &AgentSimulatorDialog::ReadTcp);
    }
}

void AgentSimulatorDialog::ReadTcp()
{
    auto *socket = qobject_cast<QTcpSocket *>(sender());
    if (!socket)
        return;
    tcp_buf_[socket] += socket->readAll();

    // SNMP over TCP is one BER message per segment with no framing bytes
    // (RFC 3417 s3): peel complete messages off the buffer. The framing
    // rules live in AgentSim::NextTcpMessage (unit-tested without
    // sockets); this half only owns the socket reactions.
    QByteArray &buf = tcp_buf_[socket];
    for (;;)
    {
        QByteArray message;
        AgentSim::FrameError error;
        int bad_tag = 0;
        quint64 bad_length = 0;
        const AgentSim::Frame verdict =
            AgentSim::NextTcpMessage(buf, &message, &error,
                                           &bad_tag, &bad_length);
        if (verdict == AgentSim::Frame::NeedMore)
            break;
        if (verdict == AgentSim::Frame::Fatal)
        {
            if (error == AgentSim::FrameError::BadHeader)
                Count(tr("tcp: malformed BER header, connection closed"));
            else
                Count(tr("tcp: not an SNMP message (tag %1, length %2), "
                         "connection closed").arg(bad_tag).arg(bad_length));
            buf.clear();
            socket->close();
            return;
        }
        // QPointer: the delayed-answer path below may outlive the socket
        // (the peer can disconnect while the fault delay runs); a raw
        // capture wrote into freed memory.
        QPointer<QTcpSocket> peer(socket);
        Handle(message, [peer](const QByteArray &answer)
               { if (peer) peer->write(answer); });
    }
}

void AgentSimulatorDialog::TcpGone(QObject *socket)
{
    tcp_buf_.remove(static_cast<QIODevice *>(socket));
}

void AgentSimulatorDialog::Handle(const QByteArray &datagram,
                             const std::function<void(const QByteArray &)>
                                 &send)
{
    requests_++;

    SnmpMessage message;
    // SnmpMessage::load only reads the buffer but takes a non-const
    // pointer; the cast is safe.
    if (message.load(reinterpret_cast<unsigned char *>(
                         const_cast<char *>(datagram.data())),
                     datagram.size()) != SNMP_CLASS_SUCCESS)
    {
        Count(tr("Request %1: undecodable datagram, dropped")
                  .arg(requests_));
        return;
    }

    Pdu request;
    OctetStr community;
    snmp_version version = version1;
    if (message.unload(request, community, version) != SNMP_CLASS_SUCCESS)
    {
        Count(tr("Request %1: undecodable PDU, dropped").arg(requests_));
        return;
    }

    // A v2c agent drops a wrong community silently (RFC 3411 s4.2.2):
    // the protocol cannot distinguish it from a dead agent, which is the
    // client behaviour the error catalogue already documents.
    // Both v1 and v2c are served (a real agent answers several
    // versions); version3 is not (see agentsimulator.h). A wrong community is
    // dropped silently -- RFC 1157 4.1 / RFC 3584 5.2.1: no response PDU,
    // the client times out.
    // Same UTF-8 convention the client uses (see Agent::SetupForProfile).
    const OctetStr wanted(community_->text().toUtf8().constData());
    if (version == version3 || community != wanted)
    {
        Count(tr("Request %1: refused (%2), dropped")
                  .arg(requests_)
                  .arg(version == version3 ? tr("v3 is not served")
                       : tr("wrong community")));
        return;
    }

    Pdu response = AgentSim::Respond(
        request, view_, long(uptime_.elapsed() / 10),
        bulk_cap_->value(), version);
    if (response.get_vb_count() == 0 && response.get_type() == 0)
    {
        Count(tr("Request %1: unsupported PDU type %2, dropped")
                  .arg(requests_).arg(request.get_type()));
        return;
    }

    SnmpMessage answer;
    if (answer.load(response, wanted, version) != SNMP_CLASS_SUCCESS)
    {
        Count(tr("Request %1: could not encode the answer").arg(requests_));
        return;
    }

    // The fault knobs. Drop uses the request counter: a dropped request
    // is not answered, so answers_ must not tick for it (the counter row
    // reads dropped = requests - answered). Delay reschedules the send;
    // drop skips it; a truncated answer is exactly what the client's TCP
    // partial-read path should survive.
    if (dropEvery_->value() > 0 &&
        (requests_ % dropEvery_->value()) == 0)
    {
        Count(tr("Request %1: dropped on purpose").arg(requests_));
        return;
    }

    answers_++;
    // The response's varbind count, not the request's: for a GETBULK the
    // interesting number is how many the agent actually returned.
    Count(tr("Request %1: %2 answered (%3 varbinds), %4 answer(s) so far")
              .arg(requests_)
              .arg(request.get_type() == sNMP_PDU_GET ? "GET" :
                   request.get_type() == sNMP_PDU_GETNEXT ? "GETNEXT" :
                   request.get_type() == sNMP_PDU_SET ? "SET" : "GETBULK")
              .arg(response.get_vb_count())
              .arg(answers_));


    QByteArray wire(reinterpret_cast<const char *>(answer.data()),
                    static_cast<int>(answer.len()));
    if (truncate_->isChecked() && wire.size() > 2)
        wire.truncate(wire.size() / 2);

    int ms = delay_min_->value();
    if (delay_max_->value() > ms)
        ms = QRandomGenerator::global()->bounded(ms, delay_max_->value() + 1);
    if (ms > 0)
    {
        QTimer::singleShot(ms, this, [send, wire]() { send(wire); });
        return;
    }
    send(wire);
}
