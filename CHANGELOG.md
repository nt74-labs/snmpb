# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versioning follows [Semantic Versioning](https://semver.org/).


## [2.0.9] - 2027-01-01

### Fixed

- Set now accepts values in full-width unsigned MIB ranges: net-snmp stores
  range bounds in 32-bit signed fields (`snmplib/parse.c parse_ranges`), so a
  constraint such as `Unsigned32 (0..4294967295)` -- the shape several vendor
  MIBs, among them MediaKind's `Uint32`, use -- arrived sign-wrapped as
  0..-1 and the Set dialog rejected every value for such an OID. The backend
  now recasts the unsigned-family bounds the same way net-snmp's own display
  code does (`print_range_value`), so the dialog shows the true
  0..4294967295 range for Unsigned32, Gauge32/UInteger32 and OCTET STRING
  SIZE constraints. Integer family ranges keep their sign.

- A SET seeded from a result table row -- or from the row's detail
  window -- named the instance (node.0), and the Set dialog appended a
  second ".0" and sent node.0.0 to the agent. Agents answer a bogus
  instance in surprising ways (one receiver answers notWritable, which
  reads like a permissions problem), so the failure looked unrelated.
  Every request builder now carries one shared instance rule: a bare
  scalar gains its ".0", an instance seed passes through verbatim.
  This covers the Set dialog, the Get path, the set command, and the
  silent background paths -- poll ticks and watch refreshes -- which
  previously sent their stored OIDs verbatim and recorded a
  noSuchName every tick when the poll was named with the bare node.
- The MIB selection dialogs now select the owning tree node for every
  seed shape. The old tree lookup matched string prefixes and failed
  two ways: a table-column seed selected the root (its OID prefixes
  everything), and a scalar instance seed selected nothing at all --
  which is why a Set opened from a result row looked different from
  the Set opened from the tree. Dialog seeds and the goto field now
  resolve through the owning-node lookup, with the tree expanded to
  the selection.

- v3 notifications that fail USM verification are no longer silent.
  The trap receiver watches net-snmp's own reject counters (unknown
  engine, unknown user, wrong digest) and turns drops into a visible
  "Rejected" row naming the cause, and the library's
  "Authentication failed for <user>" line now lands in the Log tab.
  An operator who wonders why a device's notifications never appear
  can now see that they arrive and are being refused, and why. This
  is diagnostic only: a failed message was and still is never
  delivered.

### Added

- The MIB Library now warns when a loaded module registers a symbol at an
  OID another loaded module already claims with a different label:
  `OID .<parent>.<arc> is already claimed by '<other>' (<module>); this
  MIB's '<label>' declaration conflicts with it`. net-snmp links both
  nodes but its tree view shows only one label, and it emits nothing when
  the two claims come from different modules -- the conflict was fully
  silent before. The diagnostic names both claimants and the declaring
  file's line.

- `compare` accepts `--before` as the flag for the first snapshot (alias of
  `--file`; exactly one of the two, so a diff never silently reads from an
  ambiguous path).

### Changed

- CLI agent errors spell out the RFC 3416 status: "SNMP: Variable does not
  exist (status 2, varbind 1)" instead of "agent error-status 2 (index 1)".
  The same word table the GUI status lines quote, with the numbers kept for
  scripts and log searching.
- The operation verbs are now translated consistently in all nine locale
  catalogs. Get, Next, Bulk, Walk, Set and Stop previously appeared in
  English in some contexts of a locale while other contexts of the same
  locale were translated (French and Italian carried English buttons,
  Russian mixed one translated Get with two English ones, the Swedish
  and Greek operation bars switched language mid-row). Each locale now
  uses a single translation per verb across the operation bar, the tree
  menu and the context menu.
- `getbulk` with `--version 1` is rejected at the argument layer with the
  remedy in the message ("SNMPv1 has no GETBULK") instead of a mid-request
  engine failure.
- The first-run MIB preload no longer includes IPV6-MIB: RFC 8096
  reclassified the IPv6-specific modules Historic, and the modern
  IP/TCP/UDP tables carry IPv6 through InetAddressType. The
  module and IPV6-TC stay bundled for browsing legacy v6-only agents.
- Two modules joined the bundled, closure-verified set: SNMP-USM-HMAC-
  SHA2-MIB (RFC 7630 -- names the HMAC-SHA-2 authentication protocols
  the USM dialog and the v3 CLI offer; an agent's usmUserTable browsed
  without it shows unnamed SHA-2 columns) and IANA-RTPROTO-MIB (names
  the ipRouteProto values a walk prints).
- A v1/v2c SET that silently times out now says why at the failure point:
  most agents drop a SET that does not carry their WRITE community, so
  the message points at --community private. The --community help line
  and the profile dialog's read/write community fields carry the same
  guidance as tooltips (read community "public", write community
  "private" is the convention most devices ship with).

### Known issues

- macOS: an accessibility client scanning the MIB Library tree while its
  filter runs can crash the app through a Qt 6.12.1 Cocoa accessibility
  defect (an Objective-C NSRangeException from a removed row's cell
  interface). Fixed upstream in Qt 6.12.2 (scheduled 2027-01-14; also in
  Qt 6.13.0-beta1); Qt 6.12.1 is affected. Workaround: let the filter
  finish before the accessibility tool reads the tree, or browse large
  MIB libraries without an accessibility client attached.

## [2.0.8] - 2026-12-30

### Fixed

- `verify-mib --strict` now fails only parse and unresolved-import errors. net-snmp logs its MIB warnings at error priority internally, so they previously landed in the error band: the bundled IETF modules failed a strict verify and the MIB editor marked harmless warnings as errors. Warnings are now reported as warnings; `--strict` additionally collects every warning while `--lenient` keeps reporting and failing on errors only.
- `ping` and `traceroute` print exactly one JSON document when a `--json` run times out: the timeout is reported inside the document (`timedOut: true`) instead of a second, trailing error object.
- Windows CLI runs no longer print net-snmp's "could not stat" noise for TLS keys used by earlier sessions: the certificate index net-snmp persists for the transient staging directory only ever describes deleted files, so it is now discarded at startup.
- F1 now opens the right manual page from the bookmark, manage-bookmarks and poll dialogs: they were entries of the help focus map that had never actually been named, so the resolver walked past them to whatever page the parent chain answered with.
- Status and severity colors in the Agent Simulator, the MIB editor's inline diagnostics, the Snapshot Compare rows, and the log pane header are now palette-aware: every semantic color carries per-theme values from the shared token module, so all ten WCAG text-contrast failures are fixed in both the light and the dark theme. Color is never the sole information carrier: the snapshot compare always shows its +, -, and ~ text markers, and the severity underlines always coexist with their text prefixes.
- MIB tree icons and poll-chart series are now theme-aware: the tree's teal and amber hues darken for light backgrounds (they measured 2.18:1 and 2.50:1 against white), and the chart's orange, sky-blue and yellow series use darker values on light (the dark-theme values measured 1.32-2.31:1).
- The command-line help text now describes the `--auth`, `--priv` and `--security-level` options (previously they listed their values but said nothing about what they controlled), and `subtree` no longer restates its alias in parentheses.
- USM users no longer disappear from the Agent Profiles security-name combo, the Agent Simulator's v3 combo, and the USM Profiles dialog after the credential file is encrypted: those three consumers read the file raw without decrypting it. All USM reads now go through the decryption path.

### Changed

- All workspace pages and dialogs now use one layout scale and one surface vocabulary: shared 12 px page/dialog margins, 8 px section spacing, 6 px control spacing, consistent section headings, and the same hairline rounded card frame for group boxes, data views and dialog navigation lists; the legacy `WinPanel` frames are gone. Light and dark themes both derive the frame from the palette.
- `--mib-path` directories are now scanned recursively, so a collection root such as the packaged `mibs` directory works the same as naming a leaf directory like `mibs/ietf`; the manual no longer warns about subfolders.
- Building now requires CMake 3.25 or later - the floor Qt 6.12 and the build presets already had, now stated by the project itself instead of a 3.21...3.31 range that needed cap bumps for every CMake release.
- Release builds now carry OpenSSL 3.5 LTS (3.5.10, supported to 2030) instead of the end-of-life 3.0 that Ubuntu and Debian ship: the Linux CI lanes and the AppImage builder compile OpenSSL 3.5 from source (`tools/openssl-build.sh`), and the Windows vcpkg dependency is version-constrained to the 3.x line that net-snmp 5.9.5.2 requires. The macOS lane already used 3.5 via Homebrew.

## [2.0.7] - 2026-12-23

Feature and operator-parity update to the 2.0.x line.

### Added

- Headless CLI: trap/inform sending, `verify-mib` diagnostics with strict/lenient/syntax levels, deterministic simulator scenarios with CSV/JSON recording import and JSON/JUnit reports, device snapshot/compare with CSV/HTML output, system ping/traceroute wrappers, and repeatable `--host` address groups for bulk commands.
- Agent Simulator: standalone Trap Sender, deterministic JSON scenarios and in-dialog Run Scenario, v3 INFORM discovery, writable table cells, and scenario schema documentation.
- Trap log: persistent JSONL storage across restarts, severity and acknowledgment columns, filtering, delayed notification hooks and cancellation rules (OID/source/varbind OR matching).
- Table View: Refresh/Rotate actions, persisted automatic refresh, cell SET, and RowStatus/EntryStatus Create Row/Delete Row.
- Device snapshots: Tools menu snapshot and compare dialog with highlighting and CSV/HTML export; headless snapshot/compare commands use the same model.
- Address groups: comma-separated profile addresses and bulk target handling in query/walk/table results, with the target shown in an Agent column.
- MIB Library: Load MIBs…, MIB Modules Summary, auditable repair (odd comment dashes, nested `-- --` openers, underscores), and UTF-8/UTF-16/ISO-8859-1 MIB decoding.
- Keyboard shortcuts for operation-bar Get, Get Next, GETBULK, Walk, Set and Table View (`Alt+G/N/K/W/R/A`); OCTET STRING raw hex (`0x...`) documented for SET and varbind dialogs.
- Poll charts: PNG export and Values/Delta/Rate-per-second modes; BITS brace-set input.
- Protocol test agent container (`tools/test-agent/`): Debian 12 with source-built net-snmp 5.9.5.2 covering v1/v2c, all 31 USM users, TLS/TSM, traps and INFORMs, plus a Windows test matrix script.

### Changed

- All new user-visible strings and manual edits are propagated to the nine localized catalogs and manual trees.
- CLI and manual documentation updated for the new commands, options, address groups, hotkeys and raw-hex values.
- README feature list and release/packaging notes updated for the current 2.0.x state.
- macOS release DMG is Developer ID signed inside CPack staging, notarized by Apple and stapled; the workflow requires the Apple signing secrets.

### Fixed

- SNMPv3 INFORM reports from non-authoritative senders now discover the receiver engine identity.
- CLI TLS/TSM commands no longer require a USM `--user`; TLS uses the certificate security name.
- MIB files encoded as UTF-16 or ISO-8859-1 load correctly, with original paths preserved in module metadata.
- Nested `-- --` comment openers in vendor MIBs are flattened by the repair tool so the line remains a comment.
- Trap suppression/cancellation and delayed hook queues cancel correctly on acknowledgment and matching clearing rules.
- macOS warnings-as-errors builds: the trap-filter and MIB-repair tests use `QTEST_GUILESS_MAIN` instead of `QTEST_APPLESS_MAIN`, avoiding the Qt 6.12 variadic macro diagnostic under Clang.

## [2.0.6] - 2026-12-22

Feature and hardening update to the 2.0.x line.

### Added

- MIB Library: MIB imports resolve dependencies and compile modules in dependency order; the import report lists modules that imported successfully but failed to compile.
- Agent Simulator: writable `sysContact.0` and `sysLocation.0` objects accept SET requests with type checking and atomic multi-binding validation; read-only objects still return notWritable.
- Agent Simulator: optional `Trap on GET` and `Trap on SET` hooks send traps using the Sends traps configuration.
- Agent Simulator ports accept 1-65535 for UDP, TCP and TLS (privileged ports still need OS permission).
- Preferences: trap receiver listen address selector (all interfaces or one interface address); separate IPv4 and IPv6 ports still apply.
- MIB tree context menu: `Unload MIB`, using the same dependency-checked unload as the MIB Library.
- MIB import dialogs remember the last import folder.
- Poll dialog: rejects non-numeric objects when the OID resolves through loaded MIBs, before a poll can be saved.

### Changed

- Export file dialogs choose a writable starting directory (Documents, home, or temporary) instead of assuming one exists.
- TCP connect and TLS handshake probes are bounded by the profile timeout, so an unreachable TLS target does not block the UI indefinitely.

### Fixed

- TLS profiles now work in Unix release builds: `tools/netsnmp-build.sh` builds net-snmp with both USM and TSM security modules (the default was USM only), matching the Windows build.
- Windows startup no longer scans the bundled MIB collection twice: the wire runtime leaves all MIB loading to the MIB backend, and module path lookup no longer resolves every module through the filesystem.
- SMIv1 `write-only` objects are mapped to writable access in the MIB backend, tree icons and selection handling.
- Trap export appends `.csv` or `.json` only when the chosen filename has no extension.
- macOS CI builds with warnings-as-errors: QSKIP calls retain the variadic argument required by Qt 6.12 and Clang.

## [2.0.5] - 2026-12-21

Feature and hardening update to the 2.0.x line.

### Added

- MIB Library: copy-in imports can be placed in a named group folder under the MIB collection. The import dialog has a `Group name:` field prefilled with `enterprise`; custom names are sanitized as single path components. The collection root is always searched recursively so group folders remain visible. Use-in-place imports keep source-folder grouping.
- MIB tree: redesigned vector glyphs for tables, rows, columns, folders, scalars and addressable objects, with a corner badge for writable access (pencil for read-write, plus for read-create/install).
- INET-ADDRESS-MIB and IPV6-TC values (`InetAddress`, `InetAddressIPv4`, `InetAddressIPv6`, `InetAddressIPv4z`, `InetAddressIPv6z`, `Ipv6Address`, `Ipv6AddressPrefix`, and interface identifiers) render as native RFC 5952 IPv6 text, including zone suffixes, while keeping the raw octets.
- SET dialog prefills binary and DISPLAY-HINT values as raw hex.

### Changed

- OID arc labels use the `name(arc)` form (`org(3)`); the preference label and all localized manuals and catalogs were updated.
- MIB import dialogs (Add Files, Add Folder, Locate Missing MIB Modules) start in the MIB collection folder.
- The SET parser rejects typed DISPLAY-HINT display text for binary/numeric hints unless it is valid `0x` hex, and names the accepted form in the error.

### Fixed

- IpAddress varbinds render as dotted quads, including values from unknown OIDs and traps.
- Unknown-node varbind fallbacks preserve the wire type instead of dropping anonymous OCTET STRINGs.
- Trap log Clear Log is enabled only when traps exist.
- Agent Simulator closes IPv6 listeners on hide; MIB backend clears child/sibling caches after a module load.
- MIB import duplicate detection compares stored paths; table instance picker uses numeric OID order and cancels without querying.
- Bracket-wrapped IPv6 profile addresses are normalized; discovery IPv6 wrap calculation and blocking v3 REPORT diagnostics are corrected.
- Dropped MIB files open through the safe editor path; SET result prefill preserves raw bytes for binary values.
- CI and documentation corrections for the GitHub/GitLab matrix, keyboard audit and UI audit rules.


## [2.0.4] - 2026-12-20

Hardening update to the 2.0.x line.

### Fixed

- Discovery: skip an address family whose socket could not be opened instead of using a bad handle, and treat a select error other than EINTR as the end of that pass.
- Discovery: fall back to local broadcast when any eligible IPv4 subnet exceeds 4096 hosts, not only when the combined host list does; report no eligible IPv4 subnet separately from the size fallback.
- Discovery: use the platform's last socket error (Winsock on Windows) for send failure classification and messages; retry keeps the final error.
- Discovery: validate reply version, v3 msgID, request-id and Report counter; accept only usmStatsUnknownEngineIDs for discovery and usmStatsNotInTimeWindows for time sync, and keep correlation across broadcast replies.
- Discovery: make the SNMPv3 probe follow RFC 3414 section 4: learn the engine identity and boots/time from the discovery Report, then send the authenticated GET with the learned identity and retry once after a time-window Report. Unique per-probe msgID and bounded positive request-id; context engine ID hex is decoded and defaults to the discovered engine.
- Discovery: fix per-probe session-field leaks, default an invalid or empty profile port to 161, keep a typed IPv6 zone through the address cursor, and match returned varbinds by OID instead of position.
- Discovery: count planned passes and requests across abort and report failed requests out of all attempts; report real progress for the two-phase SNMPv3 pass.
- Notification hook: enforce the minimum start interval when the queue is idle and drop queued notifications when the hook is disabled.
- Preferences: validate the notification command before writing any settings, so a rejected save leaves the trap port and transport values untouched.
- MIB index: skip a file reached from two nested recursive search roots instead of indexing and shadowing it twice.
- MIB Library: allow deleting modules that live in subfolders of the MIB collection when recursive search is enabled.
- Go to OID: do not match the iso root as a prefix, so an unloaded one-arc OID reports that no loaded node matches.
- Release metadata: synced `vcpkg.json` with the project version and refreshed the Homebrew cask.

### Changed

- Updated the built-in Discovery manual and its nine localized versions for the subnet sweep, per-interface IPv6, RFC 3414 discovery and scan reporting; updated all nine UI catalogs for the new strings.
- `tools/ts-audit.py` now fails when a localized catalog is missing a template message or keeps an obsolete one.
- Added `unit-discoverywire` coverage for the RFC 3414 probe layout, unique ids, Report parsing and malformed datagrams.

## [2.0.3] - 2026-12-20

Bug-fix update to the 2.0.x line.

### Fixed

- Discovery: a scan no longer stops silently part-way. On macOS the second request to the IPv6 all-nodes address (`ff02::1`) failed when the scan did not name a network interface; the scan then ended without a message and left the progress bar where it stopped. Every request to a link-local IPv6 address now names its interface.
- Discovery: no send can hold the scan. Each send gives up after 200 ms and is tried once more; before, one send to an address of the local subnet could stay inside the kernel for minutes.
- Discovery: the end of every scan is stated under the progress bar and in the Log tab (passes sent, passes whose requests could not be sent, devices found), also after Abort. Requests that failed are counted per pass instead of ending the scan.

### Changed

- Discovery "Local subnet(s)" sends one request to every host address of the computer's own IPv4 subnets instead of one broadcast, the way network management systems scan. If those subnets hold more than 4096 host addresses, the local broadcast address is used and the Log tab says so. IPv6 keeps the all-nodes multicast address, once per interface. Addresses at which no device answers the address request are counted separately from failed sends.
- Discovery: the progress bar names the pass it is counting (address family and SNMP version), and each protocol pass waits for its configured time even when replies keep arriving.
- Unit test `unit-discoverytargets` for the choice of scan addresses.

## [2.0.2] - 2026-12-19

Feature update to the 2.0.x line.

### Added

- Go to OID: select and reveal the loaded MIB node for a dotted numeric OID, including instance and longest-prefix matching.
- Optional OID arc numbers in the MIB tree (Preferences -> MIB Tree); Find still searches plain node names.
- Recursive MIB search paths and folder grouping in the MIB Library, with case-insensitive module sorting.
- Notification command hook under Preferences -> Traps: runs a user command directly (no shell) with the notification JSON on stdin and bounded queue/rate protection.
- Notification recipes in `contrib/notifications/` for Slack, Teams, ntfy, Discord, PagerDuty, email through `msmtp`, generic webhooks and a Windows PowerShell generic webhook, documented in the built-in manual.

### Changed

- Documented the SourceForge-era project history and migration notes in `docs/history/sourceforge.md`.
- Documented Go to OID, arc-number labels, folder grouping, recursive search paths, the notification command and notification integrations in the built-in manual, and expanded all nine machine-drafted UI and manual locales for the new strings.
- Changed the notification command example placeholder from an email command to a generic script path.

### Fixed

- Persist the recursive MIB search option and index modules in subfolders.
- Keep built-in `SNMPv2-MIB` objects in a fresh MIB tree so Go to OID resolves `sysName`.
- Drop stale MIB search directories and restore current bundled packs after an AppImage upgrade or mount change.
- Match the Teams workflow Adaptive Card version to the Teams documentation and cap PagerDuty `dedup_key` and `payload.summary` to the Events API v2 limits.

## [2.0.1] - 2026-12-18

Security and packaging update to the 2.0.0 line.

### Security

- Enforce the TLS policy before connecting: verify certificates, identity and pin, stage certificate material in an owner-only tree, and re-verify the negotiated TLS version and pin after the net-snmp session opens.
- Reload USM users on change, reject credential-store downgrade attempts and protect encrypted files from truncation.
- Serialize net-snmp discovery calls on the GUI thread, encode varbinds without string parsing and free session and scratch resources on every path.
- Cap MIB header reads, guard CSV/formula exports, and make the privileged-port helper strings extractable for translation.

### Changed

- Rebuilt all release packages from the 2.0.1 commit with matching corresponding-source archives and SHA-256 checksums.
- Corrected third-party notices: OpenSSL and net-snmp on all platforms, GPL-3.0 text beside Qt LGPL, and MIT notices for both icon sets.
- Pinned the AppImage runtime and Qt archives by SHA-256, added `ci-windows` and `macos-dmg-ci` presets, and aligned the release workflow with them.
- Cleaned up documentation, obsolete manual screenshots, translations and third-party notices for the public release.
- Updated the Homebrew cask metadata and platform minimums and corrected the documentation and manual.
- Added a Desktop shortcut to the Windows MSI alongside the Start Menu shortcut.

### Fixed

- Persisted the `Tools -> Listen for Traps` choice across restarts and language switches, separated the user's intent from the actual listener state, and released the trap socket before rebinding or restarting so port 162 is not left bound or unbound by a stale instance.

## [2.0.0] - 2026-12-17

### Highlights and upgrading from 1.x

- **One SNMP engine:** net-snmp 5.9 carries the wire, USM/TLS, MIB compiler and traps; snmp++ and libsmi are removed (ADR 0001, ADR 0010).
- **Qt 6 port:** Qt 6.8+ / 6.12 with Widgets and SVG, a standard CMake + presets build, and no vendored third-party source.
- **Transports:** UDP and TCP over IPv4 and IPv6, plus TLS/TSM with certificate identity, trust store, identity verification, a minimum TLS version and an optional SHA-256 pin.
- **USM:** MD5, SHA-1 and SHA-2 authentication; DES, AES-128 and AES-192/256 privacy. Stored 3DES/IDEA profiles open as None.
- **Profiles and secrets:** read community defaults to `public` and write community to `private`; credential files are encrypted at rest where a credential store exists, with owner-only plaintext fallback announced once.
- **Linux trap port 162:** the AppImage binds privileged ports through a small root helper invoked via polkit (`pkexec`) or a sudo password prompt; the GUI stays unprivileged.
- **Usability:** Table View, agent discovery, watches, polls, bookmarks, MIB editor with RFC extraction, query-result filtering and CSV export, trap log CSV/JSON export.
- **Upgrading from 1.x:** settings in `~/.config/snmpb.sourceforge.net/` are imported once on first start; the old directory is left in place. MIB modules under `mibs/` keep their own terms.
- **Mac/Linux packaging:** the Linux AppImage is the supported Linux artefact; macOS DMG is arm64 and unsigned; Windows MSI is x64 and unsigned.

See [docs/history/changelog-2.0.0.md](docs/history/changelog-2.0.0.md) for the detailed 2.0.0 entries and
[docs/history/changelog-legacy.txt](docs/history/changelog-legacy.txt) for the 0.x-1.2 history.

## [1.2] - unreleased

Last upstream SourceForge line: Qt 4/5, libsmi, snmp++ 3.4.1 (June 2020) and libtomcrypt.
