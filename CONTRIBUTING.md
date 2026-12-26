# Contributing to SnmpB

## Before you start

- Bugs and feature requests: the project tracker (see `README.md`).
- Security issues: **not** the public tracker — follow `SECURITY.md`.
- Large changes: open an issue first, or an ADR under `docs/adr/`, so the design
  is agreed before code exists.

## Development setup

See `BUILDING.md`. The short version:

```bash
cmake --preset linux-debug && cmake --build --preset linux-debug && ctest --preset linux-debug
```

## Code style

- C++17, Qt 6 idioms. No `QRegExp`, no `QTextStream::endl`, no `qSort`.
- Prefer `QRegularExpression`, `std::sort`, `QStringLiteral`.
- Member naming follows the surrounding file — do not reformat files you are not
  changing.
- One logical change per commit.
- New code needs a test. The harness lives in `tests/`.
- Comments and docs describe the application, not the work process: no
  milestone labels, roadmap references or paths that exist only outside
  the repository. Compare with other SNMP tools in prose when it helps a
  design decision, but code comments should stand on their own.

## Licence headers

Every source file starts with:

```cpp
// SPDX-FileCopyrightText: <year> <holder>
// SPDX-License-Identifier: GPL-2.0-or-later
```

`reuse lint` must pass. New files: `reuse annotate --license GPL-2.0-or-later
--copyright "2026 SnmpB contributors" <file>`.

Do not paste code from proprietary tools. Dependencies must be under a licence
compatible with GPL-2.0-or-later (see `docs/adr/0003`).

## Commits

- One line, imperative, no trailing period: `mib: decode IMPLIED index suffixes`
- Reference the area: `fix:`, `feat:`, `build:`, `mib:`, `trap:`, `ui:`, `packaging:`, `docs:`. DCO sign-off is not required.

## Pull request checklist

- [ ] builds with the `ci-*` preset on at least one OS
- [ ] `ctest` passes; new behaviour has a test
- [ ] `reuse lint` passes
- [ ] no new compiler warnings (`SNMPB_WARNINGS_AS_ERRORS=ON`)
- [ ] user-visible change is in `CHANGELOG.md`
- [ ] architectural change has an ADR
- [ ] no vendored third-party source added

GitHub Actions runs the CI gates on pushes and pull requests; the internal
GitLab pipeline keeps the same gates except macOS. The release workflow runs
on `v*` tags and can also be dispatched by hand.

## Review

Changes that touch the protocol engine, packaging or the dependency set get a
second pass against `docs/architecture.md` and the ADRs. If a change makes an
ADR wrong, update the ADR in the same PR.
