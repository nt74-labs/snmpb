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

Only regressions, changes and missing entries can fail the run; nothing is
accepted in advance.

Two uses:

  * Release check after a net-snmp upgrade, or after editing the shipped MIB
    set. Compare before and after; in this mode nothing is accepted in advance,
    so any change fails until a human looks at it:

        mibdump --all > before.txt
        mibdump --all > after.txt
        python3 tools/mib-golden-diff.py before.txt after.txt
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


def report(kind, missing, extra, diffs, samples):
    print(f"\n{kind}:")
    problems = collections.Counter()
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
        improvements[field] = tally.get("improvement", 0)

        if not tally.get("regression") and not tally.get("change"):
            # The candidate simply knows more than the reference did.
            print(f"  {field:16s} {len(entries):6d} improvement"
                  if len(entries) == 1 else
                  f"  {field:16s} {len(entries):6d} improvements")
            continue

        problems[field] = len(entries)

        detail = ", ".join(f"{count} {name}"
                           for name, count in sorted(tally.items()))
        print(f"  {field:16s} {len(entries):6d} differ ({detail})")

        for key, left, right, kindname in entries[:samples]:
            print(f"      [{kindname}] {key}")
            print(f"        ref: {left[:96]}")
            print(f"        new: {right[:96]}")

    return problems, improvements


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

    print("mode: baseline (nothing accepted in advance)")

    m_missing, m_extra, m_diffs = compare(
        ref_modules, new_modules, MODULE_FIELDS)
    n_missing, n_extra, n_diffs = compare(ref_nodes, new_nodes, NODE_FIELDS)

    m_problems, m_impr = report(
        "module", m_missing, m_extra, m_diffs, args.samples)
    n_problems, n_impr = report(
        "node", n_missing, n_extra, n_diffs, args.samples)

    problems = m_problems + n_problems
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
        problems["duplicate oid"] += len(new_only)
        for oid in new_only[:5]:
            print(f"  new: {oid}")

    print("\nsummary")
    print(f"  improvements: {sum(improvements.values()):6d} values the "
          f"reference did not have")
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
