// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The SET value parser: text in, exact bytes out.
//
// The forms it must accept are the forms this application itself renders --
// "up (1)", "14d 06:56:07.89", "0x00a1ff", grouped digits -- plus the plain
// machine forms. Anything else gets a cause-first error naming the accepted
// forms, because a dialog that answers "invalid value" leaves the user
// guessing what would have been valid.

#include <QtTest>

#include "valueparser.h"

using namespace SnmpBValueParser;

namespace
{

class FakeType : public MibTypeInfo
{
public:
    QVector<MibNamedNumber> named;
    QVector<MibRange> ranges;
    QString name;

    MibBaseType BaseType() const override { return MibBaseType::Integer32; }
    QString Name() const override { return name; }
    bool IsImplicit() const override { return false; }
    QVector<MibRange> Ranges() const override { return ranges; }
    QVector<MibNamedNumber> NamedNumbers() const override { return named; }
    QString Format() const override { return QString(); }
    QString Units() const override { return QString(); }
};

FakeType EnumType(void)
{
    FakeType type;
    type.name = QStringLiteral("RowStatus");
    type.named = {
        {QStringLiteral("active"), 1},
        {QStringLiteral("notInService"), 2},
        {QStringLiteral("destroy"), 6},
        {QStringLiteral("down"), -1},
    };
    return type;
}

}  // namespace

class TestValueParser : public QObject
{
    Q_OBJECT

private slots:
    void emptyMeansTheZeroValue();
    void enumLabelWithNumber();
    void enumLabelAlone();
    void enumNumberAlone();
    void enumLabelWithWrongNumber();
    void enumUnknownLabelNamesTheValidOnes();
    void negativeEnumRoundTrips();
    void integerGroupedDigits();
    void integerRangeIsEnforced();
    void counterRejectsNegative();
    void counter64TakesTheFullRange();
    void timeTicksAcceptsItsOwnRendering();
    void timeTicksAcceptsShorterForms();
    void timeTicksRejectsProse();
    void octetsTakeTextAsUtf8();
    void octetsTakeHex();
    void octetsRejectOddHex();
    void bitsAcceptTheirNames();
    void bitsAcceptBitNumbers();
    void bitsRejectUnknownNames();
    void oidTakesDottedNumericOnly();
    void ipAddressTakesDottedQuad();
    void ipAddressTakesHexBytes();
};

void TestValueParser::emptyMeansTheZeroValue()
{
    // An empty field is an honest answer for every syntax: the caller sends
    // the type's zero value, which is what the old dialog did.
    for (Wire wire : {Wire::Integer32, Wire::Counter32, Wire::Gauge32,
                      Wire::Octets, Wire::Bits, Wire::Opaque, Wire::Oid,
                      Wire::Counter64, Wire::TimeTicks, Wire::IpAddress})
    {
        const Result result = Parse(wire, QStringLiteral("   "), nullptr);
        QCOMPARE(result.form, Result::Form::Empty);
        QVERIFY(result.error.isEmpty());
    }
}

void TestValueParser::enumLabelWithNumber()
{
    const FakeType type = EnumType();
    const Result result = Parse(Wire::Integer32,
                                QStringLiteral("active (1)"), &type);
    QCOMPARE(result.form, Result::Form::Integer);
    QCOMPARE(result.integer, 1);
    QVERIFY(result.error.isEmpty());
}

void TestValueParser::enumLabelAlone()
{
    const FakeType type = EnumType();
    const Result result = Parse(Wire::Integer32,
                                QStringLiteral("notInService"), &type);
    QCOMPARE(result.form, Result::Form::Integer);
    QCOMPARE(result.integer, 2);
}

void TestValueParser::enumNumberAlone()
{
    const FakeType type = EnumType();
    const Result result = Parse(Wire::Integer32, QStringLiteral("6"), &type);
    QCOMPARE(result.form, Result::Form::Integer);
    QCOMPARE(result.integer, 6);
}

void TestValueParser::enumLabelWithWrongNumber()
{
    const FakeType type = EnumType();
    const Result result = Parse(Wire::Integer32,
                                QStringLiteral("active (2)"), &type);
    QVERIFY(!result.error.isEmpty());
    // The sentence names the mistake and the way out.
    QVERIFY(result.error.contains(QStringLiteral("different values")));
}

void TestValueParser::enumUnknownLabelNamesTheValidOnes()
{
    const FakeType type = EnumType();
    const Result result = Parse(Wire::Integer32,
                                QStringLiteral("activate"), &type);
    QVERIFY(!result.error.isEmpty());
    QVERIFY(result.error.contains(QStringLiteral("active (1)")));
    QVERIFY(result.error.contains(QStringLiteral("destroy (6)")));
}

void TestValueParser::negativeEnumRoundTrips()
{
    // The formatter renders "down (-1)"; the parser must take it back.
    const FakeType type = EnumType();
    const Result result = Parse(Wire::Integer32,
                                QStringLiteral("down (-1)"), &type);
    QCOMPARE(result.form, Result::Form::Integer);
    QCOMPARE(result.integer, -1);
}

void TestValueParser::integerGroupedDigits()
{
    // The inspector shows grouped digits; a pasted group must parse.
    const Result result = Parse(Wire::Integer32,
                                QStringLiteral("-1 234 567"), nullptr);
    QCOMPARE(result.form, Result::Form::Integer);
    QCOMPARE(result.integer, -1234567);
}

void TestValueParser::integerRangeIsEnforced()
{
    FakeType type = EnumType();
    type.ranges = {{1, 6}};

    const Result good = Parse(Wire::Integer32, QStringLiteral("4"), &type);
    QCOMPARE(good.form, Result::Form::Integer);
    QCOMPARE(good.integer, 4);

    const Result bad = Parse(Wire::Integer32, QStringLiteral("9"), &type);
    QVERIFY(bad.error.contains(QStringLiteral("1..6")));
    QVERIFY(bad.error.contains(QStringLiteral("9 is outside")));
}

void TestValueParser::counterRejectsNegative()
{
    const Result result = Parse(Wire::Counter32,
                                QStringLiteral("-1"), nullptr);
    QVERIFY(!result.error.isEmpty());
    QVERIFY(result.error.contains(QStringLiteral("non-negative")));
}

void TestValueParser::counter64TakesTheFullRange()
{
    const Result good = Parse(Wire::Counter64,
                              QStringLiteral("18446744073709551615"),
                              nullptr);
    QCOMPARE(good.form, Result::Form::Unsigned);
    QCOMPARE(good.unsigned_, qulonglong(18446744073709551615ULL));

    // One digit more is not a number any type can carry.
    const Result bad = Parse(Wire::Counter64,
                             QStringLiteral("184467440737095516150"),
                             nullptr);
    QVERIFY(!bad.error.isEmpty());
    QVERIFY(bad.error.contains(QStringLiteral("64-bit")));
}

void TestValueParser::timeTicksAcceptsItsOwnRendering()
{
    // 14d 06:56:07.89 = 14 days 6:56:07.89 = 123 456 789 centiseconds.
    const Result result = Parse(Wire::TimeTicks,
                                QStringLiteral("14d 06:56:07.89"), nullptr);
    QCOMPARE(result.form, Result::Form::Unsigned);
    QCOMPARE(result.unsigned_, qulonglong(123456789));
}

void TestValueParser::timeTicksAcceptsShorterForms()
{
    QCOMPARE(Parse(Wire::TimeTicks, QStringLiteral("6:56:07.89"), nullptr)
                 .unsigned_,
             qulonglong(2496789));
    QCOMPARE(Parse(Wire::TimeTicks, QStringLiteral("56:07.89"), nullptr)
                 .unsigned_,
             qulonglong(336789));
    QCOMPARE(Parse(Wire::TimeTicks, QStringLiteral("7.8"), nullptr).unsigned_,
             qulonglong(780));
    // The raw scalar the result table shows is always accepted too.
    QCOMPARE(Parse(Wire::TimeTicks, QStringLiteral("123456789"), nullptr)
                 .unsigned_,
             qulonglong(123456789));
}

void TestValueParser::timeTicksRejectsProse()
{
    const Result result = Parse(Wire::TimeTicks,
                                QStringLiteral("about a week"), nullptr);
    QVERIFY(!result.error.isEmpty());
    QVERIFY(result.error.contains(QStringLiteral("14d 06:56:07.89")));
}

void TestValueParser::octetsTakeTextAsUtf8()
{
    const Result result = Parse(Wire::Octets,
                                QStringLiteral("lab-snmpd"), nullptr);
    QCOMPARE(result.form, Result::Form::Bytes);
    QCOMPARE(result.bytes, QByteArray("lab-snmpd"));
}

void TestValueParser::octetsTakeHex()
{
    const Result result = Parse(Wire::Octets,
                                QStringLiteral("0x00 a1 FF"), nullptr);
    QCOMPARE(result.form, Result::Form::Bytes);
    QCOMPARE(result.bytes, QByteArray::fromHex("00a1ff"));
}

void TestValueParser::octetsRejectOddHex()
{
    const Result result = Parse(Wire::Octets, QStringLiteral("0xa1f"), nullptr);
    QVERIFY(!result.error.isEmpty());
    QVERIFY(result.error.contains(QStringLiteral("even-length")));
}

void TestValueParser::bitsAcceptTheirNames()
{
    FakeType type;
    type.named = {{QStringLiteral("up"), 0}, {QStringLiteral("down"), 3}};

    const Result result = Parse(Wire::Bits,
                                QStringLiteral("up, down"), &type);
    QCOMPARE(result.form, Result::Form::Bytes);
    // Bit 0 is the top bit of the first octet, bit 3 the next of that octet.
    QCOMPARE(result.bytes, QByteArray("\x90", 1));
}

void TestValueParser::bitsAcceptBitNumbers()
{
    FakeType type;
    type.named = {{QStringLiteral("up"), 0}};

    const Result result = Parse(Wire::Bits, QStringLiteral("bit0 3"), &type);
    QCOMPARE(result.form, Result::Form::Bytes);
    QCOMPARE(result.bytes, QByteArray("\x90", 1));
}

void TestValueParser::bitsRejectUnknownNames()
{
    FakeType type;
    type.named = {{QStringLiteral("up"), 0}};

    const Result result = Parse(Wire::Bits, QStringLiteral("sideways"), &type);
    QVERIFY(!result.error.isEmpty());
    QVERIFY(result.error.contains(QStringLiteral("up")));
    QVERIFY(result.error.contains(QStringLiteral("sideways")));
}

void TestValueParser::oidTakesDottedNumericOnly()
{
    const Result good = Parse(Wire::Oid,
                              QStringLiteral("1.3.6.1.2.1.1.5.0"), nullptr);
    QCOMPARE(good.form, Result::Form::Text);
    QCOMPARE(good.text, QStringLiteral("1.3.6.1.2.1.1.5.0"));

    const Result bad = Parse(Wire::Oid, QStringLiteral("sysName.0"), nullptr);
    QVERIFY(!bad.error.isEmpty());
    QVERIFY(bad.error.contains(QStringLiteral("dotted and numeric")));
}

void TestValueParser::ipAddressTakesDottedQuad()
{
    const Result result = Parse(Wire::IpAddress,
                                QStringLiteral("10.23.23.19"), nullptr);
    QCOMPARE(result.form, Result::Form::Text);
    QCOMPARE(result.text, QStringLiteral("10.23.23.19"));
}

void TestValueParser::ipAddressTakesHexBytes()
{
    // Address() renders a non-quad byte string as hex; that form round-trips.
    const Result result = Parse(Wire::IpAddress,
                                QStringLiteral("0x0a171713"), nullptr);
    QCOMPARE(result.form, Result::Form::Bytes);
    QCOMPARE(result.bytes, QByteArray::fromHex("0a171713"));

    const Result bad = Parse(Wire::IpAddress,
                             QStringLiteral("300.1.1.1"), nullptr);
    QVERIFY(!bad.error.isEmpty());
    QVERIFY(bad.error.contains(QStringLiteral("dotted")));
}

QTEST_MAIN(TestValueParser)
#include "tst_valueparser.moc"
