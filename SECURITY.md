# Security policy

## Supported versions

| Version | Supported |
|---|---|
| 2.0.x | yes |
| 1.2.x and older | no |

## Reporting a vulnerability

Do **not** open a public issue. Open a private security advisory on the
project's GitHub repository (`github.com/nt74/snmpb`, Security tab, "Report a
vulnerability") with:

- affected version and platform,
- steps to reproduce, ideally a capture or a crafted MIB file,
- impact assessment (crash, memory corruption, credential exposure).

You will get an acknowledgement within 7 days and a remediation plan within 30
days. Fixes are released before public disclosure; the report is credited unless
you ask otherwise.

## Dependency policy

SnmpB is a manager, so its attack surface is: MIB files, SNMP responses, and
trap/inform payloads — all attacker-influenced in a hostile network. The
Tools menu's agent simulator (opened explicitly, never at startup) binds
UDP/TCP/TLS listeners on all interfaces and answers requests from its
fixture view: it is a test instrument, not a service — do not leave it
running on an untrusted network, and expect anyone who can reach the
ports to be able to query it.

- Dependencies must be maintained upstream and shipped by major distributions.
- Vendored third-party source is not accepted (see `docs/adr/0001`, `0003`).
- A dependency with an unfixed, reachable vulnerability is either patched,
  replaced, or the affected feature is disabled and documented.

### Current status

| Component | State |
|---|---|
| Qt 6 | distro-maintained |
| OpenSSL 3 | sole crypto backend (snmp++ 4.0.1 dropped libtomcrypt/libdes) |
| snmp++ 4.0.2 | maintained by AGENT++; built from upstream source plus this project's audit patches (`patches/snmp++/`, each described in that directory's README) |
| net-snmp 5.9 | the MIB compiler and value renderer; actively maintained, distro-packaged |
| libsmi 0.5.0 | **removed** in 2.0.0 (ADR 0001). Unmaintained since 2013 and affected by CVE-2026-111137 (out-of-bounds write in `smiValueAsString`); no code path links it any more, so the CVE does not apply |
| Qwt 6.3 | **removed** — only the unfinished graph tab used it |

## Hardening notes

- Running as root to bind port 162 is only needed for the trap receiver; prefer
  a high port and a redirect, or drop privileges after bind.
- SNMPv3 passphrases are stored in the protected store: the operating
  system's credential store where one is available, otherwise an
  AES-256-GCM envelope readable only by the user's account. On a machine
  with **no** credential store at all the plaintext becomes the stored
  file (owner-only 0600) and the log says so once — the documented
  fallback, described on the manual's credentials page. The RFC 3414
  localized keys are derived in memory when a request is built and are
  never written to disk.
