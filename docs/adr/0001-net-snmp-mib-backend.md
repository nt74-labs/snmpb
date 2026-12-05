# ADR 0001 — Replace libsmi with net-snmp's MIB API

- Status: accepted and complete; both stages implemented, parity measured, libsmi removed
- Date: 2026-11-16 (stage 2 evidence 2026-11-18, libsmi removal 2026-11-18)

## Context

SnmpB compiles MIB modules with libsmi 0.5.0, vendored and patched. libsmi has
had no upstream since 2013, does not build with GCC 14 / clang 16+ without
patches, and is affected by **CVE-2026-111137**: an out-of-bounds write in
`smiValueAsString()` when rendering a hex OCTET STRING, reachable through
`smiRenderValue()` — which is exactly the call SnmpB makes on agent-supplied
values (`app/agent.cpp:604-618`).

net-snmp 5.9.x is packaged by every major distribution, actively maintained and
exposes the MIB API a manager needs: `add_mibdir`, `read_mib`, `read_module`,
`read_objid`, `get_module_node`, `get_tree`, `struct tree` (children, type,
access, status, description, hint, enums, ranges), `struct module` (imports),
plus `sprint_realloc_*` for DISPLAY-HINT-accurate rendering. Licence: BSD-style,
GPL-compatible.

## Decision

Introduce a `MibBackend` interface and implement it twice:

1. `LibsmiBackend` — the current code, kept until parity is proven.
2. `NetSnmpBackend` — `struct tree` walking plus `sprint_realloc_*`.

Then delete libsmi. The MIB tree (`libsmi/mibs`) moves to `mibs/` so the data
survives the library removal; `SNMPB_MIB_DIR` already abstracts the location.

Done: the tree is at `mibs/` with autotools cruft and one stale duplicate
module removed, `mibs/CORE.list` names the promised roots, and
`tools/mib-closure.py` verifies the `IMPORTS` closure in CTest.

## Consequences

- The CVE path disappears; the dependency set becomes "shipped and patched by
  every distro".
- MIB lookups must be module-qualified (`IF-MIB::ifDescr`) and `get_tree()`
  requires the tree root (`get_tree_head()`) as its third argument; both are
  encapsulated in the backend.
- net-snmp's model is lower-level than libsmi's typed API; `mibnode`,
  `mibmodule`, `mibview`, `mibeditor` and `trap` need adaptation, not rewriting.
- `SNMPB_WITH_LIBSMI` is gone: parity was measured first, then libsmi was
  deleted in the same cycle rather than kept as a fallback nobody tests.

## Implementation notes (stage 2) -- parity evidence

Parity was checked against the whole shipped tree, not a sample. `tests/tools/
mibdump` dumps every attribute the interface exposes for all 337 modules (25 196
nodes) through `MibBackend` only, so one binary can front either compiler;
`tools/mib-golden-diff.py` compares the two dumps and classifies every
difference as improvement, regression or change.

    SNMPB_MIB_BACKEND=libsmi  mibdump --all > libsmi.txt
    SNMPB_MIB_BACKEND=netsnmp mibdump --all > netsnmp.txt
    python3 tools/mib-golden-diff.py libsmi.txt netsnmp.txt

The measurements below were taken while both backends were still compiled in.
Both have since been deleted from the tree, so those two commands are
reproducible only from commit `6a5d7e2`, the last one that carried libsmi. The
tools remain, and are now used to compare a net-snmp dump against a later one
(after a net-snmp upgrade, or a change to the shipped MIB set).

Final result: **0 unexpected differences**, 3 884 values the reference did not
have, 54 917 accepted differences across 19 fields. Every accepted field is
listed in the script with its reason, so the claim is inspectable rather than
asserted.

The diff found six real defects, all fixed rather than accepted:

| Symptom | Cause | Fix |
|---|---|---|
| Every DESCRIPTION ragged | net-snmp returns the source file's indentation | dedent continuation lines by their minimum indent, keeping ASCII tables aligned |
| 6 columns' UNITS broke the line | the clause wraps in the source | collapse to one line |
| 6 264 nodes had no Syntax name | `SYNTAX Counter32` creates a type node with no textual convention, and the name was only read from `tc_index` | name it from `TYPE_*` (`parse.h`, not `ASN_*` -- `TYPE_COUNTER` and `ASN_OBJECT_ID` are both 6) |
| 19 SMIv1 modules showed language "Unknown" | net-snmp does not record the SMI version | detect it from the declaration keywords, with the module text taking precedence over an identity node shared with another module |
| 9 modules missing from the Modules tab | modules that define only types or macros have no tree node; modules sharing an OID were attributed to one `modid` | walk `module_list`/`number_modules` and probe past the highest known module id |
| synthetic names in the tree | net-snmp labels anonymous assignments `x25#`, `anonymous#24` | report no name, as libsmi did |

## Accepted losses

Recorded here because they change what a user sees. Full detail in
`tools/mib-golden-diff.py`.

| Area | Loss | Nodes |
|---|---|---|
| Ranges | `struct range_list` is 32-bit; 64-bit bounds a TC inherits are truncated | 4 625 |
| Index kind | no SPARSE/EXPAND, so an expanded row reports as a plain INDEX | all rows |
| Parent type | no textual-convention parent chain, so "derived from" cannot be shown | 10 077 |
| Status | STATUS is recorded only for OBJECT-TYPE; groups, compliances, notifications and module identities show Unknown | 3 350 |
| Named numbers | some values a TC inherits from its parent are dropped, so those labels are missing from the enum combo | 8 |
| Duplicate OIDs | two modules defining the same OID incompatibly leave two tree entries, which the walk visits twice | 7 |

The first four were known before the work started. The last two were found by
this comparison and are recorded rather than fixed: the enum loss would need a
textual-convention walk net-snmp does not offer, and deduplicating belongs in
the tree model that M3 builds, not in the backend walk.

Two differences run the other way and are improvements, not losses: net-snmp
supplies 473 DISPLAY-HINTs and 3 076 textual-convention names libsmi left blank,
and it reports `read-create` where libsmi reports `read-write` (5 129 nodes,
verified against the module source).

## Implementation notes (stage 1)

The seam is `app/mibbackend.h`: opaque, backend-owned handles plus queries.
Everything that used to reach into `SmiNode`/`SmiType`/`SmiModule` now asks the
interface, and `smi.h` is included by exactly one translation unit.

Decisions taken while implementing it:

- **Handles are interned and pointer-compared**, matching the old `SmiNode*`
  comparisons (a module's identity node is compared against nodes found by
  OID). They stay valid until `Restart()`, the same contract `smiExit()` had.
- **Queries return values, not borrowed strings.** `smiRenderValue()` writes
  into one static buffer, so two adjacent renders could overwrite each other.
- **Rendering stays in the backend.** Enum labels, DISPLAY-HINTs and TimeTicks
  formatting come from the compiler; `sprint_realloc_*` will need the same
  entry point, including the "no MIB type" case used for an unloaded Counter64.
- `snmpb_mib` is a separate static library so `tests/unit/tst_mibbackend.cpp`
  can drive it headless. The net-snmp backend must pass that file unchanged.
- Known, accepted gap: libsmi's `SMI_FLAG_NODESCR` (skip descriptions when
  scanning a directory of MIBs) has no equivalent in net-snmp. Descriptions are
  always read, because the properties panel needs them and the scan that loads
  hundreds of modules is the same scan that serves the browser.
- The path separator bug found on the way (`';'` hard-coded, so multi-directory
  paths silently resolved to nothing on Unix) is fixed in the backend; it was
  libsmi's separator, and the fix carried over.

## Removal

libsmi is gone as of the change that follows the parity measurement. Deleted
together, so that no switch can resurrect a half-removed state:

| Removed | Reason |
|---|---|
| `libsmi/` (656 tracked files, 20 MB) | vendored, unpatched upstream copy |
| `app/libsmi_backend.cpp` | the reference implementation, superseded |
| `SNMPB_WITH_LIBSMI` | a choice between one working backend and one unmaintained CVE surface is not a choice |
| `SNMPB_MIB_BACKEND` | runtime backend selection has nothing left to select |
| autotools/lex-bison ignore rules | they described the vendored tree, not this project |

What did *not* change: `tests/unit/tst_mibbackend.cpp` (written to pass against
either compiler), the `MibBackend` interface (it is why the swap was possible),
`mibs/` (the data outlived the library), and the on-disk MIB layout.

## Integration notes

net-snmp's own documentation (`docs/README.thread`, `docs/README.mibs`, the
"Header files" wiki page and the `TUT:Simple_Application` tutorial) makes a few
points that matter to a C++/Qt application, and this is how the backend
complies:

| Guidance | What SnmpB does |
|---|---|
| `<net-snmp/net-snmp-includes.h>` is the usual entry point; sub-headers may be included directly to spare the preprocessor | sub-headers, all of which carry their own `extern "C"` guards; no hand-written wrapper |
| `net-snmp-config.h` defines autoconf symbols that collide with another package's `config.h`, so keep it out of shared headers | included in exactly one translation unit, and that include tree is `PRIVATE` to `snmpb_mib` |
| call `init_snmp("app")` and `snmp_shutdown("app")` for a general application | deliberately not: `init_snmp()` reads `MIBS`/`MIBDIRS` from the environment. `netsnmp_init_mib_internals()` keeps the loaded set exactly what Preferences configured, and `shutdown_mib()` is the matching call for MIB-only use |
| `snmp_set_save_descriptions(1)` before reading modules | done in `Init()`, before any directory is registered |
| MIB parsing is not thread-safe; a built tree may be read from any thread | `Init`/`Restart`/`LoadModule`/`Shutdown` are GUI-thread only; the sole worker thread (discovery) never touches the MIB |
| the MIBs shipped in an RFC often do not parse; net-snmp ships `rfcmibs.diff` for that | the project ships its own curated tree instead, and the golden diff proves all 337 modules parse without a diagnostic |
| stderr logging is on by default | disabled; per-priority net-snmp log handlers route parser diagnostics to the MIB editor, which is what a GUI launched from a desktop icon needs |

Verified against net-snmp **5.9.5.2**, the current supported release
(5.10 is still a pre-release) and snmp++ **4.0.2**, the current upstream
release.

## Alternatives rejected

- **Patch libsmi ourselves**: still no upstream, still our CVE surface.
- **Write a new SMI parser**: months of work and a new bug farm; net-snmp has
  20+ years of real-world MIB tolerance.
