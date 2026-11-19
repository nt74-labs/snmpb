#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Diff two whole-tree MIB dumps and classify what changed.

The question this answers is not "are the two dumps identical" but "which
differences cost the user something, and which are documented losses or
outright improvements". Three kinds of difference are distinguished per field:

  improvement  the reference had nothing, the candidate has a value
  regression   the reference had a value, the candidate has nothing
  change       both have a value and they differ

Only regressions, changes and missing entries can fail the run, and only if
they are not listed as accepted.

Two uses:

  * Release check after a net-snmp upgrade, or after editing the shipped MIB
    set. Compare before and after; in this mode nothing is accepted in advance,
    so any change fails until a human looks at it:

        mibdump --all > before.txt
        mibdump --all > after.txt
        python3 tools/mib-golden-diff.py before.txt after.txt

  * The 2.0.0 parity proof, when libsmi was still in the tree. A reference dump
    whose first line names libsmi selects PARITY_ACCEPTED below, the losses ADR
    0001 records; everything else is a regression. Reproducible from commit
    6a5d7e2, the last one that carried both backends.
"""

import argparse
import collections
import sys

NODE_FIELDS = [
    "name", "module", "kind", "decl", "access", "status", "creatable",
    "index-kind", "implied", "index-columns", "units",
    "base-type", "type-name", "type-form", "ranges", "named-numbers", "format",
    "parent-type", "description", "reference",
]

MODULE_FIELDS = [
    "file", "language", "last-revision", "imports", "identity",
    "description",
]

NODE_COLUMNS = 2 + len(NODE_FIELDS)
MODULE_COLUMNS = 2 + len(MODULE_FIELDS)
EMPTY = ("", "-")

# Differences ADR 0001 records as accepted for the libsmi -> net-snmp
# replacement, keyed by (kind, field). They are applied only when the reference
# dump came from libsmi: a later net-snmp-to-net-snmp comparison must not
# silently accept a regression just because its field name appears here.
PARITY_ACCEPTED = {
    ("module", "last-revision"):
        "net-snmp does not expose REVISION from the parser; SnmpB reads it "
        "back from the module header instead, so only the formatting differs",
    ("node", "ranges"):
        "struct range_list is 32-bit: 64-bit bounds a textual convention "
        "inherits are truncated",
    ("node", "index-kind"):
        "net-snmp has no SPARSE/EXPAND index kinds; a sparse or expanded row "
        "reports as a plain INDEX",
    ("node", "parent-type"):
        "net-snmp does not expose the textual-convention parent chain, so the "
        "properties panel cannot show what a type was derived from",
    ("node", "status"):
        "net-snmp records STATUS only for OBJECT-TYPE nodes: groups, "
        "compliances, notifications and module identities report Unknown. "
        "They have no instances, so nothing can be queried; the row is "
        "informational only",
    ("node", "access"):
        "net-snmp reports read-create where libsmi reports read-write; "
        "checked against the module source, net-snmp is correct",
    ("node", "units"):
        "libsmi passes the source file's line break through in a multi-line "
        "UNITS clause; the candidate collapses it to one line",
    ("module", "imports"):
        "net-snmp lists the modules it took symbols from, not every module the "
        "IMPORTS clause names; the list is shorter but never wrong",
    ("node", "module"):
        "an OID defined by more than one module is attributed to the last "
        "definition net-snmp read",
    ("node", "type-name"):
        "net-snmp resolves textual-convention names that libsmi leaves blank "
        "(3076 nodes); in the other direction it leaves the 46 nodes where "
        "libsmi invented an 'OctetString' base-type name for an SMIv1 "
        "OCTET STRING without a name",
    ("node", "type-form"):
        "follows from type-name: a node whose type name the candidate resolves "
        "is a named type, not the anonymous one the SYNTAX clause implied",
    ("node", "description"):
        "libsmi dedents continuation lines by the first line's indentation and "
        "keeps trailing spaces; the candidate dedents by the minimum "
        "indentation and strips trailing whitespace, which keeps the ASCII "
        "tables in RFC descriptions aligned",
    ("node", "reference"):
        "same normalisation as description",
    ("module", "description"):
        "same normalisation as node descriptions",
    ("node", "kind"):
        "the candidate distinguishes MODULE-IDENTITY, NOTIFICATION-GROUP, "
        "OBJECT-GROUP and compliance nodes that libsmi reports as plain nodes, "
        "groups or unknown",
    ("node", "decl"):
        "follows from kind: the candidate knows which SMI declaration "
        "introduced the node",
    ("node", "name"):
        "an OID defined by several modules gets its name from whichever "
        "definition each compiler prefers; the candidate also reports no name "
        "for anonymous nodes, where libsmi reports none either",
    ("node", "named-numbers"):
        "net-snmp drops enumeration values that a textual convention inherits "
        "from its parent type; 8 nodes, all SMIv1 textual conventions",
    ("module", "identity"):
        "a MODULE-IDENTITY at an OID shared with another module is attributed "
        "differently",
    ("tree", "duplicate-oid"):
        "net-snmp keeps a second tree entry when two modules define the same "
        "OID incompatibly (a trap OID and its OBJECT-IDENTIFIER, a placeholder "
        "and the real table). The tree walk therefore visits 7 OIDs twice when "
        "the whole MIB set is loaded. Deduplicating belongs in the tree model "
        "(M3), not in the dump tool",
}


def load(path):
    modules, nodes, meta = {}, {}, None
    duplicates = collections.Counter()
    for line in open(path, encoding="utf-8"):
        parts = line.rstrip("\n").split("\t")
        if parts[0] == "#backend":
            meta = parts[1:]
            continue
        if parts[0] not in ("module", "node"):
            continue

        width = MODULE_COLUMNS if parts[0] == "module" else NODE_COLUMNS
        fields = parts[2:]
        # A value may itself contain a newline (libsmi passes the source
        # file's line breaks through in UNITS), which splits one record across
        # two lines. Pad rather than discard the record.
        fields += [""] * (width - len(parts))
        if parts[0] == "module":
            modules[parts[1]] = fields[:width - 2]
        else:
            if parts[1] in nodes:
                duplicates[parts[1]] += 1
            nodes[parts[1]] = fields[:width - 2]

    if meta is None:
        raise SystemExit(f"{path}: not a mibdump file")
    return modules, nodes, meta, duplicates


def classify(reference, candidate):
    if reference in EMPTY and candidate not in EMPTY:
        return "improvement"
    if candidate in EMPTY and reference not in EMPTY:
        return "regression"
    return "change"


def compare(reference, candidate, fields):
    missing = sorted(set(reference) - set(candidate))
    extra = sorted(set(candidate) - set(reference))
    diffs = collections.defaultdict(list)

    for key in sorted(set(reference) & set(candidate)):
        left, right = reference[key], candidate[key]
        for index, field in enumerate(fields):
            lval = left[index] if index < len(left) else ""
            rval = right[index] if index < len(right) else ""
            if lval != rval:
                diffs[field].append(
                    (key, lval, rval, classify(lval, rval)))

    return missing, extra, diffs


def report(kind, missing, extra, diffs, samples, accepted_table):
    print(f"\n{kind}:")
    problems = collections.Counter()
    accepted = collections.Counter()
    improvements = collections.Counter()

    if missing:
        print(f"  missing entirely: {len(missing)} "
              f"({', '.join(missing[:5])}{' ...' if len(missing) > 5 else ''})")
        problems["missing entirely"] = len(missing)
    if extra:
        print(f"  only in candidate: {len(extra)} "
              f"({', '.join(extra[:5])}{' ...' if len(extra) > 5 else ''})")
        problems["only in candidate"] = len(extra)

    for field in sorted(diffs, key=lambda f: -len(diffs[f])):
        entries = diffs[field]
        tally = collections.Counter(entry[3] for entry in entries)
        reason = accepted_table.get((kind, field))

        improvements[field] = tally.get("improvement", 0)

        if not tally.get("regression") and not tally.get("change"):
            # The candidate simply knows more than the reference did.
            print(f"  {field:16s} {len(entries):6d} improvement"
                  if len(entries) == 1 else
                  f"  {field:16s} {len(entries):6d} improvements")
            continue

        bucket = accepted if reason else problems
        bucket[field] = len(entries)

        detail = ", ".join(f"{count} {name}"
                           for name, count in sorted(tally.items()))
        print(f"  {field:16s} {len(entries):6d} differ ({detail})"
              + (f"\n      accepted: {reason}" if reason else ""))

        for key, left, right, kindname in entries[:samples]:
            print(f"      [{kindname}] {key}")
            print(f"        ref: {left[:96]}")
            print(f"        new: {right[:96]}")

    return problems, accepted, improvements


def main():
    parser = argparse.ArgumentParser(
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("reference", help="dump from the reference backend")
    parser.add_argument("candidate", help="dump from the candidate backend")
    parser.add_argument("--samples", type=int, default=2,
                        help="examples printed per differing field")
    args = parser.parse_args()

    ref_modules, ref_nodes, ref_meta, ref_dups = load(args.reference)
    new_modules, new_nodes, new_meta, new_dups = load(args.candidate)

    print(f"reference: {ref_meta[0]} {ref_meta[1]}  "
          f"({len(ref_modules)} modules, {len(ref_nodes)} nodes)")
    print(f"candidate: {new_meta[0]} {new_meta[1]}  "
          f"({len(new_modules)} modules, {len(new_nodes)} nodes)")

    # Accepted losses describe one specific comparison, libsmi against net-snmp.
    # Any other pairing starts with an empty table so that a real regression
    # cannot hide behind a field name.
    accepted_table = PARITY_ACCEPTED if ref_meta[0] == "libsmi" else {}
    if accepted_table:
        print("mode: 2.0.0 parity (reference is libsmi; ADR 0001 losses accepted)")
    else:
        print("mode: baseline (nothing accepted in advance)")

    m_missing, m_extra, m_diffs = compare(
        ref_modules, new_modules, MODULE_FIELDS)
    n_missing, n_extra, n_diffs = compare(ref_nodes, new_nodes, NODE_FIELDS)

    m_problems, m_accepted, m_impr = report(
        "module", m_missing, m_extra, m_diffs, args.samples, accepted_table)
    n_problems, n_accepted, n_impr = report(
        "node", n_missing, n_extra, n_diffs, args.samples, accepted_table)

    problems = m_problems + n_problems
    accepted = m_accepted + n_accepted
    improvements = m_impr + n_impr

    # A duplicate OID means net-snmp kept two tree entries for one OID because
    # two modules define it incompatibly. That is a property of the loaded MIB
    # set, not of the comparison: if both dumps have the same ones, nothing
    # changed. Only duplicates the candidate introduced are a regression.
    for label, dups in (("reference", ref_dups), ("candidate", new_dups)):
        if not dups:
            continue
        print(f"\n{label} dump: {sum(dups.values())} duplicate OID(s) "
              f"({', '.join(sorted(dups)[:4])}"
              f"{' ...' if len(dups) > 4 else ''})")

    new_only = sorted(set(new_dups) - set(ref_dups))
    if new_only:
        reason = accepted_table.get(("tree", "duplicate-oid"))
        if reason:
            print(f"  accepted: {reason}")
            accepted[("tree", "duplicate-oid")] += len(new_only)
        else:
            problems["duplicate oid"] += len(new_only)
            for oid in new_only[:5]:
                print(f"  new: {oid}")

    print("\nsummary")
    print(f"  improvements: {sum(improvements.values()):6d} values the "
          f"reference did not have")
    if accepted_table:
        print(f"  accepted:     {sum(accepted.values()):6d} differences in "
              f"{len(accepted)} fields, all recorded in ADR 0001")
    print(f"  unexpected:   {sum(problems.values()):6d} in "
          f"{len(problems)} fields")

    if problems:
        print("\nUNEXPECTED -- investigate before shipping this build:")
        for field, count in problems.most_common():
            print(f"  - {field}: {count}")
        return 1

    print("\nOK: no unexpected difference between the two dumps.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
