// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Safe, auditable repairs for malformed vendor MIB text.
//
// Two defects account for the vendor files seen in the field:
//  - odd dash runs in comments (net-snmp consumes dashes in pairs, leaving a
//    stray '-' token that shifts the following module into a reserved word);
//  - underscores in identifiers (RFC 2578 identifiers allow hyphens only).
//
// The repairer only edits outside double-quoted strings and reports each
// changed line; callers apply it to a copy, never to the original file.

#ifndef MIBREPARER_H
#define MIBREPARER_H

#include <QString>
#include <QStringList>

namespace MibRepair
{
struct Result
{
    QString text;
    QStringList changes;   // one line-numbered entry per changed line
};
Result RepairText(const QString &input);
}

#endif // MIBREPARER_H
