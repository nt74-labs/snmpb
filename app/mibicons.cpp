// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibicons.h"

#include <QHash>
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
    // One sheet with ruled cells: the reading a user does on a table browser
    // is "spreadsheet of instances", and four separate rounded squares read as
    // "widgets". The header rule is slightly heavier than the interior rules,
    // the way a sheet has a header row.
    const QRectF sheet(g.center().x() - 5.4, g.center().y() - 5.0, 10.8, 10.0);

    p.setPen(QPen(ink, 1.4));
    p.setBrush(Qt::NoBrush);
    p.drawRoundedRect(sheet, 1.8, 1.8);

    p.setPen(QPen(ink, 1.2));
    // Header rule: two instance rows below it.
    p.drawLine(QPointF(sheet.left(), sheet.top() + 3.6),
               QPointF(sheet.right(), sheet.top() + 3.6));
    // One column rule: the sheet is a grid, not a document.
    p.drawLine(QPointF(sheet.center().x(), sheet.top() + 3.6),
               QPointF(sheet.center().x(), sheet.bottom()));
}

void DrawFolder(QPainter &p, const QRectF &g, const QColor &ink)
{
    // A folder, in one outline stroke: the tab slants into the body the way
    // the file-manager glyphs every modern desktop uses. A namespace node
    // holds objects the way a folder holds files; the old 2.0 tree used a
    // heavy filled folder for it, which competed with the real objects.
    // Single-path outline keeps it one weight with the rest of the vocabulary.
    QPainterPath folder;

    const qreal left = g.center().x() - 5.3;
    const qreal right = g.center().x() + 5.3;
    const qreal bottom = g.center().y() + 4.6;
    const qreal tabTop = g.center().y() - 4.6;
    const qreal bodyTop = g.center().y() - 2.6;
    const qreal tabEnd = g.center().x() - 1.6;

    // Up the left side, across the tab, slanting down into the body, then
    // round the three visible corners.
    folder.moveTo(left + 1.2, tabTop);
    folder.lineTo(tabEnd, tabTop);
    folder.lineTo(tabEnd + 1.9, bodyTop);
    folder.lineTo(right - 1.2, bodyTop);
    folder.quadTo(right, bodyTop, right, bodyTop + 1.2);
    folder.lineTo(right, bottom - 1.2);
    folder.quadTo(right, bottom, right - 1.2, bottom);
    folder.lineTo(left + 1.2, bottom);
    folder.quadTo(left, bottom, left, bottom - 1.2);
    folder.lineTo(left, tabTop + 1.2);
    folder.quadTo(left, tabTop, left + 1.2, tabTop);

    p.setPen(QPen(ink, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(Qt::NoBrush);
    p.drawPath(folder);
}

void DrawTag(QPainter &p, const QRectF &g, const QColor &ink)
{
    // A tag: MODULE-IDENTITY is a label attached to a module -- name,
    // contact, revision history. The hole marks it as "this identifies".
    QPainterPath tag;

    const qreal pointX = g.center().x() + 5.2;
    const qreal tipY = g.center().y();

    tag.moveTo(pointX, tipY - 2.0);
    tag.lineTo(pointX, tipY + 2.0);
    tag.quadTo(pointX, tipY + 2.9, pointX - 0.7, tipY + 3.6);
    tag.lineTo(g.center().x() - 0.8, g.center().y() + 4.9);
    tag.quadTo(g.center().x() - 1.6, g.center().y() + 5.4,
               g.center().x() - 2.3, g.center().y() + 4.9);
    tag.lineTo(g.center().x() - 5.0, tipY + 1.7);
    tag.quadTo(g.center().x() - 5.5, tipY + 1.1, g.center().x() - 5.5, tipY + 0.4);
    tag.lineTo(g.center().x() - 5.5, g.center().y() - 3.8);
    tag.quadTo(g.center().x() - 5.5, g.center().y() - 4.9,
               g.center().x() - 4.4, g.center().y() - 4.9);
    tag.lineTo(g.center().x() - 0.2, g.center().y() - 4.9);
    tag.quadTo(g.center().x() + 0.7, g.center().y() - 4.9,
               g.center().x() + 1.2, g.center().y() - 4.3);
    tag.lineTo(pointX, tipY - 2.0);

    p.setPen(QPen(ink, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(Qt::NoBrush);
    p.drawPath(tag);

    // The hole.
    p.setBrush(ink);
    p.setPen(Qt::NoPen);
    p.drawEllipse(QPointF(g.center().x() - 3.0, g.center().y() - 2.4), 0.9, 0.9);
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
    case MibKind::Unknown:
        // A namespace node holds objects; the folder says "there is structure
        // under here" without claiming the node itself has clauses.
        DrawFolder(p, grid, ink);
        break;
    case MibKind::ModuleIdentity:
        DrawTag(p, grid, ink);
        break;
    default:
        break;
    }

    p.end();
    return pixmap;
}

// The glyph choice, kept apart from the cache in ForNode(): a namespace node
// draws the folder rather than nothing (a private-MIB subtree used to render
// as bare text, and the eye could not tell "objects below" from "the label of
// a leaf"), but it is structural -- never writable, since a folder tinted
// "writable" would claim the user can edit the OID tree.
QIcon RenderIcon(MibKind kind, MibAccess access, const QPalette &palette,
                 int size)
{
    switch (kind)
    {
    case MibKind::Node:
    case MibKind::ModuleIdentity:
    case MibKind::Unknown:
        return QIcon(Render(kind, MibAccess::ReadOnly, palette, size));
    default:
        return QIcon(Render(kind, access, palette, size));
    }
}

}  // namespace

// Icons are shared, not rendered per node: the full MIB tree is tens of
// thousands of rows with a dozen distinct glyphs. Rendering one pixmap per
// node spent about 100 MB of heap and roughly a second of start-up in this
// container before anything was on screen. The cache key carries the palette
// colours the glyph depends on, so a theme change gets fresh icons while the
// common case (same theme, same node) pays for one render per glyph.
QIcon ForNode(MibKind kind, MibAccess access, const QPalette &palette, int size)
{
    static QHash<QString, QIcon> cache;

    const QColor accent = palette.color(QPalette::Active, QPalette::Highlight);
    const QColor base = palette.color(QPalette::Active, QPalette::Base);
    const QString key = QStringLiteral("%1|%2|%3|%4|%5")
                            .arg(int(kind))
                            .arg(int(access))
                            .arg(size)
                            .arg(accent.rgba(), 8, 16, QLatin1Char('0'))
                            .arg(base.rgba(), 8, 16, QLatin1Char('0'));

    const auto it = cache.constFind(key);
    if (it != cache.constEnd())
        return it.value();

    const QIcon icon = RenderIcon(kind, access, palette, size);
    cache.insert(key, icon);
    return icon;
}

QIcon ForNode(const MibNodeInfo *node, const QPalette &palette, int size)
{
    if (!node)
        return QIcon();

    return ForNode(node->Kind(), node->Access(), palette, size);
}

}  // namespace MibIcons
