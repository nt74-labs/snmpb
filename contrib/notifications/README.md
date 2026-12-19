<!-- SPDX-FileCopyrightText: 2026 SnmpB contributors -->
<!-- SPDX-License-Identifier: GPL-2.0-or-later -->

# Notification recipes

These scripts connect SnmpB's notification command hook to services that accept
HTTP webhooks, push notifications or email. They are examples, not built-in
application code; configure the script you want in **Preferences -> Traps ->
Notification command**.

The built-in manual has the full contract and security notes under
**Notification integrations** in the Help window.

## Contract

SnmpB runs the configured command directly, without a shell, once per received
notification. It writes one JSON object to standard input and exports these
variables:

- `SNMPB_NOTIFICATION_TYPE`
- `SNMPB_NOTIFICATION_OID`
- `SNMPB_NOTIFICATION_SOURCE`
- `SNMPB_NOTIFICATION_VERSION`
- `SNMPB_NOTIFICATION_SEQUENCE`

The hook delivers one notification at a time, queues up to 16, starts at most
one process every 100 ms and times out a command after 10 seconds. A non-zero
exit status, timeout or failed start is reported in the Log tab.

## Secrets

Never put a webhook URL or token in the Preferences command line: command
arguments can appear in process listings, and the Preferences file is not a
secret store.

Each script reads its secret from an environment variable first, then from the
first line of a file in:

- Linux and macOS: `${XDG_CONFIG_HOME:-$HOME/.config}/snmpb/notify/`
- Windows: `%APPDATA%\snmpb\notify\`

Create the directory and files with owner-only permissions:

```sh
install -d -m 700 "$HOME/.config/snmpb/notify"
printf '%s\n' 'https://hooks.slack.com/services/...' > "$HOME/.config/snmpb/notify/slack.url"
chmod 600 "$HOME/.config/snmpb/notify/slack.url"
```

| Script | Secret variable | Secret file |
|---|---|---|
| `slack.sh` | `SLACK_WEBHOOK_URL` | `slack.url` |
| `teams.sh` | `TEAMS_WEBHOOK_URL` | `teams.url` |
| `ntfy.sh` | `NTFY_URL` | `ntfy.url` |
| `ntfy.sh` optional token | `NTFY_TOKEN` | `ntfy.token` |
| `discord.sh` | `DISCORD_WEBHOOK_URL` | `discord.url` |
| `pagerduty.sh` | `PAGERDUTY_ROUTING_KEY` | `pagerduty.routing_key` |
| `generic-webhook.sh` | `WEBHOOK_URL` | `webhook.url` |
| `generic-webhook.sh` optional header | `WEBHOOK_AUTH` | `webhook.auth` |
| `email-msmtp.sh` recipient | `SNMPB_NOTIFY_MAIL_TO` | `mail.to` |
| `email-msmtp.sh` optional sender | `SNMPB_NOTIFY_MAIL_FROM` | `mail.from` |

`email-msmtp.sh` uses the normally configured `msmtp` account; keep SMTP
credentials in `msmtp`'s own configuration, not in the SnmpB preferences.

## Available scripts

- `slack.sh` - Slack incoming webhook, plain text message.
- `teams.sh` - Microsoft Teams workflow webhook, Adaptive Card.
- `ntfy.sh` - ntfy topic, with optional bearer token.
- `discord.sh` - Discord webhook, message truncated to Discord's limit.
- `pagerduty.sh` - PagerDuty Events API v2 incident trigger.
- `generic-webhook.sh` - POST the raw notification JSON to any URL, with an
  optional `Authorization` header.
- `email-msmtp.sh` - RFC 5322 email through `msmtp -t`.
- `powershell-webhook.ps1` - Windows generic JSON webhook example.

Requirements: POSIX `sh`, `curl` and `jq` for the Unix scripts; `msmtp` for
email; PowerShell 5.1 or later for the `.ps1` script. On macOS the scripts add
`/opt/homebrew/bin` and `/usr/local/bin` to `PATH`, because a Finder launch does
not inherit the shell `PATH`; a missing tool is reported by name.

## Testing without sending

Set `SNMPB_NOTIFY_DRY_RUN=1` and supply a dummy secret where needed. Each script
prints the payload it would send and exits without network access:

```sh
SNMPB_NOTIFY_DRY_RUN=1 SLACK_WEBHOOK_URL=dummy ./slack.sh < sample-notification.json
SNMPB_NOTIFY_DRY_RUN=1 TEAMS_WEBHOOK_URL=dummy ./teams.sh < sample-notification.json
SNMPB_NOTIFY_DRY_RUN=1 NTFY_URL=dummy ./ntfy.sh < sample-notification.json
SNMPB_NOTIFY_DRY_RUN=1 DISCORD_WEBHOOK_URL=dummy ./discord.sh < sample-notification.json
SNMPB_NOTIFY_DRY_RUN=1 PAGERDUTY_ROUTING_KEY=dummy ./pagerduty.sh < sample-notification.json
SNMPB_NOTIFY_DRY_RUN=1 WEBHOOK_URL=dummy ./generic-webhook.sh < sample-notification.json
SNMPB_NOTIFY_DRY_RUN=1 SNMPB_NOTIFY_MAIL_TO=ops@example.invalid ./email-msmtp.sh < sample-notification.json
```

`sample-notification.json` is a synthetic v2c coldStart notification for local
testing.

## Configuring SnmpB

In **Preferences -> Traps**, enable **Run a command when a notification
arrives** and enter the absolute path to the chosen script, for example:

```text
/home/you/dev/snmpb/contrib/notifications/slack.sh
```

Quote the path if it contains spaces. On Windows, point the command at
`powershell.exe -NoProfile -ExecutionPolicy Bypass -File C:\path\to\powershell-webhook.ps1`
for the generic recipe, or use the Unix scripts from WSL/Git Bash for the other
services.
