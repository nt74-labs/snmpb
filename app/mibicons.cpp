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

// The 2026 hue table: one duotone hue per object family, so a column of
// glyphs reads by colour before the shapes are parsed at all. The hues are
// mid-luminance on purpose -- the same set stays readable on a light and a
// dark base -- and the stroke is nudged toward the theme's contrast corner
// (a touch darker on light, lighter on dark) without leaving the family.
QColor KindHue(MibKind kind)
{
    switch (kind)
    {
    case MibKind::Scalar:            return QColor(0x2f, 0xc2, 0xc2);  // teal
    case MibKind::Table:             return QColor(0x2f, 0xa8, 0x66);  // emerald
    case MibKind::Row:               return QColor(0xd2, 0x9a, 0x2f);  // amber
    case MibKind::Column:            return QColor(0x9a, 0x7a, 0xde);  // violet
    case MibKind::Notification:      return QColor(0xe0, 0x70, 0x4f);  // coral
    case MibKind::Group:
    case MibKind::NotificationGroup: return QColor(0x4a, 0x90, 0xd9);  // steel
    case MibKind::Compliance:        return QColor(0x3b, 0xa5, 0x5c);  // green
    case MibKind::Capabilities:      return QColor(0x72, 0x72, 0xd9);  // indigo
    case MibKind::ModuleIdentity:    return QColor(0x3d, 0x8f, 0xd1);  // blue
    case MibKind::Node:
    case MibKind::Unknown:           return QColor(0x64, 0x74, 0x8b);  // slate
    }
    return QColor(0x64, 0x74, 0x8b);
}

// What one glyph paints with. The stroke is the crisp outline; the fill is
// the two-tone body -- a solid wash for writable objects, a light wash for
// read-only ones -- and "not accessible" recedes in both.
struct KindInk
{
    QColor stroke;
    QColor fill;
    bool solid = false;
};

KindInk Inks(const QPalette &palette, MibKind kind, MibAccess access)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightnessF() < 0.5;
    const QColor hue = KindHue(kind);

    // Access is a property of variables. Containers -- a table, a row, a
    // folder, a module's tag -- are never writable, so tinting a whole level
    // of every MIB as "writable" would lie about the protocol; those glyphs
    // keep the read-only two-tone.
    const bool structural =
        kind == MibKind::Table || kind == MibKind::Row ||
        kind == MibKind::Node || kind == MibKind::Unknown ||
        kind == MibKind::ModuleIdentity;
    const MibAccess effective = structural ? MibAccess::ReadOnly : access;

    KindInk ink;
    ink.stroke = dark ? hue.lighter(115) : hue.darker(115);
    ink.solid = IsWritable(effective);
    ink.fill = hue;

    if (effective == MibAccess::NotAccessible)
    {
        ink.stroke.setAlpha(80);
        ink.fill.setAlpha(30);
        ink.solid = false;
    }
    else
    {
        ink.fill.setAlpha(ink.solid ? 255 : 80);
    }

    return ink;
}

void DrawScalar(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // One value, one dot: solid when writable, a two-tone disc otherwise.
    const QRectF circle(g.center().x() - 4.6, g.center().y() - 4.6, 9.2, 9.2);

    p.setPen(QPen(ink.stroke, 1.5));
    p.setBrush(ink.solid ? QBrush(ink.fill) : QBrush(ink.fill));
    p.drawEllipse(circle);
}

void DrawBar(QPainter &p, const QRectF &g, const KindInk &ink, bool vertical)
{
    // A row is a horizontal bar, a column the same bar stood on end: the pair
    // is legible together and neither can be mistaken for a scalar.
    QRectF body(vertical ? g.center().x() - 4.2 : g.center().x() - 6.2,
                vertical ? g.center().y() - 6.2 : g.center().y() - 4.2,
                vertical ? 8.4 : 12.4,
                vertical ? 12.4 : 8.4);

    p.setPen(QPen(ink.stroke, 1.5));
    p.setBrush(QBrush(ink.fill));
    p.drawRoundedRect(body, 3.0, 3.0);

    // One tick inside, so a filled bar is still a bar and not a lozenge. It is
    // punched out of the fill rather than painted over it, which keeps the gap
    // correct on both light and dark themes.
    p.save();
    p.setCompositionMode(QPainter::CompositionMode_Clear);
    p.setPen(QPen(Qt::black, 1.6));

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

    p.restore();
}

void DrawTable(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // One sheet with ruled cells: the reading a user does on a table browser
    // is "spreadsheet of instances". The sheet carries the family's light
    // wash under the rules -- a table is never writable, so it always shows
    // the two-tone.
    const QRectF sheet(g.center().x() - 5.4, g.center().y() - 5.0, 10.8, 10.0);

    p.setPen(QPen(ink.stroke, 1.4));
    p.setBrush(QBrush(ink.fill));
    p.drawRoundedRect(sheet, 1.8, 1.8);

    p.setPen(QPen(ink.stroke, 1.2));
    // Header rule: two instance rows below it.
    p.drawLine(QPointF(sheet.left(), sheet.top() + 3.6),
               QPointF(sheet.right(), sheet.top() + 3.6));
    // One column rule: the sheet is a grid, not a document.
    p.drawLine(QPointF(sheet.center().x(), sheet.top() + 3.6),
               QPointF(sheet.center().x(), sheet.bottom()));
}

void DrawFolder(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // A folder, in one outline stroke with the family's light wash behind it:
    // the tab slants into the body the way the file-manager glyphs every
    // modern desktop uses. A namespace node holds objects the way a folder
    // holds files.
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

    p.setPen(QPen(ink.stroke, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(QBrush(ink.fill));
    p.drawPath(folder);
}

void DrawTag(QPainter &p, const QRectF &g, const KindInk &ink)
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

    p.setPen(QPen(ink.stroke, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(QBrush(ink.fill));
    p.drawPath(tag);

    // The hole, punched out of the fill.
    p.save();
    p.setCompositionMode(QPainter::CompositionMode_Clear);
    p.setBrush(Qt::black);
    p.setPen(Qt::NoPen);
    p.drawEllipse(QPointF(g.center().x() - 3.0, g.center().y() - 2.4), 0.9, 0.9);
    p.restore();
}

void DrawNotification(QPainter &p, const QRectF &g, const KindInk &ink)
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

    p.setPen(QPen(ink.stroke, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(QBrush(ink.fill));
    p.drawPath(bell);

    // Clapper, in the stroke ink so it holds its own weight.
    p.setBrush(ink.stroke);
    p.setPen(Qt::NoPen);
    p.drawEllipse(QPointF(g.center().x(), 12.1), 1.0, 1.0);
}

void DrawGroup(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // Three stacked bars of decreasing width: a group holds members. The
    // bars are strokes in the family ink; the two-tone would read as a
    // hamburger button here, which is a different glyph in 2026 too.
    p.setPen(QPen(ink.stroke, 1.5, Qt::SolidLine, Qt::RoundCap));
    const qreal x = g.center().x() - 5.4;
    const qreal y = g.center().y() - 3.2;

    for (int i = 0; i < 3; ++i)
    {
        const qreal width = (i == 2) ? 6.0 : 10.8;
        p.drawLine(QPointF(x, y + i * 3.2), QPointF(x + width, y + i * 3.2));
    }
}

void DrawCompliance(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // A checked box: MODULE-COMPLIANCE is a statement about what an agent must
    // implement.
    p.setPen(QPen(ink.stroke, 1.4));
    p.setBrush(QBrush(ink.fill));
    p.drawRoundedRect(QRectF(g.center().x() - 5.4, g.center().y() - 5.4, 10.8, 10.8),
                      2.2, 2.2);

    // The check is punched out of the fill, so it stays correct on both
    // themes no matter how strong the wash is.
    p.save();
    p.setCompositionMode(QPainter::CompositionMode_Clear);
    QPainterPath check;
    check.moveTo(g.center().x() - 2.6, g.center().y() + 0.2);
    check.lineTo(g.center().x() - 0.6, g.center().y() + 2.1);
    check.lineTo(g.center().x() + 3.0, g.center().y() - 2.2);

    p.setPen(QPen(Qt::black, 1.6, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.drawPath(check);
    p.restore();
}

void DrawCapabilities(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // A chip: two pins per side of a body. Reads as "this is a capability
    // record", not as a document.
    const QRectF body(g.center().x() - 3.6, g.center().y() - 3.6, 7.2, 7.2);

    p.setPen(QPen(ink.stroke, 1.4));
    p.setBrush(QBrush(ink.fill));
    p.drawRoundedRect(body, 1.6, 1.6);

    p.setPen(QPen(ink.stroke, 1.4, Qt::SolidLine, Qt::RoundCap));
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

    const QRectF grid(0, 0, kGrid, kGrid);
    // The 16x16 grid stretched across the pixmap's device pixels: the
    // glyph fills the whole image at every size and ratio.
    const qreal scale = static_cast<qreal>(size) * kRatio / kGrid;
    p.scale(scale, scale);

    const KindInk ink = Inks(palette, kind, access);

    switch (kind)
    {
    case MibKind::Scalar:
        DrawScalar(p, grid, ink);
        break;
    case MibKind::Column:
        DrawBar(p, grid, ink, /*vertical=*/true);
        break;
    case MibKind::Row:
        DrawBar(p, grid, ink, /*vertical=*/false);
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
// draws the folder rather than nothing (the eye could not otherwise tell
// "objects below" from "the label of a leaf"), but it is structural -- never
// writable, since a folder tinted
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
