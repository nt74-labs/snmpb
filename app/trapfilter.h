// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Minimal notification suppression rules. Rules are persisted as plain
// "kind:value" strings: an OID subtree, a source address, or a varbind
// text. The matching is widget-free so it can be tested without an agent.

#ifndef TRAPFILTER_H
#define TRAPFILTER_H

#include <QString>
#include <QStringList>

namespace TrapFilter
{
QString OidRule(const QString &oid);
QString SourceRule(const QString &source);
QString VarbindRule(const QString &text);

// Returns the rule that matched, or an empty string when none did.
QString Match(const QStringList &rules, const QString &oid,
              const QString &source, const QStringList &varbinds);
}

#endif // TRAPFILTER_H
