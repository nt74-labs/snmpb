<p align="center">
  <img src="docs/images/snmpb-banner.png" alt="SnmpB — SNMP MIB browser, editor and trap receiver" width="100%">
</p>

A free, open-source desktop **SNMP MIB browser, MIB editor and trap/inform receiver** for Linux, macOS and Windows. SnmpB is written in C++17 with Qt 6 and uses **net-snmp** as its single SNMP engine (both the MIB compiler and the wire). It is a manager/browser: it does not implement an agent.

> **Current release: 2.0.8** (December 2026). The 2.0.x line is the Qt 6 modernization: CMake + presets, net-snmp 5.9 throughout, OpenSSL 3.5 LTS in release builds, and no vendored third-party source. See [CHANGELOG.md](CHANGELOG.md) for the full 2.0.x history.

## Screenshots

![SnmpB main window: MIB tree, walk results for the system group, and object details for sysUpTime](docs/screenshots/main-window.png)

![SnmpB trap receiver: a received coldStart notification with its decoded bindings and info](docs/screenshots/trap-receiver.png)

## Features

### Protocols and security

- SNMPv1, SNMPv2c and SNMPv3 with USM
  - authentication: MD5, SHA-1, SHA-224/256/384/512 (RFC 7860)
  - privacy: DES, AES-128 (RFC 3826), AES-192/256 (Blumenthal draft)
- IPv4 and IPv6, dual-stack sessions
- UDP and TCP, plus TLS/TSM with certificate identity, trust store, minimum TLS version and optional SHA-256 pin
- Stored credentials are encrypted at rest where the OS provides a credential store (macOS Keychain, Windows DPAPI, Linux Secret Service), with an owner-only plaintext fallback announced once where none exists

### MIB browsing and editing

- MIB tree with syntax, access, status, ranges, enums and descriptions; Go to OID navigation and optional OID arc numbers in the tree
- MIB Library with foldered collections, recursive search, module repair, and UTF-8/UTF-16/ISO-8859-1 MIB decoding
- MIB editor with syntax highlighting, verification diagnostics, RFC → MIB extraction, and an auditable repair tool

### Queries, tables and analysis

- Get, Get Next, Get Bulk, Get Subtree, Walk, Set, multi-varbind operations
- Sortable, filterable query results with TSV copy and CSV export; overlapping walks collapse duplicate OIDs into one row
- Table View with Refresh/Rotate, automatic refresh, cell SET, RowStatus/EntryStatus create/delete, and writable simulator table cells
- Device snapshots with JSON export, and snapshot comparison with changed/added/removed highlighting plus CSV and HTML reports
- Agent profiles with comma-separated address groups for bulk queries; discovery, watches, polls, bookmarks and poll charts with PNG export and Values/Delta/Rate modes
- Keyboard shortcuts for the operation bar and the full in-app manual on `F1`

### Notifications and automation

- Trap and inform receiver on the standard ports over IPv4 and IPv6: v1, v2c, and v3 traps at any security level, plus v3 informs (the receiver answers RFC 5343 engine-discovery probes)
- Persistent trap log (newest 10,000 notifications across runs) with severity, acknowledgment, filtering, CSV and JSON export
- Delayed notification hooks with cancellation on acknowledgment or matching clearing rules
- Notification command hook: run a user command directly on each notification (no shell) with the notification JSON on stdin; ready-to-adapt scripts in `contrib/notifications/` cover Slack, Teams, ntfy, Discord, PagerDuty, email and generic webhooks

### Testing and diagnostics

- Agent Simulator under *Tools*: an SNMPv1/v2c responder (Get, GetNext, GetBulk and SET against a fixture table; writable `sysContact.0` and `sysLocation.0`), fault knobs for delayed/dropped/truncated answers, trap-on-GET/SET hooks, UDP/TCP/TLS listeners with configurable server identity, deterministic JSON scenarios, v3 INFORM discovery and CSV/JSON recording import
- Headless CLI: `get | getnext | getbulk | set | trap | inform | walk | subtree | verify-mib | simulate | snapshot | compare | ping | traceroute`
  - SNMPv1/v2c/v3 over UDP/TCP/TLS, JSON output, MIB paths, `--numeric`, bounded subtree walks with `--to-end`
  - deterministic simulator scenarios with CSV/JSON recording import and JSON/JUnit reports
  - snapshot/compare reports and system ping/traceroute wrappers with stable 0/1/2 exit codes
  - repeatable `--host` address groups for bulk commands

### Interface and translations

- Light and dark themes, palette-aware syntax/status/severity colors, and keyboard navigation
- Interface and HTML manual translated into nine languages besides English: `uk_UA`, `zh_CN`, `ru_RU`, `sv_SE`, `el_GR`, `fr_FR`, `it_IT`, `es_ES`, `pt_PT`
- Non-English content is machine-drafted (LLM-drafted/reviewed, placeholder-checked) and documented as such in `app/l10n/TRANSLATOR_HOWTO.md`

## Install

Download the latest release from GitHub Releases (or the SourceForge mirror):

- Releases: <https://github.com/nt74-labs/snmpb/releases>
- SourceForge files: <https://sourceforge.net/projects/snmpb/files/>
- Issues: <https://github.com/nt74-labs/snmpb/issues>

| Platform | Artefact | Notes |
|---|---|---|
| Linux | `SnmpB-<version>-x86_64.AppImage` | self-contained, no install step; Debian 12 glibc baseline |
| macOS | `SnmpB-<version>-macos-<arch>.dmg` | arm64, macOS 12 (Monterey) or newer; drag to Applications |
| Windows | `SnmpB-<version>-win64.msi` | x64, per-machine install, GPO/Intune friendly |

Every release includes `SHA256SUMS-<version>.txt` and a GitHub Sigstore attestation. These are the only three binary targets; there are no `.deb`/`.rpm` packages (downstream distributions are welcome to package SnmpB).

### Code signing policy

- **macOS DMG:** Developer ID Application signed, hardened runtime, notarized by Apple and stapled.
- **Windows MSI:** not currently Authenticode-signed (no signing service is configured).
- **Linux AppImage:** not OS-level signed.

Verify all downloads with `SHA256SUMS-<version>.txt` and the GitHub attestation. Older releases, including v2.0.6, predate signing: their DMG is ad-hoc signed (right-click → Open the first time) and their MSI is unsigned (SmartScreen may ask for confirmation). See [docs/code-signing-policy.md](docs/code-signing-policy.md) for the complete policy and roles.

## Build from source

```bash
cmake --preset macos-release      # or linux-release / windows-release
cmake --build --preset macos-release
ctest --preset macos-release
```

Prerequisites, per-OS package names and dependency prefix variables are in [BUILDING.md](BUILDING.md). The presets carry the build configuration; the Windows recipe also sets the dependency paths shown there. Building requires CMake 3.25 or later, a C++17 compiler, Qt 6.12 LTS or newer, OpenSSL 3, and net-snmp 5.9.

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

The in-app manual (`F1`, or Help → Manual) is [app/manual/](app/manual/index.html) — the same task-structured pages the binary displays, readable in any browser.

## History and credits

SnmpB was started by Martin Jolicoeur and published through SourceForge as versions 0.5 (2008) and 0.8 (2009); the 0.9 and 1.2 lines were left unreleased. Max ulidtko maintained the upstream tree from 2018 to 2020, and the last SourceForge-era commit is from 2021. The legacy project page remains at <https://sourceforge.net/projects/snmpb/> as the record of the original releases, reviews and 0.8 downloads. Legacy changelog and migration notes are in [docs/history/changelog-legacy.txt](docs/history/changelog-legacy.txt) and [docs/history/sourceforge.md](docs/history/sourceforge.md).

Version 2.0.0 is the Qt 6 modernization by the current contributors, with net-snmp as the single engine (ADR 0010) and the libsmi MIB compiler removed (ADR 0001). The 2.0.x series is maintained on GitHub; the current release is 2.0.8. SnmpB 2.x imports settings from the legacy `snmpb.sourceforge.net` configuration location once on first start and copies the old data files into the current per-platform data directory; the old directory is left untouched.

## License

GPL-2.0-or-later. Every file carries an SPDX identifier; see `LICENSES/`. The MIB modules shipped under `mibs/` keep their own terms and are not covered by the GPL — see `LICENSES/LicenseRef-IETF-MIB.txt`.

`mibs/CORE.list` names the modules an install promises to resolve. The transitive `IMPORTS` closure of that list is verified by `tools/mib-closure.py`, which CTest runs as `tree-mib-closure`; the tree cannot be shipped with a dependency missing.

SnmpB bundles no vendored third-party source. It links Qt 6, OpenSSL 3 and net-snmp 5.9+ from the system (or from a prefix you provide).

The transports (UDP, TCP, TLS/TSM) are net-snmp's own; the engine test suite (`tests/unit/tst_netsnmpengine.cpp`) pins the stream and certificate behavior.

## Security

Vulnerability reports go through GitHub's private security advisories on this repository — see [SECURITY.md](SECURITY.md). Public issues are not the channel.

## Support

SnmpB is free software (GPL-2.0-or-later) and needs no account to use. If it saves you time, a one-off tip through [Ko-fi](https://ko-fi.com/nikostoutou) is optional; payments are handled by Ko-fi, and supporters pay in their own currency.
