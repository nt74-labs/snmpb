// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Models behind the query results pane.
//
// One row per varbind, already rendered to strings, so the models depend on
// Qt::Core only and can be tested without an agent, a MIB tree or a GUI.
// Agent::AsyncCallback() does the SNMP and MIB work and hands the finished
// strings over.

#ifndef QUERYMODELS_H
#define QUERYMODELS_H

#include <QAbstractTableModel>
#include <QByteArray>
#include <QHash>
#include <QSortFilterProxyModel>
#include <QString>
#include <QStringList>
#include <QVector>

#include "mibdescribe.h"

// One varbind of one response, rendered for display.
struct QueryResultEntry
{
    // Numeric OID, without a leading dot ("1.3.6.1.2.1.1.5.0").
    QString oid;
    // Symbolic name with instance ("sysName.0"); empty when no MIB module
    // resolves the OID.
    QString name;
    // The object behind the instance, without the instance suffix
    // ("1.3.6.1.2.1.1.5" for "…1.5.0"). A walk from a result row means "show me
    // every instance of this object", and walking the instance itself returns
    // nothing: GETBULK is a GETNEXT underneath, so it starts after the leaf.
    QString objectOid;
    // The table an instance belongs to ("1.3.6.1.2.1.2.2" for ifDescr.3), or
    // empty when the object is not part of one. Table View needs the table, not
    // the cell it was opened from.
    QString tableOid;
    // Wire syntax of the value (sNMP_SYNTAX_*). A SET editor needs it to show
    // the right field, and the row inspector only knows it from here.
    int syntax = 0;
    // Type label: the textual convention ("DisplayString") when the MIB defines
    // one, otherwise the wire syntax ("OCTET STRING", "Counter64").
    QString type;
    // The type as it came off the wire, always a protocol name. The inspector
    // shows both: "DisplayString" is what the MIB calls it, "OCTET STRING" is
    // what the agent encoded.
    QString wireType;
    // Printable value.
    QString value;
    // Empty when the variable binding came back normally, otherwise the
    // exception or the PDU error that applies to it.
    QString status;

    // Address group target that produced this row; empty for the historical
    // single-target callers.
    QString agent;

    // The value before elision (the cell shows `value`), its exact scalar,
    // the object's UNITS and the multi-line block the inspector shows. Keeping
    // all four means a copy, a sort and a "what were the bytes?" question do
    // not have to re-query the agent or re-derive anything from the text.
    QString valueFull;
    QString valueRaw;
    QString unit;
    QString detail;

    // ValueFormatting::Kind of this value, as an int for the same reason
    // `syntax` is one: this header stays free of the formatter's types.
    int valueKind = 0;

    // Raw octets of an OCTET STRING, OPAQUE or IpAddress value. The rendered
    // text is what the table shows; these bytes are what a hex view and a
    // "is this really what the agent sent?" question need. Empty for every
    // other syntax.
    QByteArray raw;

    // The MIB object behind the instance: module, syntax with its constraint,
    // access, status, units, indexes, description, in the same structure the
    // MIB details pane renders. Filled by Agent::MakeResultEntry from the
    // shared description cache, so a walk that repeats one column 5 000 times
    // shares one copy of its DESCRIPTION rather than storing it per row.
    MibObjectDetails object;

    bool isError() const { return !status.isEmpty(); }
};

// What the two models have in common: the one-line status shown under the
// table ("Finished - 4 requests, 50 objects", "Timeout: no response").
class QueryModelBase : public QAbstractTableModel
{
    Q_OBJECT

public:
    // ErrorRole lets the filter proxy hide failed rows without knowing which
    // model it is looking at; MonospaceRole lets the view pick the fixed font
    // for OIDs and values without duplicating the column layout. FullRole is
    // the value before elision (what a copy or an export must carry instead of
    // the cell's clipped line), RawRole the exact scalar the agent answered
    // with -- digits, lowercase hex or a dotted OID. Both fall back to the
    // display text where a model has no better answer.
    enum Role { ErrorRole = Qt::UserRole + 1, MonospaceRole, FullRole, RawRole };

    explicit QueryModelBase(QObject *parent = nullptr);

    void setStatus(const QString &text, bool error = false);
    // Long operations pulse this while they run. The view keeps its busy
    // indicator visible for as long as the pulses arrive and hides it shortly
    // after the last one, so every end path -- finished, failed, stopped,
    // aborted -- clears it without having to know the indicator exists.
    void pulseProgress() { emit progressChanged(); }
    QString status() const { return m_status; }
    bool statusIsError() const { return m_statusError; }

signals:
    void statusChanged(const QString &text, bool error);
    void progressChanged();

private:
    QString m_status;
    bool m_statusError = false;
};

// Flat result list: one row per variable binding.
class QueryResultModel : public QueryModelBase
{
    Q_OBJECT

public:
    enum Column {
        IndexColumn = 0,    // sequence number within the run
        ObjectColumn,       // MIB name with instance
        OidColumn,          // numeric OID
        TypeColumn,         // MIB type or wire syntax
        StatusColumn,       // exception / error, empty when normal
        ValueColumn,
        AgentColumn,        // address group target, empty for single-target reads
        ColumnCount
    };

    explicit QueryResultModel(QObject *parent = nullptr);

    int rowCount(const QModelIndex &parent = QModelIndex()) const override;
    int columnCount(const QModelIndex &parent = QModelIndex()) const override;
    QVariant data(const QModelIndex &index,
                  int role = Qt::DisplayRole) const override;
    QVariant headerData(int section, Qt::Orientation orientation,
                        int role = Qt::DisplayRole) const override;

    // A new query starts empty. `summary` is what the status line shows until
    // the first result arrives.
    void beginRun(const QString &summary);
    void clear();

    // Adds one binding and returns the row it occupies. A repeated OID updates
    // the row it already has instead of adding a second one: bulk walks overlap
    // at subtree boundaries and a table walk re-reads a column per row, so
    // duplicates are normal traffic, not an error.
    int appendEntry(const QueryResultEntry &entry);

    int duplicateCount() const { return m_duplicates; }
    bool hasErrorEntries() const { return m_errorCount > 0; }
    const QueryResultEntry &entryAt(int row) const { return m_entries.at(row); }

    // Historical engines printed OIDs with a leading dot; the table
    // shows them without, which is what a MIB file and every other
    // tool use.
    static QString normalizeOid(const QString &oid);

signals:
    // Emitted by beginRun() and clear(): the pane switches back to this view.
    void runStarted();

private:
    QVector<QueryResultEntry> m_entries;
    QHash<QString, int> m_rowByOid;
    int m_duplicates = 0;
    int m_errorCount = 0;
};

// "Table View" result: one row per table instance, one column per column
// object, e.g. 50 interfaces x ifIndex/ifDescr/ifType/...
class QueryTableModel : public QueryModelBase
{
    Q_OBJECT

public:
    explicit QueryTableModel(QObject *parent = nullptr);

    int rowCount(const QModelIndex &parent = QModelIndex()) const override;
    int columnCount(const QModelIndex &parent = QModelIndex()) const override;
    QVariant data(const QModelIndex &index,
                  int role = Qt::DisplayRole) const override;
    QVariant headerData(int section, Qt::Orientation orientation,
                        int role = Qt::DisplayRole) const override;

    // Starts a new table: the first column holds the index instance, the rest
    // are the column objects in the order they will be read.
    void beginTable(const QString &instanceHeader, const QStringList &columns);
    void setTableOid(const QString &oid) { m_tableOid = oid; }
    QString tableOid() const { return m_tableOid; }
    void setRowStatusOid(const QString &oid) { m_rowStatusOid = oid; }
    QString rowStatusOid() const { return m_rowStatusOid; }
    void setRotated(bool rotated);
    bool isRotated() const { return m_rotated; }

    // Cells shorter than the column list are shown as "not available". `raws`
    // is the parallel list of exact scalars (empty where there is none); the
    // CSV export emits it as the column's raw twin.
    void appendRow(const QString &instance, const QStringList &cells,
                   const QStringList &raws = QStringList(),
                   const QStringList &oids = QStringList(),
                   const QVector<int> &syntaxes = QVector<int>(),
                   const QVector<QByteArray> &rawBytes = QVector<QByteArray>());

    // Rewrites the one cell whose OID matches, in whichever orientation
    // is current; an error entry leaves the shown value alone. True when
    // a cell held the OID.
    bool patchCellByOid(const QueryResultEntry &entry);

    // Cell metadata for operations started from a table cell (SET). The
    // row/column pair follows the model's current orientation, so the same
    // call works before and after Rotate. Empty/0 means no OID/value there.
    QString cellOid(int row, int column) const;
    int cellSyntax(int row, int column) const;
    QByteArray cellRaw(int row, int column) const;
    QString rowInstance(int row, int column) const
    {
        const int instance = m_rotated ? column : row;
        return (instance >= 0 && instance < m_instances.size())
                   ? m_instances.at(instance) : QString();
    }

signals:
    void tableStarted();

private:
    QString m_instanceHeader;
    QString m_tableOid;
    QString m_rowStatusOid;
    bool m_rotated = false;
    QStringList m_columns;
    QVector<QString> m_instances;
    QVector<QStringList> m_rows;
    QVector<QStringList> m_raws;
    QVector<QStringList> m_cellOids;
    QVector<QVector<int>> m_cellSyntaxes;
    QVector<QVector<QByteArray>> m_cellRaw;
};

// Free-text filter over every visible column, plus an option to hide the rows
// whose status reports an exception.
class QueryFilterProxy : public QSortFilterProxyModel
{
    Q_OBJECT

public:
    explicit QueryFilterProxy(QObject *parent = nullptr);

    void setFilterText(const QString &text);
    QString filterText() const { return m_text; }

    void setHideErrors(bool hide);
    bool hideErrors() const { return m_hide_errors; }

protected:
    bool filterAcceptsRow(int sourceRow,
                          const QModelIndex &sourceParent) const override;

private:
    // invalidateFilter() is deprecated from Qt 6.13 ("use begin/endFilter
    // Change() instead"). The replacements shipped in Qt 6.9 (plain
    // endFilterChange) and 6.10 (the Direction overload); the declared
    // minimum here is Qt 6.8, which has neither -- hence the guards, not
    // an unconditional call.
    void beginRowsFilterChange();
    void endRowsFilterChange();

    bool rowMatches(int sourceRow, const QModelIndex &sourceParent) const;

    QString m_text;
    bool m_hide_errors = false;
};

#endif /* QUERYMODELS_H */
