# ADR 0001 — Replace libsmi with net-snmp's MIB API

- Status: accepted; stage 1 (backend seam + libsmi adapter) implemented
- Date: 2026-11-16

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
- `SNMPB_WITH_LIBSMI=OFF` becomes the default one release after parity.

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
- Known, accepted gap while libsmi is still linked: libsmi's `SMI_FLAG_NODESCR`
  (skip descriptions when scanning a directory of MIBs) has no equivalent in
  net-snmp, so the directory scan may get slower once it is the only backend.
- The path separator bug found on the way (`';'` hard-coded, so multi-directory
  paths silently resolved to nothing on Unix) is fixed in the libsmi adapter.

## Alternatives rejected

- **Patch libsmi ourselves**: still no upstream, still our CVE surface.
- **Write a new SMI parser**: months of work and a new bug farm; net-snmp has
  20+ years of real-world MIB tolerance.
