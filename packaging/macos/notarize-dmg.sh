#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Sign, notarize, staple and verify the macOS release DMG.
#
#     MACOS_SIGN_IDENTITY="Developer ID Application: ..." \
#     NOTARY_KEYCHAIN_PROFILE=snmpb-notary \
#       packaging/macos/notarize-dmg.sh path/to/SnmpB-....dmg
#
# CI supplies an App Store Connect API key file instead of a stored Keychain
# profile:
#
#     APPSTORE_API_KEY_PATH=/path/AuthKey_*.p8
#     APPSTORE_API_KEY_ID=...
#     APPSTORE_API_ISSUER_ID=...
#     MACOS_SIGN_IDENTITY="Developer ID Application: ..."
#       packaging/macos/notarize-dmg.sh path/to/SnmpB-....dmg
#
# The staged app must already be Developer ID signed by sign-app.sh (the
# CPack staging install runs it when MACOS_SIGN_IDENTITY is set). The DMG is
# the outermost container: sign it, notarize it, staple the ticket to it,
# then check Gatekeeper accepts both the DMG and the app inside it.

set -euo pipefail

dmg=${1:?usage: notarize-dmg.sh <path/to/SnmpB-....dmg>}
identity=${MACOS_SIGN_IDENTITY:?MACOS_SIGN_IDENTITY must name the Developer ID Application identity}
keychain=${MACOS_SIGN_KEYCHAIN:-}

[ -f "$dmg" ] || { echo "notarize-dmg: file not found: $dmg" >&2; exit 1; }

if [ -n "${NOTARY_KEYCHAIN_PROFILE:-}" ]; then
    notary_auth=(--keychain-profile "$NOTARY_KEYCHAIN_PROFILE")
elif [ -n "${APPSTORE_API_KEY_PATH:-}" ] &&
     [ -n "${APPSTORE_API_KEY_ID:-}" ] &&
     [ -n "${APPSTORE_API_ISSUER_ID:-}" ]; then
    notary_auth=(
        --key "$APPSTORE_API_KEY_PATH"
        --key-id "$APPSTORE_API_KEY_ID"
        --issuer "$APPSTORE_API_ISSUER_ID"
    )
else
    echo "notarize-dmg: set NOTARY_KEYCHAIN_PROFILE or APPSTORE_API_KEY_PATH/APPSTORE_API_KEY_ID/APPSTORE_API_ISSUER_ID" >&2
    exit 1
fi

code_sign=(/usr/bin/codesign --force --timestamp --sign "$identity")
if [ -n "$keychain" ]; then
    code_sign+=(--keychain "$keychain")
fi

"${code_sign[@]}" "$dmg"
/usr/bin/codesign --verify --verbose=2 "$dmg"
info="$(/usr/bin/codesign -dvvv "$dmg" 2>&1)"
case "$info" in
    *"Authority=Developer ID Application:"*) ;;
    *) echo "notarize-dmg: DMG is not Developer ID signed: $dmg" >&2; exit 1 ;;
esac
case "$info" in
    *"Timestamp="*) ;;
    *) echo "notarize-dmg: DMG signature has no secure timestamp: $dmg" >&2; exit 1 ;;
esac

work="$(mktemp -d "${TMPDIR:-/tmp}/snmpb-notarize.XXXXXX")"
mnt="$work/mnt"
mounted=0
cleanup() {
    if [ "$mounted" -eq 1 ]; then
        /usr/bin/hdiutil detach "$mnt" >/dev/null 2>&1 || true
    fi
    rm -rf "$work"
}
trap cleanup EXIT

result="$work/notarytool.json"
set +e
xcrun notarytool submit "$dmg" "${notary_auth[@]}" --wait \
    --output-format json > "$result" 2> "$work/notarytool.err"
rc=$?
set -e
cat "$result"
if [ -s "$work/notarytool.err" ]; then
    cat "$work/notarytool.err" >&2
fi

read -r status submit_id < <(python3 - "$result" <<'PY'
import json
import sys

try:
    with open(sys.argv[1], encoding="utf-8") as stream:
        payload = json.load(stream)
except Exception:
    print("invalid -")
else:
    print(payload.get("status") or "unknown", payload.get("id") or "-")
PY
)

if [ "$rc" -ne 0 ] || [ "$status" != "Accepted" ]; then
    echo "notarize-dmg: notarization failed (rc=$rc status=$status id=$submit_id)" >&2
    if [ "$submit_id" != "-" ]; then
        xcrun notarytool log "$submit_id" "${notary_auth[@]}" >&2 || true
    fi
    exit 1
fi

/usr/bin/xcrun stapler staple "$dmg"
/usr/bin/xcrun stapler validate "$dmg"
/usr/sbin/spctl --assess --type open \
    --context context:primary-signature --verbose=4 "$dmg"

mkdir -p "$mnt"
/usr/bin/hdiutil attach -readonly -nobrowse -mountpoint "$mnt" "$dmg" >/dev/null
mounted=1
/usr/bin/codesign --verify --deep --strict=all "$mnt/snmpb.app"
/usr/sbin/spctl --assess --type execute --verbose=4 "$mnt/snmpb.app"
"$mnt/snmpb.app/Contents/MacOS/snmpb" --version

echo "notarize-dmg: submission $submit_id accepted; stapled and verified $dmg"
