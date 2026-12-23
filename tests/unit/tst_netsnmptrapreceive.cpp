// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The stage 3 wiring's proof: the agent simulator's sender model fires
// v1 and v2c traps (and a v2c inform) at the trap receiver's net-snmp
// implementation, and the notifications come out the other end with the
// right identity - plus the inform's acknowledgement back at the sender.
// Both sides run on net-snmp (the excise removed the old snmp++ side
// and its suites).

#include <QtTest>

#include "agentsimsender.h"
#include "netsnmp_runtime.h"

#include "netsnmptrapreceive.h"

#ifdef Q_OS_LINUX
#include <arpa/inet.h>
#include <cstring>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>
#endif

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmpv3.h>
#include <net-snmp/library/callback.h>
#include <net-snmp/library/snmp_alarm.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/default_store.h>
#include <QCoreApplication>
#include <QElapsedTimer>
#include <QThread>

#include <cstdlib>
#include <cstring>
#include <functional>

using namespace AgentSim;
using namespace SnmpB;

namespace
{

// net-snmp owns and frees these C strings; create them portably instead
// of calling the POSIX strdup that MSVC warns about under /W4 /WX.
char *DupCString(const char *text)
{
    const size_t length = std::strlen(text);
    char *copy = static_cast<char *>(std::malloc(length + 1));
    if (copy)
        std::memcpy(copy, text, length + 1);
    return copy;
}

// The sender's wire callback carries a plain struct: the net-snmp
// callback signature cannot capture.
struct WireEvent
{
    int op = 0;
    int type = 0;
    int reqid = 0;
};

int WireCallback(int op, struct snmp_session *, int, struct snmp_pdu *pdu,
                 void *magic)
{
    auto *event = static_cast<WireEvent *>(magic);
    event->op = op;
    event->type = pdu ? pdu->command : 0;
    event->reqid = pdu ? pdu->reqid : 0;
    // Returning 1 completes the pending request; 0 keeps it queued and
    // the library retransmits forever (spike S5).
    return 1;
}

// One sender session for one notification, the 2b round trip's recipe.
struct Sender
{
    struct snmp_session *session = nullptr;
    WireEvent event;

    bool Open(const NotificationSpec &spec)
    {
        struct snmp_session scratch;
        FillSession(spec, &scratch);
        scratch.callback = &WireCallback;
        scratch.callback_magic = &event;
        session = snmp_open(&scratch);
        free(scratch.peername);
        free(scratch.community);
        return session != nullptr;
    }

    bool Send(const NotificationSpec &spec)
    {
        QString error;
        struct snmp_pdu *pdu = BuildPdu(spec, &error);
        if (!pdu)
            return false;
        if (snmp_send(session, pdu) == 0)
        {
            snmp_free_pdu(pdu);
            return false;
        }
        return true;
    }

    void Close() { snmp_close(session); }
};

}  // namespace

class TestNetSnmpTrapReceive : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void adoptedPreboundSocketCatchesTrap();
    void bindSpecificAddressCatchesTrap();
    void v1TrapArrivesWithItsHeaderFields();
    void v2cTrapArrivesWithItsNotificationIdentity();
    void informIsAnsweredOnTheReceivedSession();
    void v3TrapArrivesWithItsSecurityFields();
    void v3InformIsAnsweredOnTheReceivedSession();
    void v3InformDiscoversReceiverEngine();
    void cleanupTestCase();

private:
    static bool PumpUntil(std::function<bool()> done, int milliseconds);
};

void TestNetSnmpTrapReceive::initTestCase()
{
    NetSnmpRuntime::Init();
    // The installation's v3 identity: the USM users localize against it
    // and the simulator's v3 notifications present it (spike S6). The
    // literal ctor keeps the embedded 0x00 bytes; the C-string one stops
    // at the first of them, which left every seeded user bound to a
    // two-byte "identity" - the upstream library refuses the engine
    // match, Ubuntu's patched one tolerates it (why this only really
    // failed on the Windows build).
    static const QByteArray identity =
        QByteArrayLiteral("\xff\x78\x00\x00\x01\x02"
                          "\x03\x04\x05\x06");
    NetSnmpRuntime::SetEngineIdentity(identity);
}

namespace
{
// The engine boots/time the simulator's v3 notifications must present:
// the receiver's timeliness check compares them against its own record
// (spike S6). In-process both sides read the same engine.
NotificationSpec V3Spec(unsigned short port, bool inform)
{
    NotificationSpec spec;
    spec.version = NotificationVersion::V3;
    spec.inform = inform;
    spec.host = QStringLiteral("127.0.0.1");
    spec.port = port;
    spec.securityName = QStringLiteral("trapuser");
    spec.securityLevel = 3;
    spec.authProto = AgentSim::AuthProto::Sha1;
    spec.authPassphrase = QStringLiteral("trapauthpass");
    spec.privProto = AgentSim::PrivProto::Aes128;
    spec.privPassphrase = QStringLiteral("trappass");
    spec.engineId = QByteArrayLiteral("\xff\x78\x00\x00\x01\x02"
                                      "\x03\x04\x05\x06");
    spec.boots = snmpv3_local_snmpEngineBoots();
    spec.seconds = snmpv3_local_snmpEngineTime();
    return spec;
}

QVector<EngineUsmUser> TrapUsers()
{
    EngineUsmUser user;
    user.name = QStringLiteral("trapuser");
    user.authProto = 2;             // SHA-1, the profile store's ints
    user.authPass = QStringLiteral("trapauthpass");
    user.privProto = 4;             // AES-128
    user.privPass = QStringLiteral("trappass");
    return {user};
}
}  // namespace

bool TestNetSnmpTrapReceive::PumpUntil(std::function<bool()> done,
                                       int milliseconds)
{
    QElapsedTimer timer;
    timer.start();
    while (!done() && timer.elapsed() < milliseconds)
    {
        // Two pumps: Qt's event loop drives the receiver's pump timer,
        // net-snmp's pump drives the sender session.
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        NetSnmpRuntime::Pump();
        QThread::msleep(5);
    }
    return done();
}

void TestNetSnmpTrapReceive::bindSpecificAddressCatchesTrap()
{
    NetSnmpTrapReceiver receiver;
    int notifications = 0;
    const QString spec = QStringLiteral("udp:127.0.0.1:0");
    QVERIFY(receiver.Listen({spec}, {},
                            [&](const EngineNotification &, void *)
                            {
                                notifications++;
                            },
                            nullptr, nullptr));
    QCOMPARE(receiver.Describe(), spec);
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);
    QVERIFY(ports.first() > 0);

    NotificationSpec send;
    send.version = NotificationVersion::V2c;
    send.host = QStringLiteral("127.0.0.1");
    send.port = ports.first();
    send.community = QStringLiteral("public");

    Sender sender;
    QVERIFY(sender.Open(send));
    QVERIFY(sender.Send(send));
    QVERIFY2(PumpUntil([&] { return notifications > 0; }, 3000),
             "the trap on the bound interface address never arrived");
    QCOMPARE(notifications, 1);
    sender.Close();
}

void TestNetSnmpTrapReceive::adoptedPreboundSocketCatchesTrap()
{
#ifdef Q_OS_LINUX
    const int fd = ::socket(AF_INET, SOCK_DGRAM, 0);
    QVERIFY(fd >= 0);
    struct sockaddr_in addr;
    ::memset(&addr, 0, sizeof(addr));
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    addr.sin_port = 0;
    QCOMPARE(::bind(fd, reinterpret_cast<struct sockaddr *>(&addr),
                    sizeof(addr)), 0);
    socklen_t len = sizeof(addr);
    QCOMPARE(::getsockname(fd, reinterpret_cast<struct sockaddr *>(&addr),
                           &len), 0);
    const unsigned short port = ntohs(addr.sin_port);
    const QString spec = QStringLiteral("udp:%1").arg(port);

    NetSnmpTrapReceiver receiver;
    int notifications = 0;
    EngineNotification delivered;
    QHash<QString, int> prebound;
    prebound.insert(spec, fd);
    QVERIFY(receiver.Listen({spec}, {},
                            [&](const EngineNotification &note, void *)
                            {
                                notifications++;
                                delivered = note;
                            },
                            nullptr, nullptr, prebound));
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);
    QCOMPARE(ports.first(), port);

    NotificationSpec send;
    send.version = NotificationVersion::V2c;
    send.host = QStringLiteral("127.0.0.1");
    send.port = port;
    send.community = QStringLiteral("public");

    Sender sender;
    QVERIFY(sender.Open(send));
    QVERIFY(sender.Send(send));
    QVERIFY2(PumpUntil([&] { return notifications > 0; }, 3000),
             "the trap on the adopted socket never arrived");
    QCOMPARE(notifications, 1);
    QCOMPARE(delivered.community, QStringLiteral("public"));
    sender.Close();
#else
    QSKIP("the privileged socket handoff is a Linux AppImage path", );
#endif
}

void TestNetSnmpTrapReceive::v1TrapArrivesWithItsHeaderFields()
{
    NetSnmpTrapReceiver receiver;

    int notifications = 0;
    EngineNotification delivered;
    QVERIFY(receiver.Listen({QStringLiteral("udp:0")}, {},
                            [&](const EngineNotification &note, void *)
                            {
                                notifications++;
                                delivered = note;
                            },
                            nullptr, nullptr));
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);
    QVERIFY(ports.first() > 0);

    // A v1 coldStart: generic 0, the library's default enterprise.
    NotificationSpec spec;
    spec.version = NotificationVersion::V1;
    spec.host = QStringLiteral("127.0.0.1");
    spec.port = ports.first();
    spec.community = QStringLiteral("public");
    spec.generic = 0;

    Sender sender;
    QVERIFY(sender.Open(spec));
    QVERIFY(sender.Send(spec));

    QVERIFY2(PumpUntil([&] { return notifications > 0; }, 3000),
             "the v1 trap never arrived");
    QCOMPARE(notifications, 1);
    QCOMPARE(delivered.version, EngineVersion::V1);
    QCOMPARE(delivered.pdu.type, EnginePduType::V1Trap);
    // The six generic traps carry the RFC 2578 snmpTrapOID derivation
    // (generic 0 = coldStart = 1.3.6.1.6.3.1.1.5.1).
    QCOMPARE(delivered.pdu.notifyId, QStringLiteral("1.3.6.1.6.3.1.1.5.1"));
    // The library's default enterprise for a sender that did not name
    // one (spike S5 measured 1.3.6.1.4.1.3.1.1).
    QVERIFY(delivered.pdu.v1Enterprise.startsWith(
        QStringLiteral("1.3.6.1.4.1.")));
    QCOMPARE(delivered.sourceAddress, QStringLiteral("127.0.0.1"));
    QVERIFY(delivered.sourcePort > 0);
    QCOMPARE(delivered.community, QStringLiteral("public"));

    sender.Close();
}

void TestNetSnmpTrapReceive::v2cTrapArrivesWithItsNotificationIdentity()
{
    NetSnmpTrapReceiver receiver;

    int notifications = 0;
    EngineNotification delivered;
    QVERIFY(receiver.Listen({QStringLiteral("udp:0")}, {},
                            [&](const EngineNotification &note, void *)
                            {
                                notifications++;
                                delivered = note;
                            },
                            nullptr, nullptr));
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);

    // A v2c linkDown with one payload varbind.
    NotificationSpec spec;
    spec.version = NotificationVersion::V2c;
    spec.host = QStringLiteral("127.0.0.1");
    spec.port = ports.first();
    spec.community = QStringLiteral("public");
    spec.notifyOid = QStringLiteral("1.3.6.1.6.3.1.1.5.3");
    spec.uptimeCs = 1234;
    spec.payload.append(
        {QStringLiteral("1.3.6.1.2.1.2.2.1.1.2"), 'i',
         QStringLiteral("2")});

    Sender sender;
    QVERIFY(sender.Open(spec));
    QVERIFY(sender.Send(spec));

    QVERIFY2(PumpUntil([&] { return notifications > 0; }, 3000),
             "the v2c trap never arrived");
    QCOMPARE(notifications, 1);
    QCOMPARE(delivered.version, EngineVersion::V2c);
    QCOMPARE(delivered.pdu.type, EnginePduType::Trap);
    QCOMPARE(delivered.pdu.notifyId, QStringLiteral("1.3.6.1.6.3.1.1.5.3"));
    QCOMPARE(delivered.pdu.timestamp, 1234ULL);
    QCOMPARE(delivered.community, QStringLiteral("public"));
    // The varbind list carries the mandatory pair plus the payload: the
    // sysUpTime.0 and snmpTrapOID.0 markers and the interface index.
    QCOMPARE(delivered.pdu.vbs.size(), 3);
    QCOMPARE(delivered.pdu.vbs.at(2).oid,
             QStringLiteral("1.3.6.1.2.1.2.2.1.1.2"));
    QCOMPARE(delivered.pdu.vbs.at(2).signedValue, 2);

    sender.Close();
}

void TestNetSnmpTrapReceive::informIsAnsweredOnTheReceivedSession()
{
    NetSnmpTrapReceiver receiver;

    int notifications = 0;
    EngineNotification delivered;
    bool answered = false;
    QString answerError;
    QVERIFY(receiver.Listen({QStringLiteral("udp:0")}, {},
                            [&](const EngineNotification &note, void *)
                            {
                                notifications++;
                                delivered = note;
                                // The user's answer path: the reply rides
                                // the session the notification arrived on.
                                EnginePdu reply;
                                reply.requestId = note.pdu.requestId;
                                answered = receiver.ReplyInform(
                                    reply, note.sourceAddress,
                                    note.sourcePort, &answerError);
                            },
                            nullptr, nullptr));
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);

    NotificationSpec spec;
    spec.version = NotificationVersion::V2c;
    spec.inform = true;
    spec.host = QStringLiteral("127.0.0.1");
    spec.port = ports.first();
    spec.community = QStringLiteral("public");

    Sender sender;
    QVERIFY(sender.Open(spec));
    QVERIFY(sender.Send(spec));

    QVERIFY2(PumpUntil([&] { return notifications > 0; }, 3000),
             "the inform never arrived");
    QCOMPARE(notifications, 1);
    QCOMPARE(delivered.pdu.type, EnginePduType::Inform);
    QVERIFY2(answered, qPrintable(answerError));

    // The acknowledgement comes back to the sender as a RESPONSE with
    // the inform's request id.
    QVERIFY2(PumpUntil([&] { return sender.event.type != 0; }, 3000),
             "the acknowledgement never reached the sender");
    QCOMPARE(sender.event.op, NETSNMP_CALLBACK_OP_RECEIVED_MESSAGE);
    QCOMPARE(sender.event.type, SNMP_MSG_RESPONSE);
    QCOMPARE(sender.event.reqid, delivered.pdu.requestId);

    sender.Close();
}

void TestNetSnmpTrapReceive::v3TrapArrivesWithItsSecurityFields()
{
    NetSnmpTrapReceiver receiver;

    int notifications = 0;
    EngineNotification delivered;
    QVERIFY(receiver.Listen({QStringLiteral("udp:0")}, TrapUsers(),
                            [&](const EngineNotification &note, void *)
                            {
                                notifications++;
                                delivered = note;
                            },
                            nullptr, nullptr));
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);

    // A v3 authPriv linkDown from the simulator's sender model.
    NotificationSpec spec = V3Spec(ports.first(), false);
    spec.notifyOid = QStringLiteral("1.3.6.1.6.3.1.1.5.3");
    spec.uptimeCs = 4321;

    Sender sender;
    QVERIFY(sender.Open(spec));
    QVERIFY(sender.Send(spec));

    QVERIFY2(PumpUntil([&] { return notifications > 0; }, 3000),
             "the v3 trap never arrived");
    QCOMPARE(notifications, 1);
    QCOMPARE(delivered.version, EngineVersion::V3);
    QCOMPARE(delivered.pdu.type, EnginePduType::Trap);
    QCOMPARE(delivered.securityLevel, 3);
    // The seam leaves the community empty for v3 (the historical
    // shape); the identity rides the security fields.
    QVERIFY(delivered.community.isEmpty());
    QCOMPARE(delivered.pdu.notifyId, QStringLiteral("1.3.6.1.6.3.1.1.5.3"));
    QCOMPARE(delivered.pdu.timestamp, 4321ULL);
    QCOMPARE(delivered.sourceAddress, QStringLiteral("127.0.0.1"));

    sender.Close();
}

void TestNetSnmpTrapReceive::v3InformIsAnsweredOnTheReceivedSession()
{
    NetSnmpTrapReceiver receiver;

    int notifications = 0;
    EngineNotification delivered;
    bool answered = false;
    QString answerError;
    QVERIFY(receiver.Listen({QStringLiteral("udp:0")}, TrapUsers(),
                            [&](const EngineNotification &note, void *)
                            {
                                notifications++;
                                delivered = note;
                                EnginePdu reply;
                                reply.requestId = note.pdu.requestId;
                                answered = receiver.ReplyInform(
                                    reply, note.sourceAddress,
                                    note.sourcePort, &answerError);
                            },
                            nullptr, nullptr));
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);

    NotificationSpec spec = V3Spec(ports.first(), true);
    spec.notifyOid = QStringLiteral("1.3.6.1.6.3.1.1.5.1");

    Sender sender;
    QVERIFY(sender.Open(spec));
    QVERIFY(sender.Send(spec));

    QVERIFY2(PumpUntil([&] { return notifications > 0; }, 3000),
             "the v3 inform never arrived");
    QCOMPARE(delivered.pdu.type, EnginePduType::Inform);
    QCOMPARE(delivered.securityLevel, 3);
    QVERIFY2(answered, qPrintable(answerError));

    // The acknowledgement comes back authenticated: the sender's USM
    // verifies the echo's security material (spike S6's measured flow).
    QVERIFY2(PumpUntil([&] { return sender.event.type != 0; }, 3000),
             "the acknowledgement never reached the sender");
    QCOMPARE(sender.event.op, NETSNMP_CALLBACK_OP_RECEIVED_MESSAGE);
    QCOMPARE(sender.event.type, SNMP_MSG_RESPONSE);
    QCOMPARE(sender.event.reqid, delivered.pdu.requestId);

    sender.Close();
}

void TestNetSnmpTrapReceive::v3InformDiscoversReceiverEngine()
{
    NetSnmpTrapReceiver receiver;
    int notifications = 0;
    QVERIFY(receiver.Listen({QStringLiteral("udp:0")}, TrapUsers(),
                            [&](const EngineNotification &, void *)
                            {
                                notifications++;
                            },
                            nullptr, nullptr));
    const auto ports = receiver.BoundPorts();
    QCOMPARE(ports.size(), 1);

    // RFC 5343 discovery probe: a noAuthNoPriv GET with an empty engine
    // identity and the reportable flag (implied by GET). The receiver must
    // answer with a REPORT carrying its engine ID and boots/time, without
    // delivering the probe as a notification. Built directly because
    // snmp_send on a normal v3 session runs the probe synchronously.
    WireEvent event;
    snmp_session probe;
    snmp_sess_init(&probe);
    probe.version = SNMP_VERSION_3;
    const QByteArray peer =
        QStringLiteral("127.0.0.1:%1").arg(ports.first()).toUtf8();
    probe.peername = DupCString(peer.constData());
    probe.securityName = DupCString("");
    probe.securityNameLen = 0;
    probe.securityLevel = SNMP_SEC_LEVEL_NOAUTH;
    probe.securityModel = SNMP_SEC_MODEL_USM;
    probe.contextName = DupCString("");
    probe.contextNameLen = 0;
    probe.timeout = 1000000L;
    probe.retries = 0;
    probe.callback = &WireCallback;
    probe.callback_magic = &event;

    snmp_session *session = snmp_open(&probe);
    free(probe.peername);
    free(probe.securityName);
    free(probe.contextName);
    QVERIFY(session);

    // Keep the raw probe asynchronous: snmp_open clears DONT_PROBE, and
    // without the flag snmp_send would block in usm_discover_engineid.
    session->flags |= SNMP_FLAGS_DONT_PROBE;

    snmp_pdu *pdu = snmp_pdu_create(SNMP_MSG_GET);
    QVERIFY(pdu);
    pdu->version = SNMP_VERSION_3;
    pdu->securityModel = SNMP_SEC_MODEL_USM;
    pdu->securityLevel = SNMP_SEC_LEVEL_NOAUTH;
    pdu->securityName = DupCString("");
    pdu->securityNameLen = 0;
    pdu->contextName = DupCString("");
    pdu->contextNameLen = 0;

    if (snmp_send(session, pdu) == 0)
    {
        const int err = session->s_snmp_errno;
        snmp_free_pdu(pdu);
        snmp_close(session);
        QFAIL(qPrintable(QStringLiteral("snmp_send failed: %1")
                             .arg(QString::fromLatin1(snmp_api_errstring(err)))));
    }

    QVERIFY2(PumpUntil([&] {
                 return event.type != 0 || session->securityEngineIDLen > 0;
             }, 3000),
             "the receiver did not answer the discovery probe with a REPORT");
    // net-snmp 5.9.5 reports the probe through RECEIVED_MESSAGE then
    // SEC_ERROR; Ubuntu 24.04's 5.9.3 stops after RECEIVED_MESSAGE.
    // Both classify the answer as a REPORT with the engine ID.
    QVERIFY(event.op == NETSNMP_CALLBACK_OP_RECEIVED_MESSAGE ||
            event.op == NETSNMP_CALLBACK_OP_SEC_ERROR);
    QCOMPARE(event.type, SNMP_MSG_REPORT);
    QCOMPARE(notifications, 0);
    QCOMPARE(QByteArray(reinterpret_cast<const char *>(
                            session->securityEngineID),
                        static_cast<int>(session->securityEngineIDLen)),
             QByteArrayLiteral("\xff\x78\x00\x00\x01\x02"
                               "\x03\x04\x05\x06"));

    snmp_close(session);
}

void TestNetSnmpTrapReceive::cleanupTestCase()
{
}

QTEST_MAIN(TestNetSnmpTrapReceive)
#include "tst_netsnmptrapreceive.moc"
