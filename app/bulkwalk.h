// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// What does one walk answer contribute to a subtree walk?
//
// A walk with a page budget (v2c/v3 GetBulk, one answer per repetition)
// and a walk without one (v1 GetNext, a page of exactly one) read the
// same answer page with the same rule, which is the rule the net-snmp
// command-line walkers use:
//
//   - an exception syntax (endOfMibView, noSuchObject, noSuchInstance)
//     says the agent has nothing more to name: the walk ends;
//   - an Oid that steps outside the requested subtree ends a bounded
//     walk (the unbounded full-MIB form keeps going);
//   - an Oid that does not strictly advance past the request's seed
//     would loop forever, so it ends the walk the way snmpwalk's
//     "OID is not increasing" does;
//   - anything else is one more object, and the last such Oid seeds
//     the next request.
//
// The rule lives here, once, so the command-line walks and the engine
// tests cannot disagree about when a walk ends.

#ifndef BULKWALK_H
#define BULKWALK_H

#include "miboidutil.h"
#include "snmpengine.h"
#include "syntaxnames.h"

namespace SnmpBBulkWalk
{

enum class Take
{
    Keep,       // one more object; its OID can seed the next request
    EndWalk,    // exception, out of subtree, or no advance: stop here
};

/* Classify one answer varbind of a walk page against the walk root and
 * the request's seed Oid. */
inline Take TakeVb(const SnmpB::EngineVb &vb, const QString &root,
                   const QString &pageSeed, bool unbounded)
{
    if (vb.syntax == SyntaxTags::EndOfMibView ||
        vb.syntax == SyntaxTags::NoSuchObject ||
        vb.syntax == SyntaxTags::NoSuchInstance)
        return Take::EndWalk;
    const bool insideRoot = vb.oid == root ||
                            vb.oid.startsWith(root + QLatin1Char('.'));
    if (!unbounded && !insideRoot)
        return Take::EndWalk;
    // Strictly past the seed: net-snmp agents answer in ascending Oid
    // order, so an answer at or before the seed means the agent is not
    // advancing and a loop is certain.
    if (!pageSeed.isEmpty() && !MibOidUtil::ArcLess(pageSeed, vb.oid))
        return Take::EndWalk;
    return Take::Keep;
}

}  // namespace SnmpBBulkWalk

#endif  // BULKWALK_H
