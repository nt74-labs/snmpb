// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "devicesnapshot.h"

#include "export.h"

#include <QJsonArray>
#include <QJsonValue>
#include <QMap>

namespace DeviceSnapshot
{

namespace
{

QString ChangeName(Change change)
{
    switch (change)
    {
    case Change::Added: return QStringLiteral("added");
    case Change::Removed: return QStringLiteral("removed");
    case Change::Changed: return QStringLiteral("changed");
    case Change::Unchanged: return QStringLiteral("unchanged");
    }
    return QStringLiteral("unchanged");
}

QString EntryField(const QJsonObject &object, const QString &key,
                   QString *error, const QString &context)
{
    if (!object.contains(key))
        return QString();
    const QJsonValue value = object.value(key);
    if (!value.isString())
    {
        if (error)
            *error = QStringLiteral("%1.%2 must be a string").arg(context, key);
        return QString();
    }
    return value.toString();
}

bool SameEntry(const Entry &a, const Entry &b)
{
    return a.type == b.type && a.value == b.value && a.raw == b.raw;
}

}  // namespace

QJsonObject ToJson(const Snapshot &snapshot)
{
    QJsonArray objects;
    for (const Entry &entry : snapshot.objects)
    {
        QJsonObject object;
        object.insert(QStringLiteral("oid"), entry.oid);
        object.insert(QStringLiteral("type"), entry.type);
        object.insert(QStringLiteral("value"), entry.value);
        object.insert(QStringLiteral("raw"), entry.raw);
        objects.append(object);
    }
    QJsonObject root;
    root.insert(QStringLiteral("format"), 1);
    root.insert(QStringLiteral("agent"), snapshot.agent);
    root.insert(QStringLiteral("createdAt"), snapshot.createdAt);
    root.insert(QStringLiteral("objects"), objects);
    return root;
}

bool FromJson(const QJsonObject &root, Snapshot *snapshot, QString *error)
{
    if (error)
        error->clear();
    if (!snapshot)
        return false;
    if (!snapshot)
        return false;
    Snapshot result;
    if (root.contains(QStringLiteral("agent")) &&
        !root.value(QStringLiteral("agent")).isString())
    {
        if (error)
            *error = QStringLiteral("agent must be a string");
        return false;
    }
    result.agent = root.value(QStringLiteral("agent")).toString();
    if (root.contains(QStringLiteral("createdAt")) &&
        !root.value(QStringLiteral("createdAt")).isString())
    {
        if (error)
            *error = QStringLiteral("createdAt must be a string");
        return false;
    }
    result.createdAt = root.value(QStringLiteral("createdAt")).toString();
    const QJsonValue objects = root.value(QStringLiteral("objects"));
    if (!objects.isArray())
    {
        if (error)
            *error = QStringLiteral("objects must be an array");
        return false;
    }
    const QJsonArray array = objects.toArray();
    for (int i = 0; i < array.size(); i++)
    {
        if (!array.at(i).isObject())
        {
            if (error)
                *error = QStringLiteral("objects[%1] must be an object").arg(i);
            return false;
        }
        const QJsonObject object = array.at(i).toObject();
        Entry entry;
        const QString context = QStringLiteral("objects[%1]").arg(i);
        entry.oid = EntryField(object, QStringLiteral("oid"), error, context);
        if (!error || error->isEmpty())
            entry.type = EntryField(object, QStringLiteral("type"), error, context);
        if (!error || error->isEmpty())
            entry.value = EntryField(object, QStringLiteral("value"), error, context);
        if (!error || error->isEmpty())
            entry.raw = EntryField(object, QStringLiteral("raw"), error, context);
        if (error && !error->isEmpty())
            return false;
        if (entry.oid.trimmed().isEmpty())
        {
            if (error)
                *error = QStringLiteral("objects[%1].oid is required").arg(i);
            return false;
        }
        result.objects.append(entry);
    }
    *snapshot = result;
    return true;
}

QVector<Diff> Compare(const Snapshot &before, const Snapshot &after)
{
    QMap<QString, Entry> left;
    QMap<QString, Entry> right;
    for (const Entry &entry : before.objects)
        left.insert(entry.oid, entry);
    for (const Entry &entry : after.objects)
        right.insert(entry.oid, entry);

    QVector<Diff> diff;
    QStringList oids = left.keys();
    for (const QString &oid : right.keys())
        if (!left.contains(oid))
            oids << oid;
    oids.sort();

    for (const QString &oid : oids)
    {
        Diff item;
        const auto l = left.constFind(oid);
        const auto r = right.constFind(oid);
        if (l == left.constEnd())
        {
            item.change = Change::Added;
            item.after = r.value();
        }
        else if (r == right.constEnd())
        {
            item.change = Change::Removed;
            item.before = l.value();
        }
        else
        {
            item.before = l.value();
            item.after = r.value();
            item.change = SameEntry(item.before, item.after)
                ? Change::Unchanged : Change::Changed;
        }
        diff.append(item);
    }
    return diff;
}

QJsonObject DiffToJson(const Snapshot &before, const Snapshot &after,
                       const QVector<Diff> &diff)
{
    QJsonArray array;
    int added = 0, removed = 0, changed = 0, unchanged = 0;
    for (const Diff &item : diff)
    {
        QJsonObject object;
        object.insert(QStringLiteral("oid"),
                      item.change == Change::Added ? item.after.oid
                                                   : item.before.oid);
        object.insert(QStringLiteral("change"), ChangeName(item.change));
        const Entry &primary = item.change == Change::Added ? item.after
                                                             : item.before;
        object.insert(QStringLiteral("type"), primary.type);
        object.insert(QStringLiteral("value"),
                      item.change == Change::Added ? item.after.value
                                                   : item.before.value);
        object.insert(QStringLiteral("raw"),
                      item.change == Change::Added ? item.after.raw
                                                   : item.before.raw);
        if (item.change == Change::Changed)
        {
            object.insert(QStringLiteral("beforeType"), item.before.type);
            object.insert(QStringLiteral("beforeValue"), item.before.value);
            object.insert(QStringLiteral("beforeRaw"), item.before.raw);
            object.insert(QStringLiteral("afterType"), item.after.type);
            object.insert(QStringLiteral("afterValue"), item.after.value);
            object.insert(QStringLiteral("afterRaw"), item.after.raw);
        }
        array.append(object);
        switch (item.change)
        {
        case Change::Added: ++added; break;
        case Change::Removed: ++removed; break;
        case Change::Changed: ++changed; break;
        case Change::Unchanged: ++unchanged; break;
        }
    }
    QJsonObject root;
    root.insert(QStringLiteral("command"), QStringLiteral("compare"));
    root.insert(QStringLiteral("beforeAgent"), before.agent);
    root.insert(QStringLiteral("afterAgent"), after.agent);
    root.insert(QStringLiteral("beforeCreatedAt"), before.createdAt);
    root.insert(QStringLiteral("afterCreatedAt"), after.createdAt);
    root.insert(QStringLiteral("added"), added);
    root.insert(QStringLiteral("removed"), removed);
    root.insert(QStringLiteral("changed"), changed);
    root.insert(QStringLiteral("unchanged"), unchanged);
    root.insert(QStringLiteral("objects"), array);
    return root;
}

QByteArray ToCsv(const QVector<Diff> &diff)
{
    const QStringList header = {
        QStringLiteral("OID"),
        QStringLiteral("Change"),
        QStringLiteral("Type"),
        QStringLiteral("Value"),
        QStringLiteral("Raw"),
        QStringLiteral("Before Type"),
        QStringLiteral("Before Value"),
        QStringLiteral("Before Raw"),
        QStringLiteral("After Type"),
        QStringLiteral("After Value"),
        QStringLiteral("After Raw")
    };
    QList<QStringList> rows;
    for (const Diff &item : diff)
    {
        const Entry &primary = item.change == Change::Added ? item.after
                                                             : item.before;
        rows.append({
            item.change == Change::Added ? item.after.oid : item.before.oid,
            ChangeName(item.change),
            primary.type,
            item.change == Change::Added ? item.after.value : item.before.value,
            item.change == Change::Added ? item.after.raw : item.before.raw,
            item.before.type,
            item.before.value,
            item.before.raw,
            item.after.type,
            item.after.value,
            item.after.raw
        });
    }
    return SnmpBExport::toCsv(header, rows);
}

QByteArray ToHtml(const Snapshot &before, const Snapshot &after,
                  const QVector<Diff> &diff)
{
    QString html;
    html += QStringLiteral(
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n"
        "<title>Device snapshot comparison</title>\n<style>\n"
        "body { font-family: sans-serif; margin: 1.5em; }\n"
        "table { border-collapse: collapse; width: 100%; }\n"
        "th, td { border: 1px solid #ccc; padding: 4px 6px; text-align: left; }\n"
        "tr.added { background: #cfe8cf; }\n"
        "tr.removed { background: #f4c7c3; }\n"
        "tr.changed { background: #fce8b2; }\n"
        "</style>\n</head>\n<body>\n");
    html += QStringLiteral("<h1>Device snapshot comparison</h1>\n");
    html += QStringLiteral("<p>Before: %1 (%2)<br>After: %3 (%4)</p>\n")
                .arg(before.agent.toHtmlEscaped(), before.createdAt.toHtmlEscaped(),
                     after.agent.toHtmlEscaped(), after.createdAt.toHtmlEscaped());
    html += QStringLiteral("<table>\n<tr><th>OID</th><th>Change</th>"
                           "<th>Type</th><th>Value</th><th>Before</th>"
                           "<th>After</th></tr>\n");
    for (const Diff &item : diff)
    {
        const Entry &primary = item.change == Change::Added ? item.after
                                                             : item.before;
        html += QStringLiteral("<tr class=\"%1\"><td>%2</td><td>%3</td>"
                               "<td>%4</td><td>%5</td><td>%6</td><td>%7</td></tr>\n")
                    .arg(ChangeName(item.change),
                         primary.oid.toHtmlEscaped(),
                         ChangeName(item.change),
                         primary.type.toHtmlEscaped(),
                         (item.change == Change::Added ? item.after.value
                                                       : item.before.value).toHtmlEscaped(),
                         (item.change == Change::Removed || item.change == Change::Changed
                              ? item.before.value
                              : QString()).toHtmlEscaped(),
                         (item.change == Change::Added || item.change == Change::Changed
                              ? item.after.value
                              : QString()).toHtmlEscaped());
    }
    html += QStringLiteral("</table>\n</body>\n</html>\n");
    return html.toUtf8();
}

}  // namespace DeviceSnapshot
