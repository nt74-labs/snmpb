# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Shared helpers for the notification recipes in this directory.
# Source this file from a POSIX shell script:
#   . "$(dirname "$0")/lib.sh"
#
# Secrets are read from the environment first, then from a first line of a
# file in the private config directory.  curl receives its URL and headers
# through a temporary config file, never through the process argument list.


# GUI launches on macOS do not inherit the shell PATH, so Homebrew tools such
# as jq, curl and msmtp can be installed and still invisible to the hook.
PATH="${PATH:-}"
for _notify_dir in /opt/homebrew/bin /usr/local/bin; do
    if [ -d "$_notify_dir" ]; then
        case ":$PATH:" in
            *":$_notify_dir:"*) ;;
            *) PATH="$PATH:$_notify_dir" ;;
        esac
    fi
done
unset _notify_dir
export PATH
notify_config_dir() {
    printf '%s\n' "${SNMPB_NOTIFY_CONFIG_DIR:-${XDG_CONFIG_HOME:-$HOME/.config}/snmpb/notify}"
}

notify_secret_optional() {
    # $1 environment variable name, $2 config file name
    eval "value=\${$1:-}"
    if [ -z "$value" ]; then
        file="$(notify_config_dir)/$2"
        if [ -r "$file" ]; then
            value=$(sed -n '1{s/\r$//; s/[[:space:]]*$//; p;}' "$file")
        fi
    fi
    printf '%s' "$value"
}

notify_secret() {
    value=$(notify_secret_optional "$1" "$2")
    if [ -z "$value" ]; then
        notify_fail "set $1 or create $(notify_config_dir)/$2"
    fi
    printf '%s' "$value"
}

notify_fail() {
    printf 'notification recipe: %s\n' "$*" >&2
    exit 1
}

notify_require() {
    command -v "$1" >/dev/null 2>&1 ||
        notify_fail "$1 is not installed or not on PATH"
}

notify_curl_escape() {
    printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'
}

notify_http() {
    # $1 URL, $2 content type, $3 payload, remaining arguments are HTTP headers
    url=$1
    ctype=$2
    payload=$3
    shift 3

    if [ -n "${SNMPB_NOTIFY_DRY_RUN:-}" ]; then
        printf '%s\n' "$payload"
        return 0
    fi

    notify_require curl

    cfg=$(mktemp "${TMPDIR:-/tmp}/snmpb-notify.XXXXXX") || notify_fail "cannot create curl config"
    chmod 600 "$cfg"
    trap 'rm -f "$cfg"' EXIT HUP INT TERM

    {
        printf 'url = "%s"\n' "$(notify_curl_escape "$url")"
        printf 'header = "Content-Type: %s"\n' "$(notify_curl_escape "$ctype")"
        for header in "$@"; do
            printf 'header = "%s"\n' "$(notify_curl_escape "$header")"
        done
    } > "$cfg"

    printf '%s' "$payload" | curl --silent --show-error --fail --max-time 10 \
        --config "$cfg" --data-binary @-
}
