// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The watch model: a pinned-value list as data.
//
// A debugging session keeps coming back to the same objects — "is the
// counter still climbing?", "did the state flip?". The model holds the
// pinned OIDs and their last answers, and it is where the rules live:
// change detection compares the scalars the agent sent (not the
// renderings), and a failed refresh keeps the last good value with the
// cause named in the status cell.
//
// Widget-free on purpose, like the query models it shares its roles with,
// so the unit tests drive refreshes and copies without a screen or an
// agent. The panel that displays and refreshes it is watchpanel.h.

#ifndef WATCHMODEL_H
#define WATCHMODEL_H

#include <QAbstractTableModel>
#include <QString>
#include <QVector>

#include "querymodels.h"
#include "valueformatter.h"

// One pinned OID and the last answer for it.
struct WatchEntry
{
    QString oid;      // the address that is queried, instance included
    QString label;    // object name from the MIB, or empty when unresolved
    QString value;    // the rendered value, as the result table shows it
    QString raw;      // the exact scalar (digits, hex, dotted OID)
    QString previous; // the comparable value before the last refresh
    QString status;   // empty = answered; otherwise the cause-first failure
    bool changed = false; // the last refresh differed from the one before

    // What change detection compares: the exact scalar when the syntax has
    // one, the rendering otherwise ("did the value change?" answered on the
    // bytes the agent sent, not on how they were printed).
    QString comparable(void) const
    {
        return raw.isEmpty() ? value : raw;
    }
};

class WatchModel : public QAbstractTableModel
{
    Q_OBJECT

public:
    enum Column
    {
        ObjectColumn = 0,   // MIB name with instance, or empty when unresolved
        OidColumn,          // numeric OID
        ValueColumn,        // rendered value
        StatusColumn,       // empty when the agent answered
        ChangedColumn,      // "changed" after a refresh that differed
        ColumnCount
    };

    explicit WatchModel(QObject *parent = nullptr);

    int rowCount(const QModelIndex &parent = QModelIndex()) const override;
    int columnCount(const QModelIndex &parent = QModelIndex()) const override;
    QVariant data(const QModelIndex &index,
                  int role = Qt::DisplayRole) const override;
    QVariant headerData(int section, Qt::Orientation orientation,
                        int role = Qt::DisplayRole) const override;

    // True when added; false when the same OID is already pinned — a
    // duplicate row would answer the same question twice.
    bool addWatch(const QString &oid, const QString &label = QString());
    void removeWatch(int row);
    const WatchEntry &entryAt(int row) const { return m_entries.at(row); }
    const QVector<WatchEntry> &entries(void) const { return m_entries; }
    void setEntries(const QVector<WatchEntry> &entries);

    // Replaces the Object labels (parallel to the rows). Called when the
    // MIB modules have finished loading and a label asked for earlier can
    // finally resolve; empty entries keep their current label.
    void setLabels(const QVector<QString> &labels);

public slots:
    // Publishes one refresh result. `previous` is the row's comparable value
    // before this call, as WatchEntry::comparable() computes it. A non-empty
    // `error` marks the row failed and keeps its previous value; the view
    // and the label are otherwise taken from `view`.
    void setWatchResult(int row, const ValueFormatting::View &view,
                        const QString &label, const QString &error,
                        const QString &previous);

private:
    QVector<WatchEntry> m_entries;
};

#endif  // WATCHMODEL_H
