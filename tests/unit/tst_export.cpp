// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The export writers are the part of the trap export that can silently corrupt
// data (quoting, encoding, 64-bit values) or hand a spreadsheet a live formula.
// They are dependency-free on purpose, so they can be tested without an agent,
// a MIB tree or a GUI.

#include <QtTest>

#include "export.h"

using namespace SnmpBExport;

class TestExport : public QObject
{
    Q_OBJECT

private slots:
    void plainFieldIsNotQuoted();
    void commaForcesQuotes();
    void quoteIsDoubled();
    void newlineForcesQuotes();
    void leadingSpaceIsPreserved();

    void formulaEqualsIsGuarded();
    void formulaAtSignIsGuarded();
    void negativeNumberIsNotGuarded();
    void negativeExpressionIsGuarded();

    void csvUsesCrlfAndHeader();
    void csvEmitsBom();
    void csvPadsShortRows();

    void hexIsLowercaseAndPrefixed();
    void emptyBytesGiveEmptyHex();
    void validUtf8DoesNotNeedHex();
    void invalidUtf8NeedsHex();
    void controlBytesNeedHex();
    void tabDoesNotNeedHex();

    void counter64SurvivesAsText();
};

void TestExport::plainFieldIsNotQuoted()
{
    QCOMPARE(csvEscape(QStringLiteral("ifDescr")), QStringLiteral("ifDescr"));
}

void TestExport::commaForcesQuotes()
{
    QCOMPARE(csvEscape(QStringLiteral("a,b")), QStringLiteral("\"a,b\""));
}

void TestExport::quoteIsDoubled()
{
    QCOMPARE(csvEscape(QStringLiteral("say \"hi\"")),
             QStringLiteral("\"say \"\"hi\"\"\""));
}

void TestExport::newlineForcesQuotes()
{
    QCOMPARE(csvEscape(QStringLiteral("line1\nline2")),
             QStringLiteral("\"line1\nline2\""));
    QCOMPARE(csvEscape(QStringLiteral("line1\r\nline2")),
             QStringLiteral("\"line1\r\nline2\""));
}

void TestExport::leadingSpaceIsPreserved()
{
    QCOMPARE(csvEscape(QStringLiteral(" padded")), QStringLiteral("\" padded\""));
}

void TestExport::formulaEqualsIsGuarded()
{
    QCOMPARE(csvEscape(QStringLiteral("=cmd|' /C calc'!A0")),
             QStringLiteral("'=cmd|' /C calc'!A0"));
}

void TestExport::formulaAtSignIsGuarded()
{
    QCOMPARE(csvEscape(QStringLiteral("@SUM(A1)")), QStringLiteral("'@SUM(A1)"));
}

// A plain counter or a negative gauge must stay numeric, otherwise every export
// breaks in the spreadsheet it was written for.
void TestExport::negativeNumberIsNotGuarded()
{
    QCOMPARE(csvEscape(QStringLiteral("-42")), QStringLiteral("-42"));
    QCOMPARE(csvEscape(QStringLiteral("+7")), QStringLiteral("+7"));
    QCOMPARE(csvEscape(QStringLiteral("-1.5e3")), QStringLiteral("-1.5e3"));
}

void TestExport::negativeExpressionIsGuarded()
{
    QCOMPARE(csvEscape(QStringLiteral("-2+3+cmd")), QStringLiteral("'-2+3+cmd"));
}

void TestExport::csvUsesCrlfAndHeader()
{
    const QStringList header{QStringLiteral("oid"), QStringLiteral("value")};
    const QList<QStringList> rows{
        {QStringLiteral("1.3.6.1.2.1.1.1.0"), QStringLiteral("router")}};

    const QByteArray csv = toCsv(header, rows, /*withBom*/ false);

    QCOMPARE(csv, QByteArray("oid,value\r\n1.3.6.1.2.1.1.1.0,router\r\n"));
}

void TestExport::csvEmitsBom()
{
    const QByteArray csv = toCsv({QStringLiteral("a")}, {}, /*withBom*/ true);
    QCOMPARE(csv.left(3), QByteArray("\xEF\xBB\xBF"));
    QCOMPARE(csv.mid(3), QByteArray("a\r\n"));
}

void TestExport::csvPadsShortRows()
{
    const QByteArray csv = toCsv({QStringLiteral("a"), QStringLiteral("b")},
                                 {{QStringLiteral("only-one")}},
                                 /*withBom*/ false);
    QCOMPARE(csv, QByteArray("a,b\r\nonly-one,\r\n"));
}

void TestExport::hexIsLowercaseAndPrefixed()
{
    QCOMPARE(hexBytes(QByteArray("\x00\xA1\xFF", 3)),
             QStringLiteral("0x00a1ff"));
}

void TestExport::emptyBytesGiveEmptyHex()
{
    // "no raw form" is an empty field, not "0x".
    QCOMPARE(hexBytes(QByteArray()), QString());
}

void TestExport::validUtf8DoesNotNeedHex()
{
    QVERIFY(!needsHex(QStringLiteral("café").toUtf8()));
    QVERIFY(!needsHex(QByteArray()));
}

void TestExport::invalidUtf8NeedsHex()
{
    QVERIFY(needsHex(QByteArray("\xC3\x28", 2)));   // malformed sequence
    QVERIFY(needsHex(QByteArray("\xFF\xFE", 2)));
}

void TestExport::controlBytesNeedHex()
{
    QVERIFY(needsHex(QByteArray("\x00", 1)));
    QVERIFY(needsHex(QByteArray("\x01\x02", 2)));
}

void TestExport::tabDoesNotNeedHex()
{
    QVERIFY(!needsHex(QByteArray("\t", 1)));
}

// Counter64 exceeds 2^53, so JSON numbers and doubles lose digits. The export
// keeps the exact decimal string; this pins that decision.
void TestExport::counter64SurvivesAsText()
{
    const QString max64 = QStringLiteral("18446744073709551615");
    const QStringList header{QStringLiteral("binding_value")};
    const QByteArray csv = toCsv(header, {{max64}}, /*withBom*/ false);

    QVERIFY(csv.contains(max64.toUtf8()));

    // Prove the hazard this avoids: a double round-trip rounds 2^64-1 up.
    QCOMPARE(QString::number(max64.toDouble(), 'f', 0),
             QStringLiteral("18446744073709551616"));
}

QTEST_MAIN(TestExport)
#include "tst_export.moc"
