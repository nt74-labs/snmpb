// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
/*
    Copyright (C) 2004-2011 Martin Jolicoeur (snmpb1@gmail.com) 

    This file is part of the SnmpB project 
    (http://sourceforge.net/projects/snmpb)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/
#include "mibnode.h"
#include <qtextedit.h>

MibNode::MibNode(enum MibType mibtype, const MibNodeInfo *node,
                 MibNode *parent, MibNode *sibling)
    : QTreeWidgetItem(parent, sibling)
    , Type(mibtype)
    , Node(node)
{
    setText(0, node ? node->Name() : QString());
    SetPixmap(FoldState::COLLAPSED);
}

MibNode::MibNode(QString label, QTreeWidget* parent)
    : QTreeWidgetItem(parent)
    , Type(MIBNODE_NODE)
    , Node(nullptr)
{
    setText (0, label);
    SetPixmap(FoldState::COLLAPSED);
}

void MibNode::SetPixmap(FoldState fold)
{
    bool isOpened = (fold == FoldState::EXPANDED);
    switch(Type)
    {
    case MIBNODE_SCALAR:
        setIcon(0, QIcon(":/icon/scalar"));
        break;
    case MIBNODE_COLUMN:
        setIcon(0, QIcon( ":/icon/scalar"));
        break;
    case MIBNODE_ROW:
        setIcon(0, isOpened ? QIcon(":/icon/table-entry-open") : QIcon(":/icon/table-entry"));
        break;
    case MIBNODE_TABLE:	    
        setIcon(0, isOpened ? QIcon(":/icon/table-open") : QIcon(":/icon/table"));
        break;
    case MIBNODE_NOTIFICATION:
        setIcon(0, QIcon(":/icon/alert"));
        break;
    case MIBNODE_GROUP:
        setIcon(0, QIcon(":/icon/group" ));
        break;
    case MIBNODE_COMPLIANCE:
        setIcon(0, QIcon(":/icon/conformance"));
        break;
    case MIBNODE_CAPABILITIES:
        setIcon(0, QIcon(":/icon/capabilities"));
        break;
    case MIBNODE_NODE:
    default:
        setIcon(0, isOpened ? QIcon(":/icon/folder-open") : QIcon(":/icon/folder"));
    }
}

QString MibNode::GetAccess(void)
{
    switch (Node->Access())
    {
    case MibAccess::NotAccessible:
        return "not-accessible";
    case MibAccess::Notify:
        return "notify";
    case MibAccess::ReadOnly:
        return "read-only";
    case MibAccess::ReadWrite:
    case MibAccess::ReadCreate:
        if (Node->Kind() == MibKind::Column)
        {
            const MibNodeInfo *row = Mib()->Parent(Node);
            if (row && row->RowCreatable())
                return "read-create";
        }
        return "read-write";
    case MibAccess::Install:
        return "install";
    case MibAccess::InstallNotify:
        return "install-notify";
    case MibAccess::ReportOnly:
        return "report-only";
    case MibAccess::Unknown:
        break;
    }
	
    return "";
}

QString MibNode::GetStatus(void)
{
    switch (Node->Status())
    {
    case MibStatus::Current:
        return "current";
    case MibStatus::Deprecated:
        return "<font color=red>deprecated</font>";
    case MibStatus::Mandatory:
        return "mandatory";
    case MibStatus::Optional:
        return "optional";
    case MibStatus::Obsolete:
        return "<font color=red>obsolete</font>";
    case MibStatus::Unknown:
        break;
    }

    return "";
}

QString MibNode::GetKindName(void)
{
    switch(Node->Kind())
    {
    case MibKind::Node:
        return "Node";
    case MibKind::Scalar:
        return "Scalar";
    case MibKind::Table:
        return "Table";
    case MibKind::Row:
        return "Row";
    case MibKind::Column:
        return "Column";
    case MibKind::Notification:
        return "Notification";
    case MibKind::Group:
        return "Group";
    case MibKind::NotificationGroup:
        return "Notification Group";
    case MibKind::Compliance:
        return "Compliance";
    case MibKind::Capabilities:
        return "Capabilities";
    case MibKind::ModuleIdentity:
        return "Module Identity";
    case MibKind::Unknown:
        break;
    }
    
    return "";
}

QString MibNode::GetSmiTypeName(void)
{
    switch(Node->Decl())
    {    
    /* SMIv1/v2 ASN.1 statements and macros */    
    case MibDecl::ObjectType:
        return "OBJECT-TYPE";
    case MibDecl::ObjectIdentity:
        return "OBJECT-IDENTITY";
    case MibDecl::ModuleIdentity:
        return "MODULE-IDENTITY";
    case MibDecl::NotificationType:
        return "NOTIFICATION-TYPE";
    case MibDecl::TrapType:
        return "TRAP-TYPE";
    case MibDecl::ObjectGroup:
        return "OBJECT-GROUP";
    case MibDecl::NotificationGroup:
        return "NOTIFICATION-GROUP";
    case MibDecl::ModuleCompliance:
        return "MODULE-COMPLIANCE";
    case MibDecl::AgentCapabilities:
        return "AGENT-CAPABILITIES";
    case MibDecl::ValueAssignment:
        return "OBJECT-IDENTIFIER";
    case MibDecl::Unknown:
    default:
        break;
    }
    
    return "";
}
                                  
QString MibNode::GetTypeName(void)
{
    const MibTypeInfo *type = Node->Type();

    if (!type || Node->Kind() == MibKind::Table)
        return QString();

    // An anonymous SYNTAX clause has no name of its own; show the named type
    // it was derived from instead.
    if (type->IsImplicit())
    {
        type = Mib()->ParentType(type);
        if (!type)
            return QString();
    }

    return type->Name();
}

QString MibNode::GetBaseTypeName(void)
{
    const MibTypeInfo *type = Node->Type();

    if (!type || Node->Kind() == MibKind::Table)
        return QString();

    switch (type->BaseType())
    {
    case MibBaseType::Unsigned32:
        return "UNSIGNED32";
    case MibBaseType::Integer32:
        return "INTEGER";
    case MibBaseType::Enum:
        return "ENUM";
    case MibBaseType::ObjectIdentifier:
        return "OBJECT IDENTIFIER";
    case MibBaseType::OctetString:
        return "OCTET STRING";
    case MibBaseType::Bits:
        return "BITS";
    case MibBaseType::Unsigned64:
        return "UNSIGNED64";
    case MibBaseType::Unknown:
    default:
        break;
    }

    return "";
}

QString MibNode::GetOid(void)
{
    // If the Node is NULL, this is the root node, return the iso OID ...
    return (Node ? Node->OidString() : QStringLiteral("1"));
}

// Generate indexes for table rows
QString MibNode::GetRowIndex(const MibNodeInfo *node)
{
    QString i;
    const MibBackend *mib = Mib();

    switch (node->IndexKind())
    {
    case MibIndexKind::Index:
    {
        const QList<const MibNodeInfo *> columns = mib->IndexColumns(node);
        const bool implied = mib->IndexImplied(node);
        int n = 0, j = 0;

        i += tr("<tr><td><b>Index(es):</b></td><td>");
        n = columns.size();
        for (const MibNodeInfo *column : columns)
        {
            i += column->Name();
            if (implied) i += " (Implied)";
            if (++j != n) i += "<br>";
        }
        i += tr("</td></tr>");
        break;
    }
    case MibIndexKind::Augment:
    case MibIndexKind::Sparse:
    case MibIndexKind::Expand:
    {
        const MibNodeInfo *related = mib->RelatedNode(node);
        if (!related)
            break;

        const QString label = node->IndexKind() == MibIndexKind::Augment
                              ? tr("Augments:")
                              : (node->IndexKind() == MibIndexKind::Sparse
                                 ? tr("Sparse:") : tr("Expands:"));
        i += tr("<tr><td><b>%1</b></td><td>%2</td></tr>")
                 .arg(label, related->Name());
        break;
    }
    case MibIndexKind::Reorder:
    case MibIndexKind::None:
    case MibIndexKind::Unknown:
        break;
    }

    return i;
}

QString MibNode::GetSizeRange(void)
{
    const MibTypeInfo *type = Node->Type();
    QString i;

    if (type && !type->Ranges().isEmpty())
    {
        const QVector<MibRange> ranges = type->Ranges();

        i += tr("<tr><td><b>Size</b></td><td>");
        for (int j = 0; j < ranges.size(); j++)
        {
            i += tr("%1 .. %2")
                    .arg(ranges.at(j).min)
                    .arg(ranges.at(j).max);
            if (j + 1 < ranges.size())
                i += "<br>";
        }
        i += "</td></tr>";
    }

    return i;
}

QString MibNode::GetValueList(void)
{
    const MibTypeInfo *type = Node->Type();
    QString i;

    if (type && !type->NamedNumbers().isEmpty())
    {
        const QVector<MibNamedNumber> values = type->NamedNumbers();

        i += tr("<tr><td><b>Value List</b></td><td><font color=green>");
        for (int j = 0; j < values.size(); j++)
        {
            i += QString("%1 (%2)").arg(values.at(j).name).arg(values.at(j).value);
            if (j + 1 < values.size())
                i += "<br>";
        }
        i += tr("</font></td></tr>");
    }
    return i;
}

void MibNode::PrintProperties(QString& text)
{
    if (!Node)
        return;

    // Create a table and add elements ...
    text = tr("<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\" align=\"left\">");

    // Add the name
    text += tr("<tr><td><b>Name:</b></td><td><font color=#009000><b>%1</b></font></td>").arg(Node->Name());

    // Add the full Oid
    text += tr("<tr><td><b>Oid:</b></td><td>%1</td></tr>").arg(Node->OidString());

    // Add misc attributes
    text += tr("<tr><td><b>Composed Type:</b></td><td>%1</td></tr>").arg(GetTypeName());
    text += tr("<tr><td><b>Base Type:</b></td><td>%1</td></tr>").arg(GetBaseTypeName());
    text += tr("<tr><td><b>Status:</b></td><td>%1</td></tr>").arg(GetStatus());
    text += tr("<tr><td><b>Access:</b></td><td>%1</td></tr>").arg(GetAccess());
    text += tr("<tr><td><b>Kind:</b></td><td>%1</td></tr>").arg(GetKindName());
    if (Node->Kind() == MibKind::Row)
        text += GetRowIndex(Node);
    text += tr("<tr><td><b>SMI Type:</b></td><td>%1</td></tr>").arg(GetSmiTypeName());

    // Add size range
    text += GetSizeRange();

    // Add units (seconds, bits, ....)
    if (!Node->Units().isEmpty())
        text += tr("<tr><td><b>Units:</b></td><td>%1</td></tr>").arg(Node->Units());

    // Add value list 
    text += GetValueList();

    // Add module
    if (Node->Module())
        text += tr("<tr><td><b>Module:</b></td><td>%1</td></tr>")
                .arg(Node->Module()->Name());

    // Add the reference
    if (!Node->Reference().isEmpty())
    {
        text += tr("<tr><td><b>Reference:</b></td><td><font face=fixed color=blue>");
        text += Qt::convertFromPlainText (Node->Reference());
        text += tr("</font></td></tr>");
    }

    // Add the description
    text += tr("<tr><td><b>Description:</b></td><td><font face=fixed color=blue>");
    text += Qt::convertFromPlainText (Node->Description());
    text += tr("</font></td></tr>");

    text += tr("</table>");
}
