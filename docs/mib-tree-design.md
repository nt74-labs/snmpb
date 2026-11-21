# MIB tree and object details

How SnmpB draws a MIB, and why. The rules here are meant to be reused by every
pane that shows objects or agents, so that the tree, the details pane, the
result tables and (later) the agent-side windows speak one language.

Reference product for comparison: iReasoning MIB Browser Pro (measured
2026-11-21, see `~/projects/agent-reports/2026-11-21-mib-tree-and-details-audit.md`).
Nothing here is copied from it; the comparison only identified which questions
the tree should answer.

## The tree answers two questions with one glyph

A row's icon is made of two independent signals:

| Signal | Meaning |
|---|---|
| shape | what kind of object it is |
| fill + colour | whether a manager may write it |

| Kind | Glyph | Notes |
|---|---|---|
| namespace node (`iso`, `mgmt`, `enterprises`) | none | the expander already says there is something below; a folder there is ink without information |
| scalar | circle | one instance of one value |
| column | upright bar | a column of a table |
| row | bar | a row entry |
| table | 2×2 grid | a table is its columns |
| notification | bell | not a value, an event |
| group / notification group | three stacked bars | a group holds members |
| compliance | checked box | a statement of what must be implemented |
| capabilities | chip | an AGENT-CAPABILITIES record |

Access is encoded in the glyph, not in a separate icon:

- **filled + accent** = writable (`read-write`, `read-create`, `install*`)
- **hollow + neutral** = read-only (`read-only`, `accessible-for-notify`)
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
| expander | chevron, 1.5 px | the platform triangle is the single strongest "old Qt app" signal |
| selection | rounded tint, 30 % accent | a full blue bar forces white text and loses the row's own colour |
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

## Vocabulary

Words used everywhere, matching the SMI:

`read-only`, `read-write`, `read-create`, `not-accessible`,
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
