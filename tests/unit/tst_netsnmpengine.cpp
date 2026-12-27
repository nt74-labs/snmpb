// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Adapter #2's golden walk (ADR 0010 stage 5): the net-snmp engine
// drives the same GET/GETNEXT/GETBULK/SET round trips, the async path
// and the full walk against an in-process agent (the responder wire on
// a UDP socket). The expectations pin the historical behaviour the
// old engine's suite held; the flip re-ran every slice through the
// net-snmp engine, which is the parity gate proper.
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
#include "bulkwalk.h"
#include "netsnmp_runtime.h"
#include "snmpengine.h"
#include "snmpengine_netsnmp.h"
#include "snmpengine_netsnmp_conv.h"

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

    bool Start(int tableRows, QString *error,
               const QString &community = QStringLiteral("public"),
               const QHostAddress &address = QHostAddress::LocalHost)
    {
        community_ = community;
        view_ = AgentSim::BuildView(tableRows);
        if (!socket_.bind(address, 0))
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
                    community_, 0, false,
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
    QString community_ = QStringLiteral("public");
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
                    if (!mute_ && !answer.isEmpty())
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

    void Mute(bool mute) { mute_ = mute; }

    void DropClient()
    {
        if (!socket_)
            return;
        socket_->disconnect(this);
        socket_->abort();
        socket_->deleteLater();
        socket_ = nullptr;
        buffer_.clear();
    }

    int requestCount() const { return requests_; }
private:
    QTcpServer server_;
    QTcpSocket *socket_ = nullptr;
    QByteArray buffer_;
    QVector<AgentSim::ViewEntry> view_;
    QElapsedTimer uptime_;
    int requests_ = 0;
    bool mute_ = false;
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

// One BER TLV off `msg` at *pos. False on a truncated or malformed
// message; *tag and *value are the tag byte and the payload.
bool NextTlv(const QByteArray &msg, int *pos, int *tag, QByteArray *value)
{
    if (*pos + 2 > msg.size())
        return false;
    *tag = uchar(msg.at(*pos));
    int len = uchar(msg.at(*pos + 1));
    int header = 2;
    if (len & 0x80)
    {
        const int count = len & 0x7f;
        if (count == 0 || count > 4 || *pos + 2 + count > msg.size())
            return false;
        len = 0;
        for (int i = 0; i < count; ++i)
            len = (len << 8) | uchar(msg.at(*pos + 2 + i));
        header = 2 + count;
    }
    if (*pos + header + len > msg.size())
        return false;
    *value = msg.mid(*pos + header, len);
    *pos += header + len;
    return true;
}

// The USM user file the profile store writes (six lines: name, security
// name, auth passphrase, priv passphrase hex-encoded, then the protocol
// id strings).
QString WriteUsmUserFile(const QTemporaryDir &dir, const QString &fileName,
                         const QString &name, const QString &privId)
{
    const QString path = dir.filePath(fileName);
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text))
        return QString();
    QTextStream stream(&file);
    stream << name.toUtf8().toHex() << "\n"
           << name.toUtf8().toHex() << "\n"
           << QByteArray("authpass123").toHex() << "\n"
           << QByteArray("privpass123").toHex() << "\n"
           << "HMAC-SHA\n" << privId << "\n";
    return path;
}

}  // namespace

class TestNetSnmpEngine final : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void parityGetsWalksAndSets();
    void bulkWalkPagesSubtree();
    void v3GetRoundTripWithProfileUser();
    void tcpWalkRidesOneConnection();
    void tlsOpenValidatesItsMaterial();
    void v3SecurityLevelReachesTheWire();
    void v3Aes192And256RoundTrip();
    void asyncSetUsesWriteCommunity();
    void setWritesWritableObject();
    void ipv6AgentRoundTrip();
    void deadlineResumesAfterRearm();
    void v3ContextNameReachesTheWire();
    void tcpDisconnectFailsPending();
    void reopenFailsPendingRequest();
    void seedUsersReplacesPreviousTable();
    void addEngineVbUsesExplicitTypes();
    void relistenReplacesListenerOnSamePort();

private:
    static void Exercise(SnmpEngine *engine, unsigned short port);
    static void PumpUntil(std::function<bool()> done, int milliseconds);
};

void TestNetSnmpEngine::initTestCase()
{
    NetSnmpRuntime::Init();
    // The engine identity (the same LoadOrCreate path the app runs; a
    // fixed test value keeps the runs reproducible).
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

void TestNetSnmpEngine::bulkWalkPagesSubtree()
{
    // The GUI and CLI walks read v2c/v3 subtrees in GETBULK pages; the
    // request count is the point (the parity test above proves the
    // objects, this proves the economy). The simulator's table answers
    // one column of ten rows: a ten-answer page collects it whole, and
    // the shared rule in bulkwalk.h ends the walk on the first answer
    // past the subtree.
    FakeAgent agent;
    QString error;
    QVERIFY2(agent.Start(10, &error), qPrintable(error));

    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(agent.port());
    target.version = EngineVersion::V2c;
    target.readCommunity = QStringLiteral("public");
    target.writeCommunity = QStringLiteral("public");
    target.timeout = 2;
    QString openError;
    QVERIFY2(engine.Open(target, &openError), qPrintable(openError));

    const QString root = QStringLiteral("1.3.6.1.4.1.4711.1.1");

    // The take rule decides per answer, without any agent: exceptions
    // end the walk, answers outside the bounded root end it, and an
    // answer that does not advance past the page seed ends it.
    {
        SnmpB::EngineVb vb;
        vb.oid = QStringLiteral("1.3.6.1.4.1.4711.1.1.1");
        vb.syntax = SyntaxTags::EndOfMibView;
        QCOMPARE(SnmpBBulkWalk::TakeVb(vb, root, root, false),
                 SnmpBBulkWalk::Take::EndWalk);
        vb.syntax = SyntaxTags::Octets;
        vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
        QCOMPARE(SnmpBBulkWalk::TakeVb(vb, root, root, false),
                 SnmpBBulkWalk::Take::EndWalk);
        vb.oid = root;
        QCOMPARE(SnmpBBulkWalk::TakeVb(vb, root, root, false),
                 SnmpBBulkWalk::Take::EndWalk);
        vb.oid = QStringLiteral("1.3.6.1.4.1.4711.1.1.1");
        QCOMPARE(SnmpBBulkWalk::TakeVb(vb, root, root, false),
                 SnmpBBulkWalk::Take::Keep);
    }

    // Paged GETBULK: ten answers collect the column, one more answer
    // ends it. Two requests, ten objects.
    int bulkRequests = 1;
    {
        QStringList seen;
        QString seed = root;
        for (int page = 0; page < 10; page++)
        {
            EnginePdu request;
            request.type = EnginePduType::GetBulk;
            request.nonrepeaters = 0;
            request.maxrepetitions = 10;
            EngineVb vb;
            vb.oid = seed;
            request.vbs.push_back(vb);
            EnginePdu response;
            EngineEvent event = EngineEvent::Failure;
            QString roundTripError;
            QVERIFY2(RoundTrip(&engine, request, &response, &event,
                              &roundTripError), qPrintable(roundTripError));
            QCOMPARE(event, EngineEvent::Response);
            bulkRequests = page + 1;
            const QString pageSeed = seed;
            bool ended = false;
            for (const SnmpB::EngineVb &answer : response.vbs)
            {
                if (SnmpBBulkWalk::TakeVb(answer, root, pageSeed, false)
                    != SnmpBBulkWalk::Take::Keep)
                {
                    ended = true;
                    break;
                }
                seen.append(answer.oid);
                seed = answer.oid;
            }
            if (ended)
                break;
        }
        QCOMPARE(seen.size(), 10);
        QCOMPARE(seen.front(), QStringLiteral("1.3.6.1.4.1.4711.1.1.1"));
        QCOMPARE(seen.back(), QStringLiteral("1.3.6.1.4.1.4711.1.1.10"));
        QVERIFY(bulkRequests <= 2);
    }

    // The v1 shape, for contrast: one GETNEXT per object plus the
    // boundary answer. Eleven requests for the same ten objects.
    int nextRequests = 1;
    {
        QStringList seen;
        QString seed = root;
        for (int step = 0; step < 100; step++)
        {
            EnginePdu request;
            request.type = EnginePduType::GetNext;
            EngineVb vb;
            vb.oid = seed;
            request.vbs.push_back(vb);
            EnginePdu response;
            EngineEvent event = EngineEvent::Failure;
            QString roundTripError;
            QVERIFY2(RoundTrip(&engine, request, &response, &event,
                               &roundTripError), qPrintable(roundTripError));
            QCOMPARE(event, EngineEvent::Response);
            nextRequests = step + 1;
            const SnmpB::EngineVb &answer = response.vbs.front();
            if (SnmpBBulkWalk::TakeVb(answer, root, seed, false)
                != SnmpBBulkWalk::Take::Keep)
                break;
            seen.append(answer.oid);
            seed = answer.oid;
        }
        QCOMPARE(seen.size(), 10);
        QVERIFY(nextRequests > bulkRequests);
    }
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
    target.securityLevel = 2;   // authPriv (the profile's combo index)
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
    target.securityLevel = 2;   // authPriv (the profile's combo index)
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

void TestNetSnmpEngine::v3SecurityLevelReachesTheWire()
{
    // The profile stores the security level as its combo index (0
    // noAuthNoPriv, 1 authNoPriv, 2 authPriv); net-snmp's constants are
    // one higher. The v3 header's msgFlags prove the mapping end to end:
    // bit 0 is auth, bit 1 is priv, bit 2 is reportable.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = WriteUsmUserFile(dir, QStringLiteral("usm.conf"),
                                          QStringLiteral("testuser"),
                                          QStringLiteral("AES128"));
    QVERIFY(!path.isEmpty());
    static const QByteArray agentId("\xa7\x01\x02\x03\x04\x05\x06\x07");
    // sysName.0 encoded: readable only while the scoped PDU is plaintext.
    const QByteArray sysNameOid = QByteArray::fromHex("2b06010201010500");

    QUdpSocket sink;
    QVERIFY(sink.bind(QHostAddress::LocalHost, 0));

    const int levels[] = { 0, 1, 2 };
    const int expected_flags[] = { 0x04, 0x05, 0x07 };
    for (int i = 0; i < 3; ++i)
    {
        NetSnmpEngine engine;
        QString error;
        QVERIFY2(engine.SeedUsers(path, &error), qPrintable(error));

        EngineTarget target;
        target.addressText = QStringLiteral("127.0.0.1/%1")
                                 .arg(sink.localPort());
        target.version = EngineVersion::V3;
        target.securityName = QStringLiteral("testuser");
        target.securityLevel = levels[i];
        target.contextEngineId = agentId;
        target.engineBoots = 1;
        target.engineTime = 0;
        target.timeout = 1;
        target.retries = 0;
        QVERIFY2(engine.Open(target, &error), qPrintable(error));

        EnginePdu request;
        request.type = EnginePduType::Get;
        EngineVb vb;
        vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
        request.vbs.push_back(vb);
        QVERIFY(engine.SendAsync(request,
            [](EngineEvent, const EnginePdu &, const QString &, void *) {},
            nullptr, &error));

        QByteArray datagram;
        for (int waited = 0; waited < 80 && !sink.hasPendingDatagrams();
             ++waited)
        {
            QCoreApplication::processEvents();
            engine.Pump();
            QTest::qWait(10);
        }
        QVERIFY2(sink.hasPendingDatagrams(), "no v3 request reached the sink");
        datagram.resize(int(sink.pendingDatagramSize()));
        sink.readDatagram(datagram.data(), datagram.size());

        // v3 message: SEQUENCE { INTEGER version, SEQUENCE header { ...,
        // OCTET STRING(1) msgFlags, INTEGER msgSecurityModel }, ... }.
        int pos = 0, tag = 0;
        QByteArray message, version, header, msgid, maxsize, flags, secmodel;
        QVERIFY(NextTlv(datagram, &pos, &tag, &message) && tag == 0x30);
        pos = 0;
        QVERIFY(NextTlv(message, &pos, &tag, &version) && tag == 0x02);
        QVERIFY(NextTlv(message, &pos, &tag, &header) && tag == 0x30);
        int hpos = 0;
        QVERIFY(NextTlv(header, &hpos, &tag, &msgid));
        QVERIFY(NextTlv(header, &hpos, &tag, &maxsize));
        QVERIFY(NextTlv(header, &hpos, &tag, &flags) && tag == 0x04);
        QVERIFY(NextTlv(header, &hpos, &tag, &secmodel));
        QCOMPARE(flags.size(), 1);
        QCOMPARE(int(uchar(flags.at(0))), expected_flags[i]);
        QCOMPARE(datagram.contains(sysNameOid), levels[i] < 2);
        engine.Close();
    }
}

void TestNetSnmpEngine::v3Aes192And256RoundTrip()
{
    // AES-192/256 ride the Blumenthal draft, which every release build
    // enables (tools/netsnmp-build.sh, tools/netsnmp-build.cmd); a
    // library built without it cannot honor the profile.
    static const QByteArray agentId("\xa7\x01\x02\x03\x04\x05\x06\x07");
    static const QByteArray managerId =
        QByteArrayLiteral("\xff\x78\x00\x00\x11\x22\x33\x44");
    const int priv_protos[] = { 5, 6 };
    const char *priv_ids[] = { "AES192", "AES256" };
    const char *names[] = { "aes192user", "aes256user" };

    for (int i = 0; i < 2; ++i)
    {
        QTemporaryDir dir;
        QVERIFY(dir.isValid());
        const QString name = QString::fromLatin1(names[i]);
        const QString path = WriteUsmUserFile(
            dir, QStringLiteral("usm.conf"), name,
            QString::fromLatin1(priv_ids[i]));
        QVERIFY(!path.isEmpty());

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
        user.name = name;
        user.authProto = 2;    // SHA-1
        user.authPass = QStringLiteral("authpass123");
        user.privProto = priv_protos[i];
        user.privPass = QStringLiteral("privpass123");
        v3.users.append(user);
        agent.SetV3(v3);
        QVERIFY2(agent.Start(10, &error), qPrintable(error));

        EngineTarget target;
        target.addressText = QStringLiteral("127.0.0.1/%1")
                                 .arg(agent.port());
        target.version = EngineVersion::V3;
        target.securityName = name;
        target.securityLevel = 2;   // authPriv (the profile's combo index)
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
        QVERIFY(!response.vbs.front().printable.isEmpty());
        engine.Close();
    }
}

void TestNetSnmpEngine::asyncSetUsesWriteCommunity()
{
    // A SET carries the profile's write community, not the read one.
    // The agent below answers only requests with community "private", so
    // a SET that used the read community ("public") is dropped (RFC 3411
    // s4.2.2) and the round trip times out. (The blocking path is GET-only
    // in the manager, so the async send is the one a SET rides.)
    FakeAgent agent;
    QString error;
    QVERIFY2(agent.Start(10, &error, QStringLiteral("private")),
             qPrintable(error));

    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(agent.port());
    target.version = EngineVersion::V2c;
    target.readCommunity = QStringLiteral("public");
    target.writeCommunity = QStringLiteral("private");
    target.timeout = 1;
    target.retries = 0;
    QVERIFY2(engine.Open(target, &error), qPrintable(error));

    EnginePdu request;
    request.type = EnginePduType::Set;
    EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
    vb.syntax = 0x04;
    vb.bytes = QByteArray("nope");
    request.vbs.push_back(vb);

    EnginePdu response;
    EngineEvent event = EngineEvent::Failure;
    QVERIFY2(RoundTrip(&engine, request, &response, &event, &error),
             qPrintable(error));
    QCOMPARE(event, EngineEvent::Response);
    QCOMPARE(response.errorStatus, 6);   // notWritable from the read-only agent

    engine.Close();
}

void TestNetSnmpEngine::setWritesWritableObject()
{
    FakeAgent agent;
    QString error;
    QVERIFY2(agent.Start(10, &error), qPrintable(error));

    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(agent.port());
    target.version = EngineVersion::V2c;
    target.readCommunity = QStringLiteral("public");
    target.writeCommunity = QStringLiteral("public");
    target.timeout = 1;
    target.retries = 0;
    QVERIFY2(engine.Open(target, &error), qPrintable(error));

    EnginePdu request;
    request.type = EnginePduType::Set;
    EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.6.0");
    vb.syntax = 0x04;
    vb.bytes = QByteArray("rack 7");
    request.vbs.push_back(vb);

    EnginePdu response;
    EngineEvent event = EngineEvent::Failure;
    QVERIFY2(RoundTrip(&engine, request, &response, &event, &error),
             qPrintable(error));
    QCOMPARE(event, EngineEvent::Response);
    QCOMPARE(response.errorStatus, 0);
    QCOMPARE(response.errorIndex, 0);
    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.at(0).syntax, 0x04);
    QCOMPARE(response.vbs.at(0).bytes, QByteArray("rack 7"));

    EnginePdu get;
    get.type = EnginePduType::Get;
    EngineVb getVb;
    getVb.oid = QStringLiteral("1.3.6.1.2.1.1.6.0");
    get.vbs.push_back(getVb);
    EnginePdu getResponse;
    event = EngineEvent::Failure;
    QVERIFY2(RoundTrip(&engine, get, &getResponse, &event, &error),
             qPrintable(error));
    QCOMPARE(event, EngineEvent::Response);
    QCOMPARE(int(getResponse.vbs.size()), 1);
    QCOMPARE(getResponse.vbs.at(0).bytes, QByteArray("rack 7"));

    engine.Close();
}

void TestNetSnmpEngine::ipv6AgentRoundTrip()
{
    // An IPv6 literal rides the udp6/tcp6 transport domain bracketed
    // ("udp6:[::1]:port"); the IPv4-only udp: domain would read "::1" as
    // host:port and refuse the open.
    QUdpSocket probe;
    if (!probe.bind(QHostAddress::LocalHostIPv6, 0))
        QSKIP("the IPv6 loopback interface is not available", );
    probe.close();

    FakeAgent agent;
    QString error;
    QVERIFY2(agent.Start(10, &error, QStringLiteral("public"),
                         QHostAddress::LocalHostIPv6),
             qPrintable(error));

    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("::1/%1").arg(agent.port());
    target.version = EngineVersion::V2c;
    target.readCommunity = QStringLiteral("public");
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
    QVERIFY(!response.vbs.front().printable.isEmpty());
    engine.Close();
}

void TestNetSnmpEngine::deadlineResumesAfterRearm()
{
    // StopTimer suspends the deadlines while a modal dialog is up;
    // StartTimer (RearmPump) resumes them when it closes. The re-arm has
    // to clear the suspension, or every later request waits forever.
    QUdpSocket sink;
    QVERIFY(sink.bind(QHostAddress::LocalHost, 0));

    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(sink.localPort());
    target.version = EngineVersion::V2c;
    target.readCommunity = QStringLiteral("public");
    target.timeout = 1;
    target.retries = 0;
    QString error;
    QVERIFY2(engine.Open(target, &error), qPrintable(error));

    EnginePdu request;
    request.type = EnginePduType::Get;
    EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
    request.vbs.push_back(vb);

    bool timed_out = false;
    engine.SuspendDeadline();
    QVERIFY(engine.SendAsync(request,
        [&timed_out](EngineEvent event, const EnginePdu &,
                     const QString &, void *)
        {
            if (event == EngineEvent::Timeout)
                timed_out = true;
        }, nullptr, &error));

    const auto pump = [&engine](int milliseconds)
    {
        QElapsedTimer timer;
        timer.start();
        while (timer.elapsed() < milliseconds)
        {
            QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
            engine.Pump();
            QThread::msleep(5);
        }
    };

    pump(1400);   // past the 1 s deadline, but the deadline is suspended
    QVERIFY2(!timed_out, "a suspended deadline fired");
    engine.RearmPump();
    for (int i = 0; i < 150 && !timed_out; ++i)
    {
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        engine.Pump();
        QThread::msleep(10);
    }
    QVERIFY2(timed_out, "the deadline did not resume after RearmPump");
    engine.Close();
}

void TestNetSnmpEngine::v3ContextNameReachesTheWire()
{
    // The profile's context name is part of the scoped PDU, not the
    // session. With noAuthNoPriv the scoped PDU is readable in clear, so
    // the captured datagram proves the name was stamped on the request.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = WriteUsmUserFile(dir, QStringLiteral("usm.conf"),
                                          QStringLiteral("testuser"),
                                          QStringLiteral("AES128"));
    QVERIFY(!path.isEmpty());
    static const QByteArray agentId("\xa7\x01\x02\x03\x04\x05\x06\x07");

    QUdpSocket sink;
    QVERIFY(sink.bind(QHostAddress::LocalHost, 0));

    NetSnmpEngine engine;
    QString error;
    QVERIFY2(engine.SeedUsers(path, &error), qPrintable(error));

    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(sink.localPort());
    target.version = EngineVersion::V3;
    target.securityName = QStringLiteral("testuser");
    target.securityLevel = 0;
    target.contextName = QStringLiteral("audit-context");
    target.contextEngineId = agentId;
    target.engineBoots = 1;
    target.engineTime = 0;
    target.timeout = 1;
    target.retries = 0;
    QVERIFY2(engine.Open(target, &error), qPrintable(error));

    EnginePdu request;
    request.type = EnginePduType::Get;
    EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
    request.vbs.push_back(vb);
    QVERIFY(engine.SendAsync(request,
        [](EngineEvent, const EnginePdu &, const QString &, void *) {},
        nullptr, &error));

    QByteArray datagram;
    for (int waited = 0; waited < 80 && !sink.hasPendingDatagrams(); ++waited)
    {
        QCoreApplication::processEvents();
        engine.Pump();
        QTest::qWait(10);
    }
    QVERIFY2(sink.hasPendingDatagrams(), "no v3 request reached the sink");
    datagram.resize(int(sink.pendingDatagramSize()));
    sink.readDatagram(datagram.data(), datagram.size());
    QVERIFY2(datagram.contains(QByteArray("audit-context")),
             "the context name did not reach the wire");
    engine.Close();
}

void TestNetSnmpEngine::tcpDisconnectFailsPending()
{
    // A stream peer closing the connection reports DISCONNECT with reqid 0
    // and marks the transport fd -1; net-snmp's next select_info frees the
    // session. The engine must close the session itself and fail the
    // pending request instead of touching freed memory or hanging it.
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
    target.timeout = 5;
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

    agent.Mute(true);
    const int before = agent.requestCount();
    bool done = false;
    EngineEvent lost = EngineEvent::Response;
    QVERIFY(engine.SendAsync(request,
        [&](EngineEvent arrived, const EnginePdu &, const QString &, void *)
        {
            done = true;
            lost = arrived;
        }, nullptr, &error));
    QTRY_VERIFY_WITH_TIMEOUT(agent.requestCount() > before, 2000);
    agent.DropClient();

    for (int i = 0; i < 200 && !done; ++i)
    {
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        engine.Pump();
        QTest::qWait(5);
    }
    QVERIFY2(done, "the pending TCP request was never failed");
    QCOMPARE(lost, EngineEvent::TransportFailure);

    for (int i = 0; i < 5; ++i)
        engine.Pump();

    agent.Mute(false);
    QVERIFY2(engine.Open(target, &error), qPrintable(error));
    event = EngineEvent::Failure;
    QVERIFY2(RoundTrip(&engine, request, &response, &event, &error),
             qPrintable(error));
    QCOMPARE(event, EngineEvent::Response);
    engine.Close();
}

void TestNetSnmpEngine::reopenFailsPendingRequest()
{
    // Opening another target closes the shared session. The pending
    // request must get a Failure callback instead of being dropped with
    // the map entry (a poll tick used to do this silently).
    FakeAgent agent;
    QString error;
    QVERIFY2(agent.Start(4, &error), qPrintable(error));

    NetSnmpEngine engine;
    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(agent.port());
    target.version = EngineVersion::V2c;
    target.readCommunity = QStringLiteral("public");
    target.writeCommunity = QStringLiteral("public");
    target.timeout = 2;
    QVERIFY2(engine.Open(target, &error), qPrintable(error));

    EnginePdu request;
    request.type = EnginePduType::Get;
    EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
    request.vbs.push_back(vb);

    bool done = false;
    EngineEvent seen = EngineEvent::Response;
    QVERIFY(engine.SendAsync(request,
        [&](EngineEvent arrived, const EnginePdu &, const QString &, void *)
        {
            done = true;
            seen = arrived;
        }, nullptr, &error));

    EngineTarget other = target;
    other.timeout = target.timeout + 1;
    QVERIFY2(engine.Open(other, &error), qPrintable(error));
    QVERIFY2(done, "Open() cleared the pending request without a callback");
    QCOMPARE(seen, EngineEvent::Failure);
    engine.Close();
}
void TestNetSnmpEngine::seedUsersReplacesPreviousTable()
{
    // A USM dialog accept re-seeds the engine from the new file. The
    // second call must replace the previous table: net-snmp's user
    // create only fills empty key slots, so the old passphrase would
    // otherwise stay active, and a removed user would remain usable.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("usm.conf"));
    const QByteArray userName("rotuser");
    auto writeUser = [&](const QByteArray &authPass)
    {
        QFile file(path);
        QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
        QTextStream stream(&file);
        stream << userName.toHex() << "\n"
               << userName.toHex() << "\n"
               << authPass.toHex() << "\n"
               << QByteArray("privpass123").toHex() << "\n"
               << "HMAC-SHA\n" << "AES128\n";
    };

    writeUser(QByteArray("oldauthpass1"));
    NetSnmpEngine engine;
    QString error;
    QVERIFY2(engine.SeedUsers(path, &error), qPrintable(error));

    writeUser(QByteArray("newauthpass2"));
    QVERIFY2(engine.SeedUsers(path, &error), qPrintable(error));

    static const QByteArray agentId("\xa7\x01\x02\x03\x04\x05\x06\x07");
    static const QByteArray managerId(
        QByteArrayLiteral("\xff\x78\x00\x00\x11\x22\x33\x44"));
    FakeAgent agent;
    AgentSimResponderWire::V3Context v3;
    v3.engineId = agentId;
    v3.boots = 1;
    v3.peerEngineId = managerId;
    v3.peerBoots = 1;
    SnmpB::EngineUsmUser user;
    user.name = QStringLiteral("rotuser");
    user.authProto = 2;
    user.authPass = QStringLiteral("newauthpass2");
    user.privProto = 4;
    user.privPass = QStringLiteral("privpass123");
    v3.users.append(user);
    agent.SetV3(v3);
    QVERIFY2(agent.Start(10, &error), qPrintable(error));

    EngineTarget target;
    target.addressText = QStringLiteral("127.0.0.1/%1").arg(agent.port());
    target.version = EngineVersion::V3;
    target.securityName = QStringLiteral("rotuser");
    target.securityLevel = 2;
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

    // An empty file removes the user: the closed session cannot be
    // reopened with the stale engine copy.
    {
        QFile empty(path);
        QVERIFY(empty.open(QIODevice::WriteOnly | QIODevice::Truncate));
    }
    QVERIFY2(engine.SeedUsers(path, &error), qPrintable(error));
    error.clear();
    QVERIFY(!engine.Open(target, &error));
    QVERIFY2(error.contains(QStringLiteral("No v3 user named")),
             qPrintable(error));
    engine.Close();
}

void TestNetSnmpEngine::addEngineVbUsesExplicitTypes()
{
    netsnmp_pdu *pdu = snmp_pdu_create(SNMP_MSG_SET);
    QVERIFY(pdu);
    QString error;

    EngineVb octets;
    octets.oid = QStringLiteral("1.3.6.1.4.1.9999.1.0");
    octets.syntax = 0x04;
    octets.bytes = QByteArray("a\0b", 3);
    QVERIFY2(AddEngineVb(pdu, octets, &error), qPrintable(error));

    EngineVb counter;
    counter.oid = QStringLiteral("1.3.6.1.4.1.9999.2.0");
    counter.syntax = 0x41;
    counter.unsignedValue = 7;
    QVERIFY2(AddEngineVb(pdu, counter, &error), qPrintable(error));

    EngineVb gauge;
    gauge.oid = QStringLiteral("1.3.6.1.4.1.9999.3.0");
    gauge.syntax = 0x42;
    gauge.unsignedValue = 9;
    QVERIFY2(AddEngineVb(pdu, gauge, &error), qPrintable(error));

    EngineVb uinteger;
    uinteger.oid = QStringLiteral("1.3.6.1.4.1.9999.4.0");
    uinteger.syntax = 0x47;
    uinteger.unsignedValue = 11;
    QVERIFY2(AddEngineVb(pdu, uinteger, &error), qPrintable(error));

    EngineVb ticks;
    ticks.oid = QStringLiteral("1.3.6.1.4.1.9999.5.0");
    ticks.syntax = 0x43;
    ticks.unsignedValue = 13;
    QVERIFY2(AddEngineVb(pdu, ticks, &error), qPrintable(error));

    EngineVb c64;
    c64.oid = QStringLiteral("1.3.6.1.4.1.9999.6.0");
    c64.syntax = 0x46;
    c64.unsignedValue = (quint64(1) << 32) | 2;
    QVERIFY2(AddEngineVb(pdu, c64, &error), qPrintable(error));

    EngineVb ip;
    ip.oid = QStringLiteral("1.3.6.1.4.1.9999.7.0");
    ip.syntax = 0x40;
    ip.bytes = QByteArray("\x0a\x00\x00\x01", 4);
    QVERIFY2(AddEngineVb(pdu, ip, &error), qPrintable(error));

    EngineVb oid;
    oid.oid = QStringLiteral("1.3.6.1.4.1.9999.8.0");
    oid.syntax = 0x06;
    oid.oidValue = { 1, 3, 6, 1 };
    QVERIFY2(AddEngineVb(pdu, oid, &error), qPrintable(error));

    netsnmp_variable_list *v = pdu->variables;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_OCTET_STR));
    QCOMPARE(int(v->val_len), 3);
    QVERIFY(memcmp(v->val.string, "a\0b", 3) == 0);

    v = v->next_variable;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_COUNTER));
    QCOMPARE(*v->val.integer, long(7));

    v = v->next_variable;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_GAUGE));
    QCOMPARE(*v->val.integer, long(9));

    v = v->next_variable;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_UINTEGER));
    QCOMPARE(*v->val.integer, long(11));

    v = v->next_variable;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_TIMETICKS));
    QCOMPARE(*v->val.integer, long(13));

    v = v->next_variable;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_COUNTER64));
    QCOMPARE(quint64(v->val.counter64->high), quint64(1));
    QCOMPARE(quint64(v->val.counter64->low), quint64(2));

    v = v->next_variable;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_IPADDRESS));
    QCOMPARE(int(v->val_len), 4);
    QVERIFY(memcmp(v->val.string, "\x0a\x00\x00\x01", 4) == 0);

    v = v->next_variable;
    QVERIFY(v);
    QCOMPARE(int(v->type), int(ASN_OBJECT_ID));
    QCOMPARE(int(v->val_len), int(sizeof(::oid) * 4));
    QCOMPARE(int(v->val.objid[0]), 1);
    QCOMPARE(int(v->val.objid[1]), 3);
    QCOMPARE(int(v->val.objid[2]), 6);
    QCOMPARE(int(v->val.objid[3]), 1);

    snmp_free_pdu(pdu);
}

void TestNetSnmpEngine::relistenReplacesListenerOnSamePort()
{
    NetSnmpEngine engine;
    QUdpSocket probe;
    QVERIFY(probe.bind(QHostAddress::LocalHost, 0));
    const unsigned short port = probe.localPort();
    probe.close();

    QStringList specs{QStringLiteral("udp:%1").arg(port)};
    QUdpSocket probe6;
    if (probe6.bind(QHostAddress::LocalHostIPv6, 0))
    {
        probe6.close();
        specs << QStringLiteral("udp6:%1").arg(port);
    }
    QString error;
    const auto callback = [](const EngineNotification &, void *) {};
    QVERIFY2(engine.Listen(specs, {}, callback, nullptr, &error),
             qPrintable(error));
    QVERIFY(engine.IsListening());

    error.clear();
    QVERIFY2(engine.Listen(specs, {}, callback, nullptr, &error),
             qPrintable(error));
    QVERIFY(engine.IsListening());

    engine.Unlisten();
    QVERIFY(!engine.IsListening());
    error.clear();
    QVERIFY2(engine.Listen(specs, {}, callback, nullptr, &error),
             qPrintable(error));
    QVERIFY(engine.IsListening());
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
