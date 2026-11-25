#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Shared helpers for the audit acceptance drivers (tests/tools/accept-*.sh).
# Environment expectations (all present on the lab box test-host):
#   - a running Xfce/Xvfb session on :99 (xfwm4 manages the window; the
#     frame origin comes from xwininfo because xdotool's Position lies
#     under a WM -- measured 15,65 against the claimed 20,94)
#   - xdotool, ImageMagick import/convert, xclip
#   - the app binary built with SNMPB_SANITIZER=address (or the plain
#     debug build -- ASan detection is simply skipped then)
#
# Every driver runs the app against a SCRATCH XDG_CONFIG_HOME/XDG_DATA_HOME
# pair so the live settings are never touched, kills the app through the
# window manager (clean teardown, no SIGKILL) and writes a one-line VERDICT
# plus its evidence to a verdict file.  The A/B runner
# (acceptance-run-all.sh) compares the two verdicts.
#
# Usage (sourced): see the accept-*.sh scripts.

export DISPLAY=:99
export XAUTHORITY=/root/.Xauthority
export LC_ALL=C.UTF-8

# ---------------------------------------------------------------------------
# launch_app <binary> <workdir> <tag>
#   Starts the app detached with the scratch XDG dirs, ASan logging to
#   <workdir>/asan-<tag>.* and the focus trace to <workdir>/app-<tag>.log.
#   Sets APP_PID, APP_WIN and APP_LOG.  Returns 1 if the window never
#   appears or the MIB tree never settles.
# ---------------------------------------------------------------------------
launch_app()
{
    local bin="$1" work="$2" tag="$3"

    # Exclusive use of the display: another SnmpB instance (a viewer
    # session) would fight for focus while the drive types.
    pkill -x snmpb 2>/dev/null && sleep 1

    export XDG_CONFIG_HOME="$work/xdg-config"
    export XDG_DATA_HOME="$work/xdg-data"
    APP_LOG="$work/app-$tag.log"

    ASAN_OPTIONS="detect_leaks=0:log_path=$work/asan-$tag" \
    SNMPB_FOCUS_TRACE=1 \
    nohup "$bin" > "$APP_LOG" 2>&1 &
    APP_PID=$!

    # The window: bound by pid, skipping the 1x1/3x3 WM strays.
    APP_WIN=""
    local w g p
    for i in $(seq 1 90); do
        for w in $(xdotool search --name "^SnmpB$" 2>/dev/null); do
            g=$(xdotool getwindowgeometry "$w" 2>/dev/null | grep -o "[0-9]*x[0-9]*" | head -1)
            [ -z "$g" ] && continue
            case "$g" in 1x1|3x3) continue;; esac
            p=$(xdotool getwindowpid "$w" 2>/dev/null)
            [ "$p" = "$APP_PID" ] && { APP_WIN=$w; break; }
        done
        [ -n "$APP_WIN" ] && break
        sleep 1
    done
    [ -z "$APP_WIN" ] && { echo "FATAL: window for pid $APP_PID never appeared" >&2; return 1; }

    # MIB tree load: wait until the tree crop stops changing.
    local a b
    a=$(tree_crop "$work" "$APP_WIN")
    for i in $(seq 1 40); do
        sleep 3
        b=$(tree_crop "$work" "$APP_WIN")
        [ -n "$a" ] && [ "$a" = "$b" ] && break
        a="$b"
    done
    return 0
}

# win_origin -> "X Y" of the client (frame-correct) origin
win_origin()
{
    echo "$(xwininfo -id "$APP_WIN" | grep "Absolute upper-left X" | grep -o "[0-9]*$") $(xwininfo -id "$APP_WIN" | grep "Absolute upper-left Y" | grep -o "[0-9]*$")"
}

# win_xwin_origin <id> -> "X Y" of that window's client origin.  xdotool's
# geometry reports the WM frame position (measured ~5 px right and ~29 px
# below the client under xfwm4); widget-relative coordinates match the
# client origin, so every dialog click must go through here.
win_xwin_origin()
{
    echo "$(xwininfo -id "$1" | grep "Absolute upper-left X" | grep -o "[0-9]*$") $(xwininfo -id "$1" | grep "Absolute upper-left Y" | grep -o "[0-9]*$")"
}

# tree_crop <work> <win> -> md5 of the MIB tree dock's raw pixels.
# The left dock ends around window-relative x 250; beyond that lies the
# central widget, whose line edits blink their cursors and would keep
# the hash permanently unstable.  The crop is hashed as a RAW RGB
# stream: ImageMagick embeds a creation timestamp in PNG metadata, so
# file-level hashes differ even for identical pixels.
tree_crop()
{
    local work="$1" win="$2"
    local png="$work/crop-$$.png"
    import -window "$win" "$png" 2>/dev/null || { rm -f "$png"; echo ""; return; }
    convert "$png" -crop 240x675+0+55 +repage RGB:- 2>/dev/null | md5sum | cut -d" " -f1
    rm -f "$png"
}

# wait_window <name-regex> <seconds> -> prints the window id or fails
wait_window()
{
    local name="$1" secs="${2:-10}" w
    for i in $(seq 1 "$secs"); do
        w=$(xdotool search --name "$name" 2>/dev/null | head -1)
        [ -n "$w" ] && { echo "$w"; return 0; }
        sleep 1
    done
    return 1
}

# gone_window <name-regex> <seconds>
gone_window()
{
    local name="$1" secs="${2:-10}"
    for i in $(seq 1 "$secs"); do
        [ -z "$(xdotool search --name "$name" 2>/dev/null | head -1)" ] && return 0
        sleep 1
    done
    return 1
}

# focus_count -> number of "focus:" lines in the app log so far
focus_count()
{
    grep -c "^focus: " "$APP_LOG" 2>/dev/null || true
}

# wait_new_focus <class> <baseline-count> <seconds>
#   Succeeds when a "focus: <class>" line appears beyond the baseline
#   count (the drive's ground truth for "the widget I wanted has focus").
wait_new_focus()
{
    local class="$1" base="$2" secs="${3:-6}" i n
    for i in $(seq 1 "$secs"); do
        n=$(awk 'NR>'"$base"' && /^focus: /{c++} END{print c+0}' "$APP_LOG" 2>/dev/null)
        awk 'NR>'"$base"' && $0 ~ /^focus: '"$class"'/{found=1} END{exit !found}' "$APP_LOG" 2>/dev/null && return 0
        sleep 1
    done
    return 1
}

# app_alive / wait_exit
app_alive() { kill -0 "$APP_PID" 2>/dev/null; }
wait_exit()
{
    local secs="${1:-30}" i
    for i in $(seq 1 "$secs"); do
        app_alive || return 0
        sleep 1
    done
    return 1
}

# quit_app: clean teardown through the window manager, escalating to
# SIGTERM if a nested modal chain swallowed the close request.  ASan
# writes its reports on detection, so a late kill cannot hide evidence.
quit_app()
{
    xdotool windowactivate --sync "$APP_WIN" >/dev/null 2>&1
    xdotool keyup Alt_L Alt_R 2>/dev/null
    xdotool key --clearmodifiers alt+F4
    wait_exit 20 || { kill "$APP_PID" 2>/dev/null; wait_exit 10; }
    return 0
}

# asan_reports <workdir> <tag> -> nonempty ASan report file (path or empty)
asan_reports()
{
    local f
    for f in "$1"/asan-"$2".*; do
        [ -s "$f" ] && echo "$f"
    done
    return 0
}

# click_at <x> <y> -- absolute screen coordinates
click_at()
{
    xdotool mousemove "$1" "$2"; sleep 0.25; xdotool click 1; sleep 0.3
}

# verdict <file> <line> -- append and echo to stderr
verdict()
{
    echo "$2" | tee -a "$1" >&2
}
