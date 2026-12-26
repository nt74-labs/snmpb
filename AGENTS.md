# AGENTS.md

Entry point for AI coding agents (and new contributors) picking up work on
SnmpB. Read this first, then the documents it points to. This file states the
rules; the linked documents hold the detail. Do not duplicate them here.

## What this project is

SnmpB is a desktop SNMP MIB browser, MIB editor and trap receiver in C++17 /
Qt 6. It is a manager, not an agent. Protocol engine: net-snmp 5.9.x, built
with OpenSSL; it is the single SNMP engine (queries, sets, walks, traps,
discovers, v1/v2c/v3, UDP/TCP/TLS - ADR 0010). MIB compiler: the same
library's MIB API (ADR 0001). Deliverables: Linux AppImage, macOS dmg,
Windows MSI.

## Read before changing anything

| Document | Read it when |
|---|---|
| `README.md` | always: features and supported platforms |
| `BUILDING.md` | before building: presets, dependency prefixes, per-OS setup |
| `CONTRIBUTING.md` | before committing: code style, licence headers, commit format |
| `docs/architecture.md` | before touching more than one module |
| `docs/adr/` | before changing the engine, transports, dependencies, licence or config locations |
| `docs/adr/0010-single-snmp-engine.md` | the engine's design of record; release history is in `docs/history/` |
| `docs/error-catalogue.md` | before changing a user-visible error string |
| `CHANGELOG.md` | before releasing; every user-visible change gets an entry |

When a change makes an ADR or doc wrong, fix the doc in the same change.

## Layout

| Path | Contents |
|---|---|
| `app/` | the application; `agent.cpp` is the request engine, `netsnmptrapreceive.cpp` the notification listener, `netsnmp_backend.cpp` the MIB compiler adapter |
| `tests/unit/` | Qt Test suites, run by `ctest` |
| `tests/tools/` | test-support instruments (`mibdump`, a manual whole-tree MIB dumper) |
| `patches/net-snmp/` | win32 patches applied to the pinned upstream net-snmp tarball; the set has a README |
| `tools/` | dependency build scripts, UI/keyboard audits, icon and MIB utilities |
| `cmake/`, `CMakePresets.json` | build configuration; presets carry all options |
| `packaging/` | AppImage script and Windows MSI assets |
| `mibs/` | bundled MIB modules |
| `.github/workflows/` | `ci.yml` push/PR gate and `release.yml` tag-triggered release build |

## Build and test

```bash
cmake --preset linux-debug
cmake --build --preset linux-debug
ctest --preset linux-debug
```

`cmake --list-presets` shows the presets valid on the host. Configuration
goes in presets, not in `-D` flags on the command line. net-snmp is built
from source (`tools/netsnmp-build.sh` on Unix into `$SNMPB_DEPS_PREFIX`;
`tools/netsnmp-build.cmd` on Windows into `%NETSNMP_PREFIX%`, default
`c:\netsnmp`); see `BUILDING.md`.

Dependency builds and full app builds are heavy. Use CI or a dedicated build
machine rather than a shared workstation.

## Hard rules

- No vendored third-party source. Dependencies are pinned upstream releases,
  changed only through `patches/` with a README entry and, for engine
  behaviour, an ADR.
- Use what net-snmp ships before writing protocol code (`docs/adr/0010...
  single-snmp-engine.md`). Application code owns profiles, trust UI and the
  notification listener, not SNMP encoding.
- Credentials (communities, USM passphrases, TLS key passphrases) never go
  into logs, debug output, test fixtures, screenshots or commit content. The
  credential files are encrypted at rest; do not add a plaintext path.
- Every source file carries SPDX headers; `reuse lint` must pass.
- New behaviour needs a test in `tests/unit/`. Keep `-Werror` builds clean
  (`SNMPB_WARNINGS_AS_ERRORS=ON`).
- One logical change per commit.

## Commits

Follow `CONTRIBUTING.md`: one-line subject, imperative, area prefix
(`trap:`, `mib:`, `ui:`, `build:`, `packaging:`, ...), short enough to read
in `git log --oneline` (aim for 72 characters). Reasoning, measurements and
test results belong in the PR description, an ADR or `docs/`, not in the
commit subject. Older history has very long subjects; do not copy that style.

## Repo hygiene

- Committed content must be usable by any contributor. Do not reference
  personal paths (`~/...`), private notes, agent-internal reports or hosts
  that only one person can reach. If a measurement matters, put its result
  and method in `docs/`.
- No progress-tracker checklists or sprint notes in commits. Planning lives
  in `docs/adr/` (design of record) or the issue tracker.
- Plain text: no emoji or decorative symbols in code, comments or docs.
- English (US spelling) everywhere.
- Comments and docs describe the application, not the work process: no
  milestone labels, roadmap references or non-repository paths anywhere
  in committed content.

## Handing work over

Before stopping, leave the tree in a state the next person or agent can pick up:

- the build is green on at least one preset, or the failure is written down;
- open questions and partial work are recorded in `docs/adr/` or an
  issue, not only in a chat session;
- the working tree is clean or the WIP is on a named branch.
