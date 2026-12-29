#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build OpenSSL 3.5 LTS for Linux and install it as a development tree.
#
#     tools/openssl-build.sh --prefix <prefix>
#
# The Ubuntu and Debian base images the CI and AppImage builders run on
# carry OpenSSL 3.0, which left security support in September 2026; the
# release artefacts must carry a supported OpenSSL.  This script builds
# the same OpenSSL 3.5 LTS the macOS Homebrew lane already uses, so
# every package ships the same crypto library.  net-snmp 5.9.5.2 cannot
# build against OpenSSL 4.x (ASN1_STRING became opaque), so the version
# is pinned in the 3.5 LTS line, not the latest.
#
# Output: <prefix> with lib/libssl.so, lib/libcrypto.so and
# include/openssl.  Point net-snmp at it with OPENSSL_PREFIX=<prefix>
# when calling tools/netsnmp-build.sh.

set -euo pipefail

usage() {
    sed -n '2,21p' "${BASH_SOURCE[0]}" >&2
    exit 2
}

prefix=${OPENSSL_BUILD_PREFIX:-${SNMPB_DEPS_PREFIX:-/opt/snmpb-deps}}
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

version=3.5.10
sha256=809c73022dfbda5dc7c6c6908cb838d59cbbace61c02f4e6b5cbf0b3c456ca03
url="https://github.com/openssl/openssl/releases/download/openssl-${version}/openssl-${version}.tar.gz"

work=$(mktemp -d "${TMPDIR:-/tmp}/openssl-build.XXXXXX")
trap 'rm -rf "$work"' EXIT

echo "downloading OpenSSL ${version}"
curl -fsSL --retry 3 -o "$work/openssl-${version}.tar.gz" "$url"
if command -v sha256sum >/dev/null 2>&1; then
    printf '%s  %s\n' "$sha256" "$work/openssl-${version}.tar.gz" | sha256sum -c -
else
    printf '%s  %s\n' "$sha256" "$work/openssl-${version}.tar.gz" | shasum -a 256 -c -
fi

tar xzf "$work/openssl-${version}.tar.gz" -C "$work"
cd "$work/openssl-${version}"

echo "building OpenSSL ${version} for $(uname -m)"
# install_sw installs the library, headers and pkg-config files without
# the certs and engines a full install_sw+install would add; the release
# AppImage and MSI carry their own TLS trust configuration.
./Configure --prefix="$prefix" --openssldir="$prefix/ssl" \
    --libdir=lib linux-x86_64 shared no-tests
make -j"$(nproc)"
make install_sw install_ssldirs

echo "installed OpenSSL ${version} to $prefix"
