// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The MIB tree's glyph vocabulary.
//
// The 2.0 tree used a folder for every namespace node, a coloured circle for
// every leaf and a small "i" for everything typed -- which told a reader
// nothing beyond "this is a tree row". The reference product (iReasoning)
// encodes access in the leaf itself: a green dot for read-only, a pen for
// read-write. That is the right question to answer at a glance, but its two
// unrelated pictograms are hard to compare down a column.
//
// So the vocabulary here answers two questions with one shape:
//
//   * shape says what kind of object it is (scalar, column, row, table,
//     notification, group, compliance, capabilities);
//   * fill and colour say whether a manager may write it.
//
// Filled + accent = writable. Hollow + neutral = read-only. Faint = not
// accessible (a table, a row, an index column). Shape carries the meaning and
// colour only reinforces it, so the tree still reads in greyscale and to a
// colour-blind operator.
//
// Everything is drawn with QPainter rather than shipped as SVG: the tint has
// to follow the palette (light and dark themes), and a 16 px glyph drawn at
// the device pixel ratio stays sharp on a HiDPI screen without four sizes of
// each asset in the resource file.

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
