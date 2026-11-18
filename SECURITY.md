# Security policy

## Supported versions

| Version | Supported |
|---|---|
| 2.0.x | yes |
| 1.2.x and older | no |

## Reporting a vulnerability

Do **not** open a public issue. Send a report to the maintainer address listed in
`README.md` (or the project's private security contact) with:

- affected version and platform,
- steps to reproduce, ideally a capture or a crafted MIB file,
- impact assessment (crash, memory corruption, credential exposure).

You will get an acknowledgement within 7 days and a remediation plan within 30
days. Fixes are released before public disclosure; the report is credited unless
you ask otherwise.

## Dependency policy

SnmpB is a manager, so its attack surface is: MIB files, SNMP responses, and
trap/inform payloads — all attacker-influenced in a hostile network.

- Dependencies must be maintained upstream and shipped by major distributions.
- Vendored third-party source is not accepted (see `docs/adr/0001`, `0003`).
- A dependency with an unfixed, reachable vulnerability is either patched,
  replaced, or the affected feature is disabled and documented.

### Current status

| Component | State |
|---|---|
| Qt 6 | distro-maintained |
| OpenSSL 3 | sole crypto backend (snmp++ 4.0.1 dropped libtomcrypt/libdes) |
| snmp++ 4.0.2 | maintained by AGENT++; built from unpatched upstream source |
| net-snmp 5.9 | the default MIB compiler; actively maintained, distro-packaged |
| libsmi 0.5.0 | **legacy, not linked by default** (ADR 0001). Unmaintained since 2013 and affected by CVE-2026-111137 (out-of-bounds write in `smiValueAsString`). `SNMPB_WITH_LIBSMI` exists only to diff the two backends during the 2.0.0 cycle; when it is enabled, do not open untrusted MIB files in the editor on a privileged account |
| Qwt 6.3 | **removed** — only the unfinished graph tab used it |

## Hardening notes

- Running as root to bind port 162 is only needed for the trap receiver; prefer
  a high port and a redirect, or drop privileges after bind.
- SNMPv3 passwords are not stored in plain text; the USM profile keeps
  localised keys (RFC 3414).
