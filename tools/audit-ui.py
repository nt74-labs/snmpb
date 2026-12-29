#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Audit the .ui files against the UI standards the project claims.

Checks, per file:
  * QLabel with text but no buddy        (ISO 9241-110 self-descriptiveness)
  * form without <tabstops>              (keyboard operation, ISO 9241-171)
  * button without default/autoDefault   (Enter must do the obvious thing)
  * icon-only button without accessibleName or toolTip (WCAG 4.1.2)
  * duplicate mnemonic in one file       (ISO 9241-110 consistency)
  * fixed square size that fights the metrics layer

Also, across files:
  * a dialog whose top-level widget has no topic in the manual map
    (app/manualhelp.cpp) — F1 must answer every dialog (ISO 26514)
"""
import glob
import os
import io
import re
import sys

# objectName -> topic lines from the focus map in app/manualhelp.cpp.
mapped = set()
try:
    helper = io.open("app/manualhelp.cpp", encoding="utf-8").read()
except OSError:
    helper = ""
for match in re.finditer(r'\{\s*"(\w+)",\s*"[\w-]+"\s*\}', helper):
    mapped.add(match.group(1))

failed = False
for path in sorted(glob.glob("app/*.ui")):
    src = io.open(path, encoding="utf-8").read()
    findings = []

    labels = re.findall(
        r'<widget class="QLabel" name="(\w+)">(.*?)</widget>', src, re.S)
    for name, body in labels:
        if "<property name=\"buddy\">" in body:
            continue
        # A word-wrapped label is prose — a hint that explains a page — not a
        # field label, so there is no control to buddy it with. Field labels
        # stay in scope: they are the ones a keyboard user has to reach.
        if re.search(r'<property name="wordWrap">\s*<bool>true</bool>', body):
            continue
        text = re.search(r'<property name="text">\s*<string>(.*?)</string>', body, re.S)
        if text and text.group(1).strip() and not text.group(1).startswith("&lt;"):
            findings.append(f"label without buddy: {name} ({text.group(1)[:24]})")

    if "<tabstops>" not in src and 'class="QDialog"' in src:
        findings.append("dialog has no <tabstops>")

    for name, body in re.findall(
            r'<widget class="QPushButton" name="(\w+)">(.*?)</widget>', src, re.S):
        if 'name="default"' not in body and 'name="autoDefault"' not in body:
            findings.append(f"button without default policy: {name}")

    for name, body in re.findall(
            r'<widget class="(?:QPushButton|QToolButton)" name="(\w+)">(.*?)</widget>',
            src, re.S):
        text = re.search(r'<property name="text">\s*<string>(.*?)</string>', body, re.S)
        has_text = bool(text and text.group(1).strip())
        if has_text:
            continue
        if "accessibleName" in body or "toolTip" in body:
            continue
        findings.append(f"icon-only control without name/tooltip: {name}")

    # Duplicate mnemonics, resolved the way Qt resolves them: the items
    # inside one open menu compete with each other, and a submenu's title
    # competes inside its parent menu (the menubar is just the parent of
    # the top-level menus). Item texts live in <action> elements; a menu
    # body only references them by <addaction name=...>, so the map has
    # to be resolved first. The old check scanned the menu body alone and
    # never saw an item's text at all -- it could not see a duplicate.
    actions = {}
    for name, body in re.findall(
            r'<action name="(\w+)">(.*?)</action>', src, re.S):
        m = re.search(r'<property name="text">\s*<string>(.*?)</string>',
                      body, re.S)
        if m:
            actions[name] = m.group(1)

    menus = {}
    for name, body in re.findall(
            r'<widget class="QMenu" name="(\w+)">(.*?)</widget>', src, re.S):
        m = re.search(r'<property name="title">\s*<string>(.*?)</string>',
                      body, re.S)
        menus[name] = (m.group(1) if m else "",
                       re.findall(r'<addaction name="(\w+)"/>', body))

    def menu_entry_text(entry):
        # A submenu contributes its title, an action its text.
        if entry in menus:
            return menus[entry][0]
        return actions.get(entry, "")

    def duplicate_letters(texts):
        letters = []
        for text in texts:
            m = re.search(r'&amp;([A-Za-z])', text or "")
            if m:
                letters.append(m.group(1).lower())
        return sorted({c for c in letters if letters.count(c) > 1})

    bar = re.search(
        r'<widget class="QMenuBar" name="(\w+)">(.*?)</widget>', src, re.S)
    if bar:
        entries = re.findall(r'<addaction name="(\w+)"/>', bar.group(2))
        dupes = duplicate_letters(menu_entry_text(e) for e in entries)
        if dupes:
            findings.append("duplicate mnemonic in the menubar: "
                            + ", ".join(dupes))

    for name, (_, entries) in menus.items():
        dupes = duplicate_letters(menu_entry_text(e) for e in entries)
        if dupes:
            findings.append(f"duplicate mnemonic in menu {name}: "
                            + ", ".join(dupes))
    for m in re.finditer(r'<property name="(minimumSize|maximumSize)">\s*<size>(.*?)</size>',
                         src, re.S):
        body = m.group(2)
        w = re.search(r"<width>(\d+)</width>", body)
        h = re.search(r"<height>(\d+)</height>", body)
        if w and h and w.group(1) == h.group(1) and w.group(1) not in ("0",):
            findings.append(f"fixed square size {w.group(1)}x{h.group(1)}")

    print(f"\n{path}")
    if not findings:
        print("  ok")
    for f in findings:
        print("  -", f)
    if findings:
        failed = True

# --- source gate -----------------------------------------------------------
# A literal with non-ASCII text wrapped in QLatin1String turns every UTF-8 byte
# into its own character: "—" (e2 80 94) becomes "â€”", which the Import dialog
# actually displayed. QStringLiteral/QString::fromUtf8 are the correct forms, so
# the pattern is a defect, not a style question.
for path in sorted(glob.glob("app/*.cpp")):
    bad = []
    for n, line in enumerate(io.open(path, encoding="utf-8",
                                     errors="replace").read().splitlines(), 1):
        stripped = line.strip()
        if stripped.startswith(("//", "*", "/*")):
            continue
        if "QLatin1String(" in line and any(ord(c) > 0x7F for c in line):
            bad.append(f"{path}:{n}: QLatin1String holding non-ASCII text "
                       f"— use QStringLiteral")
    if bad:
        print("\nsource")
        for b in bad:
            print("  -", b)
        failed = True
# --- manual coverage -------------------------------------------------------
# Every .ui dialog top-level must be in the F1 map, so pressing F1 on it
# opens its page (ISO/IEC/IEEE 26514: every dialog has a topic). The main
# window is covered by the tab pages of manualhelp.cpp.
print("\nmanual coverage")
unmapped = []
for path in sorted(glob.glob("app/*.ui")):
    src = io.open(path, encoding="utf-8").read()
    m = re.search(r'<widget class="QDialog" name="(\w+)"', src)
    if not m or m.group(1) in mapped:
        continue
    unmapped.append(f"{path}: dialog '{m.group(1)}' has no topic in "
                    f"app/manualhelp.cpp")
if unmapped:
    for u in unmapped:
        print("  -", u)
    failed = True
else:
    print("  ok")

# --- help map integrity ----------------------------------------------------
# The F1 chain must resolve end to end:
#   * every topic the registry claims has a manual page on disk;
#   * every focus-map entry points at a registered topic;
#   * every mapped name is a real surface (some .ui widget or a
#     setObjectName literal), so refactors cannot leave dead keys;
#   * every window-named object the code creates (the WindowPolicy tool
#     windows and the docks/tabs/panels) is mapped, so a new
#     programmatic window cannot ship with an F1 that opens nothing;
#   * dialogs are never constructed without a parent.
parentless = []
def source_block(text, marker):
    start = text.find(marker)
    if start < 0:
        return ""
    start = text.find("{", start)
    end = text.find("};", start)
    return text[start:end] if end > 0 else ""

registry_src = source_block(helper, "kRegistry")
map_src = source_block(helper, "kFocusMap")
registry = set(re.findall(r'\{\s*"([\w-]+)"', registry_src))
mapped_topics = set(re.findall(r'",\s*"([\w-]+)"\s*\}', map_src))

# Every widget name every .ui file declares, plus every setObjectName
# literal in the C++ sources: the universe of real surfaces. The call can
# span lines (a sender-only ternary picks between two names), so spans
# are taken from the call to its semicolon, not by line.
ui_names = set()
for path in sorted(glob.glob("app/*.ui")):
    ui_names.update(re.findall(r'name="(\w+)"',
                               io.open(path, encoding="utf-8").read()))
code_names = set()
window_like = []
for path in sorted(glob.glob("app/*.cpp")):
    src = io.open(path, encoding="utf-8", errors="replace").read()
    for span in re.finditer(r'setObjectName\(.*?;', src, re.S):
        for m in re.finditer(r'(?:QStringLiteral|QLatin1String)\("(\w+)"\)',
                             span.group(0)):
            code_names.add(m.group(1))
            if re.search(r'(Dialog|Dock|Tab|Panel|Browser|Window)$', m.group(1)):
                window_like.append((path, span.start(), m.group(1)))
    for n, line in enumerate(src.splitlines(), 1):
        stripped = line.strip()
        if stripped.startswith(("//", "*", "/*")):
            continue
        if re.search(r'new\s+\w*Dialog\(\s*\)', line):
            parentless.append(f"{path}:{n}: parentless dialog construction")
print("\nhelp map integrity")
problems = list(parentless)
for topic in sorted(registry):
    if not os.path.exists(f"app/manual/{topic}.html"):
        problems.append(f"registry topic '{topic}' has no app/manual page")
for topic in sorted(mapped_topics - registry):
    problems.append(f"focus map points at unregistered topic '{topic}'")
map_keys = set(re.findall(r'\{\s*"(\w+)",', map_src))
for key in sorted(map_keys - ui_names - code_names):
    problems.append(f"focus-map key '{key}' matches no .ui widget and "
                    f"no setObjectName call")
for path_comp, n, name in window_like:
    if name == "ManualBrowser":
        # The help window itself: F1 anywhere raises it (manualhelp.cpp),
        # and inside it the resolver falls back to the contents page,
        # which is the designed answer for the reader window.
        continue
    if name not in map_keys:
        problems.append(f"{path_comp}: window '{name}' has no topic in "
                        f"app/manualhelp.cpp")
if problems:
    for p in problems:
        print("  -", p)
    failed = True
else:
    print("  ok")

# The CI job runs this script bare; without a non-zero exit a finding would
# print and the step would still be green.
sys.exit(1 if failed else 0)

