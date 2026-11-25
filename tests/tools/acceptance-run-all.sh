#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# The audit acceptance A/B runner: drives every scripted row
# (A7, A9, A8, A10) against a pre-fix binary and the HEAD binary and
# asserts the expected verdict pair.  The binaries are exposed to the row
# scripts through the stable names bin-base / bin-head so the verdict
# tags carry the side they ran on.
#
#   baseline expectations (audit state fb835f4):
#     A7  DEFECT-FIRES   (use-after-free in the loader walk)
#     A9  DEFECT-FIRES   (heap-buffer-overflow read in the suffix scan)
#     A8  RENDER + a comparison that finds the mojibake band
#     A10 DEFECT-FIRES or CLEAN-UNSTABLE (dangling seed after reload)
#   HEAD expectations:
#     A7  CLEAN, A9 CLEAN, A8 RENDER, A10 CLEAN
#
# Prerequisites on the lab box:
#   - the Xfce/Xvfb session on :99, xdotool, ImageMagick, xclip
#   - $1 built with -fsanitize=address (the audit baseline fb835f4),
#     $2 built with SNMPB_SANITIZER=address (HEAD); a non-ASan binary
#     makes DEFECT-FIRES unreachable and the run meaningless
#
# Usage: acceptance-run-all.sh <baseline-bin> <head-bin> [rows...]
#   rows default to "a7 a9 a8 a10".

set -u
HERE="$(cd "$(dirname "$0")" && pwd)"

BASELINE="$1"; HEAD="$2"; shift 2
ROWS="${*:-a7 a9 a8 a10}"
ROOT=/root/acceptance
mkdir -p "$ROOT"
ln -sf "$(readlink -f "$BASELINE")" "$ROOT/bin-base"
ln -sf "$(readlink -f "$HEAD")" "$ROOT/bin-head"

echo "== fixtures =="
FIX_A8="$ROOT/agents.ini.a8fixture"
if [ ! -s "$FIX_A8" ]; then
    "$HERE/prepare-a8-fixture.sh" "$ROOT/bin-head" "$ROOT/prep" "$FIX_A8" || exit 1
fi

VF="$ROOT/verdicts.txt"
: > "$VF"

A8_COMPARE=""
for row in $ROWS; do
    echo "== row A$row =="
    case "$row" in
    a7)  SCR=accept-a7-dialog-reload.sh ;;
    a9)  SCR=accept-a9-root-equals-instance.sh ;;
    a8)  SCR=accept-a8-nonascii-roundtrip.sh ;;
    a10) SCR=accept-a10-reload-findnext.sh ;;
    *)   echo "unknown row $row" >&2; continue ;;
    esac

    if [ "$row" = a8 ]; then
        "$HERE/$SCR" "$ROOT/bin-base" "$ROOT/w-$row-base" "$VF" "$FIX_A8" || true
        "$HERE/$SCR" "$ROOT/bin-head" "$ROOT/w-$row-head" "$VF" "$FIX_A8" || true
        A8_COMPARE=yes
    else
        "$HERE/$SCR" "$ROOT/bin-base" "$ROOT/w-$row-base" "$VF" || true
        "$HERE/$SCR" "$ROOT/bin-head" "$ROOT/w-$row-head" "$VF" || true
    fi
done

# A8 render comparison: the two manager captures must differ (the
# fixture profile's row is the mojibake surface), while the ASCII rows
# above it must be pixel-identical -- the storage side is already
# proven by the fixture ini itself.
if [ -n "$A8_COMPARE" ]; then
    echo
    echo "== A8 render comparison =="
    B_PNG="$ROOT/w-a8-base/a8-render.png"
    H_PNG="$ROOT/w-a8-head/a8-render.png"
    if [ -s "$B_PNG" ] && [ -s "$H_PNG" ]; then
        B_H=$(grep -m1 "A8 bin-base" "$VF" | awk "{print \$4}")
        H_H=$(grep -m1 "A8 bin-head" "$VF" | awk "{print \$4}")
        if [ "$B_H" != "$H_H" ] && [ -n "$B_H" ] && [ -n "$H_H" ]; then
            echo "renders differ (base $B_H head $H_H) -- locating the difference:"
            convert "$B_PNG" "$H_PNG" -compose difference -composite "$ROOT/a8-diff.png" 2>/dev/null
            convert "$ROOT/a8-diff.png" -threshold 2% "$ROOT/a8-dt.png" 2>/dev/null
            WIDTH=$(convert "$B_PNG" -format "%w" info: 2>/dev/null)
            FOUND=""
            for b in $(seq 0 40 $(( $(convert "$B_PNG" -format "%h" info: 2>/dev/null) - 40 ))); do
                N=$(convert "$ROOT/a8-dt.png" -crop "${WIDTH}x40+0+$b" +repage -format "%[fx:mean*100]" info: 2>/dev/null)
                case "$N" in ""|0|0.0) ;; *) echo "  band y$b..$((b+40)): ${N}% changed"; FOUND="$b";; esac
            done
            [ -n "$FOUND" ] || echo "  no localized band found (whole-window difference?)"
            # OCR the changed band from both renders: the baseline's
            # non-ASCII name shows the mojibake glyphs, the head's the
            # true ones.  tesseract flattens accents at this size, but
            # U+FFFD and '?' are unmistakable.
            if command -v tesseract >/dev/null && [ -n "$FOUND" ]; then
                TOP=$(( FOUND > 40 ? FOUND - 40 : 0 ))
                convert "$B_PNG" -crop "${WIDTH}x120+0+$TOP" +repage -resize 400% /tmp/a8-ocr-b.png 2>/dev/null
                convert "$H_PNG" -crop "${WIDTH}x120+0+$TOP" +repage -resize 400% /tmp/a8-ocr-h.png 2>/dev/null
                echo "  OCR baseline band: $(tesseract /tmp/a8-ocr-b.png - 2>/dev/null | tr "\n" " " | head -c 120)"
                echo "  OCR head band:     $(tesseract /tmp/a8-ocr-h.png - 2>/dev/null | tr "\n" " " | head -c 120)"
            fi
            echo "A8 A/B: the non-ASCII row renders differently between the builds"
        else
            echo "UNEXPECTED: renders are identical -- the mojibake did not fire on the baseline"
            echo "A8_ABNORMAL_IDENTICAL=1" >> "$ROOT/a8-flags"
        fi
    else
        echo "UNEXPECTED: missing render captures"
        echo "A8_ABNORMAL_MISSING=1" >> "$ROOT/a8-flags"
    fi
fi

echo
echo "== verdicts =="
cat "$VF"

echo
echo "== assessment =="
ok=1
while IFS= read -r line; do
    case "$line" in
    "A7 bin-base"*"DEFECT-FIRES"*|"A9 bin-base"*"DEFECT-FIRES"*|\
    "A10 bin-base"*"DEFECT-FIRES"*|"A10 bin-base"*"CLEAN-UNSTABLE"*|\
    "A8 bin-base"*"RENDER"*) ;;
    "A7 bin-base"*|"A9 bin-base"*|"A8 bin-base"*|"A10 bin-base"*)
        echo "UNEXPECTED baseline: $line"; ok=0 ;;
    "A7 bin-head"*"CLEAN"*|"A9 bin-head"*"CLEAN"*|\
    "A10 bin-head"*"CLEAN"*|"A8 bin-head"*"RENDER"*) ;;
    "A7 bin-head"*|"A9 bin-head"*|"A8 bin-head"*|"A10 bin-head"*)
        echo "UNEXPECTED head: $line"; ok=0 ;;
    esac
done < "$VF"

[ -s "$ROOT/a8-flags" ] && ok=0

if [ "$ok" = 1 ]; then
    echo "A/B ACCEPTANCE: all rows behaved as expected"
    exit 0
fi
echo "A/B ACCEPTANCE: verdicts above need reading"
exit 2
