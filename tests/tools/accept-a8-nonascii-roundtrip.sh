#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Audit row A8 -- scripted acceptance: non-ASCII profile round-trip.
#
# Defect (pre-fix): loading a saved profile routed its name through
# toLatin1().data() and back into a QString constructor, which decodes
# UTF-8 -- a name with any non-ASCII character (an accent, an omega)
# became replacement characters in the profile tree.  The stored
# settings always held the clean name (the fixture ini proves the
# storage side); the DISPLAY corrupted it on load.
#
# Oracle (vision-free): open the profile manager, capture its raw
# pixels.  The A/B runner compares the two renders: the ASCII profile
# rows must be pixel-identical between the pre-fix and post-fix
# binaries, and the fixture row's band must differ -- that difference
# IS the mojibake.  (A tree-item text editor does not exist: renames
# go through the name field, so there is no clipboard route to the
# rendered text.)
#
# Verdict per binary: RENDER <hash> plus the saved PNG; the A/B
# comparison itself lives in the runner.
#
# Usage: accept-a8-nonascii-roundtrip.sh <binary> <workdir> <verdict-file> <fixture-agents-ini>

set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/acceptance-lib.sh"

BIN="$1"; WORK="$2"; VFILE="$3"; FIXTURE="$4"
TAG="$(basename "$BIN" .bin)-$$"

# The storage side of the round-trip: the fixture must carry the name.
NAME_FIXTURE="Agént-Ω"
if ! grep -q "name=$NAME_FIXTURE" "$FIXTURE"; then
    verdict "$VFILE" "A8 $TAG DRIVE-FAIL fixture does not carry the name"
    exit 1
fi

rm -rf "$WORK"
mkdir -p "$WORK/xdg-config/SnmpB" "$WORK/xdg-data/SnmpB"
cp -r /root/.config/SnmpB/. "$WORK/xdg-config/SnmpB/" 2>/dev/null
cp "$FIXTURE" "$WORK/xdg-data/SnmpB/agents.ini"

launch_app "$BIN" "$WORK" "$TAG" || { verdict "$VFILE" "A8 $TAG DRIVE-FAIL app never appeared"; exit 1; }

# Tools menu -> Manage Agent Profiles.  The menu pre-highlights its
# first entry when opened by keyboard, so a bare Return activates it.
xdotool windowactivate --sync "$APP_WIN" >/dev/null 2>&1
xdotool keyup Alt_L Alt_R 2>/dev/null
xdotool key alt+t; sleep 0.6
xdotool key Return; sleep 1
MGR=$(wait_window "SNMP Agent Profiles" 10)
if [ -z "$MGR" ]; then
    quit_app
    verdict "$VFILE" "A8 $TAG DRIVE-FAIL profile manager never appeared"
    exit 1
fi
sleep 2

# Raw pixels of the manager: strips ImageMagick's timestamped metadata.
import -window "$MGR" "$WORK/a8-render.png" 2>/dev/null
H=$(convert "$WORK/a8-render.png" RGB:- 2>/dev/null | md5sum | cut -d" " -f1)
SIZE=$(convert "$WORK/a8-render.png" -format "%wx%h" info: 2>/dev/null)

xdotool key Escape; sleep 0.6
quit_app

if [ -z "$H" ]; then
    verdict "$VFILE" "A8 $TAG DRIVE-FAIL manager capture failed"
    exit 1
fi
verdict "$VFILE" "A8 $TAG RENDER $H (${SIZE}, png: $WORK/a8-render.png)"
