# ADR 0010 — One SNMP engine: the wire moves to net-snmp

- Status: implemented and validated on Linux and Windows release builds (2026-12-07: stages 1-6b complete - the seam, the trap receiver, the agent simulator, the manager adapter with v3/TCP/TLS, the flip (6a: the app constructs the net-snmp engine through the neutral factory; the walk machines, TLS paths and the USM dialog own no snmp++ types), and the excise (6b: snmp++ sources, patches, build tooling, CI steps and license rows removed; ADR 0004/0006/0007/0008 superseded); the test matrix became 33 suites when the four snmp++-only suites went with it. 2026-12-09: the Windows round trip passed - the tree and net-snmp 5.9.5.2 built with MSVC against vcpkg OpenSSL, 33/33 under ctest, the MSI built and installed, and the installed app driven through its UI (v2c Get/Next/Bulk/Walk against the machine's own SNMP service, coldStart traps received); the round trip's two Windows-only finds (uninitialized seeded profile members, the re-listen double bind) were fixed and regated. The Linux gates remain gcc + asan green on the final tree.)
- Date: 2026-12-05
- Relates to: 0001 (net-snmp MIB backend), 0002 (no agent++), 0004 (select loop), 0006 (transport and TLS), 0007 (TCP patch), 0008 (TLS transport)

## Context

SnmpB carries two SNMP protocol stacks. snmp++ 4.0.2 is the wire: sessions,
requests, the trap receiver, TLS/TSM, USM crypto. net-snmp 5.9.5.2 is the
knowledge: MIB parsing, OID names, value rendering (ADR 0001). The split was
right when the wire was small; measured today it is not:

- The wire side carries eleven patches (ADRs 0006, 0007, 0008): TCP and TLS
  client defects (0001, 0002, 0011), TSM/v3 response correlation (0003-0005),
  an MSVC include break (0006), and output/parse correctness (0007-0010).
  ADR 0008 documents the resulting limit: TLS requests run synchronously
  because the asynchronous path cannot correlate responses.
- The process runs two USM implementations, two engine-ID stories, two
  event-loop integrations and two CVE surfaces, each re-verified per release
  on three platforms.
- snmp++ 4.0.2 cannot receive traps over TCP or TLS at all (ADR 0006 §6) and
  has no DTLS transport.
- net-snmp is already a pinned, patched, three-platform build dependency.

A survey of the net-snmp application API at v5.9.5.2 (upstream sources, cited
inline) found the facts this decision rests on:

1. A foreign event loop is supported and is what snmptrapd itself runs:
   `snmp_select_info` -> `select` -> `snmp_read`/`snmp_timeout` ->
   `run_alarms` (apps/snmptrapd.c:480-522). `snmp_alarm` must be switched out
   of SIGALRM mode for a foreign loop (snmplib/snmp_alarm.c:295-326;
   snmp_alarm(3) calls the select mode "Recommended").
2. The wire's blocker is Windows configuration, not the API. With
   `--with-ssl` the MSVC build compiles the TLS/DTLS transports
   (win32/libsnmp/Makefile.in:96-102), but TSM is never registered:
   win32/snmpsm_init.h contains only `init_usm();` and win32/Configure never
   regenerates it. Autoconf's default is the same
   (`security_def_list="usm"`, configure:25124). The TLS sources carry no
   WIN32 exclusions; README.win32 is silent on TLS; no OpenSSL-enabled
   Windows CI exists upstream.
3. One snmp++ session serves any target; one net-snmp session is bound to one
   peername at open (`_sess_open` -> `netsnmp_tdomain_transport_full`,
   snmp_api.c:1701/1706).
4. Sending notifications is `snmp_pdu_create` + `snmp_add_var` + `snmp_send`
   (TRAP/TRAP2: sent once, never retried) or `snmp_synch_response` (INFORM:
   retried at a fixed interval under `UCD_MSG_FLAG_EXPECT_RESPONSE`,
   snmp_api.c:5437). A v3 sender must persist its own engineBoots/engineTime
   or receivers report notInTimeWindow.
5. Receiving is session callbacks: one session per listener in one select set
   (`udp:162` and `udp6:162` are two sessions), unmatched PDUs delivered to
   `sess.callback` (snmp_api.h:328-333), INFORMs answered on the same
   session, v1-to-v2 trap-OID conversion remains application work (the trap
   panel already does it), and v3 authentication failures arrive as callbacks
   with `s_snmp_errno` set - reportable, not silent.
6. RFC 5343 context-engine-ID discovery is native
   (`snmpv3_engineID_probe`, snmp_api.c:1385-1520) - the request our TLS path
   hand-rolls today.
7. `init_snmp()` reads snmp.conf into the process;
   `NETSNMP_DS_LIB_DONT_READ_CONFIGS` preserves the app's current posture
   (app/netsnmp_backend.cpp already avoids config files).
8. There is no CMake support upstream (Perl win32\Configure + nmake on
   Windows, autotools elsewhere); cmake/FindNetSNMP.cmake already copes.
9. Manager-side TLS identity is `session.securityName` with securityModel TSM;
   the transport verifies the certificate chain; cert-to-name mapping
   (`certSecName`) is agent-side; trust is a PEM file or hashed directory,
   matching ADR 0008 §3. Per-connection verify/min-version controls do not
   exist at session level - TLS settings are library-level tokens.
10. net-snmp 5.10 is in rc (rc1, 2026-11-07). Its delta that matters here: a
    fully asynchronous, non-blocking TLSTM with securityName derived from the
    verified chain, 64-bit Windows SOCKET handling fixes, a
    `snmp_poll()`/`snmp_sess_poll()` split, `IPV6_RECVPKTINFO`, and a large
    MIB-parsing speedup.

## Decision

1. End state: net-snmp is the only SNMP protocol implementation in SnmpB.
   snmp++ is excised when the parity gates below pass, not before. The
   migration is a strangler, not a rewrite; the tests are the contract, as in
   ADR 0001.

2. Stages, each gated by the full matrix (unit tests, lab gcc + asan, Windows
   MSVC, CI):

   - Stage 1 - Seam. A `SnmpEngine` interface over manager sessions
     (target/session setup, request operations, response callback, error
     taxonomy). The snmp++ path becomes its first adapter with zero behaviour
     change.
   - Stage 2 - Simulator. The notification sender and its round-trip test
     land on net-snmp: v1 (enterprise, agent address, generic/specific,
     uptime), v2c/v3 (`sysUpTime.0` + `snmpTrapOID.0`), and informs. The
     sender defaults to 127.0.0.1:162 with any host and port; the receiver
     defaults to 162 on all interfaces with any port. This is net-snmp's
     native ground (apps/snmptrap.c, apps/snmptrapd.c) and the first wire
     code to move.
   - Stage 3 - Trap receiver. Listeners become net-snmp sessions in one
     select set (udp + udp6 today; tlstcp/dtlsudp now reachable); INFORM
     replies go back on the received session; v3 failures surface in the log
     instead of silence.
   - Stage 4 - Responder BER. The agent simulator's responder re-encodes on
     net-snmp's asn1/PDU API.
   - Stage 5 - Manager path. GET/GETNEXT/GETBULK/SET/WALK/table over the seam
     with net-snmp as the second adapter: USM/v3 (native engine probe;
     engineBoots/engineTime persistence as app/engineid.h already does), TCP,
     TLS/TSM. Golden walk parity against the snmp++ adapter; the TLS fixtures
     and the trap receiver's TLS paths are the TLS contract.
   - Stage 6 - Flip and excise. net-snmp becomes the default and only
     adapter. Delete tools/snmppp-build.sh, tools/snmppp-build.cmd,
     patches/snmp++/, app/snmpcompat.h, the snmp++ license entries and CI
     steps; mark ADR 0007 superseded and ADRs 0006/0008 superseded for the
     wire; CHANGELOG.

3. Seam rules. The event loop stays under Qt's control (ADR 0004's rule, now
   for net-snmp): one select-driven pump via `snmp_select_info`,
   `snmp_read`, `snmp_timeout`, `run_alarms`, with
   `NETSNMP_DS_LIB_ALARM_DONT_USE_SIG` set before `init_snmp()`. On Windows
   the pump is timer-driven with a short timeout or a wakeup socket pair,
   never a signal, and the `numfds` output is ignored on Winsock
   (snmp_api.c:6611-6630). The `snmp_sess_*` family is not mixed with the
   global session family (snmp_sess_api(3) warning).
   `NETSNMP_DS_LIB_DONT_READ_CONFIGS` is set: the application obeys its
   profiles, not a config file.

4. The spike is the acceptance gate, run on Windows and the Linux CI before
   stage 2 merges:

   - S1 pump: a Qt-timer pump (`snmp_select_info` + `select` with a zero or
     short timeout + `snmp_read`/`snmp_timeout`) meets the socket-notifier
     contract measured in the ADR 0004 rework (idle CPU and latency floor).
     Measured 2026-12-05 (Windows 11 VM, Qt 6.12.1, real window): the 5 ms
     pump with timeBeginPeriod(1) holds 0.89 % idle CPU and p50 4.99 ms /
     p95 5.41 ms over 200 loopback GETs; at 10 ms without it, 0.23 % idle
     CPU and a ~10 ms granularity-bound floor (Qt 6 no longer raises the
     Windows timer resolution itself); the UI heartbeat showed no drift in
     any run. SNMP sockets stay unregistered with Qt, so the
     select/QSocketNotifier mixing question does not arise. Windows note:
     the application owns Winsock startup - the net-snmp apps call
     SOCK_STARTUP in main(), and without it every transport open fails
     with SNMPERR_BAD_ADDRESS.
   - S2 TLS+TSM on Windows: rebuild net-snmp with `--with-ssl` against our
     OpenSSL; measure transport open and a v3/TSM session. Predicted from
     source: the transport opens, the TSM session fails with
     `SNMPERR_UNKNOWN_SEC_MODEL` until win32/snmpsm_init.h registers TSM.
     The fix is ours: a second carried net-snmp patch (TSM init plus
    `--with-ssl` plumbing in tools/netsnmp-build.cmd), owned like the
    snmp++ stack was. Measured 2026-12-05 (Windows/MSVC, OpenSSL 3.6.5
    via vcpkg): the transport opens, TSM resolves, the TLS context
    creates with an indexed client identity, and a full GET completes
    over TLS/TSM against a loopback snmpd. The certificate store is
    index-based: certs are scanned from the SNMPCONFPATH tls/
    subdirectories (ca-certs, certs, private), and localCert names a
    certificate by fingerprint or indexed filename.
   - S3 trap parity: udp/udp6 listeners in one set; a v2c trap, a v2c inform
     (retransmission stops on our reply), an authenticated v3 trap, a
     wrong-passphrase trap (reported, not silent), and a flood that must not
     starve the UI. Measured 2026-12-06 on Windows: udp + udp6 listeners
     in one select set (the win32 build needs Configure --with-ipv6 for
     the udp6 domain - now in tools/netsnmp-build.cmd); v1/v2c/v3 traps
     and the inform-with-reply all delivered, retransmission stopped on
     the reply; a 500-trap flood fully received within 5 s with a
     drain-until-dry pump (one snmp_read call consumes one datagram, so
     the pump loops until select is dry). One substitution: the
     wrong-passphrase case ran as a stale engine-boots trap (the
     single-process harness shares one USM table). Finding: the
     trap-receive path accepts stale boots/time (RFC 3412 enforcement
     applies to reportable PDUs); the stage-3 receiver adds its own
     lcd_time check if strictness is wanted.
   - S4 sender: v1/v2c/v3 trap and inform to the S3 sink; retry behaviour
     matches the knobs; v3 sender boots/time survive a sender restart.
     Measured 2026-12-06: v1 (enterprise, agent address, generic/
     specific, uptime), v2c and v3 (sysUpTime.0 + snmpTrapOID.0 + the
     sending engine's contextEngineID) all sent and received; traps
     fire once, the inform retried until answered; the sender's
     boots/time registered via set_enginetime before the first send.
   - S5 hygiene: `init_snmp("snmpb")` with `DONT_READ_CONFIGS` against a
     hostile ~/.snmp/snmp.conf changes nothing in the MIB tree, the USM
     state, or the log handlers.

   S2 gates the decision: if TLS+TSM cannot be made to work on Windows with
   an owned patch, the decision reverts to snmp++ on the wire and this ADR is
   marked rejected with the measurement. A partial migration (UDP/TCP on
   net-snmp, TLS on snmp++) is rejected: two engines forever is what this
   decision exists to end.

5. Version. The migration base is 5.9.5.2 (pinned, surveyed line-by-line).
   The one accepted reason to start on 5.10.rc1 instead is a measured S1/S2
   failure of the synchronous TLSTM under the Qt pump that 5.10's asynchronous
   TLSTM fixes. Otherwise 5.10 is evaluated after it goes final; the seam
   makes that bump a one-adapter change.

6. Known architectural gaps, accepted: session-per-peername (the LAN
   discovery scan violates the session model and is reworked in stage 5 -
   per-probe sessions or raw sockets); error taxonomy rebuilt
   (`SNMPERR_*` vs snmp++'s classes); callbacks are not invoked on close, so
   shutdown ordering is explicit; PDU memory is manual (small app-side RAII
   wrappers); TLS verify/min-version move from a per-connection API to
   profile-level tokens; USM user serialisation stays app-side (it already
   is).

## Rationale

- The strangler order puts each stage where the risk is lowest and the value
  highest: the seam is mechanical, the simulator is net-snmp's native ground
  and buys the sender feature mid-migration, and the manager path - where the
  eleven patches' defects would have to be re-proven - lands last, with
  golden parity tests as the gate.
- Two engines forever repeats the measured past: correlation-class defects
  (patches 0003-0005) are architectural, not library-specific; net-snmp
  variants would be found and fixed anyway. Owning one stack halves the CVE
  surface, the build matrices and the release checks.
- The spike exists because one item is genuinely unknown: no OpenSSL-enabled
  Windows build is exercised upstream, README.win32 is silent on TLS, and the
  TSM registration gap is real. Everything else in this ADR is documented
  behaviour with citations.
- The application is unreleased. There is no compatibility window to keep,
  no users to migrate, and the six stages cost less now than at any later
  point.

## Consequences

- Easier: one USM and one engine-ID story; RFC 5343 discovery native;
  TLS/DTLS trap reception becomes reachable (impossible on snmp++ 4.0.2);
  the simulator's sender lands on its final engine; MIB and wire share one
  version and one upgrade path; per-peer connection limits, frame timeouts
  and TCP_NODELAY arrive with the stream transports.
- Harder: the discovery scan rework; error classification rebuilt in the
  response gating; explicit shutdown ordering; TLS settings move to
  token/profile level; the Windows net-snmp build gains an OpenSSL dependency
  and a second carried patch (tools/netsnmp-build.cmd's "USM crypto belongs
  to snmp++" reasoning retires).
- Risks, watched: the pump contract (S1) may cost the socket-notifier wake-ups
  on Windows - the timer pump is the measured fallback, not an assumption;
  correlation defects may resurface as net-snmp variants and go upstream as
  bug reports with reproductions; Windows TLS remains undocumented upstream,
  so our CI carries the only OpenSSL-enabled Windows verification we know of.
- Unchanged: the Qt UI, profiles, USM and secret stores, the MIB backend,
  packaging, i18n, manuals, and the test suite as the contract.
