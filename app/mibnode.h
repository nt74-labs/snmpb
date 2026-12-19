// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MIBNODE_H
#define MIBNODE_H

#include <QString>
#include <QFile>
#include <QFileInfo>
#include <QTimer>
#include <QPixmap>
#include <QTreeWidget>
#include <QCoreApplication>

#include "mibbackend.h"
#include "mibicons.h"

class MibNode : public QTreeWidgetItem
{
    Q_DECLARE_TR_FUNCTIONS(MibNode)

public:
    // The node-kind classification the operations panel and the icons work
    // from; mirrors the MIB node kinds the backend reports.
    enum class MibType
    {
        Node, Scalar, Table, Row, Column, Notification,
        Group, Compliance, Capabilities
    };

    enum class FoldState { COLLAPSED, EXPANDED };

    MibNode(MibType mibtype, const MibNodeInfo *node, MibNode *parent,
            MibNode *sibling = nullptr, bool showArc = false);
    MibNode(QString label, QTreeWidget *parent);

    // The glyph for this node: shape is the kind, fill and colour are access.
    // Called again when the tree's palette changes (a theme switch), because
    // the tint is resolved from the palette rather than baked into the asset.
    void UpdateIcon();

    // The backend handle (name, OID, module, type). Public because the context
    // menu offers "edit the file this node came from".
    const MibNodeInfo *NodeInfo() const { return Node; }
    QString GetOid();
    // The plain node name, independent of the optional arc prefix shown in
    // the tree; Find searches this, never the displayed label.
    QString SearchName() const { return Label; }
    MibType GetKind() const { return Type; }

private:
    void UpdateText();

private:
    MibType Type;
    const MibNodeInfo *Node;
    QString Label;
    bool ShowArc;
};

#endif /* MIBNODE_H */
