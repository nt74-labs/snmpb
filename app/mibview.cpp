// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include <QLabel>
#include <QMenu>
#include <QCursor>
#include <QContextMenuEvent>
#include <QDesktopServices>
#include <QElapsedTimer>
#include <QFileInfo>
#include <QUrl>
#include <QTreeWidget>
#include <QTreeWidgetItemIterator>
#include <QPainter>
#include <QPainterPath>
#include <QStyledItemDelegate>
#include <QStyleOption>
#include <QStyleOptionViewItem>
#include <QProxyStyle>

#include "appstyle.h"
#include "detailstyle.h"
#include "mibnode.h"
#include "miboidutil.h"
#include "mibview.h"
#include "miblint.h"

// The node-kind enum lives on MibNode; the file works in kinds throughout.
using MibType = MibNode::MibType;


namespace
{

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

    // The chevron, the soft selection and the modern control look come from
    // the application style (appstyle.h); the tree only keeps its row-height
    // delegate.
    setItemDelegate(new MibTreeDelegate(this));

    // Create context menu actions
    expandAct = new QAction(tr("Expand"), this);
    expandAct->setIcon(QIcon(":/icon/expand"));
    connect(expandAct, &QAction::triggered, this, &BasicMibView::ExpandFromNode);
    collapseAct = new QAction(tr("Collapse"), this);
    collapseAct->setIcon(QIcon(":/icon/collapse"));
    connect(collapseAct, &QAction::triggered, this, &BasicMibView::CollapseFromNode);
    findAct = new QAction(tr("Find"), this);
    connect(findAct, &QAction::triggered, this, &BasicMibView::FindFromNode);
    
    // Connect some signals
    connect(this, &QTreeWidget::itemExpanded, this, &BasicMibView::ExpandNode);
    connect(this, &QTreeWidget::itemCollapsed, this, &BasicMibView::CollapseNode);
    connect(this, &QTreeWidget::currentItemChanged,
            this, &BasicMibView::SelectedNode);

    // Force initial refresh
    isdirty = 1;

    find_string = "";
    find_last = model()->index(0, 0, QModelIndex());
    find_back = false;
    find_cs = false;
    find_word = false;
}

void BasicMibView::SetDirty()
{
    isdirty = 1;
}

void BasicMibView::RegisterToLoader(MibViewLoader *loader)
{
    MibLoader = loader;
    MibLoader->RegisterView(this);
}

void BasicMibView::Populate()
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

        // The tree was rebuilt: the old find_last died with it. It is
        // persistent, so it is invalid now rather than dangling; re-seed it
        // so Find-Next (F3) starts from the top of the new tree instead of
        // resuming at whatever row inherited the old index.
        find_last = model()->index(0, 0, QModelIndex());
    }
}

void BasicMibView::ExpandFromNode()
{
    QTreeWidgetItem *start = nullptr, *end = nullptr;
    
    if ((start = currentItem()) == nullptr)
        return;

    // Go back in the tree till we find a sibling to mark the end
    // If @p end is null, we expanded from the root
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

void BasicMibView::CollapseFromNode()
{
    QTreeWidgetItem *start = nullptr, *end = nullptr;
    
    if ((start = currentItem()) == nullptr)
        return;

    // Go back in the tree till we find a sibling to mark the end
    // If @p end is null, we collapsed from the root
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

void BasicMibView::FindFromNode()
{
    QDialog d(this);

    find_uid.setupUi(&d);
    connect(find_uid.buttonFindNext, &QPushButton::clicked,
            this, &BasicMibView::ExecuteFind);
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

void BasicMibView::ExecuteFindNext()
{
    Find(false);

    // F3 repeats a search from anywhere in the main window. The result is the
    // same as after the dialog: the node is selected, visible and focused.
    if (currentItem())
        scrollToItem(currentItem(), QAbstractItemView::PositionAtCenter);

    setFocus(Qt::ShortcutFocusReason);
}

void BasicMibView::ExecuteFind()
{
    Find(true);
}

void BasicMibView::Find(bool reevaluate)
{
    QString searchText;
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

    QTreeWidgetItem *start = nullptr, *begin = nullptr, *end = nullptr, *cur = nullptr;
  
    // Determine begin of tree 
    begin = itemFromIndex(model()->index(0, 0, QModelIndex()));
 
    // Determine end of tree
    if (find_back)
    {
        QTreeWidgetItemIterator it(begin);
        while ( *it ) end = *it++;
    }

    // Determine where we start the find 
    if ((start = itemFromIndex(find_last)) == nullptr)
        start = begin;

    // Create iterator
    QTreeWidgetItemIterator it( start );

    goto start_find;

    // Loop thru tree items and break if item is found
    while ( *it && (*it != start))
    {
        cur = *it;

        searchText = static_cast<MibNode *>(cur)->SearchName();
        if ((find_word && !searchText.compare(find_string,
                           find_cs?Qt::CaseSensitive:Qt::CaseInsensitive)) ||
            (!find_word && searchText.contains(find_string,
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
    // Select the item that OWNS the OID. GoToOid is the owning-node
    // lookup: it normalizes the input, picks the deepest node whose OID
    // is a true arc prefix of the seed -- instance suffixes on either
    // side count for nothing -- and selects it expanded and visible.
    // The local string-prefix walk this replaced failed both ways: every
    // OID under the root string-prefixes the root, so a Column-qualified
    // seed selected the root; and a scalar instance seed (the Set opened
    // from a result row names node.0) matched nothing at all, leaving
    // the operation dialog without a tree selection.
    GoToOid(oid);
}

void BasicMibView::SelectAndRevealFromOid(const QString& oid)
{
    QTreeWidgetItem *start = itemFromIndex(
        model()->index(0, 0, QModelIndex()));

    QTreeWidgetItemIterator it(start);

    while (QTreeWidgetItem *cur = *it++)
    {
        MibNode *mn = (MibNode *)cur;
        if (mn->GetOid() != oid)
            continue;

        // Expand the path from the root down, so the selection is visible
        // rather than current-but-hidden behind a collapsed parent.
        for (QTreeWidgetItem *parent = cur->parent(); parent;
             parent = parent->parent())
        {
            if (!parent->isExpanded())
                parent->setExpanded(true);
        }

        setCurrentItem(cur);
        scrollToItem(cur);
        return;
    }
}
void BasicMibView::RefreshTree()
{
    clear();
    SetDirty();
    Populate();
}

bool BasicMibView::GoToOid(const QString &input, QString *resolved)
{
    const QString oid = MibOidUtil::NormalizeInput(input);
    if (oid.isEmpty())
        return false;

    QStringList candidates;
    QList<MibNode *> nodes;
    QTreeWidgetItemIterator it(this);
    while (QTreeWidgetItem *cur = *it++) {
        MibNode *node = static_cast<MibNode *>(cur);
        const QString nodeOid = node->GetOid();
        if (nodeOid.isEmpty())
            continue;
        candidates << nodeOid;
        nodes << node;
    }

    const QString best = MibOidUtil::BestNodeOid(oid, candidates);
    if (best.isEmpty())
        return false;

    for (MibNode *node : nodes) {
        if (node->GetOid() != best)
            continue;

        for (QTreeWidgetItem *parent = node->parent(); parent;
             parent = parent->parent())
            parent->setExpanded(true);

        setCurrentItem(node);
        scrollToItem(node, QAbstractItemView::PositionAtCenter);
        setFocus(Qt::ShortcutFocusReason);
        if (resolved)
            *resolved = best;
        return true;
    }
    return false;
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
    MibNode *node = static_cast<MibNode*>(item);
    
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
    connect(walkAct, &QAction::triggered, this, &MibView::WalkFromNode);

    // The three operations share the three instance variants; the op code
    // (0 GET, 1 GETNEXT, 2 GETBULK) is the only difference, bound here.
    getAct = new QAction(tr("Get"), this);
    connect(getAct, &QAction::triggered, this, [this] { GetFromNode(0); });
    getPromptAct = new QAction(tr("Prompt for Instance…"), this);
    connect(getPromptAct, &QAction::triggered,
            this, [this] { GetFromNodePromptInstance(0); });
    getSelectAct = new QAction(tr("Select Instance"), this);
    connect(getSelectAct, &QAction::triggered,
            this, [this] { GetFromNodeSelectInstance(0); });

    getnextAct = new QAction(tr("Get Next"), this);
    connect(getnextAct, &QAction::triggered, this, [this] { GetFromNode(1); });
    getnextPromptAct = new QAction(tr("Prompt for Instance…"), this);
    connect(getnextPromptAct, &QAction::triggered,
            this, [this] { GetFromNodePromptInstance(1); });
    getnextSelectAct = new QAction(tr("Select Instance"), this);
    connect(getnextSelectAct, &QAction::triggered,
            this, [this] { GetFromNodeSelectInstance(1); });

    getbulkAct = new QAction(tr("GETBULK"), this);
    connect(getbulkAct, &QAction::triggered, this, [this] { GetFromNode(2); });
    getbulkPromptAct = new QAction(tr("Prompt for Instance…"), this);
    connect(getbulkPromptAct, &QAction::triggered,
            this, [this] { GetFromNodePromptInstance(2); });
    getbulkSelectAct = new QAction(tr("Select Instance"), this);
    connect(getbulkSelectAct, &QAction::triggered,
            this, [this] { GetFromNodeSelectInstance(2); });

    setAct = new QAction(tr("Set…"), this);
    connect(setAct, &QAction::triggered, this, &MibView::SetFromNode);
    stopAct = new QAction(tr("Stop"), this);
    connect(stopAct, &QAction::triggered, this, &MibView::StopNode);
    tableviewAct = new QAction(tr("Table View"), this);
    connect(tableviewAct, &QAction::triggered,
            this, &MibView::TableViewFromNode);
    varbindsAct = new QAction(tr("Multiple Varbinds…"), this);
    connect(varbindsAct, &QAction::triggered, this, &MibView::VarbindsFromNode);
    watchAct = new QAction(tr("Add to Watches"), this);
    connect(watchAct, &QAction::triggered, this, &MibView::WatchFromNode);
    // A scalar is what a watch can read in one GET; anything else either
    // needs an instance the tree cannot express, or a subtree the Polls
    // feature will walk on a timer. The tooltip says what the action pins.
    watchAct->setToolTip(tr("Pin this object's instance in the watch list "
                            "(a scalar is read in one GET)"));
    // A notification node can be sent from the tree; the main window opens
    // the Trap Sender with its notification OID prefilled.
    sendTrapAct = new QAction(tr("Send Trap…"), this);
    connect(sendTrapAct, &QAction::triggered, this,
            &MibView::SendTrapFromNode);

    // Double-click queries the node, as it does in iReasoning and MG-SOFT: a
    // scalar is read, a table/row/column walks its subtree. Expansion moves to
    // the disclosure arrow and the keyboard, so navigating the tree and
    // querying the agent stop competing for the same gesture.
    setExpandsOnDoubleClick(false);
    connect(this, &QTreeWidget::itemActivated, this, &MibView::NodeActivated);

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
    case MibType::Scalar:
        emit GetFromOid(node->GetOid() + QLatin1String(".0"), 0);
        break;

    // A subtree read is what the user wants from a table, a row or a column:
    // one instance of a column says little, the whole column is the operation.
    case MibType::Table:
    case MibType::Row:
    case MibType::Column:
        emit WalkFromOid(node->GetOid());
        break;

    default:
        item->setExpanded(!item->isExpanded());
        break;
    }
}

void MibView::WalkFromNode()
{
    QTreeWidgetItem *start = nullptr;
    
    if ((start = currentItem()) == nullptr)
        return;

    emit WalkFromOid(static_cast<MibNode*>(start)->GetOid());
}

void MibView::GetFromNode(int op)
{
    QTreeWidgetItem *start = currentItem();
    if (start == nullptr)
        return;

    QString oid(static_cast<MibNode*>(start)->GetOid());
    oid += ".0";
    emit GetFromOid(oid, op);
}

void MibView::GetFromNodePromptInstance(int op)
{
    QTreeWidgetItem *start = currentItem();
    if (start == nullptr)
        return;

    QString oid(static_cast<MibNode*>(start)->GetOid());
    emit GetFromOidPromptInstance(oid, op);
}

void MibView::GetFromNodeSelectInstance(int op)
{
    QTreeWidgetItem *start = currentItem();
    if (start == nullptr)
        return;

    QString oid(static_cast<MibNode*>(start)->GetOid());
    emit GetFromOidSelectInstance(oid, op);
}

void MibView::SetFromNode()
{
    QTreeWidgetItem *start = nullptr;
    
    if ((start = currentItem()) == nullptr)
        return;
    
    emit SetFromOid(static_cast<MibNode*>(start)->GetOid());
}

void MibView::StopNode()
{
    QTreeWidgetItem *start = nullptr;
    
    if ((start = currentItem()) == nullptr)
        return;
    
    emit Stop();
}

void MibView::TableViewFromNode()
{
    QTreeWidgetItem *start = nullptr;
    
    if ((start = currentItem()) == nullptr)
        return;
    
    emit TableViewFromOid(static_cast<MibNode*>(start)->GetOid());
}

void MibView::WatchFromNode()
{
    QTreeWidgetItem *start = nullptr;

    if ((start = currentItem()) == nullptr)
        return;

    // A watch is read with a GET, and only an instance answers one: a
    // scalar's is ".0", exactly what the address bar would carry.
    QString oid(static_cast<MibNode*>(start)->GetOid());
    if (static_cast<MibNode*>(start)->GetKind() == MibType::Scalar)
        oid += QLatin1String(".0");

    emit WatchFromOid(oid);
}

void MibView::SendTrapFromNode()
{
    QTreeWidgetItem *start = currentItem();
    if (start == nullptr)
        return;
    emit SendTrapFromOid(static_cast<MibNode *>(start)->GetOid());
}

void MibView::VarbindsFromNode()
{
    QTreeWidgetItem *start = nullptr;
    
    if ((start = currentItem()) == nullptr)
        return;
    
    QString oid(static_cast<MibNode*>(start)->GetOid());
    emit VarbindsFromOid(oid);
}

void MibView::SelectedNode( QTreeWidgetItem * item, QTreeWidgetItem * old)
{
    BasicMibView::SelectedNode(item, old);

    MibNode *node = static_cast<MibNode*>(item);

    if (node)
    {
        emit NodeDetails(DescribeNode(node->NodeInfo(), Mib()));

        // The OID field wants the instance address for a scalar; the details
        // pane above already has the bare object identifier.
        QString oid(node->GetOid());
        if (node->GetKind() == MibType::Scalar)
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

MibType MibView::CurrentKind()
{
    return currentItem() ? static_cast<MibNode*>(currentItem())->GetKind()
                         : MibType::Node;
}

// Enabled state is derived from the selected node kind once, here, and used
// by both the context menu and the menu bar.
void MibView::UpdateOperationStates()
{
    MibType kind = CurrentKind();
    bool selected = (currentItem() != 0);

    getAct->setEnabled(selected && (kind == MibType::Scalar));
    getnextAct->setEnabled(selected);
    getbulkAct->setEnabled(selected && !agentisv1);
    setAct->setEnabled(selected && ((kind == MibType::Column) ||
                                    (kind == MibType::Scalar)));
    walkAct->setEnabled(selected);
    tableviewAct->setEnabled(selected && ((kind == MibType::Table) ||
                                          (kind == MibType::Row)));
    varbindsAct->setEnabled(selected && ((kind == MibType::Column) ||
                                         (kind == MibType::Scalar)));
    watchAct->setEnabled(selected && (kind == MibType::Scalar));
    sendTrapAct->setEnabled(selected && (kind == MibType::Notification));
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
    menu->addAction(watchAct);
    menu->addAction(sendTrapAct);
}

void MibView::contextMenuEvent ( QContextMenuEvent *event)
{
    MibType kind = CurrentKind();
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
    if (kind == MibType::Column)
    {
        QMenu *get_menu = menu.addMenu(tr("Get"));
        get_menu->addAction(getSelectAct);
        get_menu->addAction(getPromptAct);

        QMenu *getnext_menu = menu.addMenu(tr("Get Next"));
        getnext_menu->addAction(getnextAct);
        getnext_menu->addAction(getnextSelectAct);
        getnext_menu->addAction(getnextPromptAct);

        QMenu *getbulk_menu = menu.addMenu(tr("GETBULK"));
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
    menu.addAction(watchAct);
    menu.addAction(sendTrapAct);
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

    const QString moduleName = module ? module->Name() : QString();
    QAction *editMibAct = menu.addAction(tr("Edit MIB File"));
    QAction *revealMibAct = menu.addAction(tr("Show MIB File in Folder"));
    QAction *unloadMibAct = menu.addAction(tr("Unload MIB"));
    editMibAct->setEnabled(!modulePath.isEmpty());
    revealMibAct->setEnabled(!modulePath.isEmpty());
    unloadMibAct->setEnabled(!moduleName.isEmpty());

    QAction *chosen = menu.exec(event->globalPos());

    if (chosen == editMibAct)
        emit EditMibFile(modulePath);
    else if (chosen == revealMibAct)
        QDesktopServices::openUrl(QUrl::fromLocalFile(QFileInfo(modulePath).absolutePath()));
    else if (chosen == unloadMibAct)
        emit UnloadMibFile(moduleName);
}

//
// MibViewLoader class
//
//

void MibViewLoader::Load(QStringList &modules)
{
    QString module;

    // Per-load timing, reported to the Log tab below, so a slow start can be
    // attributed instead of guessed at.
    QElapsedTimer timer;
    timer.start();

    for (int j=0; j < views.count(); j++)
    {
        if (views[j])
        {
            views[j]->SetDirty();
            views[j]->clear();
        }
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
            // read_mib() fails although the module's symbols sit in the
            // tree. It is loaded; say so.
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
    // empty until something else happens to populate it.
    const qint64 compile_ms = timer.elapsed();
    for (int j = 0; j < views.count(); j++)
    {
        if (!views[j])
            continue;
        const qint64 view_start = timer.elapsed();
        views[j]->Populate();
        emit Timing(tr("Tree view rebuilt in %1 ms (%2 modules compiled in "
                       "%3 ms).")
                        .arg(timer.elapsed() - view_start)
                        .arg(modules.count())
                        .arg(compile_ms));
    }

    // The modules are in: OID-to-name resolution now answers with the real
    // objects, not with the skeleton the tree started from.
    emit LoadFinished();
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

    // Backend builtins such as SNMPv2-MIB are parsed before the preload
    // loop runs, so they never appear in `loaded`, yet the library reports
    // them as loaded and the tree needs their objects (system, sysName).
    if (MibLint::IsBuiltinModule(module->Name()))
        return 1;

    for (const MibModuleInfo *loadedModule : loaded)
        if (loadedModule->Name() == module->Name())
            return 1;

    return 0;
}

// The tree keeps only what the loaded set needs: a node that belongs to a
// loaded module, or an ancestor of one, so the path to every loaded node
// stays navigable.
int MibViewLoader::PruneSubTree(const MibNodeInfo *smiNode)
{
    if (! smiNode) {
        return 1;
    }

    // Nodes that belong to the set of modules we are looking at stay.
    if (IsPartOfLoadedModules(smiNode)) {
        return 0;
    }

    // Prune every node whose child nodes are all pruned: an ancestor of a
    // kept node stays (the recursion keeps it), an ancestor whose last kept
    // child went away goes too.
    for (const MibNodeInfo *childNode = Mib()->Child(smiNode);
         childNode;
         childNode = Mib()->Sibling(childNode)) {
        if (! PruneSubTree(childNode)) {
            return 0;
        }
    }

    return 1;
}

MibType MibViewLoader::KindToMibNodeType(MibKind kind)
{
    switch(kind)
    {
    case MibKind::Node:
    case MibKind::ModuleIdentity:
        return MibType::Node;
    case MibKind::Scalar:
        return MibType::Scalar;
    case MibKind::Table:
        return MibType::Table;
    case MibKind::Row:
        return MibType::Row;
    case MibKind::Column:
        return MibType::Column;
    case MibKind::Notification:
        return MibType::Notification;
    case MibKind::Group:
    case MibKind::NotificationGroup:
        return MibType::Group;
    case MibKind::Compliance:
        return MibType::Compliance;
    case MibKind::Capabilities:
        return MibType::Capabilities;
    case MibKind::Unknown:
    default:
        break;
    }
    
    return MibType::Node;
}

MibNode * MibViewLoader::PopulateSubTree (const MibNodeInfo *smiNode, MibNode *parent, MibNode *sibling)
{
    MibNode *current = nullptr, *prev = nullptr;
    
    if (smiNode)
    {
        current = new MibNode(KindToMibNodeType(smiNode->Kind()), 
                              smiNode, parent, sibling, ShowArcs);
        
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
