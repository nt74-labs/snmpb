#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Entry point of the SnmpB development desktop container. Starts a
# TigerVNC X server, launches an XFCE session on it, and bridges the
# display to a noVNC web client.
#
# Environment:
#   VNC_GEOMETRY   display size, default 1600x900
#   VNC_DEPTH      display depth, default 24
#   VNC_PW         connection password, default "snmpb"
#
# The script expects the source tree at /src (mount it read-write).

set -euo pipefail

VNC_GEOMETRY=${VNC_GEOMETRY:-1600x900}
VNC_DEPTH=${VNC_DEPTH:-24}
VNC_PW=${VNC_PW:-snmpb}

mkdir -p "$HOME/.vnc"
# Ubuntu ships no vncpasswd binary (Debian puts it in tigervnc-common);
# x11vnc's -storepasswd writes the same rfbauth format, so the entry
# point works on either base.
if command -v vncpasswd >/dev/null 2>&1; then
    printf '%s\n%s\n' "$VNC_PW" "$VNC_PW" | vncpasswd -f > "$HOME/.vnc/passwd"
else
    x11vnc -storepasswd "$VNC_PW" "$HOME/.vnc/passwd" >/dev/null 2>&1
fi
chmod 0600 "$HOME/.vnc/passwd"

rm -f /tmp/.X1-lock /tmp/.X11-unix/X1 /tmp/snmpb-dev-xfce.log

Xvnc :1 \
    -geometry "$VNC_GEOMETRY" \
    -depth "$VNC_DEPTH" \
    -rfbauth "$HOME/.vnc/passwd" \
    -localhost yes \
    -nevershared \
    > /tmp/snmpb-dev-xvnc.log 2>&1 &

DISPLAY=:1
export DISPLAY
export XDG_RUNTIME_DIR="/tmp/xdg-runtime-$(id -u)"
mkdir -p "$XDG_RUNTIME_DIR"

(
    # XFCE needs a session bus; without one xfce4-session dies quietly.
    sleep 2
    dbus-run-session -- startxfce4 > /tmp/snmpb-dev-xfce.log 2>&1
) &

echo "SnmpB development desktop"
echo "  noVNC:      http://<host>:6080/vnc.html  (password: \$VNC_PW)"
echo "  VNC:        <host>:5901"
echo "  source at:  /src"

exec websockify --web=/usr/share/novnc 6080 localhost:5901
