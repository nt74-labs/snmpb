// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The byte pane's grid. Hex, ASCII and decimal renderings of the same
// payload, and the grid's agreement with the plain hex dump the rest of
// the application shows: two renderings of one table, or one of them is
// lying about the bytes.

#include <QtTest>

#include "hexview.h"
#include "valueformatter.h"

class TestHexView : public QObject
{
    Q_OBJECT

private slots:
    void hexRowIsTheClassicGrid();
    void decimalRowIsTheSameGrid();
    void asciiRowIsOffsetPlusCharacters();
    void nonPrintablesAreDots();
    void shortRowsKeepTheirColumn();
    void hexModeAgreesWithThePlainHexDump();
    void modeSwitchRerendersThePayload();
    void selectionCopiesTheRange();
};

void TestHexView::hexRowIsTheClassicGrid()
{
    // Sixteen octets per row, offset gutter, the gap between the two
    // groups of eight, and the ASCII gutter after two separator spaces.
    // No pipe characters anywhere: byte panes separate columns with
    // spacing.
    HexView view;
    view.SetMode(HexView::Hex);
    view.SetBytes("SnmpB test agent (read-only, v2c)");

    QCOMPARE(view.RowText(0),
             QStringLiteral("0000  53 6e 6d 70 42 20 74 65  73 74 20 61 67 65 6e 74"
                            "   SnmpB test agent"));

    QCOMPARE(view.RowText(16),
             QStringLiteral("0010  20 28 72 65 61 64 2d 6f  6e 6c 79 2c 20 76 32 63"
                            "    (read-only, v2c"));
}

void TestHexView::decimalRowIsTheSameGrid()
{
    // Same gutter, same gap, cells of three digits plus a space. The gap
    // comes after the eighth cell: "48" and "33" are the octets either
    // side of it, and the gap reads as extra spacing between them.
    HexView view;
    view.SetMode(HexView::Decimal);
    view.SetBytes("SnmpB t0!");

    const QString row = view.RowText(0);
    QVERIFY2(row.startsWith(QStringLiteral("0000   83 110 109 112 ")),
             qPrintable(row));
    QVERIFY2(row.contains(QStringLiteral("48   33")), qPrintable(row));

    // Padded to the full grid: the row keeps its width.
    QVERIFY2(row.length() >= 6 + 16 * 4 + 1, qPrintable(QString::number(row.length())));
}

void TestHexView::asciiRowIsOffsetPlusCharacters()
{
    HexView view;
    view.SetMode(HexView::Ascii);
    view.SetBytes("SnmpB test");

    QCOMPARE(view.RowText(0), QStringLiteral("0000  SnmpB test"));
}

void TestHexView::nonPrintablesAreDots()
{
    HexView view;
    view.SetMode(HexView::Ascii);
    QByteArray bytes;
    bytes.append(static_cast<char>(0x00));
    bytes.append(static_cast<char>(0x01));
    bytes.append('A');
    view.SetBytes(bytes);

    QCOMPARE(view.RowText(0), QStringLiteral("0000  ..A"));
}

void TestHexView::shortRowsKeepTheirColumn()
{
    // A partial last row pads its hex column, so the ASCII gutter stays on
    // the grid where the full rows put it -- both when painted and in the
    // text Copy hands over.
    HexView view;
    view.SetMode(HexView::Hex);
    view.SetBytes("SnmpB t");

    const QString row = view.RowText(0);
    QVERIFY2(row.startsWith(QStringLiteral("0000  53 6e 6d 70 42 20 74")),
             qPrintable(row));
    QVERIFY2(row.length() >= 58, qPrintable(QString::number(row.length())));
    QCOMPARE(row.mid(57, 2), QStringLiteral("Sn"));
}

void TestHexView::hexModeAgreesWithThePlainHexDump()
{
    QByteArray bytes;
    for (int i = 0; i < 40; ++i)
        bytes.append(static_cast<char>(i));

    HexView view;
    view.SetMode(HexView::Hex);
    view.SetBytes(bytes);

    QCOMPARE(view.Text(), ValueFormatting::HexDump(bytes));
}

void TestHexView::modeSwitchRerendersThePayload()
{
    HexView view;
    view.SetBytes("\x01\x02");

    view.SetMode(HexView::Hex);
    QVERIFY2(view.Text().contains(QLatin1String("01 02")), qPrintable(view.Text()));

    view.SetMode(HexView::Decimal);
    QVERIFY2(view.Text().contains(QLatin1String("  1 ")), qPrintable(view.Text()));
    QVERIFY2(view.Text().contains(QLatin1String("  2 ")), qPrintable(view.Text()));

    view.SetMode(HexView::Ascii);
    QCOMPARE(view.Text(), QStringLiteral("0000  .."));
}

void TestHexView::selectionCopiesTheRange()
{
    // A selection is a sheet range: whatever mode the pane is in, Copy
    // hands over exactly the selected octets in that mode's rendering.
    HexView view;
    view.SetBytes("SnmpB test");

    view.SetMode(HexView::Hex);
    view.SetSelection(0, 5);
    QCOMPARE(view.SelectedText(), QStringLiteral("53 6e 6d 70 42"));
    QCOMPARE(view.SelectionFirst(), 0);
    QCOMPARE(view.SelectionCount(), 5);

    view.SetMode(HexView::Decimal);
    view.SetSelection(0, 5);
    QCOMPARE(view.SelectedText(), QStringLiteral(" 83 110 109 112  66"));

    view.SetMode(HexView::Ascii);
    view.SetSelection(6, 4);
    QCOMPARE(view.SelectedText(), QStringLiteral("test"));

    // Nothing selected: Copy offers the whole pane.
    view.SetSelection(-1, 0);
    QCOMPARE(view.SelectedText(), view.Text());

    // A selection past the end is clamped, not dropped.
    view.SetMode(HexView::Hex);
    view.SetSelection(8, 100);
    QCOMPARE(view.SelectionCount(), 2);
    QCOMPARE(view.SelectedText(), QStringLiteral("73 74"));
}

QTEST_MAIN(TestHexView)
#include "tst_hexview.moc"
