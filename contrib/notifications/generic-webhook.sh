#!/bin/sh
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# POST the raw SnmpB notification JSON to a generic webhook.
# Secret: WEBHOOK_URL or <config>/webhook.url; optional WEBHOOK_AUTH or
# <config>/webhook.auth for an Authorization header.
set -eu
. "$(dirname "$0")/lib.sh"
notify_require jq

input=$(cat)
printf '%s' "$input" | jq -e . >/dev/null 2>&1 || notify_fail "stdin is not valid JSON"

url=$(notify_secret WEBHOOK_URL webhook.url) || exit 1
auth=$(notify_secret_optional WEBHOOK_AUTH webhook.auth)
if [ -n "$auth" ]; then
    notify_http "$url" application/json "$input" "Authorization: $auth"
else
    notify_http "$url" application/json "$input"
fi
