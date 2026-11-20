#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build and run tls-probe.cpp against a live RFC 6353 agent (TLSTM + TSM).
#
#     ./tls-probe.sh 10.23.23.19 1161 snmpb-client \
#         "$HOME/snmpb-tls/client.crt" "$HOME/snmpb-tls/client.key" \
#         "$HOME/snmpb-tls/ca.crt"
#
# The lab agent is a patched net-snmp 5.9.4 listening on tlstcp:1161 (the
# distribution build pins TLS to TLSv1_method, which OpenSSL 3 no longer
# provides; see ~/projects/homelab-ops/fleet-infra/ct161-snmp-test-01/README.md).
# The probe discovers the agent's engine ID the same way the application does
# (RFC 5343), then runs GET, GETNEXT, GETBULK, WALK, SET and a refused target.
#
# Pass "fail" as the last argument for the negative cases (wrong CA, wrong
# identity, wrong pin, missing client certificate): the probe then expects the
# request to fail and prints the transport's own reason.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HOST="${1:-10.23.23.19}"
PORT="${2:-1161}"
SECNAME="${3:-snmpb-client}"
CERT="${4:-$HOME/snmpb-tls/client.crt}"
KEY="${5:-$HOME/snmpb-tls/client.key}"
CA="${6:-$HOME/snmpb-tls/ca.crt}"
IDENTITY="${7:-}"
PIN="${8:-}"
EXPECT="${9:-ok}"
CXX="${CXX:-c++}"
BIN="${BIN:-${TMPDIR:-/tmp}/snmpb-tls-probe}"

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

# TLSTM lives in the OpenSSL-backed part of snmp++; the application and this
# probe must use the same headers and library.
OPENSSL_CFLAGS=""
OPENSSL_LIBS="-lssl -lcrypto"
if command -v pkg-config >/dev/null 2>&1 && pkg-config --exists openssl; then
    OPENSSL_CFLAGS="$(pkg-config --cflags openssl)"
    OPENSSL_LIBS="$(pkg-config --libs openssl)"
fi

"$CXX" -std=c++17 -O2 -Wall -Wextra \
    -DSNMP_PP_NO_POLL_SYSCALL \
    -I"$PREFIX/include" $OPENSSL_CFLAGS \
    "$HERE/tls-probe.cpp" "$LIB" \
    $OPENSSL_LIBS -lpthread \
    -o "$BIN"

echo "built $BIN against $LIB"
exec "$BIN" "$HOST" "$PORT" "$SECNAME" "$CERT" "$KEY" "$CA" \
    "$IDENTITY" "$PIN" "$EXPECT"
