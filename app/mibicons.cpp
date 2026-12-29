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
           access == MibAccess::WriteOnly || access == MibAccess::Install ||
           access == MibAccess::InstallNotify;
}

// The 2026 hue table: one duotone hue per object family, so a column of
// glyphs reads by colour before the shapes are parsed at all. The hues are
// mid-luminance for dark bases; the two that fail the WCAG 3:1 non-text
// minimum on light (teal 2.18:1, amber 2.50:1) carry per-theme values
// here so their light-theme stroke clears the bar. The other colors
// already pass both themes at mid-luminance.
QColor KindHue(MibKind kind, bool dark)
{
    switch (kind)
    {
    case MibKind::Scalar:
        return dark ? QColor(0x2f, 0xc2, 0xc2)
                    : QColor(0x0e, 0x7c, 0x7c);   // teal, darkened for light
    case MibKind::Table:             return QColor(0x2f, 0xa8, 0x66);  // emerald
    case MibKind::Row:
        return dark ? QColor(0xd2, 0x9a, 0x2f)
                    : QColor(0x8a, 0x5a, 0x00);   // amber, darkened for light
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
    QColor mark;
};

KindInk Inks(const QPalette &palette, MibKind kind, MibAccess access)
{
    const bool dark =
        palette.color(QPalette::Active, QPalette::Base).lightnessF() < 0.5;
    const QColor hue = KindHue(kind, dark);
    const QColor base = palette.color(QPalette::Active, QPalette::Base);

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
    ink.mark = base;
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
    // One value, one dot: larger and ringed, solid when writable.
    const QPointF center = g.center();

    p.setPen(QPen(ink.stroke, 1.8));
    p.setBrush(QBrush(ink.fill));
    p.drawEllipse(center, 5.0, 5.0);

    if (!ink.solid)
    {
        p.setBrush(Qt::NoBrush);
        p.setPen(QPen(ink.stroke, 1.0));
        p.drawEllipse(center, 2.4, 2.4);
    }
}

void DrawRow(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // A table entry: a small document with a folded corner and two text
    // rules. It reads as "one row of content" rather than a bare bar.
    const QPointF center = g.center();
    const qreal left = center.x() - 4.4;
    const qreal right = center.x() + 4.4;
    const qreal top = center.y() - 5.4;
    const qreal bottom = center.y() + 5.4;
    const qreal fold = 2.6;

    QPainterPath sheet;
    sheet.moveTo(left, top);
    sheet.lineTo(right - fold, top);
    sheet.lineTo(right, top + fold);
    sheet.lineTo(right, bottom);
    sheet.lineTo(left, bottom);
    sheet.closeSubpath();

    p.setPen(QPen(ink.stroke, 1.4, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(QBrush(ink.fill));
    p.drawPath(sheet);

    p.setPen(QPen(ink.stroke, 1.2, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.drawLine(QPointF(right - fold, top), QPointF(right - fold, top + fold));
    p.drawLine(QPointF(right - fold, top + fold), QPointF(right, top + fold));
    p.drawLine(QPointF(left + 1.7, center.y() + 0.8),
               QPointF(right - 1.7, center.y() + 0.8));
    p.drawLine(QPointF(left + 1.7, center.y() + 2.8),
               QPointF(right - 2.6, center.y() + 2.8));
}

void DrawColumn(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // One column cell with a header band: the pair of rules says "column",
    // not "vertical bar".
    const QPointF center = g.center();
    const QRectF body(center.x() - 4.2, center.y() - 5.4, 8.4, 10.8);

    QPainterPath cell;
    cell.addRoundedRect(body, 1.8, 1.8);

    p.setPen(QPen(ink.stroke, 1.5));
    p.setBrush(QBrush(ink.fill));
    p.drawPath(cell);

    p.save();
    p.setClipPath(cell);
    QColor band = ink.stroke;
    band.setAlpha(ink.solid ? 255 : 120);
    p.fillRect(QRectF(body.left(), body.top(), body.width(), 3.4), band);
    p.restore();

    p.setPen(QPen(ink.stroke, 1.2));
    p.drawLine(QPointF(body.left(), body.top() + 3.4),
               QPointF(body.right(), body.top() + 3.4));
    p.drawLine(QPointF(body.left() + 1.4, body.top() + 7.2),
               QPointF(body.right() - 1.4, body.top() + 7.2));
}

void DrawTable(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // A wide grid with a shaded header band and two body rows.
    const QPointF center = g.center();
    const QRectF sheet(center.x() - 5.8, center.y() - 5.4, 11.6, 10.8);

    QPainterPath grid;
    grid.addRoundedRect(sheet, 1.8, 1.8);

    p.setPen(QPen(ink.stroke, 1.5));
    p.setBrush(QBrush(ink.fill));
    p.drawPath(grid);

    p.save();
    p.setClipPath(grid);
    QColor band = ink.stroke;
    band.setAlpha(120);
    p.fillRect(QRectF(sheet.left(), sheet.top(), sheet.width(), 3.4), band);
    p.restore();

    p.setPen(QPen(ink.stroke, 1.2));
    p.drawLine(QPointF(sheet.left(), sheet.top() + 3.4),
               QPointF(sheet.right(), sheet.top() + 3.4));
    p.drawLine(QPointF(sheet.left(), sheet.top() + 7.0),
               QPointF(sheet.right(), sheet.top() + 7.0));
    p.drawLine(QPointF(sheet.center().x(), sheet.top()),
               QPointF(sheet.center().x(), sheet.bottom()));
}

void DrawFolder(QPainter &p, const QRectF &g, const KindInk &ink)
{
    // A proper folder silhouette: a tab on the left, a sloped shoulder into
    // the body, and a clear outline with the family's light wash.
    const QPointF center = g.center();
    const qreal left = center.x() - 5.6;
    const qreal right = center.x() + 5.6;
    const qreal top = center.y() - 5.0;
    const qreal bottom = center.y() + 4.8;
    const qreal bodyTop = top + 3.0;
    const qreal tabEnd = center.x() - 1.4;

    QPainterPath folder;
    folder.moveTo(left + 1.0, top);
    folder.lineTo(tabEnd, top);
    folder.quadTo(tabEnd + 0.6, top, tabEnd + 0.9, top + 0.7);
    folder.lineTo(tabEnd + 1.8, bodyTop - 0.3);
    folder.quadTo(tabEnd + 2.2, bodyTop, tabEnd + 3.0, bodyTop);
    folder.lineTo(right - 1.0, bodyTop);
    folder.quadTo(right, bodyTop, right, bodyTop + 1.0);
    folder.lineTo(right, bottom - 1.0);
    folder.quadTo(right, bottom, right - 1.0, bottom);
    folder.lineTo(left + 1.0, bottom);
    folder.quadTo(left, bottom, left, bottom - 1.0);
    folder.lineTo(left, top + 1.0);
    folder.quadTo(left, top, left + 1.0, top);
    folder.closeSubpath();

    p.setPen(QPen(ink.stroke, 1.5, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
    p.setBrush(QBrush(ink.fill));
    p.drawPath(folder);
}

void DrawAccessBadge(QPainter &p, const QRectF &g, const KindInk &ink,
                     bool readCreate)
{
    // A writable object's badge sits in the lower-right corner: plus for
    // read-create (this value can be created), pencil for read-write.
    const QPointF center(g.right() - 3.0, g.bottom() - 3.0);

    p.save();
    p.setPen(Qt::NoPen);
    p.setBrush(QBrush(ink.stroke));
    p.drawEllipse(center, 3.0, 3.0);

    p.setPen(QPen(ink.mark, 1.5, Qt::SolidLine, Qt::RoundCap));
    if (readCreate)
    {
        p.drawLine(QPointF(center.x() - 1.6, center.y()),
                   QPointF(center.x() + 1.6, center.y()));
        p.drawLine(QPointF(center.x(), center.y() - 1.6),
                   QPointF(center.x(), center.y() + 1.6));
    }
    else
    {
        p.drawLine(QPointF(center.x() - 1.5, center.y() + 1.5),
                   QPointF(center.x() + 1.3, center.y() - 1.3));
        p.drawLine(QPointF(center.x() + 1.3, center.y() - 1.3),
                   QPointF(center.x() + 1.9, center.y() - 0.7));
        p.drawLine(QPointF(center.x() - 1.5, center.y() + 1.5),
                   QPointF(center.x() - 1.9, center.y() + 1.1));
    }
    p.restore();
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
    // QPainter already scales the logical canvas by the pixmap device pixel
    // ratio; the 16x16 grid only needs the logical size mapped onto it.
    const qreal scale = static_cast<qreal>(size) / kGrid;
    p.scale(scale, scale);

    const KindInk ink = Inks(palette, kind, access);

    switch (kind)
    {
    case MibKind::Scalar:
        DrawScalar(p, grid, ink);
        break;
    case MibKind::Column:
        DrawColumn(p, grid, ink);
        break;
    case MibKind::Row:
        DrawRow(p, grid, ink);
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
    if (ink.solid)
    {
        const bool readCreate =
            access == MibAccess::ReadCreate ||
            access == MibAccess::Install ||
            access == MibAccess::InstallNotify;
        DrawAccessBadge(p, grid, ink, readCreate);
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
