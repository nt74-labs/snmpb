// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Which column does a table-view locator walk iterate?
//
// The walk starts at a row-entry OID (ifTable's entry, say) and asks one
// get_next to find its first instance. The answer names a column -- the
// arc one below the row entry -- and every later request is scoped to
// it. The question looks like a one-line indexing job, and used to be
// one: `roid += toid[poid.len()]`. But snmp++'s Oid::operator[] is
// unchecked on non-const objects ("if your index is out of bounds,
// you're lost"), and an agent may answer the first get_next from
// outside the row entry (equal to it, shorter, a sibling), so the index
// read one element past the array. The garbage never reached the output
// -- the scope check after it ended the walk -- but the read itself was
// undefined.
//
// The answer therefore never indexes unless the locator is a strict
// descendant sharing every arc of the row entry: exactly the answers
// fit to seed a column walk. Everything else is "no column", and the
// caller ends the walk with the rows it has.

#ifndef TABLEWALK_H
#define TABLEWALK_H

#include <snmp_pp/oid.h>

namespace SnmpBTableWalk
{

inline bool LocatorColumn(const Oid &rowEntry, const Oid &locator,
                          unsigned long *column)
{
    if (locator.len() <= rowEntry.len())
        return false;
    if (locator.nCompare(rowEntry.len(), rowEntry) != 0)
        return false;
    *column = locator[rowEntry.len()];
    return true;
}

}  // namespace SnmpBTableWalk

#endif  // TABLEWALK_H
