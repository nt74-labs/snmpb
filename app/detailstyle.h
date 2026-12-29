// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The visual vocabulary shared by the object details pane and the result
// inspector.
//
// Both windows answer the same question -- "what is this object, and what does
// its value mean?" -- so they must not drift into two type scales, two muted
// greys and two pill shapes. Everything colour- and type-related that more
// than one widget needs lives here; the widgets keep only layout.
//
// The rules are deliberately small:
//
//   * labels are one size under the body, DemiBold, with a little tracking,
//     in a muted ink. A label is a signpost, not content.
//   * values are the normal text colour; the eye lands on them.
//   * a pill is the only place colour carries meaning, and only for the two
//     facts that change what the user can do: access and a warning status.
//   * the accent follows QPalette::Highlight, so a theme change is enough to
//     re-tint the whole application.
//
// No hard-coded palette is used for text, so light and dark themes both work.

#ifndef DETAILSTYLE_H
#define DETAILSTYLE_H

#include <QColor>
#include <QFont>
#include <QString>

class QLabel;
class QPalette;

namespace DetailStyle
{

// Blend `b` into `a`; t=0 is a, t=1 is b.
QColor Blend(const QColor &a, const QColor &b, qreal t);

QColor Text(const QPalette &palette);
QColor Muted(const QPalette &palette);   // labels
QColor Faint(const QPalette &palette);   // quiet values
QColor Accent(const QPalette &palette);
// Hairline used by every card frame and separator: the text colour pulled
// most of the way back to the base, so it stays visible in both themes.
QColor Line(const QPalette &palette);

// Semantic colours. All are theme-picked: one red that reads on dark and a
// different one that reads on light (the same rule the query result errors
// use), likewise for warning amber and the "no problems" green. Nothing in
// the app hard-codes them; tst_detailstyle pins every pair at WCAG AA.
QColor Error(const QPalette &palette);   // errors, failing rows
QColor Warning(const QPalette &palette); // deprecated / obsolete
QColor OkText(const QPalette &palette);  // "lint: no problems"
QColor InfoText(const QPalette &palette); // editor status, hints
QColor DiffAdded(const QPalette &palette);
QColor DiffRemoved(const QPalette &palette);
QColor DiffChanged(const QPalette &palette);
// A line colour for focus borders and the selected-tab underline: the accent
// does not reach 3:1 against a dark GTK base, so on dark it is pulled toward
// the text colour until it does (light keeps the accent).
QColor FocusLine(const QPalette &palette);

// The fill for a selected row or cell: the opaque accent-over-base composite
// (see the definition for why it is not translucent).
QColor SelectionFill(const QPalette &palette, bool focused);

// The text colour to draw on that tint. Normally the theme's normal text
// colour -- a selected row should not turn white-on-blue just because it is
// selected. If the theme's own text colour cannot reach WCAG AA contrast on
// the fill, fall back to black or white by luminance, so a selected row is
// readable under any palette.
QColor SelectionText(const QPalette &palette, const QColor &fill);

// WCAG 2.2 relative-luminance contrast, 1..21. Exposed for the test.
qreal ContrastRatio(const QColor &a, const QColor &b);

// One size under the body, DemiBold, slightly tracked.
QFont LabelFont(const QFont &base);

// The object name at the top of a pane.
QFont TitleFont(const QFont &base);

// Fixed-pitch font, one notch under the body size, for OIDs and values.
QFont FixedFont(const QFont &base, qreal delta = -0.5);

QString Rgba(const QColor &color);

// "color: …" stylesheets for a label or a value cell.
QString MutedSheet(const QPalette &palette);
QString FaintSheet(const QPalette &palette);

enum class Pill
{
    Quiet,      // a word that is information, not a warning
    Accent,     // writable: the one capability that changes what happens next
    Warning     // deprecated, obsolete, error
};

// Applies the pill shape and colours to a label. The text is not changed.
void StylePill(QLabel *pill, Pill kind, const QPalette &palette);

// The em dash used for "this clause exists and the MIB leaves it empty".
QString EmDash();

}  // namespace DetailStyle

#endif  // DETAILSTYLE_H
