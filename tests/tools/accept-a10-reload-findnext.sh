#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Audit row A10 -- scripted acceptance: reload-then-Find-Next.
#
# Defect (pre-fix): the MIB tree's Find-Next seed was a plain QModelIndex
# held across MIB reloads.  The reload clears the tree -- every
# QTreeWidgetItem is freed -- so the next F3 resumed from an index whose
# internal pointer dangles (an ASan use-after-free read in Qt's
# itemFromIndex, when the allocator honors ASan's quarantine) or from a
# valid-looking row of the NEW tree that is simply the wrong row.
# Post-fix the seed is a QPersistentModelIndex, invalidated by the model
# and re-seeded by Populate() after every rebuild, so F3 starts from the
# top deterministically.
#
# Drive (vision-free): search for a node that is visible in the default
# expanded-to-depth-2 tree ("dod" -- one built row among four: iso, org,
# dod, internet), then F5 (Reload MIBs) + F3 twice, cropping the tree dock
# after each cycle.  The Find dialog is opened through the tree's
# context menu (Find is item 12 on a non-column node; the dialog's
# appearance is the calibration oracle).
#
# Verdict for one binary:
#   DEFECT-FIRES  the app died under ASan on the reload-then-F3 path
#   CLEAN         three reload+F3 cycles produced identical tree crops
#                 (same first match re-selected from the top), clean exit,
#                 no ASan report
#   CLEAN-UNSTABLE the app survived but the crop moved between cycles --
#                 the pre-fix "valid-but-wrong row" signature when the
#                 allocator dodges ASan's quarantine
#   DRIVE-FAIL    the GUI drive lost its way
#
# Usage: accept-a10-reload-findnext.sh <binary> <workdir> <verdict-file>

set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/acceptance-lib.sh"

BIN="$1"; WORK="$2"; VFILE="$3"
TAG="$(basename "$BIN" .bin)-$$"
TERM="dod"

rm -rf "$WORK"
mkdir -p "$WORK/xdg-config/SnmpB" "$WORK/xdg-data/SnmpB"
cp -r /root/.config/SnmpB/. "$WORK/xdg-config/SnmpB/" 2>/dev/null
cp -r /root/.local/share/SnmpB/. "$WORK/xdg-data/SnmpB/" 2>/dev/null

launch_app "$BIN" "$WORK" "$TAG" || { verdict "$VFILE" "A10 $TAG DRIVE-FAIL app never appeared"; exit 1; }

read -r OX OY <<< "$(win_origin)"

# Open Find through the tree context menu.  The tree dock's viewport
# starts around window-relative (100,100); row 0 is iso (a non-column
# node, so the context menu has no per-column submenus).  Disabled
# entries are skipped by menu navigation, which puts Find ten Downs
# away; the dialog's appearance is the oracle that Find was hit.
FIND=""
for Y in $((OY + 115)) $((OY + 135)) $((OY + 155)); do
    xdotool key Escape 2>/dev/null; sleep 0.3
    xdotool mousemove $((OX + 100)) "$Y"; sleep 0.25
    xdotool click 3; sleep 0.5
    xdotool key --clearmodifiers Down Down Down Down Down Down \
        Down Down Down Down; sleep 0.5
    xdotool key Return; sleep 1
    FIND=$(wait_window "Find Text" 3) && break
    FIND=""
done
if [ -z "$FIND" ]; then
    xdotool key Escape 2>/dev/null
    quit_app
    verdict "$VFILE" "A10 $TAG DRIVE-FAIL Find dialog never opened (context menu calibration)"
    exit 1
fi

# comboFind is pre-focused by the dialog; type the term and accept -- the
# Find Next button is the dialog's default.
xdotool type --delay 40 "$TERM"
sleep 0.3
xdotool key Return
sleep 1.5
H0=$(tree_crop "$WORK" "$APP_WIN")
xdotool key Escape   # close the Find dialog so F5/F3 reach the main window
sleep 0.6

# Reload + Find-Next cycles: the tree must settle after each reload.
CYCLES=()
for c in 1 2 3; do
    xdotool key F5
    A=$(tree_crop "$WORK" "$APP_WIN")
    for i in $(seq 1 60); do
        sleep 3
        B=$(tree_crop "$WORK" "$APP_WIN")
        [ -n "$A" ] && [ "$A" = "$B" ] && break
        A="$B"
    done
    if ! app_alive; then
        REP=$(asan_reports "$WORK" "$TAG")
        verdict "$VFILE" "A10 $TAG DEFECT-FIRES app died in reload cycle $c, ASan report: ${REP:-none}"
        exit 0
    fi
    xdotool key F3
    sleep 1.5
    if ! app_alive; then
        REP=$(asan_reports "$WORK" "$TAG")
        verdict "$VFILE" "A10 $TAG DEFECT-FIRES app died on F3 in cycle $c, ASan report: ${REP:-none}"
        exit 0
    fi
    CYCLES[$c]=$(tree_crop "$WORK" "$APP_WIN")
done

quit_app || true
REP=$(asan_reports "$WORK" "$TAG")
[ -n "$REP" ] && { verdict "$VFILE" "A10 $TAG DEFECT-FIRES survived cycles but ASan reported: $REP"; exit 0; }

# The contract is cycle-to-cycle determinism: every reload+F3 must
# re-select the same first match.  H0 (the pre-reload reference) is
# informational -- the reload's expandToDepth(2) leaves a different
# base state than the tree the first Find ran on, so H0 is not expected
# to equal the cycles even with the fix in place.
if [ -n "${CYCLES[1]}" ] && [ "${CYCLES[1]}" = "${CYCLES[2]}" ] && [ "${CYCLES[2]}" = "${CYCLES[3]}" ]; then
    verdict "$VFILE" "A10 $TAG CLEAN three reload+F3 cycles re-selected the same first match (H0=${H0:0:8} cycles=${CYCLES[1]:0:8}), no ASan report"
else
    verdict "$VFILE" "A10 $TAG CLEAN-UNSTABLE selection moved between cycles (H0=${H0:0:8} c1=${CYCLES[1]:0:8} c2=${CYCLES[2]:0:8} c3=${CYCLES[3]:0:8})"
fi
