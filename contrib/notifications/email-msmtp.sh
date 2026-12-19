#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Send a SnmpB notification as an email through msmtp.
# Required: msmtp configured for the receiving account.
# Recipient: SNMPB_NOTIFY_MAIL_TO or <config>/mail.to
# Optional sender: SNMPB_NOTIFY_MAIL_FROM or <config>/mail.from
set -eu
. "$(dirname "$0")/lib.sh"
notify_require jq

input=$(cat)
to=$(notify_secret SNMPB_NOTIFY_MAIL_TO mail.to) || exit 1
to=$(printf '%s' "$to" | tr -d '\r\n')
from=$(notify_secret_optional SNMPB_NOTIFY_MAIL_FROM mail.from)
from=$(printf '%s' "$from" | tr -d '\r\n')
subject=$(printf '%s' "$input" | jq -r '
    "SNMP notification: " + (.message_type // "notification") +
    " from " + (.agent_address // "unknown")
') || notify_fail "invalid notification JSON"
subject=$(printf '%s' "$subject" | tr -d '\r\n')
body=$(printf '%s' "$input" | jq -r '
    "Type: \(.message_type // "notification")\n" +
    "Source: \(.agent_address // "unknown")\n" +
    "OID: \(.notification_oid // .notification // "unknown")\n" +
    "Version: \(.version // "unknown")\n" +
    "Sequence: \(.sequence // "?")\n" +
    "Bindings: \((.bindings // []) | length)" +
    (if (.error // "") != "" then "\nError: \(.error)" else "" end) +
    "\n\n" + (. | tojson)
') || notify_fail "invalid notification JSON"

if [ -n "${SNMPB_NOTIFY_DRY_RUN:-}" ]; then
    printf 'To: %s\n' "$to"
    if [ -n "$from" ]; then
        printf 'From: %s\n' "$from"
    fi
    printf 'Subject: %s\n\n%s\n' "$subject" "$body"
    exit 0
fi

command -v msmtp >/dev/null 2>&1 || notify_fail "msmtp is not installed or not on PATH"
{
    printf 'To: %s\n' "$to"
    if [ -n "$from" ]; then
        printf 'From: %s\n' "$from"
    fi
    printf 'Subject: %s\n\n%s\n' "$subject" "$body"
} | msmtp -t
