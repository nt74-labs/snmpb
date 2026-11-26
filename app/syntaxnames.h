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
// The only snmp++ dependency is the sNMP_SYNTAX_* macros from its smi.h, and
// these are inline functions: nothing links against snmp++ to use them.

#ifndef SYNTAXNAMES_H
#define SYNTAXNAMES_H

#include <QString>

#include <snmp_pp/smi.h>

namespace SyntaxNames
{

// The results-table spelling. An empty string means "not a type this table
// knows"; callers show the type column even for an OID no MIB describes, so
// the table is fed from the wire enum, not from the MIB.
inline QString Label(int syntax)
{
    switch (syntax)
    {
    case sNMP_SYNTAX_INT:            return QStringLiteral("INTEGER");
    case sNMP_SYNTAX_BITS:           return QStringLiteral("BITS");
    case sNMP_SYNTAX_OCTETS:         return QStringLiteral("OCTET STRING");
    case sNMP_SYNTAX_OID:            return QStringLiteral("OID");
    case sNMP_SYNTAX_IPADDR:         return QStringLiteral("IpAddress");
    case sNMP_SYNTAX_CNTR32:         return QStringLiteral("Counter32");
    case sNMP_SYNTAX_GAUGE32:        return QStringLiteral("Gauge32");
    case sNMP_SYNTAX_TIMETICKS:      return QStringLiteral("TimeTicks");
    case sNMP_SYNTAX_OPAQUE:         return QStringLiteral("Opaque");
    case sNMP_SYNTAX_CNTR64:         return QStringLiteral("Counter64");
    case sNMP_SYNTAX_NOSUCHOBJECT:   return QStringLiteral("No Such Object");
    case sNMP_SYNTAX_NOSUCHINSTANCE: return QStringLiteral("No Such Instance");
    case sNMP_SYNTAX_ENDOFMIBVIEW:   return QStringLiteral("End of MIB View");
    default:                         return QString();
    }
}

// The trap-log CSV spelling. "Unknown" rather than empty so every field of
// the line keeps a value when a file is read back column-wise.
inline QString CsvField(int syntax)
{
    switch (syntax)
    {
    case sNMP_SYNTAX_INT32:          return QStringLiteral("INTEGER");
    case sNMP_SYNTAX_OCTETS:         return QStringLiteral("OCTET STRING");
    case sNMP_SYNTAX_OID:            return QStringLiteral("OBJECT IDENTIFIER");
    case sNMP_SYNTAX_NULL:           return QStringLiteral("nullptr");
    case sNMP_SYNTAX_IPADDR:         return QStringLiteral("IpAddress");
    case sNMP_SYNTAX_CNTR32:         return QStringLiteral("Counter32");
    case sNMP_SYNTAX_GAUGE32:        return QStringLiteral("Gauge32");
    case sNMP_SYNTAX_TIMETICKS:      return QStringLiteral("TimeTicks");
    case sNMP_SYNTAX_OPAQUE:         return QStringLiteral("Opaque");
    case sNMP_SYNTAX_CNTR64:         return QStringLiteral("Counter64");
    case sNMP_SYNTAX_NOSUCHOBJECT:   return QStringLiteral("noSuchObject");
    case sNMP_SYNTAX_NOSUCHINSTANCE: return QStringLiteral("noSuchInstance");
    case sNMP_SYNTAX_ENDOFMIBVIEW:   return QStringLiteral("endOfMibView");
    default:                         return QStringLiteral("Unknown");
    }
}

} // namespace SyntaxNames

#endif // SYNTAXNAMES_H
