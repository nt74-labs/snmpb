# Architecture

SnmpB is a **manager**: it issues requests and receives notifications. It never
instruments a MIB, which is why the agent-side frameworks (AGENT++, AgentX) are
not used — see `adr/0002-no-agentpp.md`.

## Layers

```
┌───────────────────────────────────────────────────────────────┐
│ UI            mainw.ui, mibview, mibnode, mibeditor, trap,     │
│               agentprofile, usmprofile                          │
├───────────────────────────────────────────────────────────────┤
│ Domain        Agent (sessions, operations), Discovery,         │
│               USMProfile, AgentProfile, Trap                   │
├───────────────────────────────────────────────────────────────┤
│ MIB model     MibModule, MibNode, MibSelection                 │
│               ↓ MibBackend (mibbackend.h)                      │
│               LibsmiBackend today → NetSnmpBackend next        │
├───────────────────────────────────────────────────────────────┤
│ PDU engine    snmp++ Snmp object: get/getnext/getbulk/set,     │
│               notify_register, response()                      │
├───────────────────────────────────────────────────────────────┤
│ Transport     UdpAddress (IPv4/IPv6), notify sockets           │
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
| CSV/JSON writers (dependency-free, unit tested) | `app/export.cpp` |
| Discovery (broadcast/multicast probe) | `app/discovery.cpp` |

## Threading and event loop

Today the application polls `SNMPProcessPendingEvents()` from a `QTimer`
(100 ms idle, 5 ms while a request is in flight). This works but couples latency
to a timer and makes cancellation coarse.

Target model (roadmap M4/M5):

- one `SnmpSession` per open target, owning its own snmp++ `Snmp` object,
- a `QSocketNotifier` on the notify descriptor instead of timer polling,
- requests matched by request-id, results delivered to the originating widget,
- no blocking I/O on the GUI thread (table view, instance picker, name
  resolution move to the session's worker).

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
