#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Developer ID sign the macOS app bundle after macdeployqt and the OpenSSL
# provider modules have been staged.
#
#     MACOS_SIGN_IDENTITY="Developer ID Application: ..." \
#       packaging/macos/sign-app.sh path/to/snmpb.app
#
# Codesign signs code items from the inside out: standalone dylibs, framework
# bundles, loadable plug-ins and the OpenSSL provider module first, then the
# outer app bundle last (which also signs Contents/MacOS/snmpb). Every item
# gets a secure timestamp and the hardened runtime. Libraries get no
# entitlements. MACOS_SIGN_KEYCHAIN may name an explicit keychain when the
# identity is not in the default search list.
#
# Exits non-zero if any Mach-O in the bundle is not signed by the same
# Developer ID team with a timestamp and hardened runtime, or if the bundle
# fails strict verification.

set -euo pipefail

app=${1:?usage: sign-app.sh <path/to/snmpb.app>}
identity=${MACOS_SIGN_IDENTITY:?MACOS_SIGN_IDENTITY must name the Developer ID Application identity}
keychain=${MACOS_SIGN_KEYCHAIN:-}

[ -d "$app/Contents" ] || { echo "sign-app: not an app bundle: $app" >&2; exit 1; }

code_sign=(
    /usr/bin/codesign --force --options runtime --timestamp
    --sign "$identity"
)
if [ -n "$keychain" ]; then
    code_sign+=(--keychain "$keychain")
    security find-identity -v -p codesigning "$keychain" |
        grep -Fq "\"$identity\"" ||
        { echo "sign-app: identity not found in $keychain: $identity" >&2; exit 1; }
else
    security find-identity -v -p codesigning |
        grep -Fq "\"$identity\"" ||
        { echo "sign-app: identity not found in keychains: $identity" >&2; exit 1; }
fi

# 1. Standalone libraries (dependencies of frameworks, plug-ins and the app).
while IFS= read -r file; do
    "${code_sign[@]}" "$file"
done < <(find "$app/Contents/Frameworks" -maxdepth 1 -type f -name '*.dylib' | sort)

# 2. Framework bundles.
while IFS= read -r bundle; do
    "${code_sign[@]}" "$bundle"
done < <(find "$app/Contents/Frameworks" -maxdepth 1 -type d -name '*.framework' | sort)

# 3. Loadable plug-ins and OpenSSL provider modules.
for dir in "$app/Contents/PlugIns" "$app/Contents/Resources/ossl-modules"; do
    [ -d "$dir" ] || continue
    while IFS= read -r file; do
        "${code_sign[@]}" "$file"
    done < <(find "$dir" -type f \( -name '*.dylib' -o -name '*.so' \) | sort)
done

# 4. Outer app bundle last, including Contents/MacOS/snmpb.
"${code_sign[@]}" "$app"

# Verify every Mach-O, not just the outer CodeResources seal: a missed
# framework or plug-in would still carry macdeployqt's ad-hoc signature.
team=""
while IFS= read -r -d '' file; do
    if ! file -b "$file" | grep -q 'Mach-O'; then
        continue
    fi
    /usr/bin/codesign --verify --strict "$file"
    info="$(/usr/bin/codesign -dvvv "$file" 2>&1)"
    case "$info" in
        *"Authority=Developer ID Application:"*) ;;
        *) echo "sign-app: not Developer ID signed: $file" >&2; exit 1 ;;
    esac
    case "$info" in
        *"Timestamp="*) ;;
        *) echo "sign-app: no secure timestamp: $file" >&2; exit 1 ;;
    esac
    case "$info" in
        *"(runtime)"*) ;;
        *) echo "sign-app: hardened runtime not enabled: $file" >&2; exit 1 ;;
    esac
    this_team="$(printf '%s\n' "$info" | sed -n 's/^TeamIdentifier=//p' | head -1)"
    [ -n "$this_team" ] || { echo "sign-app: no team identifier: $file" >&2; exit 1; }
    if [ -z "$team" ]; then
        team=$this_team
    elif [ "$team" != "$this_team" ]; then
        echo "sign-app: mixed signing teams ($team vs $this_team): $file" >&2
        exit 1
    fi
done < <(find "$app" -type f -print0)

/usr/bin/codesign --verify --deep --strict=all "$app"
echo "sign-app: signed $app with $identity (team $team)"
