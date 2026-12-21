// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "watchmodel.h"

// ---------------------------------------------------------------------------
// WatchModel
//

WatchModel::WatchModel(QObject *parent)
    : QAbstractTableModel(parent)
{
}

int WatchModel::rowCount(const QModelIndex &parent) const
{
    // A watch list has no children below a row.
    return parent.isValid() ? 0 : m_entries.size();
}

int WatchModel::columnCount(const QModelIndex &parent) const
{
    return parent.isValid() ? 0 : ColumnCount;
}

QVariant WatchModel::data(const QModelIndex &index, int role) const
{
    if (!index.isValid() || (index.row() >= m_entries.size()))
        return QVariant();

    const WatchEntry &entry = m_entries.at(index.row());

    switch (role)
    {
    case Qt::DisplayRole:
        switch (index.column())
        {
        case ObjectColumn:
            // An unresolved OID still has a row; an empty cell is honest
            // about it, "-" would look like a value.
            return entry.label.isEmpty() ? QVariant() : QVariant(entry.label);
        case OidColumn:
            return entry.oid;
        case ValueColumn:
            return entry.value;
        case StatusColumn:
            return entry.status;
        case ChangedColumn:
            return entry.changed ? tr("changed") : QVariant();
        default:
            return QVariant();
        }

    case QueryModelBase::FullRole:
        // A copy must carry what is there, not a shorter rendering.
        if (index.column() == ValueColumn)
            return entry.value;
        return data(index, Qt::DisplayRole);

    case QueryModelBase::RawRole:
        // The exact scalar the agent answered with; empty when it did not
        // answer or the syntax has no raw form.
        if (index.column() == ValueColumn)
            return entry.raw;
        return QVariant();

    case Qt::ToolTipRole:
        switch (index.column())
        {
        case ObjectColumn:
        case OidColumn:
            return entry.oid.toHtmlEscaped();
        case ValueColumn:
        {
            const QString tip = entry.raw.isEmpty()
                                    ? entry.value
                                    : entry.raw;
            if (tip.isEmpty())
                return QVariant();
            const QString escaped = tip.toHtmlEscaped();
            if (entry.changed && !entry.previous.isEmpty())
                return escaped + QStringLiteral("\n") +
                       tr("previous: %1").arg(entry.previous.toHtmlEscaped());
            return escaped;
        }
        case StatusColumn:
            return entry.status.isEmpty()
                       ? QVariant()
                       : QVariant(entry.status.toHtmlEscaped());
        default:
            return QVariant();
        }

    case QueryModelBase::ErrorRole:
        // The status cell is the one that changes what the user should
        // believe about the row; the value cell of a failed watch is stale,
        // which the status says.
        return (index.column() == StatusColumn) && !entry.status.isEmpty();

    case QueryModelBase::MonospaceRole:
        // OIDs and values are read column-wise; a proportional font makes
        // "ifIndex.10" and "ifIndex.1O" indistinguishable.
        return (index.column() == OidColumn) ||
               (index.column() == ValueColumn);

    default:
        return QVariant();
    }
}

QVariant WatchModel::headerData(int section, Qt::Orientation orientation,
                                int role) const
{
    if ((role != Qt::DisplayRole) || (orientation != Qt::Horizontal))
        return QVariant();

    switch (section)
    {
    case ObjectColumn:  return tr("Object");
    case OidColumn:     return QStringLiteral("OID");
    case ValueColumn:   return tr("Value");
    case StatusColumn:  return tr("Status");
    case ChangedColumn: return tr("Changed");
    default:            return QVariant();
    }
}

bool WatchModel::addWatch(const QString &oid, const QString &label)
{
    const QString trimmed = oid.trimmed();

    if (trimmed.isEmpty())
        return false;

    for (const WatchEntry &entry : m_entries)
    {
        if (entry.oid == trimmed)
            return false;
    }

    const int row = m_entries.size();
    beginInsertRows(QModelIndex(), row, row);
    WatchEntry entry;
    entry.oid = trimmed;
    entry.label = label;
    m_entries.append(entry);
    endInsertRows();
    return true;
}

void WatchModel::removeWatch(int row)
{
    if ((row < 0) || (row >= m_entries.size()))
        return;

    beginRemoveRows(QModelIndex(), row, row);
    m_entries.removeAt(row);
    endRemoveRows();
}

void WatchModel::setEntries(const QVector<WatchEntry> &entries)
{
    beginResetModel();
    m_entries = entries;
    endResetModel();
}

void WatchModel::setLabels(const QVector<QString> &labels)
{
    for (int row = 0; row < m_entries.size() && row < labels.size(); row++)
    {
        const QString &label = labels.at(row);
        if (label.isEmpty() || (label == m_entries.at(row).label))
            continue;

        m_entries[row].label = label;
        emit dataChanged(index(row, ObjectColumn),
                         index(row, ObjectColumn));
    }
}

void WatchModel::setWatchResult(int row, const ValueFormatting::View &view,
                                const QString &label, const QString &error,
                                const QString &previous)
{
    if ((row < 0) || (row >= m_entries.size()))
        return;

    WatchEntry &entry = m_entries[row];
    entry.label = label;
    entry.previous = previous;
    entry.changed = false;

    if (!error.isEmpty())
    {
        // A failed refresh leaves the last good value on the row and says
        // why it is stale: deleting the answer because the next one failed
        // would throw away exactly the data a debugging session needs.
        entry.status = error;
    }
    else
    {
        entry.status.clear();
        entry.value = view.pretty;
        entry.raw = view.raw;

        entry.changed = !previous.isEmpty() &&
                        (previous != entry.comparable());
    }

    emit dataChanged(index(row, 0), index(row, ColumnCount - 1));
}

