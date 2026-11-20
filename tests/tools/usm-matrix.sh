#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build and run usm-matrix.cpp against a live agent.
#
# It links the snmp++ that is installed on the machine, because the question it
# answers is "does the library the application ships with interoperate", not
# "does a reference client". Pass SNMPPP_PREFIX when snmp++ is somewhere other
# than the usual prefixes:
#
#     ./usm-matrix.sh 10.23.23.19 161
#     SNMPPP_PREFIX=$HOME/snmp++ ./usm-matrix.sh 10.23.23.19 161
#
# The lab accounts and passphrases are documented in
# ~/projects/homelab-ops/fleet-infra/ct161-snmp-test-01/README.md.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HOST="${1:-127.0.0.1}"
PORT="${2:-161}"
AUTH_KEY="${3:-authpass123}"
PRIV_KEY="${4:-privpass123}"
CXX="${CXX:-c++}"
BIN="${BIN:-${TMPDIR:-/tmp}/snmpb-usm-matrix}"

find_prefix() {
    if [ -n "${SNMPPP_PREFIX:-}" ]; then
        printf '%s\n' "$SNMPPP_PREFIX"
        return
    fi
    for p in /usr/local /usr /opt/homebrew /opt/local; do
        [ -f "$p/include/snmp_pp/snmp_pp.h" ] && { printf '%s\n' "$p"; return; }
    done
    return 1
}

PREFIX="$(find_prefix)" || {
    echo "snmp++ headers not found; set SNMPPP_PREFIX" >&2
    exit 2
}

# Prefer the static library: it avoids LD_LIBRARY_PATH juggling on a host that
# may also carry an older libsnmp++.so, which is exactly the confusion this
# tool must not add to.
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
"$CXX" -std=c++17 -O2 -Wall -Wextra \
    -DSNMP_PP_NO_POLL_SYSCALL \
    -I"$PREFIX/include" \
    "$HERE/usm-matrix.cpp" "$LIB" \
    -lssl -lcrypto -lpthread \
    -o "$BIN"

echo "built $BIN against $LIB"
exec "$BIN" "$HOST" "$PORT" "$AUTH_KEY" "$PRIV_KEY"
