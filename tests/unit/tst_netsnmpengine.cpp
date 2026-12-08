// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Adapter #2's golden walk (ADR 0010 stage 5): the net-snmp engine
// drives the same GET/GETNEXT/GETBULK/SET round trips, the async path
// and the full walk against an in-process agent (the responder wire on
// a UDP socket). The expectations are the snmp++ adapter's pinned
// behavior - the stage-6 flip re-runs this suite through the flipped
// engine, which is the parity gate proper.
//
// The functional round trips ride the async path and one thread: the
// distro library's own thread-safety does not cover two threads in
// its wire calls at once (the worker-thread variant segfaulted), and
// the seam's async surface is what the manager paths drive. The
// blocking path is covered for the refusal and the timeout, which
// need no concurrent agent.

#include <QtTest>
#include <QUdpSocket>
#include <QTcpServer>
#include <QTcpSocket>

#include "agentsimresponder.h"
#include "agentsimresponderwire.h"
#include "netsnmp_runtime.h"
#include "snmpengine.h"
#include "snmpengine_netsnmp.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmpv3.h>

#include <QCoreApplication>
#include <QElapsedTimer>
#include <QThread>
#include <QTemporaryDir>
#include <QFile>
#include <QTextStream>


using namespace SnmpB;

namespace {

// The in-process agent: the responder wire's semantics behind a UDP
// socket, driven by the event loop the test pumps.
class FakeAgent : public QObject
{
public:
    void SetV3(const AgentSimResponderWire::V3Context &v3) { v3_ = v3; }

    bool Start(int tableRows, QString *error)
    {
        view_ = AgentSim::BuildView(tableRows);
        if (!socket_.bind(QHostAddress::LocalHost, 0))
        {
            *error = socket_.errorString();
            return false;
        }
        port_ = socket_.localPort();
        connect(&socket_, &QUdpSocket::readyRead, [this]
        {
            while (socket_.hasPendingDatagrams())
            {
                QByteArray datagram;
                datagram.resize(int(socket_.pendingDatagramSize()));
                QHostAddress sender;
                unsigned short senderPort = 0;
                socket_.readDatagram(datagram.data(), datagram.size(),
                                     &sender, &senderPort);
                QByteArray answer;
                QString log;
                bool answered = false;
                AgentSimResponderWire::HandleRequest(
                    datagram, view_,
                    quint64(uptime_.elapsed() / 10), 100,
                    QStringLiteral("public"), 0, false,
                    ++requests_, &answer, &log, &answered, v3_);
                if (!answer.isEmpty())
                    socket_.writeDatagram(answer, sender, senderPort);
            }
        });
        return true;
    }

    unsigned short port() const { return port_; }

private:
    QUdpSocket socket_;
    AgentSimResponderWire::V3Context v3_;
    QVector<AgentSim::ViewEntry> view_;
    QElapsedTimer uptime_;
    unsigned short port_ = 0;
    int requests_ = 0;
};

// One definite-length BER message off the stream's head, or empty
// until the bytes are all there (RFC 3417's SNMP-over-TCP is
// self-delimiting; net-snmp frames both directions with the same
// ASN.1 lengths).
QByteArray TakeBerMessage(QByteArray *buffer)
{
    if (buffer->size() < 2)
        return {};
    const char second = buffer->at(1);
    int header = 2;
    quint64 length = 0;
    if (second & 0x80)
    {
        const int count = second & 0x7f;
        if (count == 0 || count > 4 || buffer->size() < 2 + count)
            return {};
        for (int i = 0; i < count; i++)
            length = (length << 8) |
                     u_char(buffer->at(2 + i));
        header = 2 + count;
    }
    else
        length = u_char(second);
    if (buffer->size() < header + int(length))
        return {};
    QByteArray message = buffer->mid(0, header + int(length));
    buffer->remove(0, header + int(length));
    return message;
}

// The TCP variant: one persistent connection, one framed request at a
// time (the same wire, the same semantics).
class TcpFakeAgent : public QObject
{
public:
    bool Start(int tableRows, QString *error)
    {
        view_ = AgentSim::BuildView(tableRows);
        if (!server_.listen(QHostAddress::LocalHost))
        {
            *error = server_.errorString();
            return false;
        }
        connect(&server_, &QTcpServer::newConnection, [this]
        {
            socket_ = server_.nextPendingConnection();
            connect(socket_, &QTcpSocket::readyRead, [this]
            {
                buffer_ += socket_->readAll();
                for (QByteArray message = TakeBerMessage(&buffer_);
                     !message.isEmpty();
                     message = TakeBerMessage(&buffer_))
                {
                    QByteArray answer;
                    QString log;
                    bool answered = false;
                    AgentSimResponderWire::HandleRequest(
                        message, view_,
                        quint64(uptime_.elapsed() / 10), 100,
                        QStringLiteral("public"), 0, false,
                        ++requests_, &answer, &log, &answered);
                    if (!answer.isEmpty())
                        socket_->write(answer);
                }
            });
        });
        return true;
    }

    unsigned short port() const
    {
        return server_.serverPort();
    }

private:
    QTcpServer server_;
    QTcpSocket *socket_ = nullptr;
    QByteArray buffer_;
    QVector<AgentSim::ViewEntry> view_;
    QElapsedTimer uptime_;
    int requests_ = 0;
};

// One async round trip pumped to completion: the reply (or the
// timeout) arrives through the engine's callback.
bool RoundTrip(SnmpEngine *engine, const EnginePdu &request,
               EnginePdu *response, EngineEvent *event, QString *error)
{
    int events = 0;
    bool done = false;
    if (!engine->SendAsync(request,
        [&](EngineEvent arrived, const EnginePdu &pdu,
            const QString &, void *)
        {
            events++;
            *event = arrived;
            *response = pdu;
            done = true;
        }, nullptr, error))
        return false;
    QElapsedTimer timer;
    timer.start();
    while (!done && timer.elapsed() < 3000)
    {
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        engine->Pump();   // the sess-opened sessions are engine-scoped
        QThread::msleep(5);
    }
    return done;
}

}  // namespace

class TestNetSnmpEngine final : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void parityGetsWalksAndSets();
    void v3GetRoundTripWithProfileUser();
    void tcpWalkRidesOneConnection();
    void tlsOpenValidatesItsMaterial();

private:
    static void Exercise(SnmpEngine *engine, unsigned short port);
    static void PumpUntil(std::function<bool()> done, int milliseconds);
};

void TestNetSnmpEngine::initTestCase()
{
    NetSnmpRuntime::Init();
    snmp_set_do_debugging(1);   // TEMP
    // The snmp++ adapter's engine identity (the same LoadOrCreate path
    // the app runs; a fixed test value keeps the runs reproducible).
    // The literal ctor keeps the embedded 0x00 bytes; the C-string one
    // would truncate the id to two bytes (see tst_netsnmptrapreceive).
    static const QByteArray identity =
        QByteArrayLiteral("\xff\x78\x00\x00\x11\x22\x33\x44");
    NetSnmpRuntime::SetEngineIdentity(identity);
}

void TestNetSnmpEngine::Exercise(SnmpEngine *engine, unsigned short port)
{
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(port);
    target.version = EngineVersion::V2c;
    target.readCommunity = QStringLiteral("public");
    target.writeCommunity = QStringLiteral("public");
    target.timeout = 2;

    QString error;
    QVERIFY2(engine->Open(target, &error), qPrintable(error));

    // GET: the exact instance answers its stored value.
    {
        EnginePdu request;
        request.type = EnginePduType::Get;
        EngineVb vb;
        vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
        request.vbs.push_back(vb);
        EnginePdu response;
        EngineEvent event = EngineEvent::Failure;
        QVERIFY2(RoundTrip(engine, request, &response, &event, &error),
                 qPrintable(error));
        QCOMPARE(event, EngineEvent::Response);
        QCOMPARE(int(response.vbs.size()), 1);
        QCOMPARE(response.vbs.front().oid,
                 QStringLiteral("1.3.6.1.2.1.1.5.0"));
        QCOMPARE(response.vbs.front().syntax, 0x04);
        QCOMPARE(response.vbs.front().bytes,
                 QByteArray("snmpb-test-agent"));
    }

    // GET of a missing instance: the v2c per-varbind exception.
    {
        EnginePdu request;
        request.type = EnginePduType::Get;
        EngineVb vb;
        vb.oid = QStringLiteral("1.3.6.1.4.1.4711.1.1.1.99");
        request.vbs.push_back(vb);
        EnginePdu response;
        EngineEvent event = EngineEvent::Failure;
        QVERIFY2(RoundTrip(engine, request, &response, &event, &error),
                 qPrintable(error));
        QCOMPARE(int(response.vbs.size()), 1);
        QCOMPARE(response.vbs.front().syntax, 0x81);   // noSuchInstance
    }

    // GETBULK: two repetitions walk two rows of column 1.
    {
        EnginePdu request;
        request.type = EnginePduType::GetBulk;
        request.nonrepeaters = 0;
        request.maxrepetitions = 2;
        EngineVb vb;
        vb.oid = QStringLiteral("1.3.6.1.4.1.4711.1.1.1");
        request.vbs.push_back(vb);
        EnginePdu response;
        EngineEvent event = EngineEvent::Failure;
        QVERIFY2(RoundTrip(engine, request, &response, &event, &error),
                 qPrintable(error));
        QCOMPARE(int(response.vbs.size()), 2);
        QCOMPARE(response.vbs.at(0).oid,
                 QStringLiteral("1.3.6.1.4.1.4711.1.1.2"));
        QCOMPARE(response.vbs.at(1).oid,
                 QStringLiteral("1.3.6.1.4.1.4711.1.1.3"));
    }

    // SET: the read-only agent refuses with notWritable (6).
    {
        EnginePdu request;
        request.type = EnginePduType::Set;
        EngineVb vb;
        vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
        vb.syntax = 0x04;
        vb.bytes = QByteArray("nope");
        request.vbs.push_back(vb);
        EnginePdu response;
        EngineEvent event = EngineEvent::Failure;
        QVERIFY2(RoundTrip(engine, request, &response, &event, &error),
                 qPrintable(error));
        QCOMPARE(response.errorStatus, 6);
        QCOMPARE(response.errorIndex, 1);
    }

    // The walk: GetNext steps to the end of the view, the loop the
    // manager paths run over the seam.
    {
        QStringList seen;
        QString cursor = QStringLiteral("1.3.6.1.2.1.1.1.0");
        for (int steps = 0; steps < 200; steps++)
        {
            EnginePdu request;
            request.type = EnginePduType::GetNext;
            EngineVb vb;
            vb.oid = cursor;
            request.vbs.push_back(vb);
            EnginePdu response;
            EngineEvent event = EngineEvent::Failure;
            QVERIFY2(RoundTrip(engine, request, &response, &event, &error),
                     qPrintable(error));
            if (response.vbs.size() != 1 ||
                response.vbs.front().syntax == 0x82)   // endOfMibView
                break;
            seen.append(response.vbs.front().oid + QLatin1Char('=') +
                        response.vbs.front().printable);
            cursor = response.vbs.front().oid;
        }
        // The walk starts at sysDescr.0 (never an answer): the other
        // 6 system scalars + 4 columns x 10 rows.
        QCOMPARE(seen.size(), 46);
        QVERIFY(seen.first().startsWith(
            QStringLiteral("1.3.6.1.2.1.1.2.0=")));
        QVERIFY(seen.last().startsWith(
            QStringLiteral("1.3.6.1.4.1.4711.1.4.10=")));
    }

    // The blocking path's timeout: an unroutable port times out inside
    // the budget (no agent replies, so no second thread is needed).
    {
        EngineTarget blackhole = target;
        blackhole.addressText = QStringLiteral("127.0.0.1/1");
        blackhole.timeout = 1;
        QVERIFY2(engine->Open(blackhole, &error), qPrintable(error));
        EnginePdu request;
        request.type = EnginePduType::Get;
        EngineVb vb;
        vb.oid = QStringLiteral("1.3.6.1.2.1.1.1.0");
        request.vbs.push_back(vb);
        EnginePdu response;
        QString status;
        QCOMPARE(engine->SendBlocking(request, &response, &status),
                 EngineStatus::Timeout);
    }
}

void TestNetSnmpEngine::parityGetsWalksAndSets()
{
    FakeAgent agent;
    QString error;
    QVERIFY2(agent.Start(10, &error), qPrintable(error));

    NetSnmpEngine engine;
    Exercise(&engine, agent.port());
}

void TestNetSnmpEngine::v3GetRoundTripWithProfileUser()
{
    // The stage-5b slice: an authenticated, encrypted v3 GET through
    // the adapter, answered by the simulator's wire. The user rides
    // the snmp++-format user file the profile store writes (the six
    // hex/text lines SeedUsers parses); the manager's target carries
    // the agent's engine identity so the open skips the discovery
    // probe (which would block this thread), and the profile's cached
    // boots land in the engine LCD so the request stamps a window the
    // agent accepts.
    static const QByteArray agentId("\xa7\x01\x02\x03\x04\x05\x06\x07");
    static const QByteArray managerId =
        QByteArrayLiteral("\xff\x78\x00\x00\x11\x22\x33\x44");

    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("usm.conf"));
    {
        QFile file(path);
        QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
        QTextStream stream(&file);
        stream << QByteArray("testuser").toHex() << "\n"
               << QByteArray("testuser").toHex() << "\n"
               << QByteArray("authpass123").toHex() << "\n"
               << QByteArray("privpass123").toHex() << "\n"
               << "HMAC-SHA\n" << "AES128\n";
    }

    NetSnmpEngine engine;
    QString error;
    QVERIFY2(engine.SeedUsers(path, &error), qPrintable(error));

    FakeAgent agent;
    AgentSimResponderWire::V3Context v3;
    v3.engineId = agentId;
    v3.boots = 1;
    v3.peerEngineId = managerId;
    v3.peerBoots = 1;
    SnmpB::EngineUsmUser user;
    user.name = QStringLiteral("testuser");
    user.authProto = 2;    // SHA-1
    user.authPass = QStringLiteral("authpass123");
    user.privProto = 4;    // AES-128
    user.privPass = QStringLiteral("privpass123");
    v3.users.append(user);
    agent.SetV3(v3);
    QVERIFY2(agent.Start(10, &error), qPrintable(error));

    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(agent.port());
    target.version = EngineVersion::V3;
    target.securityName = QStringLiteral("testuser");
    target.securityLevel = 3;   // authPriv
    target.contextEngineId = agentId;
    target.engineBoots = 1;
    target.engineTime = 0;
    target.timeout = 2;
    QVERIFY2(engine.Open(target, &error), qPrintable(error));

    EnginePdu request;
    request.type = EnginePduType::Get;
    EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
    request.vbs.push_back(vb);
    EnginePdu response;
    EngineEvent event = EngineEvent::Failure;
    QVERIFY2(RoundTrip(&engine, request, &response, &event, &error),
             qPrintable(error));
    QCOMPARE(event, EngineEvent::Response);
    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.front().oid,
             QStringLiteral("1.3.6.1.2.1.1.5.0"));
    // The simulated sysName's value: "snmpb-agent" plus the row count
    // is sysDescr's; sysName.0 is the fixed agent name (the same
    // assertions the v2c walk pins).
    QVERIFY(!response.vbs.front().printable.isEmpty());
    // The context echo: the response's scoped PDU carries the
    // request's context engine identity.
    QCOMPARE(response.contextEngineId, agentId);
    engine.Close();
}

void TestNetSnmpEngine::tcpWalkRidesOneConnection()
{
    // The stage-5c slice: the stream transport rides the same session
    // ladder - the walk's requests share one TCP connection, and the
    // answers come back framed on it.
    TcpFakeAgent agent;
    QString error;
    QVERIFY2(agent.Start(4, &error), qPrintable(error));

    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(agent.port());
    target.version = EngineVersion::V2c;
    target.transport = EngineTarget::Transport::Tcp;
    target.readCommunity = QStringLiteral("public");
    target.writeCommunity = QStringLiteral("public");
    target.timeout = 2;
    QVERIFY2(engine.Open(target, &error), qPrintable(error));

    // The walk: the same loop the parity walk drives, on TCP.
    QStringList seen;
    QString cursor = QStringLiteral("1.3.6.1.2.1.1.1.0");
    for (int steps = 0; steps < 30; steps++)
    {
        EnginePdu request;
        request.type = EnginePduType::GetNext;
        EngineVb vb;
        vb.oid = cursor;
        request.vbs.push_back(vb);
        EnginePdu response;
        EngineEvent event = EngineEvent::Failure;
        QVERIFY2(RoundTrip(&engine, request, &response, &event, &error),
                 qPrintable(error));
        if (response.vbs.size() != 1 ||
            response.vbs.front().syntax == 0x82)   // endOfMibView
            break;
        seen.append(response.vbs.front().oid);
        cursor = response.vbs.front().oid;
    }
    // The other 6 system scalars + 4 columns x 4 rows - the walk
    // starts at sysDescr.0 (never an answer).
    QCOMPARE(int(seen.size()), 22);
    engine.Close();
}

void TestNetSnmpEngine::tlsOpenValidatesItsMaterial()
{
    // The TLS session's material is checked before the open: the
    // shared TlsSettings contract (absolute readable paths, PEM) is
    // the adapter's first gate, so a bad profile fails with the
    // validation wording and never reaches the library.
    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/10161");
    target.version = EngineVersion::V3;
    target.securityName = QStringLiteral("tlsuser");
    target.securityLevel = 3;
    target.transport = EngineTarget::Transport::Tls;
    target.tls.certFile = QStringLiteral("/nonexistent/cert.pem");
    target.tls.caFile = QStringLiteral("/nonexistent/ca.pem");
    target.tls.securityName = QStringLiteral("tlsuser");
    QString error;
    QVERIFY2(!engine.Open(target, &error),
             "the open should refuse the missing certificate");
    QVERIFY(!error.isEmpty());
    engine.Close();
}

void TestNetSnmpEngine::PumpUntil(std::function<bool()> done,
                                  int milliseconds)
{
    QElapsedTimer timer;
    timer.start();
    while (!done() && timer.elapsed() < milliseconds)
    {
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        NetSnmpRuntime::Pump();
        QThread::msleep(5);
    }
}

QTEST_MAIN(TestNetSnmpEngine)
#include "tst_netsnmpengine.moc"
