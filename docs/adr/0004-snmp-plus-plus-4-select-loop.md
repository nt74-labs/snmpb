# ADR 0004 — snmp++ 4.x with the select() event loop

- Status: accepted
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

The two SnmpB patches are still required: upstream does not provide
`notify_set_listen_port6`, `notify_get_listen_port6`, `get_notify_callback_fd`,
`set_notify_callback_fd`, `get_listen_address6` or `c64_to_ll`.

## Decision

- Pin snmp++ 4.0.x, built statically, against OpenSSL 3.
- Define `SNMP_PP_NO_POLL_SYSCALL` for **both** the library and the application.
  The definition is attached to the `SnmpB::snmp++` interface target so the two
  cannot drift apart.
- Keep the two patches in `patches/snmp++/`, rebased onto 4.0.2, and treat them
  as upstream candidates.

## Consequences

- One crypto backend, no vendored crypto, CVE surface reduced.
- The event loop stays under Qt's control; no second poll loop competing for the
  same descriptors.
- The `receive_snmp_response` adaptation lives in `app/discovery.cpp` with a
  comment pointing at the signature change.
- If the patches are merged upstream, the patch set shrinks to nothing; if not,
  they are rebased at each snmp++ release (mechanical, three hunks).
