// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The Tools menu's test agent: sockets, knobs, counters. The responder
// lives in testagentresponder.cpp (see testagent.h for what the tool is
// for).

#include "testagent.h"

#include <QCheckBox>
#include <QElapsedTimer>
#include <QHostAddress>
#include <QUdpSocket>
#include <QFormLayout>
#include <QHBoxLayout>
#include <QLabel>
#include <QPushButton>
#include <QSpinBox>
#include <QTcpServer>
#include <QTcpSocket>
#include <QRandomGenerator>
#include <QTimer>
#include <QVBoxLayout>

#include <snmp_pp/snmp_pp.h>
#include <snmp_pp/snmpmsg.h>

namespace
{
// The community the test agent serves and the port it listens on. A test
// tool with one knob fewer than a real agent; 10161 needs no privilege
// and does not collide with the rig's real agents on 161.
const char *kCommunity = "public";
const quint16 kPort = 10161;
}

// ---------------------------------------------------------------------------
// The dialog: sockets, knobs, counters.
// ---------------------------------------------------------------------------

TestAgentDialog::TestAgentDialog(QWidget *parent)
    : QDialog(parent)
{
    setWindowTitle(tr("SnmpB Test Agent"));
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
    dropEvery_ = new QSpinBox(this);
    dropEvery_->setRange(0, 100);
    dropEvery_->setValue(0);
    dropEvery_->setSpecialValueText(tr("never"));
    form->addRow(tr("Drop every Nth request"), dropEvery_);
    truncate_ = new QCheckBox(tr("Send only half of each answer"), this);
    form->addRow(tr("Faults"), truncate_);

    log_ = new QLabel(this);
    log_->setTextInteractionFlags(Qt::TextSelectableByMouse);

    auto *close = new QPushButton(tr("Close"), this);
    connect(close, &QPushButton::clicked, this, &QDialog::close);

    auto *layout = new QVBoxLayout(this);
    layout->addLayout(form);
    layout->addWidget(log_);
    layout->addWidget(close, 0, Qt::AlignRight);

    // Changing the row count rebuilds the view; the knobs apply live.
    connect(rows_, &QSpinBox::valueChanged, this, [this](int v)
            { view_ = SnmpBTestAgent::BuildView(v); });

    uptime_.start();
    view_ = SnmpBTestAgent::BuildView(rows_->value());

    udp_ = new QUdpSocket(this);
    if (!udp_->bind(QHostAddress::AnyIPv4, kPort))
    {
        Count(tr("Cannot listen on udp:%1: %2")
                  .arg(kPort).arg(udp_->errorString()));
    }
    else
    {
        connect(udp_, &QUdpSocket::readyRead, this, &TestAgentDialog::ReadUdp);
    }

    tcp_ = new QTcpServer(this);
    if (!tcp_->listen(QHostAddress::AnyIPv4, kPort))
    {
        Count(tr("Cannot listen on tcp:%1: %2")
                  .arg(kPort).arg(tcp_->errorString()));
    }
    else
    {
        connect(tcp_, &QTcpServer::newConnection, this,
                &TestAgentDialog::AcceptTcp);
    }

    Count(tr("Test agent listening on udp:%1 and tcp:%1, community \"%2\"")
              .arg(kPort).arg(kCommunity));
}

void TestAgentDialog::Count(const QString &line)
{
    log_->setText(line);
}

void TestAgentDialog::ReadUdp()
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

void TestAgentDialog::AcceptTcp()
{
    while (tcp_->hasPendingConnections())
    {
        QTcpSocket *socket = tcp_->nextPendingConnection();
        connect(socket, &QObject::destroyed, this, &TestAgentDialog::TcpGone);
        connect(socket, &QTcpSocket::disconnected, socket,
                &QObject::deleteLater);
        connect(socket, &QTcpSocket::readyRead, this,
                &TestAgentDialog::ReadTcp);
    }
}

void TestAgentDialog::ReadTcp()
{
    auto *socket = qobject_cast<QTcpSocket *>(sender());
    if (!socket)
        return;
    tcp_buf_[socket] += socket->readAll();

    // SNMP over TCP is one BER message per segment with no framing bytes
    // (RFC 3417 s3); peel complete messages off the buffer. BER length:
    // short form (one byte, high bit clear) or long form (first byte's
    // low 7 bits count the length octets that follow).
    QByteArray &buf = tcp_buf_[socket];
    while (buf.size() >= 2)
    {
        quint64 length = 0;
        const unsigned char first = static_cast<unsigned char>(buf[1]);
        int header = 2;
        if (first & 0x80)
        {
            const int count = first & 0x7f;
            if (count == 0 || count > 4 || buf.size() < 2 + count)
                break;      // indefinite or not yet complete
            for (int i = 0; i < count; i++)
                length = (length << 8) +
                         static_cast<unsigned char>(buf[2 + i]);
            header = 2 + count;
        }
        else
        {
            length = first;
        }
        if (buf.size() < header + int(length))
            break;          // the rest of the message has not arrived

        const QByteArray message = buf.left(header + int(length));
        buf.remove(0, header + int(length));
        Handle(message, [this, socket](const QByteArray &answer)
               { socket->write(answer); });
    }
}

void TestAgentDialog::TcpGone(QObject *socket)
{
    tcp_buf_.remove(static_cast<QTcpSocket *>(socket));
}

void TestAgentDialog::Handle(const QByteArray &datagram,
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
    if (version != version2c || community != OctetStr(kCommunity))
    {
        Count(tr("Request %1: refused (%2, community differs), dropped")
                  .arg(requests_)
                  .arg(version == version2c ? "v2c" : "v1/v3"));
        return;
    }

    Pdu response = SnmpBTestAgent::Respond(
        request, view_, long(uptime_.elapsed() / 10));
    if (response.get_vb_count() == 0 && response.get_type() == 0)
    {
        Count(tr("Request %1: unsupported PDU type %2, dropped")
                  .arg(requests_).arg(request.get_type()));
        return;
    }

    SnmpMessage answer;
    if (answer.load(response, OctetStr(kCommunity), version2c) !=
        SNMP_CLASS_SUCCESS)
    {
        Count(tr("Request %1: could not encode the answer").arg(requests_));
        return;
    }

    answers_++;
    Count(tr("Request %1: %2 answered (%3 varbinds), %4 answer(s) so far")
              .arg(requests_)
              .arg(request.get_type() == sNMP_PDU_GET ? "GET" :
                   request.get_type() == sNMP_PDU_GETNEXT ? "GETNEXT" :
                   "GETBULK")
              .arg(request.get_vb_count())
              .arg(answers_));

    // The fault knobs. Delay reschedules the send; drop skips it; a
    // truncated answer is exactly what the client's TCP partial-read
    // path should survive.
    if (dropEvery_->value() > 0 &&
        (answers_ % dropEvery_->value()) == 0)
    {
        Count(tr("Request %1: dropped on purpose").arg(requests_));
        return;
    }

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
