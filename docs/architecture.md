> **Engine design:** `adr/0010-single-snmp-engine.md` is the design of
> record (implemented). Since ADR 0010 a single net-snmp engine owns the wire
> and the MIB API (`app/snmpengine_netsnmp*.cpp`,
> `app/netsnmptrapreceive.cpp`, `app/discoverywire.cpp`); snmp++ and libsmi
> are no longer dependencies. ADR 0010 also records the compatibility
> contracts kept from earlier releases (error wordings, file formats).
# Architecture

SnmpB is a **manager**: it issues requests and receives notifications. It never
instruments a MIB, which is why the agent-side frameworks (AGENT++, AgentX) are
not used — see `adr/0002-no-agentpp.md`.

## Layers

```
┌───────────────────────────────────────────────────────────────┐
│ UI            mainw.ui, mibview, mibnode, mibeditor, trap,     │
│               agentprofile, usmprofile, queryview              │
├───────────────────────────────────────────────────────────────┤
│ Domain        Agent (sessions, operations), Discovery,         │
│               USMProfile, AgentProfile, Trap                   │
├───────────────────────────────────────────────────────────────┤
│ MIB model     MibModule, MibNode, MibSelection                 │
│               ↓ MibBackend (mibbackend.h)                      │
│               NetSnmpBackend (netsnmp_backend.cpp)             │
├───────────────────────────────────────────────────────────────┤
│ PDU engine    NetSnmpEngine over net-snmp: get/getnext/getbulk/ │
│               set, v1/v2c/v3 USM, TCP/UDP/TLS/TSM               │
├───────────────────────────────────────────────────────────────┤
│ Transport     net-snmp transports (udp/udp6, tcp/tcp6, tlstcp)  │
│               with TlsClient staging and policy checks;         │
│               NetSnmpTrapReceive owns the notification sockets  │
└───────────────────────────────────────────────────────────────┘
```

## Key files

| Concern | File |
|---|---|
| Session, operations, notify loop | `app/agent.cpp` |
| Agent profiles (v1/v2c/v3, timeouts, bulk parameters) | `app/agentprofile.cpp` |
| USM users and keys | `app/usmprofile.cpp` |
| MIB backend interface (nodes, types, modules, rendering) | `app/mibbackend.h` |
| net-snmp implementation of that interface | `app/netsnmp_backend.cpp` |
| Backend singleton, shared OID/name helpers | `app/mibbackend.cpp` |
| Per-user file locations, legacy config migration | `app/apppaths.cpp` |
| MIB module discovery and loading | `app/mibmodule.cpp` |
| MIB tree, node properties | `app/mibview.cpp`, `app/mibnode.cpp` |
| SET value parsing / varbind dialogs | `app/mibselection.cpp` |
| MIB editor and RFC extraction | `app/mibeditor.cpp`, `app/mibtextedit.cpp` |
| Trap/inform reception, display and export | `app/trap.cpp` |
| Query result models (flat list, table matrix, filter proxy) | `app/querymodels.cpp` |
| Query results pane (filter, copy, status line) | `app/queryview.cpp` |
| Watch model and panel (pinned-value list) | `app/watchmodel.cpp`, `app/watchpanel.cpp` |
| Bookmark store, menu and dialogs | `app/bookmarkstore.cpp`, `app/bookmarks.cpp` |
| Poll store, panel and time-series chart | `app/pollstore.cpp`, `app/pollpanel.cpp`, `app/timeserieschart.cpp` |
| Bounded plain-text log (`maximumBlockCount`, tail-follow only at the bottom, per-load timing report) | `app/logsnmpb.cpp`, `app/logsnmpb.h` |
| CSV/JSON writers (dependency-free, unit tested) | `app/export.cpp` |
| Discovery (sweep of the own IPv4 subnets; all-nodes multicast per interface for IPv6) | `app/discovery.cpp`, `app/discoverytargets.h` |

## Dialog transactions

A dialog is a draft until Accepted. This is not a style preference: the
profile managers wire every widget's `editingFinished()` straight to a setter
on the live object the agent is using, so before this rule a typo in an agent
address changed the *running* profile immediately, and Cancel closed the
window without reverting anything. The value survived until the next start and
the next query failed with a message that named neither the profile nor the
dialog.

`app/dialogdraft.h` makes the revert structural: the caller captures a
snapshot, constructs a `DialogDraft` with the restore function, and calls
`commit()` only on the accepted path. Cancel, Escape, the window close button
and a validation failure that loops back into the dialog all hit the
destructor, which restores.

The three managers that edit persistent state use it:

- `AgentProfileManager` — snapshots every profile field, restores the whole
  list (adds, deletes and edits) on reject.
- `USMProfileManager` — same for the user table; the engine user table and the file
  are only touched on accept.
- `Preferences` — snapshots the members; the MIB search path and the splitter
  orientation are applied by `Save()`, never by a widget signal.

A fourth rule goes with it: validate on accept, not at query time. The agent
address accepts an IP literal or an RFC 1123 DNS name, and the accept path
refuses a name this machine cannot resolve, in a message that names the
profile, the value, the cause and the remedy. See `app/netaddress.h`.

## One application style

`app/appstyle.h` is the look of everything outside the two custom panes:
Fusion as the base style, a proxy style that draws the chevron badge and the
soft selection in *every* tree and table, and a stylesheet rebuilt from the
live palette.

Two rules keep it from fighting itself:

- **The stylesheet never touches what the style draws.** Any QSS rule on a
  subcontrol the proxy also paints makes Qt's stylesheet style take the
  drawing over and drop the custom paint — a `QTreeView::branch` rule alone
  removes the expander entirely. The stylesheet styles control chrome (tabs,
  inputs, buttons, menus, scrollbars); the style paints selection and
  branches.
- **Every colour is derived from the palette at build time.** There is no
  light-theme copy and no hard-coded hex: hairlines are the text colour pulled
  back toward the base, hover fills are a 6 % text wash, selection comes from
  `DetailStyle::SelectionFill`/`SelectionText`. The stylesheet is rebuilt on
  `ApplicationPaletteChange`, so a theme switch needs no restart.
- **The selection fill is the opaque composite, not a translucent wash.** Qt
  paints a selected row twice (the row primitive, then the per-cell item
  primitive), so a translucent fill lands twice: two 27 % layers measured as
  48 % on screen, and the strength the code asked for was never what the user
  saw. `SelectionFill` therefore returns the accent blended to opacity over
  the pane's base; a second paint of the same colour is a no-op, and the text
  contrast is computed against exactly the colour on screen.
- **One layout scale and one card frame.** Every workspace page and dialogue
  uses the same outer margin and section spacing (`UiMetrics::PageMargin()` and
  `PageSpacing()`, matching `DialogMargin()` and `DialogSpacing()`), with a
  single control spacing (`ControlSpacing()`) inside toolbars and form rows.
  Group boxes, data surfaces (tables, trees, lists and text panes), and the
  navigation lists in dialogues all use the same hairline, 6 px rounded card
  frame; a pane does not invent its own `WinPanel` or `Sunken` border. The
  frame colour is `DetailStyle::Line()`, derived from the palette at build
  time, so the same rule works in light and dark. Section headings share
  `AppStyle::StyleSectionHeader()`. This is ISO 9241-110 consistency applied
  to the page shell: the Query Results, MIB Library, Log and dialog surfaces
  are variations of one frame vocabulary, not separate designs.

Fusion is the base because it renders identically on every platform; a
modernisation that depends on the host theme is a lottery, not a design.

### Dialog buttons: the platform decides the order

Every dialog uses `QDialogButtonBox` (or a hand-built row that renders the
same order). Qt picks the layout from the platform theme, and the layouts
disagree: Windows/KDE put the affirmative left, GNOME and macOS put it
rightmost. Measured on the deployment target (gtk3 platform theme): the box
renders `Cancel | OK` — **affirmative rightmost**. The hand-built editor
dialogs (find, replace, go-to-line) used to put the affirmative left of the
dismissive button; they are reordered to match. Never hand-place a pair in a
new dialog: use `QDialogButtonBox` and let the platform decide. (For
reference, iReasoning puts OK left in its modal dialogs and right in its find
dialog — internally inconsistent; we follow the platform instead.)

### Semantic colours are theme-picked, never constants

Error red, warning amber and the "no problems" green each have a dark and a
light variant (`DetailStyle::Error/Warning/OkText`), because one red that
reads on white measures ~2:1 on Adwaita's dark base. The same rule covers the
MIB editor's lint bars (`markerwidget`), the import-log and library error
rows, and the lint status link. Focus borders and the selected-tab underline
use `DetailStyle::FocusLine`: the accent itself measures ~1.7:1 against the
dark base, so on dark it is pulled toward the text colour (~3.8:1) and light
keeps the accent. `Muted` and `Faint` are blends tuned so every text pair
clears WCAG AA (4.5:1) on both themes — quiet values are still content, so
the wash cannot go deeper. `tst_detailstyle::deployedPalettesPassAccessibility`
pins the whole table (text pairs at 4.5, non-text at 3.0) against the two
palettes the deployment actually renders with, measured from the platform
themes. Colour never carries meaning alone: the tree glyphs encode access in
shape (filled vs hollow), error rows carry their message as text, and status
pills pair colour with words.

### Dark mode on Linux

The palette follows the desktop colour scheme, and the platform theme is what
decides: Qt selects the gtk3 theme plugin from `XDG_CURRENT_DESKTOP`
(verified: with `XDG_CURRENT_DESKTOP=XFCE` and the XFCE theme set to
Adwaita-dark, `QPalette` comes out dark, `styleHints()->colorScheme()` is
Dark; without the variable — as when a systemd unit launches the app outside
the session — Qt falls back to the generic light palette and no setting
inside the app changes that). Set `XDG_CURRENT_DESKTOP` explicitly when
launching a desktop session outside the usual display manager. A desktop
launched app needs nothing.

## Start-up: the window before the MIBs

Compiling the preload set takes seconds on a real collection (3.8 s and
25 500 objects for 32 modules). Before 2.0 the whole load ran inside the startup
constructor, so the window appeared only after everything was parsed.

The order now is: build the UI, show the window, then compile. `MibModule`'s
constructor scans the collection index only; `Snmpb::BindToGUI` schedules the
load with a zero-timer, which lands after the first paint. The window is
interactive ~2 s after launch and the tree fills in when parsing finishes.

## What the icons cost

Measured on a Linux test host (32 modules, 25 541 tree objects):

| | before | after |
|---|---|---|
| start-up to first paint | 5.6–8.0 s | 1.95 s |
| steady RSS | 298 MB | 80 MB |
| idle CPU | 0 % | 0 % |

The RSS drop is the icon cache in `mibicons.cpp` (25 000 per-node pixmaps
→ ~60 shared glyphs) plus the tree no longer being built before the window
was shown.

## Query results

A query fills a model, not a text widget. `Agent` does the SNMP and MIB work
and appends one `QueryResultEntry` per varbind; the models hold finished strings
and depend on `Qt::Core` only, which is what lets
`tests/unit/tst_querymodels.cpp` run without an agent, a MIB tree or a display.

| Model | Contents |
|---|---|
| `QueryResultModel` | one row per varbind: number, object name with instance, numeric OID, type, status, value. A repeated OID updates the row it already has and `duplicateCount()` reports how many were collapsed. |
| `QueryTableModel` | the "Table View" matrix: one row per instance, one column per column object, in walk order. |
| `QueryFilterProxy` | free-text filter across every column, plus "hide errors", driven by `QueryModelBase::ErrorRole`. |

`QueryView` is the widget: filter field, the two tables in a stack, TSV copy,
and the status line that replaced the `-----SNMP query started-----` markup.

## Watches and bookmarks

The watch panel is a pinned-value list: one row per OID the user wants to
come back to, refreshed on demand with a synchronous GET
(`Agent::GetSingleValue`, the same `Setup()` every operation uses — the
Remote SNMP Agent box decides which agent a watch talks to, as it does for
every operation). Rules worth keeping:

- change detection compares the **scalars** the agent sent
  (`WatchEntry::comparable()`), not the renderings — a TimeTicks value
  re-renders differently every second, but the centiseconds answer the real
  question;
- a failed refresh keeps the last good value and names the cause in the
  Status cell; a request that never reached an answer (timeout, transport
  failure) stops the whole refresh, because every remaining watch would go
  to the same broken agent;
- labels resolve against the loaded modules **at refresh time**, never at
  start-up: the MIB load is asynchronous, and a label asked for during the
  load comes back as the `iso.` skeleton walk. `MibViewLoader::LoadFinished`
  gives the panel its second chance.

Bookmarks store name + OID + agent profile. Restoring selects the profile
in the Remote SNMP Agent box and reveals the object in the MIB tree, which
fills the address bar; the protocol radio stays where the user left it.
Duplicate refusal is per (OID, profile) — the same OID on a different agent
is a different answer. Both lists persist through `QSettings` arrays, and
the widget-free parts (`app/watchmodel.cpp`, `app/bookmarkstore.cpp`) are
unit-tested in `tests/unit/tst_watchbookmarks.cpp`.

## Polls

A poll is a named monitor: interval, agent profiles, variables — and at
runtime the cross product (agent, OID) is what is queried, each cross pair
being one series with its own samples. Unlike every other operation, a poll
deliberately ignores the Remote SNMP Agent box: its agents come from its
definition, which is what makes it autonomous while the user works elsewhere.

- The data half (`app/pollstore.cpp`, widget-free, unit-tested in
  `tst_polls`) owns the rules: a poll that cannot run is refused with a
  reason (empty/duplicate name, no agent, no variable, a duplicated
  (agent, OID) pair), samples are capped at 20 000 per series dropping the
  oldest, statistics come from the raw scalars the agent sent, an edit keeps
  the samples of surviving series, and definitions persist through
  QSettings while the measurements stay session-scoped.
- The panel (`app/pollpanel.cpp`) runs one heartbeat timer for all polls;
  a tick queries each series synchronously (the same trade the table walk
  made), records the value or the cause-first failure, and redraws the
  chart and the statistics of the selected poll. A failed tick is a gap in
  the chart plus a status sentence — a monitor expects transient failures
  and must not block the GUI with dialogs. The first poll is selected when
  the list is restored, so a restarted monitor shows its chart immediately.
- The chart (`app/timeserieschart.cpp`) is painted by hand: no charting
  library, one polyline per series on the Okabe–Ito colour-blind-safe
  palette, axes sized from the actual labels, UTC clock on x, and a legend
  that names each series (colour never carries the meaning alone).
- Protocol choice per series: the most secure protocol the profile supports
  **and can name** — v3 requires a USM security name, so a profile with the
  v3 box ticked but no user configured polls with v2c/v1 instead of failing
  every tick with "Unknown SecurityName" (`Agent::GetSingleValueForProfile`,
  built on the UI-free `SetupForProfile` core).
- Export writes the samples in long format (Time, Poll, Agent, OID, Value)
  through `SnmpBExport::toCsv`: series' ticks never share a millisecond,
  and pretending otherwise would invent correlations.

## Lifecycle and resource bounds

- `Snmpb::~Snmpb` tears down the engine and UI objects in dependency order;
  `NetSnmpEngine` fails pending requests before closing the session and never
  calls back during destruction.
- Bounded resources: the Log tab keeps the newest 10 000 blocks, the trap log
  keeps the newest 10 000 notifications, poll series keep the newest 20 000
  samples, and the chart/statistics of the Polls page are only rebuilt while
  that page is visible. The MIB editor's undo stack starts fresh at every
  save (clear-on-save).
- A dropped TCP/TLS connection fails pending requests with a transport
  failure; the next request reconnects.
- `SNMPB_AUTO_QUIT_MS` (inert unless set) quits through the normal exit path
  for automated runs, which is what makes the sanitizer leak check
  reproducible headlessly.

## Threading and event loop

`NetSnmpEngine` owns one net-snmp session and pumps it from a 20 ms `QTimer`
on the GUI thread; request deadlines and the notification pump share that
event loop. Discovery runs its socket loop on a worker thread and marshals
net-snmp's shared USM and wire state to the GUI thread through queued calls.
Modal dialogs suspend request deadlines until they close.

## Per-user state

Preferences go through `QSettings` in its native format, so each platform uses
its own mechanism: a plist named after the bundle identifier on macOS, the
registry on Windows, INI under `~/.config/SnmpB` on Linux. Everything that is
not a preference — agent profiles, USM users, the SNMPv3 boot counter, the log
settings — lives in the application data directory (`app/apppaths.cpp`).
`docs/adr/0005` records the decision and the one-time migration from the
pre-2.0 `~/.config/snmpb.sourceforge.net/` tree.

## MIB model

The model must supply more than OIDs: type, base type, ranges, enumerations,
UNITS, DISPLAY-HINT, ACCESS/STATUS, INDEX structure (`IMPLIED`, `AUGMENTS`,
sparse), imports and revisions. Rendering of every agent value goes through a
single function so that `Counter64`, `TimeTicks`, `IpAddress`, `BITS` and
DISPLAY-HINT behave identically in the browser, the table, the trap list and
exported CSV.

`adr/0001` records the move from libsmi (unmaintained, CVE-2026-111137) to
net-snmp's MIB API behind a `MibBackend` interface. Parity was measured over the
whole shipped tree before libsmi was deleted, so the interface survives as the
seam that made the replacement possible rather than as a second-implementation
fallback.

The interface is the whole contract: no file outside the backend may include
`smi.h` or `net-snmp/mib_api.h`, and no widget may hold a raw compiler pointer.
Handles (`MibNodeInfo`, `MibTypeInfo`, `MibModuleInfo`) are opaque,
backend-owned and interned, so pointer comparison still identifies a node (the
tree compares a module's identity node against nodes found by OID) and every
query returns a value rather than a borrowed C string. `snmpb_mib` is a static
library of its own, so `tests/unit/tst_mibbackend.cpp` drives the backend
without a GUI; the same test file pinned libsmi's answers and now pins
net-snmp's unchanged.

`tests/tools/mibdump` dumps every attribute the interface exposes for the whole
tree. It is a developer tool, not a test: `tools/mib-golden-diff.py` compares
two dumps and classifies each difference, which is how a net-snmp upgrade (or a
change to the shipped MIB set) can be checked before release.

## Build and packaging

- CMake ≥ 3.21, presets for every supported OS, no ad-hoc `-D` flags.
- Dependencies are discovered once in `cmake/SnmpBDependencies.cmake` and exposed
  as `SnmpB::` imported targets; there is no vendored third-party source.
- Qt deployment uses `qt_generate_deploy_app_script()`; Linux packaging is an
  AppImage built from the install tree.

See `adr/` for the decisions that shaped this, and `release.md` for the process.

## Dependency versions and protocol coverage

SnmpB links **net-snmp 5.9+** with OpenSSL 3 as the only crypto backend. There
is no snmp++ dependency and no libsmi; see ADR 0010 and ADR 0001. The
agent-side toolkits (AGENT++, AgentX++) are deliberately not linked; see
`adr/0002-no-agentpp.md`.

Protocol coverage in the shipped configuration (net-snmp built with OpenSSL,
TLS transports and the Blumenthal AES extension):

| Area | Used by SnmpB |
|---|---|
| SNMPv1/v2c/v3 framework (RFC 3410–3418, 3584) | yes |
| USM: MD5, SHA-1 (RFC 3414) and SHA-224/256/384/512 (RFC 7860) | yes |
| USM privacy: DES (RFC 3414), AES-128 (RFC 3826), AES-192/256 (Blumenthal draft) | yes; 3DES and IDEA are not offered |
| VACM as data (RFC 3415) | read/edit through ordinary requests |
| Notifications (RFC 3413, 3418) | trap/inform receiver on its own sockets (`app/netsnmptrapreceive.cpp`), IPv4 + IPv6, v1/v2c/v3 |
| Transport: UDP over IPv4/IPv6 (RFC 3417) | yes |
| Transport: TCP (RFC 3430) | per-profile, v1/v2c/v3 |
| Transport: TLS over TCP (RFC 6353, RFC 9456 for TLS 1.3), TSM (RFC 5591) | per-profile, certificate identity, trust store, identity check and optional SHA-256 pin, minimum TLS 1.2/1.3 |
| Transport: DTLS over UDP (RFC 6353) | no |
| SNMP over SSH (RFC 5592) | no |

TLS implies SNMPv3 with the Transport Security Model — a certificate identity,
not a USM user — which is why its profile fields are different rather than
extra. The trust store is explicit (no OS roots), the server identity is
checked by default (IP or DNS subjectAltName), and an optional SHA-256 pin
makes the check exact without disabling it. `SnmpB::TlsClient` stages the
verified material and `NetSnmpEngine` re-checks the negotiated version and pin
on the live net-snmp session. IPv6 over TLS is not attempted because net-snmp
5.9 has no IPv6 TLS transport domain.
