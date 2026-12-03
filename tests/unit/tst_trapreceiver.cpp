// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The notification receiver is exercised by doing what a real sender does:
// put a datagram on a socket and check what comes out the other side. No
// agent, no MIB tree, no GUI. (Why the receiver needs its own sockets:
// see app/trapreceiver.h.)
//
// What is *not* covered here, on purpose: v3 authentication and privacy. Those
// live in snmp++ and are measured end to end against a real agent (see the
// 36-cell USM matrix); re-testing USM with a hand-built v3 message would test
// the test.

#include <QtTest>

#include <QElapsedTimer>
#include <QThread>
#include <QUdpSocket>

#include <cstring>

#include <snmp_pp/mp_v3.h>
#include <snmp_pp/snmp_pp.h>
#include <snmp_pp/snmpmsg.h>

#include "trapreceiver.h"

#ifdef SNMP_PP_NAMESPACE
using namespace Snmp_pp;
#endif

namespace
{

struct Counters
{
    int notifications = 0;
    int rejections = 0;
    int lastVersion = 0;
    int lastVbCount = 0;
    QString lastCommunity;
};

void onNotify(void *context, SnmpSocket, Pdu &pdu, SnmpTarget &target)
{
    Counters *counters = static_cast<Counters *>(context);
    if (!counters)
        return;
    ++counters->notifications;
    counters->lastVersion = target.get_version();
    counters->lastVbCount = pdu.get_vb_count();
    if (target.get_type() == SnmpTarget::type_ctarget)
        counters->lastCommunity =
            QString::fromLatin1(((CTarget &)target).get_readcommunity());
}

void onReject(void *context, int, const UdpAddress &)
{
    Counters *counters = static_cast<Counters *>(context);
    if (counters)
        ++counters->rejections;
}

// A v2c notification as it goes on the wire: two mandatory varbinds.
bool EncodeTrap(unsigned char *buffer, unsigned long &length)
{
    Pdu pdu;
    pdu.set_type(sNMP_PDU_TRAP);

    Vb uptime;
    uptime.set_oid("1.3.6.1.2.1.1.3.0");
    uptime.set_value(TimeTicks(1234));

    Vb trapoid;
    trapoid.set_oid("1.3.6.1.6.3.1.1.4.1.0");
    trapoid.set_value(Oid("1.3.6.1.6.3.1.1.5.1"));   // coldStart

    Vb name;
    name.set_oid("1.3.6.1.2.1.1.5.0");
    name.set_value("snmptrap-test");

    pdu += uptime;
    pdu += trapoid;
    pdu += name;

    SnmpMessage message;
    if (message.load(pdu, OctetStr("public"), version2c) != SNMP_CLASS_SUCCESS)
        return false;

    length = message.len();
    std::memcpy(buffer, message.data(), length);
    return true;
}

} // namespace

class TestTrapReceiver : public QObject
{
    Q_OBJECT

private:
    // Port 0: the receiver binds an ephemeral port, so the test never
    // needs privileges, never collides with a real agent on 162, and
    // cannot collide with itself when two suites run side by side. The
    // bound port is read back from the receiver.
    static int boundPort;

private slots:
    void initTestCase();
    void cleanupTestCase();

    void receivesV2cTrap();
    void rejectsUndecodableDatagram();
    void doesNotCrashWithoutNotifyCallback();

private:
    bool Send(const unsigned char *data, unsigned long length);
    static QVector<UdpAddress> ListenAddress();
    static bool PumpUntil(int &counter, int milliseconds = 3000);

    Snmp *snmp_ = nullptr;
};

int TestTrapReceiver::boundPort = 0;

// The bound port of this test's own receiver: every Start() binds a fresh
// ephemeral port, so the sender must read the current one back each time.
static int BoundPort(const TrapReceiver &receiver)
{
    const QString where = receiver.Describe();
    return where.startsWith(QStringLiteral("udp:"))
        ? where.mid(where.indexOf(QLatin1Char(':')) + 1).toInt()
        : 0;
}

QVector<UdpAddress> TestTrapReceiver::ListenAddress()
{
    UdpAddress address("127.0.0.1");
    address.set_port(0);
    return { address };
}

// The notifier is what delivers a datagram, so the event loop has to run. This
// is the same pump the GUI uses, minus the widgets.
bool TestTrapReceiver::PumpUntil(int &counter, int milliseconds)
{
    QElapsedTimer timer;
    timer.start();
    while (counter == 0 && timer.elapsed() < milliseconds) {
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        QThread::msleep(5);
    }
    return counter > 0;
}

void TestTrapReceiver::initTestCase()
{
    Snmp::socket_startup();

    int status = SNMP_CLASS_SUCCESS;
    snmp_ = new Snmp(status, UdpAddress("127.0.0.1"));
    QVERIFY2(status == SNMP_CLASS_SUCCESS, Snmp::error_msg(status));
}

void TestTrapReceiver::cleanupTestCase()
{
    delete snmp_;
    Snmp::socket_cleanup();
}

bool TestTrapReceiver::Send(const unsigned char *data, unsigned long length)
{
    QUdpSocket sender;
    const qint64 sent = sender.writeDatagram(
        reinterpret_cast<const char *>(data), static_cast<qint64>(length),
        QHostAddress::LocalHost, boundPort);
    if (sent != qint64(length)) {
        qWarning("send failed: %lld of %lu bytes, socket error %d",
                 static_cast<long long>(sent), length,
                 static_cast<int>(sender.error()));
        return false;
    }
    return true;
}

void TestTrapReceiver::receivesV2cTrap()
{
    Counters counters;
    TrapReceiver receiver(snmp_);
    receiver.SetCallbacks(&onNotify, &onReject, &counters);

    QString error;
    QVERIFY2(receiver.Start(ListenAddress(), &error), qPrintable(error));
    boundPort = BoundPort(receiver);
    QVERIFY2(boundPort > 0, qPrintable(receiver.Describe()));

    unsigned char datagram[MAX_SNMP_PACKET + 1];
    unsigned long length = 0;
    QVERIFY(EncodeTrap(datagram, length));
    QVERIFY(Send(datagram, length));

    QVERIFY(PumpUntil(counters.notifications));

    QCOMPARE(counters.notifications, 1);
    QCOMPARE(counters.rejections, 0);
    QCOMPARE(counters.lastVersion, static_cast<int>(version2c));
    QCOMPARE(counters.lastVbCount, 3);
    QCOMPARE(counters.lastCommunity, QStringLiteral("public"));

    receiver.Stop();
    QVERIFY(!receiver.IsRunning());
}

void TestTrapReceiver::rejectsUndecodableDatagram()
{
    Counters counters;
    TrapReceiver receiver(snmp_);
    receiver.SetCallbacks(&onNotify, &onReject, &counters);

    QString error;
    QVERIFY2(receiver.Start(ListenAddress(), &error), qPrintable(error));
    boundPort = BoundPort(receiver);
    QVERIFY2(boundPort > 0, qPrintable(receiver.Describe()));

    const QByteArray garbage("this is not an SNMP message");
    QVERIFY(Send(reinterpret_cast<const unsigned char *>(garbage.constData()),
                 static_cast<unsigned long>(garbage.size())));

    QVERIFY(PumpUntil(counters.rejections));

    // A message that arrives and cannot be read is reported, not swallowed:
    // "nothing arrives" and "arrives and is rejected" must not look alike.
    QCOMPARE(counters.rejections, 1);
    QCOMPARE(counters.notifications, 0);
}

void TestTrapReceiver::doesNotCrashWithoutNotifyCallback()
{
    Counters counters;
    TrapReceiver receiver(snmp_);
    // Only a reject callback: a caller that does not want notifications must
    // not crash on one.
    receiver.SetCallbacks(nullptr, &onReject, &counters);

    QString error;
    QVERIFY2(receiver.Start(ListenAddress(), &error), qPrintable(error));
    boundPort = BoundPort(receiver);
    QVERIFY2(boundPort > 0, qPrintable(receiver.Describe()));

    unsigned char datagram[MAX_SNMP_PACKET + 1];
    unsigned long length = 0;
    QVERIFY(EncodeTrap(datagram, length));
    QVERIFY(Send(datagram, length));

    // Give the notifier a chance to run; the assertion is that we are still
    // alive and the datagram was consumed normally.
    QElapsedTimer timer;
    timer.start();
    while (timer.elapsed() < 300) {
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        QThread::msleep(5);
    }

    QCOMPARE(counters.notifications, 0);
    QCOMPARE(counters.rejections, 0);
}

QTEST_GUILESS_MAIN(TestTrapReceiver)
#include "tst_trapreceiver.moc"
