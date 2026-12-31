// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The snmp++ wire syntax, spelled out. Two vocabularies for two audiences:
//
//  * Label() is what a person reads in the results table: the SMI type name,
//    abbreviated where the column is narrow ("OID"), with an exception
//    spelled out in words ("No Such Object").
//
//  * CsvField() is what the trap log writes into its CSV: the full SMI type
//    name ("OBJECT IDENTIFIER") and the RFC 2578 exception tokens in
//    lowercase camel case ("noSuchObject"), so a script reading the file
//    gets stable, machine-comparable fields.
//
// The spellings differ on purpose; they serve different readers. Everything
// else in the two tables is the SMI type name both agree on.
//
#ifndef SYNTAXNAMES_H
#define SYNTAXNAMES_H

#include <QString>

// The RFC 2578 wire tags, the numeric values snmp++'s sNMP_SYNTAX_*
// carried (they were always the plain BER tags). They live here since
// the snmp++ excision (ADR 0010 stage 6b): every caller holds these
// ints, from the value parser to the trap log.
namespace SyntaxTags
{
constexpr int Null          = 0x05;
constexpr int Int32         = 0x02;
constexpr int Bits          = 0x03;
constexpr int Octets        = 0x04;
constexpr int Oid           = 0x06;
constexpr int IpAddress     = 0x40;
constexpr int Counter32     = 0x41;
constexpr int Gauge32       = 0x42;
constexpr int TimeTicks     = 0x43;
constexpr int Opaque        = 0x44;
constexpr int Counter64     = 0x46;
constexpr int NoSuchObject  = 0x80;
constexpr int NoSuchInstance = 0x81;
constexpr int EndOfMibView  = 0x82;
}

namespace SyntaxNames
{

// The results-table spelling. An empty string means "not a type this table
// knows"; callers show the type column even for an OID no MIB describes, so
// the table is fed from the wire enum, not from the MIB.
inline QString Label(int syntax)
{
    switch (syntax)
    {
    case SyntaxTags::Int32:            return QStringLiteral("INTEGER");
    case SyntaxTags::Bits:           return QStringLiteral("BITS");
    case SyntaxTags::Octets:         return QStringLiteral("OCTET STRING");
    case SyntaxTags::Oid:            return QStringLiteral("OID");
    case SyntaxTags::IpAddress:         return QStringLiteral("IpAddress");
    case SyntaxTags::Counter32:         return QStringLiteral("Counter32");
    case SyntaxTags::Gauge32:        return QStringLiteral("Gauge32");
    case SyntaxTags::TimeTicks:      return QStringLiteral("TimeTicks");
    case SyntaxTags::Opaque:         return QStringLiteral("Opaque");
    case SyntaxTags::Counter64:         return QStringLiteral("Counter64");
    case SyntaxTags::NoSuchObject:   return QStringLiteral("No Such Object");
    case SyntaxTags::NoSuchInstance: return QStringLiteral("No Such Instance");
    case SyntaxTags::EndOfMibView:   return QStringLiteral("End of MIB View");
    default:                         return QString();
    }
}

// The trap-log CSV spelling. "Unknown" rather than empty so every field of
// the line keeps a value when a file is read back column-wise.
inline QString CsvField(int syntax)
{
    switch (syntax)
    {
    case SyntaxTags::Int32:          return QStringLiteral("INTEGER");
    case SyntaxTags::Octets:         return QStringLiteral("OCTET STRING");
    case SyntaxTags::Oid:            return QStringLiteral("OBJECT IDENTIFIER");
    case SyntaxTags::Null:           return QStringLiteral("nullptr");
    case SyntaxTags::IpAddress:         return QStringLiteral("IpAddress");
    case SyntaxTags::Counter32:         return QStringLiteral("Counter32");
    case SyntaxTags::Gauge32:        return QStringLiteral("Gauge32");
    case SyntaxTags::TimeTicks:      return QStringLiteral("TimeTicks");
    case SyntaxTags::Opaque:         return QStringLiteral("Opaque");
    case SyntaxTags::Counter64:         return QStringLiteral("Counter64");
    case SyntaxTags::NoSuchObject:   return QStringLiteral("noSuchObject");
    case SyntaxTags::NoSuchInstance: return QStringLiteral("noSuchInstance");
    case SyntaxTags::EndOfMibView:   return QStringLiteral("endOfMibView");
    default:                         return QStringLiteral("Unknown");
    }
}

} // namespace SyntaxNames

// The agent's error-status words, 0..18 per RFC 3416 / RFC 2576, in the
// spelling the status lines and log tabs have always shown. The CLI error
// sentences use the same table, so a command-line run and the GUI log
// describe one agent answer with one sentence.
QString ErrorStatusText(int status);

#endif // SYNTAXNAMES_H
