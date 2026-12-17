# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versioning follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed

- **Listening on the standard trap port (162) from the AppImage now works
  on all three elevation routes.** Two defects stopped it on Linux. The
  helper shipped inside the AppImage's squashfs mount is invisible to
  root — the AppImage runtime mounts its FUSE filesystem without
  `allow_other`, so `pkexec` and `sudo` both failed the helper with
  "command not found" while the invoking user saw the file fine — and the
  helper is now staged onto the user's regular cache filesystem, with the
  elevated run using that copy (refreshed whenever the bundled helper
  changes size). And the sudo fallback, the GUI's own password dialog
  used when no polkit agent answers, never worked at all: the helper
  demands `PKEXEC_UID`, which only pkexec exports, so it exited before
  binding even with a correctly typed password — it now accepts
  `SUDO_UID`, sudo's equivalent, and applies the same socket-ownership
  proof. Both are pinned by tests (an unidentified invoking user is
  refused before any socket work; `SUDO_UID` reaches the socket stage).

## [2.0.0] - 2026-12-16

### Security
- **A locked or unreachable credential store no longer downgrades the
  stored credentials.** The store layer reported one flat outcome, so a
  keyring that failed *right now* — locked at login, unlock prompt
  dismissed, D-Bus not ready — was treated like a machine that has no
  store at all: the encrypted `agents.ini` and `usm_users.dat` were
  moved aside as `.undecryptable` (the profiles looked lost), and the
  next save stored the communities and passphrases in **plaintext**
  with no user-visible notice. Failures are now classified: a platform
  with no store, or a key known lost, keeps the documented plaintext
  fallback as before — now announced on the query status line, once,
  not only on stderr — while a store that exists but cannot service the call
  refuses the operation: the envelope stays byte-identical where it is,
  the save is declined with a message that names the cause, and
  everything decrypts again once the store answers. The macOS path no
  longer responds to a denied Keychain by generating a replacement key
  that would strand every existing envelope. The refusal and fallback
  branches are pinned by tests (injected store providers), so they run
  in CI regardless of the runner's own keyring.

- **The credential files are owner-only and encrypted at rest.** `agents.ini`
  holds the read and write communities and the TLS key passphrase, and
  `usm_users.dat` holds the USM authentication and privacy passwords in
  plaintext (snmp++'s storage format). Both are now stored as AES-256-GCM
  envelopes (OpenSSL EVP, no home-grown cipher), under a 256-bit file key
  that lives in the operating system's own credential store — the Keychain
  on macOS, DPAPI on Windows, libsecret's Secret Service on Linux — so the
  files a user backs up or syncs carry neither secrets nor the key next to
  them. Where no OS store exists (a headless Linux machine), the files stay
  plaintext, restricted to the owner, and a one-time warning says so; that
  downgrade is deliberate, not a failure. The envelope format is versioned,
  and the purpose string is authenticated data, so a blob copied from one
  file into the other fails authentication rather than decrypting into
  plausible garbage; a file that cannot be decrypted — the key was lost,
  the homes were copied to another machine or user — is set aside as
  `<name>.undecryptable` instead of destroyed, with a warning naming both
  paths. Three suites pin the contract: `unit-filecrypto` (pure crypto:
  round trip, wrong key, wrong purpose, tampered byte, truncation),
  `unit-protectedstore` (the publish/read-back bridge between the
  plaintext-path libraries and the envelopes, exercising whichever branch
  the machine supports), and `unit-secureconfig` (the owner-only
  restriction). Windows needs nothing extra in code: the data directory
  lives under `%APPDATA%`, whose inherited ACL grants only the user and the
  administrators; the manual documents that.

- **Get of a scalar node names its instance; a node Get explains itself.**
  Selecting a scalar in the MIB tree (or typing `sysName`) and pressing Get
  used to round-trip a guaranteed noSuchName and show the library's bare
  "Variable does not exist" - which read like the browser had stopped
  working. Two changes, following what the reference browsers do and what
  RFC 2578 s7.1.13 actually says (a scalar OBJECT-TYPE is instantiated as
  its OID plus `.0`): Get of a bare scalar node now names the instance
  (`sysName.0`) and returns the value, and an error row for a Get that
  names a group, table or column node says so - "⟨oid⟩ is a group node,
  not an instance; use Get Next, Bulk or Walk to reach the instances below
  it". Get Next, Get Bulk and Walk keep the OID verbatim: a node is a
  legal seed for all three.
- **The agent simulator listens on IPv6.** The simulator dialog gains an
  *IPv6* checkbox: ticking it binds the same query and trap ports on the
  IPv6 wildcard addresses, so `udp6:[::1]:10161` and `tcp6:[::1]:10161`
  answer alongside the IPv4 listeners, and the LED panel names the
  family (`udp6 port 10161, tcp6 port 10161`). TLS binds its IPv6 twin
  from the same checkbox; the certificate settings are shared with the
  IPv4 TLS listener. One address family, one checkbox — a per-transport
  split would ask a question the wire protocol cannot answer (RFC 3417
  §3).
### Added

- **The agent simulator sends traps and informs.** The simulator's
  dialog gains a *Sends traps* section: point it at a receiver - the
  application's own trap console, or any management system - pick
  SNMPv1, v2c or v3, and fire the standard notifications (coldStart,
  linkDown, ...) or any custom OID, resolved by name from the loaded
  MIBs. v1 and v2c send with a community; v3 sends as a user from the
  application's USM table, with the security level following the user's
  authentication and privacy protocols. An inform waits for the
  receiver's acknowledgement and reports the answer. Extra varbinds go
  in as `OID=type:value` lines; count, delay and drop-every-Nth knobs
  exercise a receiver's timeout and deduplication paths, and every
  notification, answer and refusal lands in the event log.

- The result views use banded rows and highlight the row under the pointer.
  The hex pane aligns bytes with their ASCII characters and lets you select
  and copy a byte range. MIB tree icons distinguish node types in both themes.
- **A fresh install has someone to talk to.** The Remote SNMP Agent
  combo started empty: before anything could answer, a new user first
  had to invent a profile. The first run now offers both profiles the
  old first-run code meant to give it -- `localhost` (127.0.0.1:161)
  and `localhostipv6` ([::1]:161), SNMPv1 and v2c enabled, community
  `public` -- enough to exercise an agent on the same machine with
  either classic protocol. The constructor block that was supposed to
  create them had been broken by later refactors: it published an empty
  agents.ini and deleted what it had added, which also closed the gate
  on every other first-run default. Their creation now lives at the end
  of ReadConfigFile, as data. The profiles stay in memory until the
  first profile edit persists them, and reappear whenever a session
  loads an empty profile list: an older binary or a crash mid-save can
  publish an empty envelope as easily as a deliberate wipe, and the two
  states cannot be told apart, so the localhost floor always applies.
- **A fresh install browses in names from the first start.** The MIB
  collection always shipped the standard modules -- over 300 IETF and
  IANA files -- but nothing loaded them until the user found the
  library and pressed Load, so ifDescr.1 and memTotalReal came back as
  raw numbers; the first walk is exactly the moment a new install is
  opened to make work. The first run now seeds the preload list with
  the curated skeleton that mirrors `mibs/CORE.list`, minus the
  modules the net-snmp backend already carries in its binary:
  interfaces and the IANA types, the IP/TCP/UDP stack, bridge, host
  resources, entity inventory and sensors, the SNMP coexistence
  modules, and notification logging with the DISMAN and RMON sets.
  The seed applies only while no preload list has ever been stored --
  a trimmed list is the user's choice and it stays made -- and any
  module accepted afterward persists the seeded set as its own. A
  headless unit suite pins the seed, the stored-list override, and the
  exact module set -- on every platform CI builds. And the build tree
  now stages the collection beside the binary after each build -- the
  relative layout every install already uses -- so a developer's raw
  build browses like an install instead of an empty tree.
- **Walks end when the OID stops increasing.** All four walk loops --
  the async GETBULK walk, the TLS walk, the table view and the
  instance-selection list -- re-seed each next request from the previous
  page's last OID, and none checked that the OID actually advanced: an
  agent that answers with the OID it was asked for (or a profile whose
  NonRepeaters covers the walk's single seed) made every walk repeat one
  identical request forever, and only Stop -- unavailable in the TLS
  walk and the selection dialog, both stuck on the GUI thread -- could
  end it. Every loop now requires the seed to strictly advance and ends
  with `OID not increasing` (the words `snmpwalk` uses), keeping
  whatever it already collected; the Finished summary no longer
  overwrites an error status in the results pane.
- **A tag now produces the whole release.** A push of an annotated `v*`
  tag runs `release.yml`: a preflight refuses a tag whose version
  disagrees with `project()`, `vcpkg.json`, the AppStream release entry
  or the CHANGELOG section, and refuses a tag that is not on main; then
  the AppImage, the MSI and the dmg are built from the tagged commit
  (recipes verbatim from the CI jobs, tests included), the
  corresponding-source archive is wrapped beside them, and a draft
  GitHub release opens with one SHA256SUMS over all five assets and the
  CHANGELOG section as the notes. An rc tag names its artefacts
  2.0.0-rc.1 and drafts from `[Unreleased]`; a final tag requires its
  dated section first. dmgs ship unsigned until signing certificates
  are configured as secrets -- and docs/release.md now tells the truth
  about the signing order: cpack cuts the image from its own staging
  copy of the install rules, so signing a `dist/` copy, as the old
  checklist ordered, never reached the dmg.
- **The bundled third-party notices travel with every artefact.** The
  redistributor's obligations for the components the packages bundle --
  Qt 6 and its ICU build, OpenSSL 3 with the legacy provider module,
  net-snmp and snmp++ -- were unmet: the artefacts carried only SnmpB's
  own GPL text, and the installer's licence page claimed no
  third-party code was bundled while miscalling snmp++ GPL-licensed.
  Every artefact now installs a licenses directory -- the verbatim
  upstream notice texts under an umbrella THIRD-PARTY-NOTICES.txt that
  names each component, its licence, its homepage and its source
  availability, the Qt LGPL entry with the three-year written offer --
  into the MSI, the AppImage and the macOS bundle, and the installer's
  licence page now tells the truth about what ships beside it.
  `tools/make-source-archive.sh` produces the corresponding-source
  tarball (this project's tree with every patch under patches/) and its
  checksum, ready to attach to every public release.
- **A built-in manual, opened by F1 where you are.** Pressing F1 opens the
  page for the focused dialog or panel — the profile dialog opens the
  profiles page, the USM dialog the SNMPv3 page, a results row the
  tables page — and anything unmapped opens the contents. Help → Manual
  opens the same document from the menu, and Help → Keyboard Shortcuts
  opens its shortcuts page. The twenty topic pages follow the
  ISO/IEC/IEEE 26514 structure for user information (one task per topic:
  purpose, prerequisites, numbered procedure, result, see-also; getting
  started, how-to, reference, troubleshooting, terminology), and the
  troubleshooting page quotes the exact strings the application prints,
  from the same catalogue the tests use. Everything is semantic HTML
  compiled into the binary — readable offline with nothing installed —
  and the screenshots are regenerated by `tools/help-shots.sh`, never
  hand-edited. A new `unit-manual` suite keeps the set honest: every
  link resolves, every topic is on the contents page, every F1 mapping
  names a page that exists, and the browser navigates.
- **The keyboard shortcut set is deliberately small** (13 keys, from 24).
  The platform-standard keys stay — Ctrl/Cmd+N/O/S, find and replace,
  F5, Esc, F1 — plus the two domain keys worth muscle memory (Import
  MIBs, Verify MIB Syntax). What went: the eight numbered pane keys
  (the View menu and the tabs do that job), and the one-off domain keys
  (Check Syntax, Format Document, MIB Library, Bookmark, Varbinds,
  Create Poll), which remain one menu click away with their mnemonics.
  SNMP operations deliberately have no global keys: they belong to the
  object you clicked, in the operations menu, the way comparable SNMP
  clients do it. The shortcut audit table and the manual's shortcuts
  page are the same list.
- **Windows 11 as a buildable platform.** `cmake --preset windows-release`
  configures, builds and links `snmpb.exe` with MSVC 19.44, passes
  **18/18** CTest suites, and the application runs — a headless
  (`QT_QPA_PLATFORM=offscreen`) launch with the existing
  `SNMPB_AUTO_QUIT_MS` hook starts the window, loads the MIB tree and exits
  through the normal teardown path with exit code 0. Getting there took:
  `cmake/FindNetSNMP.cmake` (net-snmp discovered via a config package,
  pkg-config, or a manual `NETSNMP_ROOT` search with the version gate parsed
  from the generated `net-snmp-config.h` — vcpkg has **no net-snmp port**
  and upstream ships no Windows binaries since 5.7.0, so `tools/netsnmp-build.cmd`
  builds the win32 tree from the same tarball the lab tests, as DLLs so its
  CRT matches the process-wide one); `tools/snmppp-build.cmd` (the Windows
  twin of the .sh, same SHA-pinned tarball and patches); `vcpkg.json`
  (OpenSSL, the one dependency vcpkg serves); `ws2_32` linked for the app,
  the trap receiver and the net-address test on Windows; and MSVC hygiene in
  `SnmpBWarnings.cmake` (`/W4 /utf-8 /permissive-`, `WIN32_LEAN_AND_MEAN`,
  `NOMINMAX`). The Unix discovery paths are byte-for-byte unchanged — the
  macOS and the lab host suites pass through the new module.
- **Two upstreamable dependency patches.** `patches/snmp++/0006-msvc-transport-includes.patch`
  guards the three unconditional `<arpa/inet.h>` includes in snmp++'s
  transport files (MinGW supplies the header, MSVC does not — this is what
  kept the library unbuildable on MSVC; a no-op on Unix). And a new patch
  series `patches/net-snmp/0001-win32-missing-exports.patch` adds the
  missing `NETSNMP_IMPORT` to `netsnmp_init_mib_internals`, `which_module`
  and `snprint_octet_string` — without it the win32 DLL simply does not
  export functions the MIB backend calls (Unix exports every symbol by
  default, so only the MSVC link noticed: `LNK2019` ×3, exports 649 → 652
  after the patch).
- **A code-audit remediation phase in the roadmap, ordered before the manual.**
  A full audit of the 2.0 codebase (strict rebuild, two automated sweeps, every
  claim hand-verified) is written up as Phase 7A in `docs/roadmap.md`, between
  the finished Phase 7 and the manual — the manual stays the last roadmap point,
  because a troubleshooting page must not document behaviour the audit found
  unsafe. The phase carries the six memory/threading defects the audit confirmed
  (a stack buffer overflow and a null dereference in the discovery path, a
  `UTarget` leak on failed TLS setups, GUI access from the discovery worker
  thread, uninitialised target/PDU pointers, and signal connections that
  accumulate on every OID pick), the two Windows 11 build blockers that mean
  that deliverable has never been attempted (net-snmp only discoverable through
  pkg-config, and POSIX-only headers in the TLS support), the Qt 6.12
  deprecation set with the three `-Wno-error=` lines that would let CI pass
  green with them present, the polling request path that the trap receiver
  already replaces with `QSocketNotifier`, the dead code (38 of 44 resource
  entries, nine dead members, two flags gating five dead branches), and the
  CI matrix that would have caught most of it. Full detail with reproduction
  commands: the 2026-11-24 code-audit report.
- **The audit's acceptance rows are scripted and re-runnable
  (`tests/tools/`).** Four vision-free GUI drivers cover the defects that
  need a running app to fire — A7 (dialog-close-then-reload),
  A9 (an agent answering the table root as an instance, driven by a
  stateful echo responder), A8 (a non-ASCII profile name round-tripped
  through the settings and read back by render comparison + OCR), and
  A10 (reload-then-Find-Next, pixel-hash determinism) — plus
  `acceptance-run-all.sh`, which drives each row against the audit
  baseline and HEAD and asserts the expected verdict pair: every defect
  fires under ASan on the baseline and is clean on HEAD (measured
  2026-11-25, all rows green). The scripts carry their own lab lessons:
  window clicks go through `xwininfo` (xdotool reports the WM frame),
  context menus need one more Down than the item count, and pixel
  hashes are raw RGB because ImageMagick stamps PNG metadata with a
  creation time.
- **An error catalogue and a keyboard-only audit, in `docs/`.** Phase 6's two
  text deliverables are written down where the next person will find them:
  `docs/error-catalogue.md` lists every failure the application can show — exact
  string, surface, cause, remedy — and `docs/keyboard-audit.md` documents the
  harness, the eight dialogs it drives, and what it caught. Both are fed by
  measurements on the lab agent, not by reading the source.
- **The MIB Library names what did not load, instead of leaving it `Pending`.**
  A module that was preloaded, had a file in the index, was handed to the
  compiler and still never appeared in the tree used to sit on "Pending"
  forever with no reason. It now shows **Not loaded** with the explanation, and
  the state is recorded per module rather than only printed to the log. The
  measured case — `CISCO-IP-STAT-MIB`, which net-snmp 5.9.4.pre2 refuses once
  any other module has been parsed but accepts as the first thing it reads — is
  handled rather than reported: the library retries failures on a fresh tree
  with them at the front and records the set in `mibfirst`, so the retry costs
  one rebuild on the first start and never again. Two guards keep that from
  turning into its own problem: a file that fails even when read first is
  recorded in `mibstuck` and is not retried again (otherwise every start would
  pay two tree builds forever), and a retry that loses more modules than it
  saves is undone — net-snmp's parser carries a failed module's pending imports
  into the next file, and no single MIB is worth a tree missing fifteen others.
- **A `Shadowed` state for modules defined twice.** A module that exists in
  both the collection and a search path is listed twice, and both rows used to
  read "Loaded" because the check is per module name. The row whose file is not
  in use now reads `Shadowed`, its tooltip names the file that wins, and the
  footer counts them (`· 5 shadowed`).
- **TLS transport per agent profile (RFC 6353 + TSM, RFC 5591).** The profile
  carries the client certificate, private key (or a combined PEM), optional
  passphrase, an explicit trust store (CA file or hashed directory), the TSM
  security name, the expected server identity, the minimum TLS version
  (1.2 default, 1.3 opt-in) and an optional SHA-256 fingerprint pin. TLS
  forces SNMPv3 and disables the USM fields: the certificate is the identity.
  Local material is checked before a request (absolute paths, PEM parsing,
  key/certificate match, validity window, trust store), and TSM's missing
  engine-ID discovery is covered by an RFC 5343 request for `snmpEngineID.0`,
  cached per address:port. Measured against net-snmp on `tlstcp:1161`: GET,
  WALK (40 rows) and TABLE (2 rows) in the GUI, GET/GETNEXT/GETBULK/WALK/SET
  in `tests/tools/tls-probe`. Each failure has its own message: hostname
  mismatch, untrusted issuer, pinned-fingerprint mismatch, a peer that
  requires a client certificate, and a refused connection. Decision and
  measurements: ADR 0008.
- **TCP transport per agent profile (RFC 3430).** The profile dialog has a
  Transport selector (UDP, the default, or TCP), persisted as `transport=udp`
  or `transport=tcp`; an older profile without the key reads as UDP. Every
  operation goes through the same path — GET, GETNEXT, GETBULK, WALK, TABLE and
  SET — for v1, v2c and v3; nothing in the query, table or walk code needed to
  change, because the target's address class selects the engine's transport.
  Measured against net-snmp on `tcp:161`: v2c and v3 authPriv GET, v2c and v3
  WALK of `ifEntry` (44 objects, 5 requests), TABLE (2 rows) and a SET that the
  agent decoded; a TCP profile with no listener reports "Transport operation
  failed" instead of the previous agent's answer, and restarting the agent
  mid-session is recovered on the retry. The harness is
  `tests/tools/tcp-probe` (`tcp-probe.sh`), which drives the same async path.
- **A reproducible snmp++ build.** `tools/snmppp-build.sh` downloads the pinned
  4.0.2 tarball, verifies its SHA-256, applies `patches/snmp++/` and installs a
  static select-loop build without the `Snmp_pp` namespace. The patch set is
  documented in `patches/snmp++/README.md`.
- **A notification arriving before the trap window exists is dropped, not
  fatal.** The sockets open in the agent constructor; the trap panel is created
  later, and the Qt event loop runs inside the startup dialogs, so a trap can
  arrive first. That case is now a no-op instead of a null dereference
  (measured: 300 traps during a restart, process survived and logged what
  arrived after the panel existed).
- **Trap receiver controls and feedback.** `Tools → Trap Receiver` starts and
  stops notification reception without quitting, so another tool can take port
  162; a port that is already in use is reported by name
  ("Cannot listen on udp:162: the port is already in use by another process")
  instead of failing silently, and the trap panel heading always says where
  notifications are arriving or why they are not. A trap port change in
  Preferences re-opens the sockets in place.
- **Notifications that cannot be decoded are shown, not dropped.** A v3 trap
  with an unknown USM user or a wrong passphrase now produces a "Rejected" row
  whose content pane names the reason (`SNMPv3: USM: Authentication failure`),
  which is the difference between a network problem and a configuration
  problem. INFORM responses are sent from the listening socket, so
  `snmpinform` receives them.
- **`tests/unit/tst_trapreceiver`** — a ctest that does what a sender does: one
  v2c datagram on a loopback socket must arrive with the right version, varbind
  count and community; one undecodable datagram must produce a rejection; and a
  caller that registered no notification callback must not be crashed by one.
  Notification reception is the one component whose failure mode was a frozen
  process, so it is not left to the manual lab matrix alone.
- **`tests/tools/usm-matrix`** — the RFC 7860 verification the README has been
  claiming since 2.0: four SHA-2 authentication protocols × (authNoPriv,
  AES-128, AES-256), each proved with GET, WALK and SET through the same snmp++
  build the application links, plus negative controls (a wrong auth passphrase
  must fail every cell, a wrong priv passphrase exactly the authPriv ones) and a
  `--check-users` mode that loads the application's persisted USM user file and
  prints what is really in the table. 36/36 cells pass against net-snmp 5.9.4;
  the lab that serves them is the lab SNMP agent.
- **Export query results to CSV** (`File → Export Query Results…`, or the
  button over the result table) and `Edit → Find in Results` (Ctrl+Shift+F),
  which puts the cursor in the result filter. The CSV uses the same writer as
  the trap export: RFC 4180 quoting, formula-injection guard, CRLF and a UTF-8
  BOM, so a value containing a comma (a Cisco `sysDescr`, say) survives Excel
  and `awk -F,` alike. What is exported is what is visible: the filter and the
  sort apply.
- The default preload set now includes `HOST-RESOURCES-MIB`, `BRIDGE-MIB` and
  `SNMP-USER-BASED-SM-MIB` alongside MIB-II, `IF-MIB` and the SNMPv3 framework
  modules. A first walk against an unconfigured server or switch resolves
  without a module load on every OID; everything else still loads on demand.
- **The Linux AppImage binds the standard trap port 162 through the
  administrator prompt.** Enabling Tools -> Trap Receiver on a port below
  1024 runs a small helper through pkexec (polkit's password dialog) that
  binds the UDP sockets and hands the descriptors back; the GUI stays
  unprivileged. When no polkit agent answers, pkexec does not fall back to
  a hidden terminal prompt (`--disable-internal-agent`) and SnmpB asks for
  the password in its own dialog and runs the helper through sudo instead;
  a cancelled prompt leaves the old "set another trap port" message. The
  release AppImage also builds net-snmp 5.9.5.2 from source, the version
  the MSI and the DMG ship.

### Fixed

- **Queries against an unreachable agent now time out.** The engine's
  pump walked net-snmp's global session list for the send deadline, but
  a session opened through `snmp_sess_open` is not part of that list:
  requests sent on it were never expired, so a GET against a dead
  address or a closed port spun until the application was restarted.
  The pump now runs `snmp_sess_timeout(session_)` in the same pass —
  the "no response … after 3s × 1 retries" verdict fires on every
  platform, verified live against a dead port on Linux, Windows and
  macOS.

- **The simulator's IPv6 listeners serve requests now.** The IPv6
  checkbox bound its sockets (the LED went green) but nothing was ever
  read back: the shared read/accept handlers hardcoded the IPv4 socket
  objects, so an IPv6 datagram fired `readyRead` at a handler that
  polled the idle IPv4 socket, and the request starved. All three
  handlers (`ReadUdp`, `AcceptTcp`, `AcceptTls`) now act on the socket
  that raised the signal. Verified live on macOS with `snmpget` over
  both `udp6:` and `tcp6:`; the TLS listener shares the fixed shape.
- **Saving credentials works again on Windows and macOS bundles.**
  Bundled builds set `OPENSSL_MODULES` and load the OpenSSL `legacy`
  provider for the MIB compiler's pre-modern algorithms; that load
  silently disables the default provider's implicit activation, so the
  first `RAND_bytes` fails ("digital envelope routines::initialization
  error") for the process lifetime. The AES key for the credential
  envelopes could then never be created, and every save of `agents.ini`
  and `usm_users.dat` was refused — while DPAPI and the Keychain
  themselves were healthy — which read as persistence being broken on
  both platforms; Linux, with no legacy load, always worked. The engine
  now loads `default` alongside `legacy`; the round trip is verified
  live on both platforms (envelope and file key created, a profile
  survives an application restart).
- **A privileged-port bind failure names the cause.** The trap receiver
  binds UDP 162, which needs administrator privileges on Linux and
  macOS; the failure text now says so and points at an unprivileged
  alternative (for example port 10162 in Preferences) instead of a bare
  "bind failed".

- A fresh install starts with the full first-run MIB skeleton — the
  interface stack, host and entity inventory, the SNMPv3 framework
  remainder, RMON and the DISMAN modules — on every platform. The inherited
  10-module default the old build wrote on every start masked the skeleton
  everywhere; a stored list that is exactly that default now upgrades to
  the skeleton once, and anything else keeps being treated as the user's
  choice. The Preferences "Reset to default" button resets to the skeleton
  too.
- Verify MIB Syntax reads the saved file on every check, including modules
  already loaded in the browser. The MIB Log receives compiler errors and
  warnings with line numbers when the compiler supplies them.
- Spin-box arrows remain visible in dark mode. Hiding the hex pane restores
  the value summary.
- Queries retain their timeout when the event pump is reentered. An immediate
  SNMPv3 send failure clears the pending query status.
- The SNMPv3 USM dialog selects a draft for the first user. Cancel discards
  it, and OK on an untouched dialog commits nothing: a blank-named draft
  never reaches the engine table or the store (RFC 3414 names are
  non-empty).
- Closing the test agent releases its listeners. Reopening it binds them again.
- The macOS application bundle includes the Qt TLS plugins, and re-seals
  itself after the OpenSSL provider modules are added: a downloaded DMG
  no longer fails Gatekeeper with "the application is damaged" until the
  user re-signs it by hand.
- **Saving a USM user no longer loses the user and leaks the passphrases
  to `%TEMP%`.** snmp++'s `save_users` writes a sibling temp file and
  replaces the target with unlink + rename -- a sequence that cannot run
  against a path that is itself an open `QTemporaryFile`: on Windows the
  unlink fails on the open handle, the rename fails on the surviving
  target, and the return value was ignored, so the empty file got
  encrypted and published as the store (the user was gone after a
  restart) while the plaintext stayed behind in the temp directory.
  The save now runs into a private owner-only directory under a plain
  file name, the return value is checked, and the protected store is
  updated only after a verified save. Reproduced and re-verified through
  the real dialog on the Windows test rig; the test that had pinned the
  broken pattern was replaced with one that pins both the failure shape
  and the working shape.
- **A v3 REPORT or a USM error no longer counts as an answer for polls,
  watches and single-value reads.** snmp++'s blocking calls return
  `SNMP_CLASS_SUCCESS` for an unhandled REPORT PDU and pass MP/USM
  status codes (1400+) through as positive values, so a poll could read
  "agent answered" from a request the agent never answered. One
  classifier (`Agent::Answered`) now defines an answer: a non-REPORT PDU
  with a status inside the PDU error range (0..18); polls, watches and
  the table reader use it, and a REPORT is reported by its reason.
- **The trap properties pane resolves the notification again.** The
  OID-to-notification lookup lost the subidentifier copy in the walk
  rework, so the pane never matched a loaded MIB object.
- **An empty IpAddress SET field no longer reads past the end of an
  empty array.** The type's zero value (`0.0.0.0`) is sent, per the
  value-parser contract the other types already followed.
- **Every Preferences OK no longer dereferences a deleted widget.** The
  "Horizontal Split" preference applied a splitter orientation after the
  central widget had already been destroyed; the preference, its
  settings key, the manual row and the checkbox are removed.
- **A stalled TCP peer can no longer hang the GUI.** The TCP transport
  had no receive timeout (the connect direction and TLS were already
  bounded): `read_framed()`'s `recv()` would block forever on a peer
  that accepted and sent nothing. Patch 0011 bounds it with
  `SO_RCVTIMEO`, sized from the profile's timeout via the
  `snmpb::SetReceiveTimeout` shim.
- **Two more varbind parsers check their result** (patch 0010):
  `asn_parse_string` and `asn_parse_objid` returns were ignored, so a
  malformed value left uninitialized heap -- or, for the OID, garbage
  stack bytes with a garbage length -- as the varbind value, readable by
  a peer through any echoing response. Both now fail the message with
  `SNMP_CLASS_ASN1ERROR`; regression tests in `tst_vbparse`.
- The audit-ui CI job can fail now: the script printed findings but
  always exited 0, so no finding could redden the step.
- The AppImage toolchain downloads are hash-checked and the
  `appimagetool` pin moved off the rolling `continuous` tag to 1.9.1, in
  both the CI and the release workflows.
- `SECURITY.md` and `README.md` no longer claim things the code does not
  do: snmp++ ships with this project's patch stack (not "unpatched
  upstream source"), the vulnerability contact is the GitHub security
  advisory channel (not a maintainer address that was never listed),
  VACM management is not advertised (the app itself says it is
  agent-side), and the passphrases-at-rest wording matches what the
  protected store actually keeps.
- **A timeout now says whose silence it was, and on what budget.** A
  dead agent, a wrong address and a wrong v1/v2c community all read as
  the same nine words before; the status line now names the target it
  waited on and the per-try seconds and retries it waited (`udp:
  127.0.0.1/161 after 3s x 2 retries`), which separates "check the
  address" from "give it more time". The leftover response wording
  that printed a raw snmp++ status code is gone -- every failure
  message now names its reason in words. And the profile timeout
  field no longer accepts zero seconds: the minimum is one, with a
  unit suffix, so a profile cannot be saved with a budget that can
  only ever mean instant timeouts.
- **A profile saved for the first time saved nothing.** The decrypted
  working copy behind `agents.ini` was created as a QTemporaryFile --
  and on Windows, a file that class creates refuses the atomic
  replacement every QSettings save performs, even after every handle
  is released: the save fails with an error status nobody read, the
  publish then encrypts the untouched, empty working file, and the
  very first real profile save on the test rig overwrote the stored
  state with an empty envelope (found by hand: a profile created,
  closed away, gone). Reproduced in isolation: a QSettings on a
  QTemporaryFile-created path answers AccessError with the underlying
  QSaveFile commit reporting access denied, while a file created the
  plain QFile way takes the same save without complaint. The working
  copy is now a plain QFile at a unique, owner-restricted path in the
  application's data directory, removed at destruction, with crash
  orphans older than a day swept at startup. A regression test in
  `tst_protectedstore` pins the write-through on Windows.
- **Six small security findings from the audit, closed together.** A
  MIB's name, OID, units and module could inject markup into the trap
  pane's rich text (the description was always safe: Qt's own
  plain-text conversion escapes it); all inserted fields are now
  escaped. The clipboard's tab-separated copy now carries the same
  formula-injection guard as the CSV export -- a device-controlled
  value beginning with `=`, `+`, `-` or `@` is defused exactly as
  there. The RFC extractor's predictable `/tmp/<module>.tmp` is now an
  unpredictable, self-cleaning QTemporaryFile. The decrypted
  `agents.ini` working copy lives in the application's data directory
  beside the encrypted file, not in the world-listable system temp. A
  new profile seeds the conventional v1/v2c community pair -- read
  `public`, write `private` -- what SNMP guides and stock agents
  assume, instead of `public` on both sides. And the USM dialog now
  labels MD5, DES, 3DES and IDEA as legacy beside their modern
  SHA-2/AES siblings. The plaintext-fallback permission claim in the
  audit was already fixed by the protected-store rework; the
  audit's `SO_REUSEADDR` claim was checked against the source and
  confirmed for POSIX: `trapreceiver.cpp` sets it on the UDP trap socket
  so an immediate restart can rebind (Windows is excluded there because
  its `SO_REUSEADDR` lets any process steal the port).
- **A malformed INTEGER could display uninitialized memory as the
  value.** snmp++'s varbind parser allocated the value storage and
  ignored the result of the routine that fills it; a routine that
  writes NOTHING when the value is malformed -- wrong tag, bad length,
  a length past the end of the message, or an INTEGER wider than a
  long. An agent that sent nine bytes behind an INTEGER tag therefore
  made SnmpB display whatever the heap happened to hold as the
  answer. The decoder now checks the parser result across the whole
  integer family (INTEGER, Counter32, Gauge32, TimeTicks, Counter64),
  and rejects the message, which is what RFC 3416 asks for a malformed
  encoding. Regression-locked by hand-built wire blobs in
  `tst_vbparse`, against the same function the message decoder calls.
- **Every installation shares its SNMPv3 engine ID with every other.**
  The engine identity was the constant ASCII string "SnmpB_engine", so
  two machines running SnmpB were one engine as far as any peer could
  tell: boot counters were interchangeable, and access configured for
  one copy applied to every copy. RFC 3411 expects an engine to own its
  identity; SnmpB now generates a random 32-octet ID on first start
  (four synthetic prefix octets, since the project has no registered
  enterprise number, then 28 random ones) and keeps it in the settings,
  so the identity survives restarts and never repeats. A pre-seeded
  setting value is honored, for installations that need a fixed
  identity; the one-time cost of the change is that an agent that
  remembered the old shared identity relearns the client once.
- **A refused TCP or TLS connection reads as a refusal on Windows, not as a
  timeout.** Winsock reports a failed non-blocking connect in exceptfds;
  the bounded connect wait polled writability only, so a connection that
  was refused waited out the whole 5-second bound and then reported
  "timed out" -- five seconds of silence with the wrong word at the end.
  The wait now watches both fd sets and reads SO_ERROR from the except
  set the moment Winsock marks it, and the connect-failure reasons are
  translated from Winsock codes, so "Connection refused" and its
  siblings appear by name instead of strerror's "Unknown error 10061".
  POSIX environments were never affected: they signal the same failure
  through writability and SO_ERROR, which the wait already polled.
- **The main window says what the application is.** The title bar read
  "SnmpB" alone -- a bare name that tells a new user nothing, and the one
  label in the product that read like a placeholder rather than
  terminology. Comparable tools put the category in the title
  ("iReasoning MIB Browser", ManageEngine's "MIB Browser"); SnmpB now
  titles itself "SnmpB - SNMP MIB Browser". Every other window was already
  named in domain terms, and the manual now also notes that the row
  inspector's window title -- "<object> - Variable Binding" -- is the
  RFC's own name for it.
- **v1 traps say where they came from, and an early INFORM gets its
  answer.** A v1 trap names the sending agent and its enterprise inside
  the PDU, and neither was ever read: the Agent column showed the UDP
  source -- behind a forwarding host or a NAT, the relay, not the agent
  -- and the enterprise traveled only inside an enterprise-specific
  trap's OID prefix, invisible for generic ones. The Agent column now
  uses the PDU's address whenever the message carries one, and every
  v1 trap's detail pane shows the enterprise OID it arrived with --
  including notifications whose MIB module is not loaded, whose
  properties pane no longer goes blank. An INFORM that arrives before
  the trap window exists is answered instead of silently dropped: the
  sender's retransmission timers cannot tell that the receiver has no
  window, and read silence as a timeout. And a response error that
  names a varbind no longer hides the varbinds before the failing one
  while counting them anyway: they render as the answers they are, and
  the summary counts what was drawn.
- **The table view no longer reads past the first answer's OID.** The
  walk picked its column as `toid[poid.len()]` -- one array index, taken
  from the agent's very first get_next answer before anything checked
  that the answer was an instance under the row entry at all. An agent
  that answered from outside (the entry itself, something above it, a
  sibling) handed the index one element past the end of the array: the
  garbage never reached the screen -- the scope check after it ended the
  walk -- but the read itself was undefined, and ASan builds flagged it.
  The choice now lives in a tested helper, `LocatorColumn`, which
  refuses to index anything that is not a strict descendant of the row
  entry and leaves the walk to end with the rows it has: an empty table,
  not a failure -- the same rows the undefined read produced by
  accident.
- **SET values are bounded by the wire type they will travel on.** The
  SET parser enforced only the ranges the MIB happens to declare, so
  when a module declares none, an Integer32 above 2^31-1 was encoded as
  a five-byte INTEGER on 64-bit Linux and truncated on Windows, a
  Counter32, Gauge32 or TimeTicks above 2^32-1 was silently reduced
  modulo 2^32, and a typed BITS number was unbounded -- "bit8000000000"
  sized the dialog's byte array to a gigabyte, and larger numbers
  overflowed the array-size calculation itself. Every form now reports
  the wire's own bound first, named values included (a broken MIB can
  name any number it likes), the MIB's narrower ranges still apply on
  top, and TimeTicks answers in its own terms: a duration past about
  497 days cannot be set. Typed BITS numbers stop at bit 1023 -- more
  than any MIB names -- with hex as the escape hatch for longer values.
- **The discovery scan wrote the log widget from its own thread.** snmp++
  delivers its logging through one global sink, and that sink appended
  straight to the log view -- widget calls, from whatever thread happened
  to run the request. A discovery scan runs on a worker thread, so its
  logging (notably the "User unknown" warning for every peer without a
  valid USM user, at whatever level the Log tab had enabled) wrote the
  log view off the GUI thread: undefined behaviour that surfaces as
  repaint glitches or a crash mid-scan. The sink now copies the line and
  queues the append to the widget's own thread, so a scan's logging
  lands exactly like the main thread's.
- **Blocking calls mislabelled agent answers as send failures.** snmp++'s
  blocking API returns the PDU's error-status as the call status — in the
  library's own words, "an error status is a valid pdu, the caller needs
  to know about it" — but the TLS and table paths compared the status
  against SNMP_CLASS_SUCCESS alone. The consequences read like transport
  trouble: a noSuchName over TLS printed "Could not send the GET
  request", a v1 single-GET read "The agent did not answer", a v1 table
  that simply ended reported "Could not read the table", and the v1
  rescue path for a row with one missing column — one GET per cell —
  could never run, because its trigger also required the SUCCESS status
  a blocking noSuchName never returns, so such a row showed every column
  as "not available". These calls now treat a non-negative status as an
  answer and render it — the PDU's error-status surfaces through the
  same reporting the asynchronous path uses — while only a negative
  status reports a send failure.
- **The last page of a TLS walk was never shown.** The TLS walker pages
  through the subtree with blocking GETBULKs, and it stopped inside the
  page whose first varbind left the subtree or ended the MIB view —
  before rendering that page. The ending page usually carries real rows
  ahead of its terminator, and they were dropped: a table that ended
  mid-page was silently missing its tail, and the summary counted whole
  pages once more on top of what the renderer had already counted. The
  walker now trims the terminator tail and renders the in-scope prefix
  through the same renderer the asynchronous walk uses, leaving the
  request and object counters with that renderer, so the summary counts
  what was shown. A walk that dies midway now also keeps its error
  message instead of being summarized as "Finished" when it did not.
- **SNMPv3 DES privacy failed on installed copies.** OpenSSL 3 keeps DES
  and RC4 in the legacy provider, a module file libcrypto loads from the
  path compiled into it at build time — the build machine's prefix
  (vcpkg's `C:\Program Files\OpenSSL`, a Homebrew cellar), which does not
  exist on an end user's machine. The MSI shipped `legacy.dll` beside the
  executable where OpenSSL never looked, and the AppImage did not bundle
  `legacy.so` at all, so the one privacy protocol older agents still offer
  failed at connect time on both platforms (macOS already redirected the
  search). The application now points `OPENSSL_MODULES` at the module
  directory that ships with every packaging — an existence guard, so
  development builds keep the system OpenSSL's own path — the AppImage
  bundles the module, and CI proves the result instead of assuming it:
  the Windows job installs the MSI and runs a DES encrypt through the
  installed tree, and the AppImage build fails if the bundled module
  does not load.
- **A TLS agent could freeze the Windows build after the handshake.** In
  the TLS transport, the post-handshake switch of the data socket back to
  non-blocking mode used POSIX `fcntl` only, so on Windows the receive
  path — written to poll a non-blocking socket — could block the calling
  thread on a partial TLS record. The switch is now made with
  `ioctlsocket`/`FIONBIO` on Windows as well (patches/snmp++/0002).
- **SNMP over TLS did not work on Windows.** The bounded connect in the TLS
  transport (patch 0002) restored the socket to blocking mode only on POSIX
  systems (`fcntl` under `#ifndef WIN32`), so on Windows `SSL_connect()` ran
  on a socket still in non-blocking mode, returned `SSL_ERROR_WANT_READ` and
  was read as a fatal handshake failure — every outbound TLS connection
  failed before it started. The restore is now platform-correct
  (`ioctlsocket`/`FIONBIO` on Windows, a checked `fcntl` on POSIX), so the
  non-blocking window is exactly the bounded `connect()` and nothing else.

### Changed
- **The project home is the GitHub repository.** The installer
  metadata (`HOMEPAGE_URL`, `CPACK_PACKAGE_CONTACT`), and the About
  box now point to `github.com/nt74-labs/snmpb`, where this version lives;
  the SourceForge page remains only as the credited 2004-2017 home of
  the original project.
- **The test agent is renamed to the SnmpB Agent Simulator.** The name
  now matches the tool's purpose: a virtual device to exercise the
  manager against. Nothing about its behavior changes with the rename;
  the manual page follows the new name.
- **The MIB library's "Reveal" action is now "Show in Folder".** The
  action opens the folder containing the file; the old name suggested
  it would select the file itself, which it never did. The new name
  says what actually happens.
- **The source reads like the Qt 6 / C++17 codebase it is.** A whole-tree
  syntax sweep (owner direction, after the comment-hygiene pass): all 90
  `NULL`s and `= 0` pointer defaults are `nullptr`, the ~680 `(void)`
  parameter lists are `()`, the Qt 3-style lowercase includes
  (`<qmessagebox.h>`) are the framework spellings, and the remaining
  pre-modern constructs are scoped enums — `MibNode::MibType`,
  `MibSelection`'s control flags via `QFlags` (the framework-native flags
  idiom), `AgentProfile::Transport`, and MIB loading's
  `AutomaticLoadingPolicy`; the handful of C-style casts in the raw-socket
  code are `static_cast`/`reinterpret_cast`. No behaviour change: strict
  warnings-as-errors builds at zero warnings and 22/22 suites on macOS
  (Qt 6.12) and Debian (Qt 6.8).
- **Licensing metadata is REUSE-conformant and era-neutral.** The per-file
  GNU GPL boilerplate blocks — with the defunct SourceForge project URL and
  the original author's personal address — are replaced by the two SPDX
  lines the project's `REUSE.toml` standard already carries; the copyright
  attribution (`2004-2011 Martin Jolicoeur`) is preserved in every header,
  the full licence text lives in `LICENSES/` and `LICENSE`, the About
  window keeps the credit to the original author and project, and the
  `lupdate`-regenerated `.ts` translation files get their copyright
  statement from `REUSE.toml` (lupdate rewrites them and would drop
  in-file headers). SourceForge-era prose is gone: the translator howto
  points at the contribution process instead of a dead ticket tracker and
  Qt 5 documentation links, and sample strings no longer carry
  development-environment names.
- **The project is built and gated by CI on every push.** `.github/workflows/ci.yml`
  runs the CMake presets where no developer machine can — Linux (Qt 6.12,
  warnings-as-errors, then the keyboard audit under Xvfb), Linux ASan with the
  LeakSanitizer suppressions, macOS against Homebrew Qt, and Windows 11 with
  MSVC, with net-snmp and snmp++ built by the same pinned `tools/` scripts the
  the lab setup used by hand — plus the static `tools/audit-ui.py` gate.
  `.github/workflows/appimage.yml` builds the Linux artefact in a Debian 12
  container, the oldest supported glibc, so the AppImage's loader requirement
  is the release floor; it installs net-snmp from apt, snmp++ from the pinned
  tarball, Qt 6.12 from the desktop archive (new `tools/qt-archive-install.sh`,
  which resolves the per-arch online-repository layout aqtinstall cannot
  speak, verifies every archive against its published `.sha1`, and extracts
  with bsdtar because 7-Zip's POSIX port corrupts the versioned-library link
  chain), bundles with pinned linuxdeploy/appimagetool, and boots the finished
  AppImage headless before uploading it.
- **One shape per repeated code pattern.** The four single-request send
  paths (GET/GETNEXT/GETBULK/SET) are one `SendRequest()` with the
  operation-specific snmp++ call isolated per op; the 45 lines the query and
  SET response callbacks duplicated (reason classification, REPORT-PDU
  rejection, agent error status, empty-Pdu guard) are one `GateResponse()`;
  the 13 "Could not send the X request" literals are one
  `ReportSendFailure()`; the nine tree "Get …" slots are three parameterised
  by the operation; the two byte-identical `DEFINITIONS ::= BEGIN` regexes,
  the well-known-root names, the builtin/type-only module lists, the QSettings
  string-array blocks (with the never-shrinks rule stated once instead of
  three times), the three TLS file-browse dialogs and the two syntax→name
  spellings (results table vs trap-log CSV, kept separate on purpose and now
  documented) each live in exactly one place. Renamed the confusable
  `MibSelection::GetSyntax()`/`GetSyntaxName()` to `GetSyntaxCode()`/
  `GetSyntaxLabel()`.
- **The SNMP request path is event-driven; the app is silent when idle.**
  `Agent` pumped snmp++'s event loop from a `QTimer` that never stopped:
  ten wake-ups a second forever, five times that during a request — the
  measured 0.7–0.9 % idle CPU in the Phase 7 table and a 5 ms floor under
  every response. Now a `QSocketNotifier` per session socket wakes the
  pump when a response arrives, and a deadline `QTimer` armed from
  snmp++'s own `SNMPGetNextTimeout` fires only when a retry or timeout is
  pending — a socket enters snmp++'s fd set only while messages for it
  are outstanding, so with nothing in flight neither wake-up source
  exists. Measured on the lab ASan build, same day: **idle CPU 0.00 %**
  against 0.25 % for the polled pump on the identical conditions. The
  conversion surfaced a units accident (`SNMPGetNextTimeout` answers in
  hundredths of seconds, `UINT_MAX` = idle — handled and documented where
  it is handled), a latent deadlock (snmp++ holds `pevents_mutex` across a
  whole pump, so a modal dialog's event loop re-entering the pump from a
  callback would have frozen the app — the old poll timer fired in
  exactly that nested loop; a re-entrancy guard now prevents it), and the
  TLS mapping lifecycle (a replaced or removed TLSTM socket must leave the
  notifier set — the pump re-derivation runs at both sites). The
  `TableViewFrom` TODO is replaced by its written reason (synchronous
  walk; `beginTable` needs the whole column set; an async version is a
  staged request machine for a freeze that lasts one table walk), and the
  `setuid` failures are checked, collected before any window exists, and
  reported in the Log tab instead of `printf`. Verified: strict
  zero-warning builds on Qt 6.12 (macOS), Debian's 6.8 (ASan) and MSVC
  (Windows 11, Qt 6.12.1), 18/18 CTest on all three, all four acceptance
  rows CLEAN with the A8 render hash unchanged, and v2c plus TLS/TLSTM
  GETs answered through the notifier path on the wire.
- **No string-based `SIGNAL()`/`SLOT()` connect remains: all 212 are
  pointer-to-member, plus the one string-based disconnect.** A mistyped
  signature or a wrong receiver class is now a compile error instead of a
  runtime warning. The conversion surfaced and settled the places the
  string form was hiding structure: overloaded slots are resolved
  explicitly (`MibEditor::MibFileOpen`, `MibEditor::Replace`,
  `AgentProfileManager::Add`); the agent-profile combo's
  `SelectAgentProfile()` call goes through a lambda, because moc
  registers the slot's default-argument elisions while a pointer-to-member
  can only reference the full signature; `WireOperations` is a template
  now, since the operation bar and the query pane declare the same six
  request signals without sharing a base class; the two audit-A6
  `Qt::UniqueConnection` connects (a string-based-only feature) are made
  once at widget construction instead; `Trap::ExportAllTraps` and
  `MibView::SetWalkInProgress` moved to public slots, which is what
  being invoked from other classes always meant; and the log checkboxes
  connect through an availability probe for `checkStateChanged`,
  because Debian 13 backports that signal into its "6.8.2" while a
  stock upstream 6.8 LTS has neither it nor the deprecation marker.
  Verified: strict zero-warning builds on Qt 6.12 and the lab's 6.8,
  18/18 CTest on both, all four scripted acceptance rows CLEAN, and a
  GUI drive that switched profiles through the combo and answered
  `sysName.0` over v2c, ASan clean.
- **The strict build gates for real: the last live deprecations are fixed and
  the `-Wno-error=` downgrades are gone.** The five old
  `QMessageBox::warning/critical` overloads, both `invalidateFilter()`
  calls (now the documented `beginFilterChange()`/`endFilterChange()`
  pair, version-guarded because the replacements shipped in Qt
  6.9/6.10 while the declared floor stays Qt 6.8), `QLibraryInfo::location()`,
  and the three OpenSSL-4 removals in `tlssupport.cpp`: the
  certificate-bound checks read `ASN1_TIME_to_tm()` and compare against
  `QDateTime` in UTC (the whole `X509_cmp_time*` family is deprecated
  for OpenSSL 4, including the replacement the audit first proposed),
  and the commonName extraction uses the supported index/entry/data
  walk. `ASN1_STRING_length` keeps its name inside a region that
  silences exactly that deprecation: the 4.1 rename
  (`ASN1_STRING_get_length`) does not exist in Debian 13's OpenSSL
  3.5.9, the oldest platform this builds against. Qt5's `foreach`
  (three copies-per-element loops) is range-for now; the two ignored
  `QTranslator::load()` results log at debug level instead of
  vanishing; the RFC extractor's never-read line counter, the
  string-literal-to-`char*` engine ID and the
  two-connects-on-one-line editing accident are gone.
  `SnmpBWarnings.cmake` no longer downgrades `deprecated-declarations`,
  `unused-result` or `unused-but-set-variable`, and every
  `SNMPB_WARNINGS_AS_ERRORS` build (all `ci-*` presets) also defines
  `QT_DISABLE_DEPRECATED_BEFORE=0x060000`, hiding the pre-Qt-6 API
  surface outright. Zero warnings on Qt 6.12 and on the lab's Qt 6.8;
  18/18 CTest on both; the four scripted acceptance rows re-run CLEAN;
  a TLS GET through the rewritten validation answered `sysName.0` over
  RFC 6353, ASan clean.
- **The audit's nine dead members are deleted, and the strict build is green.**
  `Snmpb::LibraryObj`, `MibModule::UnloadAll`, `MibModule::SendLogError`,
  `MibIndex::Clear`, the never-emitted `GetTableInstancesFromOid` signal,
  `MibTextEdit::ClearDiagnostics`, `MarkerWidget::clearDiagnostics`,
  `TlsSettings::operator!=` and `SnmpbSession::LastTlsMapping` are gone, plus
  the polls dialog's write-only `m_editMode` — the `-Wunused-private-field`
  row that had kept `cmake --build build/macos-werror` red; it now builds at
  zero warnings. `SendLogError`'s hidden bug resolved differently than the
  roadmap first sketched: `ErrorWhileLoading` has no reader anywhere (its
  2009 consumer vanished in the MIB library rework; the `LoadErrors` and
  `LoadProblems` maps answer the same question today), so the flag went with
  the wrapper instead of gaining new writers — dead state is deleted, not
  dutifully written. `Agent::SelectTableInstance` now guards
  `GetNodeFromOid()`'s null answer like every other call site. Verified:
  18/18 CTest on macOS and on the lab ASan build, and all four scripted
  acceptance rows re-run CLEAN against the patched binary
  (the A9 row drives the same `SelectTableInstance`).
- **Query results are a table, not a log.** The `QTextEdit` that received
  pre-formatted HTML from `Agent::AsyncCallback()` is gone. Results are one row
  per varbind — number, object name with instance, numeric OID, type, status,
  value — sortable by any column, filterable from one free-text field, and
  copyable as TSV. The `-----SNMP query started-----` markup became a status
  line ("Finished: 4 request(s), 50 object(s)"). A table walk now fills a real
  matrix (one row per instance) instead of an HTML `<table>`, and repeated OIDs
  — normal at the boundary of a bulk walk — update the row they already have,
  with the count reported. The models live in `snmpb_query` (Qt::Core only, so
  no GUI is needed to test them) and are covered by
  `tests/unit/tst_querymodels.cpp`. The old log buffered ten objects before
  repainting because appending to a QTextEdit was slow; a table model updates
  row-wise and has no such limit.
- **Per-user files follow each platform's conventions.** Preferences now use
  `QSettings` in its native format instead of forcing an INI file on every
  system: `~/Library/Preferences/org.snmpb.SnmpB.plist` on macOS (same
  identifier as the bundle, visible to `defaults` and MDM), the registry on
  Windows, `~/.config/SnmpB/SnmpB.ini` on Linux. Agent profiles, USM users,
  the boot counter and the log settings moved out of the settings directory
  into the application data directory (`~/Library/Application Support/SnmpB`,
  `%APPDATA%\SnmpB`, `~/.local/share/SnmpB`) because on Windows the settings
  are a registry key with no directory to share. Extensions now describe the
  contents: `agents.ini`/`log.ini` are INI, `usm_users.dat`/`boot_counter.dat`
  are opaque snmp++ state; the Unix-style `*.conf` names are gone. Existing
  installs migrate once, on first start, including the four data files
  (ADR 0005).
- **One artefact per platform, and only one**: Linux `SnmpB-<version>-x86_64.AppImage`,
  macOS `.dmg`, Windows `.msi`. The SourceForge-era `installer/` tree (21 files:
  `.deb`, `.rpm`, NSIS, DMG scripts) is deleted; CPack now has no Linux
  generator at all, because a half-configured `cpack` that emits a `.deb` would
  be worse than none. The Windows installer moved from NSIS to **WiX/MSI**:
  `.msi` is what GPO, Intune and SCCM deploy, it installs per-machine and it
  gives patch management an upgrade code
  (`packaging/windows/license.rtf`, `CPACK_WIX_UPGRADE_GUID`). The AppImage is
  built by `packaging/linux/make-appimage.sh` (linuxdeploy + appimagetool) from
  an install tree, with the Qt SVG plugin forced in so the tree icons survive.
- The licence now ships with the binary (`LICENSE.txt`), inside the `.app` on
  macOS so dragging the bundle does not lose it.
- **net-snmp backend reaches parity**, measured against the whole shipped tree
  rather than a sample: `tests/tools/mibdump` dumps every attribute the
  `MibBackend` interface exposes for all 337 modules and 25 196 nodes, and
  `tools/mib-golden-diff.py` classifies every difference between the two
  compilers as an improvement, an accepted loss, or a regression. Result: zero
  unexpected differences, 3 884 values net-snmp supplies that libsmi did not
  (473 DISPLAY-HINTs, 3 076 type names, 5 129 `read-create` access values it
  downgraded). The accepted losses are listed in ADR 0001.
- **MIB tree moved out of `libsmi/` to `mibs/`** and curated. The data
  outlived the library it was historically bundled with. Autotools leftovers
  (`Makefile`, `Makefile.am`, `Makefile.in`, `*.in`), the two SMIng drafts that
  no compiler can parse, the empty `site/` directory and the abandoned
  `POLICY-DEVICE-AUX-MIB-orig` are gone, as is a stale 2004 copy of
  `IANA-ITU-ALARM-TC-MIB` that shadowed the 2014 version from `iana/` on the
  search path. 337 modules ship; all of them parse without a single net-snmp
  diagnostic.
- **`mibs/CORE.list`** names the 37 modules an install promises to resolve:
  the SMIv2 base (RFC 2578-2580), the SMIv1 modules still needed for pre-1996
  agents, the SNMPv3 framework (RFC 3411-3415, 3584), MIB-II and the IP/TCP/UDP
  stack, host and entity inventory, and the notification/scheduling modules.
  `tools/mib-closure.py` walks `IMPORTS ... FROM` transitively from that list
  and CTest runs it as `tree-mib-closure`, so a tree with a missing dependency
  fails the build instead of quietly half-resolving in the user's browser.
- **Menu bar restructured** along the conventional SNMP-browser layout:
  `File`, `Edit`, `View`, `Operations`, `Tools`, `MIB`, `Help`. All SNMP
  requests (Get, Get Next, Get Bulk, Set, Walk, Table View) are now reachable
  from the menu bar with accelerators, not only from the MIB tree's context
  menu, and both paths share the same actions so their enabled state cannot
  diverge.
- User-facing terminology aligned with the standards the application
  implements: "MIB module" (RFC 2578) instead of "MIB file", "variable
  binding" (RFC 3416) instead of "varbind", ellipsis only where a dialogue
  follows, title-case menu items, no duplicate accelerators.
- **About dialogue rewritten**: current maintainer, original author and
  SourceForge era kept as credits, implemented RFCs listed, licence stated as
  GPL-2.0-or-later, and library versions shown from the compiled-in values.
- New Help menu with Keyboard Shortcuts (F1). Previously the Help menu was
  empty and therefore invisible on macOS.
- **MIB parsing moved to net-snmp** (`app/netsnmp_backend.cpp`). The
  `MibBackend` contract is unchanged: all 23 backend tests and a new
  path-lifecycle suite pass, and passed with either compiler linked while both
  were available. net-snmp is actively maintained (5.10.rc1, November 2026),
  packaged everywhere, and its headers ship with the Homebrew keg, so the
  hand-built static libsmi 0.5.0 is no longer needed for macOS builds. net-snmp
  is now the only MIB compiler and is a required dependency.
- **Application icon redrawn** from the original 18x18 PNG, which is the only
  version of it that ever existed in the repository. The composition is kept
  (yellow bolt across a blue window) and modernised: the document is now an
  application window, and its face carries a MIB tree with one cyan node for
  the object being polled. Regenerated as 1024 px `.icns`, 7-frame `.ico` and a
  512 px PNG through `tools/make-icons.py`.
- **Control metrics layer** (`app/uimetrics.cpp`): menus, combo boxes, buttons,
  line edits and spin boxes are no longer sized by whatever the style happened
  to produce. Heights derive from the application font with a 28 px floor
  (WCAG 2.2 SC 2.5.8 asks for 24x24), and every dialogue gets 12 px content
  margins, 8 px spacing and a 320 px minimum width.

### Added
- **Import reports what happened, per folder.** A vendor drop is usually one
  folder, but an import can mix several, and then "what came from where" is the
  question. The result is now a scrollable report (summary line, then one group
  per source folder with one line per file: imported / skipped with the reason /
  kept the existing copy), with Copy and Close. The happy path — one folder,
  nothing skipped — stays silent. It replaces two message boxes that truncated
  at twenty lines.

### Fixed
- **A failed async GET no longer skips the dead-TLS-mapping cleanup.** The
  send-failure path of the (non-TLS) GET query had lost its
  `NoteTransportFailure` call — every other request path made it — so after
  one failed send over a dead TLS connection, every following GET kept
  failing until the profile was re-selected. It goes through the same
  `ReportSendFailure()` helper as the rest now.
- **The MIB index could bind the wrong OID as a module's root.** The header
  probe's regex for the MODULE-IDENTITY clause anchored on the first
  occurrence of the keyword anywhere in the file. In the common layout where
  `MODULE-IDENTITY` is imported from SNMPv2-SMI (so it is mentioned in the
  IMPORTS list) and another node is assigned before the root, the lazy gap
  bound that other node's OID — the OID the automatic MIB loader acts on.
  The regex now anchors on the definition shape (`symbol MODULE-IDENTITY
  LAST-UPDATED`); a new 19th CTest suite, `tst_mibindex`, pins the case and
  reproduces the wrong binding on the old pattern.
- **Quitting with an SNMP request in flight no longer writes into freed
  memory.** `~Snmp` answers every still-outstanding request with a
  `SNMP_CLASS_SESSION_DESTROYED` callback, and the callbacks touch the
  query results view — which is already destroyed when `~Snmpb` runs,
  because `main` declares the window before the `Snmpb` object, so the
  window dies first. ASan caught it as a heap-use-after-free the first
  time a request was outstanding at shutdown; `~Agent` now sets a
  `shutting_down` flag and the response callbacks drop their work when it
  is set (a response at that point has no reader left).
- **Seven memory-safety and lifetime defects the code audit confirmed**
  (Phase 7A rows A1–A3, A5's pointer half, A6, A7 and A9, all fixed and
  lab-verified the same day): a stack buffer overflow in the discovery
  "add agent to profiles" path (an agent-supplied `sysAddress` copied into a
  52-byte buffer with `strcpy`, plus a null-pointer crash on any row without
  a "/"); a null dereference in `DiscoveryThread::Abort()` when both IP
  families are disabled; a leaked `UTarget` on every failed interactive TLS
  setup (proven by an ASan A/B run: the leak reappears without the fix at
  `Agent::SetupForProfile`, and the report returns to the exact 1210-byte
  indirect baseline with it); seven uninitialised `SnmpTarget *target; Pdu
  *pdu;` pairs; signal connections in the SET dialog that accumulated on
  every OID pick (the one defect that got worse with use — now
  `Qt::UniqueConnection`); a use-after-free in the MIB loader registry
  (`MibSelection` deleted its view without deregistering, so the next MIB
  reload walked freed memory — the registry now holds `QPointer`s); and a
  heap over-read in the table-instance scan when an agent answers an OID
  equal to the table root (the hand-rolled string scan read past the
  allocation; it now walks the numeric arcs). The new binary is deployed on
  the lab and its GETs verified on the wire.
- **The discovery worker thread ran GUI code and shared unsynchronised
  state (Phase 7A row A4).** `DiscoveryThread::run()` read profile-manager
  and widget state from the worker thread — undefined behaviour under Qt's
  threading rules — the snmp++ session was constructed on the GUI thread
  and used on the worker, and the abort flag was an unguarded `bool`,
  written by the GUI thread while the worker polled it. The GUI thread now
  snapshots every value into the thread object before `start()`, the
  session is constructed and destroyed inside `run()`, and the flag is a
  `std::atomic<bool>`; the signals stay queued. Proven by a ThreadSanitizer
  A/B run on Linux, driven by a script that starts a scan and clicks Abort
  mid-scan: the pre-fix build reports the data race (worker read in
  `DiscoverySnmp::discover()` against the GUI-thread write in
  `DiscoveryThread::Abort()`), and the fixed build, driven through the same
  clicks, reports none — the warnings that remain in both runs are the
  app-independent Qt-DBus teardown family that appears at plain exit. The
  fixed binary passes 18/18 suites on macOS, Linux and Windows 11, and its
  GET path is verified on the wire against the lab agent.
- **A request that failed partway through setup leaked its target
  (Phase 7A row A5, ownership half).** Every operation built its
  `SnmpTarget`/`Pdu` pair through raw out-parameters and freed them with
  ~20 paired manual `delete`s — one per exit path, so any early return
  added later was a leak waiting to happen (the TLS path had already had
  exactly that). Both objects are now produced into an RAII handle
  (`std::unique_ptr` — snmp++ types are not QObjects, so there is no
  `deleteLater` and no parenting) that every caller holds for its scope:
  setup failures free by construction, and the manual deletes are gone
  from all ten owning sites. The request path is byte-for-byte the same
  protocol behaviour — re-proven on the wire against the lab agent after
  the change.
- **A profile name with a non-ASCII character became mojibake (Phase 7A row
  A8).** Four sites routed a `QString` through `toLatin1().data()` and back
  into a `QString` constructor, which decodes UTF-8 — the agent and USM
  profile trees showed garbage for any name with an accent or umlaut, the
  profile lookup missed the saved name, and the varbind dialog's title
  made the same round trip (through `tr()` on a runtime string, which
  never translates anything either). The names are already `QString`s;
  they now pass through unchanged — including the agent-profile combobox
  lookup that carried the same bug.
- **Find-Next in the MIB tree could resume from a dead row (Phase 7A row
  A10).** The search kept a `QModelIndex` across MIB reloads, but a model
  index is only valid until its model changes: after a module load rebuilt
  the tree, Find-Next resumed from a valid-looking index into the *new*
  tree — an arbitrary row — or silently restarted. The seed is now a
  `QPersistentModelIndex`, which the model invalidates instead of
  corrupting, and every rebuild re-seeds it, so a reload makes Find-Next
  start from the top deterministically.
- **A walk that could not walk anything said nothing useful.** Walking a
  scalar's instance (`sysName.0`) or one table cell (`ifDescr.1`) produced an
  empty table: GETNEXT leaves such a subtree on the first response, so the walk
  legitimately had no rows — but the user saw a blank pane for an object that
  plainly has a value. It now detects that the OID is a leaf, asks for it with
  a GET and says so (`… a single object with nothing below it, so GET was
  used.`), which is what `snmpwalk` shows. An OID the agent has nothing under
  now names the evidence instead of `0 object(s)`:
  `nothing at or below ⟨oid⟩; the agent's next object is ⟨oid⟩`.
- **A failed table read reported an empty table.** `Agent::TableViewFrom()` ended
  its loop on any `get_next` failure and always said `Finished: 0 row(s)`, so a
  timeout or an SNMPv3 REPORT looked like a table with no rows. It now reports
  `Could not read the table: ⟨reason⟩`, and a REPORT in either the row walk or
  the per-row GET is named like every other query path (this was the last
  deferred item of the v3 REPORT fix).
- **Startup failures named a number instead of a cause.** The SNMPv3 boot-counter
  messages printed snmp++'s status code (`Error saving snmpEngineBoots counter:
  -5`) and the v3MP message had lost its `%1` placeholder, so the reason was
  dropped entirely. Both now say what happened, in words, with the consequence
  and the fix ("the file could not be created (is the directory writable?)";
  "Fix the permissions of that directory"). The line also goes to the Log tab,
  not only to a modal.
- **A read-only settings directory was silent — or double-reported.** `QSettings`
  fails without a word, so profiles, MIB paths and window geometry were lost at
  every exit with no hint; the one check that existed only looked at the file,
  not the directory it is written through, and reported `SnmpB settings are not
  writable` with no consequence or fix. There is now one check, at startup, that
  tests the directory as well, names what will be lost and how to fix it, and
  copies the same sentence into the Log tab.
- **TLS engine-ID failures blamed the wrong thing.** Every discovery failure was
  reported as "the engine-ID request failed" with advice to enter the engine ID
  by hand — including a connection that never came up, where that advice is
  useless. A transport failure now names the host and port, carries the
  transport's own reason, and asks the two questions that matter (does the agent
  serve TLS there, does it trust this client certificate); the manual-engine-ID
  advice stays with the cases where the agent *did* answer.
- **A compiler message was prefixed with `[]`.** net-snmp's diagnostics carry no
  tag, and the editor printed the empty tag as `[]` on every verification line,
  which reads like a broken character. The tag is printed only when it exists.
  The editor's status label also says `Lint: 2 problem(s)` now instead of
  `2 problem(s)`, so it is not mistaken for the compiler's count.
- **The protocol radio buttons could not be changed without a mouse.** Tab
  treats an exclusive group as one stop and arrow keys do not move inside it on
  this platform, and the three radios had no mnemonics — so SNMPv1/v2c/v3 was
  mouse-only. `Alt+1`, `Alt+2` and `Alt+3` now select them (measured).
- **The Import dialog printed `â€”` instead of an em dash.** The separator was a
  UTF-8 literal wrapped in `QLatin1String`, so each byte became its own Latin-1
  character on every platform. `QStringLiteral` now, and `tools/audit-ui.py`
  fails the build gate if the pattern comes back.
- **The MIB Library footer could widen the pane, and listed a path nobody could
  read past.** It now shows `355 modules indexed, 40 loaded, 0 with errors · 6
  MIB paths` — a count instead of a path list, elided in the middle, with the
  collection and every search path in the tooltip.
- **The two import destinations were unreachable by keyboard.** Tab treats an
  exclusive radio group as one stop and arrow keys do not move between them on
  this platform, so "use the files where they are" could not be selected without
  a mouse. Both options now carry mnemonics (`Alt+C` / `Alt+U`).
- **A value renderer fell through its syntax chain silently, and a startup error
  message was glibc-only.** Building with `SNMPB_WARNINGS_AS_ERRORS=ON` for the
  Phase 6 gate found both: `Agent::RenderValue()` relied on an undocumented
  fall-through from an OCTETS object whose varbind arrived with another syntax
  into the Counter64 attempt (now an explicit `[[fallthrough]]` with the reason
  written down), and the "Unable to drop root privileges" message used `%m`,
  which is a glibc extension and printed a literal `%m` on macOS and BSD (now
  `strerror(errno)`).
- **`tools/audit-ui.py` reported prose as a defect.** A word-wrapped hint label
  has no control to buddy, so it is no longer counted as a field label missing
  one; field labels are still checked, which is what the keyboard rule is about.
- **The OpenSSL 3 "legacy" provider was never unloaded.** snmp++ loads it from
  the first `AuthPriv` so DES keeps working, and leaves ownership to the
  application; `main()` now unloads it with
  `AuthPriv::unload_openssl_legacy_provider()` once the session objects are
  destroyed, which is the documented call.
- **The Agent Profiles dialog could show one profile while editing another.**
  Three separate defects, all measured on the lab box: *Tools → Agent Profiles*
  never told the dialog which profile the application was using, and
  `setCurrentItem()` on a tree that has never been shown does not deliver
  `currentItemChanged`, so the dialog opened on whichever profile the page last
  held — an edit then went to *that* profile, not the highlighted one. Populating
  a page blocked the signals of **every** descendant of the stacked widget;
  blocking a `QLineEdit`'s signals also stops it repainting, so the name,
  address and port fields kept the previous profile's text while the tree and
  the transport combo already showed the new one. And applying a profile's
  protocol set to the check boxes went back through the manager's `toggled()`
  slots, which write into whichever profile is current — cloning a profile
  overwrote the profile it was cloned from. The dialog now opens on the
  application's profile and populates explicitly, only the widgets whose setters
  are connected are blocked (never the line edits), and the protocol page is
  applied without a round trip through the manager.
- **The TLS client could answer from the wrong agent, hang and hide every
  failure.** Four defects in snmp++ 4.0.2: `TLSTM::send()` reused the first
  outbound session for a later target; connect and a silent handshake blocked
  for the kernel's SYN timeout and a dead stream was reused; TSM responses
  were rejected because the sender's certificate identity can never equal the
  local principal's security name; and net-snmp's TSM responses (msgID 0 plus
  the local engine ID cached as the peer's) were dropped by the message
  queue. Patches 0002-0005 (ADR 0008) make the connection follow the target,
  bound connect/handshake by the profile timeout, skip the TSM security-name
  comparison, accept a zero response msgID and keep the local engine ID out
  of the peer cache. Failures now carry `get_last_error()` (X509 reason,
  OpenSSL alert, `strerror`) and the status line shows it.
- **The TCP client could answer from the wrong agent, freeze the window and
  die on a reset.** Three defects in snmp++ 4.0.2's `TcpTransportMapping`:
  `send()` treated `EISCONN` as success, so a later target reused the first
  connection (a GET to a host with no listener returned the previous agent's
  sysName); `connect()` blocked for the kernel's SYN timeout (75 s measured
  against a filtered port, on the GUI thread); and a peer reset raised
  `SIGPIPE`, whose default action terminates the process. Patch
  `0001-tcp-client-reconnect` (ADR 0007) makes the connection follow the
  target, connects non-blocking with the profile's timeout, ignores SIGPIPE at
  the socket, and closes a dead stream so the next request reconnects; the
  application also ignores SIGPIPE at startup.
- **Opening the agent profile dialog could overwrite a profile's settings.**
  Populating the page fired the change slots, so selecting profiles in the list
  wrote the previously shown USM user and transport into the newly selected
  profile; the USM user combo likewise wrote its first entry into whichever
  profile was current when the dialog opened. Signals are now blocked while
  the page is populated, so selecting a profile displays it without editing it
  (measured: clicking through the list and pressing OK leaves `localhost`'
  empty user and `mat512`' user intact).
- **Table columns did not match their contents.** Qt's default for a header is
  one style width for every section (100 px in Fusion), which clipped a
  timestamp, left a 150 px empty Status column in every successful walk, and
  could raise a horizontal scrollbar while the Value column had nothing to
  show. Query Results, Trap Receiver, Discovery and the MIB Library now size
  each section to its header plus a representative value, keep every column
  draggable, and give the one genuinely variable field (Value, System
  Description, File) the spare width. Long module names are fitted from the
  real list once, capped so one outlier cannot take the pane. Widths and
  column order survive a restart, the way a spreadsheet remembers its layout.
  The rule lives in `UiMetrics::SizeColumns` and is asserted by
  `tests/unit/tst_uimetrics`.
- **Trap reception froze the application at 100 % CPU.** snmp++ 4.0.x's notify
  queue creates a listening socket but the only function that reads it,
  `receive_snmp_notification()`, looks the descriptor up among the session's
  transport mappings first and returns `SNMP_CLASS_TL_FAILED` when it finds
  none — which is always. The datagram is never read, so the socket stays
  readable and `SNMPProcessPendingEvents()` spins in `while (nfound > 0)` until
  the GUI is dead. Notification reception now runs on sockets the application
  owns (`app/trapreceiver.cpp`), with BER/USM/v3 processing still delegated to
  `SnmpMessage`. Measured after the fix: 1 000 traps at ~50/s, all received, the
  list live throughout, no CPU spin. The library's own `receive_trap` example
  fails the same way, so this is reported upstream.
- **Trap bindings were invisible.** The trap content pane was built with
  `columnCount 0`, so selecting a notification showed an empty panel even for a
  normal v2c trap. It now has one column sized to the widest line.
- **The trap port preference was checked against keys nobody writes.** The
  "restart needed" warning compared `trapport`/`enableipv4` instead of
  `network/trapport4`/`network/enableipv4`, so it fired on the wrong changes.
  Trap ports now take effect immediately (see below) and only a transport
  change still asks for a restart.
- **A rejected SNMPv3 request was displayed as a result.** When authentication,
  privacy or the time window fails, snmp++ returns `SNMP_CLASS_SUCCESS` and
  hands back the agent's REPORT PDU (`usmStatsWrongDigests.0` and friends) with
  error status 0 and one varbind. The query and SET paths only checked the error
  status and the varbind count, so a wrong passphrase produced a normal-looking
  row whose value was an authentication counter. Both paths now recognise a
  REPORT and report it as a failure, naming the reason ("The agent rejected the
  request: SNMPv3: USM: Authentication failure"). Found by the SHA-2 matrix in
  `tests/tools/usm-matrix.cpp`, which failed the same way before it was taught
  the difference.
- **Agent discovery parsed varbinds it did not have.** A v3 discovery probe is
  answered with a REPORT (one `usmStats*` counter), and `SendAgentInfo()` read
  five varbinds out of it anyway, keeping the previous iteration's `Vb` for the
  missing ones. The string path then used an uninitialized `unsigned long len`
  for `buf[len] = '\0'`, i.e. wrote at a garbage offset. The loop now stops at
  the varbind count, skips REPORT PDUs, and treats a failed value conversion as
  an empty string. Found while checking where else a REPORT could be mistaken
  for data.
- **SNMPv3 crashed the process on the first request.** `Snmp` was created in
  the `Agent` constructor but the `v3MP` engine only in `Agent::Init()`, and
  nothing ever called `Snmp::set_mpv3()`. Every v3 GET/WALK therefore entered
  `Snmp::snmp_engine()` with a null engine and died in
  `v3MP::get_security_model()`. v2c never touches that pointer, which is why
  it went unnoticed until a v3 walk was run against a real agent. `Init()` now
  hands the engine to the session; authPriv (SHA/AES) was verified end to end.
- **Table View used one request per cell.** A 50 × 23 `ifTable` cost 1 100
  round trips and took over three minutes against a remote agent. A row is now
  fetched with a single GET carrying every column as a varbind (22–23× fewer
  requests); the same table completes in about five seconds. v1 fails the
  whole PDU when one column is missing, so it keeps a per-cell fallback and
  still shows `not available` for the missing cell only.
- **Gauge32 cells read `Wrong Type (should be UInteger32): Gauge32: …`.**
  `ASN_GAUGE` and `ASN_UNSIGNED` share tag `0x42`, so the renderer sent gauges
  to `snprint_uinteger()`, which only accepts a SMIv1 `UInteger32`. `ifSpeed`,
  `ifOutQLen` and every other `Gauge32` now print their value alone; a real
  `UInteger32` still uses the integer printer.
- **The MIB tree broke after changing MIB paths in Preferences** until the
  application was restarted. Two caches in the net-snmp backend marked work as
  "already done" with `struct tree` pointers as keys, but were not cleared when
  the tree was rebuilt; net-snmp reuses those addresses, so the new tree looked
  half-built. `Sibling()` returned null for every node (a tree with one child
  per level) and `ModuleNodes()` returned nothing. Both markers are now cleared
  with the data they describe, and `tst_mibbackend` runs ten init/shutdown
  cycles to keep it that way.
- A MIB directory that cannot be read (typically a stale path left in
  Preferences) was dropped silently, so every module in it merely looked
  "not found". `add_mibdir()` failure is now reported as a warning naming the
  directory.
- Descriptions and references lost their paragraph layout in the properties
  panel: net-snmp returns the module file's indentation unchanged. Continuation
  lines are now dedented by their smallest indent, which keeps the ASCII tables
  some RFC descriptions contain aligned instead of collapsing them.
- 6 264 nodes showed a blank Syntax row, including every `SYNTAX Counter32` and
  `Gauge32` column in the tree. A `SYNTAX` clause naming an SMI base type makes
  a type node with no textual convention, and the name was read only from the
  textual-convention index; it now comes from the underlying `TYPE_*`.
- 19 SMIv1 modules were reported as "Unknown" language, and 9 modules
  (`RFC1155-SMI`, `RFC-1212`, `RFC-1215`, `SNMPv2-TC`, `SNMPv2-CONF`, ...)
  never appeared in the MIB Modules tab at all: they define only types, or
  share their OIDs with a module loaded later.
- UNITS clauses that wrap in the source file broke the properties row across two
  lines.
- Anonymous nodes appeared in the tree under synthetic names such as
  `anonymous#24`.
- MIB-compiler warnings were rendered as errors, and informational messages as
  warnings: the editor's severity bands (0-3 error, 4-5 warning, 6-9 info) were
  libsmi's, while the net-snmp backend mapped syslog priorities into 0/2/5.
- `Ctrl+R` was bound to both **Replace** and **Verify MIB Syntax**; Verify
  moved to `Ctrl+Shift+V`.
- The MIB module transfer buttons were bare `->` / `<-` with no tooltip and no
  accessible name; they are now `→` / `←` with both.
- Rich-text headings hard-coded `font-family:'Sans Serif'`, which produced a
  Qt warning at every start and rendered incorrectly on macOS.
- The `Preferences` action was only reachable through a menu macOS hides.
- The main window opened at 819x600 regardless of display size. It now opens at
  a working size derived from the screen (1100-1400 x 720-900), centred, with a
  900x560 minimum. A saved geometry that no longer fits on any attached screen
  is clamped and re-centred instead of leaving the window off-screen, and the
  maximised state is remembered.
- 19 form labels had no `buddy`, so assistive technology announced the field
  and not what it was for; panel headings now name their pane the same way.
- Primary dialogue buttons did not take Enter (`Find Next`, `Replace`,
  `Go to`) and secondary buttons did not refuse it.
- Two icon-only buttons (`AgentSettings`, `DiscoveryAgentSettings`) exposed no
  tooltip and no accessible name.
- `&Find Next` collided with the `&Find:` label mnemonic in the Replace
  dialogue.

### Added
- **MIB backend seam** (`app/mibbackend.h`): every MIB query the application
  makes (node lookup, tree navigation, types, ranges, enumerations, module
  metadata, value rendering) now goes through a `MibBackend` interface, with
  libsmi behind it in `app/libsmi_backend.cpp`. This is the first half of ADR
  0001: the net-snmp implementation becomes a drop-in replacement that is
  checked against the same `tests/unit/tst_mibbackend.cpp`.
- `snmpb_mib` static library so the backend can be unit tested without a GUI.
- `SNMPB_MIB_BACKEND` environment variable to select the backend at runtime,
  used while the two compilers were compared side by side (removed again with
  libsmi; see below).
- **Trap log export** as CSV (RFC 4180) or JSON (RFC 8259), from
  `File -> Export Traps...` or the trap log's context menu (all or selection).
  Counter64 keeps its exact 64-bit value, byte strings that are not valid UTF-8
  are written as `0x...` hex, and device-controlled fields that would be read
  as spreadsheet formulas are defused. The writers live in `app/export.{h,cpp}`
  with no SNMP or MIB dependency, so later result views can reuse them.
- `CMakePresets.json` (Linux/macOS/Windows/CI) and a modern top-level CMake
  project (`project(VERSION ... DESCRIPTION HOMEPAGE_URL)`, `qt_standard_project_setup()`).
- `tests/` with CTest; the first test asserts version wiring and the presence of
  the Qt SVG image-format plugin.
- SPDX headers on every source file, `LICENSES/` and `REUSE.toml`.
- AppStream metainfo, shared-mime-info definitions, scaled icon install, man page.
- `README.md`, `BUILDING.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/architecture.md`,
  `docs/adr/`, `docs/release.md`.

### Changed
- Version is generated from `project(VERSION)` into `SnmpBVersion.h`; the About
  box, desktop entry and installers no longer carry their own copy.
- `main.cpp`: `QApplication` is created before the first widget; application
  metadata (`QApplication::setDesktopFileName`, version, domain) is set;
  `--help` / `--version` are handled with `QCommandLineParser`.
- Desktop entry renamed to the reverse-DNS app id `org.snmpb.SnmpB` and extended
  with `Keywords`, `StartupWMClass` and `Comment`.
- macOS bundle now uses a custom `Info.plist` with MIB document types.

### Fixed
- MIB search paths were joined with `;` on every platform. libsmi uses the
  platform list separator (`:` on Unix, `;` on Windows), so on Linux and macOS
  a multi-directory path resolved to one non-existent directory and **no MIB
  was ever found**. The backend now uses the platform separator, which also
  fixes the default path saved by older versions.
- Two adjacent `GetPrintableValue()` calls could return each other's text:
  libsmi renders into a single static buffer and the call sites held the
  pointer. Value rendering now returns a `QString`.
- `app/snmpb.qrc` was never listed in the build, so **no** resources were
  compiled in and every MIB tree icon was missing. Added to the target sources.
- About box no longer claims features that are disabled at compile time.

### Removed
- **`libsmi/` and `app/libsmi_backend.cpp`**: 20 MB and 656 files of vendored,
  patched 0.5.0 source, deleted once net-snmp output parity had been measured
  across the whole tree (ADR 0001). The `SNMPB_WITH_LIBSMI` option, the
  `SNMPB_MIB_BACKEND` runtime switch and the autotools/lex-bison ignore rules
  that described the vendored tree went with it. The `MibBackend` interface
  stays: it is what made the replacement possible, and it keeps `parse.h` out of
  every widget.
- The **Graphs tab** and the Qwt dependency. The tab never plotted anything: its
  data path (`Graph::timerEvent`, `AddCurve`, `RemoveCurve`) was entirely inside
  `#if 0`, so plots were saved as configuration but no SNMP request was ever
  issued and no curve was ever attached. `graphs.conf` entries are ignored.
  Dropping Qwt also removes the one dependency Debian/Ubuntu do not package for
  Qt 6.
- `libtomcrypt/` and its CMake shim: OpenSSL (through snmp++ 4) is the only
  crypto backend.
- Vendored `snmp++/` (3.4.1) and `qwt/` source trees; both are consumed as
  system/prefix packages.
- `USE_BUNDLED_*` options and their `ExternalProject` downloads at configure time.
- Legacy top-level `Makefile` (qmake-era) and `readme.txt` / `install.txt`
  (superseded by `README.md` / `BUILDING.md`).
- **The 2.0 asset set: 44 files and ~250 KB out of the binary.** 38 of the 44
  `snmpb.qrc` entries were dead — the tree glyphs are painted procedurally by
  `mibicons.cpp` and only six resource files are referenced anywhere (the
  window icon, the cog and verify action icons, the three editor glyphs).
  Also deleted: `app/defaults.list` (a macOS bundle-definition file with zero
  references), `app/snmpb.xml` (superseded by the installed
  `org.snmpb.SnmpB.mime.xml`), `app/snmpb.rc` (never compiled; packaging uses
  the `.ico` directly) and `app/icons/feathericons/` (a licence file and zero
  assets). The licence files of the icon sets still shipped stay put.
- **The `--tree-no-leaf` pruning logic.** The two flags
  (`MibViewLoader::ignoreconformance`/`ignoreleafs`) were permanently false
  since the Qt6 port dropped the net-snmp command-line that fed them, so
  five branches in `PruneSubTree` never ran; the function is now the
  loaded-set check plus the all-children-pruned recursion, which is all that
  ever executed. The `IsConformanceKind`/`IsLeafKind` helpers went with it.
- **Write-only fields that recorded decisions nobody makes.**
  `MibLintIssue::rule` ("stable id, for a future *ignore this rule*" — the
  future never arrived; field, helper parameter and 23 call sites deleted)
  and `MibIndexEntry::identityName` (never read; it was also serialised into
  the JSON cache on every write — and it never held what its comment
  claimed: it was assigned the module name, not the MODULE-IDENTITY
  symbol).

### Security
- libsmi 0.5.0, unmaintained since 2013 and affected by CVE-2026-111137 (an
  out-of-bounds write in `smiValueAsString()` reachable from the value-rendering
  path), is **no longer linked at all**. The CVE does not apply to 2.0.0.

### Added
- **An SNMP test agent under Tools.** A read-only v1/v2c responder
  (Get, GetNext, GetBulk against a fixture table) with fault knobs —
  delayed, dropped or truncated answers — and independent UDP, TCP and
  TLS listeners with a configurable server identity (certificate, key,
  optional client-certificate requirement). It exists so the manager can
  be exercised against a peer that misbehaves on purpose; its responder
  is unit-tested without sockets.
- **The interface and the manual in nine more languages** — uk_UA,
  zh_CN, ru_RU, sv_SE, el_GR, fr_FR, it_IT, es_ES, pt_PT — with an
  in-application language picker under Settings (applied on restart) and
  the full HTML manual localized per locale.
- **Translation disclosure.** The non-English catalogs and manual pages
  are machine drafts (LLM-drafted, LLM-reviewed, placeholder-checked);
  they are labeled as such and a fluent-speaker review pass is required
  before they are advertised as fluent. `SNMPB_LANG` and the language
  picker stay gated on that review.

### Fixed
- **Crashes:** deleting the last two rows of the varbind editor,
  clearing the trap log with a row selected (or a trap storm at the
  10,000-row log cap), and malformed TCP input to the test agent (the
  connection is closed instead of hanging the reader).
- **Silent data loss:** a failed session startup no longer wipes all
  stored settings (bookmarks, MIB paths, engine ID survived; only the
  two transport flags are reset), trap and MIB exports write atomically
  (a failed write leaves the previous file intact), and non-ASCII SNMPv3
  passphrases survive a round trip through the USM profile dialog.
- **Wrong behavior:** Replace All refuses the backward case where the
  replacement contains the search text (it used to grow the document
  without bound), automatic MIB loading matches OIDs by arc boundaries
  instead of string prefixes, the first start compiles the preload set
  once instead of twice, a dead trap-listener socket no longer leaves
  the panel claiming reception is live, cancelling the instance prompt
  no longer sends a request, and USM user-file load failures are
  reported in the log instead of surfacing later as Unknown
  SecurityName.
- **Menu mnemonics:** the five duplicate-letter collisions in the
  File/Edit/View/Tools menus are resolved, and the UI audit script now
  actually sees action mnemonics (it used to scan only menu bodies and
  could not detect any of them).

### Changed
- **The engine is net-snmp, and only net-snmp (ADR 0010).** snmp++ is fully
  excised: queries, sets, walks, table reads, v3 discovery, notification
  sending and trap/inform reception all run on one net-snmp 5.9 engine over
  UDP, TCP and TLS, and the MIB API keeps running on the same library. What
  deliberately did **not** change: every user-visible error sentence the old
  engine produced is kept verbatim (the operator-facing contract), and the
  credential stores keep their formats, so profiles, USM users and engine
  boot counters survive the upgrade untouched. Gone with it: the pinned
  snmp++ tarball build for three platforms, its patch set and CI steps, and
  the license rows it forced. Arrived with it: the Windows net-snmp is now
  built with OpenSSL (`NETSNMP_WITH_SSL=1`), so v3 USM and SNMP-over-TLS
  work on Windows as first-class citizens. The whole excise was validated
  live on the Windows rig: a fresh MSVC build of the tree and net-snmp with
  OpenSSL, the full 33-suite test matrix green, an MSI built and installed,
  and the installed app driven through its UI against the machine's own
  SNMP service (Get/Next/Bulk/Walk plus received coldStart traps).

### Fixed
- **A fresh profile no longer carries heap garbage in its knobs.** The
  profile's numeric members (max-repetitions, non-repeaters, retries,
  timeout, security level, transport, the capability flags) had no
  initializers, so a profile seeded on first start could hold any value -
  on the rig's MSVC heap a negative max-repetitions, which made every
  Bulk and Walk fail with "Bad value for max-repetitions" and, after one
  dialog OK, persisted the garbage into the store. All members now start
  from their documented defaults.
- **Restarting the trap receiver no longer kills it.** The startup
  restart (USM users arrive after the first listen) used to re-bind the
  trap ports with the old sockets still held; Windows refuses the double
  bind and the failure path then stopped the working first set - the
  panel read "listening" with no sockets behind it. Linux tolerated the
  double bind, which is why only the Windows round trip caught it. The
  receiver is now recreated on every re-listen so the old sockets close
  before the new ones bind.
- **The agent simulator's notification sender signs with the key the
  library expects.** It handed the raw un-localized Ku over as an
  already-localized authentication key; a strict user lookup (upstream
  net-snmp on Windows) refused the digest. The Ku now rides as the user
  key and the library localizes it per RFC 3414 s2.6, the shape a real
  manager must have.

See `docs/history/changelog-legacy.txt` for the 0.x-1.2 history.

## [1.2] - 2017

Last upstream release: Qt 4/5, libsmi, snmp++ 3.3.x, libtomcrypt.
