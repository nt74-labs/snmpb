#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Build the source archive that accompanies every public binary release.
#
#     tools/make-source-archive.sh [git-ref]
#
# Why this exists: the artifact's bundled notices promise the complete
# corresponding source -- this project's tree as built, including every
# patch under patches/ that the bundled third-party libraries (snmp++,
# net-snmp) are compiled with. git archive of the reference that was
# built is exactly that: every tracked file, nothing else, no build
# products, and a deterministic tree prefix so the archive builds the
# same from any machine.
#
# Run from a checkout of the same reference that was released, and give
# the tag (or commit) as the argument; it defaults to HEAD.

set -eu

ref="${1:-HEAD}"

version=$(sed -n 's/^[[:space:]]*VERSION[[:space:]]\([0-9][0-9.]*\)[[:space:]]*$/\1/p' \
    CMakeLists.txt | head -1)
if [ -z "$version" ]; then
    echo "tools/make-source-archive.sh: could not read the project" \
         "version from CMakeLists.txt" >&2
    exit 1
fi

out="snmpb-$version-source.tar.gz"
git archive --format=tar.gz --prefix="snmpb-$version/" --output="$out" "$ref"
sha256sum "$out" > "$out.sha256"
echo "wrote $out and $out.sha256"
