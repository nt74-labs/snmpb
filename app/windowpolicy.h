// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#ifndef SNMPB_WINDOWPOLICY_H
#define SNMPB_WINDOWPOLICY_H

#include <QWidget>

// Window layer policy in one place. Modeless tool windows (Agent
// Simulator, Trap Sender, Snapshot Compare, Variable Binding detail,
// Manual Browser) stay above the main window without blocking it; the
// MIB Editor stays a normal document window; modal dialogs parent to
// the window they belong to.
namespace WindowPolicy
{

// Marks a window as a modeless tool window owned by its parent's
// window: it stays above the owner while the owner stays usable.
inline void MakeTool(QWidget *window)
{
    window->setWindowFlag(Qt::Tool, true);
    window->setWindowModality(Qt::NonModal);
}

// Brings an open or reused window to the front and focuses it.
inline void RaiseAndFocus(QWidget *window)
{
    if (window->isMinimized())
        window->showNormal();
    window->show();
    window->raise();
    window->activateWindow();
}

} // namespace WindowPolicy

#endif // SNMPB_WINDOWPOLICY_H
