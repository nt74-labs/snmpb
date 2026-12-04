// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The MIB tree's glyph vocabulary.
//
// The reference products (MG-SOFT, iReasoning) answer two questions at a
// glance in their trees: what kind of object is this row, and may a manager
// write it. Their icon tables are the standard vocabulary -- folder for a
// namespace, dot for a scalar, grid for a table, bars for row and column, a
// bell for notifications -- and this tree keeps those shapes.
//
// What SnmpB adds is the 2026 layer: every object family carries its own
// duotone hue, so a column of glyphs sorts by colour before the shapes are
// parsed at all -- teal for values, emerald for tables, violet for columns,
// amber for rows, coral for notifications, steel for groups. The shapes stay
// the MIB-tool standard; the colour is the index into them.
//
// The two-tone rules:
//
//   * shape and hue say what kind of object it is;
//   * a solid fill says writable (read-write, read-create);
//   * a light wash in the same hue says read-only;
//   * a greyed-out glyph says not accessible.
//
// Containers -- a table, a row, a folder, a module tag -- never claim write
// access and always show the light wash; only variables can be written.
//
// Everything is drawn with QPainter rather than shipped as SVG: the tints
// have to follow the palette (light and dark themes), and a 16 px glyph drawn
// at the device pixel ratio stays sharp on a HiDPI screen without four sizes
// of each asset in the resource file.

#ifndef MIBICONS_H
#define MIBICONS_H

#include <QIcon>
#include <QPalette>

#include "mibbackend.h"

namespace MibIcons
{

// The glyph for one node, tinted for the given palette. Every kind has a
// glyph: a namespace node draws a quiet outline folder, so a private-MIB
// subtree still reads as structure and not as an unlabelled row.
QIcon ForNode(MibKind kind, MibAccess access, const QPalette &palette,
              int size = 16);

// Same, for a node handle. Table and row glyphs ignore access: a table is
// never writable, only its columns are.
QIcon ForNode(const MibNodeInfo *node, const QPalette &palette, int size = 16);

}  // namespace MibIcons

#endif  // MIBICONS_H
