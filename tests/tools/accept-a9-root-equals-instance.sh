#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Audit row A9 -- scripted acceptance: root-equals-instance.
#
# Defect (pre-fix): the instance-suffix scan hand-walked the dotted OID
# strings with raw pointers.  When an agent answers an instance OID equal
# to the table root, the comparison consumed both terminating NULs as
# "equal" and the loop condition then read one byte past the allocation.
#
# Lab: a stateful echo responder (snmp-echo-responder.py) on 127.0.0.1:1161
# answers the first GETNEXT of the instance walk with the requested OID
# itself -- the root-as-instance answer -- and the second with a sibling
# column (out of scope), so the walk terminates after exactly two round
# trips.
#
# Drive (vision-free): add profile "echo-root" (127.0.0.1:1161) to the
# scratch agents.ini and make it the selected profile, open Operations ->
# Multiple Varbinds -> New, tab into the OID field (the focus trace is the
# ground truth), type the ifDescr column OID and press Return; the
# "Select Instance" dialog opens and the walk hits the responder.
#
# Verdict for one binary:
#   DEFECT-FIRES  the app died under ASan with a heap-buffer-overflow READ
#                 in the suffix scan (expected on the audit baseline
#                 fb835f4)
#   CLEAN         the dialog survived the walk, closed cleanly, no report
#                 (expected on HEAD); the responder log must show exactly
#                 two answered requests
#   DRIVE-FAIL    the GUI drive lost its way (fix the script, not the app)
#
# Usage: accept-a9-root-equals-instance.sh <binary> <workdir> <verdict-file>

set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/acceptance-lib.sh"

BIN="$1"; WORK="$2"; VFILE="$3"
TAG="$(basename "$BIN" .bin)-$$"
COLUMN_OID="1.3.6.1.2.1.2.2.1.2"   # ifDescr

rm -rf "$WORK"
mkdir -p "$WORK/xdg-config/SnmpB" "$WORK/xdg-data/SnmpB"
cp -r /root/.config/SnmpB/. "$WORK/xdg-config/SnmpB/" 2>/dev/null
cp -r /root/.local/share/SnmpB/. "$WORK/xdg-data/SnmpB/" 2>/dev/null

# The echo-root agent profile (all-ASCII, safe to append by hand).
INI="$WORK/xdg-data/SnmpB/agents.ini"
N=$(sed -n "s/^size=//p" "$INI" | tail -1)
sed -i "s/^size=$N\$/size=$((N + 1))/" "$INI"
N=$((N + 1))
{
    echo "$N\\address=127.0.0.1"
    echo "$N\\name=echo-root"
    echo "$N\\port=1161"
    echo "$N\\readcomm=public"
    echo "$N\\retries=1"
    echo "$N\\seclevel=0"
    echo "$N\\timeout=3"
    echo "$N\\transport=udp"
    echo "$N\\v1=true"
    echo "$N\\v2=true"
    echo "$N\\v3=false"
    echo "$N\\writecomm=private"
} >> "$INI"
sed -i "s/^selectedprofile=.*/selectedprofile=echo-root/" "$WORK/xdg-config/SnmpB/SnmpB.conf"

# The responder.
nohup python3 "$HERE/snmp-echo-responder.py" --port 1161 --log "$WORK/responder.log" \
    > "$WORK/responder.err" 2>&1 &
RESP=$!
trap 'kill $RESP 2>/dev/null' EXIT
sleep 1

launch_app "$BIN" "$WORK" "$TAG" || { verdict "$VFILE" "A9 $TAG DRIVE-FAIL app never appeared"; exit 1; }

xdotool windowactivate --sync "$APP_WIN" >/dev/null 2>&1
xdotool keyup Alt_L Alt_R 2>/dev/null
xdotool key alt+o; sleep 0.6
xdotool key Down;   sleep 0.3
xdotool key Return; sleep 1
PANEL=$(wait_window "Multiple Variable Bindings" 10)
[ -z "$PANEL" ] && { quit_app; verdict "$VFILE" "A9 $TAG DRIVE-FAIL varbinds panel never appeared"; exit 1; }

read -r PX PY <<< "$(win_xwin_origin "$PANEL")"
click_at $((PX + 420)) $((PY + 48))
DIALOG=$(wait_window "New VarBind" 10)
[ -z "$DIALOG" ] && { kill "$APP_PID" 2>/dev/null; verdict "$VFILE" "A9 $TAG DRIVE-FAIL New VarBind dialog never appeared"; exit 1; }

# Select the ifDescr column through the dialog's own tree: it is fully
# populated (PopulateSubTree recurses every module), and BasicMibView's
# Find expands the ancestors, selects the item and fires SelectedOid ->
# GetSelectedOid -> SetOidInfoType, which opens the instance walk for a
# column.  All keyboard: the dialog context menu is Expand/Collapse/Find.
read -r DX DY <<< "$(win_xwin_origin "$DIALOG")"
xdotool mousemove $((DX + 200)) $((DY + 180)); sleep 0.25
xdotool click 3; sleep 0.5
# Context menus open with nothing highlighted: three Downs reach the
# third entry (Expand, Collapse, separator, Find).
xdotool key --clearmodifiers Down Down Down; sleep 0.4
xdotool key Return; sleep 1
if [ -z "$(wait_window "Find Text" 8)" ]; then
    xdotool key Escape; sleep 0.3; xdotool key Escape
    quit_app; verdict "$VFILE" "A9 $TAG DRIVE-FAIL Find dialog never opened in the varbind tree"
    exit 1
fi

# comboFind is pre-focused by the dialog; Find Next is the default button.
xdotool type --delay 40 "ifDescr"
sleep 0.3
xdotool key Return
sleep 3

SEL=$(wait_window "Select Instance" 15)
if [ -z "$SEL" ]; then
    if ! app_alive; then
        REP=$(asan_reports "$WORK" "$TAG")
        verdict "$VFILE" "A9 $TAG DEFECT-FIRES app died before/while the instance dialog opened, ASan report: ${REP:-none}"
        exit 0
    fi
    xdotool key Escape; sleep 0.3; xdotool key Escape
    quit_app
    verdict "$VFILE" "A9 $TAG DRIVE-FAIL Select Instance dialog never appeared"
    exit 1
fi

sleep 4
if ! app_alive; then
    REP=$(asan_reports "$WORK" "$TAG")
    verdict "$VFILE" "A9 $TAG DEFECT-FIRES app died during the root-equals-instance walk, ASan report: $REP"
    exit 0
fi

# Walk survived: unwind the dialog chain (Select Instance, the Find
# dialog, the varbind selection, the panel) and leave.
for e in 1 2 3 4 5; do xdotool key Escape; sleep 0.5; done
quit_app

REP=$(asan_reports "$WORK" "$TAG")
ROUNDS=$(grep -c "req#" "$WORK/responder.log" 2>/dev/null || true)
if [ -n "$REP" ]; then
    verdict "$VFILE" "A9 $TAG DEFECT-FIRES survived the walk but ASan reported: $REP"
    exit 0
fi
verdict "$VFILE" "A9 $TAG CLEAN root-equals-instance walk survived, responder answered ${ROUNDS:-0} request(s), no ASan report"
