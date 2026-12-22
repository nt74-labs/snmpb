#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build net-snmp for Linux and macOS and install it as a development tree.
#
#     tools/netsnmp-build.sh --prefix <prefix>
#
# The release AppImage and DMG build net-snmp this way so every package
# carries the same 5.9.5.2 and the same protocol set, Blumenthal AES-192/256
# included; the version and the tarball hash are pinned together, as in
# tools/netsnmp-build.cmd.  A distribution's libsnmp-dev is fine for
# development builds (>= 5.9), but a release must not drift with whatever the
# build image ships.
#
# Output: <prefix> with lib/libnetsnmp.so* (libnetsnmp.dylib on macOS),
# include/net-snmp and the pkg-config file.  Point CMake at it with
# SNMPB_DEPS_PREFIX=<prefix> and PKG_CONFIG_PATH=<prefix>/lib/pkgconfig.
#

set -euo pipefail

usage() {
    sed -n '2,19p' "${BASH_SOURCE[0]}" >&2
    exit 2
}

prefix=${NETSNMP_PREFIX:-${SNMPB_DEPS_PREFIX:-/opt/snmpb-deps}}
while [ $# -gt 0 ]; do
    case "$1" in
    --prefix)
        [ $# -ge 2 ] || usage
        prefix=$2
        shift 2 ;;
    *)
        usage ;;
    esac
done

version=5.9.5.2
sha256=16707719f833184a4b72835dac359ae188123b06b5e42817c00790d7dc1384bf
url="https://downloads.sourceforge.net/project/net-snmp/net-snmp/${version}/net-snmp-${version}.tar.gz"

work=$(mktemp -d "${TMPDIR:-/tmp}/netsnmp-build.XXXXXX")
trap 'rm -rf "$work"' EXIT

echo "downloading net-snmp ${version}"
curl -fsSL --retry 3 -o "$work/net-snmp-${version}.tar.gz" "$url"
# sha256sum is GNU coreutils; macOS ships shasum instead.
if command -v sha256sum >/dev/null 2>&1; then
    printf '%s  %s\n' "$sha256" "$work/net-snmp-${version}.tar.gz" | sha256sum -c -
else
    printf '%s  %s\n' "$sha256" "$work/net-snmp-${version}.tar.gz" | shasum -a 256 -c -
fi

tar xzf "$work/net-snmp-${version}.tar.gz" -C "$work"
cd "$work/net-snmp-${version}"

# OpenSSL 3 lives at /usr on Linux (libssl-dev, the AppImage build) and in
# Homebrew's keg on macOS (the DMG build).
openssl_prefix=${OPENSSL_PREFIX:-}
if [ -z "$openssl_prefix" ]; then
    if [ "$(uname -s)" = "Darwin" ]; then
        # OpenSSL 3, not 4: OpenSSL 4.1 made ASN1_STRING opaque, and net-snmp
        # 5.9.5.2 still reads its fields directly (snmp_openssl.c), so it does
        # not compile against openssl@4.
        candidate="$(brew --prefix openssl@3 2>/dev/null)" || candidate=""
        if [ -d "$candidate/include/openssl" ]; then
            openssl_prefix="$candidate"
        fi
        if [ -z "$openssl_prefix" ]; then
            echo "no Homebrew openssl@3 found (brew install openssl@3; net-snmp" \
                 "5.9.5.2 does not build against OpenSSL 4)" >&2
            exit 1
        fi
    else
        openssl_prefix=/usr
    fi
fi

echo "configuring net-snmp ${version} for ${prefix}"
# --enable-blumenthal-aes: AES-192/256 are a draft extension, off in the
# upstream default build; the USM profile dialog offers them, so every
# release package must carry them.
# --with-security-modules="usm tsm": the default list is usm only; the
# TLSTCP transport alone still leaves a TLS profile without its TSM
# (RFC 5591) security model, so the session opens and the handshake works
# but every request fails before it is sent.
# --without-perl-modules: the Perl bindings are not used, and on macOS their
# install step writes into the system Perl tree (/Library/Perl), which fails.
./configure --prefix="$prefix" --with-defaults \
    --disable-manuals --disable-scripts --disable-embedded-perl \
    --without-perl-modules \
    --disable-agent --disable-applications --disable-static --enable-shared \
    --disable-mibs --enable-blumenthal-aes --with-openssl="$openssl_prefix" \
    --with-transports="TLSTCP DTLSUDP" \
    --with-security-modules="usm tsm"

echo "building net-snmp ${version}"
jobs=$(nproc 2>/dev/null || sysctl -n hw.ncpu)
make -j"$jobs"
make install

echo "OK: net-snmp ${version} installed under ${prefix}"
