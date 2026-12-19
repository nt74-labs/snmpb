#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Post a SnmpB notification to a Slack incoming webhook.
# Secret: SLACK_WEBHOOK_URL or <config>/slack.url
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

payload=$(jq -nc --arg text "$text" '
    {text: (if ($text | length) > 3800 then $text[0:3800] + "..." else $text end)}
') || notify_fail "cannot build Slack payload"

url=$(notify_secret SLACK_WEBHOOK_URL slack.url) || exit 1
notify_http "$url" application/json "$payload"
