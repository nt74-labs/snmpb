// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// One node described in words.
//
// The 2.0 details pane built an HTML table inside the tree-item class, with
// colours baked into the strings ("<font color=green>", "<font color=red>")
// and a row order of its own invention. That made the pane impossible to
// restyle, impossible to test, and impossible to reuse: the trap window needed
// the same information and grew a second, slightly different copy.
//
// Everything a window needs to say about a node is therefore computed here,
// once, as plain data. Widgets decide how it looks; this file decides what it
// says, in the vocabulary the SMI defines:
//
//   Name, OID, MIB, Syntax, Access, Status, DefVal, Indexes, Units, Reference,
//   Description
//
// which is the clause order of OBJECT-TYPE in RFC 2578 and of OBJECT-TYPE in
// RFC 1212 before it. Keeping that order is not decoration: an operator who
// learned the MIB on paper finds the same lines in the same sequence, and a
// field that is absent is visibly absent rather than silently skipped.

#ifndef MIBDESCRIBE_H
#define MIBDESCRIBE_H

#include <QString>
#include <QStringList>

#include "mibbackend.h"

struct MibObjectDetails
{
    QString name;        // sysDescr
    QString oid;         // 1.3.6.1.2.1.1.1
    QString module;      // SNMPv2-MIB
    QString kind;        // Scalar, Column, Notification, ...
    QString smiType;     // OBJECT-TYPE, NOTIFICATION-TYPE, ...

    // The SYNTAX clause as the SMI writes it, within what the compiler
    // exposes: "DisplayString (SIZE (0..255))", "Integer32 (0..127)",
    // "SEQUENCE OF IfEntry", "IfEntry".
    QString syntax;
    // The ASN.1 base type behind a textual convention ("OCTET STRING"), empty
    // when SYNTAX already names the base type itself. Shown as its own row so
    // the SYNTAX line can stay faithful to the module without hiding what the
    // wire carries.
    QString baseType;

    QString units;       // bits/s, empty when the object has none
    QString access;      // read-only, read-write, not-accessible, ...
    QString status;      // current, deprecated, obsolete, ...
    QString defVal;      // the MIB's DEFVAL clause, empty when absent
    QString indexes;     // "ifIndex", "ifIndex (implied)", or "Augments: ..."
    QString values;      // "up(1), down(2)" for an enumeration, else empty
    QString reference;   // the REFERENCE clause
    QString description; // the DESCRIPTION clause

    // The document that published the module ("RFC 3418"), when the module
    // says. An SMI module name and an RFC number are different facts.
    QString document;

    // Other loaded modules that define the same OID (RFC1213-MIB for a node
    // whose clauses come from SNMPv2-MIB). Empty when the OID is defined once.
    QStringList otherModules;

    // Indexes were derived from the row this column belongs to, not from an
    // INDEX clause on the column itself (which SMI does not allow).
    bool indexesDerived = false;

    // For a caller that wants to colour one word: writing is the only access
    // that changes what the user can do with the object.
    bool writable = false;

    // A pill is worth showing only when the status is a warning.
    bool deprecated = false;
    bool obsolete = false;

    // True when there is a node behind this description. An empty pane and a
    // node with no MIB data must not look the same.
    bool valid = false;

    // "SNMPv2-MIB (RFC 3418)", or just the module when the file cites no
    // document. Kept here so every pane spells the pair the same way.
    QString ModuleLabel() const
    {
        if (document.isEmpty())
            return module;
        return module.isEmpty() ? document
                                : QStringLiteral("%1 (%2)").arg(module, document);
    }
};

// The access word for a value, in SMI terms: "read-only", "read-write",
// "read-create", "not-accessible". One vocabulary, used by the details pane and
// by the tree's tooltip, so the two can never disagree.
QString AccessWord(MibAccess access);

// Range constraints in the SMI's spelling: "0..255" for one range,
// "0..9 | 11..42" for several. One format, so a constraint shown beside
// a value (the SET editor's placeholder) says exactly what the details
// pane says.
QString RangeText(const QVector<MibRange> &ranges);

// Reflow a MIB prose clause to its paragraphs, dropping the source file's
// line breaks. Exposed for the details pane and for its test.
QString ReflowProse(const QString &text);

// Description of one node, or an invalid one when `node` is null.
//
// `mib` is needed for two answers that live outside the node itself: whether a
// column's row can be created (which turns read-write into read-create), and
// which columns a row is indexed by. Passing null is allowed and yields the
// node-local answers only.
MibObjectDetails DescribeNode(const MibNodeInfo *node,
                              const MibBackend *mib = nullptr);

#endif  // MIBDESCRIBE_H
