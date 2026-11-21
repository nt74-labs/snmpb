// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibicons.h"

#include <QPainter>
#include <QPainterPath>
#include <QPixmap>

namespace MibIcons
{

namespace
{

// Everything is drawn in a 16x16 grid and scaled to the requested size, so a
// glyph looks the same at 16 px in the tree and at 24 px in a future 2x theme.
constexpr qreal kGrid = 16.0;

// Fill and accent: writable. Hollow: read-only. Faint: not accessible.
bool IsWritable(MibAccess access)
{
    return access == MibAccess::ReadWrite || access == MibAccess::ReadCreate ||
           access == MibAccess::Install || access == MibAccess::InstallNotify;
}

// A palette-relative ink colour, so the same glyph works on a light and a dark
// theme without a second asset.
QColor Ink(const QPalette &palette, MibAccess access)
{
    const QColor text = palette.color(QPalette::Active, QPalette::Text);
    const QColor accent = palette.color(QPalette::Active, QPalette::Highlight);

    if (IsWritable(access))
        return accent.isValid() ? accent : QColor(0x2f, 0x6f, 0xeb);

    if (access == MibAccess::NotAccessible)
    {
        QColor faint = text;
        faint.setAlpha(70);
        return faint;
    }

    QColor neutral = text;
    neutral.setAlpha(150);
    return neutral;
}

void DrawScalar(QPainter &p, const QRectF &g, const QColor &ink, bool filled)
{
    // One value, one dot.
    const QRectF circle(g.center().x() - 4.6, g.center().y() - 4.6, 9.2, 9.2);

    if (filled)
        p.setBrush(ink);
    else
        p.setBrush(Qt::NoBrush);

    p.setPen(QPen(ink, 1.5));
    p.drawEllipse(circle);
}

void DrawBar(QPainter &p, const QRectF &g, const QColor &ink, bool filled,
             bool vertical)
{
    // A row is a horizontal bar, a column the same bar stood on end: the pair
    // is legible together and neither can be mistaken for a scalar.
    QRectF body(vertical ? g.center().x() - 4.2 : g.center().x() - 6.2,
                vertical ? g.center().y() - 6.2 : g.center().y() - 4.2,
                vertical ? 8.4 : 12.4,
                vertical ? 12.4 : 8.4);

    p.setPen(QPen(ink, 1.5));
    p.setBrush(filled ? QBrush(ink) : QBrush(Qt::NoBrush));
    p.drawRoundedRect(body, 3.0, 3.0);

    // One tick inside, so a filled bar is still a bar and not a lozenge. It is
    // punched out of the fill rather than painted over it, which keeps the gap
    // correct on both light and dark themes.
    if (filled)
    {
        p.save();
        p.setCompositionMode(QPainter::CompositionMode_Clear);
        p.setPen(QPen(Qt::black, 1.6));
    }

    if (vertical)
    {
        p.drawLine(QPointF(body.center().x(), body.top() + 3.2),
                   QPointF(body.center().x(), body.bottom() - 3.2));
    }
    else
    {
        p.drawLine(QPointF(body.left() + 3.2, body.center().y()),
                   QPointF(body.right() - 3.2, body.center().y()));
    }

    if (filled)
        p.restore();
}

void DrawTable(QPainter &p, const QRectF &g, const QColor &ink)
{
    // A 2x2 grid: a table is its columns, not a document.
    p.setPen(QPen(ink, 1.4));
    p.setBrush(Qt::NoBrush);

    const qreal cell = 4.6;
    const qreal gap = 1.4;
    const qreal originX = g.center().x() - (cell + gap / 2);
    const qreal originY = g.center().y() - (cell + gap / 2);

    for (int row = 0; row < 2; ++row)
        for (int col = 0; col < 2; ++col)
            p.drawRoundedRect(
                QRectF(originX + col * (cell + gap), originY + row * (cell + gap),
                       cell, cell),
                1.2, 1.2);
}

void DrawNotification(QPainter &p, const QRectF &g, const QColor &ink)
{
    // A bell: the one glyph whose meaning is not "a value" at all.
    QPainterPath bell;
    bell.moveTo(g.center().x() - 4.6, 10.6);
    bell.cubicTo(g.center().x() - 3.4, 9.6, g.center().x() - 3.2, 8.6,
                 g.center().x() - 3.2, 7.2);
    bell.cubicTo(g.center().x() - 3.2, 4.6, g.center().x() - 1.6, 3.2,
                 g.center().x(), 3.2);
    bell.cubicTo(g.center().x() + 1.6, 3.2, g.center().x() + 3.2, 4.6,
                 g.center().x() + 3.2, 7.2);
    bell.cubicTo(g.center().x() + 3.2, 8.6, g.center().x() + 3.4, 9.6,
                 g.center().x() + 4.6, 10.6);
    bell.closeSubpath();

    p.setPen(QPen(ink, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(Qt::NoBrush);
    p.drawPath(bell);

    // Clapper.
    p.setBrush(ink);
    p.setPen(Qt::NoPen);
    p.drawEllipse(QPointF(g.center().x(), 12.1), 1.0, 1.0);
}

void DrawGroup(QPainter &p, const QRectF &g, const QColor &ink)
{
    // Three stacked bars of decreasing width: a group holds members.
    p.setPen(QPen(ink, 1.5, Qt::SolidLine, Qt::RoundCap));
    const qreal x = g.center().x() - 5.4;
    const qreal y = g.center().y() - 3.2;

    for (int i = 0; i < 3; ++i)
    {
        const qreal width = (i == 2) ? 6.0 : 10.8;
        p.drawLine(QPointF(x, y + i * 3.2), QPointF(x + width, y + i * 3.2));
    }
}

void DrawCompliance(QPainter &p, const QRectF &g, const QColor &ink)
{
    // A checked box: MODULE-COMPLIANCE is a statement about what an agent must
    // implement.
    p.setPen(QPen(ink, 1.4));
    p.setBrush(Qt::NoBrush);
    p.drawRoundedRect(QRectF(g.center().x() - 5.4, g.center().y() - 5.4, 10.8, 10.8),
                      2.2, 2.2);

    QPainterPath check;
    check.moveTo(g.center().x() - 2.6, g.center().y() + 0.2);
    check.lineTo(g.center().x() - 0.6, g.center().y() + 2.1);
    check.lineTo(g.center().x() + 3.0, g.center().y() - 2.2);

    p.setPen(QPen(ink, 1.6, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.drawPath(check);
}

void DrawCapabilities(QPainter &p, const QRectF &g, const QColor &ink)
{
    // A chip: two pins per side of a body. Reads as "this is a capability
    // record", not as a document.
    const QRectF body(g.center().x() - 3.6, g.center().y() - 3.6, 7.2, 7.2);

    p.setPen(QPen(ink, 1.4));
    p.setBrush(Qt::NoBrush);
    p.drawRoundedRect(body, 1.6, 1.6);

    p.setPen(QPen(ink, 1.4, Qt::SolidLine, Qt::RoundCap));
    for (const qreal offset : {-1.8, 1.8})
    {
        p.drawLine(QPointF(g.center().x() + offset, body.top() - 2.2),
                   QPointF(g.center().x() + offset, body.top()));
        p.drawLine(QPointF(g.center().x() + offset, body.bottom()),
                   QPointF(g.center().x() + offset, body.bottom() + 2.2));
    }
}

QPixmap Render(MibKind kind, MibAccess access, const QPalette &palette, int size)
{
    // Two device pixels behind every logical one, then tagged with the ratio so
    // Qt scales it back down: sharp on HiDPI, unchanged elsewhere.
    constexpr qreal kRatio = 2.0;

    QPixmap pixmap(qRound(size * kRatio), qRound(size * kRatio));
    pixmap.setDevicePixelRatio(kRatio);
    pixmap.fill(Qt::transparent);

    QPainter p(&pixmap);
    p.setRenderHint(QPainter::Antialiasing, true);

    const QRectF grid(0, 0, size, size);
    p.scale(size / kGrid, size / kGrid);

    const bool writable = IsWritable(access);

    // Access is a property of variables. A table or a row is a container that
    // is never writable, so tinting it "not accessible" would paint a whole
    // level of every MIB faint for saying nothing; those glyphs stay neutral.
    const bool structural = kind == MibKind::Table || kind == MibKind::Row;

    const QColor ink = Ink(palette, structural ? MibAccess::ReadOnly : access);

    switch (kind)
    {
    case MibKind::Scalar:
        DrawScalar(p, grid, ink, writable);
        break;
    case MibKind::Column:
        DrawBar(p, grid, ink, writable, /*vertical=*/true);
        break;
    case MibKind::Row:
        DrawBar(p, grid, ink, /*filled=*/false, /*vertical=*/false);
        break;
    case MibKind::Table:
        DrawTable(p, grid, ink);
        break;
    case MibKind::Notification:
        DrawNotification(p, grid, ink);
        break;
    case MibKind::Group:
    case MibKind::NotificationGroup:
        DrawGroup(p, grid, ink);
        break;
    case MibKind::Compliance:
        DrawCompliance(p, grid, ink);
        break;
    case MibKind::Capabilities:
        DrawCapabilities(p, grid, ink);
        break;
    case MibKind::Node:
    case MibKind::ModuleIdentity:
    case MibKind::Unknown:
    default:
        // Deliberately empty: a namespace node is identified by what is under
        // it, and the expander already says there is something there.
        break;
    }

    p.end();
    return pixmap;
}

}  // namespace

QIcon ForNode(MibKind kind, MibAccess access, const QPalette &palette, int size)
{
    switch (kind)
    {
    case MibKind::Node:
    case MibKind::ModuleIdentity:
    case MibKind::Unknown:
        return QIcon();
    default:
        break;
    }

    return QIcon(Render(kind, access, palette, size));
}

QIcon ForNode(const MibNodeInfo *node, const QPalette &palette, int size)
{
    if (!node)
        return QIcon();

    return ForNode(node->Kind(), node->Access(), palette, size);
}

}  // namespace MibIcons
