# ADR 0006 — Transports are a profile property; TLS uses the engine's TLSTM/TSM

- Status: superseded (by ADR 0010: TLS/TSM now rides net-snmp's TLS
  transport domain directly; nothing of snmp++'s TLSTM remains)
- Date: 2026-11-20

## Context

SnmpB 2.0 is UDP-only. snmp++ 4.0.2, which the application already links,
contains a modular transport architecture with `TcpTransportMapping` (RFC 3430)
and `TLSTM` (RFC 6353) plus the Transport Security Model (RFC 5591). The
library selects a transport by the address type carried in the target, so
supporting another transport is a matter of constructing a different address
class, not of rewriting the request path.

At the same time, the reference product (iReasoning MIB Browser) supports TCP
per endpoint and trap listener but has no TLS at all in versions 11–16. There is
therefore no established UX to copy for TLS, and no reason to invent a transport
layer.

Two facts limit scope:

- `TLSTM` is TLS over TCP. DTLS is not implemented in snmp++ 4.0.2 (`type_dtls`
  does not exist; the headers describe DTLSTM as future work).
- the notification queue (`CNotifyEventQueue`) is UDP-only. Receiving traps over
  TCP or TLS needs a listener we write; sending to a TCP/TLS receiver does not.

## Decision

1. **Transport is a property of an agent profile**, not a global preference:
   UDP (default), TCP, TLS. The trap listener gets its own transport setting
   when a non-UDP listener exists (not in 2.1).
2. **Request/response traffic uses the engine's transport mappings.** We do not
   open sockets, frame messages or retry on our own for GET/GETNEXT/GETBULK/
   SET/WALK. `Setup()` chooses `UdpAddress`, `TcpAddress` or `TlsAddress`; the
   matching mapping is registered once on the session.
3. **TLS means SNMPv3 with TSM, not USM.** A TLS profile carries a certificate
   identity, not a USM user. The profile UI disables the USM fields when TLS is
   selected, and the agent needs a VACM entry for the certificate-derived
   security name.
4. **Trust model for the first release: files, with identity checking on.**
   - client certificate and private key: PEM paths, passphrase optional;
   - trust store: one CA bundle file or a hashed CA directory;
   - expected server identity: profile host name or address by default,
     overridable per profile;
   - `set_verify_server_identity(true)` stays the default. A self-signed agent
     is trusted by pinning it in the trust store, not by disabling the identity
     check globally.
5. **The security-name mapping is ours.** `TlsTmSecurityCallback` has no default
   implementation in the library; we implement SAN/CN mapping with a
   fingerprint fallback and reject an empty name, as RFC 6353 requires.
6. **Notification reception stays UDP in 2.1.** TCP/TLS trap reception is not
   only deferred: its server transports accept one inbound connection at a time,
   while a trap receiver needs one per sender. It is blocked on upstream
   multi-connection support; the listener-list design and the precedents are in
   the historical roadmap, Phase 5 (kept outside the repository).
7. **DTLS is out of scope** until the library provides a DTLS transport
   mapping. We do not write a second TLS stack.
8. **No forking or vendoring of snmp++ for transport work.** If a patch is
   unavoidable, it follows the existing patch discipline and is treated as an
   upstream candidate. One was unavoidable for TCP: ADR 0007 and
   `patches/snmp++/0001-tcp-client-reconnect.patch`.

## Rationale

- The engine is the only place where TCP framing, TLS record handling, TSM
  lifting and certificate verification are implemented correctly and kept
  current. A parallel implementation would be a second CVE surface for no
  feature.
- Address-type dispatch means the per-profile transport costs one branch in
  `Setup()` and one combo box, which is also exactly the reference product's
  model.
- TLS without identity verification is worse than no TLS: it protects against
  passive observers and nothing else. Making the pinned-fingerprint case an
  explicit, visible choice keeps the default honest.
- Deferring TCP/TLS trap reception keeps a large, unownable piece out of a
  release whose other phases are small.

## Consequences

- Update 2026-11-20: TCP shipped as a profile property. The session has one TCP
  connection per address family; patch 0001 (ADR 0007) makes it follow the
  selected target, bounds the connect and survives a peer restart. A TLS
  profile adds the TLSTM mapping the same way, one `Setup()` branch later.

- `AgentProfile` gains a transport field and the profile dialog a selector; the
  OID bar, query view and table view are unaffected because they already route
  through `Agent`.
- A TLS profile cannot also carry a USM user; validation rejects that
  combination instead of silently ignoring one of the two.
- The trap receiver keeps two code paths (UDP now, others later) rather than one
  generic path; accepted, because the generic path does not exist upstream. When
  a TCP/TLS listener does arrive, it is a **list of listeners** (transport,
  bind, port, certificate, accepted identities), which is the model `snmptrapd`,
  MG-SOFT Trap Ringer and SNMP4J all use.
- Documentation must state DTLS is unsupported rather than implying TLS implies
  both.
- Revisit this ADR when snmp++ ships a DTLS transport mapping, or when a TLS
  listener becomes a requirement; the decision to revisit is a scoping decision,
  not a rewrite.
