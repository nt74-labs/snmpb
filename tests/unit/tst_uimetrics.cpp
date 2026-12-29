// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The column rule the tables use: a section is wide enough for its header and
// a representative value, one section is elastic, and no section can be
// dragged below a legible minimum. This is layout arithmetic, not a rendering
// test: the values come from the same QFontMetrics the widget uses.

#include <QtTest>

#include <QHeaderView>
#include <QStringList>
#include <QTreeWidget>
#include <QVBoxLayout>

#include "uimetrics.h"

class TestUiMetrics : public QObject
{
    Q_OBJECT

private slots:
    void widthCoversHeaderAndSample();
    void sizesShortColumnsToContent();
    void oneSectionIsElastic();
    void minimumSectionSizeIsRespected();
    void pageAndDialogUseOneScale();
};

void TestUiMetrics::widthCoversHeaderAndSample()
{
    QTreeWidget tree;
    tree.setHeaderLabels({ QStringLiteral("Module"),
                           QStringLiteral("State") });

    QHeaderView *header = tree.header();
    const QFontMetrics metrics(header->font());

    // 24 px is the cell frame plus the sort-indicator gutter.
    QCOMPARE(UiMetrics::ColumnWidth(header, 0, QStringLiteral("SNMPv2-MIB")),
             metrics.horizontalAdvance(QStringLiteral("SNMPv2-MIB")) + 24);

    // A long header wins over a short value: the label must not be clipped.
    QCOMPARE(UiMetrics::ColumnWidth(header, 1, QStringLiteral("Up")),
             metrics.horizontalAdvance(QStringLiteral("State")) + 24);

    // An empty sample measures just the header.
    QCOMPARE(UiMetrics::ColumnWidth(header, 1, QString()),
             metrics.horizontalAdvance(QStringLiteral("State")) + 24);
}

void TestUiMetrics::sizesShortColumnsToContent()
{
    QTreeWidget tree;
    tree.setHeaderLabels({ QStringLiteral("Module"), QStringLiteral("State") });

    QStringList samples;
    samples << QStringLiteral("SNMPv2-MIB") << QStringLiteral("Loaded");

    UiMetrics::SizeColumns(tree.header(), samples, -1);

    QCOMPARE(tree.header()->sectionResizeMode(0), QHeaderView::Interactive);
    QCOMPARE(tree.header()->sectionResizeMode(1), QHeaderView::Interactive);
    QCOMPARE(tree.header()->sectionSize(0),
             UiMetrics::ColumnWidth(tree.header(), 0,
                                    QStringLiteral("SNMPv2-MIB")));
}

void TestUiMetrics::oneSectionIsElastic()
{
    QTreeWidget tree;
    tree.setHeaderLabels({ QStringLiteral("Module"), QStringLiteral("State"),
                           QStringLiteral("File") });

    QStringList samples;
    samples << QStringLiteral("SNMPv2-MIB") << QStringLiteral("Loaded")
            << QString();

    UiMetrics::SizeColumns(tree.header(), samples, 2);

    // The elastic column takes the spare width and cannot be dragged; the
    // measured ones stay under the user's control.
    QCOMPARE(tree.header()->sectionResizeMode(2), QHeaderView::Stretch);
    QCOMPARE(tree.header()->sectionResizeMode(0), QHeaderView::Interactive);

    // Exactly one section stretches: a last-section stretch on top of the
    // elastic column would make the two compete for the same pixels.
    QVERIFY(!tree.header()->stretchLastSection());
}

void TestUiMetrics::minimumSectionSizeIsRespected()
{
    QTreeWidget tree;
    tree.setHeaderLabels({ QStringLiteral("M") });

    QStringList samples;
    samples << QString();

    UiMetrics::SizeColumns(tree.header(), samples, -1, 80);

    QCOMPARE(tree.header()->minimumSectionSize(), 80);
    QCOMPARE(tree.header()->sectionSize(0), 80);
}

void TestUiMetrics::pageAndDialogUseOneScale()
{
    // One spacing scale is what makes workspace pages and dialogs read as
    // the same application. The page shell applies it to the outer layout.
    QCOMPARE(UiMetrics::PageMargin(), UiMetrics::DialogMargin());
    QCOMPARE(UiMetrics::PageSpacing(), UiMetrics::DialogSpacing());
    QVERIFY(UiMetrics::ControlSpacing() < UiMetrics::PageSpacing());

    QWidget page;
    auto *layout = new QVBoxLayout(&page);
    UiMetrics::ApplyPageLayout(layout);
    QCOMPARE(layout->contentsMargins().left(), UiMetrics::PageMargin());
    QCOMPARE(layout->contentsMargins().top(), UiMetrics::PageMargin());
    QCOMPARE(layout->contentsMargins().right(), UiMetrics::PageMargin());
    QCOMPARE(layout->contentsMargins().bottom(), UiMetrics::PageMargin());
    QCOMPARE(layout->spacing(), UiMetrics::PageSpacing());
}

QTEST_MAIN(TestUiMetrics)
#include "tst_uimetrics.moc"
