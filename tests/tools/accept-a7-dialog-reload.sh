#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Audit row A7 -- scripted acceptance: dialog-close-then-reload.
#
# Defect (pre-fix): every MibSelection dialog registers its BasicMibView
# with the MIB loader and nothing deregisters it; closing the dialog
# deletes the view while the registry keeps the raw pointer.  The next
# MIB reload (MIB menu -> Reload MIBs, bound to F5) walks the registry and
# calls SetDirty()/clear() on freed memory -- a use-after-free that ASan
# reports (and, being fatal, kills the process).
#
# Drive (vision-free): open Operations -> Multiple Varbinds, click New
# (a MibSelection dialog appears), close it, close the panel, press F5.
#
# Verdict for one binary:
#   DEFECT-FIRES  the app died under ASan with a use-after-free report
#                 pointing at the loader walk (expected on the audit
#                 baseline fb835f4)
#   CLEAN         the app survived the reload, exited cleanly and wrote
#                 no ASan report (expected on HEAD)
#   DRIVE-FAIL    the GUI drive lost its way (fix the script, not the app)
#
# Usage: accept-a7-dialog-reload.sh <binary> <workdir> <verdict-file>

set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/acceptance-lib.sh"

BIN="$1"; WORK="$2"; VFILE="$3"
TAG="$(basename "$BIN" .bin)-$$"

rm -rf "$WORK"
mkdir -p "$WORK/xdg-config/SnmpB" "$WORK/xdg-data/SnmpB"
cp -r /root/.config/SnmpB/. "$WORK/xdg-config/SnmpB/" 2>/dev/null
cp -r /root/.local/share/SnmpB/. "$WORK/xdg-data/SnmpB/" 2>/dev/null

launch_app "$BIN" "$WORK" "$TAG" || { verdict "$VFILE" "A7 $TAG DRIVE-FAIL app never appeared"; exit 1; }

# Operations menu -> Multiple Varbinds (first entry in the Operations menu)
xdotool windowactivate --sync "$APP_WIN" >/dev/null 2>&1
xdotool keyup Alt_L Alt_R 2>/dev/null
xdotool key alt+o; sleep 0.6
xdotool key Down;   sleep 0.3
xdotool key Return; sleep 1
PANEL=$(wait_window "Multiple Variable Bindings" 10)
if [ -z "$PANEL" ]; then
    quit_app
    verdict "$VFILE" "A7 $TAG DRIVE-FAIL varbinds panel never appeared"
    exit 1
fi

# New varbind -> the MibSelection dialog ("New VarBind")
read -r PX PY <<< "$(win_xwin_origin "$PANEL")"
click_at $((PX + 420)) $((PY + 48))
DIALOG=$(wait_window "New VarBind" 10)
if [ -z "$DIALOG" ]; then
    kill "$APP_PID" 2>/dev/null
    verdict "$VFILE" "A7 $TAG DRIVE-FAIL New VarBind dialog never appeared"
    exit 1
fi

# Close dialog, close panel, reload the MIB tree
xdotool key Escape; sleep 0.5
xdotool key Escape; sleep 0.5
gone_window "New VarBind" 5 || true
gone_window "Multiple Variable Bindings" 5 || true

xdotool key F5
sleep 8

if ! app_alive; then
    REP=$(asan_reports "$WORK" "$TAG")
    wait_exit 10
    if [ -n "$REP" ]; then
        verdict "$VFILE" "A7 $TAG DEFECT-FIRES app died during reload, ASan report: $REP"
        exit 0
    fi
    verdict "$VFILE" "A7 $TAG DEFECT-FIRES app died during reload WITHOUT an ASan report (inspect $WORK)"
    exit 0
fi

# Survived: wait for the rebuilt tree to settle, then leave cleanly.
H_A=$(tree_crop "$WORK" "$APP_WIN")
for i in $(seq 1 40); do
    sleep 3
    H_B=$(tree_crop "$WORK" "$APP_WIN")
    [ -n "$H_A" ] && [ "$H_A" = "$H_B" ] && break
    H_A="$H_B"
done

quit_app || true
REP=$(asan_reports "$WORK" "$TAG")
if [ -n "$REP" ]; then
    verdict "$VFILE" "A7 $TAG DEFECT-FIRES app survived reload but ASan reported: $REP"
    exit 0
fi
verdict "$VFILE" "A7 $TAG CLEAN survived dialog-close-then-reload, no ASan report"
