// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The byte pane's grid, and its agreement with the plain hex dump the rest
// of the application shows: two renderings of one table, or one of them is
// lying about the bytes.

#include <QtTest>
#include <QCheckBox>
#include <QLabel>

#include "querydetail.h"

#include "hexview.h"
#include "detailstyle.h"
#include "valueformatter.h"

class TestHexView : public QObject
{
    Q_OBJECT

private slots:
    void hexRowIsTheClassicGrid();
    void shortRowsKeepTheirColumn();
    void agreesWithThePlainHexDump();
    void selectionCopiesTheRange();
    void rulerAndSelectedAscii();
    void hidingHexRestoresSummary();
};

void TestHexView::hexRowIsTheClassicGrid()
{
    // Sixteen octets per row, offset gutter, the gap between the two
    // groups of eight, and the ASCII gutter after two separator spaces.
    // No pipe characters anywhere: byte panes separate columns with
    // spacing.
    HexView view;
    view.SetBytes("SnmpB test agent (read-only, v2c)");

    QCOMPARE(view.RowText(0),
             QStringLiteral("0000  53 6e 6d 70 42 20 74 65  73 74 20 61 67 65 6e 74"
                            "   SnmpB test agent"));

    QCOMPARE(view.RowText(16),
             QStringLiteral("0010  20 28 72 65 61 64 2d 6f  6e 6c 79 2c 20 76 32 63"
                            "    (read-only, v2c"));
}

void TestHexView::shortRowsKeepTheirColumn()
{
    // A partial last row pads its hex column, so the ASCII gutter stays on
    // the grid where the full rows put it -- both when painted and in the
    // text Copy hands over.
    HexView view;
    view.SetBytes("SnmpB t");

    const QString row = view.RowText(0);
    QVERIFY2(row.startsWith(QStringLiteral("0000  53 6e 6d 70 42 20 74")),
             qPrintable(row));
    QVERIFY2(row.length() >= 58, qPrintable(QString::number(row.length())));
    QCOMPARE(row.mid(57, 2), QStringLiteral("Sn"));
}

void TestHexView::agreesWithThePlainHexDump()
{
    // The pane and the text page of the value stack are two renderings of
    // the same grid; they must never disagree about the bytes.
    QByteArray bytes;
    for (int i = 0; i < 40; ++i)
        bytes.append(static_cast<char>(i));

    HexView view;
    view.SetBytes(bytes);

    QCOMPARE(view.Text(), ValueFormatting::HexDump(bytes));
}

void TestHexView::selectionCopiesTheRange()
{
    // A selection is a sheet range: Copy hands over exactly the selected
    // octets as hex.
    HexView view;
    view.SetBytes("SnmpB test");

    view.SetSelection(0, 5);
    QCOMPARE(view.SelectedText(), QStringLiteral("53 6e 6d 70 42"));
    QCOMPARE(view.SelectionFirst(), 0);
    QCOMPARE(view.SelectionCount(), 5);

    // Nothing selected: Copy offers the whole pane.
    view.SetSelection(-1, 0);
    QCOMPARE(view.SelectedText(), view.Text());

    // A selection past the end is clamped, not dropped.
    view.SetSelection(8, 100);
    QCOMPARE(view.SelectionCount(), 2);
    QCOMPARE(view.SelectedText(), QStringLiteral("73 74"));
}

void TestHexView::rulerAndSelectedAscii()
{
    HexView view;
    // Same font the query detail dialog paints with: the pixel assertions
    // below must see the same ink the dialog shows. The offscreen platform
    // has no theme on Windows, so the generic fixed-font answer does not
    // resolve there -- DetailStyle::FixedFont detects that and falls back.
    view.setFont(DetailStyle::FixedFont(QFont(), 0.0));
    const QFontMetricsF fm(view.font());
    const qreal cell = fm.horizontalAdvance(QLatin1Char('0'));
    view.resize(qCeil(cell * 80), qCeil(fm.height() * 5));
    view.show();
    const int firstColumn = qRound(4 + 6.5 * cell);
    const int dataY = qRound(1.4 * fm.height());
    view.SetBytes("A");
    QTest::mouseClick(view.viewport(), Qt::LeftButton, Qt::NoModifier,
                      QPoint(firstColumn, dataY));
    QCOMPARE(view.SelectionCount(), 1);

    // The selected ASCII cell must still show which letter it contains.
    const QRect ascii(qRound(4 + 57 * cell), qCeil(0.9 * fm.height()),
                      qCeil(cell), qFloor(fm.height()));
    const QImage a = view.viewport()->grab(ascii).toImage();
    view.SetBytes("B");
    view.SetSelection(0, 1);
    // The comparison needs real glyphs: on Windows the offscreen platform
    // has no theme and an empty font database unless QT_QPA_FONTDIR names
    // one (tests/CMakeLists.txt) -- without it every letter renders as the
    // same missing-glyph box and the check would compare two equal frames.
    QVERIFY(a != view.viewport()->grab(ascii).toImage());

    QTest::mouseClick(view.viewport(), Qt::LeftButton, Qt::NoModifier,
                      QPoint(firstColumn, 2));
    QCOMPARE(view.SelectionCount(), 0);
}

void TestHexView::hidingHexRestoresSummary()
{
    QueryDetailDialog dialog;
    QueryResultEntry entry;
    entry.wireType = QStringLiteral("OCTET STRING");
    entry.raw = "abc";
    dialog.showEntry(entry);
    auto *toggle = dialog.findChild<QCheckBox *>();
    auto *hex = dialog.findChild<HexView *>();
    QVERIFY(toggle && hex);
    toggle->setChecked(true);
    hex->SetSelection(1, 2);
    QLabel *summary = nullptr;
    for (auto *label : dialog.findChildren<QLabel *>())
        if (label->text().contains(QStringLiteral("2 byte(s) selected")))
            summary = label;
    QVERIFY(summary);
    toggle->setChecked(false);
    QCOMPARE(summary->text(), QStringLiteral("OCTET STRING · 3 byte(s)"));
}

QTEST_MAIN(TestHexView)
#include "tst_hexview.moc"
