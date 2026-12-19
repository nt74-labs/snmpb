#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Publish a SnmpB notification to an ntfy topic.
# Secret: NTFY_URL or <config>/ntfy.url (the full topic URL); optional
# NTFY_TOKEN or <config>/ntfy.token for protected topics.
set -eu
. "$(dirname "$0")/lib.sh"
notify_require jq

input=$(cat)
title=$(printf '%s' "$input" | jq -r '"SNMP notification from " + (.agent_address // "unknown")') ||
    notify_fail "invalid notification JSON"
title=$(printf '%s' "$title" | tr -d '\r\n')
text=$(printf '%s' "$input" | jq -r '
    "Type: \(.message_type // "notification")\n" +
    "Source: \(.agent_address // "unknown")\n" +
    "OID: \(.notification_oid // .notification // "unknown")\n" +
    "Version: \(.version // "unknown")\n" +
    "Sequence: \(.sequence // "?")\n" +
    "Bindings: \((.bindings // []) | length)" +
    (if (.error // "") != "" then "\nError: \(.error)" else "" end)
') || notify_fail "invalid notification JSON"

url=$(notify_secret NTFY_URL ntfy.url) || exit 1
token=$(notify_secret_optional NTFY_TOKEN ntfy.token)
if [ -n "$token" ]; then
    notify_http "$url" text/plain "$text" "Title: $title" "Tags: rotating_light" \
        "Authorization: Bearer $token"
else
    notify_http "$url" text/plain "$text" "Title: $title" "Tags: rotating_light"
fi
