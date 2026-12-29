#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Drive every dialog keyboard-only and prove no control is unreachable.

Why: a click test cannot see a skipped Tab stop, a mnemonic that points at
nothing, or a default button that is not the obvious one. Walking a dialog
the way a keyboard user uses it (Tab, mnemonics, Enter, Escape) can.

How: the application prints one line per focus change when SNMPB_FOCUS_TRACE=1
(`focus: <class> <top-level>/<objectName>`), so the audit is a list, not a
screenshot. This script starts the app, opens each dialog with a mnemonic or a
shortcut, walks it with Tab, closes it with Escape, and then checks:

  * the dialog opened from the keyboard at all;
  * every focusable widget of its .ui that is not on a hidden stacked page
    received focus;
  * at least one button (the default/OK path) received focus;
  * Escape closed it -- judged by the dialog window disappearing (visible
    window count), which works with and without a window manager;
  * at least one focus stop could be identified by name, so "operable" is
    proven rather than counted.

Usage (needs a display and the app's port free):

    DISPLAY=:99 SNMPB_BIN=build/linux-release/app/snmpb tools/keyboard-audit.py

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
    ("Preferences", "preferences.ui", ["alt+s", "p"], 45, "Preferences"),
    ("USMProfile", "usmprofile.ui", ["alt+t", "u"], 30, "USMProfile"),
    ("FindDialog", "find.ui", ["ctrl+f"], 20, "FindDialog"),
    ("ReplaceDialog", "replace.ui", ["ctrl+r"], 25, "ReplaceDialog"),
    ("GotoLineDialog", "gotoline.ui", ["ctrl+g"], 15, "GotoLineDialog"),
    ("Varbinds", "varbinds.ui", ["alt+o", "m"], 25, "Varbinds"),
    ("MibImportDialog", None, ["ctrl+i"], 21, "MibImportDialog"),
    # The M1 top-layer tool windows: no .ui file, opened from the Tools
    # menu, Escape must hand them back. The Take-snapshot path ends in a
    # native file dialog, so the compare dialog carries the family.
    # QueryDetail has no case by design: it opens from a result row of a
    # live query, and the empty-application audit cannot reach one; its
    # keyboard stepping was part of the M2 slice that added it.
    ("AgentSimulator", None, ["alt+t", "s"], 40, "AgentSimulatorDialog", None),
    ("TrapSender", None, ["alt+t", "r"], 40, "TrapSenderDialog", None),
    ("SnapshotCompare", None, ["alt+t", "c"], 30, "SnapshotCompareDialog", None),
    # The contextual manual browser: F1 from the main window. A reader
    # window: the content views are the keyboard path, because the
    # back/forward buttons sit in a NoFocus toolbar and the pages take
    # Alt+Arrow themselves.
    ("ManualBrowser", None, ["F1"], 20, "ManualBrowser",
     {"QTextBrowser", "QTreeWidget"}),
    # A representative message box: programmatic, nameless in the focus
    # trace (its top-level objectName is empty), Escape is its default.
    ("AboutMessageBox", None, ["alt+h", "a"], 6, ""),
]


def xdo(*args):
    subprocess.run(["xdotool", *args], check=False,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait_for_main_window(timeout=25):
    end = time.time() + timeout
    while time.time() < end:
        out = subprocess.run(["xdotool", "search", "--onlyvisible", "--class", "SnmpB"],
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
    window_shown = False

    try:
        if not wait_for_main_window():
            print("FAIL: the application window never appeared")
            # stderr is the only record of what the application did: the
            # platform-plugin load error, the focus trace, a crash. Dump it,
            # because this failure is undiagnosable from a CI log without it.
            with open(trace.name, encoding="utf-8", errors="replace") as f:
                output = [line.rstrip("\n") for line in f.readlines()]
            tail = output[-40:]
            if tail:
                print(f"application stderr (last {len(tail)} lines):")
                for line in tail:
                    print("    " + line)
            else:
                print("the application produced no output")
            failures.append("the application window never appeared")
            return 2
        window_shown = True

        main_ids = subprocess.run(["xdotool", "search", "--onlyvisible", "--class", "SnmpB"],
                                  capture_output=True, text=True).stdout.split()
        if not main_ids:
            print("FAIL: the application window disappeared")
            return 2
        main_id = main_ids[-1]
        # XSetInputFocus, not _NET_ACTIVE_WINDOW: the audit must work on a
        # bare X server (a CI Xvfb has no window manager). Only visible
        # windows are addressed: Qt keeps an unmapped 1x1 helper that
        # carries the app name and BadMatches on SetInputFocus.
        xdo("windowfocus", "--sync", main_id)
        time.sleep(1)

        # Reader windows pass a sixth field: content-view classes that
        # carry the keyboard path in place of the OK button.
        for *case, reader in (c + (None,) * (6 - len(c)) for c in CASES):
            dialog, ui_name, keys, tabs, dlg_name = case[:5]
            # Every case starts from the main window. Without this, a case that
            # leaves focus in the editor (Find and friends live there) sends the
            # next shortcut to the editor, which has no such action, and the
            # audit reports a missing dialog that was never asked for.
            xdo("windowfocus", "--sync", main_id)
            time.sleep(0.4)
            with open(trace.name, encoding="utf-8", errors="replace") as f:
                offset = len(f.readlines())
            for key in keys:
                xdo("key", "--clearmodifiers", key)
                time.sleep(0.6)
            for _ in range(tabs):
                xdo("key", "--clearmodifiers", "Tab")
                time.sleep(0.08)
            before_windows = subprocess.run(
                ["xdotool", "search", "--onlyvisible", "--class", "SnmpB"],
                capture_output=True, text=True).stdout.split()
            with open(trace.name, encoding="utf-8", errors="replace") as f:
                before_escape = len(f.readlines())
            xdo("key", "--clearmodifiers", "Escape")
            time.sleep(1.0)
            after_windows = subprocess.run(
                ["xdotool", "search", "--onlyvisible", "--class", "SnmpB"],
                capture_output=True, text=True).stdout.split()
            # Closed is judged by the dialog window disappearing. This
            # works with and without a window manager: on a bare X server
            # Escape hands focus to nothing, so there is no active window
            # to ask and the focus trace stays silent (the previous
            # title-based signal could only prove a close under a WM).
            closed = len(after_windows) < len(before_windows)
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
            problems = []
            if not dlg_stops:
                problems.append("did not open from the keyboard")
            elif not names and len({s[2] for s in dlg_stops}) < 2 \
                    and not any(s[2] == "QPushButton" for s in dlg_stops):
                # The dialog opened but every focus stop is anonymous AND
                # the walk covered a single kind of control that was not a
                # pushbutton: the trace cannot say what was reached, so
                # "operable" is unproven. Programmatic dialogs have no .ui
                # to name their children with -- for those, a walk that
                # covers several widget classes (or lands on the button
                # every dialog's OK path goes through) is the proof.
                problems.append("opened, but no focus stop could be identified")
            if dlg_stops and not closed:
                problems.append("Escape did not close it")
            if dlg_stops and not any(
                    s[2] == "QPushButton" or (reader and s[2] in reader)
                    for s in dlg_stops):
                # Reader windows (the manual browser) keep their content
                # views as the keyboard path: back/forward live in a
                # NoFocus toolbar and the pages answer Alt+Arrow.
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
        elif window_shown:
            print("\nall dialogs are operable with the keyboard alone")
        else:
            print("\nno dialog was audited")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
