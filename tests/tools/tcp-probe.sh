#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build and run tcp-probe.cpp against a live RFC 3430 agent.
#
# It links the snmp++ installed on the machine with the same
# SNMP_PP_NO_POLL_SYSCALL definition the application uses (ADR 0004), because
# the question is whether TCP works under *our* event loop, not under a
# reference client.
#
#     ./tcp-probe.sh 10.23.23.19 161 public
#     SNMPPP_PREFIX=$HOME/snmpb-deps-4 ./tcp-probe.sh 10.23.23.19 161 public
#
# The lab agent listens on udp:161 and tcp:161 (see
# ~/projects/homelab-ops/fleet-infra/ct161-snmp-test-01/README.md).
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HOST="${1:-127.0.0.1}"
PORT="${2:-161}"
COMMUNITY="${3:-public}"
REFUSED_PORT="${4:-16999}"
CXX="${CXX:-c++}"
BIN="${BIN:-${TMPDIR:-/tmp}/snmpb-tcp-probe}"

find_prefix() {
    if [ -n "${SNMPPP_PREFIX:-}" ]; then
        printf '%s\n' "$SNMPPP_PREFIX"
        return
    fi
    for p in /usr/local /usr /opt/homebrew /opt/local "$HOME/snmpb-deps-4"; do
        [ -f "$p/include/snmp_pp/snmp_pp.h" ] && { printf '%s\n' "$p"; return; }
    done
    return 1
}

PREFIX="$(find_prefix)" || {
    echo "snmp++ headers not found; set SNMPPP_PREFIX" >&2
    exit 2
}

LIB=""
for candidate in "$PREFIX/lib/libsnmp++_static.a" \
                 "$PREFIX/lib/libsnmp++.a"; do
    [ -f "$candidate" ] && { LIB="$candidate"; break; }
done
if [ -z "$LIB" ]; then
    echo "no static snmp++ library under $PREFIX/lib" >&2
    exit 2
fi

# SNMP_PP_NO_POLL_SYSCALL mirrors the application build (ADR 0004): the
# library and the application must agree on which event-loop interface exists.
OPENSSL_LIBS="-lssl -lcrypto"
if command -v pkg-config >/dev/null 2>&1 && pkg-config --exists openssl; then
    OPENSSL_LIBS="$(pkg-config --libs openssl)"
fi

"$CXX" -std=c++17 -O2 -Wall -Wextra \
    -DSNMP_PP_NO_POLL_SYSCALL \
    -I"$PREFIX/include" \
    "$HERE/tcp-probe.cpp" "$LIB" \
    $OPENSSL_LIBS -lpthread \
    -o "$BIN"

echo "built $BIN against $LIB"
exec "$BIN" "$HOST" "$PORT" "$COMMUNITY" "$REFUSED_PORT"
