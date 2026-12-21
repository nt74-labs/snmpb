// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Value presentation, without a network or a MIB tree.
//
// The presentation rules these cases pin: a UTF-8 sentence must not print as
// ninety bytes of hex, a Latin-1 string must not decode into mojibake, a
// zero-length string is shown as nothing at all, and a counter's exact value
// stays recoverable after formatting.

#include <QTest>

#include <algorithm>

#include "valueformatter.h"

namespace
{

// The formatter only asks a type for what the seam already exposes, so a fake
// is enough -- and it makes each expectation readable in one place.
class FakeType : public MibTypeInfo
{
public:
    MibBaseType base = MibBaseType::Integer32;
    QString name;
    QString format;
    QString units;
    QVector<MibNamedNumber> named;
    bool implicit = false;

    MibBaseType BaseType() const override { return base; }
    QString Name() const override { return name; }
    bool IsImplicit() const override { return implicit; }
    QVector<MibRange> Ranges() const override { return {}; }
    QVector<MibNamedNumber> NamedNumbers() const override { return named; }
    QString Format() const override { return format; }
    QString Units() const override { return units; }
};

QByteArray Bytes(std::initializer_list<int> values)
{
    QByteArray bytes;
    for (const int value : values)
        bytes.append(static_cast<char>(value));
    return bytes;
}

const QString kNarrowSpace = QChar(0x202F);
const QString kEllipsis = QChar(0x2026);

}  // namespace

class TestValue : public QObject
{
    Q_OBJECT

private slots:
    void octetsUtf8ReadsAsText();
    void invalidUtf8FallsBackToHex();
    void latin1IsNeverDecoded();
    void emptyOctetsSaySo();
    void emptyOctetsWithHintStillSayEmpty();
    void macIsZeroPadded();
    void displayHintIsTrusted();
    void binaryIsElidedButRawIsWhole();
    void controlCharactersAreEscaped();
    void longTextElidesAndKeepsFull();
    void enumerationGetsItsName();
    void plainIntegerStaysPlain();
    void counterKeepsUnits();
    void groupingIsOptIn();
    void ticksAtEveryScale();
    void oidKeepsBothForms();
    void addressIsDotted();
    void inetAddressValuesRenderNatively();
    void bitsAreNamed();
    void suspiciousCharactersAreDetected();
    void hexDumpIsAddressable();
};

void TestValue::octetsUtf8ReadsAsText()
{
    // The measured failure: net-snmp prints this as Hex-STRING and the cell
    // then showed the bytes with nothing saying they were hex.
    const QString text = QString::fromUtf8("München – naïve ✓ 東京");
    const auto view = ValueFormatting::Octets(text.toUtf8(), QString(), QString());

    QCOMPARE(view.kind, ValueFormatting::Kind::Text);
    QCOMPARE(view.pretty, text);
    // The bytes are still available for a copy or a SET.
    QCOMPARE(view.raw, QString::fromLatin1(text.toUtf8().toHex()));
    QVERIFY(!view.pretty.contains(QLatin1String("C3")));
}

void TestValue::invalidUtf8FallsBackToHex()
{
    const auto view = ValueFormatting::Octets(Bytes({0x00, 0x01, 0xff, 0xfe}), {}, {});

    QCOMPARE(view.kind, ValueFormatting::Kind::Hex);
    QCOMPARE(view.raw, QStringLiteral("0001fffe"));
    QVERIFY(view.pretty.startsWith(QLatin1String("0x00 01 ff fe")));
    QVERIFY(view.pretty.endsWith(QLatin1String("(4 octets)")));
    QVERIFY(view.suspicious);
    QVERIFY(!view.detail.isEmpty());
}

void TestValue::latin1IsNeverDecoded()
{
    // "München" in Latin-1. Decoding it as UTF-8 would be invalid, and
    // decoding it as Latin-1 would produce the classic mojibake; the honest
    // answer is bytes.
    const auto view = ValueFormatting::Octets(Bytes({0x4d, 0xfc, 0x6e, 0x63}), {}, {});

    QCOMPARE(view.kind, ValueFormatting::Kind::Hex);
    QVERIFY(!view.pretty.contains(QChar(0x00fc)));
}

void TestValue::emptyOctetsSaySo()
{
    const auto view = ValueFormatting::Octets(QByteArray(), {}, {});

    QCOMPARE(view.kind, ValueFormatting::Kind::Empty);
    QCOMPARE(view.pretty, QStringLiteral("\"\" (0 octets)"));
    QCOMPARE(view.raw, QString());
}

void TestValue::displayHintIsTrusted()
{
    FakeType type;
    type.base = MibBaseType::OctetString;
    type.format = QStringLiteral("1x:");

    const auto view = ValueFormatting::Octets(Bytes({0x02, 0x19, 0x23, 0x23, 0x01, 0x61}),
                                             type.Format(),
                                             QStringLiteral("02:19:23:23:01:61"));

    QCOMPARE(view.pretty, QStringLiteral("02:19:23:23:01:61"));
    QCOMPARE(view.raw, QStringLiteral("021923230161"));
    QVERIFY(view.detail.contains(QLatin1String("DISPLAY-HINT: 1x:")));
}

void TestValue::emptyOctetsWithHintStillSayEmpty()
{
    // Measured against a real agent: the loopback interface has no MAC and
    // answers with a zero-length PhysAddress. A hint must not turn that into
    // an empty cell that looks like a failed query.
    const auto view = ValueFormatting::Octets(QByteArray(), QStringLiteral("1x:"),
                                             QString());

    QCOMPARE(view.kind, ValueFormatting::Kind::Empty);
    QCOMPARE(view.pretty, QStringLiteral("\"\" (0 octets)"));
}

void TestValue::macIsZeroPadded()
{
    // net-snmp renders 1x: without leading zeros ("2:19:23:23:1:61"); a MAC
    // is always written with two digits per octet.
    const auto view = ValueFormatting::Octets(Bytes({0x02, 0x19, 0x23, 0x23, 0x01, 0x61}),
                                             QStringLiteral("1x:"),
                                             QStringLiteral("2:19:23:23:1:61"));

    QCOMPARE(view.pretty, QStringLiteral("02:19:23:23:01:61"));
    QCOMPARE(view.raw, QStringLiteral("021923230161"));
}

void TestValue::binaryIsElidedButRawIsWhole()
{
    QByteArray bytes;
    for (int i = 0; i < 40; ++i)
        bytes.append(static_cast<char>(0x80 + i));

    const auto view = ValueFormatting::Octets(bytes, {}, {});

    QCOMPARE(view.kind, ValueFormatting::Kind::Hex);
    QVERIFY(view.pretty.contains(kEllipsis));
    QVERIFY(view.pretty.endsWith(QLatin1String("(40 octets)")));
    // Every byte survives in raw and in the dump, even though the cell does
    // not show them.
    QCOMPARE(view.raw.size(), 80);
    QVERIFY(view.detail.contains(QLatin1String("0020  ")));
}

void TestValue::controlCharactersAreEscaped()
{
    const auto view = ValueFormatting::Octets(QByteArray("line1\nline2\ttabbed"), {}, {});

    QCOMPARE(view.kind, ValueFormatting::Kind::Text);
    QCOMPARE(view.pretty, QStringLiteral("line1\\nline2\\ttabbed"));
    // A cell never contains a real newline: that is what made rows grow.
    QVERIFY(!view.pretty.contains(QLatin1Char('\n')));
}

void TestValue::longTextElidesAndKeepsFull()
{
    const QString text(300, QLatin1Char('x'));

    ValueFormatting::Options opts;
    opts.maxPretty = 40;

    const auto view = ValueFormatting::Octets(text.toUtf8(), {}, {}, opts);

    QCOMPARE(view.pretty.size(), 40);
    QVERIFY(view.pretty.endsWith(kEllipsis));
    QCOMPARE(view.full.size(), 300);
}

void TestValue::enumerationGetsItsName()
{
    FakeType type;
    type.base = MibBaseType::Enum;
    type.name = QStringLiteral("INTEGER");
    type.named = {{QStringLiteral("down"), 2},
                  {QStringLiteral("up"), 1},
                  {QStringLiteral("testing"), 3}};

    const auto up = ValueFormatting::Integer(1, &type);
    QCOMPARE(up.kind, ValueFormatting::Kind::Enumerated);
    QCOMPARE(up.pretty, QStringLiteral("up (1)"));
    QCOMPARE(up.raw, QStringLiteral("1"));
    QVERIFY(up.detail.contains(QLatin1String("testing(3)")));

    // An unknown enumeration value still shows the number it was.
    const auto other = ValueFormatting::Integer(9, &type);
    QCOMPARE(other.pretty, QStringLiteral("9"));
    QCOMPARE(other.raw, QStringLiteral("9"));
}

void TestValue::plainIntegerStaysPlain()
{
    const auto view = ValueFormatting::Integer(1500, nullptr);

    QCOMPARE(view.pretty, QStringLiteral("1500"));
    QCOMPARE(view.raw, QStringLiteral("1500"));
    QCOMPARE(view.kind, ValueFormatting::Kind::Number);
}

void TestValue::counterKeepsUnits()
{
    const auto view = ValueFormatting::Number(10000000,
                                              ValueFormatting::Kind::Gauge,
                                              QStringLiteral("bits/s"));

    QCOMPARE(view.pretty, QStringLiteral("10000000 bits/s"));
    QCOMPARE(view.raw, QStringLiteral("10000000"));
    QCOMPARE(view.unit, QStringLiteral("bits/s"));
}

void TestValue::groupingIsOptIn()
{
    const quint64 value = 4294967295ULL;

    ValueFormatting::Options plain;
    QCOMPARE(ValueFormatting::Number(value, ValueFormatting::Kind::Gauge, {}, plain).pretty,
             QStringLiteral("4294967295"));

    ValueFormatting::Options grouped;
    grouped.groupDigits = true;
    const auto view = ValueFormatting::Number(value, ValueFormatting::Kind::Gauge, {},
                                              grouped);

    // A narrow no-break space: readable, and not something a spreadsheet will
    // silently parse as part of the number.
    QCOMPARE(view.pretty, QStringLiteral("4") + kNarrowSpace + QStringLiteral("294") +
                              kNarrowSpace + QStringLiteral("967") + kNarrowSpace +
                              QStringLiteral("295"));
    QCOMPARE(view.raw, QStringLiteral("4294967295"));
}

void TestValue::ticksAtEveryScale()
{
    QCOMPARE(ValueFormatting::Ticks(0).pretty, QStringLiteral("0.00 s"));
    QCOMPARE(ValueFormatting::Ticks(5999).pretty, QStringLiteral("59.99 s"));
    QCOMPARE(ValueFormatting::Ticks(6000).pretty, QStringLiteral("1:00.00"));
    QCOMPARE(ValueFormatting::Ticks(360000).pretty, QStringLiteral("1:00:00.00"));
    QCOMPARE(ValueFormatting::Ticks(123456789).pretty,
             QStringLiteral("14d 06:56:07.89"));

    const auto view = ValueFormatting::Ticks(123456789);
    QCOMPARE(view.raw, QStringLiteral("123456789"));
    QVERIFY(view.detail.contains(QLatin1String("centiseconds")));
}

void TestValue::oidKeepsBothForms()
{
    const QVector<quint32> subids{1, 3, 6, 1, 2, 1, 1, 5, 0};

    const auto named = ValueFormatting::Oid(subids, QStringLiteral("sysName.0"));
    QCOMPARE(named.kind, ValueFormatting::Kind::Oid);
    QCOMPARE(named.pretty, QStringLiteral("sysName.0 (.1.3.6.1.2.1.1.5.0)"));
    QCOMPARE(named.raw, QStringLiteral(".1.3.6.1.2.1.1.5.0"));

    const QVector<quint32> zero{0, 0};
    QCOMPARE(ValueFormatting::Oid(zero, QString()).pretty,
             QStringLiteral("0.0 (zeroDotZero)"));
}

void TestValue::addressIsDotted()
{
    const auto view = ValueFormatting::Address(Bytes({192, 0, 2, 10}));

    QCOMPARE(view.kind, ValueFormatting::Kind::Address);
    QCOMPARE(view.pretty, QStringLiteral("192.0.2.10"));
    QCOMPARE(view.raw, QStringLiteral("192.0.2.10"));
}

void TestValue::inetAddressValuesRenderNatively()
{
    const QByteArray v6 =
        QByteArray::fromHex("20010db8000000000000000000000001");
    const auto v6View = ValueFormatting::AddressForType(
        v6, QStringLiteral("InetAddressIPv6"));
    QCOMPARE(v6View.kind, ValueFormatting::Kind::Address);
    QCOMPARE(v6View.pretty, QStringLiteral("2001:db8::1"));
    QCOMPARE(v6View.raw, QString::fromLatin1(v6.toHex()));

    const auto longest = ValueFormatting::AddressForType(
        QByteArray::fromHex("20010db8000000000001000000000001"),
        QStringLiteral("Ipv6Address"));
    QCOMPARE(longest.pretty, QStringLiteral("2001:db8::1:0:0:1"));

    const auto zoned = ValueFormatting::AddressForType(
        QByteArray::fromHex("fe80000000000000000000000000000100000003"),
        QStringLiteral("InetAddressIPv6z"));
    QCOMPARE(zoned.pretty, QStringLiteral("fe80::1%3"));
    QCOMPARE(zoned.raw,
             QStringLiteral("fe80000000000000000000000000000100000003"));

    const auto prefix = ValueFormatting::AddressForType(
        QByteArray::fromHex("20010db8"), QStringLiteral("Ipv6AddressPrefix"));
    QCOMPARE(prefix.pretty, QStringLiteral("2001:db8::"));

    const auto v4z = ValueFormatting::AddressForType(
        QByteArray::fromHex("c0a8480b00000002"),
        QStringLiteral("InetAddressIPv4z"));
    QCOMPARE(v4z.pretty, QStringLiteral("192.168.72.11%2"));

    const auto genericV4 = ValueFormatting::AddressForType(
        QByteArray::fromHex("c0a8480b"), QStringLiteral("InetAddress"));
    QCOMPARE(genericV4.pretty, QStringLiteral("192.168.72.11"));

    QVERIFY(ValueFormatting::AddressForType(
                v6, QStringLiteral("DisplayString")).pretty.isEmpty());
    QVERIFY(ValueFormatting::AddressForType(
                QByteArray(15, '\0'), QStringLiteral("InetAddressIPv6"))
                .pretty.isEmpty());
}

void TestValue::bitsAreNamed()
{
    FakeType type;
    type.base = MibBaseType::Bits;
    type.named = {{QStringLiteral("linkDown"), 0},
                  {QStringLiteral("authenticationFailure"), 1}};

    // RFC 2578: bit 0 is the most significant bit of the first octet.
    const auto view = ValueFormatting::Bits(Bytes({0x80}), &type);

    QCOMPARE(view.kind, ValueFormatting::Kind::Bits);
    QCOMPARE(view.pretty, QStringLiteral("linkDown"));
    QCOMPARE(view.raw, QStringLiteral("80"));
    QVERIFY(view.detail.contains(QLatin1String("bits: 0")));
}

void TestValue::suspiciousCharactersAreDetected()
{
    QVERIFY(ValueFormatting::HasSuspiciousChars(QString(QChar(0xfffd))));
    QVERIFY(ValueFormatting::HasSuspiciousChars(QString(QChar(0x0001))));
    QVERIFY(ValueFormatting::HasSuspiciousChars(QString(QChar(0xd800))));  // lone high
    QVERIFY(!ValueFormatting::HasSuspiciousChars(QStringLiteral("München 東京")));
    QVERIFY(!ValueFormatting::HasSuspiciousChars(QStringLiteral("a\tb")));
}

void TestValue::hexDumpIsAddressable()
{
    QByteArray bytes;
    for (int i = 0; i < 20; ++i)
        bytes.append(static_cast<char>(i));

    const QString dump = ValueFormatting::HexDump(bytes);

    QVERIFY(dump.startsWith(QLatin1String("0000  00 01 02")));
    QVERIFY(dump.contains(QLatin1String("0010  10 11 12 13")));
    // Byte panes separate the columns with spacing, not pipe characters.
    QVERIFY2(!dump.contains(QLatin1String("|")), qPrintable(dump));
    // Short final line: the ASCII gutter still lines up.
    QCOMPARE(dump.count(QLatin1Char('\n')), 1);

    // The layout carries the same text plus the structural spans a view
    // paints: the offset gutter and the hex column are separate regions, and
    // the classic gap between the two groups of eight is part of the column.
    const ValueFormatting::HexDumpLayout layout =
        ValueFormatting::HexDumpLayoutOf(bytes);
    QCOMPARE(layout.text, dump);
    QVERIFY(!layout.spans.isEmpty());
    QCOMPARE(layout.spans.first().role, ValueFormatting::HexDumpRole::Offset);
    QCOMPARE(layout.spans.at(0).position, 0);
    QVERIFY(layout.spans.at(0).length >= 4);
    QCOMPARE(layout.spans.at(1).role, ValueFormatting::HexDumpRole::Bytes);
    QCOMPARE(dump.mid(layout.spans.at(1).position,
                      layout.spans.at(1).length),
             QLatin1String("00 01 02 03 04 05 06 07  08 09 0a 0b 0c 0d 0e 0f "));

    // Bytes 0..19 are mostly non-printable, so the first ASCII-gutter span is
    // a dot run that recedes in the colour pass.
    const auto dot = std::find_if(layout.spans.cbegin(), layout.spans.cend(),
                                  [](const ValueFormatting::HexDumpSpan &span)
                                  {
                                      return span.role ==
                                             ValueFormatting::HexDumpRole::Dot;
                                  });
    QVERIFY(dot != layout.spans.cend());
    // Line 1 is bytes 0x00..0x0f, all non-printable: one dot run of sixteen.
    QCOMPARE(dump.mid(dot->position, dot->length),
             QLatin1String("................"));
    // Line 2's four bytes form a second, shorter run.
    const auto lastDot = std::find_if(layout.spans.crbegin(), layout.spans.crend(),
                                      [](const ValueFormatting::HexDumpSpan &span)
                                      {
                                          return span.role ==
                                                 ValueFormatting::HexDumpRole::Dot;
                                      });
    QVERIFY(lastDot != layout.spans.crend());
    QCOMPARE(dump.mid(lastDot->position, lastDot->length),
             QLatin1String("...."));
}

QTEST_GUILESS_MAIN(TestValue)
#include "tst_value.moc"
