#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Trigger a PagerDuty incident from a SnmpB notification.
# Secret: PAGERDUTY_ROUTING_KEY or <config>/pagerduty.routing_key
set -eu
. "$(dirname "$0")/lib.sh"
notify_require jq

input=$(cat)
routing_key=$(notify_secret PAGERDUTY_ROUTING_KEY pagerduty.routing_key) || exit 1
payload=$(printf '%s' "$input" | jq -c --arg rk "$routing_key" '
    {
        routing_key: $rk,
        event_action: "trigger",
        # PagerDuty Events API v2 caps dedup_key at 255 and summary at 1024.
        dedup_key: (((.agent_address // "unknown") + ":" +
                     (.notification_oid // .notification // "unknown")) | .[0:255]),
        payload: {
            summary: (("SNMP " + (.message_type // "notification") + " from " +
                       (.agent_address // "unknown") + ": " +
                       (.notification_oid // .notification // "unknown")) | .[0:1024]),
            source: (.agent_address // "snmpb"),
            severity: "warning",
            component: "snmpb",
            group: "snmp",
            class: "notification",
            custom_details: {
                version: (.version // ""),
                sequence: (.sequence // null),
                oid: (.notification_oid // ""),
                bindings: (.bindings // []),
                error: (.error // "")
            }
        }
    }
') || notify_fail "invalid notification JSON"

if [ -n "${SNMPB_NOTIFY_DRY_RUN:-}" ]; then
    printf '%s\n' "$payload" | jq -c 'del(.routing_key)'
    exit 0
fi
notify_http "https://events.pagerduty.com/v2/enqueue" application/json "$payload"
