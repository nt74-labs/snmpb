# ADR 0004 — snmp++ 4.x with the select() event loop

- Status: superseded (by ADR 0010: net-snmp is the single engine; the
  snmp++ event-loop coupling its select() define guarded is gone with the
  library)
- Date: 2026-11-16

## Context

snmp++ 4.0.1 replaced libtomcrypt and libdes with OpenSSL as the only crypto
backend and fixed the installed CMake package (relocatable, exported include
directories, `OpenSSL::SSL` / `OpenSSL::Crypto` targets). 4.0.2 is the current
release.

Two things changed in a way that affects SnmpB:

1. **Event loop.** 4.x defaults to a `poll()`-based loop and reworks
   `CEvents` / `EventListHolder`. SnmpB drives the notify socket from Qt.
2. **API drift.** `receive_snmp_response()` gained `Address&`, `snmp_version&`
   and `OctetStr&` parameters (used by `app/discovery.cpp`).

The two historical SnmpB patches (separate IPv6 notify ports, `c64_to_ll`)
are no longer required and are not carried: notification reception now owns
its own sockets (`app/trapreceiver.h`), and `app/snmpcompat.h` handles both
flavours of `Counter64` at compile time. The only patch carried today is the
TCP client fix in ADR 0007.

## Decision

- Pin snmp++ 4.0.x, built statically, against OpenSSL 3.
- Define `SNMP_PP_NO_POLL_SYSCALL` for **both** the library and the application.
  The definition is attached to the `SnmpB::snmp++` interface target so the two
  cannot drift apart.
- Keep patches in `patches/snmp++/` only where no application-side adaptation
  exists, apply them with `tools/snmppp-build.sh` (pinned tarball, verified
  SHA-256), and treat each one as an upstream candidate. Today that is
  `0001-tcp-client-reconnect` only (ADR 0007).

## Consequences

- One crypto backend, no vendored crypto, CVE surface reduced.
- The event loop stays under Qt's control; no second poll loop competing for the
  same descriptors.
- The `receive_snmp_response` adaptation lives in `app/discovery.cpp` with a
  comment pointing at the signature change.
- If the patch is merged upstream, the patch set shrinks to nothing; if not, it
  is rebased at each snmp++ release (mechanical, one file plus its header).
