// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include "mibnode.h"

#include <QApplication>

#include "mibdescribe.h"

MibNode::MibNode(enum MibType mibtype, const MibNodeInfo *node,
                 MibNode *parent, MibNode *sibling)
    : QTreeWidgetItem(parent, sibling)
    , Type(mibtype)
    , Node(node)
{
    setText(0, node ? node->Name() : QString());

    // The OID is what a command-line operator compares against, and what the
    // search box accepts. The tooltip is the one place a row can carry it
    // without widening the tree -- and the access word, because the glyph
    // encodes access visually and a tooltip is what a screen reader reads.
    if (node)
    {
        const QString access = AccessWord(node->Access());
        setToolTip(0, access.isEmpty()
                          ? node->OidString()
                          : node->OidString() + QLatin1Char('\n') + access);
    }

    UpdateIcon();
}

MibNode::MibNode(QString label, QTreeWidget* parent)
    : QTreeWidgetItem(parent)
    , Type(MIBNODE_NODE)
    , Node(nullptr)
{
    setText(0, label);
    UpdateIcon();
}

void MibNode::UpdateIcon(void)
{
    const QPalette palette =
        treeWidget() ? treeWidget()->palette() : QApplication::palette();

    setIcon(0, MibIcons::ForNode(Node, palette));
}

QString MibNode::GetOid(void)
{
    // If the Node is NULL, this is the root node, return the iso OID ...
    return (Node ? Node->OidString() : QStringLiteral("1"));
}
