# SnmpB

A desktop **SNMP MIB browser, editor and trap receiver** written in C++/Qt.

SnmpB loads standard and private MIB modules, browses the resulting object
tree, queries and configures agents, and receives notifications. It is a
manager/browser: it does not implement an agent.

> **Status:** 2.0.0 — the Qt 6 modernization line. The protocol engine moved to
> snmp++ 4.0.2 with OpenSSL as the only crypto backend, and the build is a
> standard CMake + presets project. The vendored, unmaintained libsmi copy is
> gone: net-snmp's MIB API is the compiler (see `docs/adr/0001`).

## Features

- SNMPv1, SNMPv2c and SNMPv3 with USM
  - authentication: MD5, SHA-1, SHA-224/256/384/512 (RFC 7860)
  - privacy: DES, 3DES, AES-128 (RFC 3826), AES-192/256 (de-facto extension)
- IPv4 and IPv6, dual-stack sessions
- MIB browser with syntax, access, status, ranges, enums and descriptions
- MIB editor with syntax highlighting and RFC → MIB extraction
- Get, Get Next, Get Bulk, Get Subtree, Walk, Set, multi-varbind operations
- Query results as a sortable, filterable table with TSV copy and CSV export;
  duplicate OIDs from overlapping walks are collapsed into one row
- Table view and agent discovery
- Trap and inform reception on the standard ports, IPv4 and IPv6: v1, v2c, and
  v3 traps at any security level (v3 *informs* are answered only when the
  originator already knows SnmpB's engine ID — the receiver does not answer
  engine-discovery probes). `Tools → Listen for Traps` stops and restarts the
  listener, and a notification that cannot be decoded is shown with its reason
  rather than dropped
- Trap log export to CSV or JSON
- USM user management (VACM is agent-side and deliberately out of scope)
- An agent simulator under <em>Tools</em>: a read-only SNMPv1/v2c responder
  (Get, GetNext, GetBulk against a fixture table) with fault knobs —
  delayed, dropped or truncated answers — and per-transport UDP, TCP and
  TLS listeners with a configurable server identity. It exists so the
  manager can be exercised against a peer that misbehaves on purpose

## Translations

The interface and the HTML manual ship in nine languages besides English
(uk_UA, zh_CN, ru_RU, sv_SE, el_GR, fr_FR, it_IT, es_ES, pt_PT). The
non-English content is machine-drafted (LLM-drafted, LLM-reviewed,
placeholder-checked) and has not yet had a fluent-speaker review; it is
labeled as such in the changelog and the source tree.

## Install

| Platform | Artefact | Notes |
|---|---|---|
| Linux | `SnmpB-<version>-x86_64.AppImage` | self-contained, no install step |
| macOS | `SnmpB-<version>-macos-<arch>.dmg` | drag to Applications |
| Windows | `SnmpB-<version>-win64.msi` | per-machine install, GPO/Intune friendly |

Those are the only three artefacts. There are no `.deb`/`.rpm` targets: the
AppImage is the Linux deliverable, and distro packaging is left to whoever
wants to maintain it downstream.

## Build from source

```bash
cmake --preset macos-release      # or linux-release / windows-release
cmake --build --preset macos-release
ctest --preset macos-release
```

Prerequisites, per-OS package names and the dependency prefix variables are in
[BUILDING.md](BUILDING.md). Nothing is configured with `-D` flags on the command
line: the presets carry the configuration.

## Documentation

| Document | Contents |
|---|---|
| [BUILDING.md](BUILDING.md) | prerequisites, presets, packaging, troubleshooting |
| [CONTRIBUTING.md](CONTRIBUTING.md) | code style, commits, tests, review checklist |
| [SECURITY.md](SECURITY.md) | reporting vulnerabilities, supported versions |
| [CHANGELOG.md](CHANGELOG.md) | release history |
| [docs/architecture.md](docs/architecture.md) | layering: transport, PDU engine, MIB model, UI |
| [docs/adr/](docs/adr/) | architecture decision records |
| [docs/release.md](docs/release.md) | release checklist |

The manual that ships inside the application (F1, or Help → Manual) is
[app/manual/](app/manual/index.html) — the same task-structured pages the
binary displays, readable in any browser. The troubleshooting page there
lists every message the application can print and what it means; the
keyboard page is the canonical shortcut list.

## Licence

GPL-2.0-or-later. Every file carries an SPDX identifier; see `LICENSES/`.
The MIB modules shipped under `mibs/` keep their own terms and are not
covered by the GPL — see `LICENSES/LicenseRef-IETF-MIB.txt`.

`mibs/CORE.list` names the modules an install promises to resolve. The
transitive `IMPORTS` closure of that list is verified by
`tools/mib-closure.py`, which CTest runs as `tree-mib-closure`; the tree
cannot be shipped with a dependency missing.

SnmpB bundles no vendored third-party source. It links Qt 6, OpenSSL 3 and
snmp++ 4.x from the system (or from a prefix you provide).

The TCP and TLS transports need the snmp++ client fixes in `patches/snmp++/`
(ADR 0007, ADR 0008).
Build the pinned library with:

```bash
PREFIX=$HOME/snmpb-deps ./tools/snmppp-build.sh
cmake -S . -B build -Dsnmp++_DIR=$HOME/snmpb-deps/lib/cmake/snmp++
```

An unpatched 4.0.2 still compiles (the application detects the missing
`set_connect_timeout()` and `set_receive_timeout()`), but its TCP client
reuses the first connection, blocks in `connect()`, has no receive timeout
for a stalled peer, and can kill the process with `SIGPIPE`; its TLS client
has the same target-reuse and blocking defects, and TSM responses cannot be
correlated. Do not ship it.

## Security

Vulnerability reports go through GitHub's private security advisories on this
repository -- see `SECURITY.md`. Public issues are not the channel.
