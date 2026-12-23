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

QString DelayRule(int milliseconds, const QString &rule)
{
    return QStringLiteral("delay:%1:%2").arg(milliseconds).arg(rule);
}

bool MatchesRule(const QString &rule, const QString &oid,
                 const QString &source, const QStringList &varbinds)
{
    const int colon = rule.indexOf(QLatin1Char(':'));
    if (colon <= 0)
        return false;
    const QString kind = rule.left(colon);
    const QString value = rule.mid(colon + 1).trimmed();
    if (value.isEmpty())
        return false;

    if (kind == QLatin1String("oid"))
        return oid == value || oid.startsWith(value + QLatin1Char('.'));
    if (kind == QLatin1String("source"))
        return source.compare(value, Qt::CaseInsensitive) == 0 ||
               source.endsWith(QLatin1Char('/') + value,
                               Qt::CaseInsensitive);
    if (kind == QLatin1String("varbind"))
    {
        for (const QString &text : varbinds)
            if (text.contains(value, Qt::CaseInsensitive))
                return true;
    }
    return false;
}

QString Match(const QStringList &rules, const QString &oid,
              const QString &source, const QStringList &varbinds)
{
    for (const QString &rule : rules)
        if (MatchesRule(rule, oid, source, varbinds))
            return rule;
    return QString();
}

int MatchDelay(const QStringList &rules, const QString &oid,
               const QString &source, const QStringList &varbinds,
               QString *matchedRule)
{
    for (const QString &rule : rules)
    {
        if (!rule.startsWith(QLatin1String("delay:")))
            continue;
        const QString rest = rule.mid(6);
        const int colon = rest.indexOf(QLatin1Char(':'));
        if (colon <= 0)
            continue;
        bool ok = false;
        const int milliseconds = rest.left(colon).toInt(&ok);
        if (!ok || milliseconds <= 0)
            continue;
        const QString inner = rest.mid(colon + 1);
        if (MatchesRule(inner, oid, source, varbinds))
        {
            if (matchedRule)
                *matchedRule = rule;
            return milliseconds;
        }
    }
    return 0;
}

QString MatchPair(const QStringList &rules,
                  const QString &oidA, const QString &sourceA,
                  const QStringList &varbindsA,
                  const QString &oidB, const QString &sourceB,
                  const QStringList &varbindsB)
{
    for (const QString &rule : rules)
    {
        if (MatchesRule(rule, oidA, sourceA, varbindsA) &&
            MatchesRule(rule, oidB, sourceB, varbindsB))
            return rule;
    }
    return QString();
}

} // namespace TrapFilter
