#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Assert a snmpb --cli run prints exactly one JSON document.

Usage: cli-json-contract.py <snmpb-binary> <cli-argument>...

Runs the CLI with the given arguments (the --cli flag is added here, so
pass the command and options such as --json as the arguments), then
requires that the whole of stdout parses as exactly one JSON object and
that the run exits zero. A second object, trailing text after the
document, or a non-object document all fail; that is what keeps --json
output consumable by single-document pipelines such as jq.
"""
import json
import subprocess
import sys


def main() -> int:
    if len(sys.argv) < 3:
        print("usage: cli-json-contract.py <snmpb-binary> <cli-argument>...",
              file=sys.stderr)
        return 2
    command = [sys.argv[1], "--cli"] + sys.argv[2:]
    try:
        proc = subprocess.run(command, capture_output=True, text=True,
                              timeout=120)
    except subprocess.TimeoutExpired:
        print("cli-json-contract: the CLI run timed out", file=sys.stderr)
        return 1
    if proc.returncode != 0:
        print(f"cli-json-contract: exit {proc.returncode}: "
              f"{proc.stderr.strip()}", file=sys.stderr)
        return 1
    try:
        document = json.loads(proc.stdout)
    except ValueError as error:
        print(f"cli-json-contract: stdout is not one JSON document: {error}",
              file=sys.stderr)
        return 1
    if not isinstance(document, dict):
        print("cli-json-contract: the document is not a JSON object",
              file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
