// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Selected-row colours, in both themes.
//
// A selection tint is a colour plus a text colour, and the pair has to remain
// readable. The platform default (opaque highlight plus HighlightedText) is
// legible but turns every selected result row white-on-blue, which loses the
// value's own colour and looks like a different application from the tree.
// Our tint keeps the theme's normal text colour when it can, and falls back to
// black or white only when the theme cannot reach WCAG AA.

#include <QtTest>

#include <QPalette>

#include "detailstyle.h"

class TestDetailStyle : public QObject
{
    Q_OBJECT

private slots:
    void lightThemeKeepsDarkText();
    void darkThemeKeepsLightText();
    void darkThemeTintsMoreThanLight();
    void brokenThemeFallsBackToContrastingText();
};

void TestDetailStyle::lightThemeKeepsDarkText()
{
    QPalette palette;
    palette.setColor(QPalette::Base, Qt::white);
    palette.setColor(QPalette::Text, Qt::black);
    palette.setColor(QPalette::Highlight, QColor(0x30, 0x8c, 0xc6));

    const QColor fill = DetailStyle::SelectionFill(palette, true);
    // The fill is the colour that will actually be on screen: opaque, so a
    // second paint of the same row primitive cannot make it stronger.
    QCOMPARE(fill.alpha(), 255);

    const QColor text = DetailStyle::SelectionText(palette, fill);

    QVERIFY2(DetailStyle::ContrastRatio(text, fill) >= 4.5,
             qPrintable(QStringLiteral("contrast %1")
                            .arg(DetailStyle::ContrastRatio(text, fill))));
    QVERIFY(text.lightness() < 128);
}

void TestDetailStyle::darkThemeKeepsLightText()
{
    QPalette palette;
    palette.setColor(QPalette::Base, QColor(0x1e, 0x1e, 0x1e));
    palette.setColor(QPalette::Text, QColor(0xf0, 0xf0, 0xf0));
    palette.setColor(QPalette::Highlight, QColor(0x30, 0x8c, 0xc6));

    const QColor fill = DetailStyle::SelectionFill(palette, true);
    const QColor text = DetailStyle::SelectionText(palette, fill);

    QVERIFY2(DetailStyle::ContrastRatio(text, fill) >= 4.5,
             qPrintable(QStringLiteral("contrast %1")
                            .arg(DetailStyle::ContrastRatio(text, fill))));
    QVERIFY(text.lightness() > 128);
}

void TestDetailStyle::darkThemeTintsMoreThanLight()
{
    QPalette light;
    light.setColor(QPalette::Base, Qt::white);
    light.setColor(QPalette::Text, Qt::black);

    QPalette dark;
    dark.setColor(QPalette::Base, QColor(0x1e, 0x1e, 0x1e));
    dark.setColor(QPalette::Text, QColor(0xf0, 0xf0, 0xf0));

    // The dark theme's fill must move further from its base than the light
    // theme's does from white -- that is the whole point of the two strengths.
    // Compare as on-screen contrast against each pane's own base colour.
    QVERIFY(DetailStyle::ContrastRatio(
                DetailStyle::SelectionFill(dark, true),
                dark.color(QPalette::Base)) >
            DetailStyle::ContrastRatio(
                DetailStyle::SelectionFill(light, true),
                light.color(QPalette::Base)));

    // A dark theme is also stronger when the pane does not have focus, or the
    // selection disappears behind the next window.
    QVERIFY(DetailStyle::ContrastRatio(
                DetailStyle::SelectionFill(dark, false),
                dark.color(QPalette::Base)) >
            DetailStyle::ContrastRatio(
                DetailStyle::SelectionFill(light, false),
                light.color(QPalette::Base)));
}

void TestDetailStyle::brokenThemeFallsBackToContrastingText()
{
    // White text on a white base is a broken palette, but the tint must still
    // be readable: the fallback is chosen from the composite's luminance.
    QPalette palette;
    palette.setColor(QPalette::Base, Qt::white);
    palette.setColor(QPalette::Text, Qt::white);
    palette.setColor(QPalette::Highlight, QColor(0xff, 0xf0, 0x90));

    const QColor fill = DetailStyle::SelectionFill(palette, false);
    const QColor text = DetailStyle::SelectionText(palette, fill);

    QVERIFY(DetailStyle::ContrastRatio(text, fill) >= 4.5);
    QVERIFY(text.lightness() < 128);
}

QTEST_MAIN(TestDetailStyle)
#include "tst_detailstyle.moc"
