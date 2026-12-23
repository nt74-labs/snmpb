// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder without sockets (agentsimulator.h): the RFC 3416
// semantics the application's own requests are tested against. If these
// are wrong, every fault test built on the tool measures a fiction.

#include <QtTest>

#include "agentsimresponder.h"

namespace sta = AgentSim;

namespace
{

// The RFC 2578 syntax tags (the seam's neutral tags; both engines'
// constants carry the same values).
constexpr int kInt = 0x02;
constexpr int kNull = 0x05;
constexpr int kNoSuchInstance = 0x81;
constexpr int kEndOfMibView = 0x82;

// A request PDU with one varbind naming `oid`.
SnmpB::EnginePdu Request(SnmpB::EnginePduType type, const char *oid)
{
    SnmpB::EnginePdu pdu;
    pdu.type = type;
    SnmpB::EngineVb vb;
    vb.oid = oid;
    pdu.vbs.push_back(vb);
    return pdu;
}

const char *kRow1Col1 = "1.3.6.1.4.1.4711.1.1.1";    // table, col 1, row 1
const char *kRow2Col1 = "1.3.6.1.4.1.4711.1.1.2";    // table, col 1, row 2

}  // namespace

class TestAgentSimulator : public QObject
{
    Q_OBJECT

private slots:
    void getAnswersTheExactInstance();
    void getNamesAMissingInstance();
    void getNextAnswersTheSuccessorUnderItsOwnName();
    void getNextAtTheEndSaysEndOfMibView();
    void getBulkRepeatsAndStops();
    void getBulkNonRepeatersAnswerOnce();
    void getBulkRepetitionsInterleave();
    void getBulkTotalCapBoundsTheResponse();
    void framingReassemblesSplitMessages();
    void framingRejectsGarbage();
    void theResponseEchoesTheRequestId();
    void v1GetMissingIsAPduLevelNoSuchName();
    void v1getNextPastEndIsNoSuchName();
    void setGetsNotWritable();
    void setUpdatesWritableObject();
    void responderReportsHookEvents();
    void setRejectsWrongType();
    void setUpdatesWritableTableCell();
};

void TestAgentSimulator::getAnswersTheExactInstance()
{
    const auto view = sta::BuildView(10);
    const auto response =
        sta::Respond(Request(SnmpB::EnginePduType::Get, kRow1Col1), view, 7);

    QCOMPARE(response.type, SnmpB::EnginePduType::Response);
    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.at(0).oid, QString(kRow1Col1));
    QCOMPARE(response.vbs.at(0).syntax, kInt);
    QCOMPARE(response.vbs.at(0).signedValue, qint64(1));
}

void TestAgentSimulator::getNamesAMissingInstance()
{
    // RFC 3416: a v2c GET reports a missing column per varbind, not a
    // PDU error.
    const auto view = sta::BuildView(10);
    const auto response = sta::Respond(
        Request(SnmpB::EnginePduType::Get, "1.3.6.1.4.1.4711.1.1.1.99"),
        view, 7);

    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.at(0).syntax, kNoSuchInstance);
}

void TestAgentSimulator::getNextAnswersTheSuccessorUnderItsOwnName()
{
    const auto view = sta::BuildView(10);
    // The successor of the last system scalar is the table's first cell.
    const auto response = sta::Respond(
        Request(SnmpB::EnginePduType::GetNext, "1.3.6.1.2.1.1.7.0"), view, 7);

    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.at(0).oid, QString(kRow1Col1));
    QCOMPARE(response.vbs.at(0).syntax, kInt);
}

void TestAgentSimulator::getNextAtTheEndSaysEndOfMibView()
{
    const auto view = sta::BuildView(10);
    const auto response = sta::Respond(
        Request(SnmpB::EnginePduType::GetNext, "1.3.6.1.4.1.4711.1.4.10"),
        view, 7);

    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.at(0).syntax, kEndOfMibView);
}

void TestAgentSimulator::getBulkRepeatsAndStops()
{
    // max-repetitions rides in the request's error-index (RFC 3416 s2).
    auto request = Request(SnmpB::EnginePduType::GetBulk, kRow1Col1);
    request.nonrepeaters = 0;
    request.maxrepetitions = 10;

    const auto view = sta::BuildView(2);   // table ends after row 2
    const auto response = sta::Respond(request, view, 7);

    // The repeater walks past the whole table (7 cells left after the
    // first row's first cell) and then says endOfMibView instead of
    // padding the round with filler.
    QCOMPARE(int(response.vbs.size()), 8);
    QCOMPARE(response.vbs.back().syntax, kEndOfMibView);
}

void TestAgentSimulator::getBulkNonRepeatersAnswerOnce()
{
    // Two non-repeaters answer one successor each; the repeater walks.
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetBulk;
    request.nonrepeaters = 1;
    request.maxrepetitions = 2;
    for (const char *oid : {"1.3.6.1.2.1.1.6.0",   // non-repeater
                            "1.3.6.1.2.1.1.1.0"})  // repeater
    {
        SnmpB::EngineVb vb;
        vb.oid = oid;
        request.vbs.push_back(vb);
    }

    const auto view = sta::BuildView(10);
    const auto response = sta::Respond(request, view, 7);

    QCOMPARE(int(response.vbs.size()), 3);
    // The non-repeater produced exactly one successor.
    QCOMPARE(response.vbs.at(0).oid, QStringLiteral("1.3.6.1.2.1.1.7.0"));
}

void TestAgentSimulator::getBulkRepetitionsInterleave()
{
    // RFC 3416 4.2.3: the rounds interleave the repeaters -- one successor
    // per live repeater per round -- instead of [all of column 1]
    // [all of column 2].
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetBulk;
    request.nonrepeaters = 0;
    request.maxrepetitions = 3;
    for (const char *oid : {kRow1Col1, kRow2Col1})
    {
        SnmpB::EngineVb vb;
        vb.oid = oid;
        request.vbs.push_back(vb);
    }

    const auto view = sta::BuildView(3);
    const auto response = sta::Respond(request, view, 7);

    // Round 1 answers .1.2 and .1.3, round 2 .1.3 and .2.1, round 3
    // .2.1 and .2.2: both repeaters advance every round.
    QCOMPARE(int(response.vbs.size()), 6);
    const char *expected[] = {
        "1.3.6.1.4.1.4711.1.1.2", "1.3.6.1.4.1.4711.1.1.3",
        "1.3.6.1.4.1.4711.1.1.3", "1.3.6.1.4.1.4711.1.2.1",
        "1.3.6.1.4.1.4711.1.2.1", "1.3.6.1.4.1.4711.1.2.2",
    };
    for (int z = 0; z < 6; z++)
        QCOMPARE(response.vbs.at(z).oid, QString(expected[z]));
}

void TestAgentSimulator::getBulkTotalCapBoundsTheResponse()
{
    // bulk_cap bounds the response's total varbinds, not each repeater's
    // share (net-snmp's maxGetbulkResponses is a total, too): two
    // repeaters with a cap of 6 answer 6 varbinds, not 12.
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::GetBulk;
    request.nonrepeaters = 0;
    request.maxrepetitions = 50;    // far more than the cap allows
    for (const char *oid : {kRow1Col1, "1.3.6.1.2.1.1.1.0"})
    {
        SnmpB::EngineVb vb;
        vb.oid = oid;
        request.vbs.push_back(vb);
    }

    const auto view = sta::BuildView(10);
    const auto response = sta::Respond(request, view, 7, /*bulk_cap*/ 6);

    QCOMPARE(int(response.vbs.size()), 6);
}

void TestAgentSimulator::theResponseEchoesTheRequestId()
{
    const auto view = sta::BuildView(10);
    auto request = Request(SnmpB::EnginePduType::Get, kRow2Col1);
    request.requestId = 4711;
    const auto response = sta::Respond(request, view, 7);
    QCOMPARE(response.requestId, 4711);
}

void TestAgentSimulator::v1GetMissingIsAPduLevelNoSuchName()
{
    // RFC 1157 4.1.2: v1 has no per-varbind exceptions. A missing object
    // is a PDU-level noSuchName with the 1-based index and the request's
    // varbinds mirrored with null values.
    const auto view = sta::BuildView(10);
    const auto response = sta::Respond(
        Request(SnmpB::EnginePduType::Get, "1.3.6.1.4.1.4711.1.1.1.99"),
        view, 7, 100, SnmpB::EngineVersion::V1);

    QCOMPARE(response.errorStatus, 2);      // noSuchName (RFC 1157)
    QCOMPARE(response.errorIndex, 1);
    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.at(0).syntax, kNull);
}

void TestAgentSimulator::v1getNextPastEndIsNoSuchName()
{
    // v1 has no endOfMibView: stepping past the view is noSuchName.
    const auto view = sta::BuildView(10);
    const auto response = sta::Respond(
        Request(SnmpB::EnginePduType::GetNext, "1.3.6.1.4.1.4711.1.4.10"),
        view, 7, 100, SnmpB::EngineVersion::V1);

    QCOMPARE(response.errorStatus, 2);      // noSuchName (RFC 1157)
    QCOMPARE(response.errorIndex, 1);
}

void TestAgentSimulator::setGetsNotWritable()
{
    // A read-only agent answers SET with notWritable (RFC 3416 s3;
    // net-snmp's read_only helper does the same) instead of leaving the
    // client in a timeout.
    const auto view = sta::BuildView(10);
    const auto response =
        sta::Respond(Request(SnmpB::EnginePduType::Set, kRow1Col1), view, 7);

    QCOMPARE(response.type, SnmpB::EnginePduType::Response);
    QCOMPARE(response.errorStatus, 6);      // notWritable (RFC 3416)
    QCOMPARE(response.errorIndex, 1);
}

void TestAgentSimulator::setUpdatesWritableObject()
{
    QVector<sta::ViewEntry> view = sta::BuildView(10);
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::Set;
    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.6.0");
    vb.syntax = 0x04;
    vb.bytes = QByteArray("rack 7");
    request.vbs.push_back(vb);

    const auto response = sta::RespondWritable(request, view, 7);
    QCOMPARE(response.type, SnmpB::EnginePduType::Response);
    QCOMPARE(response.errorStatus, 0);
    QCOMPARE(response.errorIndex, 0);
    QCOMPARE(int(response.vbs.size()), 1);
    QCOMPARE(response.vbs.at(0).bytes, QByteArray("rack 7"));

    const auto get = sta::Respond(
        Request(SnmpB::EnginePduType::Get, "1.3.6.1.2.1.1.6.0"), view, 7);
    QCOMPARE(get.vbs.at(0).bytes, QByteArray("rack 7"));
}

void TestAgentSimulator::setRejectsWrongType()
{
    QVector<sta::ViewEntry> view = sta::BuildView(10);
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::Set;
    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.6.0");
    vb.syntax = 0x02;
    vb.signedValue = 5;
    request.vbs.push_back(vb);

    const auto response = sta::RespondWritable(request, view, 7);
    QCOMPARE(response.errorStatus, 7);     // wrongType
    QCOMPARE(response.errorIndex, 1);

    const auto get = sta::Respond(
        Request(SnmpB::EnginePduType::Get, "1.3.6.1.2.1.1.6.0"), view, 7);
    QCOMPARE(get.vbs.at(0).bytes, QByteArray("the lab"));
}

void TestAgentSimulator::responderReportsHookEvents()
{
    QVector<sta::ViewEntry> view = sta::BuildView(10);
    sta::HookEvent hook = sta::HookEvent::None;

    sta::RespondWritable(Request(SnmpB::EnginePduType::Get, kRow1Col1),
                         view, 7, 100, SnmpB::EngineVersion::V2c, &hook);
    QCOMPARE(int(hook), int(sta::HookEvent::Get));

    hook = sta::HookEvent::Get;
    sta::RespondWritable(
        Request(SnmpB::EnginePduType::Get,
                "1.3.6.1.4.1.4711.1.1.1.99"),
        view, 7, 100, SnmpB::EngineVersion::V2c, &hook);
    QCOMPARE(int(hook), int(sta::HookEvent::None));

    hook = sta::HookEvent::Get;
    sta::RespondWritable(Request(SnmpB::EnginePduType::GetNext, kRow1Col1),
                         view, 7, 100, SnmpB::EngineVersion::V2c, &hook);
    QCOMPARE(int(hook), int(sta::HookEvent::None));

    hook = sta::HookEvent::None;
    SnmpB::EnginePdu set;
    set.type = SnmpB::EnginePduType::Set;
    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.6.0");
    vb.syntax = 0x04;
    vb.bytes = QByteArray("rack 7");
    set.vbs.push_back(vb);
    sta::RespondWritable(set, view, 7, 100, SnmpB::EngineVersion::V2c,
                         &hook);
    QCOMPARE(int(hook), int(sta::HookEvent::Set));

    hook = sta::HookEvent::Set;
    SnmpB::EnginePdu bad = Request(SnmpB::EnginePduType::Set, kRow1Col1);
    sta::RespondWritable(bad, view, 7, 100, SnmpB::EngineVersion::V2c,
                         &hook);
    QCOMPARE(int(hook), int(sta::HookEvent::None));
}


void TestAgentSimulator::framingReassemblesSplitMessages()
{
    // A complete message fed byte by byte stays NeedMore until the last
    // byte, then peels off exactly one message and leaves the buffer
    // empty. BER: 30 05 04 03 'abc' = SEQUENCE, length 5, OCTET STRING
    // of 3 bytes.
    const char raw[] = {'\x30', '\x05', '\x04', '\x03', 'a', 'b', 'c'};
    const QByteArray full(raw, int(sizeof(raw)));
    QByteArray buf, message;
    for (int i = 0; i < full.size() - 1; i++)
    {
        buf += full[i];
        QCOMPARE(int(sta::NextTcpMessage(buf, &message)),
                 int(sta::Frame::NeedMore));
    }
    buf += full[full.size() - 1];
    QCOMPARE(int(sta::NextTcpMessage(buf, &message)),
             int(sta::Frame::Message));
    QCOMPARE(message, full);
    QVERIFY(buf.isEmpty());
    QCOMPARE(int(sta::NextTcpMessage(buf, &message)),
             int(sta::Frame::NeedMore));
}

void TestAgentSimulator::framingRejectsGarbage()
{
    QByteArray buf, message;
    sta::FrameError error = sta::FrameError::None;

    // Indefinite length (0x80): not valid in SNMP.
    const char indef[] = {'\x30', '\x80', '\x01', '\x02'};
    buf = QByteArray(indef, int(sizeof(indef)));
    QCOMPARE(int(sta::NextTcpMessage(buf, &message, &error)),
             int(sta::Frame::Fatal));
    QCOMPARE(int(error), int(sta::FrameError::BadHeader));

    // Five length octets cannot encode a legal datagram either.
    const char long5[] = {'\x30', '\x85', '\x01', '\x02',
                          '\x03', '\x04', '\x05', '\x06'};
    buf = QByteArray(long5, int(sizeof(long5)));
    QCOMPARE(int(sta::NextTcpMessage(buf, &message, &error)),
             int(sta::Frame::Fatal));
    QCOMPARE(int(error), int(sta::FrameError::BadHeader));

    // Wrong tag: the first byte must be SEQUENCE (0x30).
    const char wrongtag[] = {'\x31', '\x03', '\x04', '\x01', 'a'};
    buf = QByteArray(wrongtag, int(sizeof(wrongtag)));
    QCOMPARE(int(sta::NextTcpMessage(buf, &message, &error)),
             int(sta::Frame::Fatal));
    QCOMPARE(int(error), int(sta::FrameError::NotSnmp));

    // A declared length over 65535 -- more than a UDP datagram could
    // even carry -- is a framing attack, and the int arithmetic it fed
    // used to reinterpret 2 GiB as a negative length.
    const char huge[] = {'\x30', '\x84', '\x80', '\x00',
                         '\x00', '\x00', '\x01', '\x02'};
    buf = QByteArray(huge, int(sizeof(huge)));
    QCOMPARE(int(sta::NextTcpMessage(buf, &message, &error)),
             int(sta::Frame::Fatal));
    QCOMPARE(int(error), int(sta::FrameError::NotSnmp));
}

void TestAgentSimulator::setUpdatesWritableTableCell()
{
    QVector<sta::ViewEntry> view = sta::BuildView(3);
    const QString cellOid = QStringLiteral("1.3.6.1.4.1.4711.1.2.1");
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::Set;
    SnmpB::EngineVb vb;
    vb.oid = cellOid;
    vb.syntax = 0x04;
    vb.bytes = QByteArray("edited cell");
    request.vbs.push_back(vb);

    sta::HookEvent hook = sta::HookEvent::None;
    const auto response = sta::RespondWritable(
        request, view, 7, 100, SnmpB::EngineVersion::V2c, &hook);
    QCOMPARE(response.errorStatus, 0);
    QCOMPARE(response.errorIndex, 0);
    QCOMPARE(int(hook), int(sta::HookEvent::Set));
    QCOMPARE(response.vbs.at(0).bytes, QByteArray("edited cell"));

    const auto get = sta::Respond(
        Request(SnmpB::EnginePduType::Get, cellOid.toLatin1().constData()),
        view, 7);
    QCOMPARE(get.vbs.at(0).bytes, QByteArray("edited cell"));

    SnmpB::EnginePdu readonly;
    readonly.type = SnmpB::EnginePduType::Set;
    SnmpB::EngineVb ro;
    ro.oid = QStringLiteral("1.3.6.1.4.1.4711.1.4.1");
    ro.syntax = 0x46;
    ro.unsignedValue = 5;
    readonly.vbs.push_back(ro);
    const auto refused = sta::RespondWritable(readonly, view, 7);
    QCOMPARE(refused.errorStatus, 6);
}

QTEST_MAIN(TestAgentSimulator)
#include "tst_agentsimulator.moc"
