# ADR 0008 — TLS transport per profile (RFC 6353 + TSM)

- Status: superseded (by ADR 0010: TLS rides net-snmp's TLS transport
  domain with TSM; the synchronous-only limit is gone - the TSM response
  carries the id the pending map keys on)
- Date: 2026-11-20

## Context

ADR 0006 decided that TLS is a per-profile transport and that the engine's
`TLSTM`/TSM implementation carries it. The TLS transport work implements
that decision. The work found that the 4.0.2 TLS client is not usable as
shipped: like the TCP
client before it, it can answer from the previous connection, it blocks the
caller, and its failures have no reason. TSM also exposes two correlation
defects that only appear with a real agent. The fixes are small library
patches, in the same spirit as ADR 0007 and with the same upstream intent.

## Decision

1. **Transport is UDP, TCP or TLS on the profile.** `transport=tls` selects
   `TlsAddress`; `Agent::Setup()` adds no new request path. A TLS profile
   forces SNMPv3 and disables the USM fields: the certificate is the identity
   (RFC 5591), not a USM user.
2. **The profile carries the certificate material**, all absolute paths:
   client certificate PEM, private key PEM (empty means the key is in the
   certificate file), optional key passphrase, trust store (CA file or hashed
   directory), TSM security name, expected server identity, minimum TLS
   version (1.2 default, 1.3 opt-in), the identity check switch and an
   optional pinned SHA-256 fingerprint. Local material is validated before a
   request: paths, PEM parsing, key/certificate match, validity window and
   trust-store loading.
3. **The trust store is explicit; there is no OS trust store.** An empty CA
   path is a profile error, not "use the system roots". A self-signed agent is
   trusted by putting its certificate in the trust store, and the optional
   fingerprint pin makes the check exact without disabling the identity check.
4. **One TLSTM mapping per address family**, installed by `Agent::ConfigureTls`
   and replaced through a small `Snmp` subclass when the profile's TLS
   settings change. `TlsTmSecurityCallback` maps a peer certificate to a
   security name (dNSName, rfc822Name, iPAddress, CN, fingerprint fallback)
   and enforces the optional pin.
5. **TSM has no engine-ID discovery.** When the profile's context engine ID
   is empty, SnmpB asks for `snmpEngineID.0` once with the RFC 5343
   localEngineID (the same request net-snmp's client sends), caches the answer
   per address:port and puts it on the request. A profile can still carry an
   explicit context engine ID.
6. **TLS requests use the engine's blocking calls in the application.** The
   asynchronous v3 path correlates a response through a msgID that net-snmp's
   TSM responses do not carry; patches 0003-0005 make the blocking path and
   the transport work, but the async path still depends on that correlation.
   The GUI therefore runs TLS requests synchronously and renders the reply
   through the same callback code. This is a deliberate, documented limit of
   this release, not a second transport implementation. The probe exercises
   the async path as well.
7. **DTLS stays out of scope**: 4.0.2 has no DTLS transport mapping.

## Rationale

- `TLSTM` already implements TLS records, TSM lifting, certificate
  verification and the RFC 6353 identity check. Writing that again would be a
  second TLS stack and a second CVE surface.
- The four library defects are real measurements, not theory:
  1. `send()` reused the first outbound session for a later target.
  2. `::connect()` and a silent handshake blocked for the kernel's SYN
     timeout; a reconnect after an agent restart wrote into a dead stream.
  3. TSM responses were rejected because the securityName of the sender
     cannot equal the local principal's name.
  4. net-snmp's TSM responses carry msgID 0, and the local engine ID was
     cached as the peer's engine ID, so the queue dropped otherwise valid
     responses.
- The patches are in the layer that owns the socket/message correlation;
  they benefit every snmp++ user and are upstream candidates.
- A blocked GUI during one TLS request is a visible cost, but a timed-out
  request is worse. The blocking path is the measured-working one; the async
  path is the next library fix.

## Consequences

- A build depends on `tools/snmppp-build.sh` applying patches 0001-0005.
- TLS profiles cannot use v1/v2c or a USM user; the dialog enforces this.
- Passing TLS needs a CA file/directory and a client certificate; a client
  without one fails at the handshake with the agent's alert (the reason is
  shown).
- The application keeps one TLS connection per address family; a changed
  target reconnects (patch 0002), and the engine-ID cache is per
  address:port in the running session.
- There is no peer engine ID to cache over TSM, and patch 0005 keeps the
  engine-ID table empty for it on purpose. A TSM response reports the
  *sender's* engine ID in `msgAuthoritativeEngineID` (RFC 5591 §3.1.1), and
  net-snmp echoes the requester's local one, so caching it would make the next
  request address its own engine. The peer's real engine ID belongs in the
  scoped PDU's `contextEngineID`, and 4.0.2 provides both halves of that:
  `Snmp::discover_engine_id_5343()` performs the RFC 5343 GET, and
  `Snmp::snmp_engine()` uses the *target's* engine ID as `contextEngineID`
  whenever the security model has no authoritative engine ID. A TSM caller
  that discovers for itself must therefore set the target's engine ID
  (`UTarget::set_engine_id`) and may leave the PDU's context unset. The
  application does both steps itself (it needs `authPriv` for VACM during
  discovery); the TLS probe used during this work now does the same,
  having previously relied on the cache entry patch 0005 correctly stopped
  writing.
- TCP/TLS notification reception remains blocked upstream, and
  DTLS remains unsupported.
- Reported upstream with the TLS probe used during this work as the reproduction.
