// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snmpcli_internal.h"

#include "devicesnapshot.h"

#include <QFile>
#include <QFileInfo>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QStringList>
#include <cstdio>

// Snapshot comparison (`--cli compare`): reads two snapshot JSON files,
// diffs them through the device-snapshot model, and reports in text,
// JSON, CSV or HTML form.
bool ReadSnapshotFile(const QString &path, DeviceSnapshot::Snapshot *snapshot,
                      QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly))
    {
        if (error)
            *error = QStringLiteral("could not read %1: %2")
                         .arg(path, file.errorString());
        return false;
    }
    QJsonParseError parseError;
    const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &parseError);
    if (doc.isNull() || !doc.isObject())
    {
        if (error)
            *error = QStringLiteral("invalid snapshot JSON %1: %2")
                         .arg(path, parseError.errorString());
        return false;
    }
    return DeviceSnapshot::FromJson(doc.object(), snapshot, error);
}

int RunCompareCli(const CliOptions &opts)
{
    // --before is the alias most people reach for; --file is the original
    // carrier of the first snapshot. Both accepted, exactly one required:
    // two different paths would hide which one the diff reads from.
    QString first = opts.file;
    if (!opts.before.isEmpty())
    {
        if (!opts.file.isEmpty() && opts.file != opts.before)
            return UsageError(QStringLiteral("compare takes one first "
                                             "snapshot: --file or --before, "
                                             "not both"));
        first = opts.before;
    }
    if (first.isEmpty() || opts.after.isEmpty())
        return UsageError(QStringLiteral("compare requires a first snapshot "
                                         "(--file or --before) and --after"));
    DeviceSnapshot::Snapshot before;
    DeviceSnapshot::Snapshot after;
    QString error;
    if (!ReadSnapshotFile(first, &before, &error))
        return ErrorResult(opts, error, QStringLiteral("snapshot"), 2);
    if (!ReadSnapshotFile(opts.after, &after, &error))
        return ErrorResult(opts, error, QStringLiteral("snapshot"), 2);
    const QVector<DeviceSnapshot::Diff> diff =
        DeviceSnapshot::Compare(before, after);
    const QJsonObject report =
        DeviceSnapshot::DiffToJson(before, after, diff);
    if (!opts.csv.isEmpty())
    {
        if (!WriteScenarioFile(opts.csv, DeviceSnapshot::ToCsv(diff), &error))
            return ErrorResult(opts, error, QStringLiteral("csv"), 2);
    }
    if (!opts.html.isEmpty())
    {
        if (!WriteScenarioFile(opts.html,
                               DeviceSnapshot::ToHtml(before, after, diff),
                               &error))
            return ErrorResult(opts, error, QStringLiteral("html"), 2);
    }
    if (opts.json)
        PrintJson(report);
    else
    {
        for (const DeviceSnapshot::Diff &item : diff)
        {
            const QString oid = item.change == DeviceSnapshot::Change::Added
                ? item.after.oid : item.before.oid;
            if (item.change == DeviceSnapshot::Change::Added)
                std::fprintf(stdout, "+ %s = %s\n",
                             oid.toUtf8().constData(),
                             item.after.value.toUtf8().constData());
            else if (item.change == DeviceSnapshot::Change::Removed)
                std::fprintf(stdout, "- %s = %s\n",
                             oid.toUtf8().constData(),
                             item.before.value.toUtf8().constData());
            else if (item.change == DeviceSnapshot::Change::Changed)
                std::fprintf(stdout, "~ %s: %s -> %s\n",
                             oid.toUtf8().constData(),
                             item.before.value.toUtf8().constData(),
                             item.after.value.toUtf8().constData());
        }
        std::fprintf(stdout, "added=%d removed=%d changed=%d unchanged=%d\n",
                     report.value(QStringLiteral("added")).toInt(),
                     report.value(QStringLiteral("removed")).toInt(),
                     report.value(QStringLiteral("changed")).toInt(),
                     report.value(QStringLiteral("unchanged")).toInt());
        std::fflush(stdout);
    }
    return 0;
}
