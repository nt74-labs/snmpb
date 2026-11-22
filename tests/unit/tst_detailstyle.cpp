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
    void deployedPalettesPassAccessibility();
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

void TestDetailStyle::deployedPalettesPassAccessibility()
{
    // The palettes the deployed app actually renders with, measured on the
    // test host: light is the generic palette a bare session falls back to,
    // dark is what the gtk3 platform theme hands over under Adwaita-dark.
    QPalette light;
    light.setColor(QPalette::Active, QPalette::Base, QColor(0xff, 0xff, 0xff));
    light.setColor(QPalette::Active, QPalette::Window, QColor(0xef, 0xef, 0xef));
    light.setColor(QPalette::Active, QPalette::Text, Qt::black);
    light.setColor(QPalette::Active, QPalette::WindowText, Qt::black);
    light.setColor(QPalette::Active, QPalette::Highlight, QColor(0x30, 0x8c, 0xc6));

    QPalette dark;
    dark.setColor(QPalette::Active, QPalette::Base, QColor(0x32, 0x32, 0x32));
    dark.setColor(QPalette::Active, QPalette::Window, QColor(0x32, 0x32, 0x32));
    dark.setColor(QPalette::Active, QPalette::Text, QColor(0xff, 0xff, 0xff));
    dark.setColor(QPalette::Active, QPalette::WindowText, QColor(0xff, 0xff, 0xff));
    dark.setColor(QPalette::Active, QPalette::Highlight, QColor(0x15, 0x53, 0x9e));

    // Body text, labels and quiet values are content: WCAG AA for normal
    // text is 4.5:1. Focus lines and markers are non-text UI: 3:1.
    const QList<QPair<QString, qreal>> textPairs = {
        {"Text/Base", 4.5},  {"Text/Window", 4.5},
        {"Muted/Base", 4.5}, {"Faint/Base", 4.5},
        {"Error/Base", 4.5}, {"Warning/Base", 4.5},
        {"OkText/Base", 4.5}};
    const QList<QPair<QString, qreal>> uiPairs = {
        {"FocusLine/Base", 3.0}};

    for (const QPalette *palette : {&light, &dark})
    {
        const QString theme = palette == &light ? "light" : "dark";
        const QColor base = palette->color(QPalette::Active, QPalette::Base);

        struct Pair { const char *name; QColor fg; QColor bg; qreal min; };
        const QList<Pair> pairs = {
            {"Text/Base", palette->color(QPalette::Active, QPalette::Text), base, 4.5},
            {"Text/Window", palette->color(QPalette::Active, QPalette::Text),
             palette->color(QPalette::Active, QPalette::Window), 4.5},
            {"Muted/Base", DetailStyle::Muted(*palette), base, 4.5},
            {"Faint/Base", DetailStyle::Faint(*palette), base, 4.5},
            {"Error/Base", DetailStyle::Error(*palette), base, 4.5},
            {"Warning/Base", DetailStyle::Warning(*palette), base, 4.5},
            {"OkText/Base", DetailStyle::OkText(*palette), base, 4.5},
            {"FocusLine/Base", DetailStyle::FocusLine(*palette), base, 3.0},
        };
        for (const Pair &p : pairs)
        {
            const qreal ratio = DetailStyle::ContrastRatio(p.fg, p.bg);
            QVERIFY2(ratio >= p.min,
                     qPrintable(QStringLiteral("%1 theme %2: %3 = %4 < %5")
                                    .arg(theme, p.name)
                                    .arg(ratio, 0, 'f', 2)
                                    .arg(p.min)));
        }

        // The selection pair, on the palettes the deployment really uses.
        for (bool focused : {true, false})
        {
            const QColor fill = DetailStyle::SelectionFill(*palette, focused);
            const QColor text = DetailStyle::SelectionText(*palette, fill);
            QVERIFY2(DetailStyle::ContrastRatio(text, fill) >= 4.5,
                     qPrintable(QStringLiteral("%1 selection focused=%2: %3")
                                    .arg(theme, focused ? "yes" : "no")
                                    .arg(DetailStyle::ContrastRatio(text, fill), 0, 'f', 2)));
        }
    }
}

QTEST_MAIN(TestDetailStyle)
#include "tst_detailstyle.moc"
