// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// Device snapshot and comparison model: a curated set of scalar/table
// objects serialized as JSON, plus a deterministic diff and CSV/HTML
// reports. Widget-free so both the CLI and the GUI can use the same
// comparison rules.

#ifndef DEVICESNAPSHOT_H
#define DEVICESNAPSHOT_H

#include <QByteArray>
#include <QJsonObject>
#include <QString>
#include <QVector>

namespace DeviceSnapshot
{

struct Entry
{
    QString oid;
    QString type;
    QString value;
    QString raw;
};

struct Snapshot
{
    QString agent;
    QString createdAt;
    QVector<Entry> objects;
};

enum class Change
{
    Added,
    Removed,
    Changed,
    Unchanged
};

struct Diff
{
    Change change = Change::Unchanged;
    Entry before;
    Entry after;
};

QJsonObject ToJson(const Snapshot &snapshot);
bool FromJson(const QJsonObject &root, Snapshot *snapshot, QString *error);
QVector<Diff> Compare(const Snapshot &before, const Snapshot &after);
QJsonObject DiffToJson(const Snapshot &before, const Snapshot &after,
                       const QVector<Diff> &diff);
QByteArray ToCsv(const QVector<Diff> &diff);
QByteArray ToHtml(const Snapshot &before, const Snapshot &after,
                  const QVector<Diff> &diff);

}  // namespace DeviceSnapshot

#endif  // DEVICESNAPSHOT_H
