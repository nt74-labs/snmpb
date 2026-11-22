// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The watch panel: a pinned-value list on screen.
//
// The model and its rules live in watchmodel.h; this widget adds the
// toolbar (add, remove, refresh), the table and the status line. It is
// added to the workspace as its own page, like Query Results.
//
// The panel does not decide which agent it talks to: the Remote SNMP Agent
// box does that for every operation in the application, and a watch list
// that quietly queried a different agent than the bar would be a lie with
// numbers attached. Time-based polling and its graphs are the Polls feature
// (roadmap item 4), not this panel.

#ifndef WATCHPANEL_H
#define WATCHPANEL_H

#include <QWidget>

#include "watchmodel.h"

class QLabel;
class QPushButton;
class QTableView;

class Snmpb;

// The panel: toolbar, table, status line.
class WatchPanel : public QWidget
{
    Q_OBJECT

public:
    explicit WatchPanel(Snmpb *snmpb, QWidget *parent = nullptr);

public slots:
    // Adds a watch for `oid` unless it is empty or already pinned. Reports
    // the outcome in the status line; a cause-first sentence when refused.
    void addFromOid(const QString &oid);

    // Refreshes every watch, in list order, against the current agent.
    void refreshAll(void);

    void removeSelected(void);

    // Re-resolves the Object labels now that the MIB modules have finished
    // loading (the loader's LoadFinished signal). A label asked for during
    // the load came back as the "iso." skeleton walk; this is the honest
    // second chance.
    void resolveLabels(void);

signals:
    // The Add button does not own the address bar: the session routes this
    // to the bar's current OID, the same field every operation reads.
    void addFromOidRequested(void);

private:
    void updateButtons(void);
    void setStatus(const QString &text, bool error = false);
    void resolveLabel(WatchEntry *entry) const;
    void save(void) const;

    Snmpb *s;
    WatchModel m_model;
    QTableView *m_view;
    QPushButton *m_add;
    QPushButton *m_remove;
    QPushButton *m_refresh;
    QLabel *m_status;
};

#endif  // WATCHPANEL_H
