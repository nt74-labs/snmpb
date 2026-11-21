#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Drive every dialog keyboard-only and prove no control is unreachable.

Why: three real defects in this project only appeared when a dialog was used
the way a keyboard user uses it (Tab, mnemonics, Enter, Escape) rather than
clicked. A click test cannot see a skipped Tab stop, a mnemonic that points at
nothing, or a default button that is not the obvious one.

How: the application prints one line per focus change when SNMPB_FOCUS_TRACE=1
(`focus: <class> <top-level>/<objectName>`), so the audit is a list, not a
screenshot. This script starts the app, opens each dialog with a mnemonic or a
shortcut, walks it with Tab, closes it with Escape, and then checks:

  * the dialog opened from the keyboard at all;
  * every focusable widget of its .ui that is not on a hidden stacked page
    received focus;
  * at least one button (the default/OK path) received focus;
  * Escape closed it -- judged by the window title afterwards, because the
    editor's own dialogs (Find, Replace, Go to Line) hand focus back to the
    editor, not to the main window;
  * at least one focus stop could be identified by name, so "operable" is
    proven rather than counted.

Usage (needs a display and the app's port free):

    systemctl --user stop snmpb 2>/dev/null; sudo systemctl stop snmpb
    DISPLAY=:99 SNMPB_BIN=/opt/snmpb-test/bin/snmpb tools/keyboard-audit.py

Exit status is non-zero when any dialog fails a check.
"""
import os
import re
import subprocess
import sys
import tempfile
import time
import xml.etree.ElementTree as ET

APP = os.environ.get("SNMPB_BIN", "snmpb")
HERE = os.path.dirname(os.path.abspath(__file__))
UI_DIR = os.path.join(os.path.dirname(HERE), "app")

FOCUSABLE = {
    "QLineEdit", "QComboBox", "QSpinBox", "QDoubleSpinBox", "QCheckBox",
    "QRadioButton", "QPushButton", "QToolButton", "QTreeWidget",
    "QListWidget", "QTableWidget", "QTextEdit", "QPlainTextEdit",
    "QTabWidget", "QKeySequenceEdit", "QSlider",
}

# name, .ui file or None, keys that open it, how many Tab presses, the
# objectName the dialog carries in the focus trace.
#
# The object name matters because not every dialog belongs to the main window:
# Find/Replace/Goto Line are children of the MIB Editor, and closing one puts
# the focus back into `MibEditorWindow`, not `MainW`. An audit that only
# accepts MainW reports "Escape did not close it" for a dialog that closed,
# and then keeps typing into a window it thinks is still modal.
CASES = [
    ("AgentProfile", "agentprofile.ui", ["alt+t", "a"], 60, "AgentProfile"),
    ("Preferences", "preferences.ui", ["alt+t", "p"], 45, "Preferences"),
    ("USMProfile", "usmprofile.ui", ["alt+t", "u"], 30, "USMProfile"),
    ("FindDialog", "find.ui", ["ctrl+f"], 20, "FindDialog"),
    ("ReplaceDialog", "replace.ui", ["ctrl+r"], 25, "ReplaceDialog"),
    ("GotoLineDialog", "gotoline.ui", ["ctrl+g"], 15, "GotoLineDialog"),
    ("Varbinds", "varbinds.ui", ["ctrl+m"], 25, "Varbinds"),
    ("MibImportDialog", None, ["ctrl+i"], 20, "MibImportDialog"),
]


def xdo(*args):
    subprocess.run(["xdotool", *args], check=False,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait_for_main_window(timeout=25):
    end = time.time() + timeout
    while time.time() < end:
        out = subprocess.run(["xdotool", "search", "--name", "^SnmpB$"],
                             capture_output=True, text=True).stdout.split()
        if out:
            return out[-1]
        time.sleep(0.5)
    return None


def focusable_widgets(ui_path):
    """Named, enabled, focusable widgets that are not on a stacked page."""
    if not ui_path or not os.path.exists(ui_path):
        return set()
    root = ET.parse(ui_path).getroot()
    found = set()

    def walk(node, in_stack):
        for child in node:
            if child.tag != "widget":
                continue
            cls = child.get("class", "")
            name = child.get("name", "")
            enabled = not re.search(
                r'<property name="enabled">\s*<bool>false</bool>', ET.tostring(child, encoding="unicode"))
            if (cls in FOCUSABLE and name and enabled and not in_stack):
                found.add(name)
            walk(child, in_stack or (cls == "QStackedWidget"))

    walk(root, False)
    return found


def main():
    trace = tempfile.NamedTemporaryFile(
        prefix="snmpb-focus-", suffix=".log", delete=False)
    env = dict(os.environ, SNMPB_FOCUS_TRACE="1")
    app = subprocess.Popen([APP], stderr=trace, env=env)
    failures = []

    try:
        if not wait_for_main_window():
            print("FAIL: the application window never appeared")
            return 2

        main_ids = subprocess.run(["xdotool", "search", "--name", "^SnmpB$"],
                                  capture_output=True, text=True).stdout.split()
        if not main_ids:
            print("FAIL: the application window disappeared")
            return 2
        main_id = main_ids[-1]
        xdo("windowactivate", "--sync", main_id)
        time.sleep(1)

        for dialog, ui_name, keys, tabs, dlg_name in CASES:
            # Every case starts from the main window. Without this, a case that
            # leaves focus in the editor (Find and friends live there) sends the
            # next shortcut to the editor, which has no such action, and the
            # audit reports a missing dialog that was never asked for.
            xdo("windowactivate", "--sync", main_id)
            time.sleep(0.4)
            with open(trace.name, encoding="utf-8", errors="replace") as f:
                offset = len(f.readlines())
            for key in keys:
                xdo("key", "--clearmodifiers", key)
                time.sleep(0.6)
            for _ in range(tabs):
                xdo("key", "--clearmodifiers", "Tab")
                time.sleep(0.08)
            title = subprocess.run(
                ["xdotool", "getactivewindow", "getwindowname"],
                capture_output=True, text=True).stdout.strip()
            with open(trace.name, encoding="utf-8", errors="replace") as f:
                before_escape = len(f.readlines())
            xdo("key", "--clearmodifiers", "Escape")
            time.sleep(1.0)
            after_title = subprocess.run(
                ["xdotool", "getactivewindow", "getwindowname"],
                capture_output=True, text=True).stdout.strip()
            # One Tab after Escape proves focus landed somewhere again; "focus
            # is nothing" is also legitimate on a bare X server.
            xdo("key", "--clearmodifiers", "Tab")
            time.sleep(0.4)

            with open(trace.name, encoding="utf-8", errors="replace") as f:
                lines = f.readlines()
            stops = []
            for line in lines[offset:]:
                m = re.match(r"focus: (\w+) ([^/]*)/(\w*)$", line.strip())
                if m:
                    stops.append((m.group(2), m.group(3), m.group(1)))
            dlg_stops = [s for s in stops if s[0] == dlg_name]
            names = [s[1] for s in dlg_stops if s[1]]
            # Tab wraps, so the meaningful figure is the cycle: stops up to the
            # first repeat. Everything after that is the same ring again.
            cycle, seen = [], set()
            for n in names:
                if n in seen:
                    break
                seen.add(n)
                cycle.append(n)
            # Closed is decided by two independent signals: the window title
            # after Escape, and the focus trace showing a stop in some *other*
            # top-level window. The latter may be the editor rather than the
            # main window, which is correct for the editor's own dialogs.
            after = []
            for line in lines[before_escape:]:
                m = re.match(r"focus: (\w+) ([^/]*)/(\w*)$", line.strip())
                if m:
                    after.append((m.group(2), m.group(3), m.group(1)))
            left = any(s[0] != dlg_name for s in after)

            problems = []
            if not dlg_stops:
                problems.append("did not open from the keyboard")
            elif not names:
                # The dialog opened but every focus stop is anonymous: the
                # trace cannot say what was reached, so "operable" is unproven.
                # Name the widgets instead of trusting a stop count.
                problems.append("opened, but no focus stop could be identified")
            if dlg_stops and (after_title == title or not left):
                problems.append(f"Escape did not close it (still active: {title!r})")
            if dlg_stops and not any(s[2] == "QPushButton" for s in dlg_stops):
                problems.append("no button reachable (default/OK path)")
            ui = os.path.join(UI_DIR, ui_name) if ui_name else None
            missing = sorted(focusable_widgets(ui) - set(names)) if ui else []
            if missing:
                problems.append("never focused: " + ", ".join(missing))

            status = "ok" if not problems else "FAIL"
            print(f"{status:4} {dialog:16} {len(dlg_stops):3} stops, "
                  f"cycle {len(cycle)}, {len(set(names))} named widgets")
            for p in problems:
                print(f"       - {p}")
                failures.append(f"{dialog}: {p}")
            if cycle:
                print("       " + " -> ".join(cycle[:14]) +
                      (" ..." if len(cycle) > 14 else ""))
    finally:
        app.terminate()
        try:
            app.wait(timeout=10)
        except subprocess.TimeoutExpired:
            app.kill()
        trace.close()
        if failures:
            print("\n" + str(len(failures)) + " problem(s):")
            for f in failures:
                print("  " + f)
        else:
            print("\nall dialogs are operable with the keyboard alone")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
