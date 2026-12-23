// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MIBVIEW_H
#define MIBVIEW_H

#include <QString>
#include <QFile>
#include <QFileInfo>
#include <QTimer>
#include <QPixmap>
#include <QContextMenuEvent>
#include <QPointer>
#include <QPersistentModelIndex>
#include <QTreeWidget>
#include <QHeaderView>
#include "ui_find.h"
#include "mibnode.h"
#include "mibbackend.h"
#include "mibdescribe.h"

class MibViewLoader;
class QMenu;
class QStyle;

class BasicMibView : public QTreeWidget
{
    Q_OBJECT
    
public:
public:
    BasicMibView ( QWidget * parent = 0 );
    void Populate ();
    void SetDirty();
    void RegisterToLoader(MibViewLoader *loader); 
    void SelectFromOid(const QString& oid);
    // Rebuild this view after a display-only setting changed.
    void RefreshTree();
    // Select and reveal the deepest loaded node that is an exact match or a
    // complete arc prefix of `input`. Returns false when nothing matches.
    bool GoToOid(const QString &input, QString *resolved = nullptr);
public slots:
    // Navigation commands: the menu, the toolbar and the address bar all end
    // up here, so they are public rather than context-menu only.
    void FindFromNode();
    void ExecuteFindNext();

    // SelectFromOid selects the node behind an OID; this variant also
    // expands the path to it, so a restored bookmark becomes visible even
    // when it sits inside collapsed parents.
    void SelectAndRevealFromOid(const QString &oid);

protected slots:
    void ExpandNode( QTreeWidgetItem * item);
    void CollapseNode( QTreeWidgetItem * item);
    void ExpandFromNode();
    void CollapseFromNode();
    void ExecuteFind();
    virtual void SelectedNode( QTreeWidgetItem * item, QTreeWidgetItem * old);

private:
    void Find(bool reevaluate);

signals:
    void SelectedOid(const QString& oid);

protected:
    virtual void contextMenuEvent ( QContextMenuEvent *event);
    QAction *expandAct;
    QAction *collapseAct;
    QAction *findAct;
    
private:
    int isdirty;
    MibViewLoader *MibLoader;

    bool find_back;
    bool find_cs;
    bool find_word;
    // Held across MIB reloads, which clear() the tree: a plain QModelIndex
    // is then dangling and Find-Next resumes at a valid-but-wrong row. The
    // persistent flavour is invalidated by the model instead, and
    // Populate() re-seeds it after every rebuild.
    QPersistentModelIndex find_last;

    Ui_FindDialog find_uid;
    QStringList find_strings;
    QString find_string;
};

class MibView : public BasicMibView
{    
    Q_OBJECT
    
public:
    MibView ( QWidget * parent = 0 );

    void SetCurrentAgentIsV1(bool is_v1) { agentisv1 = is_v1; }

    // Operations menu in the menu bar.  It reuses the actions the tree's
    // context menu shows, so the two paths cannot disagree about what is
    // enabled for the current node.
    void AddOperationsToMenu(QMenu *menu);

signals:
    // The tree knows the module, the main window knows the editor. Emitting a
    // path keeps the two from having to know about each other.
    void EditMibFile(const QString &path);

    // The node belongs to a module the user can remove from the loaded set;
    // the library owns the unload guard for dependencies.
    void UnloadMibFile(const QString &module);

    // The OID as an operation should address it: a scalar gets its ".0"
    // instance appended, because that is what a GET can read. The plain
    // SelectedOid() above is what the object details pane shows.
    void SelectedQueryOid(const QString &oid);

    // A notification node in the tree: the main window opens the Trap Sender
    // prefilled with its notification OID.
    void SendTrapFromOid(const QString &oid);

protected slots:
    void SelectedNode( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void NodeActivated( QTreeWidgetItem * item);
    void WalkFromNode();
    // The three GET variants: the plain operation (appends the ".0" scalar
    // instance), the prompt-instance dialog and the select-instance dialog.
    // @p op is the Agent operation code: 0 GET, 1 GETNEXT, 2 GETBULK.
    void GetFromNode(int op);
    void GetFromNodePromptInstance(int op);
    void GetFromNodeSelectInstance(int op);
    void SetFromNode();
    void StopNode();
    void TableViewFromNode();
    void VarbindsFromNode();
    void WatchFromNode();
    void SendTrapFromNode();

public slots:
    // Agent drives the walk-in-progress flag from outside this class: a
    // pointer-to-member connect cannot reach a protected slot, and this
    // one is cross-class interface.
    void SetWalkInProgress(bool value)
    {
        walkinprogress = value;
        UpdateOperationStates();
    }
    
signals:
    // The selected object, described once by mibdescribe and rendered by
    // whatever pane is listening. Carrying data instead of HTML means the
    // details pane can be restyled without touching the tree.
    void NodeDetails(const MibObjectDetails &details);
    void WalkFromOid(const QString& oid);
    void WatchFromOid(const QString& oid);
    void GetFromOid(const QString& oid, int op);
    void GetFromOidPromptInstance(const QString& oid, int op);
    void GetFromOidSelectInstance(const QString& oid, int op);
    void SetFromOid(const QString& oid);
    void Stop();
    void TableViewFromOid(const QString& oid);
    void VarbindsFromOid(const QString& oid);

protected:
    void contextMenuEvent ( QContextMenuEvent *event);

private:
    MibNode::MibType CurrentKind();
    void UpdateOperationStates();

    QAction *walkAct;
    QAction *getAct;
    QAction *getPromptAct;
    QAction *getSelectAct;
    QAction *getnextAct;
    QAction *getnextPromptAct;
    QAction *getnextSelectAct;
    QAction *getbulkAct;
    QAction *getbulkPromptAct;
    QAction *getbulkSelectAct;
    QAction *setAct;
    QAction *stopAct;
    QAction *tableviewAct;
    QAction *varbindsAct;
    QAction *watchAct;
    QAction *sendTrapAct;

    bool walkinprogress;
    bool agentisv1;
};

class MibViewLoader: public QObject
{
    Q_OBJECT

public:
    void Load (QStringList &);

    // The entries of the last Load() call that did not end up in the tree, in
    // the same form they were passed in (a path when the caller had one). The
    // library needs them twice: to show a row's real state instead of
    // "Pending", and to retry them first on a fresh tree.
    QStringList Failures() const { return failed; }

    // Module names this loader compiled successfully. The library asks for
    // these instead of re-deriving "loaded" from the backend: net-snmp's
    // which_module() answers for modules it has only indexed, and a module
    // pulled in as an import is loaded without ever being requested.
    bool IsModuleLoaded(const QString &module) const;
    MibNode *PopulateSubTree (const MibNodeInfo *smiNode, MibNode *parent, MibNode *sibling);    
    void RegisterView(BasicMibView* view);
    void SetShowArcs(bool show) { ShowArcs = show; }
    bool ShowArcsEnabled() const { return ShowArcs; }

signals:
    void LogError(const QString& text);

    // Where a Load() spent its time, for the Log tab: module compilation and
    // tree building are separate costs, and the difference decides what is
    // worth optimising.
    void Timing(const QString& text);

    // The views were rebuilt after a Load(): the tree, and anything that
    // resolves OIDs against the loaded modules, can now re-run what it had
    // to defer while the compilation was still running.
    void LoadFinished();
    
private:
    MibNode::MibType KindToMibNodeType(MibKind kind);
    int PruneSubTree(const MibNodeInfo *smiNode);
    int IsPartOfLoadedModules(const MibNodeInfo *smiNode);
    
    QList<const MibModuleInfo*> loaded;
    QStringList failed;

    // Registered views, not owned: a view can be destroyed at any time (the
    // SET/GET dialog's tree is stack-scoped), so hold QPointers and skip the
    // dead ones instead of dereferencing freed widgets.
    QList<QPointer<BasicMibView>> views;
    bool ShowArcs = false;
};

#endif /* MIBVIEW_H */
