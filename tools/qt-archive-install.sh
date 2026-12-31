#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Install a prebuilt Qt desktop release from Qt's online SDK repository.
#
#     tools/qt-archive-install.sh REPO_PATH COMPONENT... --prefix PREFIX
#
#     REPO_PATH   directory under https://download.qt.io/online/qtsdkrepository/
#                 linux_x64/desktop/qt6_6121/qt6_6121/qt.qt6.6121.linux_gcc_64
#                 windows_x86/desktop/qt6_6121/qt6_6121_msvc2022_64/qt.qt6.6121.win64_msvc2022_64
#     COMPONENT   archive stem to install: qtbase, qtsvg, qttools, icu ...
#     PREFIX      where to extract; the archives are self-contained and
#                 extract relative to it (bin/, lib/, include/, plugins/).
#
# Why this exists: the desktop archives moved to the per-arch repository
# layout that aqtinstall 3.3.0 cannot speak, so both the Windows and the CI
# Linux builds need the same two
# steps done for them: resolve the archive names and verify them. The
# archives' file names carry a build-timestamp prefix
# (6.12.1-0-202611180427qtbase-...) that changes with every rebuild, so they
# are resolved from Updates.xml, never spelled out here.
#
# The Linux desktop archives are built on RHEL 9: their glibc requirement is
# older than Debian 12's, which is what makes the CI AppImage job able to
# install Qt 6.12 into a Debian 12 container at all (Debian 12 itself ships
# Qt 6.4, older than the project's 6.12 floor).
#
# Every archive is verified against the SHA-256 manifest committed in
# tools/qt-archive-sha256.txt before extraction; a missing entry or a
# mismatch is a hard failure. bsdtar
# (libarchive-tools) is the extractor on POSIX because it restores the
# versioned-library symlink chain that 7-Zip's POSIX port refuses; Windows
# uses the runner image's 7-Zip.

set -euo pipefail

usage() {
    sed -n '2,22p' "${BASH_SOURCE[0]}" >&2
    exit 2
}

[ $# -ge 2 ] || usage

REPO=$1; shift
COMPONENTS=()
while [ $# -gt 0 ]; do
    case $1 in
    --prefix)
        [ $# -ge 2 ] || usage
        PREFIX=$2; shift 2 ;;
    --help|-h) usage ;;
    -*) usage ;;
    *)  COMPONENTS+=("$1"); shift ;;
    esac
done
: "${PREFIX:?no --prefix given}"
[ ${#COMPONENTS[@]} -gt 0 ] || usage

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

BASE="https://download.qt.io/online/qtsdkrepository"
PKG=$(basename "$REPO")
WORK=$(mktemp -d "${TMPDIR:-/tmp}/qt-archive-$PKG-XXXXXX")
trap 'rm -rf "$WORK"' EXIT

# Locate the extractor. The archives store the versioned-library chain as
# real links (libQt6X.so -> libQt6X.so.6 -> libQt6X.so.6.12.1), and a dev
# library can be a hardlink to a symlink. bsdtar (libarchive) restores that
# as-is; 7-Zip's POSIX port refuses a link that points at another link
# ("dangerous link", exit 2) and replaces it with an empty regular file on a
# second pass -- which would break the link at runtime. bsdtar is therefore
# the extractor on every POSIX host (macOS ships it as tar, Debian and the
# runners via libarchive-tools); 7-Zip only serves Windows, whose archive
# carries no such links.
find_extractor() {
    if command -v bsdtar >/dev/null 2>&1; then
        printf 'bsdtar\n'
        return 0
    fi
    if command -v tar >/dev/null 2>&1 && tar --version 2>/dev/null | grep -qi bsdtar; then
        command -v tar
        return 0
    fi
    return 1
}

case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*)
        EXTRACTOR_7Z=
        for candidate in 7z "/c/Program Files/7-Zip/7z.exe"; do
            if command -v "$candidate" >/dev/null 2>&1; then
                EXTRACTOR_7Z=$(command -v "$candidate")
                break
            fi
        done
        [ -n "$EXTRACTOR_7Z" ] || {
            echo "no 7-Zip found (the Windows runner image ships it on PATH)" >&2
            exit 1
        }
        ;;
    *)
        EXTRACTOR=$(find_extractor) || {
            echo "no bsdtar found; install libarchive-tools (Debian) — 7-Zip " \
                 "refuses this archive's link layout" >&2
            exit 1
        }
        ;;
esac

# Windows' 7z.exe wants a Windows path after -o; Git Bash gives us POSIX
# ones. Mixed mode (C:/...) is accepted by both the API and the shell.
case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*) PREFIX=$(cygpath -m "$PREFIX") ;;
esac
mkdir -p "$PREFIX"

cd "$WORK"

echo "resolving $PKG from Updates.xml"
# Updates.xml sits one level above the package directory: it covers all the
# sibling packages (the .linux_gcc_64 payload, its debug_info set, ...).
curl -fsSL --retry 3 --max-time 120 "$BASE/${REPO%/$(basename "$REPO")}/Updates.xml" -o Updates.xml

# One archive name per requested component. Kept off bash-4 features
# (mapfile, process substitution) so the macOS system bash 3.2 can run it.
# stdout is written as bytes so Windows' Python cannot turn the newlines
# into CRLF: a carriage return here rides into the download URL and curl
# rejects it (exit 3, URL rejected: Bad path).
python3 - "$PKG" "${COMPONENTS[@]}" > archives.txt <<'PYEOF'
import re, sys
pkg, wanted = sys.argv[1], sys.argv[2:]
xml = open("Updates.xml", encoding="utf-8").read()
version = archives = None
for block in re.findall(r"<PackageUpdate>.*?</PackageUpdate>", xml, re.S):
    name = re.search(r"<Name>(.*?)</Name>", block)
    if name and name.group(1) == pkg:
        version = re.search(r"<Version>(.*?)</Version>", block).group(1)
        archives = re.search(
            r"<DownloadableArchives>(.*?)</DownloadableArchives>", block).group(1)
        break
if version is None:
    sys.exit(f"package {pkg!r} not found in Updates.xml")
files = [a.strip() for a in archives.split(",") if a.strip()]
for component in wanted:
    matches = [f for f in files if f.startswith(component + "-")]
    if len(matches) != 1:
        sys.exit(f"component {component!r} matches {matches!r}, expected one "
                 f"archive (available: {files})")
    sys.stdout.buffer.write((version + matches[0] + "\n").encode())
PYEOF

# The names must be CR-free regardless of how they were written: even a
# byte-exact ${line%$'\r'} is unreliable in array-element assignments
# (Git-for-Windows bash parses the $'\r' pattern literally there), so the
# file is normalized with tr before it is read.
tr -d '\r' < archives.txt > archives.lf

ARCHIVES=()
while IFS= read -r line; do
    ARCHIVES+=("$line")
done < archives.lf

for archive in "${ARCHIVES[@]}"; do
    url="$BASE/$REPO/$archive"
    echo "downloading $archive"
    curl -fsSL --retry 3 --max-time 600 "$url" -o "$archive"

    manifest="$SCRIPT_DIR/qt-archive-sha256.txt"
    expected=$(awk -v k="$REPO/$archive" '$1 == k {print $2}' "$manifest")
    if [ -z "$expected" ]; then
        echo "no pinned sha256 for $REPO/$archive in $manifest" >&2
        exit 2
    fi
    if command -v sha256sum >/dev/null 2>&1; then
        actual=$(sha256sum "$archive" | awk '{print $1}')
    else
        actual=$(shasum -a 256 "$archive" | awk '{print $1}')
    fi
    if [ "$actual" != "$expected" ]; then
        echo "sha256 mismatch for $archive" >&2
        echo "  expected $expected" >&2
        echo "  actual   $actual" >&2
        exit 2
    fi

    if [ -n "${EXTRACTOR_7Z:-}" ]; then
        "$EXTRACTOR_7Z" x -y "-o$PREFIX" "$archive" >/dev/null
    else
        "$EXTRACTOR" -xf "$archive" -C "$PREFIX"
    fi
    # The icu archive extracts flat at the prefix root, but the Qt binaries
    # reach their bundled libraries through RUNPATH $ORIGIN/../lib (the
    # libexec tools) and $ORIGIN (the lib/ ones): the ICU .so files belong
    # in lib/ next to them, or the loader never sees them.
    if [ -d "$PREFIX/lib" ] && ls "$PREFIX"/libicu*.so* >/dev/null 2>&1; then
        mv "$PREFIX"/libicu*.so* "$PREFIX"/lib/
    fi
    rm -f "$archive"
done

echo "installed $(basename "$REPO") (${COMPONENTS[*]}) into $PREFIX"
# Cache key refresh 2026-12-31: clears the poisoned Qt cache that broke CMake configure.
