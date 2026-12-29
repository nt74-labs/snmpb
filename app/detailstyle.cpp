// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "detailstyle.h"

#include <QFontDatabase>
#include <QFontInfo>
#include <QLabel>

#include <cmath>
#include <QPalette>

namespace DetailStyle
{

QColor Blend(const QColor &a, const QColor &b, qreal t)
{
    return QColor(qRound(a.red() + (b.red() - a.red()) * t),
                  qRound(a.green() + (b.green() - a.green()) * t),
                  qRound(a.blue() + (b.blue() - a.blue()) * t));
}

QColor Text(const QPalette &palette)
{
    return palette.color(QPalette::Active, QPalette::Text);
}

QColor Muted(const QPalette &palette)
{
    // Two stops below the body text, but never below WCAG AA (4.5:1)
    // against the pane it sits on -- both themes pass with margin.
    return Blend(Text(palette),
                 palette.color(QPalette::Active, QPalette::Base), 0.42);
}

QColor Faint(const QPalette &palette)
{
    // Quiet values are still content: they have to stay AA-readable, so the
    // wash cannot be much deeper than Muted's. Hierarchy comes from this
    // small difference plus the font, not from dropping below 4.5:1.
    return Blend(Text(palette),
                 palette.color(QPalette::Active, QPalette::Base), 0.46);
}

QColor Line(const QPalette &palette)
{
    return Blend(Text(palette),
                 palette.color(QPalette::Active, QPalette::Base), 0.82);
}

QColor Accent(const QPalette &palette)
{
    const QColor accent = palette.color(QPalette::Active, QPalette::Highlight);
    return accent.isValid() ? accent : QColor(0x2f, 0x6f, 0xeb);
}

// One red per theme: on a dark GTK base the dark reds drop to ~2:1, on white
// the light reds wash out. The pair is the same the query result errors use.
QColor Error(const QPalette &palette)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    return dark ? QColor(0xff, 0x8a, 0x80) : QColor(0xa4, 0x00, 0x22);
}

QColor Warning(const QPalette &palette)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    return dark ? QColor(0xff, 0xb7, 0x4d) : QColor(0x8a, 0x5a, 0x00);
}

QColor OkText(const QPalette &palette)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    return dark ? QColor(0x81, 0xc9, 0x95) : QColor(0x1a, 0x7f, 0x37);
}

// Info-blue for editor status underlines and inline hints: the same
// hue as the query-result info line, but with its own per-theme value
// because it is rendered on slightly different backgrounds.
QColor InfoText(const QPalette &palette)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    return dark ? QColor(0x8a, 0xb4, 0xf8) : QColor(0x17, 0x4e, 0xa6);
}

// Diff tints: per-theme fills for the snapshot compare table rows.
// Light: the traditional pastels, which contrast dark text well.
// Dark: darker, desaturated versions of the same that keep the theme
// text (white-ish) readable. Color is never the only carrier; the
// snapshot compare adds +, - and ~ text markers to every row.
QColor DiffAdded(const QPalette &palette)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    return dark ? QColor(0x1e, 0x3a, 0x1e) : QColor(0xcf, 0xe8, 0xcf);
}

QColor DiffRemoved(const QPalette &palette)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    return dark ? QColor(0x3a, 0x1e, 0x1e) : QColor(0xf4, 0xc7, 0xc3);
}

QColor DiffChanged(const QPalette &palette)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    return dark ? QColor(0x3a, 0x32, 0x1e) : QColor(0xfc, 0xe8, 0xb2);
}

QColor FocusLine(const QPalette &palette)
{
    const QColor accent = Accent(palette);
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    if (!dark)
        return accent;
    // The accent measures ~1.7:1 against Adwaita's #323232 -- below the 3:1
    // a focus indicator needs. Pulling it toward the text colour lands ~3.8:1
    // while keeping the same hue family.
    return Blend(accent, Text(palette), 0.35);
}

namespace
{

qreal LinearChannel(qreal value)
{
    value /= 255.0;
    return (value <= 0.03928) ? value / 12.92
                              : std::pow((value + 0.055) / 1.055, 2.4);
}

qreal Luminance(const QColor &color)
{
    return 0.2126 * LinearChannel(color.red()) +
           0.7152 * LinearChannel(color.green()) +
           0.0722 * LinearChannel(color.blue());
}

}  // namespace

qreal ContrastRatio(const QColor &a, const QColor &b)
{
    const qreal la = Luminance(a);
    const qreal lb = Luminance(b);
    const qreal lighter = qMax(la, lb);
    const qreal darker = qMin(la, lb);

    return (lighter + 0.05) / (darker + 0.05);
}

// The tint behind a selected row or cell, returned as the OPAQUE colour that
// will actually be on screen (accent blended toward the pane's base at the
// design strength). It must be opaque because the row primitive paints the
// fill once and the per-cell item primitive paints it again: two 27 % alpha
// layers land as ~48 %, and the strength the caller asked for is never what
// the user sees. An opaque composite is idempotent under that double paint,
// and the text contrast can be computed against exactly this colour.
//
// A dark theme needs a stronger tint than a light one: the same accent
// strength over #1e1e1e is almost invisible, while over white it is already a
// clear wash.
QColor SelectionFill(const QPalette &palette, bool focused)
{
    const QColor accent = Accent(palette);
    const QColor base = palette.color(QPalette::Active, QPalette::Base);

    const bool dark = base.lightness() < 128;
    const qreal strength = dark ? (focused ? 0.353 : 0.275)
                                : (focused ? 0.173 : 0.118);
    return Blend(base, accent, strength);
}

QColor SelectionText(const QPalette &palette, const QColor &fill)
{
    const QColor base = palette.color(QPalette::Active, QPalette::Base);
    const QColor composite = Blend(base, fill, fill.alphaF());

    const QColor normal = Text(palette);
    if (ContrastRatio(normal, composite) >= 4.5)
        return normal;

    return (Luminance(composite) > 0.45) ? QColor(Qt::black)
                                         : QColor(Qt::white);
}

QFont LabelFont(const QFont &base)
{
    QFont font = base;
    if (font.pointSizeF() > 0)
        font.setPointSizeF(qMax(7.5, font.pointSizeF() - 1.0));
    font.setWeight(QFont::DemiBold);
    font.setLetterSpacing(QFont::AbsoluteSpacing, 0.4);
    return font;
}

QFont TitleFont(const QFont &base)
{
    QFont font = base;
    if (font.pointSizeF() > 0)
        font.setPointSizeF(font.pointSizeF() + 1.5);
    font.setWeight(QFont::DemiBold);
    return font;
}

QFont FixedFont(const QFont &base, qreal delta)
{
    QFont fixed = QFontDatabase::systemFont(QFontDatabase::FixedFont);
    // The generic answer "monospace" has no Windows match when the
    // platform theme is missing -- the offscreen plugin of the unit tests
    // is exactly that case. The font then resolves to nothing and every
    // glyph paints as the missing-glyph box. Detect the miss and land on
    // a family that ships on Windows and macOS alike.
    const QFontInfo resolved(fixed);
    if (resolved.family().isEmpty() || resolved.pointSizeF() <= 0)
    {
        fixed = QFont(QStringLiteral("Courier New"));
        fixed.setStyleHint(QFont::Monospace);
    }
    if (base.pointSizeF() > 0)
        fixed.setPointSizeF(qMax(7.5, base.pointSizeF() + delta));
    return fixed;
}

QString Rgba(const QColor &color)
{
    return QStringLiteral("rgba(%1,%2,%3,%4)")
        .arg(color.red())
        .arg(color.green())
        .arg(color.blue())
        .arg(QString::number(color.alphaF(), 'f', 3));
}

QString MutedSheet(const QPalette &palette)
{
    return QStringLiteral("color: %1;").arg(Rgba(Muted(palette)));
}

QString FaintSheet(const QPalette &palette)
{
    return QStringLiteral("color: %1;").arg(Rgba(Faint(palette)));
}

void StylePill(QLabel *pill, Pill kind, const QPalette &palette)
{
    if (!pill)
        return;

    switch (kind)
    {
    case Pill::Accent:
    {
        QColor fill = Accent(palette);
        fill.setAlpha(38);
        pill->setStyleSheet(
            QStringLiteral("QLabel { color: %1; background: %2;"
                           " border-radius: 9px; padding: 1px 8px; }")
                .arg(Rgba(Blend(Accent(palette), Text(palette), 0.35)),
                     Rgba(fill)));
        break;
    }
    case Pill::Warning:
    {
        QColor fill = Warning(palette);
        fill.setAlpha(30);
        pill->setStyleSheet(
            QStringLiteral("QLabel { color: %1; background: %2;"
                           " border-radius: 9px; padding: 1px 8px; }")
                .arg(Rgba(Warning(palette)), Rgba(fill)));
        break;
    }
    case Pill::Quiet:
    default:
        pill->setStyleSheet(
            QStringLiteral("QLabel { color: %1; background: %2;"
                           " border-radius: 9px; padding: 1px 8px; }")
                .arg(Rgba(Muted(palette)),
                     Rgba(Blend(palette.color(QPalette::Base),
                                Text(palette), 0.06))));
        break;
    }
}

QString EmDash()
{
    return QString::fromUtf8("\xE2\x80\x94");
}

}  // namespace DetailStyle
