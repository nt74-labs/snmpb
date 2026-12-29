// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The application-wide look.
//
// SnmpB 2.0 inherited its look from whatever style the platform offered: a
// Windows 98 tree on an unthemed Linux X server, a hard blue selection bar
// that turned selected text white-on-blue, tabs and group boxes out of three
// different eras. The tree, results and inspector panes already share a
// vocabulary through detailstyle.h; this module applies it to the rest of the
// application.
//
// Three layers:
//
//   1. Fusion, as the base style. It is the one Qt style that draws the same
//      on every platform, so a screenshot from macOS and one from the test
//      container show the same application. Modernisation that depends on the
//      host theme is not modernisation, it is a lottery.
//   2. A proxy style for the things Qt stylesheets cannot reach: the chevron
//      branch indicator, and the selection paint of item views. Every tree and
//      table in the application selects the same way -- a soft accent tint
//      with text colour chosen for WCAG AA contrast against it -- instead of
//      the platform's opaque bar. Rounded corners where a row is one item
//      (trees), square where a row is many cells (tables), so adjacent cells
//      join without seams.
//   3. A stylesheet rebuilt from the live palette: slim scrollbars, flat
//      document tabs with an accent underline, card-like group boxes,
//      hairline inputs, quiet buttons and menus. Colours are derived from
//      QPalette, never hard-coded, so a dark theme needs no second copy.

#ifndef APPSTYLE_H
#define APPSTYLE_H

class QApplication;
class QLabel;

namespace AppStyle
{

// Installs the base style, the proxy and the stylesheet. Call once, after
// QApplication exists and before any widget is constructed.
void Install(QApplication &app);

// Applies the one section-heading voice used by page, dock and pane labels:
// a small DemiBold muted label, so headings do not compete with content.
void StyleSectionHeader(QLabel *label);

}  // namespace AppStyle

#endif  // APPSTYLE_H
