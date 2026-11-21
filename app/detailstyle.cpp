// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "detailstyle.h"

#include <QFontDatabase>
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
    return Blend(Text(palette),
                 palette.color(QPalette::Active, QPalette::Base), 0.45);
}

QColor Faint(const QPalette &palette)
{
    return Blend(Text(palette),
                 palette.color(QPalette::Active, QPalette::Base), 0.62);
}

QColor Accent(const QPalette &palette)
{
    const QColor accent = palette.color(QPalette::Active, QPalette::Highlight);
    return accent.isValid() ? accent : QColor(0x2f, 0x6f, 0xeb);
}

QColor Warning(void)
{
    return QColor(0xc0, 0x4a, 0x2b);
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

QColor SelectionFill(const QPalette &palette, bool focused)
{
    QColor fill = Accent(palette);

    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightness() < 128;
    fill.setAlpha(dark ? (focused ? 90 : 70) : (focused ? 44 : 30));

    return fill;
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
        QColor fill = Warning();
        fill.setAlpha(30);
        pill->setStyleSheet(
            QStringLiteral("QLabel { color: %1; background: %2;"
                           " border-radius: 9px; padding: 1px 8px; }")
                .arg(Rgba(Warning()), Rgba(fill)));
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

QString EmDash(void)
{
    return QString::fromUtf8("\xE2\x80\x94");
}

}  // namespace DetailStyle
