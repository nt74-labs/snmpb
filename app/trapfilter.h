// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Minimal notification rules. Rules are persisted as plain strings:
//   kind:value            suppression / clearing condition
//   delay:<ms>:kind:value delayed notification command
// kind/value is an OID subtree, a source address, or a varbind text.
// The matching is widget-free so it can be tested without an agent.

#ifndef TRAPFILTER_H
#define TRAPFILTER_H

#include <QString>
#include <QStringList>

namespace TrapFilter
{
QString OidRule(const QString &oid);
QString SourceRule(const QString &source);
QString VarbindRule(const QString &text);
QString DelayRule(int milliseconds, const QString &rule);

bool MatchesRule(const QString &rule, const QString &oid,
                 const QString &source, const QStringList &varbinds);

// Returns the rule that matched, or an empty string when none did.
QString Match(const QStringList &rules, const QString &oid,
              const QString &source, const QStringList &varbinds);

// Returns the delay for the first matching delay rule, 0 when none did.
int MatchDelay(const QStringList &rules, const QString &oid,
               const QString &source, const QStringList &varbinds,
               QString *matchedRule = nullptr);

// Returns a rule that matches both notifications (OR rules applied to a
// pending notification and the arrival that may clear/cancel it).
QString MatchPair(const QStringList &rules,
                  const QString &oidA, const QString &sourceA,
                  const QStringList &varbindsA,
                  const QString &oidB, const QString &sourceB,
                  const QStringList &varbindsB);
}

#endif // TRAPFILTER_H
