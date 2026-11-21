// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibdescribe.h"

namespace
{

QString KindName(MibKind kind)
{
    switch (kind)
    {
    case MibKind::Node:               return QStringLiteral("Node");
    case MibKind::Scalar:             return QStringLiteral("Scalar");
    case MibKind::Table:              return QStringLiteral("Table");
    case MibKind::Row:                return QStringLiteral("Row");
    case MibKind::Column:             return QStringLiteral("Column");
    case MibKind::Notification:       return QStringLiteral("Notification");
    case MibKind::Group:              return QStringLiteral("Group");
    case MibKind::NotificationGroup:  return QStringLiteral("Notification group");
    case MibKind::Compliance:         return QStringLiteral("Compliance");
    case MibKind::Capabilities:       return QStringLiteral("Capabilities");
    case MibKind::ModuleIdentity:     return QStringLiteral("Module identity");
    case MibKind::Unknown:            break;
    }

    return QString();
}

QString DeclName(MibDecl decl)
{
    switch (decl)
    {
    case MibDecl::ObjectType:         return QStringLiteral("OBJECT-TYPE");
    case MibDecl::ObjectIdentity:     return QStringLiteral("OBJECT-IDENTITY");
    case MibDecl::ModuleIdentity:     return QStringLiteral("MODULE-IDENTITY");
    case MibDecl::NotificationType:   return QStringLiteral("NOTIFICATION-TYPE");
    case MibDecl::TrapType:           return QStringLiteral("TRAP-TYPE");
    case MibDecl::ObjectGroup:        return QStringLiteral("OBJECT-GROUP");
    case MibDecl::NotificationGroup:  return QStringLiteral("NOTIFICATION-GROUP");
    case MibDecl::ModuleCompliance:   return QStringLiteral("MODULE-COMPLIANCE");
    case MibDecl::AgentCapabilities:  return QStringLiteral("AGENT-CAPABILITIES");
    case MibDecl::ValueAssignment:    return QStringLiteral("OBJECT IDENTIFIER");
    case MibDecl::Unknown:           break;
    }

    return QString();
}

QString BaseTypeName(MibBaseType type)
{
    switch (type)
    {
    case MibBaseType::Integer32:        return QStringLiteral("INTEGER");
    case MibBaseType::OctetString:      return QStringLiteral("OCTET STRING");
    case MibBaseType::ObjectIdentifier: return QStringLiteral("OBJECT IDENTIFIER");
    case MibBaseType::Unsigned32:       return QStringLiteral("Unsigned32");
    case MibBaseType::Unsigned64:       return QStringLiteral("Counter64");
    case MibBaseType::Enum:             return QStringLiteral("INTEGER");
    case MibBaseType::Bits:             return QStringLiteral("BITS");
    case MibBaseType::Unknown:         break;
    }

    return QString();
}

// The access word, in SMI terms. A column is read-create only when the row it
// belongs to can actually be created; calling every RW column read-create --
// which the details pane used to do -- promises a SET the agent will refuse.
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
    case MibStatus::Current:     return QStringLiteral("current");
    case MibStatus::Deprecated:  return QStringLiteral("deprecated");
    case MibStatus::Mandatory:   return QStringLiteral("mandatory");
    case MibStatus::Optional:    return QStringLiteral("optional");
    case MibStatus::Obsolete:    return QStringLiteral("obsolete");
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

// "OCTET STRING, SIZE 0..255", or just the bare type when the MIB gives none.
QString SyntaxText(const MibNodeInfo *node)
{
    const MibTypeInfo *type = node->Type();
    if (!type || node->Kind() == MibKind::Table)
        return QString();

    QString base = BaseTypeName(type->BaseType());

    // A named textual convention is what the MIB author meant; the ASN.1 type
    // underneath is what the wire carries. Both, in that order.
    QString composed = type->Name();
    if (composed.isEmpty() && type->IsImplicit())
        composed = QString();

    QString text = composed.isEmpty() ? base
                                      : QStringLiteral("%1 (%2)").arg(composed, base);

    const QVector<MibRange> ranges = type->Ranges();
    if (!ranges.isEmpty())
    {
        QStringList parts;
        for (const MibRange &range : ranges)
            parts << QStringLiteral("%1..%2").arg(range.min).arg(range.max);

        text += QStringLiteral(", SIZE %1").arg(parts.join(QStringLiteral(", ")));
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

    if (const MibModuleInfo *module = node->Module())
        details.module = module->Name();

    details.syntax = SyntaxText(node);
    details.units = node->Units();
    details.access = AccessName(node, mib);
    details.status = StatusName(node->Status());
    details.defVal = node->DefaultValue();
    details.reference = ReflowProse(node->Reference());
    details.description = ReflowProse(node->Description());
    details.values = ValuesText(node);
    details.indexes = node->Kind() == MibKind::Row ? IndexesText(node, mib)
                                                   : QString();

    details.writable = details.access == QLatin1String("read-write") ||
                       details.access == QLatin1String("read-create") ||
                       details.access == QLatin1String("install") ||
                       details.access == QLatin1String("install-notify");

    details.deprecated = node->Status() == MibStatus::Deprecated;
    details.obsolete = node->Status() == MibStatus::Obsolete;

    return details;
}
