# ADR 0003 — Licence is GPL-2.0-or-later

- Status: accepted
- Date: 2026-11-16

## Context

The source headers say "either version 2 of the License, or (at your option) any
later version", i.e. GPL-2.0-or-later. The repository only shipped `license.txt`
with the GPLv2 text, which reads as GPL-2.0-only, and no file carried an SPDX
identifier.

Since the Qt 6 port the application links:

- **Qt 6** — GPLv3 / LGPLv3 / commercial;
- **OpenSSL 3** — Apache-2.0;
- **net-snmp** — BSD-style (the single SNMP engine since ADR 0010).

(Qwt 6, LGPL-2.1, was linked until the unfinished graph tab was removed; it was
compatible too, so its removal does not change the outcome below.)

GPL-2.0-only is **incompatible** with both Apache-2.0 (OpenSSL 3) and
GPLv3/LGPLv3 (Qt 6). "or later" resolves this: the combined work is distributed
under GPLv3.

## Decision

- Declare the project as `GPL-2.0-or-later` in every file (`SPDX-License-Identifier`)
  and in `README.md` / packaging metadata.
- Ship `LICENSES/GPL-2.0-or-later.txt` for the project's own grant and the
  GPL-3.0 text as `packaging/licenses/GPL-3.0.txt`; the binary notices
  include it beside the Qt LGPL notice, as LGPL-3.0 section 4(b) requires.
  so that a recipient can comply whichever version they choose.
- Keep `LICENSE` as the human-readable licence file referenced by installers.
- MIB modules stay under their own terms (`LicenseRef-IETF-MIB`).

## Consequences

- Distributing binaries requires GPLv3 obligations to be met (source offer,
  no additional restrictions, anti-tivoization for user products). Since SnmpB
  is not embedded in a locked device, this is satisfied by the existing practice.
- Contributions must be GPL-2.0-or-later compatible; see `CONTRIBUTING.md`.
- Apache-2.0 code (e.g. SNMP4J) may be studied and, if ever copied, only in a
  work distributed under GPLv3 — never as GPL-2.0-only.
