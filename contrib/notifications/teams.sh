#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Post a SnmpB notification to a Microsoft Teams workflow webhook as an
# Adaptive Card.  Secret: TEAMS_WEBHOOK_URL or <config>/teams.url
set -eu
. "$(dirname "$0")/lib.sh"
notify_require jq

input=$(cat)
payload=$(printf '%s' "$input" | jq -c '
    def field($name; $value): {title: $name, value: ($value | tostring)};
    {
        type: "message",
        attachments: [{
            contentType: "application/vnd.microsoft.card.adaptive",
            contentUrl: null,
            content: {
                "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
                type: "AdaptiveCard",
                version: "1.4",
                body: [
                    {
                        type: "TextBlock",
                        size: "Medium",
                        weight: "Bolder",
                        text: "SNMP notification"
                    },
                    {
                        type: "FactSet",
                        facts: ([
                            field("Type"; .message_type // "notification"),
                            field("Source"; .agent_address // "unknown"),
                            field("OID"; .notification_oid // .notification // "unknown"),
                            field("Version"; .version // "unknown"),
                            field("Sequence"; .sequence // "?")
                        ] + (if (.error // "") != "" then [field("Error"; .error)] else [] end))
                    },
                    {
                        type: "TextBlock",
                        wrap: true,
                        text: "Bindings: \((.bindings // []) | length)"
                    }
                ]
            }
        }]
    }
') || notify_fail "invalid notification JSON"

url=$(notify_secret TEAMS_WEBHOOK_URL teams.url) || exit 1
notify_http "$url" application/json "$payload"
