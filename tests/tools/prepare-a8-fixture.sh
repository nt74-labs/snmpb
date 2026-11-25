#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# One-time fixture preparation for accept-a8-nonascii-roundtrip.sh.
#
# Creates the agent profile "Agént-Ω" through the GUI (Tools -> Manage
# Agent Profiles -> tree context menu -> Add, name field, OK) with the
# HEAD binary, then snapshots the resulting agents.ini as the A8 fixture.
# Creating it through the app (not by hand) means the fixture file's
# encoding is exactly what QSettings::IniFormat writes -- whatever Qt's
# escaping choice is, both sides of the later A/B read the same bytes.
#
# Usage: prepare-a8-fixture.sh <binary> <workdir> <out-agents-ini>

set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/acceptance-lib.sh"

BIN="$1"; WORK="$2"; OUT="$3"
TAG="a8prep-$$"
NAME_FIXTURE="Agént-Ω"

rm -rf "$WORK"
mkdir -p "$WORK/xdg-config/SnmpB" "$WORK/xdg-data/SnmpB"
cp -r /root/.config/SnmpB/. "$WORK/xdg-config/SnmpB/" 2>/dev/null
cp -r /root/.local/share/SnmpB/. "$WORK/xdg-data/SnmpB/" 2>/dev/null

launch_app "$BIN" "$WORK" "$TAG" || { echo "PREP-FAIL: app never appeared" >&2; exit 1; }

# Tools menu -> Manage Agent Profiles.  The menu pre-highlights its first
# entry when opened by keyboard, so a bare Return activates it (measured:
# adding a Down opens the USM manager instead).
xdotool windowactivate --sync "$APP_WIN" >/dev/null 2>&1
xdotool keyup Alt_L Alt_R 2>/dev/null
xdotool key alt+t; sleep 0.6
xdotool key Return; sleep 1
MGR=$(wait_window "SNMP Agent Profiles" 10)
[ -z "$MGR" ] && { quit_app; echo "PREP-FAIL: manager never appeared" >&2; exit 1; }
read -r MX MY <<< "$(win_xwin_origin "$MGR")"

# Tree context menu -> Add: the new profile row appears with the name
# field focused and selected (the focus trace confirms the QLineEdit).
xdotool mousemove $((MX + 120)) $((MY + 200)); sleep 0.25
xdotool click 3; sleep 0.5
BASE=$(focus_count)
xdotool key Down; sleep 0.3
xdotool key Return; sleep 1
wait_new_focus "QLineEdit" "$BASE" 6 || { quit_app; echo "PREP-FAIL: Add never focused the name field" >&2; exit 1; }

xdotool type --delay 60 "$NAME_FIXTURE"
sleep 0.4
xdotool key Return      # editingFinished -> SetProfileName
sleep 0.6

# OK (bottom-right of the OKCancelBox) -> accept validates, writes
# agents.ini and closes the manager.
click_at $((MX + 640)) $((MY + 580))
sleep 2
gone_window "SNMP Agent Profiles" 10 || { quit_app; echo "PREP-FAIL: manager never closed" >&2; exit 1; }

quit_app || true
sleep 1

cp "$WORK/xdg-data/SnmpB/agents.ini" "$OUT"
if grep -q "name=Ag" "$OUT" && [ "$(wc -l < "$OUT")" -gt 20 ]; then
    echo "PREP-OK: fixture written to $OUT ($(grep -c 'name=' "$OUT") profiles)"
    grep -a "Ag" "$OUT" | head -2 >&2
    exit 0
fi
echo "PREP-FAIL: fixture does not look right" >&2
exit 1
