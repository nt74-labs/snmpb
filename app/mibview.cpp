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
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include <qlabel.h>
#include <qmenu.h>
#include <qcursor.h>
#include <QContextMenuEvent>
#include <QDesktopServices>
#include <QFileInfo>
#include <QUrl>
#include <qtreewidget.h>
#include <QTreeWidgetItemIterator>
#include <QPainter>
#include <QPainterPath>
#include <QStyledItemDelegate>
#include <QStyleOption>
#include <QStyleOptionViewItem>
#include <QProxyStyle>

#include "detailstyle.h"
#include "mibnode.h"
#include "mibview.h"


namespace
{

// A tree looks old when its expander, its selection and its row height come
// from three different eras. These three overrides replace the small platform
// triangle with a chevron, and the hard blue selection bar with a soft tint
// that keeps the row's text readable.
class MibTreeStyle : public QProxyStyle
{
public:
    using QProxyStyle::QProxyStyle;

    void drawPrimitive(PrimitiveElement element, const QStyleOption *option,
                       QPainter *painter, const QWidget *widget) const override
    {
        if (element == PE_PanelItemViewItem)
        {
            DrawSelection(option, painter);
            return;
        }

        if (element == PE_IndicatorBranch)
        {
            DrawBranch(option, painter);
            return;
        }

        QProxyStyle::drawPrimitive(element, option, painter, widget);
    }

private:
    static void DrawSelection(const QStyleOption *option, QPainter *painter)
    {
        if (!(option->state & QStyle::State_Selected))
            return;

        // A tint, not a bar: the row keeps a text colour chosen for contrast
        // against the composite, so a selected column does not turn into
        // white-on-blue. The tint is stronger in a dark theme, where a 30 %
        // accent over the window colour would be invisible.
        const QColor fill = DetailStyle::SelectionFill(
            option->palette, option->state & QStyle::State_HasFocus);

        QRect rect = option->rect.adjusted(1, 1, -1, -1);

        painter->save();
        painter->setRenderHint(QPainter::Antialiasing, true);
        painter->setPen(Qt::NoPen);
        painter->setBrush(fill);
        painter->drawRoundedRect(rect, 4.0, 4.0);
        painter->restore();
    }

    static void DrawBranch(const QStyleOption *option, QPainter *painter)
    {
        if (!(option->state & QStyle::State_Children))
            return;

        // The chevron points at what the row does, not at "there is more".
        const bool open = option->state & QStyle::State_Open;

        QColor ink = option->palette.color(QPalette::Text);
        ink.setAlpha(option->state & QStyle::State_MouseOver ? 200 : 130);

        const QRect rect = option->rect;
        const QPointF center(rect.center());

        const qreal half = 3.0;
        const qreal reach = 1.8;

        QPainterPath path;
        if (open)
        {
            path.moveTo(center.x() - half, center.y() - reach * 0.6);
            path.lineTo(center.x(), center.y() + reach * 0.8);
            path.lineTo(center.x() + half, center.y() - reach * 0.6);
        }
        else
        {
            path.moveTo(center.x() - reach * 0.6, center.y() - half);
            path.lineTo(center.x() + reach * 0.8, center.y());
            path.lineTo(center.x() - reach * 0.6, center.y() + half);
        }

        painter->save();
        painter->setRenderHint(QPainter::Antialiasing, true);
        painter->setPen(QPen(ink, 1.5, Qt::SolidLine, Qt::RoundCap, Qt::RoundJoin));
        painter->setBrush(Qt::NoBrush);
        painter->drawPath(path);
        painter->restore();
    }
};

// Rows were 14 px apart: dense, but the glyphs were heavy enough that it read
// as cramped rather than compact. 20 px is the smallest height that still
// gives the glyph and the text a line of air; it is one step tighter than the
// 22 px first attempt, because the dock is a working surface and every row
// saved is another object visible without scrolling.
class MibTreeDelegate : public QStyledItemDelegate
{
public:
    using QStyledItemDelegate::QStyledItemDelegate;

    QSize sizeHint(const QStyleOptionViewItem &option,
                   const QModelIndex &index) const override
    {
        QSize size = QStyledItemDelegate::sizeHint(option, index);
        size.setHeight(qMax(size.height() + 4, 20));
        return size;
    }

protected:
    void initStyleOption(QStyleOptionViewItem *option,
                         const QModelIndex &index) const override
    {
        QStyledItemDelegate::initStyleOption(option, index);

        // The tree paints its own selection tint. The text colour is chosen
        // for contrast against that composite, not taken from the platform's
        // HighlightedText (which assumes an opaque highlight bar).
        if (option->state & QStyle::State_Selected)
        {
            option->palette.setColor(
                QPalette::HighlightedText,
                DetailStyle::SelectionText(
                    option->palette,
                    DetailStyle::SelectionFill(
                        option->palette,
                        option->state & QStyle::State_HasFocus)));
        }
    }
};

}  // namespace

//
// BasicMibView class
//
//

BasicMibView::BasicMibView (QWidget * parent) : QTreeWidget(parent)
{
    // The tree is a reading surface, not a spreadsheet: no frame, no header,
    // no always-on scrollbar eating a row of height at the bottom.
    header()->hide();
    setSortingEnabled( false );
    setHorizontalScrollBarPolicy ( Qt::ScrollBarAsNeeded );
    header()->setSortIndicatorShown( false );
    setLineWidth( 0 );
    setFrameShape(QFrame::NoFrame);
    setAllColumnsShowFocus( false );
    setRootIsDecorated( true );
    setUniformRowHeights( true );
    setAnimated( true );
    setExpandsOnDoubleClick( true );
    setEditTriggers( QAbstractItemView::NoEditTriggers );
    setIconSize( QSize(16, 16) );
    setTextElideMode( Qt::ElideRight );
    setVerticalScrollMode( QAbstractItemView::ScrollPerPixel );

    // 20 px per level is a lot when the useful part of a name is at its end.
    // 12 still separates the levels, and removing the decorative root (see
    // Populate()) buys another whole level back. A MIB path is deep by
    // nature -- iso.org.dod.internet.mgmt.mib-2.system is seven levels before
    // the first object -- so this is where density matters most. The
    // single-child chain is left visible rather than folded: an operator
    // navigates by those names ("under mib-2"), and a folded row would hide
    // the OID they are looking for.
    setIndentation( 12 );

    m_style = new MibTreeStyle(style());
    setStyle(m_style);
    setItemDelegate(new MibTreeDelegate(this));
    
    // Create context menu actions
    expandAct = new QAction(tr("Expand"), this);
    expandAct->setIcon(QIcon(":/icon/expand"));
    connect(expandAct, SIGNAL(triggered()), this, SLOT(ExpandFromNode()));
    collapseAct = new QAction(tr("Collapse"), this);
    collapseAct->setIcon(QIcon(":/icon/collapse"));
    connect(collapseAct, SIGNAL(triggered()), this, SLOT(CollapseFromNode()));
    findAct = new QAction(tr("Find"), this);
    connect(findAct, SIGNAL(triggered()), this, SLOT(FindFromNode()));
    
    // Connect some signals
    connect( this, SIGNAL( itemExpanded( QTreeWidgetItem * ) ),
             this, SLOT( ExpandNode( QTreeWidgetItem * ) ) );
    connect( this, SIGNAL( itemCollapsed( QTreeWidgetItem * ) ),
             this, SLOT( CollapseNode( QTreeWidgetItem * ) ) );
    connect( this, SIGNAL( currentItemChanged( QTreeWidgetItem *, QTreeWidgetItem * ) ),
             this, SLOT( SelectedNode( QTreeWidgetItem *, QTreeWidgetItem * ) ) );

    // Force initial refresh
    isdirty = 1;

    find_string = "";
    find_last = model()->index(0, 0, QModelIndex());
    find_back = false;
    find_cs = false;
    find_word = false;
}

void BasicMibView::SetDirty(void)
{
    isdirty = 1;
}

void BasicMibView::RegisterToLoader(MibViewLoader *loader)
{
    MibLoader = loader;
    MibLoader->RegisterView(this);
}

void BasicMibView::Populate(void)
{
    const MibNodeInfo *smiNode;
    
    if (isdirty)
    {
        isdirty = 0;

        // `iso` is the root. The 2.0 tree wrapped it in a "MIB Tree" item that
        // carried no information and pushed every name one level to the right;
        // the pane's own header already says what the tree is.
        //
        // A MibNode built without a parent is not attached to the view on its
        // own, so the subtree's top item has to be added explicitly.
        smiNode = Mib()->NodeByName(QStringLiteral("iso"));
        if (smiNode)
        {
            MibNode *root = MibLoader->PopulateSubTree(smiNode, nullptr, nullptr);
            if (root)
                addTopLevelItem(root);
        }
    }
}

void BasicMibView::ExpandFromNode(void)
{
    QTreeWidgetItem *start = NULL, *end = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;

    // Go back in the tree till we find a sibling to mark the end
    // If end is NULL, we expanded from the root
    QTreeWidgetItem *ptr = start;
    while (ptr && ptr->parent() && 
           !(end = ptr->parent()->child(ptr->parent()->indexOfChild(ptr) + 1)))
        ptr = ptr->parent();
 
    // Now go thru all nodes till the end marker
    QTreeWidgetItemIterator it( start );
    while ( *it && (*it != end)) {
        QTreeWidgetItem *item = *it;
        item->setExpanded(true);
        ++it;
    }
}

void BasicMibView::CollapseFromNode(void)
{
    QTreeWidgetItem *start = NULL, *end = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;

    // Go back in the tree till we find a sibling to mark the end
    // If end is NULL, we collapsed from the root
    QTreeWidgetItem *ptr = start;
    while (ptr && ptr->parent() && 
           !(end = ptr->parent()->child(ptr->parent()->indexOfChild(ptr) + 1)))
        ptr = ptr->parent();
    
    // Now go thru all nodes till the end marker
    QTreeWidgetItemIterator it( start );
    while ( *it && (*it != end)) {
        QTreeWidgetItem *item = *it;
        item->setExpanded(false);
        ++it;
    }
}

void BasicMibView::FindFromNode(void)
{
    QDialog d(this);

    find_uid.setupUi(&d);
    connect( find_uid.buttonFindNext, SIGNAL( clicked() ), 
             this, SLOT( ExecuteFind() ));
    find_uid.comboFind->setFocus(Qt::TabFocusReason);

    find_uid.comboFind->addItems(find_strings);
    if (!find_string.isEmpty())
        find_uid.comboFind->setCurrentIndex(find_uid.comboFind->findText(find_string));
    find_last = model()->index(0, 0, QModelIndex());
    d.exec();

    // The dialog had the keyboard; hand it back to the tree. Without this the
    // found node is selected but the arrow keys still go nowhere, so "find,
    // then read it" needs a click in between. It is also what makes Enter on
    // the found node run the query.
    if (currentItem())
        scrollToItem(currentItem(), QAbstractItemView::PositionAtCenter);

    setFocus(Qt::ShortcutFocusReason);
}

void BasicMibView::ExecuteFindNext(void)
{
    Find(false);

    // F3 repeats a search from anywhere in the main window. The result is the
    // same as after the dialog: the node is selected, visible and focused.
    if (currentItem())
        scrollToItem(currentItem(), QAbstractItemView::PositionAtCenter);

    setFocus(Qt::ShortcutFocusReason);
}

void BasicMibView::ExecuteFind(void)
{
    Find(true);
}

void BasicMibView::Find(bool reevaluate)
{
    if (reevaluate)
    {
        find_string = find_uid.comboFind->currentText();
        if (!find_strings.contains(find_string))
            find_strings.append(find_string);

        if (find_uid.checkWords->isChecked())
            find_word = true;
        else
            find_word = false;
        if (find_uid.checkCase->isChecked())
            find_cs = true;
        else
            find_cs = false;
        if (find_uid.checkBackward->isChecked())
            find_back = true;
        else
            find_back = false;
    }

    QTreeWidgetItem *start = NULL, *begin = NULL, *end = NULL, *cur = NULL;
  
    // Determine begin of tree 
    begin = itemFromIndex(model()->index(0, 0, QModelIndex()));
 
    // Determine end of tree
    if (find_back)
    {
        QTreeWidgetItemIterator it(begin);
        while ( *it ) end = *it++;
    }

    // Determine where we start the find 
    if ((start = itemFromIndex(find_last)) == NULL)
        start = begin;

    // Create iterator
    QTreeWidgetItemIterator it( start );

    goto start_find;

    // Loop thru tree items and break if item is found
    while ( *it && (*it != start))
    {
        cur = *it;

        if ((find_word && !cur->text(0).compare(find_string, 
                           find_cs?Qt::CaseSensitive:Qt::CaseInsensitive)) ||
            (!find_word && cur->text(0).contains(find_string, 
                           find_cs?Qt::CaseSensitive:Qt::CaseInsensitive)))
        {
            // Found item. Expand its ancestors first: a node four levels down
            // in a collapsed branch is "selected" but invisible, and the user
            // asked to see it. Focus is set last so the tree keeps the
            // keyboard after the modal find dialog closes.
            for (QTreeWidgetItem *parent = cur->parent(); parent;
                 parent = parent->parent())
                parent->setExpanded(true);

            setCurrentItem(cur);
            scrollToItem(cur, QAbstractItemView::PositionAtCenter);
            find_last = indexFromItem(cur);
            break;
        }

start_find:
        // Move to next item, handle tree wrap-around
        if (find_back)
        {
            --it;
            if (!*it) it = QTreeWidgetItemIterator(end);
        }
        else
        {
            ++it;
            if (!*it) it = QTreeWidgetItemIterator(begin);
        }
    }
}

void BasicMibView::SelectFromOid(const QString& oid)
{
    QTreeWidgetItem *start = NULL, *cur = NULL;

    // Determine begin of tree 
    start = itemFromIndex(model()->index(0, 0, QModelIndex()));
 
    // Create iterator
    QTreeWidgetItemIterator it( start );

    // Loop thru tree items and break if item is found
    while ( (cur = *it++) != NULL)
    {
        MibNode* mn = (MibNode*)cur;
        if ((mn->GetOid() == oid) ||
            (oid.startsWith(mn->GetOid()) && 
             (mn->GetKind() == MibNode::MIBNODE_COLUMN)))
        {
            // Found item
            setCurrentItem(cur);
            break;
        }
    }
}

void BasicMibView::ExpandNode( QTreeWidgetItem * item)
{
    // speed up navigating deep hierarchies
    if (item->childCount() == 1) {
        item->child(0)->setExpanded(true);
    }
}

void BasicMibView::CollapseNode( QTreeWidgetItem * item)
{
    // speed up navigating deep hierarchies
    if (item->childCount() == 1) {
        item->child(0)->setExpanded(false);
    }
}

void BasicMibView::SelectedNode( QTreeWidgetItem * item, QTreeWidgetItem *)
{
    MibNode *node = (MibNode*)item;
    
    if (node)
        emit SelectedOid(node->GetOid());
}

void BasicMibView::contextMenuEvent ( QContextMenuEvent *event)
{    
    QMenu menu(tr("Operations"), this);

    menu.addAction(expandAct);
    menu.addAction(collapseAct);
    menu.addSeparator();
    menu.addAction(findAct);

    menu.exec(event->globalPos());
}

//
// MibView class
//
//

MibView::MibView (QWidget * parent) : BasicMibView(parent)
{
    // Create context menu actions
    walkAct = new QAction(tr("Walk"), this);
    connect(walkAct, SIGNAL(triggered()), this, SLOT(WalkFromNode()));

    getAct = new QAction(tr("Get"), this);
    connect(getAct, SIGNAL(triggered()), this, SLOT(GetFromNode()));
    getPromptAct = new QAction(tr("Prompt for Instance…"), this);
    connect(getPromptAct, SIGNAL(triggered()), this, SLOT(GetFromNodePromptInstance()));
    getSelectAct = new QAction(tr("Select Instance"), this);
    connect(getSelectAct, SIGNAL(triggered()), this, SLOT(GetFromNodeSelectInstance()));

    getnextAct = new QAction(tr("Get Next"), this);
    connect(getnextAct, SIGNAL(triggered()), this, SLOT(GetNextFromNode()));
    getnextPromptAct = new QAction(tr("Prompt for Instance…"), this);
    connect(getnextPromptAct, SIGNAL(triggered()), this, SLOT(GetNextFromNodePromptInstance()));
    getnextSelectAct = new QAction(tr("Select Instance"), this);
    connect(getnextSelectAct, SIGNAL(triggered()), this, SLOT(GetNextFromNodeSelectInstance()));

    getbulkAct = new QAction(tr("Get Bulk"), this);
    connect(getbulkAct, SIGNAL(triggered()), this, SLOT(GetBulkFromNode()));
    getbulkPromptAct = new QAction(tr("Prompt for Instance…"), this);
    connect(getbulkPromptAct, SIGNAL(triggered()), this, SLOT(GetBulkFromNodePromptInstance()));
    getbulkSelectAct = new QAction(tr("Select Instance"), this);
    connect(getbulkSelectAct, SIGNAL(triggered()), this, SLOT(GetBulkFromNodeSelectInstance()));

    setAct = new QAction(tr("Set…"), this);
    connect(setAct, SIGNAL(triggered()), this, SLOT(SetFromNode()));
    stopAct = new QAction(tr("Stop"), this);
    connect(stopAct, SIGNAL(triggered()), this, SLOT(StopNode()));
    tableviewAct = new QAction(tr("Table View"), this);
    connect(tableviewAct, SIGNAL(triggered()), this, SLOT(TableViewFromNode()));
    varbindsAct = new QAction(tr("Multiple Varbinds…"), this);
    connect(varbindsAct, SIGNAL(triggered()), this, SLOT(VarbindsFromNode()));

    // Double-click queries the node, as it does in iReasoning and MG-SOFT: a
    // scalar is read, a table/row/column walks its subtree. Expansion moves to
    // the disclosure arrow and the keyboard, so navigating the tree and
    // querying the agent stop competing for the same gesture.
    setExpandsOnDoubleClick(false);
    connect(this, SIGNAL(itemActivated(QTreeWidgetItem*,int)),
            this, SLOT(NodeActivated(QTreeWidgetItem*)));

    walkinprogress = false;
    agentisv1 = true; 
}

void MibView::NodeActivated(QTreeWidgetItem *item)
{
    MibNode *node = static_cast<MibNode *>(item);
    if (!node)
        return;

    switch (node->GetKind())
    {
    case MibNode::MIBNODE_SCALAR:
        emit GetFromOid(node->GetOid() + QLatin1String(".0"), 0);
        break;

    // A subtree read is what the user wants from a table, a row or a column:
    // one instance of a column says little, the whole column is the operation.
    case MibNode::MIBNODE_TABLE:
    case MibNode::MIBNODE_ROW:
    case MibNode::MIBNODE_COLUMN:
        emit WalkFromOid(node->GetOid());
        break;

    default:
        item->setExpanded(!item->isExpanded());
        break;
    }
}

void MibView::WalkFromNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;

    emit WalkFromOid(((MibNode*)start)->GetOid());
}

void MibView::GetFromNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
    QString oid(((MibNode*)start)->GetOid());
    oid += ".0";
    emit GetFromOid(oid, 0);
}

void MibView::GetFromNodePromptInstance(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;

    QString oid(((MibNode*)start)->GetOid());
    emit GetFromOidPromptInstance(oid, 0);
}

void MibView::GetFromNodeSelectInstance(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;

    QString oid(((MibNode*)start)->GetOid());
    emit GetFromOidSelectInstance(oid, 0);
}

void MibView::GetNextFromNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
   
    QString oid(((MibNode*)start)->GetOid());
    oid += ".0";
    emit GetFromOid(oid, 1);
}

void MibView::GetNextFromNodePromptInstance(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
   
    QString oid(((MibNode*)start)->GetOid());
    emit GetFromOidPromptInstance(oid, 1);
}

void MibView::GetNextFromNodeSelectInstance(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
   
    QString oid(((MibNode*)start)->GetOid());
    emit GetFromOidSelectInstance(oid, 1);
}

void MibView::GetBulkFromNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
   
    QString oid(((MibNode*)start)->GetOid());
    oid += ".0";
    emit GetFromOid(oid, 2);
}

void MibView::GetBulkFromNodePromptInstance(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
   
    QString oid(((MibNode*)start)->GetOid());
    emit GetFromOidPromptInstance(oid, 2);
}

void MibView::GetBulkFromNodeSelectInstance(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
   
    QString oid(((MibNode*)start)->GetOid());
    emit GetFromOidSelectInstance(oid, 2);
}

void MibView::SetFromNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
    
    emit SetFromOid(((MibNode*)start)->GetOid());
}

void MibView::StopNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
    
    emit Stop();
}

void MibView::TableViewFromNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
    
    emit TableViewFromOid(((MibNode*)start)->GetOid());
}

void MibView::VarbindsFromNode(void)
{
    QTreeWidgetItem *start = NULL;
    
    // Could it be null ?
    if ((start = currentItem()) == NULL)
        return;
    
    QString oid(((MibNode*)start)->GetOid());
    emit VarbindsFromOid(oid);
}

void MibView::SelectedNode( QTreeWidgetItem * item, QTreeWidgetItem * old)
{
    BasicMibView::SelectedNode(item, old);

    MibNode *node = (MibNode*)item;

    if (node)
    {
        emit NodeDetails(DescribeNode(node->NodeInfo(), Mib()));

        // The OID field wants the instance address for a scalar; the details
        // pane above already has the bare object identifier.
        QString oid(node->GetOid());
        if (node->GetKind() == MibNode::MIBNODE_SCALAR)
            oid += QLatin1String(".0");

        emit SelectedQueryOid(oid);
    }
    else
    {
        // The tree was cleared (a module was unloaded) or the selection was
        // dropped: an empty pane, not the last object's details frozen in
        // place.
        emit NodeDetails(MibObjectDetails());
    }

    UpdateOperationStates();
}

enum MibNode::MibType MibView::CurrentKind(void)
{
    return currentItem() ? ((MibNode*)currentItem())->GetKind()
                         : MibNode::MIBNODE_NODE;
}

// Enabled state is derived from the selected node kind once, here, and used
// by both the context menu and the menu bar.
void MibView::UpdateOperationStates(void)
{
    enum MibNode::MibType kind = CurrentKind();
    bool selected = (currentItem() != 0);

    getAct->setEnabled(selected && (kind == MibNode::MIBNODE_SCALAR));
    getnextAct->setEnabled(selected);
    getbulkAct->setEnabled(selected && !agentisv1);
    setAct->setEnabled(selected && ((kind == MibNode::MIBNODE_COLUMN) ||
                                    (kind == MibNode::MIBNODE_SCALAR)));
    walkAct->setEnabled(selected);
    tableviewAct->setEnabled(selected && ((kind == MibNode::MIBNODE_TABLE) ||
                                          (kind == MibNode::MIBNODE_ROW)));
    varbindsAct->setEnabled(selected && ((kind == MibNode::MIBNODE_COLUMN) ||
                                         (kind == MibNode::MIBNODE_SCALAR)));
    stopAct->setEnabled(walkinprogress);
}

void MibView::AddOperationsToMenu(QMenu *menu)
{
    UpdateOperationStates();

    menu->addAction(getAct);
    menu->addAction(getnextAct);
    menu->addAction(getbulkAct);
    menu->addAction(setAct);
    menu->addSeparator();
    menu->addAction(walkAct);
    menu->addAction(tableviewAct);
}

void MibView::contextMenuEvent ( QContextMenuEvent *event)
{
    /*
       Node kinds:

       MIBNODE_NODE,
       MIBNODE_SCALAR,
       MIBNODE_TABLE,
       MIBNODE_ROW,
       MIBNODE_COLUMN,
       MIBNODE_NOTIFICATION,
       MIBNODE_GROUP,
       MIBNODE_COMPLIANCE,
    */
    enum MibNode::MibType kind = CurrentKind();
    UpdateOperationStates();

    QMenu menu(tr("Operations"), this);

    menu.addAction(expandAct);
    menu.addAction(collapseAct);
    menu.addSeparator();

    menu.addAction(walkAct);
    menu.addAction(stopAct);
    menu.addSeparator();

    // A column has no instance of its own, so the request has to name one:
    // the instance submenu offers the three ways of choosing it.
    if (kind == MibNode::MIBNODE_COLUMN)
    {
        QMenu *get_menu = menu.addMenu(tr("Get"));
        get_menu->addAction(getSelectAct);
        get_menu->addAction(getPromptAct);

        QMenu *getnext_menu = menu.addMenu(tr("Get Next"));
        getnext_menu->addAction(getnextAct);
        getnext_menu->addAction(getnextSelectAct);
        getnext_menu->addAction(getnextPromptAct);

        QMenu *getbulk_menu = menu.addMenu(tr("Get Bulk"));
        getbulk_menu->addAction(getbulkAct);
        getbulk_menu->addAction(getbulkSelectAct);
        getbulk_menu->addAction(getbulkPromptAct);
    }
    else
    {
        menu.addAction(getAct);
        menu.addAction(getnextAct);
        menu.addAction(getbulkAct);
    }

    menu.addAction(setAct);
    menu.addSeparator();

    menu.addAction(tableviewAct);
    menu.addAction(varbindsAct);
    menu.addSeparator();

    menu.addAction(findAct);
    menu.addSeparator();

    // The source of the node is one click away. When a value does not look the
    // way the MIB says it should, the next question is always "what does the
    // file actually say?", and the answer should not require finding the file
    // by hand in a directory the user may not even remember.
    const MibNodeInfo *info = currentItem() ? ((MibNode *)currentItem())->NodeInfo()
                                            : nullptr;
    const MibModuleInfo *module = info ? info->Module() : nullptr;
    const QString modulePath = module ? module->Path() : QString();

    QAction *editMibAct = menu.addAction(tr("Edit MIB File"));
    QAction *revealMibAct = menu.addAction(tr("Reveal MIB File"));
    editMibAct->setEnabled(!modulePath.isEmpty());
    revealMibAct->setEnabled(!modulePath.isEmpty());

    QAction *chosen = menu.exec(event->globalPos());

    if (chosen == editMibAct)
        emit EditMibFile(modulePath);
    else if (chosen == revealMibAct)
        QDesktopServices::openUrl(QUrl::fromLocalFile(QFileInfo(modulePath).absolutePath()));
}

//
// MibViewLoader class
//
//

MibViewLoader::MibViewLoader ()
{    
    ignoreconformance = 0;
    ignoreleafs = 0;
}

void MibViewLoader::Load(QStringList &modules)
{
    QString module;

    for (int j=0; j < views.count(); j++)
    {
        views[j]->SetDirty();
        views[j]->clear();
    }

    loaded.clear();
    failed.clear();

    MibBackend *mib = Mib();

    for (int i=0; i < modules.count(); i++) 
    {
        module = modules[i];
        const QString name = mib->LoadModule(module);
        const MibModuleInfo *info = name.isEmpty() ? nullptr
                                                   : mib->ModuleByName(name);

        if (!info)
        {
            // net-snmp refuses to read a module twice. When a vendor pack is
            // imported, its modules import each other, so one of them is
            // already parsed by the time the loader asks for it by name --
            // read_mib() fails and the module used to be reported "Pending"
            // forever while its symbols sat in the tree. It is loaded; say so.
            const QString path = QFileInfo(module).absoluteFilePath();

            for (const MibModuleInfo *candidate : mib->Modules())
            {
                if (QFileInfo(candidate->Path()).absoluteFilePath() == path &&
                    !mib->ModuleNodes(candidate).isEmpty())
                {
                    info = candidate;
                    break;
                }
            }
        }

        if (info)
            loaded << info;
        else
        {
            // Keep the entry in the shape the caller gave it: the library uses
            // it to retry the same file, and reports it by module name. The
            // error is not logged here: a failure that a retry cures is not an
            // error, and the library is the only caller that knows which one
            // this is.
            failed << module;
        }
    }

    // Every registered view was cleared above. Rebuilding them here is what
    // makes "load this module" visible immediately; without it the tree stays
    // empty until something else happens to populate it, which is how a
    // library operation used to look like it had deleted everything.
    for (int j = 0; j < views.count(); j++)
        views[j]->Populate();
}

bool MibViewLoader::IsModuleLoaded(const QString &module) const
{
    for (const MibModuleInfo *info : loaded)
    {
        if (info->Name() == module)
            return true;
    }

    return false;
}

void MibViewLoader::RegisterView(BasicMibView* view)
{
    views.append(view);
}

int MibViewLoader::IsPartOfLoadedModules(const MibNodeInfo *node)
{
    const MibModuleInfo *module = node ? node->Module() : nullptr;

    if (!module)
        return 0;

    for (const MibModuleInfo *loadedModule : loaded)
        if (loadedModule->Name() == module->Name())
            return 1;

    return 0;
}

// Node kinds that make up a MIB's conformance section, i.e. the parts a
// browsing user usually wants out of the way.
static bool IsConformanceKind(MibKind kind)
{
    return (kind == MibKind::Group) ||
           (kind == MibKind::NotificationGroup) ||
           (kind == MibKind::Compliance);
}

static bool IsLeafKind(MibKind kind)
{
    return IsConformanceKind(kind) ||
           (kind == MibKind::Column) ||
           (kind == MibKind::Scalar) ||
           (kind == MibKind::Row) ||
           (kind == MibKind::Notification);
}

/*
 * The following function pruneSubTree() is tricky. There are some
 * interactions between the supported options. See the detailed
 * comments below. Good examples to test the implemented behaviour
 * are:
 *
 * smidump -u -f tree --tree-no-leaf IF-MIB ETHER-CHIPSET-MIB
 *
 * (And the example above does _not_ work in combination with
 * --tree-no-conformance so the code below is still broken.)
 */

int MibViewLoader::PruneSubTree(const MibNodeInfo *smiNode)
{
    if (! smiNode) {
        return 1;
    }
    
    /*
     * First, prune all nodes which the user has told us to ignore.
     * In the case of ignoreleafs, we have to special case nodes with
     * an unknown status (which actually represent OBJECT-IDENTITY
     * definitions). More special case code is needed to exclude
     * module identity nodes.
     */
    
    if (ignoreconformance && IsConformanceKind(smiNode->Kind())) {
        return 1;
    }
    
    if (ignoreleafs) {
        if (IsLeafKind(smiNode->Kind())) {
            return 1;
        }
        if (smiNode->Kind() == MibKind::Node
            && smiNode->Status() != MibStatus::Unknown) {
            const MibModuleInfo *module = smiNode->Module();
            if (module && smiNode != module->Identity()) {
                return 1;
            }
        }
    }
    
    /*
      * Next, generally do not prune nodes that belong to the set of
      * modules we are looking at.
      */
    
    if (IsPartOfLoadedModules(smiNode)) {
        if (!ignoreconformance || !Mib()->Child(smiNode)) {
            return 0;
        }
    }
    
    /*
     * Finally, prune all nodes where all child nodes are pruned.
     */
    
    for (const MibNodeInfo *childNode = Mib()->Child(smiNode);
         childNode;
         childNode = Mib()->Sibling(childNode)) {
        
        /*
         * In the case of ignoreleafs, we have to peek at the child
         * nodes. Otherwise, we would prune too much. we still want to
         * see the path to the leafs we have pruned away. This also
         * interact with the semantics of ignoreconformance since we
         * still want in combination with ignoreleafs to see the path
         * to the pruned conformance leafs.
         */
        
        if (ignoreleafs && IsLeafKind(childNode->Kind())) {
            if (IsPartOfLoadedModules(childNode)) {
                if (ignoreconformance && IsConformanceKind(childNode->Kind())) {
                    return 1;
                }
                return 0;
            }
        }
        
        if (! PruneSubTree(childNode)) {
            return 0;
        }
    }
    
    return 1;
}

enum MibNode::MibType MibViewLoader::KindToMibNodeType(MibKind kind)
{
    switch(kind)
    {
    case MibKind::Node:
    case MibKind::ModuleIdentity:
        return (MibNode::MIBNODE_NODE);
    case MibKind::Scalar:
        return (MibNode::MIBNODE_SCALAR);
    case MibKind::Table:
        return (MibNode::MIBNODE_TABLE);
    case MibKind::Row:
        return (MibNode::MIBNODE_ROW);
    case MibKind::Column:
        return (MibNode::MIBNODE_COLUMN);
    case MibKind::Notification:
        return (MibNode::MIBNODE_NOTIFICATION);
    case MibKind::Group:
    case MibKind::NotificationGroup:
        return (MibNode::MIBNODE_GROUP);
    case MibKind::Compliance:
        return (MibNode::MIBNODE_COMPLIANCE);
    case MibKind::Capabilities:
        return (MibNode::MIBNODE_CAPABILITIES);
    case MibKind::Unknown:
    default:
        break;
    }
    
    return (MibNode::MIBNODE_NODE);
}

MibNode * MibViewLoader::PopulateSubTree (const MibNodeInfo *smiNode, MibNode *parent, MibNode *sibling)
{
    MibNode *current = NULL, *prev = NULL;
    
    if (smiNode)
    {
        current = new MibNode(KindToMibNodeType(smiNode->Kind()), 
                              smiNode, parent, sibling);
        
        for (const MibNodeInfo *childNode = Mib()->Child(smiNode);
             childNode;
             childNode = Mib()->Sibling(childNode))
        {
            if (PruneSubTree(childNode)) continue;
            
            prev = PopulateSubTree(childNode, current, prev);
        }
    }
    
    return current;
}
