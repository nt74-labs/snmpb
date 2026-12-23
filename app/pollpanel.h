// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The polls panel: the managed list, the graph and the statistics.
//
// A poll is a named monitor — interval, agents, variables — that keeps
// running while the user works somewhere else in the application. It is the
// one feature that deliberately overrides the Remote SNMP Agent box: the
// agents a poll questions come from the poll's definition, which is exactly
// what makes it autonomous. Everything else in the application still follows
// the box.
//
// The refresh loop is synchronous on the GUI thread — the same trade the
// table walk and the watch refresh made: one in-order pass per tick, no
// second event loop to keep alive. A poll tick with several series takes as
// long as its slowest agent's timeout, which is why the interval spinner
// starts at 1 s but the honest default is 10.
//
// Samples live in memory for the session (pollstore.h); a failed tick
// records the cause in the series' status and leaves a gap in the chart
// rather than inventing a value.

#ifndef POLLPANEL_H
#define POLLPANEL_H

#include <QWidget>

#include "pollstore.h"
#include "timeserieschart.h"

class QLabel;
class QListWidget;
class QComboBox;
class QPushButton;
class QSpinBox;
class QTableWidget;
class QTreeWidget;
class QTimer;

class Snmpb;

class PollPanel : public QWidget
{
    Q_OBJECT

public:
    explicit PollPanel(Snmpb *snmpb, QWidget *parent = nullptr);

public slots:
    // Opens the Create Poll dialog. On accept the poll is stored, persisted
    // and, when the dialog said so, started.
    void createPoll();

    void editSelected();
    void removeSelected();
    void toggleRunning();
    void exportSelected();
    void exportGraph();

    // Re-renders the chart and the statistics for the selected poll. Called
    // after every refresh tick, on selection changes, and when the MIB
    // modules finish loading (the series labels resolve then).
    void updateDetails();

private slots:
    void tick();
    void selectionChanged();

protected:
    void showEvent(QShowEvent *event) override;

private:
    int selectedRow() const;
    void refreshPoll(Poll *poll, qint64 now_msec);
    void rebuildList();
    void updateButtons();
    void setStatus(const QString &text, bool error = false);
    void save();
    void selectRow(int row);

    Snmpb *s;
    PollStore m_store;

    QTreeWidget *m_list;
    QPushButton *m_new;
    QPushButton *m_edit;
    QPushButton *m_startstop;
    QPushButton *m_remove;
    QPushButton *m_export;
    QPushButton *m_export_graph;
    QComboBox *m_mode;
    TimeSeriesChart *m_chart;
    QTableWidget *m_stats;
    QLabel *m_status;
    QTimer *m_heartbeat;

    // Runtime scheduling: one due time per poll name (names are unique —
    // the store refuses duplicates).
    QHash<QString, qint64> m_nextDue;

    // The chart and the statistics are stale while the page is hidden; they
    // are rebuilt once when it is shown again.
    bool m_detailsDirty = false;
};

#endif  // POLLPANEL_H
