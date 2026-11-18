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

class QApplication;
class QDialog;
class QFont;

namespace UiMetrics
{

// Installs the metrics style and the dialogue tuner. Must run after
// QApplication exists and before the first widget is built.
void Install(QApplication &app);

// Effective height of an interactive control (combo box, button, line edit,
// spin box, tool button), in device-independent pixels.
int ControlHeight(void);

// Content margin and spacing used by every dialogue.
int DialogMargin(void);
int DialogSpacing(void);

// Applies the dialogue metrics. Called by the tuner on show; safe to call
// twice, and idempotent for a given dialogue.
void TuneDialog(QDialog *dialog);

// Exposed for the unit test: the height the metrics demand for a font.
int ControlHeightFor(const QFont &font);

} // namespace UiMetrics

#endif // UIMETRICS_H
