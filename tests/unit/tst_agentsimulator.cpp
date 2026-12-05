// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder without sockets (agentsimulator.h): the RFC 3416
// semantics the application's own requests are tested against. If these
// are wrong, every fault test built on the tool measures a fiction.

#include <QtTest>

#include <snmp_pp/snmp_pp.h>

#include "agentsimresponder.h"

namespace sta = AgentSim;

namespace
{

// A request PDU with one varbind naming `oid`.
Pdu Request(int type, const char *oid)
{
    Pdu pdu;
    pdu.set_type(type);
    Vb vb{Oid(oid)};    // braces: Vb vb(Oid(oid)) parses as a function
    pdu += vb;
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
};

void TestAgentSimulator::getAnswersTheExactInstance()
{
    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(Request(sNMP_PDU_GET, kRow1Col1), view, 7);

    QCOMPARE(response.get_type(), sNMP_PDU_RESPONSE);
    QCOMPARE(response.get_vb_count(), 1);
    Vb vb;
    response.get_vb(vb, 0);
    Oid answered;
    vb.get_oid(answered);
    QCOMPARE(answered, Oid(kRow1Col1));
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_INT32);
    long value = 0;
    vb.get_value(value);
    QCOMPARE(value, 1L);
}

void TestAgentSimulator::getNamesAMissingInstance()
{
    // RFC 3416: a v2c GET reports a missing column per varbind, not a
    // PDU error.
    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(
        Request(sNMP_PDU_GET, "1.3.6.1.4.1.4711.1.1.1.99"), view, 7);

    QCOMPARE(response.get_vb_count(), 1);
    Vb vb;
    response.get_vb(vb, 0);
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_NOSUCHINSTANCE);
}

void TestAgentSimulator::getNextAnswersTheSuccessorUnderItsOwnName()
{
    const auto view = sta::BuildView(10);
    // The successor of the last system scalar is the table's first cell.
    Pdu response = sta::Respond(
        Request(sNMP_PDU_GETNEXT, "1.3.6.1.2.1.1.7.0"), view, 7);

    QCOMPARE(response.get_vb_count(), 1);
    Vb vb;
    response.get_vb(vb, 0);
    Oid answered;
    vb.get_oid(answered);
    QCOMPARE(answered, Oid(kRow1Col1));
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_INT32);
}

void TestAgentSimulator::getNextAtTheEndSaysEndOfMibView()
{
    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(
        Request(sNMP_PDU_GETNEXT, "1.3.6.1.4.1.4711.1.4.10"), view, 7);

    QCOMPARE(response.get_vb_count(), 1);
    Vb vb;
    response.get_vb(vb, 0);
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_ENDOFMIBVIEW);
}

void TestAgentSimulator::getBulkRepeatsAndStops()
{
    // max-repetitions rides in the request's error-index (RFC 3416 s2).
    Pdu request = Request(sNMP_PDU_GETBULK, kRow1Col1);
    request.set_error_status(0);    // non-repeaters
    request.set_error_index(10);    // max-repetitions

    const auto view = sta::BuildView(2);   // table ends after row 2
    Pdu response = sta::Respond(request, view, 7);

    // The repeater walks past the whole table (7 cells left after the
    // first row's first cell) and then says endOfMibView instead of
    // padding the round with filler.
    QCOMPARE(response.get_vb_count(), 8);
    Vb last;
    response.get_vb(last, response.get_vb_count() - 1);
    QCOMPARE(last.get_syntax(), sNMP_SYNTAX_ENDOFMIBVIEW);
}

void TestAgentSimulator::getBulkNonRepeatersAnswerOnce()
{
    // Two non-repeaters answer one successor each; the repeater walks.
    Pdu request;
    request.set_type(sNMP_PDU_GETBULK);
    request.set_error_status(1);    // non-repeaters
    request.set_error_index(2);     // max-repetitions
    request += Vb(Oid("1.3.6.1.2.1.1.6.0"));   // non-repeater
    request += Vb(Oid("1.3.6.1.2.1.1.1.0"));   // repeater

    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(request, view, 7);

    QCOMPARE(response.get_vb_count(), 3);
    Vb vb;
    response.get_vb(vb, 0);
    Oid answered;
    vb.get_oid(answered);
    // The non-repeater produced exactly one successor.
    QCOMPARE(answered, Oid("1.3.6.1.2.1.1.7.0"));
}

void TestAgentSimulator::getBulkRepetitionsInterleave()
{
    // RFC 3416 4.2.3: the rounds interleave the repeaters -- one successor
    // per live repeater per round -- instead of [all of column 1]
    // [all of column 2].
    Pdu request;
    request.set_type(sNMP_PDU_GETBULK);
    request.set_error_status(0);    // non-repeaters
    request.set_error_index(3);     // max-repetitions
    request += Vb(Oid(kRow1Col1));  // repeater 1: table row 1, col 1
    request += Vb(Oid(kRow2Col1));  // repeater 2: table row 2, col 1

    const auto view = sta::BuildView(3);
    Pdu response = sta::Respond(request, view, 7);

    // Round 1 answers .1.2 and .1.3, round 2 .1.3 and .2.1, round 3
    // .2.1 and .2.2: both repeaters advance every round.
    QCOMPARE(response.get_vb_count(), 6);
    const char *expected[] = {
        "1.3.6.1.4.1.4711.1.1.2", "1.3.6.1.4.1.4711.1.1.3",
        "1.3.6.1.4.1.4711.1.1.3", "1.3.6.1.4.1.4711.1.2.1",
        "1.3.6.1.4.1.4711.1.2.1", "1.3.6.1.4.1.4711.1.2.2",
    };
    for (int z = 0; z < 6; z++)
    {
        Vb vb;
        response.get_vb(vb, z);
        Oid answered;
        vb.get_oid(answered);
        QCOMPARE(answered, Oid(expected[z]));
    }
}

void TestAgentSimulator::getBulkTotalCapBoundsTheResponse()
{
    // bulk_cap bounds the response's total varbinds, not each repeater's
    // share (net-snmp's maxGetbulkResponses is a total, too): two
    // repeaters with a cap of 6 answer 6 varbinds, not 12.
    Pdu request;
    request.set_type(sNMP_PDU_GETBULK);
    request.set_error_status(0);
    request.set_error_index(50);    // far more than the cap allows
    request += Vb(Oid(kRow1Col1));
    request += Vb(Oid("1.3.6.1.2.1.1.1.0"));    // repeater 2 from sysDescr

    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(request, view, 7, /*bulk_cap*/ 6);

    QCOMPARE(response.get_vb_count(), 6);
}

void TestAgentSimulator::theResponseEchoesTheRequestId()
{
    const auto view = sta::BuildView(10);
    Pdu request = Request(sNMP_PDU_GET, kRow2Col1);
    request.set_request_id(4711);
    Pdu response = sta::Respond(request, view, 7);
    QCOMPARE(response.get_request_id(), 4711ul);
}

void TestAgentSimulator::v1GetMissingIsAPduLevelNoSuchName()
{
    // RFC 1157 4.1.2: v1 has no per-varbind exceptions. A missing object
    // is a PDU-level noSuchName with the 1-based index and the request's
    // varbinds mirrored with null values.
    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(
        Request(sNMP_PDU_GET, "1.3.6.1.4.1.4711.1.1.1.99"), view, 7,
        100, version1);

    QCOMPARE(response.get_error_status(), SNMP_ERROR_NO_SUCH_NAME);
    QCOMPARE(response.get_error_index(), 1);
    QCOMPARE(response.get_vb_count(), 1);
    Vb vb;
    response.get_vb(vb, 0);
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_NULL);
}

void TestAgentSimulator::v1getNextPastEndIsNoSuchName()
{
    // v1 has no endOfMibView: stepping past the view is noSuchName.
    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(
        Request(sNMP_PDU_GETNEXT, "1.3.6.1.4.1.4711.1.4.10"), view, 7,
        100, version1);

    QCOMPARE(response.get_error_status(), SNMP_ERROR_NO_SUCH_NAME);
    QCOMPARE(response.get_error_index(), 1);
}

void TestAgentSimulator::setGetsNotWritable()
{
    // A read-only agent answers SET with notWritable (RFC 3416 s3;
    // net-snmp's read_only helper does the same) instead of leaving the
    // client in a timeout.
    const auto view = sta::BuildView(10);
    Pdu response = sta::Respond(
        Request(sNMP_PDU_SET, kRow1Col1), view, 7);

    QCOMPARE(response.get_type(), sNMP_PDU_RESPONSE);
    QCOMPARE(response.get_error_status(), SNMP_ERROR_NOT_WRITEABLE);
    QCOMPARE(response.get_error_index(), 1);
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

QTEST_MAIN(TestAgentSimulator)
#include "tst_agentsimulator.moc"
