# SnmpB

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/nikostoutou)

A desktop **SNMP MIB browser, editor and trap receiver** written in C++/Qt.

SnmpB loads standard and private MIB modules, browses the resulting object
tree, queries and configures agents, and receives notifications. It is a
manager/browser: it does not implement an agent.

> **Status:** 2.0.6 - the Qt 6 modernization line. One SNMP engine: net-snmp
> carries both the MIB compiler and the whole wire (see `docs/adr/0010`),
> with OpenSSL as the only crypto backend, and the build is a standard
> CMake + presets project. The vendored, unmaintained libsmi copy is gone
> (`docs/adr/0001`).

## Screenshots

![SnmpB main window: MIB tree, walk results for the system group, and object details for sysUpTime](docs/screenshots/main-window.png)

![SnmpB trap receiver: a received coldStart notification with its decoded bindings and info](docs/screenshots/trap-receiver.png)

## Features

- SNMPv1, SNMPv2c and SNMPv3 with USM
  - authentication: MD5, SHA-1, SHA-224/256/384/512 (RFC 7860)
  - privacy: DES, AES-128 (RFC 3826), AES-192/256 (Blumenthal draft)
- IPv4 and IPv6, dual-stack sessions
- MIB browser with syntax, access, status, ranges, enums and descriptions;
  Go to OID navigation and optional OID arc numbers in the tree
- MIB editor with syntax highlighting and RFC → MIB extraction
- Get, Get Next, Get Bulk, Get Subtree, Walk, Set, multi-varbind operations
- Query results as a sortable, filterable table with TSV copy and CSV export;
  duplicate OIDs from overlapping walks are collapsed into one row
- Table view with Refresh/Rotate, automatic refresh, cell SET, RowStatus
  create/delete, and writable simulator table cells
- Device snapshots under Tools with JSON export, and snapshot comparison with
  changed/added/removed highlighting plus CSV and HTML reports
- Trap and inform reception on the standard ports, IPv4 and IPv6: v1, v2c, and
  v3 traps at any security level, plus v3 informs (the receiver answers RFC
  5343 engine-discovery probes with its engine ID and time). `Tools -> Listen
  for Traps` stops and restarts the listener, and a notification that cannot
  be decoded is shown with its reason rather than dropped
- Persistent trap log (newest 10 000 notifications saved across runs), with
  severity, acknowledgment, filtering, CSV and JSON export
- Delayed notification hooks with cancellation on acknowledgment or matching
  clearing rules
- Headless CLI (`snmpb --cli get|getnext|getbulk|set|trap|inform|walk|subtree|verify-mib|simulate|snapshot|compare|ping|traceroute`):
  SNMPv1/v2c/v3, UDP/TCP/TLS, JSON output, MIB paths and `--numeric`,
  bounded subtree walk with `--to-end`, deterministic agent-simulator
  scenarios with CSV/JSON recording import and JSON/JUnit reports,
  device snapshots with CSV/HTML compare reports, repeatable `--host`
  address groups for bulk commands, system ping/traceroute wrappers,
  and stable 0/1/2 exit codes
- Agent profiles can hold comma-separated address groups; bulk Get/GetNext/
  GetBulk/Walk/Set/Table View runs against every address and shows the target
  in the result's Agent column
- Agent Simulator deterministic JSON scenarios (headless CLI and Tools dialog),
  CSV/JSON recording import, MIB encoding support (UTF-8/UTF-16/Latin-1) and
  auditable MIB repair
- Notification command hook: run a user command on each notification, with the
  notification JSON on standard input and no shell involved; one process at a
  time with a bounded queue and minimum interval; ready-to-adapt scripts in
  `contrib/notifications/` cover Slack, Teams, ntfy, Discord, PagerDuty, email
  and generic webhooks
- MIB library groups modules by folder and can scan subfolders recursively
- USM user management (VACM is agent-side and deliberately out of scope)
- An agent simulator under *Tools*: an SNMPv1/v2c responder (Get,
  GetNext, GetBulk and SET against a fixture table; sysContact.0 and
  sysLocation.0 are writable) with fault knobs - delayed, dropped or
  truncated answers - trap-on-GET/SET hooks, and per-transport UDP, TCP and
  TLS listeners with a configurable server identity. It exists so the
  manager can be exercised against a peer that misbehaves on purpose

## Translations

The interface and the HTML manual ship in nine languages besides English
(uk_UA, zh_CN, ru_RU, sv_SE, el_GR, fr_FR, it_IT, es_ES, pt_PT). The
non-English content is machine-drafted (LLM-drafted, LLM-reviewed,
placeholder-checked) and has not yet had a fluent-speaker review; it is
documented as such in `app/l10n/TRANSLATOR_HOWTO.md`.

## Install

| Platform | Artefact | Notes |
|---|---|---|
| Linux | `SnmpB-<version>-x86_64.AppImage` | self-contained, no install step |
| macOS | `SnmpB-<version>-macos-<arch>.dmg` | arm64, macOS 12 (Monterey) or newer; drag to Applications |
| Windows | `SnmpB-<version>-win64.msi` | x64, per-machine install, GPO/Intune friendly |

Those are the only three artefacts. There are no `.deb`/`.rpm` targets: the
AppImage is the Linux deliverable, and distro packaging is left to whoever
wants to maintain it downstream. The AppImage targets x86_64 and uses the
Debian 12 glibc baseline.

Release downloads and the issue tracker are on GitHub:

- Releases: <https://github.com/nt74-labs/snmpb/releases>
- Issues: <https://github.com/nt74-labs/snmpb/issues>

### Code signing policy

Release builds produced by the workflow sign the macOS DMG with a Developer
ID Application certificate, hardened runtime and Apple notarization, then
staple the ticket. The Windows MSI is not currently Authenticode-signed (no
signing service is configured); the Linux AppImage has no OS-level signature.
All release files are covered by `SHA256SUMS-<version>.txt` and the GitHub
Sigstore attestation. Older releases, including v2.0.6, predate signing:
their DMG is ad-hoc signed (right-click -> Open the first time) and their
MSI is unsigned (SmartScreen may ask for confirmation).

See [docs/code-signing-policy.md](docs/code-signing-policy.md) for the
complete code signing policy and roles.

## Build from source

```bash
cmake --preset macos-release      # or linux-release / windows-release
cmake --build --preset macos-release
ctest --preset macos-release
```

Prerequisites, per-OS package names and the dependency prefix variables are in
[BUILDING.md](BUILDING.md). The presets carry the build configuration; the
Windows recipe also sets the dependency paths shown there.

## Documentation

| Document | Contents |
|---|---|
| [BUILDING.md](BUILDING.md) | prerequisites, presets, packaging, troubleshooting |
| [CONTRIBUTING.md](CONTRIBUTING.md) | code style, commits, tests, review checklist |
| [SECURITY.md](SECURITY.md) | reporting vulnerabilities, supported versions |
| [CHANGELOG.md](CHANGELOG.md) | release history |
| [docs/architecture.md](docs/architecture.md) | layering: transport, PDU engine, MIB model, UI |
| [docs/adr/](docs/adr/) | architecture decision records |
| [docs/release.md](docs/release.md) | release checklist and signing configuration |
| [docs/code-signing-policy.md](docs/code-signing-policy.md) | code signing policy and roles |
| [docs/mib-tree-design.md](docs/mib-tree-design.md) | MIB tree icons, metrics and object-details pane |
| [docs/keyboard-audit.md](docs/keyboard-audit.md) | keyboard accessibility harness and audit results |

The manual that ships inside the application (F1, or Help → Manual) is
[app/manual/](app/manual/index.html) — the same task-structured pages the
binary displays, readable in any browser. The troubleshooting page there
documents the messages the application can print and what they mean; the
keyboard page is the canonical shortcut list.

## History and credits

SnmpB was started by Martin Jolicoeur and published through SourceForge as
versions 0.5 (2008) and 0.8 (2009); the 0.9 and 1.2 lines were left unreleased.
Max ulidtko maintained the upstream tree from 2018 to 2020, and the last
SourceForge-era commit is from 2021. The legacy project page is still at
<https://sourceforge.net/projects/snmpb/>: it remains the record of the
original releases, reviews and 0.8 downloads. The legacy changelog is
preserved in
[docs/history/changelog-legacy.txt](docs/history/changelog-legacy.txt), and the
project history and migration notes are in
[docs/history/sourceforge.md](docs/history/sourceforge.md).

Version 2.0.0 is the Qt 6 modernization by the current contributors, with
net-snmp as the single engine (ADR 0010) and the libsmi MIB compiler removed
(ADR 0001). Version 2.0.1 is the first security and packaging update to that
line, rebuilt after the pre-release audit.

## License

GPL-2.0-or-later. Every file carries an SPDX identifier; see `LICENSES/`.
The MIB modules shipped under `mibs/` keep their own terms and are not
covered by the GPL — see `LICENSES/LicenseRef-IETF-MIB.txt`.

`mibs/CORE.list` names the modules an install promises to resolve. The
transitive `IMPORTS` closure of that list is verified by
`tools/mib-closure.py`, which CTest runs as `tree-mib-closure`; the tree
cannot be shipped with a dependency missing.

SnmpB bundles no vendored third-party source. It links Qt 6, OpenSSL 3 and
net-snmp 5.9+ from the system (or from a prefix you provide).

The transports (UDP, TCP, TLS/TSM) are net-snmp's own; the engine test suite
(`tests/unit/tst_netsnmpengine.cpp`) pins the stream and certificate behavior.

## Security

Vulnerability reports go through GitHub's private security advisories on this
repository -- see `SECURITY.md`. Public issues are not the channel.

## Support

SnmpB is free software (GPL-2.0-or-later) and needs no account to use. If it
saves you time, a one-off tip through [Ko-fi](https://ko-fi.com/nikostoutou)
is the easiest way to say so -- tips are optional, payments are handled by
Ko-fi, and supporters pay in their own currency.
