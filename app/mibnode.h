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
#ifndef MIBNODE_H
#define MIBNODE_H

#include <qstring.h>
#include <qfile.h>
#include <qfileinfo.h>
#include <qtimer.h>
#include <qpixmap.h>
#include <qtreewidget.h>
#include <QCoreApplication>

#include "mibbackend.h"
#include "mibicons.h"

class MibNode : public QTreeWidgetItem
{
    Q_DECLARE_TR_FUNCTIONS(MibNode)

public:
    enum MibType 
    {
        MIBNODE_NODE,
        MIBNODE_SCALAR,
        MIBNODE_TABLE,
        MIBNODE_ROW,
        MIBNODE_COLUMN,
        MIBNODE_NOTIFICATION,
        MIBNODE_GROUP,
        MIBNODE_COMPLIANCE,
        MIBNODE_CAPABILITIES
    };

    enum class FoldState { COLLAPSED, EXPANDED };
    
    MibNode(enum MibType mibtype, const MibNodeInfo* node, MibNode* parent, MibNode * sibling = NULL);
    MibNode(QString label, QTreeWidget * parent);

    // The glyph for this node: shape is the kind, fill and colour are access.
    // Called again when the tree's palette changes (a theme switch), because
    // the tint is resolved from the palette rather than baked into the asset.
    void UpdateIcon(void);

    // The backend handle (name, OID, module, type). Public because the context
    // menu offers "edit the file this node came from".
    const MibNodeInfo *NodeInfo(void) const { return Node; }
    QString GetOid();
    enum MibNode::MibType GetKind(void) { return Type; }

private:
    enum MibType Type;
    const MibNodeInfo *Node;
};

#endif /* MIBNODE_H */
