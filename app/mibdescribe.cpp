// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibdescribe.h"
#include <QCoreApplication>

#include <QSet>

namespace
{

QString KindName(MibKind kind)
{
    switch (kind)
    {
    case MibKind::Node:               return QCoreApplication::translate("MibDescribe", "Node");
    case MibKind::Scalar:             return QCoreApplication::translate("MibDescribe", "Scalar");
    case MibKind::Table:              return QCoreApplication::translate("MibDescribe", "Table");
    case MibKind::Row:                return QCoreApplication::translate("MibDescribe", "Row");
    case MibKind::Column:             return QCoreApplication::translate("MibDescribe", "Column");
    case MibKind::Notification:       return QCoreApplication::translate("MibDescribe", "Notification");
    case MibKind::Group:              return QCoreApplication::translate("MibDescribe", "Group");
    case MibKind::NotificationGroup:  return QCoreApplication::translate("MibDescribe", "Notification group");
    case MibKind::Compliance:         return QCoreApplication::translate("MibDescribe", "Compliance");
    case MibKind::Capabilities:       return QCoreApplication::translate("MibDescribe", "Capabilities");
    case MibKind::ModuleIdentity:     return QCoreApplication::translate("MibDescribe", "Module identity");
    case MibKind::Unknown:            break;
    }

    return QString();
}

QString DeclName(MibDecl decl)
{
    switch (decl)
    {
    case MibDecl::ObjectType:         return QCoreApplication::translate("MibDescribe", "OBJECT-TYPE");
    case MibDecl::ObjectIdentity:     return QCoreApplication::translate("MibDescribe", "OBJECT-IDENTITY");
    case MibDecl::ModuleIdentity:     return QCoreApplication::translate("MibDescribe", "MODULE-IDENTITY");
    case MibDecl::NotificationType:   return QCoreApplication::translate("MibDescribe", "NOTIFICATION-TYPE");
    case MibDecl::TrapType:           return QCoreApplication::translate("MibDescribe", "TRAP-TYPE");
    case MibDecl::ObjectGroup:        return QCoreApplication::translate("MibDescribe", "OBJECT-GROUP");
    case MibDecl::NotificationGroup:  return QCoreApplication::translate("MibDescribe", "NOTIFICATION-GROUP");
    case MibDecl::ModuleCompliance:   return QCoreApplication::translate("MibDescribe", "MODULE-COMPLIANCE");
    case MibDecl::AgentCapabilities:  return QCoreApplication::translate("MibDescribe", "AGENT-CAPABILITIES");
    case MibDecl::ValueAssignment:    return QCoreApplication::translate("MibDescribe", "OBJECT IDENTIFIER");
    case MibDecl::Unknown:           break;
    }

    return QString();
}

QString BaseTypeName(MibBaseType type)
{
    switch (type)
    {
    case MibBaseType::Integer32:        return QCoreApplication::translate("MibDescribe", "INTEGER");
    case MibBaseType::OctetString:      return QCoreApplication::translate("MibDescribe", "OCTET STRING");
    case MibBaseType::ObjectIdentifier: return QCoreApplication::translate("MibDescribe", "OBJECT IDENTIFIER");
    case MibBaseType::Unsigned32:       return QCoreApplication::translate("MibDescribe", "Unsigned32");
    case MibBaseType::Unsigned64:       return QCoreApplication::translate("MibDescribe", "Counter64");
    case MibBaseType::Enum:             return QCoreApplication::translate("MibDescribe", "INTEGER");
    case MibBaseType::Bits:             return QCoreApplication::translate("MibDescribe", "BITS");
    case MibBaseType::Unknown:         break;
    }

    return QString();
}

// The access word, in SMI terms. A column is read-create only when the row it
// belongs to can actually be created; calling every RW column read-create
// promises a SET the agent will refuse.
QString AccessName(const MibNodeInfo *node, const MibBackend *mib)
{
    if (node->Access() == MibAccess::ReadWrite ||
        node->Access() == MibAccess::ReadCreate)
    {
        if (node->Access() == MibAccess::ReadCreate)
            return AccessWord(MibAccess::ReadCreate);

        if (node->Kind() == MibKind::Column && mib)
        {
            const MibNodeInfo *row = mib->Parent(node);
            if (row && row->RowCreatable())
                return AccessWord(MibAccess::ReadCreate);
        }
    }

    return AccessWord(node->Access());
}

QString StatusName(MibStatus status)
{
    switch (status)
    {
    case MibStatus::Current:     return QCoreApplication::translate("MibDescribe", "current");
    case MibStatus::Deprecated:  return QCoreApplication::translate("MibDescribe", "deprecated");
    case MibStatus::Mandatory:   return QCoreApplication::translate("MibDescribe", "mandatory");
    case MibStatus::Optional:    return QCoreApplication::translate("MibDescribe", "optional");
    case MibStatus::Obsolete:    return QCoreApplication::translate("MibDescribe", "obsolete");
    case MibStatus::Unknown:     break;
    }

    return QString();
}

// DESCRIPTIONS are prose written in a text file, so they carry the author's
// line breaks at whatever column their editor used. Reproducing those breaks
// in a pane of a different width produces the ragged block that made the 2.0
// details pane hard to read. A blank line is a paragraph and survives; a
// single newline inside one is just the source's line length, so it becomes a
// space and the pane does the wrapping.
QString ReflowProseImpl(const QString &text)
{
    if (text.isEmpty())
        return text;

    QStringList paragraphs;
    QString current;

    const QStringList lines = text.split(QLatin1Char('\n'));
    for (const QString &rawLine : lines)
    {
        const QString line = rawLine.trimmed();

        if (line.isEmpty())
        {
            if (!current.isEmpty())
            {
                paragraphs << current;
                current.clear();
            }
            continue;
        }

        if (current.isEmpty())
            current = line;
        else
            current += QLatin1Char(' ') + line;
    }

    if (!current.isEmpty())
        paragraphs << current;

    return paragraphs.join(QStringLiteral("\n\n"));
}

}  // namespace

// Range constraints in the SMI's spelling: "0..255" for one range,
// "0..9 | 11..42" for several. Shared so a constraint shown beside a
// value says exactly what the details pane says.
QString RangeText(const QVector<MibRange> &ranges)
{
    QStringList parts;
    parts.reserve(ranges.size());
    for (const MibRange &range : ranges)
        parts << QStringLiteral("%1..%2").arg(range.min).arg(range.max);

    return parts.join(QStringLiteral(" | "));
}

QString AccessWord(MibAccess access)
{
    switch (access)
    {
    case MibAccess::NotAccessible:
        return QStringLiteral("not-accessible");
    case MibAccess::Notify:
        return QStringLiteral("accessible-for-notify");
    case MibAccess::ReadOnly:
        return QStringLiteral("read-only");
    case MibAccess::WriteOnly:
        return QStringLiteral("write-only");
    case MibAccess::ReadWrite:
        return QStringLiteral("read-write");
    case MibAccess::ReadCreate:
        return QStringLiteral("read-create");
    case MibAccess::Install:
        return QStringLiteral("install");
    case MibAccess::InstallNotify:
        return QStringLiteral("install-notify");
    case MibAccess::ReportOnly:
        return QStringLiteral("report-only");
    case MibAccess::Unknown:
        break;
    }

    return QString();
}

QString ReflowProse(const QString &text)
{
    return ReflowProseImpl(text);
}

namespace
{

// The SMI's base and application types. When a SYNTAX clause names one of
// these, the ASN.1 type underneath is the same thing under another spelling
// ("Integer32" is not a textual convention over "INTEGER"), so showing both
// would add a parenthetical that explains nothing.
bool IsBaseTypeName(const QString &name)
{
    static const QSet<QString> names = {
        QStringLiteral("INTEGER"),    QStringLiteral("Integer32"),
        QStringLiteral("Unsigned32"), QStringLiteral("Gauge32"),
        QStringLiteral("Counter32"),  QStringLiteral("Counter64"),
        QStringLiteral("TimeTicks"),  QStringLiteral("IpAddress"),
        QStringLiteral("Opaque"),     QStringLiteral("BITS"),
        QStringLiteral("OCTET STRING"), QStringLiteral("OBJECT IDENTIFIER"),
        // SMIv1 spellings an old module may still use.
        QStringLiteral("Counter"),    QStringLiteral("Gauge"),
        QStringLiteral("NetworkAddress")
    };

    return names.contains(name);
}

// The SEQUENCE type of an entry, by the naming convention SMIv2 uses: the
// entry object's descriptor with its first letter capitalised (ifEntry ->
// IfEntry, sysOREntry -> SysOREntry). net-snmp discards the SEQUENCE
// declarations ("Structures are ignored by this parser"), so this is the only
// source for a table's SYNTAX that the backend can offer.
QString EntryTypeName(const MibNodeInfo *row)
{
    QString name = row->Name();
    if (name.isEmpty())
        return name;

    name[0] = name[0].toUpper();
    return name;
}


// The SYNTAX clause, in the shape the SMI defines it.
//
//   INTEGER (0..127)                     a range is a parenthesised constraint
//   DisplayString (SIZE (0..255))        SIZE belongs to strings only
//   InterfaceIndex                       a textual convention with no constraint
//   SEQUENCE OF IfEntry                  a table
//   IfEntry                              a row
//
// The old implementation appended ", SIZE" to every range, so sysServices
// read "Integer32 (INTEGER), SIZE 0..127" -- which is not SMI at all: SIZE is
// a constraint on OCTET STRING, never on an integer. It also hid the syntax of
// tables and rows completely.
QString SyntaxText(const MibNodeInfo *node, const MibBackend *mib,
                   QString *baseTypeOut)
{
    if (baseTypeOut)
        baseTypeOut->clear();

    if (node->Kind() == MibKind::Table)
    {
        if (mib)
        {
            for (const MibNodeInfo *child = mib->Child(node); child;
                 child = mib->Sibling(child))
            {
                if (child->Kind() == MibKind::Row)
                    return QStringLiteral("SEQUENCE OF %1")
                        .arg(EntryTypeName(child));
            }
        }
        return QString();
    }

    if (node->Kind() == MibKind::Row)
        return EntryTypeName(node);

    const MibTypeInfo *type = node->Type();
    if (!type)
        return QString();

    QString base = BaseTypeName(type->BaseType());

    // MibBaseType::Integer32 covers both spellings. SMIv2 named it Integer32;
    // SMIv1 (and RFC 1212) wrote INTEGER. The module's language decides, so an
    // RFC1213-MIB node is not shown with a type that did not exist when it was
    // published, and an IF-MIB node is not shown with the ASN.1 spelling.
    if (type->BaseType() == MibBaseType::Integer32 &&
        base == QLatin1String("INTEGER"))
    {
        const MibModuleInfo *module = node->Module();
        if (module && module->Language() == QLatin1String("SMIv2"))
            base = QStringLiteral("Integer32");
    }

    // An inline enumeration is written "INTEGER { up(1) }" even in SMIv2
    // modules; its base type is the ASN.1 INTEGER, not Integer32.

    const QString name = type->Name();

    QString text;
    if (name.isEmpty() || type->IsImplicit())
    {
        text = base;
    }
    else
    {
        // The declared name wins even when it is a base/application type:
        // SNMPv2-MIB says "Integer32", not "INTEGER", and "Gauge32" is not a
        // convention over "Unsigned32" that a reader needs spelled out.
        text = name;

        // A textual convention names a type the author chose; the underlying
        // type says what the agent will actually encode. Expose it separately
        // rather than wedging it into the clause -- but only when it is the
        // immediate, useful answer. net-snmp flattens TimeStamp to Unsigned32,
        // which is the ASN.1 floor rather than its declared base (TimeTicks),
        // and showing that would replace a precise type with a misleading one.
        if (baseTypeOut && !IsBaseTypeName(name) && !base.isEmpty() &&
            base != name)
        {
            const MibBaseType kind = type->BaseType();
            if (kind == MibBaseType::OctetString ||
                kind == MibBaseType::Integer32 ||
                kind == MibBaseType::ObjectIdentifier)
                *baseTypeOut = base;
        }
    }

    const QVector<MibRange> ranges = type->Ranges();
    if (!ranges.isEmpty())
    {
        const QString constraint = RangeText(ranges);

        if (type->BaseType() == MibBaseType::OctetString)
            text += QStringLiteral(" (SIZE (%1))").arg(constraint);
        else
            text += QStringLiteral(" (%1)").arg(constraint);
    }

    return text;
}

QString ValuesText(const MibNodeInfo *node)
{
    const MibTypeInfo *type = node->Type();
    if (!type)
        return QString();

    const QVector<MibNamedNumber> named = type->NamedNumbers();
    if (named.isEmpty())
        return QString();

    QStringList parts;
    parts.reserve(named.size());
    for (const MibNamedNumber &entry : named)
        parts << QStringLiteral("%1(%2)").arg(entry.name).arg(entry.value);

    return parts.join(QStringLiteral(", "));
}

// A row says how it is indexed; that is the question a table view has to
// answer before it can name a cell.
QString IndexesText(const MibNodeInfo *node, const MibBackend *mib)
{
    switch (node->IndexKind())
    {
    case MibIndexKind::Index:
    {
        if (!mib)
            return QString();

        const bool implied = mib->IndexImplied(node);
        QStringList names;
        for (const MibNodeInfo *column : mib->IndexColumns(node))
            names << column->Name();

        if (names.isEmpty())
            return QString();

        QString text = names.join(QStringLiteral(", "));
        if (implied)
            text += QStringLiteral(" (implied)");
        return text;
    }
    case MibIndexKind::Augment:
    case MibIndexKind::Sparse:
    case MibIndexKind::Expand:
    {
        const QString label = node->IndexKind() == MibIndexKind::Augment
                                  ? QStringLiteral("Augments: ")
                                  : (node->IndexKind() == MibIndexKind::Sparse
                                         ? QStringLiteral("Sparse: ")
                                         : QStringLiteral("Expands: "));

        if (!mib)
            return label.trimmed();

        const MibNodeInfo *related = mib->RelatedNode(node);
        return related ? label + related->Name() : label.trimmed();
    }
    case MibIndexKind::Reorder:
        return QStringLiteral("Reorders");
    case MibIndexKind::None:
    case MibIndexKind::Unknown:
        break;
    }

    return QString();
}

}  // namespace

MibObjectDetails DescribeNode(const MibNodeInfo *node, const MibBackend *mib)
{
    MibObjectDetails details;

    if (!node)
        return details;

    details.valid = true;
    details.name = node->Name();
    details.oid = node->OidString();
    details.kind = KindName(node->Kind());
    details.smiType = DeclName(node->Decl());

    const MibModuleInfo *module = node->Module();
    if (module)
        details.module = module->Name();

    details.syntax = SyntaxText(node, mib, &details.baseType);
    details.units = node->Units();
    details.access = AccessName(node, mib);
    details.status = StatusName(node->Status());
    details.defVal = node->DefaultValue();
    details.document = module ? module->Document() : QString();
    details.otherModules = node->OtherModules();
    details.reference = ReflowProse(node->Reference());
    details.description = ReflowProse(node->Description());
    details.values = ValuesText(node);
    // A row has an INDEX clause; a column does not (SMI puts it on the row).
    // Showing the column's key is still the question a table view has to
    // answer, so it is derived from the row and marked as derived, not
    // presented as if the column declared it.
    if (node->Kind() == MibKind::Row)
    {
        details.indexes = IndexesText(node, mib);
    }
    else if (node->Kind() == MibKind::Column && mib)
    {
        const MibNodeInfo *row = mib->Parent(node);
        if (row && row->Kind() == MibKind::Row)
        {
            details.indexes = IndexesText(row, mib);
            details.indexesDerived = !details.indexes.isEmpty();
        }
    }

    details.writable = details.access == QLatin1String("read-write") ||
                       details.access == QLatin1String("read-create") ||
                       details.access == QLatin1String("write-only") ||
                       details.access == QLatin1String("install") ||
                       details.access == QLatin1String("install-notify");

    details.deprecated = node->Status() == MibStatus::Deprecated;
    details.obsolete = node->Status() == MibStatus::Obsolete;

    return details;
}
