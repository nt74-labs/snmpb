# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Generic Windows webhook recipe: POST the raw notification JSON to a URL.
# Set SNMPB_NOTIFY_WEBHOOK_URL or create %APPDATA%\snmpb\notify\webhook.url.
# Optional SNMPB_NOTIFY_WEBHOOK_AUTH for an Authorization header.

$ErrorActionPreference = 'Stop'

$raw = [Console]::In.ReadToEnd()
if (-not $raw.Trim()) {
    throw 'notification JSON is empty'
}
try {
    $null = $raw | ConvertFrom-Json
} catch {
    throw 'stdin is not valid JSON'
}

if ($env:SNMPB_NOTIFY_DRY_RUN) {
    Write-Output $raw
    exit 0
}

$url = $env:SNMPB_NOTIFY_WEBHOOK_URL
if (-not $url) {
    $file = Join-Path $env:APPDATA 'snmpb\notify\webhook.url'
    if (Test-Path -LiteralPath $file) {
        $url = (Get-Content -LiteralPath $file -TotalCount 1).Trim()
    }
}
if (-not $url) {
    throw "Set SNMPB_NOTIFY_WEBHOOK_URL or create $env:APPDATA\snmpb\notify\webhook.url"
}

$params = @{
    Method      = 'Post'
    Uri         = $url
    ContentType = 'application/json'
    Body        = $raw
    TimeoutSec  = 10
}
if ($env:SNMPB_NOTIFY_WEBHOOK_AUTH) {
    $params['Headers'] = @{ Authorization = $env:SNMPB_NOTIFY_WEBHOOK_AUTH }
}
Invoke-RestMethod @params | Out-Null
