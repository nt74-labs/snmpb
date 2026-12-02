#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build the pinned snmp++ release with the patches in patches/snmp++/.
#
#     PREFIX=$HOME/snmpb-deps ./tools/snmppp-build.sh
#     sudo PREFIX=/usr/local ./tools/snmppp-build.sh
#
# The result is a static library with:
#
#   - the select() event loop (ADR 0004, SNMP_PP_NO_POLL_SYSCALL), because the
#     application owns the event loop and both sides must agree on it;
#   - no Snmp_pp namespace (the application's sources use the global names, and
#     a namespace mismatch links against symbols that do not exist);
#   - the stream-client and TSM fixes in patches/snmp++/ (TCP reconnect and
#     target follow in 0001; TLS target follow, bounded connect/handshake and
#     diagnostics in 0002; TSM response matching, zero msgID and engine-table
#     entries in 0003-0005).
#
# The tarball is pinned by SHA-256 so a changed download is a build failure,
# not a silent difference between one developer's machine and another's.
set -euo pipefail

VERSION="4.0.2"
URL="https://www.agentpp.com/download/snmp++-${VERSION}.tar.gz"
SHA256="7d6fd601d2f8858762d4d6100e94c89c7227ec88313c29afeb312dbec77d9779"

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PREFIX="${PREFIX:-$HOME/snmpb-deps}"
WORK="${WORK:-${TMPDIR:-/tmp}/snmpb-snmppp-$VERSION}"
JOBS="${JOBS:-4}"

if [ "$(uname -s)" = "Darwin" ] && command -v brew >/dev/null 2>&1; then
    for formula in openssl@4 openssl@3; do
        candidate="$(brew --prefix "$formula" 2>/dev/null || true)"
        if [ -n "$candidate" ] && [ -d "$candidate/lib" ]; then
            OPENSSL_ROOT_DIR="${OPENSSL_ROOT_DIR:-$candidate}"
            break
        fi
    done
fi

mkdir -p "$WORK"
cd "$WORK"

if [ ! -f "snmp++-$VERSION.tar.gz" ]; then
    echo "downloading $URL"
    curl -fsSL --retry 3 --max-time 120 "$URL" -o "snmp++-$VERSION.tar.gz"
fi

if command -v shasum >/dev/null 2>&1; then
    actual="$(shasum -a 256 "snmp++-$VERSION.tar.gz" | awk '{print $1}')"
else
    actual="$(sha256sum "snmp++-$VERSION.tar.gz" | awk '{print $1}')"
fi
if [ "$actual" != "$SHA256" ]; then
    echo "checksum mismatch for snmp++-$VERSION.tar.gz" >&2
    echo "  expected $SHA256" >&2
    echo "  actual   $actual" >&2
    exit 2
fi

rm -rf "snmp++-$VERSION"
tar xzf "snmp++-$VERSION.tar.gz"
cd "snmp++-$VERSION"

for patchfile in "$HERE"/../patches/snmp++/[0-9]*.patch; do
    [ -e "$patchfile" ] || continue
    echo "applying $(basename "$patchfile")"
    # git apply, like the Windows twin: strict, no fuzz, all-or-nothing
    # per patch. It works outside a git repository.
    git apply "$patchfile"
done

CMAKE_ARGS=(
    -DCMAKE_BUILD_TYPE=Release
    -DBUILD_SHARED_LIBS=OFF
    -DOPTION_NAMESPACE=OFF
    -DOPTION_OPENSSL=ON
    -DCMAKE_INSTALL_PREFIX="$PREFIX"
    -DCMAKE_CXX_FLAGS="-DSNMP_PP_NO_POLL_SYSCALL"
)
if [ -n "${OPENSSL_ROOT_DIR:-}" ]; then
    CMAKE_ARGS+=("-DOPENSSL_ROOT_DIR=$OPENSSL_ROOT_DIR")
fi

cmake -S . -B build "${CMAKE_ARGS[@]}"
cmake --build build --parallel "$JOBS"
cmake --install build

echo
echo "installed snmp++ $VERSION into $PREFIX"
echo "point the application at it with:"
echo "  -Dsnmp++_DIR=$PREFIX/lib/cmake/snmp++"
