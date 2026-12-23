// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "trapfilter.h"

namespace TrapFilter
{

QString OidRule(const QString &oid)
{
    return QStringLiteral("oid:") + oid.trimmed();
}

QString SourceRule(const QString &source)
{
    return QStringLiteral("source:") + source.trimmed();
}

QString VarbindRule(const QString &text)
{
    return QStringLiteral("varbind:") + text.trimmed();
}

QString Match(const QStringList &rules, const QString &oid,
              const QString &source, const QStringList &varbinds)
{
    for (const QString &rule : rules)
    {
        const int colon = rule.indexOf(QLatin1Char(':'));
        if (colon <= 0)
            continue;
        const QString kind = rule.left(colon);
        const QString value = rule.mid(colon + 1).trimmed();
        if (value.isEmpty())
            continue;

        if (kind == QLatin1String("oid"))
        {
            if (oid == value || oid.startsWith(value + QLatin1Char('.')))
                return rule;
        }
        else if (kind == QLatin1String("source"))
        {
            if (source.compare(value, Qt::CaseInsensitive) == 0 ||
                source.endsWith(QLatin1Char('/') + value,
                                Qt::CaseInsensitive))
                return rule;
        }
        else if (kind == QLatin1String("varbind"))
        {
            for (const QString &text : varbinds)
            {
                if (text.contains(value, Qt::CaseInsensitive))
                    return rule;
            }
        }
    }
    return QString();
}

} // namespace TrapFilter
