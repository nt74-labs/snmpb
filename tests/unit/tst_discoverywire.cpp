// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Discovery wire unit tests: the RFC 3414 v3 discovery probe layout,
// msgID/request-id correlation, and parsing of a noAuthNoPriv Report.

#include <QtTest>

#include "discoverywire.h"
#include "netsnmp_runtime.h"

namespace
{

QByteArray BerLength(size_t length)
{
    if (length < 0x80)
        return QByteArray(1, char(length));
    QByteArray out;
    size_t n = length;
    while (n) {
        out.prepend(char(n & 0xff));
        n >>= 8;
    }
    QByteArray prefix(1, char(0x80 | out.size()));
    return prefix + out;
}

QByteArray Tlv(char tag, const QByteArray &value)
{
    return QByteArray(1, tag) + BerLength(size_t(value.size())) + value;
}

QByteArray Integer(quint32 value)
{
    QByteArray bytes;
    do {
        bytes.prepend(char(value & 0xff));
        value >>= 8;
    } while (value);
    if (bytes.at(0) & 0x80)
        bytes.prepend(char(0));
    return Tlv(0x02, bytes);
}

QByteArray Octet(const QByteArray &value)
{
    return Tlv(0x04, value);
}

QByteArray Sequence(const QByteArray &value)
{
    return Tlv(0x30, value);
}

QByteArray V3Report(quint32 requestId, quint32 messageId,
                    const QByteArray &engineId, quint32 boots,
                    quint32 time)
{
    const QByteArray unknownEngineOid =
        QByteArray::fromHex("2b060106030f01010400");
    const QByteArray varbind = Sequence(
        Tlv(0x06, unknownEngineOid) + Tlv(0x41, QByteArray(1, char(1))));
    const QByteArray reportPdu = Tlv(
        char(0xa8), Integer(requestId) + Integer(0) + Integer(0) +
                  Sequence(varbind));
    const QByteArray scoped = Sequence(
        Octet(engineId) + Octet(QByteArray()) + reportPdu);
    const QByteArray header = Sequence(
        Integer(messageId) + Integer(4096) +
        Tlv(0x04, QByteArray(1, char(0))) + Integer(3));
    const QByteArray usm = Sequence(
        Octet(engineId) + Integer(boots) + Integer(time) +
        Octet(QByteArray()) + Octet(QByteArray()) + Octet(QByteArray()));
    return Sequence(Integer(3) + header + Octet(usm) + scoped);
}

} // namespace

class TestDiscoveryWire : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void v3ProbeLayoutAndUniqueIds();
    void rejectsInvalidRequestId();
    void parsesV3DiscoveryReportEvenWhenUsmRefuses();
    void rejectsNonReplyDatagram();
};

void TestDiscoveryWire::initTestCase()
{
    NetSnmpRuntime::Init();
}

void TestDiscoveryWire::v3ProbeLayoutAndUniqueIds()
{
    DiscoveryWire::Probe probe;
    probe.version = 3;
    probe.probeOnly = true;

    QByteArray first;
    QVERIFY(DiscoveryWire::BuildMessage(probe, 42, &first));
    QCOMPARE(first.size(), 60);
    QCOMPARE(quint8(first.at(0)), quint8(0x30));
    // Version 3, msgFlags 0x04 reportable, securityModel 3 USM.
    QCOMPARE(quint8(first.at(4)), quint8(3));
    QCOMPARE(quint8(first.at(18)), quint8(0x04));
    QCOMPARE(quint8(first.at(21)), quint8(3));
    // No engine ID, no user name, no context, empty varbind list.
    QCOMPARE(quint8(first.at(26)), quint8(0x04));
    QCOMPARE(quint8(first.at(27)), quint8(0x00));
    QCOMPARE(quint8(first.at(34)), quint8(0x04));
    QCOMPARE(quint8(first.at(35)), quint8(0x00));
    QCOMPARE(quint8(first.at(58)), quint8(0x30));
    QCOMPARE(quint8(first.at(59)), quint8(0x00));
    // msgID low bytes and request-id carry the same request id.
    QCOMPARE(quint8(first.at(10)), quint8(0));
    QCOMPARE(quint8(first.at(11)), quint8(42));
    QCOMPARE(quint8(first.at(50)), quint8(0));
    QCOMPARE(quint8(first.at(51)), quint8(42));
    QCOMPARE(DiscoveryWire::V3MessageIdForRequest(42), 0x01002au);

    QByteArray second;
    QVERIFY(DiscoveryWire::BuildMessage(probe, 43, &second));
    QCOMPARE(quint8(second.at(11)), quint8(43));
    QCOMPARE(quint8(second.at(51)), quint8(43));
}

void TestDiscoveryWire::rejectsInvalidRequestId()
{
    DiscoveryWire::Probe probe;
    probe.version = 3;
    probe.probeOnly = true;
    QByteArray out;
    QVERIFY(!DiscoveryWire::BuildMessage(probe, 0, &out));
    QVERIFY(!DiscoveryWire::BuildMessage(probe, 0x8000, &out));
}

void TestDiscoveryWire::parsesV3DiscoveryReportEvenWhenUsmRefuses()
{
    const QByteArray engineId =
        QByteArray::fromHex("80001f888001020304");
    const QByteArray report =
        V3Report(42, DiscoveryWire::V3MessageIdForRequest(42), engineId, 1,
                 123);

    DiscoveryWire::Reply reply;
    QVERIFY(DiscoveryWire::ParseReply(report, &reply));
    QCOMPARE(reply.version, 3);
    QVERIFY(reply.report);
    QCOMPARE(reply.engineId, engineId);
    QCOMPARE(reply.engineBoots, quint32(1));
    QCOMPARE(reply.engineTime, quint32(123));
    QCOMPARE(reply.requestId, qint32(42));
    QCOMPARE(reply.messageId, DiscoveryWire::V3MessageIdForRequest(42));
    QCOMPARE(reply.reportOid,
             QStringLiteral("1.3.6.1.6.3.15.1.1.4.0"));
}

void TestDiscoveryWire::rejectsNonReplyDatagram()
{
    DiscoveryWire::Probe probe;
    probe.version = 3;
    probe.probeOnly = true;
    QByteArray out;
    QVERIFY(DiscoveryWire::BuildMessage(probe, 7, &out));

    DiscoveryWire::Reply reply;
    QVERIFY(!DiscoveryWire::ParseReply(out, &reply));
    QVERIFY(!DiscoveryWire::ParseReply(QByteArray("trojan"), &reply));
}

QTEST_GUILESS_MAIN(TestDiscoveryWire)
#include "tst_discoverywire.moc"
