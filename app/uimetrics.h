// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Application-wide control metrics.
//
// The widget sizes in the .ui files were drawn in 2004, at whatever the then
// current style produced, and every dialogue had its own idea of how much
// padding a form needs (margins of 0, 1, 9 and 11 are all present). That is
// the opposite of what the usability standards ask for.
//
// The basis used here:
//
//   ISO 9241-110  consistency and self-descriptiveness: one control size and
//                 one spacing scale for the whole application.
//   ISO 9241-112  legibility: controls grow with the text they contain, never
//                 below a legible height.
//   WCAG 2.2 SC 2.5.8  pointer targets are at least 24x24 CSS px.
//   Platform HIGs     macOS uses 28 px controls, GNOME/KDE 30-32 px; 28 px is
//                 the common floor and is used as the minimum.
//
// Sizes are derived from the application font, not hard-coded pixels, so a
// user who raises their font size gets taller controls instead of clipped
// text.

#ifndef UIMETRICS_H
#define UIMETRICS_H

#include <QStringList>

class QApplication;
class QDialog;
class QFont;
class QHeaderView;
class QLayout;

namespace UiMetrics
{

// Installs the metrics style and the dialogue tuner. Must run after
// QApplication exists and before the first widget is built.
void Install(QApplication &app);

// Effective height of an interactive control (combo box, button, line edit,
// spin box, tool button), in device-independent pixels.
int ControlHeight();

// Content margin and spacing used by every dialogue.
int DialogMargin();
int DialogSpacing();

// One layout scale for every workspace page and every dialogue. Keeping the
// page shell and the dialog shell on the same numbers is what makes the
// windows read as one application rather than a collection of panes.
int PageMargin();
int PageSpacing();
int ControlSpacing();

// Applies the page shell margins and spacing to a top-level page layout.
void ApplyPageLayout(QLayout *layout);

// Applies the dialogue metrics. Called by the tuner on show; safe to call
// twice, and idempotent for a given dialogue.
void TuneDialog(QDialog *dialog);

// Exposed for the unit test: the height the metrics demand for a font.
int ControlHeightFor(const QFont &font);

// A table of variable bindings or notifications is a grid, not a form, and
// Qt's default for a header is one style width for every column (100 px in
// Fusion). That fits neither a row number nor an OID: short columns waste
// space, long ones clip, and the sheet does not reach the right edge.
//
// The convention every desktop grid follows -- Excel's AutoFit, Finder's list
// view, Windows Explorer's details view, and the macOS, Windows and GNOME
// table guidance -- is three rules, applied here:
//
//   1. a column wide enough for its header and the widest value it normally
//      holds (measured from the font, not from the model: measuring 3 000
//      rows on every insert is the quadratic mistake this avoids);
//   2. one elastic column that absorbs the spare width, so the grid always
//      ends at the frame instead of leaving a dead strip;
//   3. a floor below which a section cannot be dragged, and every measured
//      column still Interactive -- double-clicking a section handle fits it to
//      the actual contents, which is Qt's built-in AutoFit.
//
// `samples` is indexed by section; an empty string measures just the header.
// `elasticSection` is the section that stretches (-1 for none).
void SizeColumns(QHeaderView *header, const QStringList &samples,
                 int elasticSection = -1, int minimum = 40);

// The width rule above, for one section. Public so the unit test can assert it
// without a screen.
int ColumnWidth(const QHeaderView *header, int section, const QString &sample);

} // namespace UiMetrics

#endif // UIMETRICS_H
