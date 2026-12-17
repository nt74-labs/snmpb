#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build net-snmp for Linux and install it as a development tree.
#
#     tools/netsnmp-build.sh --prefix <prefix>
#
# The release AppImage builds net-snmp this way so the Linux package carries
# the same 5.9.5.2 the Windows MSI and the macOS DMG do; the version and the
# tarball hash are pinned together, as in tools/netsnmp-build.cmd.  A
# distribution's libsnmp-dev is fine for development builds (>= 5.9), but a
# release must not drift with whatever the build image ships.
#
# Output: <prefix> with lib/libnetsnmp.so*, include/net-snmp and the
# pkg-config file.  Point CMake at it with SNMPB_DEPS_PREFIX=<prefix> and
# PKG_CONFIG_PATH=<prefix>/lib/pkgconfig.

set -euo pipefail

usage() {
    sed -n '2,15p' "${BASH_SOURCE[0]}" >&2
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
printf '%s  %s\n' "$sha256" "$work/net-snmp-${version}.tar.gz" | sha256sum -c -

tar xzf "$work/net-snmp-${version}.tar.gz" -C "$work"
cd "$work/net-snmp-${version}"

echo "configuring net-snmp ${version} for ${prefix}"
./configure --prefix="$prefix" --with-defaults \
    --disable-manuals --disable-scripts --disable-embedded-perl \
    --disable-agent --disable-applications --disable-static --enable-shared \
    --disable-mibs --with-openssl=/usr \
    --with-transports="TLSTCP DTLSUDP"

echo "building net-snmp ${version}"
make -j"$(nproc)"
make install

echo "OK: net-snmp ${version} installed under ${prefix}"
