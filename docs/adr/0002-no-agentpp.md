# ADR 0002 — Do not adopt AGENT++

- Status: accepted
- Date: 2026-11-16

## Context

AGENT++ is the agent-side companion to snmp++: it provides VACM enforcement,
table instrumentation, MIB object registration and AgentX subagent support. It
is a well-maintained library and a natural "more from the same vendor" choice.

## Decision

Do not link AGENT++.

## Rationale

SnmpB is a manager/browser. It issues requests, receives notifications and
manages MIBs. It never registers MIB objects, never serves requests, and never
forwards to subagents. Every AGENT++ code path would be unreachable from this
application.

This matches how comparable tools are built: iReasoning's MIB Browser ships an
SNMP manager stack, not an agent engine; agent simulation is a **separate
product**. Installing an agent framework into a desktop browser adds binary
size, a second release cadence and a second CVE surface for zero features.

The overlapping RFCs (3415 VACM) are still relevant to SnmpB *as data*: the
application reads and edits `vacmSecurityToGroupTable`, `vacmAccessTable` and
`vacmViewTreeFamilyTable` through ordinary SNMP requests.

## Consequences

- Revisit only if the product gains an agent simulator, a trap relay or a proxy
  forwarder. At that point AGENT++ (Apache-2.0) is the right dependency, as a
  separate optional component — not inside the browser binary.

Update (rc.1): the Tools menu now ships a small agent simulator — a read-only
responder over a fixture view, hand-written net-snmp code inside the browser
binary, no AGENT++ link. It is a debugging instrument (exposure documented
in SECURITY.md), not the agent framework this ADR declines.
