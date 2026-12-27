// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// OID helpers shared by the MIB tree's Go to OID action and display labels.
// Pure Qt Core so the matching rule can be unit tested without a tree or a
// compiler.

#ifndef MIBOIDUTIL_H
#define MIBOIDUTIL_H

#include <QString>
#include <QStringList>

namespace MibOidUtil
{

// A request OID typed by hand may use snmpwalk's leading dot; the tree's
// nodes and the engine never show it.
inline QString NormalizeInput(const QString &input)
{
    QString oid = input.trimmed();
    while (oid.startsWith(QLatin1Char('.')))
        oid.remove(0, 1);
    return oid;
}

// The last numeric arc of a full OID, e.g. the "2" in 1.3.6.1.2.1.2.
inline QString LastArc(const QString &oid)
{
    const QString clean = NormalizeInput(oid);
    if (clean.isEmpty())
        return QString();
    const int dot = clean.lastIndexOf(QLatin1Char('.'));
    return dot < 0 ? clean : clean.mid(dot + 1);
}

// Ascending OID order, numeric arc by arc: ".9" sorts before ".10",
// and a prefix sorts before its descendants ("1.3" < "1.3.1"). Walk
// termination depends on this being numeric, not lexical.
inline bool ArcLess(const QString &a, const QString &b)
{
    const QStringList as = a.split(QLatin1Char('.'));
    const QStringList bs = b.split(QLatin1Char('.'));
    const int shared = qMin(as.size(), bs.size());
    for (int i = 0; i < shared; ++i)
    {
        const qlonglong x = as.at(i).toLongLong();
        const qlonglong y = bs.at(i).toLongLong();
        if (x != y)
            return x < y;
    }
    return as.size() < bs.size();
}

// Tree row text. With showArc the last numeric arc follows the node name in
// parentheses ("org(3)"), the notation other SNMP tools use; the full OID
// stays in the tooltip and the object details pane.
inline QString DisplayLabel(const QString &name, const QString &oid,
                            bool showArc)
{
    if (!showArc)
        return name;
    const QString arc = LastArc(oid);
    if (arc.isEmpty())
        return name;
    if (name.isEmpty())
        return arc;
    return QStringLiteral("%1(%2)").arg(name, arc);
}

// Longest candidate OID that equals the input or is a complete arc prefix of
// it. A plain startsWith() is wrong at arc boundaries: 1.3.6.1.2.1.1 must not
// match 1.3.6.1.2.1.10.0, which is why the boundary check is here.
inline QString BestNodeOid(const QString &input,
                           const QStringList &candidates)
{
    const QString oid = NormalizeInput(input);
    QString best;
    if (oid.isEmpty())
        return best;

    for (const QString &candidate : candidates) {
        if (candidate.isEmpty())
            continue;
        const bool exact = (oid == candidate);
        // The iso root "1" prefixes every OID in the tree; matching it as a
        // prefix would hide "No loaded MIB node matches" for unloaded modules.
        // It is still a valid exact match when the user types "1".
        const bool prefix = candidate != QLatin1String("1") &&
                            oid.size() > candidate.size() &&
                            oid.startsWith(candidate) &&
                            oid.at(candidate.size()) == QLatin1Char('.');
        if ((exact || prefix) && candidate.size() > best.size())
            best = candidate;
    }
    return best;
}

}  // namespace MibOidUtil

#endif  // MIBOIDUTIL_H
