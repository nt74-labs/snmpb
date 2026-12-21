// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Import group names: the subfolder an imported MIB batch is copied into.
//
// Header-only and Qt Core only so the rules can be unit tested without a
// dialog or an SNMP compiler. The default group is "enterprise"; a custom
// name is a single directory component, never a path.

#ifndef MIBGROUP_H
#define MIBGROUP_H

#include <QChar>
#include <QDir>
#include <QString>

namespace MibGroup
{

inline QString DefaultName()
{
    return QStringLiteral("enterprise");
}

inline bool IsReservedName(const QString &name)
{
    static const char *const reserved[] = {
        "CON", "PRN", "AUX", "NUL",
        "COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8", "COM9",
        "LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9",
    };

    // Windows reserves the device name with or without an extension.
    const QString stem = name.section(QLatin1Char('.'), 0, 0);
    for (const char *entry : reserved)
    {
        if (QString::compare(stem, QLatin1String(entry),
                             Qt::CaseInsensitive) == 0)
            return true;
    }
    return false;
}

// A safe single path component. Path separators and Windows-invalid
// characters become '-', leading/trailing dots and spaces are dropped, and
// an empty, dot-only or Windows-reserved result falls back to "enterprise".
inline QString Sanitize(const QString &input)
{
    const QString trimmed = input.trimmed();
    QString cleaned;
    cleaned.reserve(trimmed.size());

    for (const QChar ch : trimmed)
    {
        const bool bad =
            ch.unicode() < 0x20 ||
            ch == QLatin1Char('/') || ch == QLatin1Char('\\') ||
            ch == QLatin1Char(':') || ch == QLatin1Char('*') ||
            ch == QLatin1Char('?') || ch == QLatin1Char('"') ||
            ch == QLatin1Char('<') || ch == QLatin1Char('>') ||
            ch == QLatin1Char('|');
        cleaned += bad ? QLatin1Char('-') : ch;
    }

    while (cleaned.startsWith(QLatin1Char('.')) ||
           cleaned.startsWith(QLatin1Char(' ')))
        cleaned.remove(0, 1);
    while (cleaned.endsWith(QLatin1Char('.')) ||
           cleaned.endsWith(QLatin1Char(' ')))
        cleaned.chop(1);

    if (cleaned.isEmpty() || cleaned == QLatin1String(".") ||
        cleaned == QLatin1String("..") || IsReservedName(cleaned))
        return DefaultName();

    return cleaned;
}

inline QString DirectoryFor(const QString &collection, const QString &name)
{
    return QDir(collection).filePath(Sanitize(name));
}

inline QString TargetFor(const QString &collection, const QString &name,
                         const QString &fileName)
{
    return QDir(DirectoryFor(collection, name)).filePath(fileName);
}

} // namespace MibGroup

#endif // MIBGROUP_H
