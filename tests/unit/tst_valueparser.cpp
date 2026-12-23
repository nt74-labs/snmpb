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
    QString format;

    MibBaseType BaseType() const override { return MibBaseType::Integer32; }
    QString Name() const override { return name; }
    bool IsImplicit() const override { return false; }
    QVector<MibRange> Ranges() const override { return ranges; }
    QVector<MibNamedNumber> NamedNumbers() const override { return named; }
    QString Format() const override { return format; }
    QString Units() const override { return QString(); }
};

FakeType EnumType()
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
    void integer32RejectsBeyondTheWire();
    void counter32RejectsBeyondTheWire();
    void gauge32RejectsBeyondTheWire();
    void timeTicksRejectsBeyondTheWire();
    void counterRejectsNegative();
    void counter64TakesTheFullRange();
    void timeTicksAcceptsItsOwnRendering();
    void timeTicksAcceptsShorterForms();
    void timeTicksRejectsProse();
    void octetsTakeTextAsUtf8();
    void octetsTakeHex();
    void octetsRejectOddHex();
    void octetsRejectDisplayHintText();
    void bitsAcceptTheirNames();
    void bitsAcceptBitNumbers();
    void bitsAcceptBracedSet();
    void bitsRejectUnknownNames();
    void bitsRejectHugeBitNumbers();
    void oidTakesDottedNumericOnly();
    void validateOidAcceptsRegistryShapes();
    void validateOidNamesTheBadArc();
    void validateOidEnforcesRegistryAndCountBounds();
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

void TestValueParser::integer32RejectsBeyondTheWire()
{
    // Without a MIB range the old parser let anything through: an
    // Integer32 above 2^31-1 encodes as a five-byte INTEGER on LP64 and
    // truncates where long is 32 bits. The wire type itself is the bound.
    const Result max = Parse(Wire::Integer32,
                             QStringLiteral("2147483647"), nullptr);
    QCOMPARE(max.form, Result::Form::Integer);
    QCOMPARE(max.integer, qlonglong(2147483647));

    const Result min = Parse(Wire::Integer32,
                             QStringLiteral("-2147483648"), nullptr);
    QCOMPARE(min.form, Result::Form::Integer);
    QCOMPARE(min.integer, qlonglong(-2147483648));

    const Result overMax = Parse(Wire::Integer32,
                                 QStringLiteral("2147483648"), nullptr);
    QVERIFY(!overMax.error.isEmpty());
    QVERIFY(overMax.error.contains(QStringLiteral("2147483647")));

    const Result underMin = Parse(Wire::Integer32,
                                  QStringLiteral("-2147483649"), nullptr);
    QVERIFY(!underMin.error.isEmpty());
    QVERIFY(underMin.error.contains(QStringLiteral("-2147483648")));

    // A MIB range narrows further but the wire bound is reported first:
    // the MIB cannot widen the wire type.
    FakeType narrowed;
    narrowed.ranges = {{1, 6}};
    const Result wireReport =
        Parse(Wire::Integer32, QStringLiteral("3000000000"), &narrowed);
    QVERIFY(!wireReport.error.isEmpty());
    QVERIFY(wireReport.error.contains(QStringLiteral("2147483647")));
}

void TestValueParser::counter32RejectsBeyondTheWire()
{
    const Result good = Parse(Wire::Counter32,
                              QStringLiteral("4294967295"), nullptr);
    QCOMPARE(good.form, Result::Form::Unsigned);
    QCOMPARE(good.unsigned_, qulonglong(4294967295ULL));

    const Result bad = Parse(Wire::Counter32,
                             QStringLiteral("4294967296"), nullptr);
    QVERIFY(!bad.error.isEmpty());
    QVERIFY(bad.error.contains(QStringLiteral("4294967295")));
}

void TestValueParser::gauge32RejectsBeyondTheWire()
{
    const Result bad = Parse(Wire::Gauge32,
                             QStringLiteral("4294967296"), nullptr);
    QVERIFY(!bad.error.isEmpty());
    QVERIFY(bad.error.contains(QStringLiteral("Gauge32")));
}

void TestValueParser::timeTicksRejectsBeyondTheWire()
{
    // 500 days is a duration a user can reasonably type; it no longer
    // encodes silently truncated.
    const Result bad = Parse(Wire::TimeTicks,
                             QStringLiteral("500d 00:00:00.00"), nullptr);
    QVERIFY(!bad.error.isEmpty());
    QVERIFY(bad.error.contains(QStringLiteral("497")));

    const Result raw = Parse(Wire::TimeTicks,
                             QStringLiteral("4294967296"), nullptr);
    QVERIFY(!raw.error.isEmpty());
    QVERIFY(raw.error.contains(QStringLiteral("4294967295")));

    const Result good = Parse(Wire::TimeTicks,
                              QStringLiteral("497d 02:27:52.95"), nullptr);
    QCOMPARE(good.form, Result::Form::Unsigned);
    QCOMPARE(good.unsigned_, qulonglong(4294967295ULL));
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

void TestValueParser::octetsRejectDisplayHintText()
{
    FakeType mac;
    mac.format = QStringLiteral("1x:");
    const Result typed = Parse(Wire::Octets,
                               QStringLiteral("02:19:23:23:01:61"), &mac);
    QVERIFY(!typed.error.isEmpty());
    QVERIFY(typed.error.contains(QStringLiteral("DISPLAY-HINT")));
    QVERIFY(typed.error.contains(QStringLiteral("0x")));

    const Result hex = Parse(Wire::Octets,
                             QStringLiteral("0x021923230161"), &mac);
    QVERIFY(hex.error.isEmpty());
    QCOMPARE(hex.form, Result::Form::Bytes);
    QCOMPARE(hex.bytes, QByteArray::fromHex("021923230161"));

    FakeType ipv6;
    ipv6.format = QStringLiteral("2x:2x:2x:2x:2x:2x:2x:2x");
    const Result typedV6 = Parse(Wire::Octets,
                                 QStringLiteral("2001:db8::1"), &ipv6);
    QVERIFY(!typedV6.error.isEmpty());
    QVERIFY(typedV6.error.contains(QStringLiteral("DISPLAY-HINT")));

    // String hints already describe their bytes; plain text stays valid.
    FakeType text;
    text.format = QStringLiteral("255a");
    const Result plain = Parse(Wire::Octets, QStringLiteral("hello"), &text);
    QVERIFY(plain.error.isEmpty());
    QCOMPARE(plain.bytes, QByteArray("hello"));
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

void TestValueParser::bitsAcceptBracedSet()
{
    FakeType type;
    type.named = {{QStringLiteral("up"), 0},
                  {QStringLiteral("down"), 3}};

    const Result names = Parse(Wire::Bits, QStringLiteral("{up, 3}"), &type);
    QCOMPARE(names.form, Result::Form::Bytes);
    QCOMPARE(names.bytes, QByteArray("\x90", 1));

    const Result numbers = Parse(Wire::Bits, QStringLiteral("{1, 3, 8}"),
                                 nullptr);
    QCOMPARE(numbers.form, Result::Form::Bytes);
    QCOMPARE(numbers.bytes, QByteArray("\x50\x80", 2));

    const Result empty = Parse(Wire::Bits, QStringLiteral("{}"), nullptr);
    QCOMPARE(empty.form, Result::Form::Bytes);
    QVERIFY(empty.bytes.isEmpty());
    QVERIFY(empty.error.isEmpty());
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

void TestValueParser::bitsRejectHugeBitNumbers()
{
    // "bit8000000000" used to size the value to a gigabyte, and larger
    // numbers overflowed the int that sized the array. The form stops at
    // 1023 -- more than any MIB names -- and names are bounded too, so a
    // broken module cannot make the dialog allocate.
    FakeType type;
    type.named = {{QStringLiteral("up"), 0}};

    const Result tenDigits = Parse(Wire::Bits,
                                   QStringLiteral("bit8000000000"), &type);
    QVERIFY(!tenDigits.error.isEmpty());
    QVERIFY(tenDigits.error.contains(QStringLiteral("1023")));

    FakeType broken;
    broken.named = {{QStringLiteral("huge"), 4000000000LL}};
    const Result viaName = Parse(Wire::Bits,
                                 QStringLiteral("huge"), &broken);
    QVERIFY(!viaName.error.isEmpty());
    QVERIFY(viaName.error.contains(QStringLiteral("1023")));

    // The boundary itself is fine: bit 1023 sits in the 128th byte.
    const Result edge = Parse(Wire::Bits,
                              QStringLiteral("bit1023"), nullptr);
    QCOMPARE(edge.form, Result::Form::Bytes);
    QCOMPARE(edge.bytes.size(), 128);
    QCOMPARE(static_cast<quint8>(edge.bytes[127]), quint8(0x01));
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

void TestValueParser::validateOidAcceptsRegistryShapes()
{
    // Request OIDs: the shapes every path sends today.
    QCOMPARE(ValidateOid(QStringLiteral("1.3.6.1.2.1.1.5.0")), QString());
    QCOMPARE(ValidateOid(QStringLiteral(" 1.3.6.1 ")), QString());
    QCOMPARE(ValidateOid(QStringLiteral("0.0")), QString());
    QCOMPARE(ValidateOid(QStringLiteral("2.100.3")), QString());
    // An arc longer than one byte packs into continuation octets: legal.
    QCOMPARE(ValidateOid(QStringLiteral("2.257.1")), QString());

    QVERIFY(!ValidateOid(QString()).isEmpty());
    QVERIFY(ValidateOid(QString()).contains(QStringLiteral("empty")));
    QVERIFY(!ValidateOid(QStringLiteral("1.3..2")).isEmpty());
    QVERIFY(!ValidateOid(QStringLiteral("1.3.6.")).isEmpty());
    QVERIFY(!ValidateOid(QStringLiteral("sysName.0")).isEmpty());
    QVERIFY(!ValidateOid(QStringLiteral("+1.3")).isEmpty());
}

void TestValueParser::validateOidNamesTheBadArc()
{
    const QString error = ValidateOid(QStringLiteral("1.3.x.1"));
    QVERIFY(error.contains(QStringLiteral("arc 3")));
    QVERIFY(error.contains(QStringLiteral("not a number")));
    // A subidentifier beyond 64 bits cannot ride the wire at all.
    const QString huge = ValidateOid(QStringLiteral(
        "2.99999999999999999999.1"));
    QVERIFY(huge.contains(QStringLiteral("subidentifier")));
}

void TestValueParser::validateOidEnforcesRegistryAndCountBounds()
{
    // RFC 2578 section 3.5: first arc 0..2; under 0 or 1 the second arc
    // is 0..39.
    QVERIFY(ValidateOid(QStringLiteral("3.6.1")).contains(
        QStringLiteral("first arc")));
    QVERIFY(ValidateOid(QStringLiteral("1.40.1")).contains(
        QStringLiteral("at most 39")));
    QVERIFY(ValidateOid(QStringLiteral("2.39.1")).isEmpty());

    // A request OID longer than 128 arcs is not an object identifier.
    QString long_oid = QStringLiteral("2.999");
    for (int i = 0; i < 130; ++i)
        long_oid += QStringLiteral(".1");
    QVERIFY(ValidateOid(long_oid).contains(QStringLiteral("128")));
}

void TestValueParser::ipAddressTakesDottedQuad()
{
    const Result result = Parse(Wire::IpAddress,
                                QStringLiteral("192.0.2.10"), nullptr);
    QCOMPARE(result.form, Result::Form::Text);
    QCOMPARE(result.text, QStringLiteral("192.0.2.10"));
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
