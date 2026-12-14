# Roadmap — 2.1 "Transport, trust and traps"

- Status: superseded by `docs/adr/0010-single-snmp-engine.md` (implemented)
- Date: 2026-11-20

> This was the 2.1 plan of record for the snmp++-era architecture
> ("use the transport the engine ships"). ADR 0010 replaced the two stacks
> with a single net-snmp engine and is the design of record; sections that
> record already-shipped behaviour and the 2026-11-27 audit remain valid
> history. Neither the engine chapters nor the snmp++ pin describe the
> shipping code.
- Scope: SNMP over TCP (RFC 3430), SNMP over TLS (RFC 6353 with TSM,
  RFC 5591), a working trap receiver, and the USM verification that precedes
  them. Phases 6-8 — full-application correctness audit, resource audit, and
  the user manual — are release gates for 2.1; §12 is the full-repository
  audit of 2026-11-27 and gates the release tag; §11 is the 2.2 parity backlog.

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
| TCP transport (RFC 3430) | `TcpTransportMapping`, `TcpAddress` | shipped in 4.0.0; client defects fixed by patch 0001 (ADR 0007) |
| TLS transport (RFC 6353, TLSTM) | `TLSTM`, `TlsAddress` | shipped in 4.0.0; client fixed by patches 0002-0005 (ADR 0008) |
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
   The session registers one mapping per type and address family, so a TCP
   client owns one connection: patch 0001 makes that connection follow the
   current target instead of the first one it ever reached.
2. **TLS implies SNMPv3 with TSM, not USM.** The identity is the
   `tmSecurityName` derived from the peer certificate; USM users are not
   involved. A TLS profile is a certificate profile, and the agent needs a
   VACM entry for the mapped security name.

## 3. What we must write, because it does not exist

| Piece | Why it is ours | Size |
|---|---|---|
| `TlsTmSecurityCallback` implementation | the interface ships, the default does not | small (~100 lines) |
| Trust/profile UI (certificate, key, CA, expected identity) | no library can own this | medium |
| Trap receiver over TCP/TLS | the notify queue is UDP-only (`CNotifyEventQueue` holds two UDP fds), and the server-side transports accept one inbound connection at a time | blocked on upstream — Phase 5 |
| DTLS | not in snmp++ at all | research, not this release |

The third row is the one that decides scope: it is not just missing application
code, it is missing engine capability. The fourth row removes DTLS from 2.1
entirely: writing a DTLS transport mapping and its TSM glue is a library
project, not an application feature.

## 4. How the reference product does it

iReasoning MIB Browser is the reference for this application, so its choices
were checked rather than guessed. Summary (sources in
the 2026-11-20 transport research report):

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

Each phase ends with something verifiable. Phases 0–4 depend only on library
features that already ship; Phase 5 is explicitly gated on one that does not.

### Phase 0 — clean tree, recorded decisions (no code)

- Owner commit of the P2.6 operational work already in the tree.
- Commit this roadmap and `adr/0006-transport-and-tls.md`.
- ~~Accuracy check: `adr/0004` describes a `patches/snmp++/` set that is not in
  the tree.~~ Resolved 2026-11-20 with Phase 3: the historical patches are
  obsolete (the `Counter64` shim and the trap receiver replaced them), the only
  patch now is `patches/snmp++/0001-tcp-client-reconnect.patch`, and
  `tools/snmppp-build.sh` applies it reproducibly.

**Done when:** `git status` is clean, and the ADR number set has no gaps in
meaning.

### Phase 1 — USM SHA-2 matrix — **done 2026-11-20**

The application already offers MD5, SHA-1, SHA-224, SHA-256, SHA-384 and
SHA-512 (`app/usmprofile.cpp`), and the binary links snmp++ 4.0.2. The README
claims RFC 7860 (SHA-2) support; `docs/architecture.md` called interoperability
untested.

Work: 12 read-write users on the lab agent (`mat-*`, four SHA-2 protocols ×
authNoPriv/AES-128/AES-256), then GET, WALK and SET per cell from three clients:
net-snmp on the agent, `tests/tools/usm-matrix` through snmp++ 4.0.2 with the
application's build flags, and the application itself in the GUI.

**Result:** 36/36 cells pass through snmp++ and through net-snmp; the GUI was
driven end to end for SHA-512/AES-256. Negative controls make the result
meaningful: a wrong auth passphrase fails all 36, a wrong priv passphrase fails
exactly the 24 authPriv checks.

**Two defects came out of it**, which is why this phase was worth running as a
verification rather than a demo:

1. A v3 **REPORT** PDU was rendered as a query result — a wrong passphrase
   produced a row containing `usmStatsWrongDigests.0` instead of an error. Fixed
   in `Agent::AsyncCallback()` and `Agent::AsyncCallbackSet()`.
2. `usm_users.dat` is not hex: snmp++ encodes each byte as two characters of
   `0x40 + nibble`. A hand-edited file loads "successfully" with a mangled user
   name and then fails with `Unknown SecurityName`. `usm-matrix --check-users`
   now makes that visible.

Report: the 2026-11-20 USM SHA-2 matrix report.

### Phase 2 — trap receiver P0 (UDP) — **done 2026-11-20**

The blocker: traps froze the application at 100 % CPU. Diagnosis first, and it
was neither the GUI thread nor re-entrancy:

> In snmp++ 4.0.x the notify queue creates its own socket, but the only function
> that reads it — `receive_snmp_notification()` in `uxsnmp.cpp` — first looks the
> descriptor up among the session's **transport mappings** and returns
> `SNMP_CLASS_TL_FAILED` when it finds none. The notify socket is never one of
> them, so the datagram is never read; the socket stays readable, and
> `EventListHolder::SNMPProcessPendingEvents()` spins in `while (nfound > 0)`
> forever. The 4.0.2 changelog fixed the poll loop for the TCP/TLS mappings and
> left this path behind.

Measured with a 40-line program against 4.0.2 and with the library's own
`consoleExamples/receive_trap`: every tick reports `-22 Transport operation
failed` while `ss` keeps showing `Recv-Q 960`.

What was built (`app/trapreceiver.{h,cpp}`):

- one `UdpListener` per bound address (`TransportMapping` subclass: socket,
  bind, non-blocking, precise `errno` reporting), drained from a
  `QSocketNotifier`, at most 64 messages per activation;
- decoding still in the library: `SnmpMessage::load` + `unloadv3` through the
  session's `v3MP`, so USM authentication, privacy and the time window are the
  same code path the request engine uses;
- v1/v2c targets rebuilt as `CTarget`, v3 as `UTarget` with engine id, security
  name and model — the same objects `notify_register` used to hand over;
- **Start/Stop** as a checkable `Tools → Trap Receiver`, and a trap port change
  in Preferences now re-opens the sockets in place instead of asking for a
  restart. If a port is taken, the check mark reverts and the trap panel heading
  names the port and the reason;
- INFORM is answered from the receiving socket. `Snmp::response()` cannot do it:
  its `fd` argument is ignored in 4.0.x and the reply would leave from the
  session's own port, which the originator discards (measured: `snmpinform`
  timed out until the reply was sent through the listener);
- notifications that arrive but cannot be decoded (unknown USM user, wrong
  passphrase, undecodable packet) get a row of their own with the reason, and
  the trap content pane shows the full text — a silent drop is what makes "traps
  do not work" take an afternoon.

Two defects found on the way: the trap content pane had `columnCount 0` in
`mainw.ui`, so no binding had ever been displayed; and the trap port preference
was compared against keys nobody wrote (`trapport` instead of
`network/trapport4`), so the "restart needed" warning fired on the wrong cases.

**Measured on the lab box (2026-11-20):**

| Check | Result |
|---|---|
| 1 000 v2c traps at ~50/s | all 1 000 received (last row `#1000`, `sysName.0 = b1000`), list live throughout, RSS 63.6 → 65.8 MB, CPU ~55 % during the burst, 0 % after |
| v1 trap | row `coldStart.0.1`, `Trap(v1)`, `SNMPv1` |
| v2c trap | `Trap(v2)`, `SNMPv2c`, bindings in the content pane |
| v3 `authNoPriv` trap | `SNMPv3` (user `mat-sha512-none`) |
| v3 `authPriv` trap | `SNMPv3` (user `mat-sha512-aes256`) |
| v3 wrong passphrase / unknown user | rejected row, content pane: `SNMPv3: USM: Authentication failure` / `Unknown SecurityName` |
| INFORM | `snmpinform` exit 0 (reply from the listening socket) |
| 60 traps during a walk of `1.3.6.1.2.1` | walk finished (`293 request(s), 2927 object(s)`), all 60 logged, no re-entry, no gap in the notification numbering |
| Stop, then Start on a busy port | `reception disabled: Cannot listen on udp:162: the port is already in use by another process`, check mark reverted |
| port 162 → 1163 → 162 | re-bound each time, trap on 1163 received, no descriptor leak (fd 12/13 → 23/24) |

Deferred: a **bind address** per listener is not exposed. The receiver binds
`0.0.0.0`/`::` and that is all a UDP receiver needs; a per-interface choice
belongs with the TCP/TLS listener list in Phase 5, where "which addresses do I
accept notifications on" becomes a real question.

Also deferred, and now reachable for the first time: `TrapItem` keeps a
`new Vb(...)` copy per binding and never frees it (`app/trap.h`), so a long
session leaks a few hundred bytes per notification. It was theoretical while
reception was broken; it belongs in the trap-workflow phase rather than in this
correctness fix.

A `tests/unit/tst_trapreceiver.cpp` ctest now covers what the manual matrix
cannot: a real v2c datagram on a loopback socket must arrive with the right
version, varbind count and community, a garbage datagram must produce a
rejection, and a caller that passed no notify callback must not be crashed by a
notification.

Two upstream reports come out of this phase: the notify-socket defect above, and
`Snmp::send_raw_data()` ignoring the `fd` argument that `response()` passes it.

### Phase 3 — TCP transport per profile (RFC 3430) — **done 2026-11-20**

What shipped:

- `AgentProfile::Transport` — UDP (default) or TCP — persisted as
  `transport=udp|tcp`; a profile written before 2.1 reads as UDP;
- a Transport selector in `Tools → Agent Profiles → General`;
- `Agent::Setup()` builds `TcpAddress` or `UdpAddress`, so the address type
  selects the mapping; nothing in the query, table or walk path changed;
- `Agent::ConfigureTransport()` caps the TCP mapping's connect wait at the
  profile's timeout, and `main.cpp` ignores `SIGPIPE`;
- snmp++ patch `0001-tcp-client-reconnect` (ADR 0007) makes a changed target
  reconnect, a connect non-blocking and bounded, and a dead stream reusable on
  the next request.

The early spike answered its question: **select() is fine for TCP**. It also
found three stock 4.0.2 client defects that would have shipped as a wrong-agent
answer, a frozen window and a process death; those are what the patch fixes,
and ADR 0007 records why patching was preferred over a second transport layer.

Measured 2026-11-20 against net-snmp 5.9.4.pre2 on the lab SNMP agent (`tcp:161`), app on
the app on the lab host; the harness is `tests/tools/tcp-probe`:

| Check | Result |
|---|---|
| GET, GETNEXT, GETBULK, WALK (38 rows), SET through snmp++ | pass |
| GUI GET, v2c | `sysName.0 = the lab agent` |
| GUI GET, v3 authPriv (mat-sha512-aes256) | `sysName.0 = the lab agent` |
| GUI WALK `ifEntry`, v2c and v3 | 44 objects, 5 requests |
| GUI TABLE `ifEntry` | 2 rows, `Finished: 2 row(s)` |
| GUI SET to a TCP agent | request decoded, agent answered `wrongValue` for the empty value |
| TCP profile with no listener | "Could not send the GET request: SNMP++: Transport operation failed" — no answer from the previous agent |
| `snmpd` restarted mid-session | next GET recovered within the retry window |
| Transport read/write/persist in the profile dialog | TCP and UDP both written to `agents.ini` |
| Unit tests | 9/9 on Linux and macOS |

The profile dialog had two latent data-loss bugs that the click-through test
exposed, both fixed here: populating the page (including the new Transport
combo) ran the change slot and wrote the previous profile's values into the
selected one, and filling the USM user combo wrote the first user into
whichever profile was current when the dialog opened.

### Phase 4 — TLS transport (RFC 6353, TLSTM + TSM) — **done 2026-11-20**

What shipped:

- `Transport` gains **TLS**; selecting it forces SNMPv3 and disables the USM
  fields, because the certificate is the identity (RFC 5591);
- profile fields for the client certificate, private key (empty = combined
  PEM), passphrase, trust store (CA file or hashed directory), TSM security
  name, expected server identity, minimum TLS version (1.2 default/1.3
  opt-in), the identity check and an optional SHA-256 fingerprint pin;
- local validation before a request: absolute paths, PEM parsing, key and
  certificate match, validity window and trust-store loading;
- `TlsTmSecurityCallback` mapping a peer certificate to a security name and
  enforcing the pin;
- RFC 5343 engine-ID discovery when the profile has no context engine ID,
  cached per address:port;
- failure messages naming the cause: hostname mismatch, untrusted/expired
  issuer, a peer that requires a client certificate, a pinned-fingerprint
  mismatch, and connect failures.

The phase's laboratory found that Debian's net-snmp 5.9.4 TLS is pinned to
`TLSv1_method()` and caps `SSL_CTX_set_max_proto_version` at TLS 1.0, which
OpenSSL 3 on trixie no longer provides; the lab therefore runs a patched
net-snmp on `tlstcp:1161` (see the lab agent documentation). It also
found four snmp++ 4.0.2 client defects, carried as patches 0002-0005 and
recorded in ADR 0008:

1. a later TLS target was served by the first connection;
2. connect and a silent handshake blocked for the kernel's SYN timeout, and
   a dead stream was reused;
3. TSM responses could never match their request (sender vs local security
   name);
4. TSM's msgID 0 and local securityEngineID confused the response queue.

**Done when:** GET, WALK and SET succeed against net-snmp with `tlstcp:` and a
generated test CA; each failure mode shows its own message; a self-signed
agent can be pinned without disabling identity checking globally. Measured
2026-11-20 against the patched net-snmp on the lab SNMP agent, app on the lab host:

| Check | Result |
|---|---|
| GUI GET `sysName.0` over TLS | `tls-test` |
| GUI WALK `ifEntry` over TLS | 40 rows, 8 requests |
| GUI TABLE `ifEntry` over TLS | 2 rows |
| `tls-probe`: GET, GETNEXT, GETBULK, WALK (37 rows), SET | pass |
| `tls-probe`: same session, refused target | `Transport operation failed` + `connect failed: Connection refused` |
| Wrong expected identity | `server certificate rejected: hostname mismatch` |
| Wrong trust store | `server certificate rejected: self-signed certificate in certificate chain` |
| Wrong pinned fingerprint | `the server certificate does not match the pinned fingerprint` |
| No client certificate | peer alert; the connection closes and the reason is shown |
| Unit tests | 9/9 Linux and macOS |

Known limit: the application executes TLS/TSM requests through the engine's
blocking calls. The asynchronous v3 path still correlates the response by a
msgID that net-snmp's TSM responses do not carry; the transport and the
blocking path are proven, and fixing the async correlation is the next
library-side task. DTLS remains unsupported because 4.0.2 has no transport
for it.

Follow-up found while demonstrating the phase: the profile dialog had a third
latent defect. It could open on one profile while the page held another (menu
entry never named the profile, and `setCurrentItem()` on a tree that has never
been shown delivers no `currentItemChanged`), so an edit went to the profile
*the page* remembered rather than the highlighted one; and populating a page
blocked the signals of every descendant, which stops a `QLineEdit` from
repainting, so the name/address/port fields kept the previous profile's text.
Fixed 2026-11-20: the dialog populates explicitly from the profile the
application is using, only the widgets whose setters are connected are
blocked, and the protocol check boxes are applied without a round trip through
the manager (which also stops a cloned profile from overwriting its source).

### Phase 5 — notifications over TCP and TLS: design and a prerequisite

Sending a notification to a TCP or TLS receiver is cheap: `Snmp::trap()` takes a
target, and the target's address type selects the mapping.

Receiving is a different problem, and not because of the protocol. snmp++'s
server-side transports accept **one inbound connection at a time**:

> Like TLSTM, this class services at most one inbound connection at a time.
> — `tcp_transport_mapping.h`

> The current implementation is intentionally minimal: it maintains at most one
> outbound and one inbound TLS connection at a time.
> — `tls_transport_mapping.h`

A trap receiver is by definition multi-sender. MG-SOFT prices Trap Ringer by the
number of accepted notification sources (64 / 256 / 1024 / unlimited), which is
the product confirmation that each source is a connection. So the feature is not
"a checkbox next to the port field"; it is "N concurrent authenticated peers".

#### Precedents

| Product | Listener model | Sender trust |
|---|---|---|
| net-snmp `snmptrapd` | `snmpTrapdAddr udp:162,tcp:162,tlstcp:10162,dtlsudp:10162` — a list of addresses, each with a transport specifier | `trustCert` / `peerCert` fingerprints, `certSecName <hash> <fp> --sn <name>`, then `authUser … -s tsm <name>` |
| MG-SOFT Trap Ringer | Preferences → **Ports**: a list of listeners, each UDP/TCP/TLS/DTLS with its own X.509 material; receiver runs as a service, GUI is a client | per-listener certificate configuration |
| SNMP4J | `TLSTM` transport mapping + `DefaultTlsTmSecurityCallback` holding accepted fingerprints; `CertifiedTarget` carries server **and** client fingerprint | fingerprint lists, optional CA |
| iReasoning | one receiver with a **Transport** field (UDP/TCP); no TLS | none |
| DataMiner | UDP traps, SNMPv1/v2/v3 USM; TLS in the product is for element connections, not SNMP | USM only |
| Lawo VSM (vSNMP) | SNMPv1/v2c only, UDP 161/162; TLS in VSM belongs to other APIs | none (no v3 either) |
| Cisco IOS-XE / Arista EOS | `snmp-server host` over UDP, v1/v2c/v3; no SNMP-over-TLS notifications | USM only |

All three products that actually do it converge on the same shape: **a list of
listeners**, not a global transport mode, and **a certificate-to-name mapping**
as the trust model.

#### What the specifications require

- The receiver MUST request and expect a client certificate and MUST NOT accept
  SNMP messages before it has been authenticated (RFC 6353 §5.3.2). There is no
  anonymous TLS trap reception; a sender without a certificate cannot deliver.
- Identity is derived by mapping subjectAltName/CN, or a certificate fingerprint,
  to a `tmSecurityName`; deployments SHOULD use SAN (RFC 6353 §4.1.1).
- One certificate per listener unless SNI is used; otherwise "one port per
  principal" (RFC 6353 §8.2). A desktop tool should take the simple branch.
- TLS 1.2 is the floor; 1.3 is covered by RFC 9456; TLS 1.0/1.1 are prohibited
  by RFC 8996.
- Sessions are connection-oriented and can go stale. RFC 6353 §8.1 asks for
  graceful close and a heartbeat; field reports show senders failing to recover
  when the receiver restarts (net-snmp-users, 2019), so reconnect handling is
  part of the feature, not a polish item.

#### Design, if it proceeds

1. The trap receiver becomes a **list of listeners**:
   `{transport, bind address, port, certificate, key, accepted identities}`.
   Defaults: `udp:162`, `tcp:162` (no IANA port exists for trap-over-TCP;
   162 is what iReasoning uses), `tls:10162` (IANA `snmptls-trap`, RFC 6353 §10).
2. A TLS listener requires a client certificate. Accepted identities are a
   per-listener table (SAN/CN, fingerprint as fallback), reusing the same
   callback used for outbound TLS in Phase 4.
3. One certificate per listener in the first version; multiple principals mean
   multiple ports, documented rather than hidden behind SNI.
4. Connection state per peer: accept, idle timeout, close, reconnect. The trap
   row gains transport, peer address and certificate identity, because none of
   them is in the PDU.
5. Framing by ASN.1 SEQUENCE length, which is what TLSTM already does.
6. TCP listeners have the same one-connection limit, so this prerequisite is not
   TLS-specific.

#### Prerequisite and options

| Option | Assessment |
|---|---|
| (a) Upstream multi-connection server support in `TcpTransportMapping` / `TLSTM` | Preferred, and smaller than it sounds: both already bind, listen and expose the listening socket (`TLSTM::open_listen()`, `tls_transport_mapping.h:198-209`), so what is missing is an accept loop plus per-connection framing state, not a transport. It is the same "do not write a second stack" rule that governs Phase 3–4 |
| (b) Our own accept loop plus OpenSSL, reusing only the framing rules | The "invent the wheel" branch; justified only if (a) is refused, and then it is a project, not a phase |
| (c) One listener per sender | Rejected: the number of senders is not known in advance |

Recommendation: confirm (a) upstream, and keep Phase 5 out of 2.1. The user
value in this release is Phase 4 — TLS to the agents you poll — not TLS trap
reception, which even the large NMS products above do not implement.

**Acceptance criteria, if it is scheduled later:** three concurrent senders on
one TLS listener; a sender without a certificate rejected with a stated reason;
an unknown identity rejected; receiver restart followed by sender reconnect
without restarting the agent; 200 notifications/s for 60 s with a flat RSS; every
row showing transport, peer address and certificate identity.

### Phase 6 — application-wide correctness audit — **done 2026-11-20**

Phase 1-4 each proved one feature. This phase asks the opposite question: what
does the whole application do when it is used badly? The profile dialog's three
latent defects (Phase 3, Phase 4 follow-up) are the argument — every one of them
survived a "the feature works" demonstration and only fell out of driving the
dialog like a user.

Work:

- a sanitizer build (`-fsanitize=address,undefined,leak`, Linux debug) that runs
  the unit suite and every `tests/tools/` harness;
- `SNMPB_WARNINGS_AS_ERRORS=ON` clean on all three platforms, no exceptions;
- every dialog driven keyboard-only (Tab order, mnemonics, default button,
  Escape), because that is how the profile bug was invisible to click-tests;
- every error path exercised and its message reviewed for cause and remedy: no
  agent, wrong community, refused TLS, missing client certificate, wrong CA,
  pinned-fingerprint mismatch, busy trap port, MIB with a syntax error,
  unwritable log;
- the authentication failures distinguished by cause rather than by timeout:
  the USM/TSM counters (`usmStatsWrongDigests`, `NotInTimeWindows`,
  `UnknownUserNames`, `UnknownEngineIDs`, TSM counters) are read and shown, so
  "wrong key" and "wrong user" stop looking identical (api audit §4.4);
- `tools/audit-ui.py` as the static gate, plus the dynamic pass above.

Status 2026-11-20 — the two mechanical gates exist and both earned their keep:

```bash
cmake -S . -B build/linux-asan -DCMAKE_BUILD_TYPE=Debug \
      -DSNMPB_SANITIZER=address -DSNMPB_WARNINGS_AS_ERRORS=ON
LSAN_OPTIONS=suppressions=tests/lsan.supp ctest --test-dir build/linux-asan
python3 tools/audit-ui.py
DISPLAY=:99 SNMPB_BIN=/opt/snmpb-test/bin/snmpb tools/keyboard-audit.py
```

`-Werror` found an implicit fall-through in `Agent::RenderValue()`'s historical
syntax chain and a glibc-only `%m` in the "unable to drop root privileges"
message — on macOS/BSD that printed a literal `%m` instead of the reason. The
leak check produced the exit-time inventory for Phase 7: `Snmpb`, `Agent`,
`Preferences`, `Discovery`, `DiscoveryThread` and `EventListHolder` have no
destructors, so their object graph (and the snmp++ session inside `Agent`) is
still allocated when `main()` returns; `tests/lsan.supp` suppresses only
net-snmp's process-lifetime MIB tree. Unit suite 9/9, `usm-matrix` 48/48 and
`tls-probe` clean, all under ASan+LSan; `SNMPB_WARNINGS_AS_ERRORS=ON` clean on
Linux (GCC 14) and macOS (clang); `audit-ui.py` clean (it no longer reports a
word-wrapped hint label as a field label missing a buddy).

The keyboard pass is a script now, not a checklist: `tools/keyboard-audit.py`
opens each dialog from the keyboard, walks it with Tab, closes it with Escape
and diffs the focus stops against the form. All eight dialogs pass; the first
run's three failures were the harness's own blind spots (dialogs parented to
the editor return focus there, and two code-built dialogs had unnamed widgets so
the trace could not identify a single stop) — both fixed, see
`docs/keyboard-audit.md`. The one thing Tab cannot do is change an exclusive
radio group on this platform, so every such group now carries mnemonics
(`Alt+C`/`Alt+U` in the import dialog, `Alt+1`/`Alt+2`/`Alt+3` for the
protocol).

The error-path pass is written down once in `docs/error-catalogue.md`: each
message with its surface, cause and remedy, measured against the lab agent.
Reviewing them changed five besides the wording — a failed table read reported
`Finished: 0 row(s)` instead of the rejection, the boot-counter messages printed
snmp++ status numbers (and the v3MP message had lost its `%1`), the settings
check looked at the file rather than the directory it is written through and
never said what would be lost, every TLS engine-ID failure gave the "enter the
engine ID" advice even when the connection never came up (and, once fixed,
would have blamed the connection for a plain timeout), and the editor printed
an empty tag as `[]` on every compiler line. The v3 REPORT
handling now covers the table path too, which closes the deferred item from the
Phase 1 audit.

**Done when:** no sanitizer report across the suite and the harnesses; the static
audit passes; every dialog is operable without a mouse; the error catalogue is
written down once (manual, Phase 8) instead of being paraphrased per dialog.

Two dialogs are still outside the keyboard script, with reasons: the row
inspector needs a result row to exist, and the Set dialog needs an OID and has
no menu shortcut (the value-editor defect, §11 item 15). Both are cheap to add
when the manual screenshots are generated; neither is a 2.1 blocker.

One behaviour was added after the phase was otherwise closed, prompted by the
owner asking whether an impossible walk is detected. It was not: a walk of a
scalar's instance or of one table cell returned an empty table, because GETNEXT
leaves such a subtree on the first response. Both walk paths now answer with a
GET in that case and say so, and a walk of an OID the agent has nothing under
names the agent's next object instead of reporting zero rows. Measured on the
lab: `sysName.0` → one row + the note; `1.3.6.1.4.1.99999` → the next-object
sentence; `ifTable` unchanged at 44 objects. A v1 walk needs no special case —
measured at 45 requests for 44 objects, because the library degrades GETBULK to
GETNEXT for a v1 target.

### Phase 7 — resource and lifecycle audit — **done 2026-11-24**

Correctness under load is a different question from correctness of a request.
Measured scenarios, same script on the lab box, app on the lab host:

| Scenario | Watch |
|---|---|
| idle 10 min, trap receiver on | RSS, CPU %, threads, FDs, swap |
| 1 000 v2c traps at ~50/s | RSS slope, list growth, CPU during and after |
| walk of `1.3.6.1.2.1` twice | result model, RSS after clearing |
| MIB library reload x10 | parsed-tree cache, RSS, load time |
| profile dialog open/close x100 | dialog objects, FDs, RSS |
| 50 TLS reconnects + 10 agent restarts | socket leak, engine-ID cache growth |

Progress (2026-11-23): the exit-time leak inventory is **gone**. Every class
the first sanitizer run named now destroys what it owns, verified by running
the real application under ASan+LSan with an automated clean exit:

- `Agent` owns the session graph (`SnmpbSession`, `TrapReceiver`, `v3MP`,
  the varbinds `Ui`), and releases the snmp++ log singleton *before* the
  session teardown — the sessions log while they die (`USM::~USM`), and the
  Log widget is already gone at that point (found as a SEGV under ASan;
  after `DefaultLog::cleanup()` snmp++ falls back to its stdout logger).
- `Discovery` stops and joins its `DiscoveryThread` before the thread's
  session object is freed; `DiscoveryThread` deletes its own session and
  no longer dereferences an uninitialised pointer when no transport is
  enabled.
- `AgentProfileManager`/`USMProfileManager` delete their profiles in the
  destructor body — deliberately *before* the member dialog dies, whose
  tree owns the profile rows.
- `Preferences` deletes its form `Ui`; `Snmpb` tears down in dependency
  order (discovery thread, then Agent) and runs the SDK-mandated
  `DefaultLog::cleanup()`. snmp++ 4.0.2 has no global socket shutdown —
  `~Snmp` closes the transport sockets per session — so none is faked.
- `TrapItem` frees the `Vb` copies it made at arrival time; the trap log
  keeps the newest 10 000 notifications and drops the oldest.
- `main()` gained an `SNMPB_AUTO_QUIT_MS` hook (same pattern as
  `SNMPB_FOCUS_TRACE`): an automated run can exit through the normal path,
  which is what makes the leak check reproducible headlessly.

Measured with the final ASan binary: exit report = **0 direct leaks**; the
residual 1 214 B in 12 allocations are indirect, reachable only through the
suppressed net-snmp process-lifetime state (Qt runtime internals). 18/18
suites pass under ASan+LSan.

Resource table (lab box, debug build; debug logging on where noted):

| Scenario | Result |
|---|---|
| idle ~5 min, polls on, debug on | RSS flat ~97.7 MB (+12 kB/min tail), CPU 0.7–0.9 %, threads/FDs constant |
| 1 000 v2c traps at ~50/s | RSS +1.5 MB during, flat 30 s after; FDs constant; Recv-Q drained |
| MIB library reload x10 (F5) | plateau ~109.7 MB after warm-up, +4 kB over the last five, ~1.1 s per reload, FDs constant |
| walk of `1.3.6.1.2.1` x2 (v1) | 2 908 request(s)/2 907 object(s) each, matching `snmpwalk -v1` (2 908 rows); RSS 113.1 → 114.3 MB between the walks; after clearing (1-row GET) the model frees and RSS settles ~113.3 MB — ~15 MB above idle is the allocator retaining the freed pages plus the name caches the walk filled, not a leak; FDs constant |
| agent-profile dialog open/close x100 | RSS flat (±4 kB per 50 cycles); FDs +4 and threads +4 once, at first use — Qt's global thread pool spinning up, parked and constant for the remaining 75 cycles; no per-dialog growth |
| 50 TLS reconnects (connection killed client-side before each GET) | FDs constant (24), threads constant (4); with debug logging off RSS is exactly flat over 20 further cycles — the ~15 kB/cycle drift seen with debug on is the Log tab's block churn, not the reconnect path |
| 10 agent restarts (snmpd-tls restarted, client GETs between) | every restart recovered: connection re-established, v3 time window resynchronised (engine boots increments); RSS flat (+40 kB over 10 restarts), FDs constant |

**The TLS row found and fixed a real defect.** snmp++ keeps a failed stream
connection in its transport mapping: one dropped TLS connection ended TLS for
the rest of the session (every later GET failed with the same named error,
and re-selecting the profile did not help because `ConfigureTls`
short-circuits on unchanged settings). The fix (`Agent::NoteTransportFailure`,
called at every send/response transport-failure site): drop the dead TLS
mappings and clear `tls_configured`, so the *next* request rebuilds them and
reconnects. Behaviour now: the GET that discovers the dead connection reports
the cause ("Could not send the GET request: SNMP++: Transport operation
failed — TLS write failed: …Software caused connection abort"), the next GET
reconnects on a new TCP connection and succeeds. Verified live for the
50-reconnect and 10-restart rows.

One interplay worth recording: when the connection is killed abruptly from
the client side (`ss -K`, RST), the *first* reconnect attempt can also fail
with the named transport error and the one after that succeeds — a perfect
alternation in the measurement. Agent restarts (clean close by the peer)
recover within one GET pair. The remaining suspect is the lab agent's TLS
accept path right after an RST; nothing in the client blocks recovery, so
this is recorded rather than chased further.

Also recorded (config lines, manual troubleshooting page when Phase 8 lands):

- `USM::set_max_discovered_engine_ids(1024)` — the USM time table's entries
  created by *unauthenticated* engine discovery are capped at 1 024 instead
  of the library default 50 000 (CWE-770; entries of engines that sent an
  authenticated message are never evicted). 
- The v3MP engine-ID table has the same kind of knob
  (`v3MP::EngineIdTable::set_cache_size_limit`), but in snmp++ 4.0.2 its
  member is private and only `add_to_engine_id_table()` is exposed, so the
  app cannot set it — the 50 000 default stands; upstream note, not
  app-fixable.
- The MIB editor's undo history is bounded by **clear-on-save**:
  `AfterSave()` calls `QTextDocument::clearUndoRedoStacks()`, so the stack
  covers exactly the edits since the last save and cannot grow with session
  age. QTextDocument has no depth setting; redo of pre-save edits is the
  accepted trade.

One walk anomaly was seen once and not again: a walk stopped "cleanly"
(`Finished: 349 request(s), 348 object(s)`) mid-tree while the GUI session
was recovering from the input wedge and polls were running; two consecutive
full walks afterwards completed 2 907/2 907 objects each. Not reproducible;
if it reappears, the suspect is a poll response interleaving with the walk's
async reissue chain on the shared session.
Snmp++'s OpenSSL legacy provider is now unloaded in `main()` after the sessions
are destroyed; keep it in the sanitizer run's scope so a reintroduced leak shows
up there.

**Done when:** a baseline table exists for each scenario (RSS, FDs, threads,
swap, idle CPU), RSS is flat after warm-up within ±5 %, no descriptor grows over
a run, swap stays at zero, and the leak path is gone rather than documented.

### Phase 7A — code-audit remediation: memory safety, Windows 11, CI (2026-11-24)

Source: the 2026-11-24 code-audit report. Method, so
the numbers below are reproducible: a strict rebuild (0 errors, 12 deprecation
+ 30 extra-strict warnings), two automated sweeps, then hand verification of
every claim — three sweep claims did not survive verification and are marked
do-not-action in the report. The audit was commissioned against the goal the
release set itself: industry-standard code on Windows 11, Linux and macOS.
It found the application above average for a Qt desktop application and not
yet at that bar, for three reasons: six memory/threading defects, two Windows
build blockers, and a warning gate that would pass CI green with the
deprecations still present (and no CI to pass in the first place).

The ordering rule for this phase: **Phase 8 is written last and must not
document behaviour the code cannot guarantee.** The discovery path carries
three of the original six defects and has no test at all; it is fixed first.
(The second audit sweep — the deprecated-API scan, completed later on
2026-11-24 — added A7–A10. The live-safety fixes cover A1 through A10
and B2 in full, and since 2026-11-25 the scripted acceptance rows are
automated and green against the audit baseline — Phase 7A is closed.)

#### A. Memory safety and threading — lands before Phase 8

Status 2026-11-24 (evening): **A1, A2, A3, the pointer-initialisation half of
A5, A6, A7 and A9 are fixed** and the new binary is deployed on the lab
(18/18 suites on macOS and the lab host; the new binary serves GETs on the wire,
measured with tcpdump on the lab SNMP agent). A3 was proven with an A/B run under ASan:
with the fix reverted, a single failed TLS GET against a closed port reports
`Direct leak of 288 byte(s) … Agent::SetupForProfile (agent.cpp:748)`; with
the fix, the report returns to the exact pre-fix baseline (1210 B indirect,
zero direct). A7 and A9 are code-verified and lab-regression-clean; their
scripted ASan acceptance rows (dialog-close-then-reload, root-equals-instance)
are still to be automated. **A8 and A10 remain open.**

Update 2026-11-25: **A4 is fixed and verified.** The discovery thread now
touches nothing but its own snapshot: every widget and profile value is read
on the GUI thread before `start()`, the snmp++ session is constructed and
destroyed inside `run()`, and `aborting` is a `std::atomic<bool>`; the
signals stay queued. Acceptance was a TSan A/B drive on the lab host — the same
scripted scan with a mid-scan Abort click, no suppressions: the pre-A4
build reports the race (read of the 1-byte flag by the worker in
`DiscoverySnmp::discover()`, `discovery.cpp:470`, against the GUI-thread
write in `DiscoveryThread::Abort()`, `discovery.cpp:284`; 35 warnings, the
other 34 the app-independent Qt-DBus teardown family), and the A4 build,
driven through the identical clicks, reports **zero discovery-code frames**
(34 warnings, DBus family only). The A4 binary is deployed on the lab
(`/opt/snmpb-test/bin`, md5 `408fff1624e2b8e4e3a12faed0808280`, 18/18
suites) and its GET path re-verified on the wire: `GetRequest
.1.3.6.1.2.1.1.5.0` answered `GetResponse …="the lab agent"` by the lab SNMP agent,
request and response both captured.

**A8 and A10 are fixed the same day.** A8: the four Latin-1→UTF-8 sites —
the agent and USM profile tree items, the `agent.cpp` profile-lookup
ternary, the varbind dialog's window title — plus the profile-combo
`findText` in the same function, which the audit's location list missed
but its rule ("the values are already `QString`") covers, now pass the
`QString` through unchanged: a profile name with any non-ASCII character
no longer corrupts on display, lookup or selection. A10: the MIB tree's
Find-Next seed is a `QPersistentModelIndex` and `Populate()` re-seeds it
after every rebuild, so a MIB reload makes the search start from the top
instead of resuming from a dangling index. Both verified by rebuild —
18/18 suites on macOS and the lab host, and every touched file compiles clean
under the `-Werror` audit tier (that tier stays red on its own
pre-existing finding, `pollpanel.cpp:284`'s dead `m_editMode` — dead-code
work, not this slice). The scripted acceptance rows (a non-ASCII profile
round-trip, reload-then-Find-Next) join the A7/A9 automation queue.

**A5 is closed the same day — the ownership half.** `Setup()` and
`SetupForProfile()` no longer write through raw `SnmpTarget**`/`Pdu**`
out-parameters: they fill an `Agent::Request` holder whose two members are
`std::unique_ptr`s (snmp++ types are not QObjects — no `deleteLater`, no
parenting). Inside `SetupForProfile` the locals own both objects until
success and move them into the caller's handle at the end, so every
failure path — including the old TLS-context branch that once leaked a
`UTarget` (A3's defect) — frees by construction, and `SingleGet` takes the
request as a by-value sink. All ten owning call sites (the seven the audit
listed plus the two poll paths and `WalkTls`) are converted; the ~20
paired manual deletes are gone, net −41 lines. Verified by rebuild —
18/18 suites on macOS and the lab host, `agent.cpp` clean under the `-Werror`
tier — and the request path re-proven on the wire with the new binary
(`/opt/snmpb-test/bin`, md5 `29dd837776ed22c9f9117b8aff3ffbec`):
`GetRequest .1.3.6.1.2.1.1.5.0` answered `GetResponse …="the lab agent"`
by the lab SNMP agent, one request out, one response in.

**The scripted acceptance rows are automated the same day — Phase 7A is
closed.** `tests/tools/` carries the four drivers plus an A/B runner
(`acceptance-run-all.sh <baseline> <head>`): every row is driven
vision-free against the audit baseline `fb835f4` (built with
`-fsanitize=address` at `/root/snmpb-base`) and against HEAD (the
`ci-linux-asan` build), and each must behave as expected on both sides.
Measured 2026-11-25, all rows green. **A7**: baseline dies on the
reload with `heap-use-after-free WRITE` in `BasicMibView::SetDirty()`
(the loader walking the dialog's freed view; the free stack names
`~MibSelection`), HEAD survives. **A9**: a stateful echo responder
(`snmp-echo-responder.py`, 127.0.0.1:1161) answers the instance walk's
first GETNEXT with the table root itself; baseline dies with
`heap-buffer-overflow READ` at `agent.cpp:3193` (the audit's exact
line), HEAD walks through with the designed two-request exchange.
**A10**: baseline SEGVs on the first F3 after a reload inside
`BasicMibView::Find` (the stale `QModelIndex` deref), HEAD re-finds
the same first match across three reload+F3 cycles (pixel-hash
identical). **A8**: a GUI-created fixture profile `Agént-Ω` round-trips
through the settings (the ini carries the clean name); the pre-fix
manager renders it as replacement glyphs — the runner localizes the
render difference to exactly the non-ASCII row's band and OCR reads
the baseline band as `Ag@nt-?` against the head's true glyphs — every
ASCII row is pixel-identical between builds. The oracle lessons are
baked into the scripts: window-relative clicks go through xwininfo
(xdotool's geometry reports the WM frame), context menus need one more
Down than their item count (nothing is pre-highlighted, disabled items
are skipped), keyboard-opened menubar menus pre-highlight their first
entry, and pixel hashes must be raw RGB (ImageMagick stamps PNG
metadata with a creation time — file hashes never stabilize).

The rows:

| # | Defect | Location | Fix | Verified by |
|---|---|---|---|---|
| A1 | Stack buffer overflow: `strcpy` of an unbounded, agent-supplied `sysAddress` into `char buf[52]`, then `strtok` three times against the same buffer | `discovery.cpp:646-652` | split on `/` with `QString::split`; `strcpy`/`strtok` gone | new `tst_discovery` feeds a 200-character address row, run under ASan |
| A2 | Null dereference: `snmp->aborting` with `snmp` null when both IP families are disabled — `~Discovery` calls `Abort()` before `wait()` | `discovery.cpp:277-280` | guard on `snmp` and on the session status | exit with both families disabled and a scan in flight |
| A3 | `UTarget` leak: `*t` assigned before the TLS-context check, only `pdu` deleted on failure; the seven interactive callers `return` bare, the poll path already frees correctly | `agent.cpp:776` (delete at 780), callers at 2224/2323/2378/2433/2492/2591/3126 | free the target in the failing branch — then superseded by A5, which makes the leak class impossible | new `tst_agent_tls` counts allocations across a failed TLS setup under LSan |
| A4 | GUI widgets and the profile manager read from the `DiscoveryThread::run()` worker thread (Qt rule: UB); the snmp++ session is built on the GUI thread and used on the worker; `aborting` is an unguarded `bool` | `discovery.cpp:487-590` | read every GUI value before `start()`, build the session inside `run()`, `std::atomic<bool>` for `aborting`; the signals stay queued | TSan A/B drive (2026-11-25): the pre-A4 build reports the race — worker read at `discovery.cpp:470` vs GUI write in `DiscoveryThread::Abort()` (`:284`) — and the A4 build, same clicks, reports none; both catalogs otherwise Qt-DBus teardown noise only |
| A5 | Seven uninitialised `SnmpTarget *target; Pdu *pdu;` pairs, ~40 manual `new`/`delete` sites — any future early `return` is a leak | `agent.cpp` ×7 sites | fixed 2026-11-25 — `Agent::Request` (`std::unique_ptr<SnmpTarget>`/`<Pdu>`) filled by `Setup`/`SetupForProfile`; locals own until success, `SingleGet` takes it by value; all ten owning sites converted, the manual deletes gone (−41 lines) | 18/18 on macOS and the lab host, `agent.cpp` clean under `-Werror`, and the A5 binary's GET re-proven on the wire (`GetRequest`/`GetResponse` vs the lab SNMP agent, both directions captured); the Phase 7 walk/table lab rows re-run at the cross-OS sweep |
| A6 | Signal connections accumulate: `SetValueWidget()` re-connects `GetValueLe` on every OID pick (and `GetValueCb` per enum re-select); after N picks the slot fires N times — the one defect that gets worse with use | `mibselection.cpp:458,491` | `Qt::UniqueConnection` (one word) or move the connects to the constructor; the manually-deleted validators become `std::unique_ptr` | new `tst_mibselection`: five syntax changes, one invocation |
| A7 | Dangling view in the loader registry: `MibSelection` deletes its `BasicMibView` on dialog close, `RegisterToLoader` keeps the raw pointer in `views` and nothing ever deregisters — the next MIB reload walks a freed object (verified: `views.append` at `mibview.cpp:976`, `delete bmv` in `~MibSelection`, no `views.remove` anywhere) | `mibselection.cpp:57,144` → `mibview.cpp:891-894,974-977` | `QList<QPointer<BasicMibView>>` and skip dead entries in `Load`, or deregister in `~BasicMibView` | automated 2026-11-25 (A/B vs fb835f4): baseline `heap-use-after-free WRITE` in `SetDirty` with `~MibSelection` in the free stack, HEAD clean |
| A8 | Latin-1 → UTF-8 mojibake: `toLatin1().data()` handed to `QString(const char*)`, which decodes as UTF-8 — a profile or USM name with any non-ASCII character becomes replacement characters (and `agent.cpp:565` mixes a `QByteArray` and a `QString` in one ternary) | `agentprofile.cpp:859`, `usmprofile.cpp:421`, `agent.cpp:565-566`, `mibselection.cpp:108` | drop the `toLatin1()` round-trip entirely (the values are already `QString`); never encode Latin-1 and decode UTF-8 | fixed 2026-11-25 — the `QString` passes through at all five sites; 18/18 on macOS and the lab host; automated the same day (A/B vs fb835f4): the settings carry the clean name, the baseline manager renders replacement glyphs and HEAD the true ones, all ASCII rows pixel-identical |
| A9 | Heap over-read in the instance-suffix scan: when an agent answers an instance OID equal to the table root, `*b++ == *f++` consumes both terminating NULs as "equal" and the next condition reads one byte past the allocation (supersedes the const-cast note on the same lines — it is not just a cast, it is an over-read) | `agent.cpp:3188-3193` | use the `Oid` API (`full.len() - root.len()` + `right()`) instead of hand-scanning the dotted strings; the NUL handling then cannot be wrong | automated 2026-11-25 ( `snmp-echo-responder.py`, A/B vs fb835f4): baseline `heap-buffer-overflow READ` at `agent.cpp:3193`, HEAD completes the designed two-request walk |
| A10 | `QModelIndex find_last` held across `MibViewLoader::Load`, which `clear()`s the tree — Qt model indexes are not persistent, so Find-Next either restarts or resumes from a valid-but-wrong row | `mibview.h:91`, seeded at `mibview.cpp:142,243,336` | `QPersistentModelIndex`, re-seeded after every reload | fixed 2026-11-25 — the seed is persistent and `Populate()` re-seeds it per rebuild; 18/18 on macOS and the lab host; automated the same day (A/B vs fb835f4): baseline SEGVs in `Find` via the stale index, HEAD re-selects the same first match across three reload+F3 cycles |

#### B. Windows 11 — the deliverable exists since 2026-11-24

**Done.** Measured on the lab Windows 11 box (VS 2022 Build Tools 17.14,
MSVC 19.44, Windows SDK 10.0.26100): `cmake --preset windows-release`
configures, builds and links `snmpb.exe`; `ctest -C Release` passes
**18/18**; and the application runs — a headless `QT_QPA_PLATFORM=offscreen`
launch with `SNMPB_AUTO_QUIT_MS=20000` starts the full window, loads the MIB
tree and exits through the normal teardown path with **exit code 0**. The
two blockers and what clearing them actually took:

| # | Blocker | What it turned out to be | Resolution |
|---|---|---|---|
| B1 | net-snmp discovered only through pkg-config; MSVC has none, so configure failed before a single file compiled | also: **vcpkg has no net-snmp port at all**, and upstream ships no Windows binaries since 5.7.0 — the >= 5.9 we require has to be built from source | `cmake/FindNetSNMP.cmake` (config package → pkg-config → manual `NETSNMP_ROOT` search, version gate parsed from the generated `net-snmp-config.h` — the win32 tree defines `PACKAGE_VERSION` there, not `NETSNMP_VERSION`); `vcpkg.json` for the one dependency vcpkg does serve (OpenSSL); `tools/netsnmp-build.cmd` builds the win32 tree from the same tarball the lab uses, as **DLLs** so its CRT matches the process-wide one |
| B2 | `<arpa/inet.h>` included unconditionally in `tlssupport.cpp`; also true of three snmp++ transport files upstream | the same pattern, three times over, in the dependency itself | the app file got the `_WIN32` include block; a new `patches/snmp++/0006-msvc-transport-includes.patch` guards the three upstream copies (a no-op on Unix); everything upstream or ours already guarded for `fcntl`/`select` turned out to be portable already |

Two more Windows-only defects surfaced on the way and were fixed the same
day, both as upstreamable patch files:

- **net-snmp's win32 DLL does not export three functions the MIB backend
  calls** (`netsnmp_init_mib_internals`, `which_module`,
  `snprint_octet_string` — declared without `NETSNMP_IMPORT`, invisible on
  Unix where every symbol exports, `LNK2019` on MSVC).
  `patches/net-snmp/0001-win32-missing-exports.patch` adds the macro in the
  headers' own two-line style; the DLL exports went 649 → 652.
- **Winsock lives in ws2_32 and nothing linked it** (`getaddrinfo`,
  `inet_pton`, `freeaddrinfo` from our own `netaddress.cpp`).
  `app/CMakeLists.txt` links `ws2_32` for the app and the trap receiver
  (`PUBLIC` — its consumers need it too), `tests/CMakeLists.txt` for
  `tst_netaddress`; on Unix the same calls are in libc and nothing changes.

MSVC hygiene shipped with the same build: `/W4 /utf-8 /permissive-` plus
`WIN32_LEAN_AND_MEAN` and `NOMINMAX` in `SnmpBWarnings.cmake` (26 sources
carry non-ASCII characters; without `/utf-8` MSVC decodes them with the
system codepage). Qt 6.12.1 on the VM comes from the **new per-arch online
repository layout** that aqtinstall 3.3.0 cannot speak yet — the archives
are hand-fetched by URL with the version-timestamp prefix and sha1-checked
(`C:\Qt\6.12.1\msvc2022_64`); when aqt catches up, the manual step can go.

What is still open in B: ~~a Windows 11 CI preset~~ (done, §F), the **MSI
packaging project** — done 2026-11-26 (below), a scripted GUI verification on
the interactive desktop (the headless run is the automated proof; the visual
check is one RDP session away for the owner), and the INI-key casing note in
Phase 8's manual (Qt: INI keys are case-insensitive on Windows, case-sensitive
on Unix — a hand-edited `ReadComm=` works there and silently loses the
community here; the manual will state the exact key names).

**MSI packaging, done 2026-11-26.** `cpack --preset windows-msi` produces
`SnmpB-2.0.0-win64.msi` (WiX 3.14.1 binaries layout at `CPACK_WIX_ROOT`):
per-machine install, fixed upgrade GUID, Start Menu shortcut
(`CPACK_PACKAGE_EXECUTABLES`), `packaging/windows/license.rtf` on the licence
page, product icon, and an Add/Remove Programs entry showing "SnmpB"
(mixed-case `CPACK_PACKAGE_NAME` measured working against WiX 3.14 — the
lowercase-only belief was wrong). The install tree is self-contained:
`qt_generate_deploy_app_script` covers Qt, and new install rules copy the
net-snmp DLLs (`NETSNMP_ROOT/bin`) and the OpenSSL DLLs plus the legacy
provider (`libssl-3-x64.dll`, `libcrypto-3-x64.dll`, `legacy.dll` beside
libcrypto in vcpkg's layout). Verified end to end on the lab Windows host: build → ctest
**23/23** (first full Phase 8 suite run on Windows) → cpack → clean
uninstall → fresh install → headless boot of the installed app exits 0 and
its MIB index fills from the installed pack (190 885 B cache vs 24 B with
the pre-fix path) → `dumpbin /dependents` shows no build-machine paths.
Two defects found and fixed on the way: `trapreceiver.cpp` passed
`unsigned char *` to Winsock `sendto`/`recvfrom` (MSVC-only, never caught
because no Windows CI had run), and the Windows bundled-MIB path was
computed as `bin/mibs` while the installer puts the pack at the install
root (`apppaths.cpp`, fixed to `../mibs`). The CI windows job now installs
WiX and uploads the MSI as an artifact.

The first real desktop launch of the installed app surfaced two more gaps,
fixed the same day: `snmpb.exe` was a **console-subsystem** binary — every
launch allocated a terminal window beside the main window — so the target
now sets `WIN32_EXECUTABLE` (Qt6 links its entry-point shim automatically,
`main()` stays), and the exe carried **no embedded icon or version info**,
so Explorer, the Start Menu, the taskbar and the installer shortcut showed
the generic icon. A configure-time `snmpb.rc` embeds `images/snmpb.ico`
plus VERSIONINFO from the project version (Properties/Details now matches
the MSI metadata), and `main.cpp` sets the window icon for the taskbar.
Measured on the lab Windows host: `dumpbin /headers` reports subsystem 2 (Windows GUI),
`ExtractAssociatedIcon` returns the 32x32 icon from the installed exe, and
the headless boot proof still exits 0 with the MIB index filling from the
shipped pack.

#### C. Qt 6.12 currency and the warning gate

- The 12 live deprecations: the old `QMessageBox::warning/critical` overload
  ×5 (`agent.cpp:459,479,493,663,2924`), `invalidateFilter()` ×2
  (`querymodels.cpp:354,363`), `QLibraryInfo::location()` (`main.cpp:108`),
  and three **OpenSSL 4.x removals** (`X509_cmp_current_time`,
  `ASN1_STRING_length`, `X509_NAME_get_text_by_NID` in `tlssupport.cpp`) —
  these compile against OpenSSL 3 (the declared minimum) and are gone in 4.
- Qt5's `foreach` macro, three sites (`mibhighlighter.cpp:103,147,182`):
  deprecated in Qt 6, removed in Qt 7, and it copies every element. The
  compiler is silent because Qt gates the deprecation behind
  `QT_DISABLE_DEPRECATED_BEFORE`.
- `SnmpBWarnings.cmake:36-38` adds `-Wno-error=deprecated-declarations`,
  `-Wno-error=unused-result` and `-Wno-error=unused-but-set-variable`, so the
  `ci-*` presets (which set `SNMPB_WARNINGS_AS_ERRORS=ON`) would be green
  with all of the above present; the comment names a "roadmap (M2 clean-up)"
  that no longer exists under that name. Fix the deprecations, delete the
  three lines, and add `-DQT_DISABLE_DEPRECATED_BEFORE=0x060000` to the CI
  presets so the next deprecation cannot slip in silently.
- 185 string-based `SIGNAL()`/`SLOT()` connects across 16 files, mixed with
  the new-style syntax inside the same files. Converted mechanically, a
  mistyped signature becomes a compile error instead of a runtime warning.
- Two editing accidents en route: two `connect()` calls on one physical line
  (`snmpb.cpp:303-304`) and a string literal cast to `char*` handed to
  `getBootCounter` (`agent.cpp:443`).

**Status 2026-11-25 (slice C1): everything above is done except the 185
string-based connections, which stay a separate mechanical sweep (C2).**
The strict build is at zero warnings on both ends of the supported
window — Qt 6.12 (macOS) and Qt 6.8 (the lab ASan build, also
`-Werror`) — the three `-Wno-error=` lines are gone, and
`QT_DISABLE_DEPRECATED_BEFORE=0x060000` is defined whenever
`SNMPB_WARNINGS_AS_ERRORS` is set, so every `ci-*` preset hides the
pre-Qt-6 API surface outright. Two corrections to the audit came out of
the work: `ASN1_STRING_length` really is deprecated (the marker line
sits above the declaration the header grep read), and the audit's
proposed `X509_cmp_time` replacement is itself `OSSL_DEPRECATEDIN_4_0`
— the certificate-bound checks now read the bound via
`ASN1_TIME_to_tm()` and compare against `QDateTime::currentDateTimeUtc()`.
The `ASN1_STRING_get_length()` rename could not be taken verbatim (the
name does not exist in Debian 13's OpenSSL 3.5.9, the floor platform),
so the two call sites keep the old name inside a deprecation-silencing
region that names its own removal condition. `invalidateFilter()`
needed the version ladder — replacement shipped in 6.9/6.10,
deprecation is 6.13, floor is 6.8 — in the exact shape the Qt docs'
own example shows. Also in: the `QTranslator::load()` results log at
debug level, the RFC extractor's write-only line counter is gone, the
`agent.cpp:443` literal is a real buffer, the
two-connects-on-one-line accident is split (and that one connection
converted), and the `mibmodule.cpp` `// fallthrough` comment is
`[[fallthrough]]`. Verified: 18/18 CTest on macOS and the lab, all four
scripted acceptance rows re-run CLEAN on the patched binary, and a TLS
GET against the lab SNMP agent (two-hop SSH tunnel past its localhost-only TLSTM
listener) answered `sysName.0 = "tls-test"` through the rewritten
cert-bounds and SAN/CN-extraction code, ASan clean.

**Status 2026-11-25 (slice C2): the mechanical sweep is done — all 212
string-based connects (the audit's 185 was the pre-E1 `SLOT(` count;
212 `SIGNAL(` sites plus one string-based disconnect is the real
inventory) are pointer-to-member now, and `grep SIGNAL(` over the
sources returns nothing.** The interesting sites, each caught by the
compiler where the string form would have stayed silent: overloaded
slots resolved explicitly with `qOverload` (`MibEditor::MibFileOpen`,
`MibEditor::Replace`, `AgentProfileManager::Add`); the profile combo's
`SLOT(SelectAgentProfile())` reaches a default-argument elision that moc
registers but a pointer-to-member cannot express, so it goes through a
lambda that reproduces the nullary call; `WireOperations(QObject*)`
became a template, because the operation bar and the query pane declare
the same six request signals without sharing a base class; the two
audit-A6 `Qt::UniqueConnection` connects (unique connections are
string-based-only) connect once at construction instead, which is what
their own comments always described; `Trap::ExportAllTraps` and
`MibView::SetWalkInProgress` are public slots now — both are invoked
from other classes, which the string form permitted and pointer-to-member
forbids; and the six log checkboxes connect through an availability
probe for `QCheckBox::checkStateChanged`, because Debian 13's "6.8.2"
backports that signal (and its deprecation marker) into a header that
calls itself 6.8, while a stock upstream 6.8 LTS has neither — the probe
takes the modern signal wherever it exists and the old name parses only
inside a pragma region, the same shape as the OpenSSL deprecation
regions in tlssupport.cpp. Verified: strict zero-warning builds on Qt
6.12 and the lab's 6.8, 18/18 CTest on both, all four scripted
acceptance rows CLEAN on the lab ASan binary, and a GUI drive that
switched profiles through the combo (localhost → lab-snmpd, exercising
the lambda and the template) and answered `sysName.0 = "the lab agent"`
over v2c, ASan clean.

#### D. Efficiency: the request path polls, the trap path does not

`Agent::TimerExpired()` calls `SNMPProcessPendingEvents()` from a QTimer that
is **never stopped** — `StopTimer()` has one caller, and it re-arms at 100 ms
rather than stopping. Ten wake-ups per second forever, two hundred during a
request; this is the measured "CPU 0.7–0.9 % at idle" row in the Phase 7 table
and a 5 ms latency floor on every response. `trapreceiver.cpp:372` already
drives its sockets from a `QSocketNotifier`; the request path takes the same
shape, and `ASYNC_TIMER_MSEC`/`TRAP_TIMER_MSEC` disappear. The architecture
note already names this as the target model; Phase 8's troubleshooting page
must be written against the event-driven path, not the polled one.

Smaller items in the same phase: `TableViewFrom`'s `/* TODO: make it async */`
(`agent.cpp:2587`) moves here with its reason written down (the table model
needs the full column list before `beginTable`); the `setuid` failure report
goes to the Log tab instead of `printf` (`snmpb.cpp:120`); the first
`setuid()`'s return value is checked (`snmpb.cpp:111`).

**Status 2026-11-25 (slice D): the request path is event-driven.** The pump
is a `QSocketNotifier` per session socket, rebuilt from snmp++'s own
`SNMPGetFdSets` after every pump and every send, plus a deadline `QTimer`
armed from `SNMPGetNextTimeout` for retries and timeouts — a socket is in
snmp++'s fd set only while messages for it are outstanding, so with nothing
in flight the app has **no snmp wake-ups at all**. `ASYNC_TIMER_MSEC` and
`TRAP_TIMER_MSEC` are gone; the 10-per-second poll that cost the measured
0.7–0.9 % idle CPU and put a 5 ms floor under every response is gone with
them. Measured on the lab, same day, same ASan binary shape: **idle CPU
0.00 %** (60 s, 0 jiffies) against **0.25 %** for the polled pump — and a
v2c GET and a TLS/TLSTM GET both answered through the notifier path.
Things the conversion surfaced: `SNMPGetNextTimeout` answers in
*hundredths of seconds* (`UINT_MAX` = idle), a units accident documented
where it is handled; the pump needs a re-entrancy guard, because snmp++
holds `pevents_mutex` across a whole pump and a modal dialog's event loop
running a callback would deadlock the library (the old poll timer could
fire in exactly that nested loop); `~Snmp` answers still-outstanding
requests with `SNMP_CLASS_SESSION_DESTROYED` callbacks that touch the
query view, which is already destroyed when `~Snmpb` runs — a
pre-existing heap-use-after-free on quit-with-request-in-flight, now
guarded by `shutting_down`; TLS mappings are replaced between requests
(their sockets leave and join the fd set — `RearmPump` runs at both
sites); and `StopTimer`/`StartTrapTimer` keep their callers but shed their
old meaning — notification reception never went through the session pump
(see the comment atop `app/trapreceiver.h`), so the timer suspend for the
modal MIB-loading prompt now suspends only the deadline, and
`StartTrapTimer` is a pump kick. The small items are in: the
`TableViewFrom` TODO is a written reason (synchronous walk; `beginTable`
needs the whole column set up front; an async version is a staged
request machine for a freeze that lasts one table walk), and the
`setuid` failures are checked, collected before any window exists, and
drained into the Log tab by `BindToGUI` instead of `printf`. Verified:
strict zero-warning on Qt 6.12 (macOS) and the lab's 6.8 (ASan), 18/18
CTest on both, **18/18 on MSVC/Windows 11 (Qt 6.12.1, the lab Windows host)**, all four
acceptance rows CLEAN with the A8 render hash unchanged, the two GET
drives on the wire, idle CPU as above. The Phase 8 troubleshooting page
must be written against this path — there is no poll timer to describe
any more.

#### E. Dead code and slop — bounded, no behaviour change

- 38 of 44 `snmpb.qrc` entries are dead: the 2.0 asset set superseded by the
  painted glyphs (`mibicons.h:8` says so explicitly). Only six files are
  referenced anywhere. ~250 KB out of the binary and the tree.
- Nine dead members. One hides a live bug: `MibModule::SendLogError` is never
  called, and the direct `emit LogError(...)` sites it was meant to replace do
  not set `ErrorWhileLoading`. **Done 2026-11-25**, with one deviation from
  the instruction "set the flag at the emit sites": the flag itself has no
  reader left — the consumer it was written for (2009) vanished in the
  library rework, and the `LoadErrors`/`LoadProblems` maps that
  `mibmodule.cpp:382`/`:648` answer today supersede it. Writing to a field
  nothing reads would preserve dead state, so the wrapper, the flag and
  its three touch sites are all deleted. The other eight
  (`LibraryObj`, `UnloadAll`, `MibIndex::Clear`, the never-emitted
  `GetTableInstancesFromOid` signal, both diagnostics clearers,
  `TlsSettings::operator!=`, `LastTlsMapping`) plus the polls dialog's
  write-only `m_editMode` — the row that kept `macos-werror` red — are
  gone; the strict build is green at zero warnings, 18/18 on macOS and
  the lab ASan build, and all four scripted acceptance rows re-run
  CLEAN on the patched binary (the A9 row exercises the same
  `SelectTableInstance`, which also gained the null guard its sibling
  call sites already had).
- Two permanently-false flags (`ignoreconformance`, `ignoreleafs`,
  `mibview.cpp:875-876`) gate five dead branches in `PruneSubTree`: the
  net-snmp `--tree-no-*` command-line flags are gone, the pruning logic
  stayed.
- Four dead build inputs: `app/defaults.list`, `app/snmpb.xml` (superseded by
  `org.snmpb.SnmpB.mime.xml`, which *is* installed), `app/snmpb.rc` (never
  compiled; packaging uses the `.ico` directly), `app/icons/feathericons/`
  (a licence file and zero assets).
- Three write-only fields, of which `MibIndexEntry::identityName` is also
  serialised into the JSON cache on every write; the `identityRe` lazy
  `[\\s\\S]*?` can bind the wrong OID on a file with several
  MODULE-IDENTITY mentions and has no test.
- Eleven duplication groups. The largest is 45 lines byte-identical
  (`AsyncCallback` vs `AsyncCallbackSet`, `agent.cpp:1924-1978` against
  `:2122-2173`); the 13 "Could not send the X request" literals collapse
  into one `ReportSendFailure()` helper.
- ~70 of 687 translation messages no longer match the source. `lupdate`
  runs before Phase 8's l10n sweep, so translators diff against reality.
- Two renames that remove a readability trap: `GetSyntaxName()` →
  `GetSyntaxLabel()` and `GetSyntax()` → `GetSyntaxCode()`
  (`mibselection.h:142-146`) — a `QString` and an `int` sharing a name
  prefix.

**Status 2026-11-25 (slice E2): the deletions and the index fix are done.**
Removed: all 38 dead `snmpb.qrc` entries plus the other dead build inputs
(`defaults.list`, `snmpb.xml`, `snmpb.rc`, `icons/feathericons/`) — 44 files
and the 2.0 asset set, ~250 KB of PNG and 22 SVG files out of the binary;
the six referenced assets stay, with their licence files
(`ionicons/LICENSE.txt`, `open-iconic/LICENSE.txt`). Removed the two
permanently-false prune flags and the five branches (and now-dead helpers)
they gated in `PruneSubTree`; the function is the loaded-set check plus the
all-children-pruned recursion, which is what always ran. Removed the
write-only `MibLintIssue::rule` (field, helper parameter and all 23 call
sites) and `MibIndexEntry::identityName` (field and its JSON cache round
trip — it never held what its comment claimed: it was assigned the module
name, not the MODULE-IDENTITY symbol). Fixed the `identityRe` anchoring,
with a regression test (`tst_mibindex`, the 19th suite): the old regex
started the match at the first mention of the keyword and could bind the
next assignment's OID as the module root. Two anchors were tried; both were
caught by the new test binding `111` instead of `8072` — the final one
requires `symbol MODULE-IDENTITY LAST-UPDATED`, because the `IMPORTS`
keyword is itself shaped like a symbol and MODULE-IDENTITY is commonly the
first symbol imported from SNMPv2-SMI, so `IMPORTS MODULE-IDENTITY` defeats
the symbol-keyword pair alone. One audit correction: `vb_data::val` is
**not** write-only — `VarbindsEdit()` reads it back to prefill the value
editor (`mibselection.cpp:613-616`), so it stays. Verified: strict
zero-warning on Qt 6.12 (macOS) and the lab's 6.8 (ASan), 19/19 CTest on
both. Still open in this phase: the duplication groups (S1–S11), the two
renames, and `lupdate` (deferred to Phase 8 by design).

**Status 2026-11-25 (slice E3): the duplication groups and the renames are
done.** `ReportSendFailure(results, request, status)` replaces the 13
"Could not send the X request" literals — and caught a real omission on the
way in: the async GET path had lost its `NoteTransportFailure` call, so a
failed send there did not drop a dead TLS mapping. The 45-byte-identical
prologue of `AsyncCallback`/`AsyncCallbackSet` (reason switch → REPORT
rejection → agent error status → empty-Pdu guard) is one `GateResponse()`
returning a `ResponseGate` { Proceed, Cleanup, End } plus the start-index and
error-index the per-varbind loop needs. The four single-request send paths
(GET/GETNEXT/GETBULK/SET) collapse into `SendRequest()` plus per-op
`SendBlocking()`/`SendAsync()`/`RequestNoun()` switches — the per-op switch
is the irreducible part, the 25-line shape around it now exists once. The
nine `Get*FromNode*` tree slots are three, parameterised by the op code,
with the op bound at the action. The two byte-identical `DEFINITIONS ::=
BEGIN` regexes are one `MibDefinitionsRegex()` in `miblint.h`; the linter's
deliberately looser one and the RFC extractor's line-anchored one stay, each
with a comment saying why. The well-known-root names are one
`MibLint::WellKnownRootOids()` map (now carrying the OIDs, and resolving
ccitt/joint-iso-ccitt where the old separate tables did not); the builtin and
type-only module lists are one table behind `IsBuiltinModule()`/
`IsTypeOnlyModule()`. The QSettings string-array blocks (4 read + 4 write in
mibmodule, the never-shrinks comment ×3) are `ReadStringArray()`/
`WriteStringArray()` in the new header-only `qsettingsarray.h`; the bookmark
and poll stores keep their structured multi-key arrays. The three TLS
material browses are one `BrowseTlsFile()`. The syntax→name switches moved
to the new `syntaxnames.h` as `SyntaxNames::Label()` (results table) and
`SyntaxNames::CsvField()` (trap log), with the header comment saying why the
spellings differ ("OID" vs "OBJECT IDENTIFIER", "No Such Object" vs
"noSuchObject" — the CSV is machine-read). Renames: `GetSyntaxName()`→
`GetSyntaxLabel()`, `GetSyntax()`→`GetSyntaxCode()`. Not actioned (audit
corrections): `num_error/num_warning/num_info`, `CurrentKind()` and
`GetWantedModules()` are live. Verified: strict zero-warning on Qt 6.12
(macOS) and Debian 6.8 ASan, 19/19 both, acceptance rows CLEAN with the A8
render hash unchanged, and the v2c GET and TLS GET drives answer through the
rewritten send paths.

#### F. CI: the presets exist, nothing runs them

No `.github/`. The `ci-linux`, `ci-macos` and `ci-linux-asan` presets are
referenced by `BUILDING.md` and have never executed anywhere. A matrix is
added: linux, macos, linux-asan (with `tests/lsan.supp`), **windows** (the
need for which B1/B2 prove), plus the two gates that already pass locally and
would have caught A1, A6 and several deprecations — `tools/audit-ui.py`
static and `tools/keyboard-audit.py` under Xvfb.

**Status 2026-11-26: done.** Two workflows, both pushed with the owner's
next push and proven green by the lab before that:

- `.github/workflows/ci.yml` — five jobs: `linux` (ci-linux preset, Qt
  6.12, keyboard audit under Xvfb), `linux-asan` (ci-linux-asan with
  `tests/lsan.supp`), `macos` (ci-macos, Homebrew Qt), `windows`
  (windows-release preset on `windows-2022`, net-snmp and snmp++ built by
  the `tools/*.cmd` scripts, `qoffscreen.dll` copied beside the tests —
  the lab recipe, now scripted), and `audit-ui`.
- `.github/workflows/appimage.yml` — the AppImage job, in a **Debian 12
  container** (the oldest supported glibc, so the artifact's loader floor is
  the release floor). net-snmp from Debian apt, snmp++ from the pinned
  tarball, Qt 6.12.1 from the desktop archive, linuxdeploy/appimagetool at
  pinned release tags, and a headless boot of the finished artifact
  (`--version`, then `SNMPB_AUTO_QUIT_MS`) proving the bundle carries Qt,
  ICU, OpenSSL and net-snmp before it is uploaded.

The Qt 6.12 install is `tools/qt-archive-install.sh` everywhere except
macOS: the desktop archives moved to the per-arch online-repository layout
aqtinstall cannot speak (the lab hand-fetch), and the archive names carry
a rebuild timestamp, so the script resolves them from `Updates.xml`,
verifies each against the `.sha1` published beside it, and extracts with
bsdtar — 7-Zip's POSIX port refuses the versioned-library link chain
("dangerous link", exit 2) and replaces it with an empty file on a second
pass, which was caught and priced on the lab, not by a red CI run. The
Linux desktop archive is a RHEL 9 build whose glibc requirement is older
than Debian 12's, which is what makes the container combination work;
Debian 12's own Qt is 6.4, below the 6.8 floor.

Verified on the lab (Debian 13, standing in for the container mechanics):
the whole appimage job ran green — archive Qt installed and linked
(warnings-as-errors, 160/160 targets), installed into an AppDir, bundled by
linuxdeploy, `SnmpB-2.0.0-x86_64.AppImage` produced with `SHA256SUMS`, and
the artifact booted headless on its bundled Qt and exited cleanly through
the teardown path. The bundle was checked to carry libQt6*, ICU 73,
OpenSSL 3 and libnetsnmp.so.40; the remaining host dependencies are the
X11/GL/fontconfig set an AppImage may assume. `audit-ui.py` is green
locally. What only the first real CI run can prove: the runner-specific
steps (vcpkg's perl for the net-snmp build, the Windows paths, brew's qt
version on the runner image).

#### G. Security, one decision

`agents.ini` is created with the process umask (measured on the lab:
`-rw-r--r--`, world-readable) and holds the write community and the TLS key
passphrase. After the first write, set owner-only permissions; on Windows the
manual documents the file's DACL instead. TLS verification-on-by-default
already meets the bar; this is the last plaintext at rest.

**Status 2026-11-26: done.** Owner decision: enforce, not document — and
cover `usm_users.dat` too, which the original wording missed and which holds
more (`save_users` stores the USM auth/priv passwords in plaintext). Two
corrections to the premise above, both found while implementing:

- a one-time restriction after the first write does not survive contact
  with the writers: QSettings commits through QSaveFile (a fresh file with
  umask permissions, renamed over the old one) and snmp++'s `save_users`
  opens the file directly, so **every** write re-opens the permissions.
  The enforcement is therefore after every write, not once;
- on Windows there is nothing to enforce — the data directory lives under
  `%APPDATA%`, whose inherited ACL grants only the user and the
  administrators, and `QFile::setPermissions` would at most toggle the
  read-only attribute. The manual documents that (Phase 8).

Implementation: `app/secureconfig.h`, one function (`RestrictToOwner`),
called after the flush in `AgentProfileManager::WriteConfigFile` and after
`USMProfileManager`'s `save_users`; a failed restriction warns with the
file's path and what it means (`qWarning`, the only channel these
non-GUI managers have). Test: `tests/unit/tst_secureconfig.cpp`
(`unit-secureconfig`) pins the contract — a permissive file ends
owner-only, an already restricted one stays that way, a missing file is
reported false rather than "succeeding". Non-credential files
(`boot_counter.dat`, `log.ini`) deliberately stay at umask permissions.

Verified: strict warnings-as-errors build and 20/20 suites on macOS;
the same on the lab (Debian 13, system Qt 6.8), where a first start with
fresh data dirs created `agents.ini` at 0600 while the non-credential
files stayed at 644.

#### G2. The credential files, encrypted at rest (owner decision, 2026-11-26)

G made the files owner-only; the owner then asked for encryption done the
way professional applications do it. Decision: AES-256-GCM envelopes
(OpenSSL EVP — the library SNMPv3 and TLS already use; no home-grown
cipher) under a 256-bit file key held by the operating system's own
credential store — Keychain on macOS, DPAPI on Windows, libsecret on
Linux — with a plaintext, owner-only fallback where no store exists
(headless Linux), said once in the log. The threat model is recorded so
nobody oversells it later: at rest, this protects backups, synced and
shared homes, and permissions that got stripped in transit; a process
running as the same user still wins, but such a process could also just
launch SnmpB. The envelope is versioned and the purpose string
authenticated, so a blob cannot travel between the two files;
`usm_users.dat` persistence moved behind the same envelope (snmp++'s
save_users/load_users still do the plaintext work, on a temporary file the
policy module publishes over the stored form — the bridge is documented in
`app/protectedstore.h`).

**Status 2026-11-26: done.** Three new modules (`app/filecrypto.*`,
`app/secretstore.*`, `app/protectedstore.*`), the two writers and the
`Agent` load path rewired, two new suites (`unit-filecrypto`,
`unit-protectedstore`; 19 → 22). Verified end to end on the lab with a
real headless Secret Service (gnome-keyring under dbus-run-session): a
first start with a working keyring writes `agents.ini` as an envelope at
0600; the next start reads it back with no warning; a fresh keyring — the
key is gone — moves the file to `agents.ini.undecryptable`, warns with both
paths, and recreates the default profiles. The no-store case (no dbus
session) keeps plaintext at 0600 after the one-time warning. On macOS the
suites run against the real Keychain (`org.snmpb.SnmpB` /
`config-file-key` in the login keychain); DPAPI compiles in CI and gets
its first real run with the Windows job. Strict warnings-as-errors build
and 22/22 suites on macOS and on the lab (Debian 13, libsecret compiled
in, runtime falling back).

#### H. Comment hygiene — the final rewrite pass (after A–G, before Phase 8)

Every fix so far carried a comment explaining the defect it removed, the
measurement that justified it, or a reference to this roadmap and the audit
report. That is useful while the work is in flight and wrong to ship: a
professional tree's comments say what the code does and why, in the voice of
the code — not "this used to leak before the 2026-11 fix" (git history says
that), not "see roadmap §E" (the roadmap is a planning document, not source),
not status narration ("the strict build is zero-warning now").

The pass, after all A–G fixes are in and before Phase 8 (Phase 8 documents
behaviour from the final comments; writing it earlier would freeze the
narration):

1. **Remove defect narration.** Comments that describe a bug that no longer
   exists ("was a leak", "ASan caught", "this TODO is now a written reason"
   phrasings), keep only the invariant the code must maintain.
2. **Remove process references.** No roadmap sections, audit-report rows,
   commit hashes, dates of fixes, "as of 2026-11", slice names (A/D/E2) in
   source comments.
3. **Rewrite comments that argue instead of state.** Where a comment justifies
   a choice by contrasting it with a removed alternative, keep one sentence of
   *why this design* and drop the comparison with what used to be there —
   unless the discarded alternative is a plausible future regression someone
   might "fix" back (then keep it, phrased as a rule, not as history).
4. **Unify voice.** `//` prose for explanations, no banners, no ownership
   lines, no emoji; sentence case; existing style of the surrounding file.
5. **Preserve the technical content.** Every measured number or
   spec/RFC citation that is load-bearing stays — only its framing changes.
   Docstring-style comments on public headers are the baseline, not the
   casualty.

Verification: the strict builds and all CTest suites re-run unchanged (comment
edits cannot move code — if anything moves, the pass is wrong); grep finds no
roadmap/audit references in `app/`, `tests/`, `cmake/`; spot-read of three
files by someone who has not seen this plan, asking "does this read like a
human engineer's tree?".

**Status 2026-11-26: done.** Every source comment now states the contract,
the non-obvious why, or a platform fact: audit rows, roadmap and slice
references, fix dates and lab measurements are gone from `app/`, `tests/`,
`cmake/`, the workflow and the tool scripts; defect narration ("this used to
leak") is deleted, not reworded, with the invariant kept in its place. The
one-shot A/B acceptance harness (`tests/tools/accept-a7/a8/a9/a10*.sh`,
`acceptance-run-all.sh`, `acceptance-lib.sh`, `prepare-a8-fixture.sh`) was
removed by owner decision: it existed to re-run the audit rows against the
pre-fix baseline binary, which only exists by checking out history, and its
identity was audit-row naming; the behaviours it guarded stay pinned by the
unit suites. `snmp-echo-responder.py` stays — it is a usable pathological-
agent simulator — with its purpose restated as behaviour, not provenance.
A follow-up pass the same day removed the SourceForge-era material: the
per-file GNU GPL boilerplate blocks (defunct project URL, personal
address) are replaced by the SPDX lines the project's `REUSE.toml`
standard already carries — copyright attribution preserved in every
header, licence text in `LICENSES/`/`LICENSE`, the original author
credited in the About window — the AppStream metadata now names the
current project home instead of the old SourceForge page, the translator
howto points at the contribution process, and development-environment
names are out of the shipped sample strings.
Verification held: strict warnings-as-errors builds at zero warnings and
22/22 suites on macOS (Qt 6.12) and Debian (Qt 6.8), and the diff contains
comment lines only.

#### I. Modern-syntax sweep — the tree reads like the Qt 6 / C++17 code it is (owner direction, 2026-11-26)

After H the owner asked for the same treatment on the code itself: no
invalid old-project references, and modern syntax per the frameworks in
use. The deprecation gate (`QT_DISABLE_DEPRECATED_BEFORE=0x060000` under
warnings-as-errors on three compilers) already ruled out Qt 5-era APIs, so
the work was what that gate cannot see: 90 `NULL`s and `= 0` pointer
defaults → `nullptr`; ~680 `(void)` parameter lists → `()` (the two
cast-to-void suppressions in `snmpcompat.h` and `tls-probe` stay — that is
a different, valid use); Qt 3-style lowercase includes (`<qmessagebox.h>`)
→ framework spellings; the unscoped macro-style enums → scoped enums
(`MibNode::MibType`, `MibSelection`'s control flags as `QFlags` — the
framework-native flags idiom, `AgentProfile::Transport` with the profile
state carrying the enum instead of an int, `AutomaticLoadingPolicy`); the
C-style casts in the raw-socket code (`trapreceiver.cpp`, `discovery.cpp`)
→ `static_cast`/`reinterpret_cast`; the man page's FILES section corrected
to the actual 2.x locations (preferences in `~/.config/SnmpB/`, data files
in `~/.local/share/SnmpB/` — the 1.x-era single-path claim was wrong).

**Status 2026-11-26: done.** No behaviour change: strict
warnings-as-errors, zero warnings, 22/22 suites on macOS (Qt 6.12) and
Debian (Qt 6.8); every ADR reference in code resolves to an existing
document; no dead includes (external/generated); no commented-out code.
Deliberately not converted: the class-nested unscoped enums that are
consistently qualified (`MibLintIssue::Severity`, `ResponseGate::Exit`) —
already namespaced by their class; `enum class FoldState`'s ALL_CAPS
enumerators — scoped, harmless. `dist/`'s committed macOS bundles are
stale build artefacts the owner ships manually; untouched by decision.

#### Order and done

A first (A1, A2, A6 are hours; A3–A5 one session), then B, then C, D and E in
any order, F once B lands — CI needs the Windows preset to exist before it can
run it. H last before Phase 8: it rewrites the comments A–G leave behind, and
Phase 8 reads the final state. Phase 8 starts after A and B: the manual
documents behaviour, and those are the two that change it.

**Done when:** ASan/LSan and TSan are clean on the discovery and TLS paths;
the six defect rows have regression tests; `cmake --preset windows-release`
builds and passes `ctest` on Windows 11; a CI matrix runs the presets,
`audit-ui.py` and `keyboard-audit.py` green; the strict build is at zero
deprecations and the three `-Wno-error=` lines are gone; the request path is
`QSocketNotifier`-driven and the idle row of the Phase 7 resource table is
re-measured at zero wake-ups; everything in E is deleted, not deferred; every
source comment reads as written by the engineers who own the code — no
defect narration, no roadmap/audit cross-references, uniform voice (H).

### Phase 8 — built-in manual (F1) for users — **done 2026-11-26**

This phase made the manual the thing a new user reads first, and the thing
an experienced user presses F1 for. It was written after Phase 7A: the
manual documents behaviour, and 7A is the phase that fixes the behaviour
the audit found unsafe — a troubleshooting page that explains a crash the
fix removes would be a page written for the wrong binary.

Delivered (ADR 0009):

- context help: F1 opens the page for the focused dialog or panel, not a
  generic index — resolved from the focus path (inner panel outranks its
  tab), anything unmapped opens the contents;
- topics: first GET; profiles and transports (UDP, TCP, TLS with
  certificate material); USM and the SHA-2/AES matrix; MIB import,
  library and editor; tables and walks; trap receiver and INFORM;
  discovery; watches; bookmarks; preferences; the troubleshooting table
  built from the error catalogue's exact strings; keyboard shortcuts;
  how requests travel (the event-driven pump, no poll timer); where
  configuration and logs live on each OS; how credentials are stored
  (envelope format, OS store, no-store fallback); glossary;
- the manual follows ISO/IEC/IEEE 26514: one task per topic, fixed
  template (purpose, prerequisites, numbered procedure, result,
  see-also), ordering by user goal, one name per concept (glossary), and
  ISO 9241-12 presentation rules — warnings before the step they guard,
  reference data in tables;
- screenshots produced by `tools/help-shots.sh` (the `SNMPB_SHOTS` hook
  walks the real dialogs against a fixture home), so they are
  regenerated rather than hand-edited, and are our own work, not vendor
  artwork;
- shipped inside the binary as resources, readable offline; the same HTML
  is the README's source where the content overlaps;
- the deferred l10n work landed here: `lupdate` run over the whole tree
  (911 strings, 177 new), the obsolete entries gone, the translator
  files in step with the code;
- the keyboard shortcut set was redesigned to 13 keys (from 24) in the
  same pass: platform-standard keys plus Import and Verify only; the
  numbered pane keys and one-off domain keys are gone; `audit-ui.py`
  now also gates that every dialog has an F1 topic.

**Done:** every menu action and every dialog has a topic, F1 works from
each of them (the map is unit-tested against the shipped pages), the
screenshot set is reproducible by one command, and the troubleshooting
table lists the exact strings the application prints. 23/23 suites on
macOS (Qt 6.12) and Debian (Qt 6.8).

### Phase 8 — original spec, kept for reference

The manual is currently a placeholder. This phase makes it the thing a new user
reads first, and the thing an experienced user presses F1 for. It is written
after Phase 7A: the manual documents behaviour, and 7A is the phase that fixes
the behaviour the audit found unsafe — a troubleshooting page that explains a
crash the fix removes would be a page written for the wrong binary.

- context help: F1 opens the page for the focused dialog or panel, not a generic
  index;
- topics: first GET against a lab agent; profiles and transports (UDP, TCP,
  TLS with certificate material); USM and the SHA-2/AES matrix; MIB import,
  library and editor; tables and walks; trap receiver and INFORM; the
  troubleshooting table built from Phase 6's error catalogue; keyboard
  shortcuts; where configuration and logs live on each OS;
- screenshots produced by `tools/help-shots.sh` against the lab desktop, so they
  are regenerated rather than hand-edited (and are our own work, not vendor
  artwork);
- shipped inside the installer, readable offline — the same HTML source feeds
  `README.md` where the content overlaps.

**Done when:** every menu action and every dialog has a topic, F1 works from
each of them, the screenshot set is reproducible by one command, and the
troubleshooting table lists the exact strings the application prints.

## 6. Out of scope for 2.1, with reasons

| Item | Why not |
|---|---|
| DTLS (RFC 6353/UDP) | absent from snmp++ 4.0.2; would be a transport mapping plus TSM glue written from scratch |
| SNMP over SSH (RFC 5592) | not an application concern in this codebase; agent-side toolkits only |
| AgentX / agent simulation | `adr/0002-no-agentpp.md`; unchanged |
| OS certificate stores (Keychain, CryptoAPI, NSS) | needs platform code; PEM files first, store integration later |
| VACM editor | valuable, unrelated to transport; scheduled in §11 |
| TCP/TLS trap receiver | Phase 5 |
| Trap filtering, severity, persistence, rule engine | iReasoning-grade trap management; Phase 2 fixes correctness, not workflow; scheduled in §11 |

The workflow features that make the reference product "professional" — trap
sender, trap rules, watches and graphs, scripting/CLI, trap persistence,
address groups, device snapshot/compare — are out of 2.1 for the same reason:
2.1 is the transport-and-trust release. They are ordered in §11, which is
written from the free-vs-professional analysis rather than from feature envy.

## 7. Test beds

The net-snmp installation on the lab host (net-snmp 5.9.4.pre2) was
checked before this plan was written:

```
--with-openssl --enable-blumenthal-aes
--with-transports=TLSTCP DTLSUDP --with-security-modules=tsm
agentaddress udp:127.0.0.1:161          # current local instance, unchanged
```

So the agent side already speaks everything we need to test, and we do not
write a test agent. The separate lab SNMP agent has a
minimal install without `net-snmp-config`; it keeps serving the existing tests
and is not part of this plan.

Plan: run **additional snmpd instances on the lab host** — where the application also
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

The installers keep their current shape, with one addition that Phase 7A
makes explicit: the Windows deliverable stops being aspirational. `vcpkg.json`
plus a `windows-msi` CPack preset turn `packaging/windows/` (currently one
`license.rtf`) into a real installer; net-snmp, OpenSSL and snmp++ were already
Windows-capable dependencies, so this adds no new library — only the discovery
and packaging that the audit found missing. The only other packaging-adjacent
decision is whether the profile dialog offers "system trust store" as a
trust-store choice; 2.1 says no, PEM file or directory only.

## 9. Risks

| Risk | Effect | Handling |
|---|---|---|
| TLSTM supports one outbound and one inbound TLS connection | parallel TLS profiles would contend | one session per target in 2.1; measure before designing pooling |
| `select()` loop vs 4.0.2's poll-oriented TCP/TLS fixes | TCP may not work under our build flags | Phase 3 spike first; revisit ADR 0004 once, with data |
| TSM needs a VACM entry per certificate-derived name | TLS test fails for a reason unrelated to our code | part of the test-bed setup, documented with the PKI |
| Trap fix turns into the M4/M5 session refactor | release slips | Phase 2 keeps the timer; the refactor stays a separate item |
| Scope creep from "traps like iReasoning" | 2.1 becomes a workflow release | filtering/severity/persistence explicitly listed as out |
| DTLS demand appears | cannot be met by configuration | stated up front: not in the library |
| OpenSSL 4.x removes `X509_cmp_current_time`, `ASN1_STRING_length`, `X509_NAME_get_text_by_NID` (deprecated already, measured against 4.1.0) | a Homebrew/deployment upgrade silently breaks the TLS build | Phase 7A migrates the three call sites; until then OpenSSL 3 stays the pinned minimum |
| The `QSocketNotifier` request path regresses a transport | timeouts or missed responses where the poll never missed one | the Phase 7 walk and TLS rows re-run as the acceptance test; the timer is kept behind a build flag for one release |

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
- Phase 6 passes: sanitizer-clean suite and harnesses, warnings-as-errors, every
  dialog operable keyboard-only, one error catalogue.
- Phase 7's baseline table exists for every scenario, with a flat RSS and no
  descriptor growth.
- Phase 7A passes: the audit defect rows are fixed with regression tests,
  sanitizer-clean on the discovery and TLS paths (status 2026-11-25:
  A1 through A10 fixed in full — the pointer half and the RAII holder of
  A5 both landed — A3 proven by an ASan A/B, A4 by a TSan A/B drive,
  A5's request path re-proven on the wire; the scripted acceptance rows
  are automated and green — `tests/tools/acceptance-run-all.sh` drives
  A7/A9/A8/A10 against the `fb835f4` baseline and HEAD, every row
  defect-fires there and is clean here); `cmake --preset
  windows-release` builds and passes `ctest` **18/18 on Windows 11
  (done 2026-11-24**, MSVC 19.44, with the app running headless, exit 0); a
  CI matrix runs the presets and both UI gates green; zero deprecations under
  `-DQT_DISABLE_DEPRECATED_BEFORE=0x060000`; the request path is event-driven
  and the Phase 7 idle row is re-measured.
- Phase 8's manual covers every dialog and menu action, F1 is contextual, and
  the screenshots regenerate with one command.

## 11. 2.2 backlog — parity with the reference product

Source: the 2026-11-20 iReasoning feature-gap report
(free "Personal" vs "Professional" edition, MIB Browser 16 Build 6004, vendor
documentation and release notes) and
the 2026-11-20 snmp++ API audit report (which snmp++
4.0.2 APIs the application already uses, where every item below already has
library support). Two conclusions from that analysis shape the backlog:

- **Protocol coverage is already met and exceeded.** Professional's additions
  over free are SNMPv3, unlimited MIBs, discovery, graphs, USM/VACM
  administration and rule actions; 2.1 has v3 with SHA-2 and AES-256, unlimited
  MIBs, TCP/TLS and a MIB editor — none of which the reference product documents
  even for Enterprise.
- **The remaining delta is workflow**, and almost all of it exists in *both*
  editions, so it is a parity gap rather than a licence gap.

Ordered by how much a person debugging SNMP would miss it:

| # | Feature | Why it matters | Cost |
|---|---|---|---|
| 1 | Trap/INFORM **sender** with bookmarks and varbind fill-in | the most-used tool in our own trap loop; we can answer INFORMs but not originate, and the client half is already in the library (`Pdu::set_notify_id/enterprise/timestamp`, `set_v1_trap_address`, `Snmp::trap`) | small |
| 2 | Trap **rules**: severity, acknowledge, suppression window | turns a flat list into triage; v16 of the reference adds exactly this | medium |
| 3 | **Watches** (periodic polling) and the **graph** (rate view, PNG/CSV) | we have snapshots only, no time series | medium |
| 4 | **Scripting / CLI** (`GET`/`SET` script files, batch `snmpget`/`snmpwalk`) | the GUI cannot serve CI or repeatable evidence capture | medium |
| 5 | Trap **persistence** | the panel is lost on exit | small |
| 6 | **Address groups** (one target, N agents) | fleet checks are N manual runs today | small |
| 7 | **Device snapshot / compare** | "what changed" triage | medium |
| 8 | **usmUserTable / VACM** provisioning, including **RFC 3414 key change** (`USM::key_update_prepare/commit`) | the only way to configure or rotate a user on an agent from the tool | medium |
| 9 | **Ping / traceroute** | saves a terminal hop on a timeout | small |
| 10 | Verify **DES/3-DES** privacy and **IPv6** claims before claiming parity | DES is now measured (MD5/DES and SHA-1/DES in `usm-matrix`, 48/48 including the legacy rows); 3-DES is implemented in snmp++ but the lab agent offers DES and AES only, so it has no peer to test against; IPv6 still unverified | verification only |
| 11 | **Localized USM keys** (import/export; store derived keys instead of passphrases) | `USM::add_localized_user`/`save_localized_users` already exist; removes plaintext passphrases from `agents.ini` | small |
| 12 | **Diagnostics panel** fed by the USM/TSM counters (`usmStatsWrongDigests`, `NotInTimeWindows`, `UnknownUserNames`, `UnknownEngineIDs`, TSM counters) | turns "it times out" into a named cause; the counters are process-local, so they cover received notifications and inbound authentication failures, not outgoing timeouts | small |
| 13 | **MIB import with dependency closure** — when a module's `IMPORTS` cannot be resolved, list what is missing and add it from the search paths instead of leaving the user with an empty tree (`tools/mib-closure.py` already does the analysis, as a CLI). **Partly shipped 2026-11-20:** the Import dialog reads each file's declared module name, offers copy-vs-use-in-place, resolves missing imports with a Locate prompt, and now reports per source folder. Both gaps that the vendor-MIB run exposed are fixed (2026-11-20): a module the compiler silently drops from the tree now reads **Not loaded** with the reason instead of `Pending` forever, and the library retries such a file first on a fresh tree (remembered in `mibfirst`), which is what net-snmp 5.9.4.pre2 needs for `CISCO-IP-STAT-MIB` — refused after any other parse, accepted when read first; and a module defined twice now marks the copy that is not in use as `Shadowed`, naming the file that wins | importing vendor MIBs is the first thing a new user does, and it is currently the most common way to get stuck | small |
| 14 | **Quirky-MIB mode** — load a malformed module with warnings instead of failing, and show the warnings in the module library | the reference product ships "Lenient parsing" in *both* editions; real vendor MIBs are the input, not textbook ones | medium |

Explicitly not pursued: Enterprise web client/service mode, switch port mapper,
the separate agent simulator, the Java component/SNMP API, SMTP+OAuth trap
forwarding, SNMP expressions, AgentX. Reasons are in §4 of the gap report.


## 12. Full-repository audit (2026-11-27): findings and the 2.0.0 gate

Method: two independent rounds of four full-tree reviews at `670bae5`
(engine correctness and threading; security; build, CI and packaging;
architecture, tests, UX and handover docs). The second round verified
every claim of the first and refuted, re-rated or extended where the
evidence said so. Static reading only, plus the run logs of CI runs
46005840878 and 46005840844; library behaviour was checked against the
pinned snmp++ 4.0.2 tarball (SHA-256 re-verified) with all repository
patches applied. Where a claim was checked on the shipped artefact
itself, it says so.

Verdict: 2.1's features work on the lab wire, but the artefacts carry
platform-specific defects no CI job can see (Windows TLS, OpenSSL legacy
provider on Windows and Linux), there is no release pipeline and no
licence bundle, credentials can be downgraded to plaintext on a transient
key-store failure, and the protocol engine has no tests because it
cannot be compiled without the main window.

Corrections to the first round, recorded so they are not re-reported:
the `strcmp` engine-ID comparison in patch 0005 cannot misclassify a
NUL-prefixed ID, because `OctetStr::get_printable()` switches to hex for
any non-printable byte; the boot-counter warning at `app/agent.cpp:449`
does fire for damaged files and is correctly silent on first run; patch
0004's zero msgID is harmless for USM, because the response must first
match a cache entry and local msgIDs are never 0; `snmppp-build.cmd`
needs no `SNMP_PP_NO_POLL_SYSCALL`, snmp++ never enables poll on WIN32;
the missing Windows patches 0007/0008 change log formatting only.

### 12.1 Release blockers

State (2026-11-28): all ten blockers have their fixes in the tree, as
one batch held back from CI until the Actions quota resets on
2026-12-01 -- a single push of main verifies the whole batch, about 31
minutes. Locally unverified commits: `908ca78` (the Windows test fix:
close the read handle before republishing over the file, the
open-handle diagnosis from the stderr bisect), `ce918db` (status
labels), `2ebad0b` (log marshal), `6c38e06` (CI hardening -- its first
run is the December push itself), `196e814` (notices, annotations,
source archive) and `7c41983` (release pipeline). Acceptance lines that
outlive the green run: 2's on-box TLS session with a partial-record
peer (the Windows 11 box note); 7's TSan sweep, which CI does not run;
9's `v2.0.0-rc.1` tag rehearsal, which may take December iterations --
the dmg leg has never been built by a runner (no CI job ever ran
`cpack --preset macos-dmg`), and signing stays a documented hook until
certificates exist as secrets. Two known residuals are accepted:
linuxdeploy keeps printing its per-library copyright warnings in the
AppImage job (it looks for Debian package doc names; the legal payload
ships anyway, see `packaging/licenses/`), and the stderr markers in
`tests/unit/tst_protectedstore.cpp` are temporary bisect scaffolding
that comes out in one cleanup commit once the batch is green.

1. **Windows TLS could not connect** — fixed in `670bae5` (patch 0002
   now clears `FIONBIO` before `SSL_connect`), verified in both rounds;
   CI green on all platforms. Open: the acceptance run on a Windows 11
   host against a TLS endpoint.
2. **Windows TLS can block the GUI after the handshake.** The same patch
   switches the connected socket back to non-blocking only under
   `#ifndef WIN32` and clears the socket I/O timeout
   (`tls_transport_mapping.cpp:842-848` with patches applied). `recv()`
   is written for a non-blocking socket; on Windows a partial record or a
   TLS 1.3 session ticket alone leaves `SSL_read` blocking the GUI
   thread indefinitely. Suspected from source. Fix: `ioctlsocket(FIONBIO,
   1)` on WIN32 after the handshake. Acceptance: confirmed on the Windows
   host with a TLS peer that sends a partial record.
3. **The OpenSSL legacy provider never loads on Windows or Linux, so
   SNMPv3 DES privacy fails.** OpenSSL loads providers from
   `OPENSSL_MODULES`, else from the directory compiled into libcrypto,
   never from next to the executable. The shipped Windows
   `libcrypto-3-x64.dll` carries `MODULESDIR: "C:\Program Files\OpenSSL\bin"`
   (read from the installed MSI on a Windows 11 host), while the app is
   installed in `C:\Program Files\SnmpB\bin` with its `legacy.dll`
   beside it, unused; the AppImage does not bundle `legacy.so` at all.
   `app/main.cpp:53-63` sets `OPENSSL_MODULES` on macOS only. Fix: set it
   to the application's module directory on all three platforms, copy
   `ossl-modules/legacy.so` into the AppDir, and add a DES encrypt
   self-test against the installed tree to CI.
4. **A transient key-store failure downgrades the credential files.**
   `app/protectedstore.cpp:62-66` and `:106-116` treat "the OS store
   failed just now" (a dismissed keyring prompt, D-Bus not ready at login,
   a denied Keychain prompt) like "this platform has no store": the
   encrypted `agents.ini` and `usm_users.dat` are set aside as
   `.undecryptable`, the profiles appear lost, and the next save writes
   the credentials in plaintext. Suspected in addition: a failed libsecret
   lookup generates and stores a new key over the old one
   (`app/secretstore.cpp:224-250`), which would make every existing
   envelope permanently unreadable. Fix: the plaintext fallback only when
   the platform has no store at all; on a transient failure keep the
   envelope and refuse the save with a visible message. Also surfaces the
   fallback itself, which is announced only on stderr today.
5. **The last page of every TLS walk is dropped.** `app/agent.cpp:960-980`
   sets `finished` and breaks before the page that left the subtree or
   reached endOfMibView is rendered, so its in-scope rows are never shown
   or counted. Fix: render the in-scope prefix before breaking.
6. **Blocking calls are mislabelled by their own status code.** snmp++'s
   blocking API returns the PDU error-status as the call status, so the
   v1 per-cell fallback for a missing table column can never run (every
   v1 row with one missing column shows all columns unavailable,
   `app/agent.cpp:2697`), agent errors over TLS read as "Could not send
   the GET request" (`:2465-2470`), noSuchName reads as "did not answer"
   (`:1609`), and a v1 table reaching the end of the view reports "Could
   not read the table" (`:2779`). Fix: a positive status means "response
   with error-status"; branch on the PDU's error-status.
7. **The discovery worker writes the log widget from its thread.** snmp++
   logging reaches `SnmpbAgentLog`, which calls `QPlainTextEdit` methods
   (`app/logsnmpb.h:62-76`); the worker logs "User unknown" for every
   peer with an unknown USM user at the configured level
   (`app/logsnmpb.cpp:134`). Fix: queue the line to the GUI thread.
   Acceptance: TSan clean on a sweep past unknown USM peers.
8. **Third-party licence texts are not shipped, and source availability
   is not arranged.** All three artefacts carry only SnmpB's GPL text,
   while they redistribute snmp++ (statically linked; its notice must
   travel with every copy), net-snmp (BSD), OpenSSL (Apache-2.0), Qt and
   ICU (LGPLv3 and the source note); the AppImage log warns "could not
   find copyright files" for every Qt and ICU library, and
   `packaging/windows/license.rtf:15-17` claims the texts are installed
   alongside. As ADR 0003 concludes, the combined binary is GPLv3; the
   repository is private, so a public binary needs a public source archive
   including `patches/`. Fix: install a third-party notices directory in
   every artefact, attach the source archive to every release, and correct
   the MIB annotations in `REUSE.toml` (the university MIBs under
   `mibs/jacobs` and `mibs/tubs` are attributed to the IETF Trust).
9. **There is no release pipeline.** No tag exists; a `v*` tag builds the
   AppImage only (`ci.yml` has no tag trigger); nothing produces checksums
   or a GitHub release; `docs/release.md:26-30` signs a tree that `cpack`
   then re-stages and ad-hoc re-signs, so the dmg would not contain the
   notarized bundle; the dmg is never built in CI; nothing is signed.
   Fix: a tag-triggered `release.yml` building all three artefacts, the
   source archive and the notices; a version check across `project()`,
   `vcpkg.json`, the metainfo and `CHANGELOG.md`; checksums; signing where
   certificates exist; a draft release. Acceptance: `v2.0.0-rc.1` yields a
   complete draft release with no manual step.
10. **CI hides failures and fetches unchecked inputs.** In `shell: cmd`
    steps only the last command's status counts, so a failed configure,
    build or copy is masked by a green ctest (`ci.yml:194-210`); the
    `vcpkg install` exit code is never checked (`ci.yml:179`); the
    net-snmp tarball is fetched without `curl -f` or a checksum and a
    corrupt cached copy is reused forever (`tools/netsnmp-build.cmd:59-63`);
    WiX, linuxdeploy and appimagetool `continuous` are unchecked; no
    `builtin-baseline`; actions pinned by tag; no job timeouts. Fix:
    `|| exit /b 1` per line, checked exit codes, `curl -f` plus SHA-256
    for every download, a baseline, SHA-pinned actions,
    `timeout-minutes`. Speed (caching vcpkg, 15 of 26 minutes) is
    desirable but does not gate the release.

### 12.2 Correctness and robustness (next, not gating)

- Walks never check that OIDs increase (`app/agent.cpp:2138`, `:973`,
  `:2658`, `:3152`): an agent returning a non-increasing OID loops an
  async walk until Stop and hangs `TableViewFrom` and
  `SelectTableInstance` on the GUI thread. Stop with "OID not
  increasing", as snmpwalk does.
- Operations corrupt each other's state: blocking calls pump every other
  outstanding callback, and `SetupForProfile` itself writes the shared
  walk scope, so a poll tick during a walk re-aims the walk's scope
  check; a TLS walk processes no Qt events at all, so Stop cannot run
  (`app/agent.cpp:933-988`). The poll heartbeat blocks the GUI per
  series. Resolved by 12.4 steps 2-4.
- The SET path does not enforce the 32-bit wire range when the MIB gives
  none: an Integer32 above 2^31 is encoded as a 5-byte INTEGER on LP64
  and truncated on Windows; Counter32, Gauge32 and TimeTicks are reduced
  mod 2^32 (`app/valueparser.cpp:73-85`, `:245-258`). A typed BITS
  number is unbounded: `bit8000000000` allocates 1 GB, larger values write
  out of bounds (`:420-458`). Enforce the per-syntax ranges in `Parse()`.
- `toid[poid.len()]` reads one element past the OID in `TableViewFrom`
  (`app/agent.cpp:2650`); the garbage cannot reach output, but ASan will
  flag it. Guard it and pull it into a tested helper.
- v1 traps lose agent-addr and enterprise (never read from the PDU;
  `app/agent.cpp:1687-1760`), so the Agent column shows the UDP source,
  wrong behind NAT. An INFORM that arrives before the trap window exists
  is never answered (`:1670-1671`). The error-index path hides preceding
  varbinds and resets the running count (`:2066`).
- Windows connect failures read as timeouts: Winsock reports a failed
  non-blocking connect in `exceptfds`, which patches 0001 and 0002 do not
  pass, and the messages use `strerror` for Winsock errors.
- Every installation shares the engine ID `SnmpB_engine`
  (`app/agent.cpp:444`), against RFC 3411; generate and persist a
  random one. Done: a random 32-octet identity generated on first
  start and kept in the settings (`app/engineid.h`, tested in
  `tst_engineid`); a pre-seeded setting is honored.
- snmp++ ignores `asn_parse_int`'s result in `snmp_parse_vb`
  (`asn1.cpp:1548-1551`), so an oversized INTEGER shows uninitialized
  heap as a value: a patch 0009. Done: `0009-vb-parse-int-result.patch`
  guards the whole integer family (INTEGER, Counter32/Gauge32/
  TimeTicks/UInteger32, Counter64), releases the half-built value and
  fails the message. Regression-locked by `tst_vbparse`.
- Security nits: plaintext fallback file 0644 on its first save only
  (`setPermissions` before `commit`); the decrypted `agents.ini` working
  copy sits in the system temp directory all session and survives a crash
  (`app/agentprofile.cpp:60`); weak defaults (v1 `public`/`private`,
  NoAuthNoPriv, unlabelled MD5/DES/IDEA); four MIB fields unescaped in
  the trap pane (`app/trap.cpp:80-93`); clipboard TSV copies without the
  CSV formula guard (`app/queryview.cpp:468-512`); the RFC extractor's
  predictable `/tmp/<module>.tmp` (`app/mibeditor.cpp:1172-1174`).
  Per-trap reverse DNS on the GUI thread (only with ShowAgentName) and
  `SO_REUSEADDR` on the trap port are known trade-offs to document.
  Done: the trap pane escapes every inserted field (description and
  reference were already safe -- Qt's convertFromPlainText escapes,
  verified against the Qt source); the clipboard carries the CSV
  formula guard (`SnmpBExport::guardFormula`, tested in tst_export);
  the extractor uses QTemporaryFile; the decrypted working copy sits
  in the data directory, not system temp; a new profile's write
  community starts empty; MD5/DES/3DES/IDEA are labelled legacy in the
  USM dialog; the reverse-DNS trade-off is documented in traps.html.
  Two audit claims were corrected rather than fixed: the
  plaintext-fallback file is already owner-restricted after commit
  (both Publish paths); the `SO_REUSEADDR` claim was confirmed instead:
  `trapreceiver.cpp` sets it on the UDP trap socket on POSIX, and
  Windows is deliberately excluded there.

Verified clean in both rounds: the AES-256-GCM envelope, TLS posture
(floor 1.2, CA and peer verification required, identity check on by
default, pin checked in addition to the chain), the bounded trap drain
and 10 000-row cap, the CSV export guard, the request lifecycle's
ownership (no use-after-free across async callbacks), snmp++ logging at
every user-selectable level (no secret is logged), the manual browser
(qrc-only, no external links), and that no patch disables a security
check.

### 12.3 Tests

The tested modules are leaves and their assertions are real; the engine
has none. In order of value:

- An engine helper test now, before any split: the 12.2 OID-index helper
  and the value rendering in `tst_vbview` (after 12.4 step 1) against
  hand-built `Vb`s, including an OCTET STRING above the 5000-byte static
  buffer at `app/agent.cpp:1470`.
- Loopback integration: a committed `snmpd.conf` with throwaway USM users
  and a CTest fixture, so `usm-matrix` and `tcp-probe` run per push
  (promised at `tests/CMakeLists.txt:4-6`); the echo responder for
  the walk cases (non-increasing OIDs, the last TLS page).
- `tst_protectedstore` uses the real OS key store under the production
  account and file; on headless runners it skips the encrypted path, so
  at-rest encryption probably never runs in CI. Test mode plus a
  test-only key account, and a Secret Service in the Linux job.
- `tst_trapreceiver` binds a fixed port and has a case that cannot fail;
  `tst_netaddress` does a real DNS lookup.
- A `ci-tsan` preset; `windows-release` gaining the warnings-as-errors
  its job name claims; `reuse lint` in CI; per-test timeouts.

### 12.4 Structure: the engine split, in an order that works

The first round's order (extract `SnmpSession` first) is not workable:
the async callbacks are free functions casting `void*` back to `Agent*`,
a walk re-reads the profile combo box mid-walk, the trap receiver shares
the session, `MakeResultEntry` loads MIB modules and writes to the query
view, and `SetupForProfile` writes shared walk state. Steps, each with no
behaviour change:

1. Move `GetValueView`, `GetPrintableValue`, `GetNodeFromOid` and
   `ReportReason` into a widget-free `vbview.cpp` in the MIB library,
   with forwarding wrappers so `trap.cpp`, `mibselection.cpp` and the
   panels do not change. First engine code out of the `ui_mainw.h`
   include chain; enables `tst_vbview`. **done 2026-11-30** (the
   library is `snmpb_vbview`, the tests are `unit-vbview`, ten slots
   against the shipped MIB tree)
2. Make the setup path take its inputs: the walk root in `Request`, the
   varbind list as a parameter, no member reads or writes.
   **done 2026-11-30** (Request carries `oid`/`timeout`/`retries`; the
   setup writes only the caller's Request; the controller bridge in
   SendRequest mirrors the budget until step 3; the list is a plain
   parameter now - the writer is the varbinds dialog's
   VarbindsBuildList, which step 4 turns into the list's owner)
3. Capture the profile when an operation starts; give each operation a
   heap context passed as the callback data and owned past
   `SESSION_DESTROYED`. **done 2026-11-30** (every operation carries an
   `OperationContext` - root, budget, walk seed, page profile, loading
   policy, counters - as the snmp++ callback data; the mid-walk profile
   re-read is gone; the synchronous TCP/TLS page loop borrows its context
   with `own=false`; repairs step 2's stale-`theoid` walk regression;
   verified live: walk 36/35 objects, Get/Next/Bulk after, summary from
   the context counters, and the timeout wording (deadport profile,
   16999: "after 3s x 1 retries") straight from the context budget)
4. Then `SnmpSession` (owning the trap receiver), `TableWalker` made
   asynchronous, `VarbindsDialog`; `Agent` stays as a thin controller.
   4b done 2026-12-01: `SnmpSession` extracted - the SnmpbSession, the
   v3MP, the trap receiver and the event pump (notifiers + deadline
   timer) live and die with it; the transport ladder moved in verbatim
   and reports a dropped stack by clearing a flag instead of writing the
   settings. The rule from 4a's crash held: the session is constructed
   first thing in Init. Verified live: boot, walk 2548/2548 objects
   through the pump, Get, the timeout wording from the context budget,
   and the trap log binding udp:162 + udp6:162.
   4a done 2026-12-01: `VarbindsDialog` extracted, the dialog's list is a
   parameter, `usevblist`/`vblist`/`VarbindsBuildList` are gone. (A
   startup crash taught the ordering rule: a member moved into a
   sub-object must be constructed before the connects that name it --
   `connect()` took an uninitialized pointer.) The dialog drive needs a
   human click: the context menu eats synthetic input, same Qt wall as
   the menu bar. Live-verified by human click on the rig: sysDescr.0
   answered, "Finished: 1 request(s), 1 object(s)".
   4c done 2026-12-01: the table view is asynchronous -- `TableViewFrom`
   starts a staged walk (`TableWalkContext`: locator round, row locator,
   whole-row GET, v1 per-cell fallback) whose rounds come back through
   the pump, so the UI repaints and Stop works while a large or slow
   table fills. Same guards and wording as the sync walk it replaced
   (scope rule, strict-advance, "Finished: N row(s)"); a row GET that
   fails at the transport or PDU level now stops the walk with the
   reason instead of filing a row of "not available" and crawling on.
   Columns are carried as strings, not node pointers, so a MIB reload
   mid-walk cannot dangle. Verified live on the rig: sysORTable over TCP
   "Finished: 8 row(s)" with UI-alive probes mid-walk, and the deadport
   table view stays responsive through the full timeout window and ends
   with "Timeout: no response from 127.0.0.1/16999 after 3s x 1
   retries". 12.4 is closed: the remaining splits (AgentProfileData,
   AgentProfileStore, RfcMibExtractor) are future work, not blockers.

The same pattern later for `AgentProfileData` plus `AgentProfileStore`
(as `pollstore` already does) and a pure `RfcMibExtractor`.

### 12.5 CI and packaging, after the blockers

**Architecture policy (2026-11-29).** SnmpB ships 64-bit only, and this
is a decision, not a default. The Windows artefact is x64 (Qt 6 stopped
distributing 32-bit Windows binaries, and Windows 11 has no 32-bit
edition at all); the AppImage is x86_64 (the pinned linuxdeploy tooling
is x86_64); the dmg is arm64 (`macos-latest` is an Apple-Silicon runner
and Intel macOS is retired everywhere that matters). A 32-bit build
would mean compiling Qt from source for an audience that no longer
exists, and a universal dmg would double the download for the same
reason. The one multi-arch extension with real users behind it is an
aarch64 AppImage: `make-appimage.sh` already accepts the architecture,
so it is a container leg plus aarch64 tool pins and no code -- filed
here as optional, deliberately not part of the 2.0.0 release.

Done since the audit: `CPACK_PACKAGE_CONTACT` and `HOMEPAGE_URL` carry
real values, and the About box names `github.com/nt74-labs/snmpb` as the
project home, with SourceForge kept only as the original 2004-2017
credit. Also done (2026-12-01): vcpkg binary cache, Qt archive cache
and a cached dependency prefix on the Windows job, with the build steps
skipped on a cache hit -- the three minute-eaters on the one job that
rebuilt everything per push; the same patch tool on both build scripts
(both use `git apply`, strict, no fuzz; it works outside a repository)
plus a CI step that fails when a patch file matches one platform's glob
but not the other's, which is how 0007 and 0008 were silently skipped;
`xvfb-run` instead of `Xvfb & sleep 3` in the keyboard-audit step;
`cancel-in-progress` off in ci.yml and appimage.yml (it already
cancelled a main run); AppStream validation as its own CI step
(`make-appimage.sh` keeps `--no-appstream`, so validation must happen
elsewhere; the metainfo itself already carries the update information:
homepage, bugtracker, releases); `debian:12` pinned by its multi-arch
digest in both container jobs and `SOURCE_DATE_EPOCH` from the commit
timestamp fed to appimagetool; a build number in the MSI
(`SNMPB_MSI_BUILD`, WiX ProductVersion 2.0.0.N, artifact name
unchanged); script robustness (`curl -f` was already everywhere; the
Qt root and the dependency prefix now travel as `SNMPB_QT_ROOT` and
`SNMPB_DEPS_PREFIX` instead of hardcoded paths; `mktemp` in
`tools/help-shots.sh` -- it has no pipelines, so `pipefail` would
guard nothing; the linuxdeploy invocation in `make-appimage.sh` runs
through `die` instead of `set -e`'s bare exit); the "windows-11" jobs
renamed to what they run on.

One item retired rather than built: a single versions file for OpenSSL,
net-snmp and Qt. Only three pins are ours to name (snmp++ 4.0.2, Qt
6.12.1, the Windows net-snmp 5.9.5.2 default); they are adjacent and
cross-referenced in their build twins, and Qt's path now lives in one
job-level variable. OpenSSL and Linux/macOS net-snmp come from system
packages that a file of ours cannot pin -- the container digest and the
vcpkg baseline commit are the real pins for those. A fourth layer of
indirection across sh, cmd and YAML would not make a single version
more current.

Open: the dmg built and booted headless in CI (needs macOS runner
iteration; parked until the next packaging pass).

### 12.6 UX

- A wrong v1/v2c community and a dead agent both read as "Timeout: no
  response"; the status line should say so, with the budget it waited.
  Done: the wording names the target and the budget
  (`Timeout: no response from udp:127.0.0.1/161 after 3s x 2 retries`);
  the protocol cannot distinguish a wrong community from a dead agent,
  and the error catalogue explains exactly that.
- Profile timeout accepts 0 and whole seconds only
  (`app/agentprofile.ui:283-285`). Done: minimum one second, with an
  "s" suffix; whole seconds kept -- the underlying snmp++ budget is
  100ms units and a finer field would promise resolution the walk and
  get paths do not honour uniformly.
- The same timeout is worded three ways, one with a raw numeric code.
  Done: the remaining raw-code wording ("No response received:
  (N) text") now prints the reason in words only; the send-side and
  table wordings were already distinct-by-meaning (a request that
  could not be sent is not a non-response).
- The manual promises Esc stops a Table View (`tables-and-walks.html:24`).
  Done with 12.4 step 4c: the table walk is asynchronous and Stop ends it
  at the next callback ("Stopped after N request(s), M row(s)").
- The Varbinds dialog: inconsistent operation labels, mnemonics only on
  Close, a usage hint shown as a critical error. Done: the operation
  labels share one style (Get Next, Get Bulk), every button carries a
  distinct mnemonic, and the two selection hints are informational --
  picking nothing first is guidance, not a failure.

### 12.7 Documentation and handover

- References a contributor cannot resolve. Done 2026-12-01: personal paths
  (`~/projects/...` in the three probe scripts, `CHANGELOG.md`, ADR 0007,
  the patch README, `docs/mib-tree-design.md` and this document) now cite
  the reports by date and subject instead of local paths; lab host names
  (test-host, test-host, test-host) are gone from `CHANGELOG.md`,
  `docs/error-catalogue.md`, `docs/keyboard-audit.md`, `docs/release.md`,
  both workflows, the patch README and this document, replaced with
  "the lab host" / "the lab SNMP agent"; the lab subnet left the
  user-visible example text and the probe defaults and test literals
  (`app/netaddress.cpp`, `app/valueparser.cpp`, `app/queryview.cpp`,
  `tests/unit/tst_netaddress.cpp`, `tst_value.cpp`, `tst_valueparser.cpp`,
  `tst_querymodels.cpp`, the C probe tools) for RFC 5737 addresses
  (192.0.2.x). The measurement method was already recorded where the
  numbers live (`docs/error-catalogue.md`: date, host class, agent and
  client per table).
- `BUILDING.md`: the sentence saying no patches exist, CMake 3.21 against
  the presets' 3.25, an apt line that installs Qt 6.4 under a 6.8 floor.
  `docs/release.md` requires an integration suite that does not exist.
  `README.md` calls 2.0.0 a status although nothing is released.
- `docs/architecture.md`: two "Threading and event loop" headings (one
  empty), the stale QTimer claim, `trap.cpp` named as the receiver, 24 of
  52 sources missing from the key-files table, and nothing about the
  `Snmpb*` service locator or why the engine cannot be unit-tested.
- Translations: uk_UA ships 905 of 912 messages unfinished, and the
  template is stale; user-visible strings outside `tr()` in
  `netaddress.cpp`, `valueparser.cpp`, `tlssupport.cpp`,
  `mibdescribe.cpp`.
- New translations for the professional-application set. Done
  (2026-12-01): the template regenerated with `lupdate` (1050 strings),
  the four files with user-visible strings outside `tr()` wrapped
  (`QCoreApplication::translate` in the widget-free namespaces), and a
  batch pipeline in `tools/translate-ts.py` (an LLM API drafts, a
  second model reviews each chunk, placeholder parity is checked per
  string) produced machine drafts for uk_UA, zh_CN, ru_RU, sv_SE,
  el_GR, fr_FR, it_IT, es_ES, pt_PT - 1010..1050 of 1050 strings each,
  zero placeholder mismatches, all compiled by lrelease. English is the
  default language: the application loads a translation only when
  `SNMPB_LANG` is set, never from the system locale (a future
  in-application picker can build on that gate). The drafts still need
  native-speaker review before any locale is advertised as shipped -
  they sit behind the `SNMPB_LANG` gate until then; a raw machine pass
  is a starting draft, not a release. Wire encoding is unaffected:
  `tr()` works on `QString`, and the wire conversion (UTF-8) happens
  after.

- Input validation, whole-app pass (done 2026-12-01; the 2026-11-30
  audit lives in `input-validation-audit.md` in the working notes):
  the 2026-11-30
  community work established the pattern (validate at the trust boundary,
  refuse with a field-named message); extend it. Real bugs: an invalid
  OID ("foo", "1.3..2") sends a zero-length-OID PDU and fails with a
  library error instead of naming the field (validate at request time,
  `agent.cpp` SetupForProfile path); USM passphrases lack the RFC 3414
  8-octet minimum and the USM registration is now UTF-8; USM user name
  and context name lack the SnmpAdminString 255-byte cap; the context
  engine ID lacks the RFC 3411 5..32-octet hex check. Weaknesses:
  inline QIntValidator on the agent port (range is checked only at
  accept); clamp trap ports on settings load (bare `toInt()` can yield
  0); report an unparsable OID-typed varbind value instead of silently
  sending "0"; share the byte-counted community check with the test
  agent (its `maxLength` counts chars); explicit `.ui` maxima for
  MaxRepetitions/NonRepeaters; length caps on TlsSecName/TlsIdentity.
  Already OK, audited: trap ports, timeout/retries/poll bounds, test
  agent knobs, TLS paths/pin/min-version, agent address, engine ID
  generation, discovery range checks.

- Documentation currency pass: every replaced technology must read as
  replaced in the current-facing docs, with history kept only in the
  ADRs and the changelog. The 2026-12-01 audit found the repo already
  correct on the largest case - libsmi: README and BUILDING describe
  net-snmp as the MIB compiler and state libsmi is gone (ADR 0001),
  SECURITY.md lists it under removed dependencies with the CVE note,
  the release checklist verifies nothing is vendored, and no code or
  manual page references remain. Re-run the same sweep per release for
  the other replaced items: libtomcrypt (OpenSSL-only since 2.0), QWT
  (removed), SNMP++ 3.3.x references (4.0.2 is the floor), and any
  retired app-internal names (`usevblist`, `LibsmiBackend`,
  `SNMPB_WITH_LIBSMI`). Rule for future replacements: update README,
  BUILDING, SECURITY.md, `cmake/SnmpBDependencies.cmake` and the
  manual pages in the same change that removes the old dependency, and
  leave the before/after story to an ADR - never in the current-facing
  docs.

### 12.8 Order

12.1 in this sequence: 3 (legacy provider) and 2 (Windows TLS
non-blocking) as one Windows/packaging pass verified on a Windows host;
4 (credential downgrade); 5 and 6 (walk and status defects); 7
(discovery log); 10 (CI that fails when it should); 8 and 9 (notices,
source archive, release pipeline). The first release tag lands when 12.1
is clear. 12.2's walk-termination and SET-range items follow immediately;
12.3 and 12.4 run together, because each refactoring step adds its
tests; 12.5-12.7 are maintenance.

### 12.9 Upstream audit (2026-11-29): sources checked, nothing to adopt

Fetched and audited: the agentpp.com catalog and the snmp++
changelog (agentpp.com/download/changes_snmp++.txt), the snmp++ 4.x
API docs, net-snmp's README files and distributed-MIB notes, and the
Qt and CMake documentation portals. Findings the roadmap should keep:

- SNMP++ 4.0.2 is still the current release: the pin is current, and
  the nine-patch stack sits on maintained ground (4.0.2 itself fixed
  the poll()/TCP/TLS event-loop interplay and the first-request TLS
  timeout). When a later release appears, reconcile the patch stack
  against the changelog first, before any other step.
- The 4.0.2 poll() event-loop default does not affect this tree, for
  two independent reasons: the build defines `SNMP_PP_NO_POLL_SYSCALL`
  (both `tools/snmppp-build.sh` and the `SNMPB_SNMPPP_SELECT_LOOP`
  option in `cmake/SnmpBDependencies.cmake`), which removes the poll()
  based loop from the library entirely, and Agent's notifier bridge
  uses SNMPGetFdSets() + SNMPProcessPendingEvents(), the interfaces
  upstream keeps for applications with their own select loop.
- 4.0.1 made find_package(snmp++) and target_link_libraries() a
  complete consumer setup with OpenSSL on imported targets. We build
  from a patched source tree, so nothing changes; recorded as the
  reference if packaging ever moves to install-and-consume.
- snmp++ ships user-defined event/timeout queues (_USER_DEFINED_
  TIMEOUTS). Design input for 12.4: the walk deadline could live in
  snmp++'s own timeout machinery instead of a QTimer, should the
  engine split want less Qt inside the engine. Note, not a decision.
- net-snmp's mibs/ toolchain (smistrip, mibfetch, rfclist, and
  rfcmibs.diff - the accumulated fixes for RFC-extracted MIBs with
  parse-breaking defects) is a ready-made robustness corpus for the
  12.3 parser tests, and the proven route to a larger first-run MIB
  set post-2.0.0, if ever wanted.
- agentpp's own "MIB files" download (agentpp_mibs.zip, 15 KB, 2015)
  is just the MIBs for their AGENT++ agent framework - import
  material for anyone browsing an AGENT++ agent, not a library, and
  nothing to bundle. No agentpp product beyond snmp++ fits a
  manager: AGENT++ is agent-side, SNMP4J/AgenPro/MIB Designer are
  Java or commercial.
- Nothing in the Qt or CMake portals contradicts current practice;
  the CMake reference is downloadable as one QtHelp file (CMake.qch),
  useful as offline reference on the Windows test box.

### 12.10 Second audit (2026-11-30): blockers B1-B10, all fixed

A second full audit (four review legs plus tracing) found ten proposed
release blockers. All ten are fixed on this branch; the USM one was
additionally reproduced through the real dialog on the Windows test rig
before and after the fix.

- **B1 USM save destroyed the store and leaked passphrases** (reproduced
  live: empty 37-byte envelope published, snmp++'s plaintext temp file
  with decoded credentials left in `%TEMP%`, silent "success"). Fix:
  save into a private owner-only directory under a plain file name so
  the library's tmp-unlink-rename dance works, check `save_users`'
  return (`SNMPv3_USM_OK`), publish the protected store only on
  success. The test slot that had pinned the wrong in-place pattern was
  replaced with one that pins the failure shape and the working shape.
  Note: `agents.ini.bak`/`.bak2` empty envelopes found on the box were
  the same failure class in earlier sessions.
- **B2 trap properties pane** never resolved the notification: the
  subidentifier copy was lost in the walk rework. Restored.
- **B3 Preferences OK dereferenced a deleted widget** (splitter
  orientation applied after `setCentralWidget` had destroyed the
  parent). The dead "Horizontal Split" preference is removed: checkbox,
  settings key, manual row, state field.
- **B4 empty IpAddress SET** read `bytes.at(0..3)` of an empty array.
  The type's zero value is sent, per the parser contract.
- **B5 polls/watches accepted a REPORT PDU or a USM error as an
  answer.** One classifier (`Agent::Answered`: non-REPORT PDU, status
  within 0..18) now guards the single-GET (polls, watches), the
  walk-is-single-object GET and the table reader; REPORTs are reported
  by reason.
- **B6 patch 0009 left `asn_parse_string`/`asn_parse_objid` returns
  ignored.** New patch 0010 guards both; the objid path had been one
  malformed subidentifier away from publishing uninitialized stack
  bytes as a varbind value. Regression tests in `tst_vbparse`.
- **B7 TCP transport had no receive timeout** (connect and TLS were
  bounded; the data direction could block the GUI thread forever). New
  patch 0011 adds `SO_RCVTIMEO` with a setter; the application sizes it
  from the profile's timeout through the `snmpb::SetReceiveTimeout`
  shim.
- **B8 published documents contained false statements**: SECURITY.md
  claimed an unpatched snmp++ (it ships eleven audit patches) and a
  maintainer address that was never listed; the passphrase-at-rest note
  did not match what the store keeps; README advertised VACM
  management the app calls agent-side. All corrected.
- **B9 the audit-ui CI job could not fail** (findings printed, exit 0
  always). The script now exits non-zero on any finding.
- **B10 AppImage tools were fetched from the moving `continuous` tag
  and never hash-checked.** appimagetool is pinned to 1.9.1 and all
  three tools are SHA-256-verified in both workflows.

Corrections to our own records that rode along: the CHANGELOG and 12.5
text now say `SO_REUSEADDR` *is* set on the UDP trap socket on POSIX
(`trapreceiver.cpp`); 12.9's poll() note now gives the real reason
(`SNMP_PP_NO_POLL_SYSCALL` in both build paths, plus the notifier
bridge); troubleshooting.html quotes the current timeout sentence.
