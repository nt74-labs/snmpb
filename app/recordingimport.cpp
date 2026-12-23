// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "recordingimport.h"

#include <QFile>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QJsonParseError>
#include <QStringList>

namespace RecordingImport
{

namespace
{

QString NormalizeHeader(const QString &text)
{
    QString out;
    const QString lower = text.trimmed().toLower();
    for (const QChar ch : lower)
    {
        if (ch.isLetterOrNumber())
            out.append(ch);
    }
    return out;
}

bool ParseRows(const QString &text, QList<QStringList> *rows, QString *error)
{
    QStringList row;
    QString field;
    bool quoted = false;
    bool fieldWasQuoted = false;
    const int size = text.size();
    for (int i = 0; i < size; i++)
    {
        const QChar ch = text.at(i);
        if (quoted)
        {
            if (ch == QLatin1Char('"'))
            {
                if (i + 1 < size && text.at(i + 1) == QLatin1Char('"'))
                {
                    field.append(QLatin1Char('"'));
                    ++i;
                }
                else
                    quoted = false;
            }
            else
                field.append(ch);
            continue;
        }
        if (ch == QLatin1Char('"') && field.isEmpty())
        {
            quoted = true;
            fieldWasQuoted = true;
        }
        else if (ch == QLatin1Char(','))
        {
            row.append(field);
            field.clear();
            fieldWasQuoted = false;
        }
        else if (ch == QLatin1Char('\n') || ch == QLatin1Char('\r'))
        {
            if (ch == QLatin1Char('\r') && i + 1 < size &&
                text.at(i + 1) == QLatin1Char('\n'))
                ++i;
            if (!field.isEmpty() || !row.isEmpty() || fieldWasQuoted)
            {
                row.append(field);
                rows->append(row);
            }
            row.clear();
            field.clear();
            fieldWasQuoted = false;
        }
        else
            field.append(ch);
    }
    if (quoted)
    {
        if (error)
            *error = QStringLiteral("unterminated quoted CSV field");
        return false;
    }
    if (!field.isEmpty() || !row.isEmpty() || fieldWasQuoted)
    {
        row.append(field);
        rows->append(row);
    }
    return true;
}

QString PickValue(const QString &value)
{
    // A rendered enum often arrives as "up (1)"; the numeric tail is what
    // the value parser accepts.
    const QString trimmed = value.trimmed();
    if (trimmed.endsWith(QLatin1Char(')')))
    {
        const int open = trimmed.lastIndexOf(QLatin1Char('('));
        if (open > 0)
        {
            const QString inside = trimmed.mid(open + 1,
                                                trimmed.size() - open - 2).trimmed();
            bool ok = false;
            inside.toLongLong(&ok);
            if (ok)
                return inside;
        }
    }
    return trimmed;
}

bool ConvertJsonObject(const QJsonObject &object, Value *value, QString *error,
                       const QString &context)
{
    const QJsonValue oid = object.value(QStringLiteral("oid"));
    if (!oid.isString() || oid.toString().trimmed().isEmpty())
    {
        if (error)
            *error = QStringLiteral("%1.oid is required").arg(context);
        return false;
    }
    const QJsonValue type = object.value(QStringLiteral("type"));
    const QJsonValue text = object.value(QStringLiteral("value"));
    const QJsonValue raw = object.value(QStringLiteral("raw"));
    value->oid = oid.toString().trimmed();
    const QString displayType = type.isString() ? type.toString() : QString();
    value->type = CanonicalType(displayType);
    if (value->type.isEmpty())
    {
        if (error)
            *error = QStringLiteral("%1.type is unsupported: %2")
                         .arg(context, displayType);
        return false;
    }
    value->value = text.isString() ? PickValue(text.toString()) : QString();
    if (value->value.isEmpty() && raw.isString() &&
        value->type != QLatin1String("string") &&
        value->type != QLatin1String("bits"))
        value->value = raw.toString();
    return true;
}

}  // namespace

QString CanonicalType(const QString &type)
{
    QString key;
    const QString lower = type.trimmed().toLower();
    for (const QChar ch : lower)
    {
        if (ch.isLetterOrNumber())
            key.append(ch);
    }
    if (key == QLatin1String("octetstring") ||
        key == QLatin1String("octets") ||
        key == QLatin1String("displaystring") ||
        key == QLatin1String("string"))
        return QStringLiteral("string");
    if (key == QLatin1String("integer") ||
        key == QLatin1String("integer32") ||
        key == QLatin1String("enum"))
        return QStringLiteral("integer");
    if (key == QLatin1String("gauge32") ||
        key == QLatin1String("unsigned32") ||
        key == QLatin1String("unsigned"))
        return QStringLiteral("gauge32");
    if (key == QLatin1String("counter32") || key == QLatin1String("counter"))
        return QStringLiteral("counter32");
    if (key == QLatin1String("timeticks"))
        return QStringLiteral("timeticks");
    if (key == QLatin1String("counter64"))
        return QStringLiteral("counter64");
    if (key == QLatin1String("objectidentifier") || key == QLatin1String("oid"))
        return QStringLiteral("oid");
    if (key == QLatin1String("ipaddress") || key == QLatin1String("ip"))
        return QStringLiteral("ipaddress");
    if (key == QLatin1String("bits") || key == QLatin1String("bitstring"))
        return QStringLiteral("bits");
    return QString();
}

bool ParseCsv(const QByteArray &data, QVector<Value> *values, QString *error)
{
    if (!values)
        return false;
    values->clear();
    if (error)
        error->clear();
    QByteArray bytes = data;
    if (bytes.startsWith("\xEF\xBB\xBF"))
        bytes.remove(0, 3);
    QList<QStringList> rows;
    if (!ParseRows(QString::fromUtf8(bytes), &rows, error))
        return false;
    if (rows.isEmpty())
    {
        if (error)
            *error = QStringLiteral("empty CSV recording");
        return false;
    }

    QStringList header = rows.takeFirst();
    if (!header.isEmpty())
        header[0].remove(QChar(0xFEFF));

    int oidColumn = -1;
    int typeColumn = -1;
    int valueColumn = -1;
    int statusColumn = -1;
    for (int i = 0; i < header.size(); i++)
    {
        const QString key = NormalizeHeader(header.at(i));
        if (key == QLatin1String("oid"))
            oidColumn = i;
        else if (key == QLatin1String("type"))
            typeColumn = i;
        else if (key == QLatin1String("status"))
            statusColumn = i;
        else if (key == QLatin1String("value"))
            valueColumn = i;
    }
    if (oidColumn < 0 || valueColumn < 0)
    {
        if (error)
            *error = QStringLiteral("CSV recording needs OID and Value columns");
        return false;
    }

    for (int rowIndex = 0; rowIndex < rows.size(); rowIndex++)
    {
        const QStringList &row = rows.at(rowIndex);
        const QString oid = row.value(oidColumn).trimmed();
        if (oid.isEmpty())
            continue;
        if (statusColumn >= 0 && !row.value(statusColumn).trimmed().isEmpty())
            continue;
        const QString displayType = typeColumn >= 0 ? row.value(typeColumn) : QString();
        Value value;
        value.oid = oid;
        value.type = displayType.trimmed().isEmpty()
            ? QStringLiteral("string") : CanonicalType(displayType);
        if (value.type.isEmpty())
        {
            if (error)
                *error = QStringLiteral("CSV row %1 has unsupported type: %2")
                             .arg(rowIndex + 2).arg(displayType);
            return false;
        }
        value.value = PickValue(row.value(valueColumn));
        values->append(value);
    }
    return true;
}

bool ParseJson(const QByteArray &data, QVector<Value> *values, QString *error)
{
    if (!values)
        return false;
    values->clear();
    if (error)
        error->clear();
    QJsonParseError parseError;
    const QJsonDocument document = QJsonDocument::fromJson(data, &parseError);
    if (document.isNull())
    {
        if (error)
            *error = QStringLiteral("invalid JSON recording: %1")
                         .arg(parseError.errorString());
        return false;
    }
    QJsonArray objects;
    if (document.isObject())
    {
        const QJsonObject root = document.object();
        if (root.value(QStringLiteral("objects")).isArray())
            objects = root.value(QStringLiteral("objects")).toArray();
        else if (root.value(QStringLiteral("results")).isArray())
            objects = root.value(QStringLiteral("results")).toArray();
        else
        {
            if (error)
                *error = QStringLiteral("JSON recording needs an objects or results array");
            return false;
        }
    }
    else if (document.isArray())
        objects = document.array();
    else
    {
        if (error)
            *error = QStringLiteral("JSON recording must be an object or array");
        return false;
    }

    for (int i = 0; i < objects.size(); i++)
    {
        if (!objects.at(i).isObject())
        {
            if (error)
                *error = QStringLiteral("objects[%1] must be an object").arg(i);
            return false;
        }
        Value value;
        if (!ConvertJsonObject(objects.at(i).toObject(), &value, error,
                               QStringLiteral("objects[%1]").arg(i)))
            return false;
        values->append(value);
    }
    return true;
}

bool LoadFile(const QString &path, QVector<Value> *values, QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly))
    {
        if (error)
            *error = QStringLiteral("could not read %1: %2")
                         .arg(path, file.errorString());
        return false;
    }
    const QByteArray data = file.readAll();
    const QByteArray trimmed = data.trimmed();
    if (trimmed.startsWith('{') || trimmed.startsWith('['))
        return ParseJson(data, values, error);
    return ParseCsv(data, values, error);
}

}  // namespace RecordingImport
