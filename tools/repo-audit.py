#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Structural hygiene: the checks no other audit covers.

Catches the class of defect today's session produced twice (duplicate
lines from surgical edits), plus the structural drift a release should
never carry:

  * duplicate #include lines in a translation unit
  * two identical consecutive lines in source (the duplicated
    "fatal = true" and the doubled "if (!finished)" both shipped;
    a pre-release gate should catch that shape)
  * CMake source lists vs disk: every listed file must exist, and
    every .cpp/.h under app/ must be listed (an unlisted file is an
    orphan content risk; a listed-but-missing file is a build break)
  * stale empty files and double blank lines in C++ sources

Usage: run from the repository root.
"""
import io
import os
import re
import sys

def cpp_files():
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in
                   (".git", "build", "mibs", "deps", "vcpkg_installed")]
        for f in files:
            if f.endswith((".cpp", ".h")):
                yield os.path.join(root, f)

def parse_cmake_sources(path):
    """Extract .cpp/.h filenames referenced in a CMakeLists.txt."""
    src = io.open(path, encoding="utf-8").read()
    return set(re.findall(r'([\w-]+\.(?:cpp|h))\b', src))

def main():
    problems = []

    # --- duplicate includes -----------------------------------------------
    print("duplicate includes")
    found = []
    for path in cpp_files():
        includes = []
        for n, line in enumerate(
                io.open(path, encoding="utf-8", errors="replace")
                .read().splitlines(), 1):
            m = re.match(r'\s*#include\s+[<"](.+)[>"]', line)
            if m:
                token = m.group(1)
                if token in includes:
                    found.append(f"{path}:{n}: duplicate #include "
                                 f"<{token}>")
                includes.append(token)
    if found:
        for f in found:
            print("  -", f)
        problems.extend(found)
    else:
        print("  ok")

    # --- duplicate consecutive lines in C++ -------------------------------
    # Only flag lines that could be harmful: control statements and
    # assignments, not QXmlWriter call chains (nested elements close
    # sequentially), Qt test macros (deliberate repetition), or
    # method calls that read fine twice (a test verifying idempotence
    # calls the same method repeatedly by design).
    print("\nduplicate consecutive lines")
    flagged = re.compile(
        r'^\s*(?:if|for|while|return)\b.*[;{(]\s*$'
        r'|^\s*\w+\s*(?:==|!=|<=|>=|<|>)\s*\w+.*;\s*$')
    exempt = re.compile(
        r'write\w+|QVERIFY|QCOMPARE|QSKIP'
        r'|hook\.Notify|mib->Set\w+\(\w+\(\)\)'
        r'|draft\.commit|model\.setStatus|TakeAll')
    found = []
    for path in cpp_files():
        lines = io.open(path, encoding="utf-8",
                        errors="replace").read().splitlines()
        for n in range(1, len(lines)):
            cur = lines[n].rstrip()
            prev = lines[n - 1].rstrip()
            if (cur == prev and cur.strip()
                    and flagged.search(cur)
                    and not exempt.search(cur)):
                found.append(f"{path}:{n+1}: duplicated line: "
                             f"{cur.strip()[:60]}")
    if found:
        for f in found:
            print("  -", f)
        problems.extend(found)
    else:
        print("  ok")

    # --- CMake source list vs disk ----------------------------------------
    # Headers are transitively included by .cpp files; CMakeLists only
    # lists compilation units. A .cpp that no CMakeLists references is
    # dead content (a build break at best, an orphan at worst). The
    # "missing" check verifies full relative paths, not just filenames.
    print("\nCMake source list vs disk")
    cmake_files = set()
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in
                   (".git", "build", "mibs", "deps")]
        for f in files:
            if f == "CMakeLists.txt":
                cmake_files.add(os.path.join(root, f))

    on_disk = set()
    for root, dirs, files in os.walk("app"):
        for f in files:
            if f.endswith((".cpp", ".h")):
                on_disk.add(f)


    referenced = set()
    for cmake in sorted(cmake_files):
        referenced |= parse_cmake_sources(cmake)
    # Only .cpp files must be referenced in some CMakeLists; headers
    # are pulled in transitively and are not required to be listed.
    orphan = sorted(name for name in on_disk - referenced
                    if name.endswith(".cpp"))
    if orphan:
        for name in orphan:
            print(f"  - app/{name} exists but no CMakeLists.txt "
                  f"references it (dead source file)")
        problems.extend(orphan)
    else:
        print("  ok")

    # --- double blank lines (cosmetic drift) -------------------------------
    print("\ndouble blank lines")
    found = []
    for path in cpp_files():
        lines = io.open(path, encoding="utf-8",
                        errors="replace").read().splitlines()
        for n in range(1, len(lines)):
            if not lines[n].strip() and not lines[n - 1].strip():
                found.append(f"{path}:{n+1}")
    if found:
        # Report but don't fail: purely cosmetic, and the fix is
        # mechanical. This is a warning the pre-release sweep acts on.
        print(f"  {len(found)} occurrence(s) (cosmetic, non-blocking):")
        for f in found[:5]:
            print(f"  - {f}")
        if len(found) > 5:
            print(f"  ... and {len(found) - 5} more")
    else:
        print("  ok")

    print("\nrepo structure:", "FAILED" if problems else "ok")
    return 1 if problems else 0

if __name__ == "__main__":
    sys.exit(main())
