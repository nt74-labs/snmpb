#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build the Linux artefact: SnmpB-<version>-<arch>.AppImage.
#
# The AppImage is the only Linux package this project publishes.  There is no
# .deb/.rpm: the binary is deployed with everything it loads (Qt, OpenSSL,
# net-snmp, the Qt platform and SVG plugins) into an AppDir, and the result runs
# on any glibc distribution from the build host's generation onwards.
#
# Requirements (all on PATH, none of them vendored):
#
#   linuxdeploy            https://github.com/linuxdeploy/linuxdeploy
#   linuxdeploy-plugin-qt  ships with linuxdeploy's Qt plugin
#   appimagetool           https://github.com/AppImage/appimagetool
#
# Usage:
#
#   cmake --install build/linux-release --prefix dist/AppDir/usr
#   packaging/linux/make-appimage.sh dist/AppDir
#
# The argument is an AppDir: a directory that already contains usr/bin/snmpb,
# usr/share/applications/org.snmpb.SnmpB.desktop and the icons, which is exactly
# what `cmake --install --prefix <appdir>/usr` produces.
#
# Notes that cost time to discover:
#
#  * The install prefix must be <appdir>/usr.  An AppDir with bin/ at the top
#    level looks right on disk and produces an AppImage whose binary cannot find
#    its desktop file or icons.
#  * Qt's SVG image-format plugin has to be forced in.  SnmpB's MIB tree icons
#    are SVG resources; without the plugin every node icon silently disappears.
#  * FUSE is not available in most CI containers, hence
#    APPIMAGE_EXTRACT_AND_RUN=1 for appimagetool itself.
#  * QMAKE must match the Qt the binary was linked against, otherwise
#    linuxdeploy-plugin-qt copies a different Qt and the result fails at startup
#    with "could not find or load the Qt platform plugin".

set -euo pipefail

appdir=${1:-dist/AppDir}
outdir=${2:-dist}

die() { printf 'make-appimage: %s\n' "$*" >&2; exit 1; }

appdir=$(cd "$appdir" 2>/dev/null && pwd) || die "no such AppDir: ${1:-dist/AppDir}"
mkdir -p "$outdir"
outdir=$(cd "$outdir" && pwd)

for tool in linuxdeploy appimagetool; do
    command -v "$tool" >/dev/null 2>&1 ||
        die "$tool not found on PATH (see the header of this script)"
done

[ -x "$appdir/usr/bin/snmpb" ] ||
    die "$appdir/usr/bin/snmpb is missing: install with --prefix <appdir>/usr"

desktop="$appdir/usr/share/applications/org.snmpb.SnmpB.desktop"
icon="$appdir/usr/share/icons/hicolor/512x512/apps/org.snmpb.SnmpB.png"
[ -f "$desktop" ] || die "desktop file missing: $desktop"
[ -f "$icon" ]    || die "icon missing: $icon"

# --version may include a build identifier after the version
# ("SnmpB 2.0.2 (build 6e90b24a1b2c)"); take the first dotted number.
version=$("$appdir/usr/bin/snmpb" --version 2>/dev/null \
    | sed -n '1s/^[^0-9]*\([0-9][0-9.]*\).*/\1/p' || true)
version=${version:-${SNMPB_VERSION:-}}
[ -n "$version" ] || die "cannot determine the version; pass SNMPB_VERSION"

arch=$(uname -m)
case "$arch" in
    x86_64) ;;
    *) die "unsupported architecture: $arch" ;;
esac

if [ -z "${QMAKE:-}" ]; then
    QMAKE=$(command -v qmake6 || command -v qmake || true)
fi
[ -n "$QMAKE" ] || die "QMAKE is not set and no qmake was found"

# linuxdeploy-plugin-qt variables: the plugin only bundles what it can see the
# application use, and SVG is loaded through QIcon rather than a linked symbol.
export EXTRA_QT_MODULES="svg"
export EXTRA_QT_PLUGINS="svg;imageformats"
export QMAKE

# set -e would end the script with linuxdeploy's bare exit code and no
# context; run it through die so a failure says what failed.
linuxdeploy \
    --appdir "$appdir" \
    --plugin qt \
    --executable "$appdir/usr/bin/snmpb" \
    --desktop-file "$desktop" \
    --icon-file "$icon" || die "linuxdeploy failed; see its output above"

# linuxdeploy removes the AppRun it generated if the AppDir was pre-populated
# incorrectly; fail loudly instead of shipping a directory that is not runnable.
[ -x "$appdir/AppRun" ] || die "linuxdeploy produced no AppRun"

# The privileged trap-port helper is installed beside snmpb, but linuxdeploy
# is only given snmpb as --executable; strip the helper here so its debug
# info does not ship in the AppImage.
helper="$appdir/usr/bin/snmpb-porthelper"
if [ -f "$helper" ] && command -v strip >/dev/null 2>&1; then
    strip --strip-all "$helper" || die "could not strip snmpb-porthelper"
fi

# libnetsnmp is not installed by default on desktop distributions, so an
# AppImage that links it from the host works on the build machine and fails
# everywhere else.  linuxdeploy's exclusion list has changed over time; assert
# the result instead of trusting it.
if ! find "$appdir" -name 'libnetsnmp.so*' -print -quit | grep -q .; then
    die "libnetsnmp was not bundled into the AppDir; the AppImage would only
run where net-snmp is installed.  Add it with --library (linuxdeploy) or
install net-snmp into a non-system prefix for the release build."
fi

# OpenSSL 3 keeps DES and RC4 in the legacy provider, a module file libcrypto
# loads at run time.  The application redirects the provider search to
# usr/lib/ossl-modules (app/main.cpp), so the module has to travel with the
# AppImage on pain of SNMPv3 DES failing on every machine whose system
# OpenSSL is not this container's.  linuxdeploy knows nothing about it; the
# copy is ours.
modules_dir="$(openssl version -m 2>/dev/null | sed -n 's/^MODULESDIR: *"\(.*\)"/\1/p')"
if [ -z "$modules_dir" ] || [ ! -f "$modules_dir/legacy.so" ]; then
    die "cannot find the container's OpenSSL legacy provider (looked in
'${modules_dir:-<openssl did not report MODULESDIR>}'); libssl must ship
ossl-modules/legacy.so for the bundle."
fi
install -D -m 0755 "$modules_dir/legacy.so" \
    "$appdir/usr/lib/ossl-modules/legacy.so"

# The bundle must actually load it, not merely contain it: the container's
# libcrypto is the one linuxdeploy bundled, and a DES encrypt is the exact
# operation SNMPv3 DES privacy needs the provider for, run with the path
# the application sets (app/main.cpp).
if ! printf snmpb | OPENSSL_MODULES="$appdir/usr/lib/ossl-modules" \
        openssl enc -des-cbc -K 0123456789abcdef -iv 0102030405060708 \
        -nosalt -provider legacy -e >/dev/null 2>&1; then
    die "the bundled legacy provider does not load; SNMPv3 DES would fail."
fi

target="$outdir/SnmpB-${version}-${arch}.AppImage"

# Let the caller sign with an AppImage signing key (optional).
export APPIMAGE_EXTRACT_AND_RUN=${APPIMAGE_EXTRACT_AND_RUN:-1}

# Pin the AppImage runtime as well: appimagetool 1.9.1 otherwise fetches the
# moving `continuous` runtime over the network at build time, which is both
# unpinned code and fatal to reproducibility. Tag 20251108's runtime is an
# immutable release asset; verify it and pass it explicitly.
runtime_file="${APPIMAGE_RUNTIME_FILE:-}"
runtime_tmp=""
if [ -z "$runtime_file" ]; then
    runtime_file="$(mktemp)"
    runtime_tmp=$runtime_file
    trap 'rm -f "$runtime_tmp"' EXIT
    curl -fsSL --retry 3 --max-time 300 \
        "https://github.com/AppImage/type2-runtime/releases/download/20251108/runtime-x86_64" \
        -o "$runtime_file"
fi
printf '%s  %s\n' \
    2fca8b443c92510f1483a883f60061ad09b46b978b2631c807cd873a47ec260d \
    "$runtime_file" | sha256sum -c -

appimagetool --no-appstream --runtime-file "$runtime_file" "$appdir" "$target"

printf '\n%s\n' "built $target"
if command -v sha256sum >/dev/null 2>&1; then
    (cd "$outdir" && sha256sum "$(basename "$target")" > SHA256SUMS)
    printf '%s\n' "wrote $outdir/SHA256SUMS"
fi
