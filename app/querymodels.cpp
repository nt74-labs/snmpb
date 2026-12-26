// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "querymodels.h"

#include "valueformatter.h"

#include <QVariant>

// ---------------------------------------------------------------------------
// QueryModelBase
// ---------------------------------------------------------------------------

QueryModelBase::QueryModelBase(QObject *parent)
    : QAbstractTableModel(parent)
{
}

void QueryModelBase::setStatus(const QString &text, bool error)
{
    if ((text == m_status) && (error == m_statusError))
        return;

    m_status = text;
    m_statusError = error;
    emit statusChanged(m_status, m_statusError);
}

// ---------------------------------------------------------------------------
// QueryResultModel
// ---------------------------------------------------------------------------

QueryResultModel::QueryResultModel(QObject *parent)
    : QueryModelBase(parent)
{
}

int QueryResultModel::rowCount(const QModelIndex &parent) const
{
    // A table model has no children below a cell.
    return parent.isValid() ? 0 : m_entries.size();
}

int QueryResultModel::columnCount(const QModelIndex &parent) const
{
    return parent.isValid() ? 0 : ColumnCount;
}

QVariant QueryResultModel::data(const QModelIndex &index, int role) const
{
    if (!index.isValid() || (index.row() >= m_entries.size()))
        return QVariant();

    const QueryResultEntry &entry = m_entries.at(index.row());

    switch (role)
    {
    case Qt::DisplayRole:
    case Qt::ToolTipRole:
        switch (index.column())
        {
        case IndexColumn:
            // The tooltip repeats the OID: the index is a sequence number, not
            // something to copy.
            return (role == Qt::ToolTipRole)
                       ? QVariant(entry.oid.toHtmlEscaped())
                       : QVariant(index.row() + 1);
        case ObjectColumn:
            // An unresolved OID still has a row; an empty cell is honest about
            // it, "-" would look like a value.
            return (role == Qt::ToolTipRole)
                       ? QVariant(entry.oid.toHtmlEscaped())
                       : QVariant(entry.name.toHtmlEscaped());
        case OidColumn:
            return entry.oid.toHtmlEscaped();
        case TypeColumn:
            return entry.type.toHtmlEscaped();
        case StatusColumn:
            return entry.status.toHtmlEscaped();
        case AgentColumn:
            return entry.agent.toHtmlEscaped();
        case ValueColumn:
        {
            if (role != Qt::ToolTipRole)
                return entry.value;

            // A cell is one elided line. The tooltip is where the whole text
            // and the exact scalar live, so nothing is only reachable by
            // re-querying.
            QString tip = entry.valueFull.isEmpty() ? entry.value
                                                    : entry.valueFull;

            if (!entry.valueRaw.isEmpty() && entry.valueRaw != tip)
                tip += QLatin1Char('\n') + tr("raw: ") + entry.valueRaw;

            return tip.toHtmlEscaped();
        }
        default:
            return QVariant();
        }

    case FullRole:
        // The copy and the CSV carry the value before elision: a clipped line
        // in a file is data loss.
        if (index.column() == ValueColumn)
            return entry.valueFull.isEmpty() ? QVariant(entry.value)
                                             : QVariant(entry.valueFull);
        return data(index, Qt::DisplayRole);

    case RawRole:
        // The exact scalar the agent answered with: digits for numbers and
        // ticks, lowercase hex for byte strings, a dotted OID otherwise.
        // Empty where there is no raw form (errors, unresolved objects).
        if (index.column() == ValueColumn)
            return entry.valueRaw;
        return QVariant();

    case Qt::UserRole:
    {
        // Sort key. The index sorts numerically, and so does a numeric value:
        // a Counter32 column compared as text puts "9" after "10", and every
        // unit-suffixed or grouped value would sort by its decoration.
        if (index.column() == IndexColumn)
            return index.row() + 1;

        if (index.column() == ValueColumn &&
            (entry.valueKind == static_cast<int>(ValueFormatting::Kind::Number) ||
             entry.valueKind == static_cast<int>(ValueFormatting::Kind::Counter) ||
             entry.valueKind == static_cast<int>(ValueFormatting::Kind::Gauge) ||
             entry.valueKind == static_cast<int>(ValueFormatting::Kind::Ticks)))
        {
            bool ok = false;
            const qlonglong numeric = entry.valueRaw.toLongLong(&ok);
            if (ok)
                return numeric;
        }

        // Everything else sorts by the text it shows.
        return data(index, Qt::DisplayRole);
    }

    case Qt::TextAlignmentRole:
        return (index.column() == IndexColumn)
                   ? QVariant(int(Qt::AlignRight | Qt::AlignVCenter))
                   : QVariant(int(Qt::AlignLeft | Qt::AlignVCenter));

    case ErrorRole:
        return entry.isError();

    case MonospaceRole:
        // OIDs and values are read column-wise; a proportional font makes
        // "ifIndex.10" and "ifIndex.1O" indistinguishable.
        return (index.column() == OidColumn) || (index.column() == ValueColumn);

    default:
        return QVariant();
    }
}

QVariant QueryResultModel::headerData(int section, Qt::Orientation orientation,
                                      int role) const
{
    if ((role != Qt::DisplayRole) || (orientation != Qt::Horizontal))
        return QVariant();

    switch (section)
    {
    case IndexColumn:  return QStringLiteral("#");
    case ObjectColumn: return tr("Object");
    case OidColumn:    return QStringLiteral("OID");
    case TypeColumn:   return tr("Type");
    case StatusColumn: return tr("Status");
    case ValueColumn:  return tr("Value");
    case AgentColumn:  return tr("Agent");
    default:           return QVariant();
    }
}

void QueryResultModel::beginRun(const QString &summary)
{
    clear();
    setStatus(summary);
    emit runStarted();
}

void QueryResultModel::clear()
{
    if (!m_entries.isEmpty())
    {
        beginResetModel();
        m_entries.clear();
        m_rowByOid.clear();
        endResetModel();
    }

    m_duplicates = 0;
    m_errorCount = 0;
}

int QueryResultModel::appendEntry(const QueryResultEntry &entry)
{
    QueryResultEntry normalised = entry;
    normalised.oid = normalizeOid(normalised.oid);

    // The same OID from two group members is two rows, not a duplicate: the
    // agent is part of the identity.
    const QString key = normalised.agent + QLatin1Char('\n') + normalised.oid;
    const int existing = normalised.oid.isEmpty()
                             ? -1
                             : m_rowByOid.value(key, -1);

    if (existing >= 0)
    {
        // Keep the row where it is, so the table does not jump under the
        // cursor during a walk, and let the newest value win.
        if (m_entries.at(existing).isError() != normalised.isError())
            m_errorCount += normalised.isError() ? 1 : -1;
        m_entries[existing] = normalised;
        m_duplicates++;
        emit dataChanged(index(existing, 0),
                         index(existing, ColumnCount - 1));
        return existing;
    }

    const int row = m_entries.size();
    beginInsertRows(QModelIndex(), row, row);
    m_entries.append(normalised);
    if (normalised.isError())
        m_errorCount++;
    if (!normalised.oid.isEmpty())
        m_rowByOid.insert(key, row);
    endInsertRows();

    return row;
}

QString QueryResultModel::normalizeOid(const QString &oid)
{
    return oid.startsWith(QLatin1Char('.')) ? oid.mid(1) : oid;
}

// ---------------------------------------------------------------------------
// QueryTableModel
// ---------------------------------------------------------------------------

QueryTableModel::QueryTableModel(QObject *parent)
    : QueryModelBase(parent)
{
}

int QueryTableModel::rowCount(const QModelIndex &parent) const
{
    return parent.isValid() ? 0
                            : (m_rotated ? m_columns.size()
                                         : m_instances.size());
}

int QueryTableModel::columnCount(const QModelIndex &parent) const
{
    // The instance column is always there in the normal layout, even
    // before a table is known.
    if (parent.isValid())
        return 0;
    return m_rotated ? m_instances.size() : m_columns.size() + 1;
}

QVariant QueryTableModel::data(const QModelIndex &index, int role) const
{
    if (!index.isValid())
        return QVariant();

    if (m_rotated)
    {
        if (index.row() >= m_columns.size() ||
            index.column() >= m_instances.size())
            return QVariant();
        const int cellRow = index.row();
        const int instance = index.column();
        switch (role)
        {
        case Qt::DisplayRole:
            if (cellRow >= m_rows.at(instance).size())
                return tr("not available");
            return m_rows.at(instance).at(cellRow);
        case FullRole:
            return data(index, Qt::DisplayRole);
        case RawRole:
            if (cellRow >= m_raws.at(instance).size())
                return QVariant();
            return m_raws.at(instance).at(cellRow);
        case Qt::ToolTipRole:
            return tr("Column %1").arg(m_columns.at(cellRow));
        case ErrorRole:
            return false;
        case MonospaceRole:
            return true;
        default:
            return QVariant();
        }
    }

    if (index.row() >= m_instances.size())
        return QVariant();

    const QString &instance = m_instances.at(index.row());
    const int cell = index.column() - 1;

    switch (role)
    {
    case Qt::DisplayRole:
        if (index.column() == 0)
            return instance;
        if (cell >= m_rows.at(index.row()).size())
            return tr("not available");
        return m_rows.at(index.row()).at(cell);

    case FullRole:
        // A table's cells are already the unelided text; keep the CSV uniform
        // with the flat results by answering the display text here too.
        return data(index, Qt::DisplayRole);

    case RawRole:
        // The instance column is already the raw index; only value cells can
        // have a raw form that differs from what is displayed.
        if (index.column() == 0)
            return QVariant();
        if (cell >= m_rows.at(index.row()).size())
            return QVariant();
        if (cell >= m_raws.at(index.row()).size())
            return QVariant();
        return m_raws.at(index.row()).at(cell);

    case Qt::ToolTipRole:
        if (index.column() == 0)
            return tr("Index instance %1").arg(instance);
        return QVariant();

    case ErrorRole:
        return false;

    case MonospaceRole:
        // The instance column is an OID suffix and the cells are values.
        return true;

    default:
        return QVariant();
    }
}

QVariant QueryTableModel::headerData(int section, Qt::Orientation orientation,
                                     int role) const
{
    if (role != Qt::DisplayRole)
        return QVariant();

    if (orientation == Qt::Vertical)
    {
        if (m_rotated && section >= 0 && section < m_columns.size())
            return m_columns.at(section);
        return QVariant();
    }

    if (m_rotated)
    {
        if (section >= 0 && section < m_instances.size())
            return m_instances.at(section);
        return QVariant();
    }

    if (section == 0)
        return m_instanceHeader;

    const int cell = section - 1;
    return (cell < m_columns.size()) ? QVariant(m_columns.at(cell))
                                     : QVariant();
}

void QueryTableModel::beginTable(const QString &instanceHeader,
                                 const QStringList &columns)
{
    beginResetModel();
    m_instanceHeader = instanceHeader;
    m_columns = columns;
    m_instances.clear();
    m_rows.clear();
    m_raws.clear();
    m_cellOids.clear();
    m_cellSyntaxes.clear();
    m_cellRaw.clear();
    endResetModel();

    emit tableStarted();
}

void QueryTableModel::appendRow(const QString &instance, const QStringList &cells,
                                const QStringList &raws,
                                const QStringList &oids,
                                const QVector<int> &syntaxes,
                                const QVector<QByteArray> &rawBytes)
{
    const int row = m_instances.size();
    if (m_rotated)
        beginInsertColumns(QModelIndex(), row, row);
    else
        beginInsertRows(QModelIndex(), row, row);
    m_instances.append(instance);
    m_rows.append(cells);
    m_raws.append(raws);
    m_cellOids.append(oids);
    m_cellSyntaxes.append(syntaxes);
    m_cellRaw.append(rawBytes);
    if (m_rotated)
        endInsertColumns();
    else
        endInsertRows();
}

void QueryTableModel::setRotated(bool rotated)
{
    if (m_rotated == rotated)
        return;
    beginResetModel();
    m_rotated = rotated;
    endResetModel();
}

QString QueryTableModel::cellOid(int row, int column) const
{
    int instance = row;
    int cell = column - 1;
    if (m_rotated)
    {
        instance = column;
        cell = row;
    }
    else if (column == 0)
        return QString();
    if (instance < 0 || instance >= m_cellOids.size())
        return QString();
    const QStringList &oids = m_cellOids.at(instance);
    return (cell >= 0 && cell < oids.size()) ? oids.at(cell) : QString();
}

bool QueryTableModel::patchCellByOid(const QueryResultEntry &entry)
{
    if (entry.oid.isEmpty())
        return false;

    for (int instance = 0; instance < m_cellOids.size(); ++instance)
    {
        const QStringList &oids = m_cellOids.at(instance);
        for (int cell = 0; cell < oids.size(); ++cell)
        {
            if (oids.at(cell) != entry.oid)
                continue;
            if (!entry.isError())
            {
                // The parallel lists are ragged by design (a cell can have
                // a value and no raw bytes); patch only what is there.
                if (cell < m_rows.at(instance).size())
                    m_rows[instance][cell] = entry.value;
                if (cell < m_raws.at(instance).size())
                    m_raws[instance][cell] = entry.valueRaw;
                if (cell < m_cellRaw.at(instance).size())
                    m_cellRaw[instance][cell] = entry.raw;
            }
            // The storage axes never rotate; the change must still be
            // announced in the coordinates the view is showing.
            const QModelIndex at = m_rotated
                ? index(cell, instance) : index(instance, cell + 1);
            emit dataChanged(at, at);
            return true;
        }
    }
    return false;
}

int QueryTableModel::cellSyntax(int row, int column) const
{
    int instance = row;
    int cell = column - 1;
    if (m_rotated)
    {
        instance = column;
        cell = row;
    }
    else if (column == 0)
        return 0;
    if (instance < 0 || instance >= m_cellSyntaxes.size())
        return 0;
    const QVector<int> &syntaxes = m_cellSyntaxes.at(instance);
    return (cell >= 0 && cell < syntaxes.size()) ? syntaxes.at(cell) : 0;
}

QByteArray QueryTableModel::cellRaw(int row, int column) const
{
    int instance = row;
    int cell = column - 1;
    if (m_rotated)
    {
        instance = column;
        cell = row;
    }
    else if (column == 0)
        return QByteArray();
    if (instance < 0 || instance >= m_cellRaw.size())
        return QByteArray();
    const QVector<QByteArray> &bytes = m_cellRaw.at(instance);
    return (cell >= 0 && cell < bytes.size()) ? bytes.at(cell) : QByteArray();
}

// ---------------------------------------------------------------------------
// QueryFilterProxy
// ---------------------------------------------------------------------------

QueryFilterProxy::QueryFilterProxy(QObject *parent)
    : QSortFilterProxyModel(parent)
{
}

// Qt 6.13 deprecates invalidateFilter() in favour of begin/endFilter
// Change(); the replacements shipped in 6.9/6.10 while the project's
// declared minimum remains Qt 6.8, which only has invalidateFilter().
// The version guards keep this one file buildable across that range.
void QueryFilterProxy::beginRowsFilterChange()
{
#if QT_VERSION >= QT_VERSION_CHECK(6, 9, 0)
    beginFilterChange();
#else
    // Nothing to announce on 6.8: the change is published by the
    // invalidateFilter() call in endRowsFilterChange().
#endif
}

void QueryFilterProxy::endRowsFilterChange()
{
#if QT_VERSION >= QT_VERSION_CHECK(6, 10, 0)
    endFilterChange(QSortFilterProxyModel::Direction::Rows);
#elif QT_VERSION >= QT_VERSION_CHECK(6, 9, 0)
    endFilterChange();
#else
    invalidateFilter();
#endif
}

void QueryFilterProxy::setFilterText(const QString &text)
{
    if (text == m_text)
        return;

    beginRowsFilterChange();
    m_text = text;
    endRowsFilterChange();
}

void QueryFilterProxy::setHideErrors(bool hide)
{
    if (hide == m_hide_errors)
        return;

    beginRowsFilterChange();
    m_hide_errors = hide;
    endRowsFilterChange();
}

bool QueryFilterProxy::filterAcceptsRow(int sourceRow,
                                        const QModelIndex &sourceParent) const
{
    if (m_hide_errors)
    {
        const QModelIndex first =
            sourceModel()->index(sourceRow, 0, sourceParent);
        if (sourceModel()->data(first, QueryModelBase::ErrorRole).toBool())
            return false;
    }

    return m_text.isEmpty() || rowMatches(sourceRow, sourceParent);
}

bool QueryFilterProxy::rowMatches(int sourceRow,
                                  const QModelIndex &sourceParent) const
{
    const int columns = sourceModel()->columnCount(sourceParent);

    for (int column = 0; column < columns; column++)
    {
        const QModelIndex cell =
            sourceModel()->index(sourceRow, column, sourceParent);
        if (sourceModel()->data(cell).toString().contains(m_text,
                                                          Qt::CaseInsensitive))
            return true;
    }

    return false;
}
