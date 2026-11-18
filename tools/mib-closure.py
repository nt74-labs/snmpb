#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Resolve the IMPORTS closure of the shipped MIB tree.

Why this exists
---------------
A MIB module is only browsable if every module it imports from is also present
and parseable.  A tree that is merely "a pile of files" works until a user
picks the one module whose dependency was never shipped, and then they get a
partially resolved node set with no explanation.

`mibs/CORE.list` names the modules a fresh install promises to resolve.  This
tool walks `IMPORTS ... FROM <module>` transitively from those roots and fails
if any module in the closure is missing, unparseable, or ambiguous.

It also catches the failure mode that bit us once already: the same module name
present in two directories, with different content, both on the search path.
Whichever the compiler finds first wins, silently.

Usage
-----
    python3 tools/mib-closure.py --check          # CI / CTest, non-zero on error
    python3 tools/mib-closure.py                  # human-readable report
    python3 tools/mib-closure.py --unreachable    # also list modules CORE ignores
"""

import argparse
import os
import re
import sys

# SMI identifiers: letters, digits, hyphens; must start with a letter.
IDENT = re.compile(r"[A-Za-z][A-Za-z0-9-]*")

MODULE_HEADER = re.compile(
    r"^\s*([A-Za-z][A-Za-z0-9-]*)\s+DEFINITIONS\s*"
    r"(?:(?:IMPLICIT|EXPLICIT)\s+TAGS\s*)?::=\s*BEGIN",
    re.MULTILINE)

# Files that are not SMI modules at all, or that are deliberately excluded.
SKIP_SUFFIXES = (".txt", ".md", ".orig")


def strip_comments(text):
    """Remove `--` comments, honouring double-quoted strings.

    `--` inside a quoted DESCRIPTION is text, not a comment, and several IETF
    modules contain exactly that.
    """
    out = []
    i = 0
    n = len(text)
    in_string = False
    while i < n:
        c = text[i]
        if in_string:
            out.append(c)
            if c == '"':
                in_string = False
            i += 1
            continue
        if c == '"':
            in_string = True
            out.append(c)
            i += 1
            continue
        if text.startswith("--", i):
            end = text.find("\n", i)
            if end == -1:
                break
            out.append("\n")
            i = end + 1
            continue
        out.append(c)
        i += 1
    return "".join(out)


def parse_module(path):
    """Return (module name, [imported module names])."""
    with open(path, encoding="utf-8", errors="replace") as handle:
        source = strip_comments(handle.read())

    header = MODULE_HEADER.search(source)
    if not header:
        return None, []

    name = header.group(1)
    imports = []

    start = re.search(r"\bIMPORTS\b", source)
    if start:
        end = source.find(";", start.end())
        if end == -1:
            end = len(source)
        clause = source[start.end():end]
        tokens = IDENT.findall(clause)
        pending = 0
        for token in tokens:
            if token == "FROM":
                pending = 1
                continue
            if pending:
                imports.append(token)
                pending = 0

    return name, imports


def scan(root):
    """Map module name -> file path, plus a list of duplicate definitions."""
    modules = {}
    duplicates = []
    for base, _dirs, files in os.walk(root):
        for name in sorted(files):
            if name.startswith(".") or name.endswith(SKIP_SUFFIXES):
                continue
            path = os.path.join(base, name)
            module, imports = parse_module(path)
            if module is None:
                continue
            modules.setdefault(module, {})[path] = imports

    for module, paths in modules.items():
        if len(paths) > 1:
            duplicates.append((module, sorted(paths)))

    resolved = {m: next(iter(p.values())) for m, p in modules.items()}
    return resolved, modules, duplicates


def read_core(path):
    with open(path, encoding="utf-8") as handle:
        lines = [line.split("#", 1)[0].strip() for line in handle]
    return [line for line in lines if line]


def closure(roots, graph):
    seen = []
    pending = list(roots)
    while pending:
        module = pending.pop(0)
        if module in seen:
            continue
        seen.append(module)
        for dependency in graph.get(module, []):
            if dependency not in seen:
                pending.append(dependency)
    return seen


def main():
    parser = argparse.ArgumentParser(description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--mib-dir", default="mibs",
                        help="MIB tree to inspect (default: mibs)")
    parser.add_argument("--core", default=None,
                        help="root list (default: <mib-dir>/CORE.list)")
    parser.add_argument("--check", action="store_true",
                        help="quiet; exit 1 on any error")
    parser.add_argument("--unreachable", action="store_true",
                        help="list modules not reachable from the root list")
    args = parser.parse_args()

    core_path = args.core or os.path.join(args.mib_dir, "CORE.list")
    if not os.path.isfile(core_path):
        print(f"error: no root list at {core_path}", file=sys.stderr)
        return 2

    graph, by_name, duplicates = scan(args.mib_dir)
    roots = read_core(core_path)

    errors = []

    for module, paths in duplicates:
        errors.append(f"module {module} defined in {len(paths)} files: "
                      + ", ".join(paths))

    for root in roots:
        if root not in graph:
            errors.append(f"root module not found: {root}")

    reachable = closure([r for r in roots if r in graph], graph)
    missing = {}
    for module in reachable:
        for dependency in graph.get(module, []):
            if dependency not in graph:
                missing.setdefault(dependency, []).append(module)

    for dependency, wanted_by in sorted(missing.items()):
        errors.append(f"unresolved import: {dependency} "
                      f"(needed by {', '.join(sorted(wanted_by))})")

    if args.check:
        for error in errors:
            print(error, file=sys.stderr)
        return 1 if errors else 0

    print(f"MIB tree:     {args.mib_dir}")
    print(f"Root list:    {core_path} ({len(roots)} roots)")
    print(f"Modules:      {len(graph)}")
    print(f"Closure:      {len(reachable)} modules "
          f"({100.0 * len(reachable) / max(len(graph), 1):.0f}% of the tree)")

    if args.unreachable:
        orphans = sorted(set(graph) - set(reachable))
        print(f"\nNot reachable from the root list ({len(orphans)}):")
        for module in orphans:
            print(f"  {module}")

    if errors:
        print("\nErrors:")
        for error in errors:
            print(f"  - {error}")
        return 1

    print("\nOK: every module reachable from CORE.list resolves.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
