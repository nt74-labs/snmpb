#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Post a SnmpB notification to a Discord webhook.
# Secret: DISCORD_WEBHOOK_URL or <config>/discord.url
set -eu
. "$(dirname "$0")/lib.sh"
notify_require jq

input=$(cat)
text=$(printf '%s' "$input" | jq -r '
    "SNMP notification: \(.message_type // "notification")\n" +
    "Source: \(.agent_address // "unknown")\n" +
    "OID: \(.notification_oid // .notification // "unknown")\n" +
    "Version: \(.version // "unknown")  Sequence: \(.sequence // "?")" +
    (if (.error // "") != "" then "\nError: \(.error)" else "" end) +
    "\nBindings: \((.bindings // []) | length)"
') || notify_fail "invalid notification JSON"
text=$(printf '%s' "$text" | jq -Rr -s '.[0:1900]') || notify_fail "cannot truncate Discord message"
payload=$(jq -nc --arg content "$text" '{content: $content}') || notify_fail "cannot build Discord payload"

url=$(notify_secret DISCORD_WEBHOOK_URL discord.url) || exit 1
notify_http "$url" application/json "$payload"
