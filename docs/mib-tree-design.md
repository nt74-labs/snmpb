# MIB tree and object details

How SnmpB draws a MIB, and why. The rules here are meant to be reused by every
pane that shows objects or agents, so that the tree, the details pane, the
result tables and the agent simulator speak one language.

Reference product for comparison: iReasoning MIB Browser Pro (measured
2026-11-21). Nothing here is copied from it; the comparison only identified
which questions the tree should answer.

## The tree answers two questions with one glyph

A row's icon is made of two independent signals:

| Signal | Meaning |
|---|---|
| shape | what kind of object it is |
| fill + colour | whether a manager may write it |

| Kind | Glyph | Notes |
|---|---|---|
| namespace node (`iso`, `mgmt`, `enterprises`) | folder with tab | the folder says there is structure under here without claiming the node has clauses |
| scalar | larger ringed dot | one instance of one value |
| column | header cell with band | a column of a table |
| row | document with folded corner | a row entry |
| table | grid with shaded header band | a table is its columns |
| notification | bell | not a value, an event |
| group / notification group | three stacked bars | a group holds members |
| compliance | checked box | a statement of what must be implemented |
| capabilities | chip | an AGENT-CAPABILITIES record |
| module identity | tag with hole | a module's identity record |

Access is encoded in the glyph, not in a separate icon:

- **filled + accent** = writable (`read-write`, `read-create`, `install*`), with a corner badge: pencil for read-write, plus for read-create/install
- **hollow + light wash** = read-only (`read-only`, `accessible-for-notify`)
- **faint** = not accessible at all (an index column, for example)
- tables and rows are structural and always neutral: tinting them "not
  accessible" would wash out a whole level of every MIB for saying nothing

Shape carries the meaning and colour only reinforces it, so the tree still
reads in greyscale and for a colour-blind operator. The row tooltip repeats
the access word for screen readers and for anyone who wants the vocabulary
rather than the pictogram.

The glyphs are painted with `QPainter` (`app/mibicons.cpp`), not shipped as
SVG, because the tint has to follow the palette on light and dark themes and a
16 px glyph must stay sharp at 2× and 3× device pixel ratios.

### Metrics

| Property | Value | Why |
|---|---|---|
| row height | 22 px | 14 px read as cramped once glyphs had weight |
| indentation | 14 px | 20 px pushed long names out of a dock-width pane |
| decorative root | none | `iso` is the root; the pane header says "MIB tree" |
| selection | rounded tint, 30 % accent (44 % focused; 35/27 % in a dark theme, text chosen for contrast) | a full blue bar forces white text and loses the row's own colour; the tint is stronger on a dark background or it disappears |
| expander | chevron in a circular badge, on every row that has a subtree; fills with the hover tint | a bare chevron is too quiet to say "there is a subtree here"; the badge is the modern form of the classic +/- |
| glyphs | every kind has one: folder (namespace), tag (module identity), grid with header (table), document (row), header cell (column), dot (scalar), bell (notification), lines (group), check box (compliance), chip (capabilities) | a private-MIB subtree used to render as bare text; shape says what the object is, fill+colour+badge says whether it is writable |
| icon memory | glyphs are rendered once per (kind, access, palette, size) and shared | 25 000 tree items each owning a private pixmap cost ~100 MB of heap |
| frame | none | the dock already provides the boundary |
| horizontal scrollbar | on demand | always-on cost a row of height for a bar nobody used |

## The details pane is a definition list, not a table

Fields appear in the clause order of `OBJECT-TYPE` (RFC 2578, and RFC 1212
before it):

    Name, OID, MIB, Syntax, Access, Status, DefVal, Indexes, Units, Values,
    Reference, Description

An operator who learned the MIB on paper finds the same lines in the same
sequence. Specific rules:

- **Labels** are small, muted, uppercase with slight tracking; values are the
  normal text colour, so the eye lands on values.
- **Access** and a non-current **Status** are pills, because those are the two
  facts that change what a user may do next. A writable object's access pill
  uses the accent colour.
- **OID** is monospaced and there is a `Copy OID` button; the OID is the one
  field people retype into a CLI.
- **Absent is shown as an em dash** for clauses every `OBJECT-TYPE` has
  (DefVal, Indexes), so the pane's shape does not change between selections.
  Clauses only some objects have (Units, Values, Reference) are hidden when
  empty instead of producing a column of dashes.
- **A namespace node** shows only OID, MIB and Description: it has no
  `OBJECT-TYPE` clauses to be missing.
- **Prose is reflowed.** A DESCRIPTION carries the line breaks of the author's
  editor; those become spaces, blank lines stay paragraph breaks, and the pane
  does the wrapping.
- **DefVal is shown only when the compiler reports one.** net-snmp 5.9 parses
  the clause but keeps it on the syntax node, so the tree handle cannot see it
  (upstream copies it over only since master). A dash there would claim "this
  MIB defines no default" when the truth is "this compiler cannot say".

## What the MIB row says: module, document, duplicates

The `MIB` row shows the module that supplied the clauses on screen, plus the
document that published it:

    SNMPv2-MIB (RFC 3418)
    IF-MIB (RFC 2863)

A module name and an RFC number are different facts. `SNMPv2-MIB` is the SMI
identifier; `RFC 3418` is the document that contains it. Both are shown
because two tools can legitimately name different modules for one OID.

SMI has no canonical module for an object. `sysDescr`, `sysContact`, `ifTable`
and `ifDescr` are defined by both `RFC1213-MIB` (RFC 1213, MIB-II, SMIv1) and
the current SMIv2 modules (`SNMPv2-MIB`, `IF-MIB`). A compiler keeps the
module it parsed first as the owner of the node; net-snmp records the others.
iReasoning loads MIB-II first, so it prints `RFC1213-MIB` and `STATUS
mandatory`; we load `SNMPv2-MIB` first, so we print `SNMPv2-MIB` and `STATUS
current`. Neither tool is wrong about the OID; they are showing different
definitions of it.

We report the module whose clauses are displayed. A row labelled
`RFC1213-MIB` above a `STATUS current` would be two modules in one pane. When
more than one loaded module defines the OID, the pane adds:

    Also defined by   RFC1213-MIB

That is the honest answer to "why does the other browser say RFC1213-MIB?".

## Syntax rendering, in SMI terms

The `SYNTAX` row is the clause as RFC 2578 defines it, within what the
compiler exposes:

| Object | Rendered | Why |
|---|---|---|
| `sysDescr` | `DisplayString (SIZE (0..255))` | SIZE is a string constraint, written in its own parentheses |
| `sysServices` | `Integer32 (0..127)` | an integer range is a plain constraint, **not** `SIZE` |
| `ifIndex` | `InterfaceIndex (1..2147483647)` | the convention, then its constraint |
| `ifSpeed` | `Gauge32` | an application type is not "Gauge32 over Unsigned32" |
| `ifTable` | `SEQUENCE OF IfEntry` | a table's syntax is its entry type |
| `ifEntry` | `IfEntry` | a row's syntax is the entry type |
| `ifAdminStatus` | `INTEGER`, VALUES `up(1), down(2), testing(3)` | the base clause and the named numbers are split so a long list is not elided in one cell |

A `Base type` row appears only when the syntax names a textual convention and
the underlying type is a useful answer (`DisplayString` → `OCTET STRING`,
`InterfaceIndex` → `Integer32`). It is suppressed when net-snmp can only offer
the ASN.1 floor: `TimeStamp` is over `TimeTicks`, not `Unsigned32`, and the
inspector's `Wire type` row already names `TimeTicks`.

`SEQUENCE` declarations are discarded by net-snmp ("Structures are ignored by
this parser"), so the entry type is derived from the row's identifier with the
first letter capitalised, which is the SMIv2 naming convention (`ifEntry` →
`IfEntry`, `sysOREntry` → `SysOREntry`).

A column has no `INDEX` clause — SMI puts it on the row — but the question "what
keys this column?" is still real. The pane shows the row's index and marks it
as derived, with a tooltip saying where it came from.

## Vocabulary

Words used everywhere, matching the SMI:

`read-only`, `write-only`, `read-write`, `read-create`, `not-accessible`,
`accessible-for-notify`, `install`, `install-notify`, `report-only`;
`current`, `deprecated`, `obsolete`, `mandatory`, `optional`.

`app/mibdescribe.cpp` owns them. Widgets decide how it looks; it decides what
it says. The tree tooltip and the details pane read from the same function, so
they cannot disagree.

## Applying this to the other panes

- Agent/connection panel: same section-header voice, same pill for state,
  definition rows (label + value) instead of a grid of group boxes.
- Result tables: the kind colours are already available through
  `ValueFormatting::Kind`; the details window should use `MibObjectDetails`
  for the object half and the value view for the value half.
- Any new icon: shape = kind, fill/colour = access. Add it to
  `MibIcons` rather than to a `.qrc` file.
