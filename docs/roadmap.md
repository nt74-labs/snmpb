# Roadmap — 2.1 "Transport, trust and traps"

- Status: proposed
- Date: 2026-11-20
- Scope: SNMP over TCP (RFC 3430), SNMP over TLS (RFC 6353 with TSM,
  RFC 5591), a working trap receiver, and the USM verification that precedes
  them.

This document is the plan of record for the next release. It records *what the
engine already implements* and *what we therefore do not write*, so that the
work stays in the application and not in a second SNMP stack.

## 1. The rule for this release

> Use the transport the engine ships. Write only the part no library can own:
> the profile model, the trust store UI and the notification listener.

Everything else in this document follows from that rule.

## 2. What snmp++ 4.0.2 already provides

SnmpB links snmp++ 4.0.2 (pinned, static, OpenSSL 3). That version is not the
3.x library with a version bump: 4.0.0 introduced a modular transport
architecture, and 4.0.2 is the release where it was made to actually work.

| Capability | Where it lives | State |
|---|---|---|
| Modular transport abstraction | `transport_mapping.h`, `Snmp::add_transport_mapping()` | shipped in 4.0.0 |
| UDP transport | `UdpTransportMapping`, existing `Snmp(status, UdpAddress)` | in use |
| TCP transport (RFC 3430) | `TcpTransportMapping`, `TcpAddress` | shipped in 4.0.0 |
| TLS transport (RFC 6353, TLSTM) | `TLSTM`, `TlsAddress` | shipped in 4.0.0 |
| Transport Security Model (RFC 5591) | `TSM`, `SNMP_SECURITY_MODEL_TSM` | shipped in 4.0.0 |
| Certificate → security-name mapping | `TlsTmSecurityCallback` (interface) | shipped; **no default implementation** |
| Server identity check (RFC 6353 §5.3.1) | `TLSTM::set_server_identity()`, `set_verify_server_identity()` | shipped |
| Minimum TLS version | `TLSTM::set_min_tls_version()` — TLS 1.2 default, 1.3 opt-in, older always disabled | shipped |
| TCP/TLS event-loop correctness | 4.0.2 changelog: poll loop with TCP/TLS, first-TLS-request timeout, `POLLHUP` handling | fixed in 4.0.2 |
| DTLS (RFC 6353 over UDP) | — | **not implemented** (`type_dtls` does not exist; headers call DTLSTM "in the future") |

Two properties of this design matter for us:

1. **The target address selects the transport.** `Snmp` keeps a set of
   transport mappings and picks the one whose type matches the address class in
   the target (`type_udp`, `type_tcp`, `type_tls`). "Transport per agent
   profile" therefore needs no new plumbing in the request path: `Setup()`
   builds a `UdpAddress`, `TcpAddress` or `TlsAddress` and the rest follows.
2. **TLS implies SNMPv3 with TSM, not USM.** The identity is the
   `tmSecurityName` derived from the peer certificate; USM users are not
   involved. A TLS profile is a certificate profile, and the agent needs a
   VACM entry for the mapped security name.

## 3. What we must write, because it does not exist

| Piece | Why it is ours | Size |
|---|---|---|
| `TlsTmSecurityCallback` implementation | the interface ships, the default does not | small (~100 lines) |
| Trust/profile UI (certificate, key, CA, expected identity) | no library can own this | medium |
| Trap receiver over TCP/TLS | snmp++'s notify queue is UDP-only (`CNotifyEventQueue` holds two UDP fds); there is no TCP listener | large |
| DTLS | not in snmp++ at all | research, not this release |

The third row is the one that decides scope. The fourth row removes DTLS from
2.1 entirely: writing a DTLS transport mapping and its TSM glue is a library
project, not an application feature.

## 4. How the reference product does it

iReasoning MIB Browser is the reference for this application, so its choices
were checked rather than guessed. Summary (sources in
`~/projects/agent-reports/2026-11-20-snmpb-transport-research.md`):

- **TCP: yes, since version 11 (2016).** *"Supports TCP transport layer in trap
  receiver, sender and SNMP operations."* Their SNMP API states the rule
  plainly: *"The agent must support SNMP over TCP before the SNMP manager can
  select TCP as the underlying transport protocol."*
- **Transport is a property of the endpoint, not a global preference.** The
  Trap Receiver dialog has Trap Port, Bind IP and **Transport** (UDP/TCP); the
  agent is configured through its own Advanced properties.
- **TLS/DTLS: no.** No release note, feature list or settings page in versions
  11–16 mentions TLS or DTLS. The only TLS in the product is SMTP transport
  security for trap forwarding.

Consequences for us:

1. For TCP, we are not inventing anything: the engine has the transport, and
   the reference product confirms the UX (per-profile transport, per-listener
   transport).
2. For TLS, the engine has the protocol and the reference product has nothing
   to copy. There is no existing trust-store UX in this product category to
   imitate, so we design a small one and say so.
3. Their trap receiver also has what ours lacks for storm handling: explicit
   Start/Stop, bind address, filtering by source and OID, and optional
   persistence. Start/Stop belongs in 2.1; a bind address too, if it fits our
   single-session model. Filtering and persistence do not.

## 5. Phases

Each phase ends with something verifiable, and no phase depends on an
unreleased library feature.

### Phase 0 — clean tree, recorded decisions (no code)

- Owner commit of the P2.6 operational work already in the tree.
- Commit this roadmap and `adr/0006-transport-and-tls.md`.
- Accuracy check: `adr/0004` describes a `patches/snmp++/` set that is not in
  the tree. Either the patches moved or the ADR is stale; resolve it so the
  build documentation is true.

**Done when:** `git status` is clean, and the ADR number set has no gaps in
meaning.

### Phase 1 — USM SHA-2 matrix (verification only, no code change)

The application already offers MD5, SHA-1, SHA-224, SHA-256, SHA-384 and
SHA-512 (`app/usmprofile.cpp`), and the binary links snmp++ 4.0.2. The README
claims RFC 7860 (SHA-2) support; `docs/architecture.md` still calls
interoperability untested.

Work: create users on the lab agent for each SHA-2 variant with AES-128 and
AES-256 (the distro build has `--enable-blumenthal-aes`), then run GET, WALK
and SET at `authNoPriv` and `authPriv`. Record a pass/fail matrix.

**Done when:** every cell has a measured result, and README/architecture agree
with it. If a cell fails, the failure is recorded and the claim is corrected —
not left as "should work".

### Phase 2 — trap receiver P0 (UDP)

The blocker: traps freeze the application. The notify path is the one place
where snmp++ calls back into application code, and today that callback lands on
the GUI thread: `Agent::TimerExpired()` pumps `SNMPProcessPendingEvents()` from
a 100 ms `QTimer`. (snmp++ 4.x also offers `start_poll_thread()`, which we do
not use; it would move callbacks onto a non-GUI thread and require marshalling.)
Diagnosis precedes patching; the current symptom description ("notify loop
spins, socket never drained") is not yet a cause.

Scope:

- find and fix the freeze (queue handling, re-entrancy, cross-thread widget
  access, or listener socket state — evidence decides, not preference);
- keep the existing 100 ms pump; do not start the M4/M5 `QSocketNotifier`
  refactor in this release;
- add **Start/Stop** to the trap receiver (iReasoning has one, and a receiver that
  cannot be restarted after a port conflict is a support ticket); implement it as
  unregister/re-register so the listening socket is actually re-created;
- a clear error when the port is already in use, naming the port;
- **bind address** only if it fits the session model: we run one `Snmp` object
  for queries and notifications, and its listen address is shared. If binding
  the receiver separately needs a second session, record that and defer it
  rather than half-do it.

**Done when** all of these hold on the lab box:

- 1 000 traps at ~50/s: list stays live, window stays draggable, RSS flat;
- v1 trap, v2c trap, v3 trap at `authNoPriv` and `authPriv`, and an INFORM that
  receives its response;
- a trap arriving during a walk is neither lost nor does it re-enter the walk;
- Stop then Start rebinds the port; starting on a busy port reports it.

### Phase 3 — TCP transport per profile (RFC 3430)

Scope:

- `Transport` in the agent profile: **UDP** (default) / **TCP**;
- `Setup()` builds `TcpAddress` when TCP is selected, `UdpAddress` otherwise —
  one branch, because the address type selects the mapping;
- a `TcpTransportMapping` registered on the session (client mode binds an
  ephemeral port);
- connection failures surface as errors: refused, reset, closed mid-response,
  timeout — never a request that never completes;
- the OID bar and result pane need no change: they already route through
  `Agent`.

**Done when:** GET, GETNEXT, GETBULK, WALK, TABLE and SET all succeed against a
net-snmp instance listening on `tcp:`, and a killed connection produces a clear
message within the configured timeout.

**Early spike, before the UI:** confirm TCP works under our `select()` event
loop. ADR 0004 pins `SNMP_PP_NO_POLL_SYSCALL`, while 4.0.2's TCP/TLS fixes are
described in terms of the poll loop. If select() is broken for TCP, the
decision to revisit is ADR 0004 (poll is now the default and fixed) — a
contained change, made once, with a measurement.

### Phase 4 — TLS transport (RFC 6353, TLSTM + TSM)

Scope:

- `Transport` gains **TLS**; selecting it forces SNMPv3 + TSM and disables the
  USM user fields (there is no USM user on a TLS session);
- profile fields: client certificate (PEM), private key (PEM, optional
  passphrase), trust store (CA file or directory), expected server identity
  (host name or address, default: the profile address), minimum TLS version
  (1.2 default, 1.3 opt-in);
- a `TlsTmSecurityCallback` implementation: map the peer certificate to a
  security name (SAN/CN first, fingerprint as fallback), reject an empty name;
- certificate and key paths go through the same absolute-path rules as MIB
  paths; private keys are referenced in place and never copied into the
  application data directory;
- failure messages that name the actual problem: untrusted issuer, expired or
  not-yet-valid certificate, identity mismatch, missing client certificate,
  rejected security name.

**Done when:** GET, WALK and SET succeed against net-snmp with `tlstcp:` and a
generated test CA; each failure mode above is reproduced deliberately and shows
its own message; a self-signed agent can be pinned by fingerprint without
disabling identity checking globally.

### Phase 5 — notifications over TCP and TLS (not promised in 2.1)

Sending a notification to a TCP or TLS receiver is cheap: `Snmp::trap()` takes a
target, and the target's address type selects the mapping.

Receiving is not: `CNotifyEventQueue` is UDP-only. A TCP/TLS trap listener means
our own accept loop over `TcpTransportMapping`/`TLSTM` in server mode, our own
framing (TLSTM frames by ASN.1 SEQUENCE length), our own peer bookkeeping, and
the same GUI marshalling that Phase 2 establishes.

This is where "iReasoning does it" is not an argument by itself: their stack is
their own. Scope it as a separate release, after Phase 2 has proven the notify
path and Phase 4 has proven TLSTM.

## 6. Out of scope for 2.1, with reasons

| Item | Why not |
|---|---|
| DTLS (RFC 6353/UDP) | absent from snmp++ 4.0.2; would be a transport mapping plus TSM glue written from scratch |
| SNMP over SSH (RFC 5592) | not an application concern in this codebase; agent-side toolkits only |
| AgentX / agent simulation | `adr/0002-no-agentpp.md`; unchanged |
| OS certificate stores (Keychain, CryptoAPI, NSS) | needs platform code; PEM files first, store integration later |
| VACM editor | valuable, unrelated to transport; a trap/TLS release should not grow a second feature |
| TCP/TLS trap receiver | Phase 5 |
| Trap filtering, severity, persistence, rule engine | iReasoning-grade trap management; Phase 2 fixes correctness, not workflow |

## 7. Test beds

The net-snmp installation on the lab host (`test-host`, 10.23.23.17,
net-snmp 5.9.4.pre2) was checked before this plan was written:

```
--with-openssl --enable-blumenthal-aes
--with-transports=TLSTCP DTLSUDP --with-security-modules=tsm
agentaddress udp:127.0.0.1:161          # current local instance, unchanged
```

So the agent side already speaks everything we need to test, and we do not
write a test agent. The separate lab agent (`snmp-test-01`, 10.23.23.19) has a
minimal install without `net-snmp-config`; it keeps serving the existing tests
and is not part of this plan.

Plan: run **additional snmpd instances on `test-host`** — where the application also
runs — on alternate ports with their own config and pidfile, rather than
changing the existing instance:

| Instance | Address | Used by |
|---|---|---|
| existing local | `udp:127.0.0.1:161` | untouched |
| tcp test | `tcp:127.0.0.1:1161` | Phase 3 |
| tls test | `tlstcp:127.0.0.1:1162` + generated CA | Phase 4 |
| trap sink | `udp:127.0.0.1:1163` | Phase 2 storm test |

TLS needs a throwaway PKI: one CA, one agent certificate with `iPAddress` and
`dNSName` SANs, one client certificate, and deliberately broken variants
(expired, wrong identity, unknown issuer) for the negative tests. That PKI
lives with the lab assets, not in the repository.

`snmpget`/`snmpwalk` from net-snmp are the independent client for cross-checking
our TLS listener in Phase 5, and `snmptrap` is the generator for Phase 2.

## 8. Packaging impact

None of the four phases adds a dependency:

- OpenSSL is already linked for USM, on every platform, including Windows and
  the AppImage;
- TLS adds no Qt module;
- certificates are files the user picks, so there is nothing to install.

The installers keep their current shape. The only packaging-adjacent decision is
whether the profile dialog offers "system trust store" as a trust-store choice;
2.1 says no, PEM file or directory only.

## 9. Risks

| Risk | Effect | Handling |
|---|---|---|
| TLSTM supports one outbound and one inbound TLS connection | parallel TLS profiles would contend | one session per target in 2.1; measure before designing pooling |
| `select()` loop vs 4.0.2's poll-oriented TCP/TLS fixes | TCP may not work under our build flags | Phase 3 spike first; revisit ADR 0004 once, with data |
| TSM needs a VACM entry per certificate-derived name | TLS test fails for a reason unrelated to our code | part of the test-bed setup, documented with the PKI |
| Trap fix turns into the M4/M5 session refactor | release slips | Phase 2 keeps the timer; the refactor stays a separate item |
| Scope creep from "traps like iReasoning" | 2.1 becomes a workflow release | filtering/severity/persistence explicitly listed as out |
| DTLS demand appears | cannot be met by configuration | stated up front: not in the library |

## 10. Definition of done for 2.1

- Every phase's acceptance list is demonstrated on the lab box, not asserted.
- `README.md`, `docs/architecture.md` and the built-in manual describe only what
  ships; no "planned" row is written as a feature.
- `docs/architecture.md`'s protocol table moves TCP and TLS from "no" to "yes"
  in the same commit that makes them true.
- Unit tests: address/transport selection for the profile, TLS callback mapping
  rules, and the existing seven suites still pass.
- Integration scripts live under `tests/tools/` and can be re-run against the
  lab without manual steps.
- No new dependency, no new installer.
