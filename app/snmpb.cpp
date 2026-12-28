// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <functional>
#include <cerrno>
#include <cstring>
#include <QElapsedTimer>
#include <QAction>
#include <QActionGroup>
#include <QApplication>
#include <QDate>
#include <QFont>
#include <QPalette>
#include <QSettings>
#include <QDockWidget>
#include <QLabel>
#include "miblibrary.h"
#include "mibview.h"
#include "windowpolicy.h"
#include "objectdetails.h"
#include <QTabWidget>
#include <QTimer>
#include <QVBoxLayout>
#include <QEvent>
#include <QSignalBlocker>
#include <QFileInfo>
#include <QProcess>
#include <QDir>
#include <QMessageBox>
#include <QInputDialog>
#include <QLineEdit>
#include <QFileDialog>
#include <QFile>
#include <QJsonDocument>
#include "snmpb.h"
#include "apppaths.h"
#include "manualhelp.h"
#include "mibbackend.h"
#include "devicesnapshot.h"
#include "snapshotdialog.h"
#include "mibmodule.h"
#include "agent.h"
#include "operationbar.h"
#include "trap.h"
#include "logsnmpb.h"
#include "mibeditor.h"
#include "discovery.h"
#include "watchpanel.h"
#include "pollpanel.h"
#include "bookmarks.h"
#include "miboidutil.h"
#include "valueparser.h"

#include "agentprofile.h"
#include "usmprofile.h"
#include "preferences.h"
#include "agentsimulator.h"

// The wire library's version string for the about box comes through the
// runtime's own helper (the library's headers stay out of the app TUs);
// OpenSSL's own version string for the same box.
#include <openssl/opensslv.h>
#ifndef _WIN32
#include <unistd.h>   // setuid/getuid (the root drop in the ctor)
#endif

#include "netsnmp_runtime.h"

// Extensions describe the contents, not the old Unix-daemon habit: the
// two files QSettings parses are INI; boot_counter.dat and usm_users.dat
// keep snmp++'s opaque formats (the migration contract: they predate the
// engine swap and must stay readable across it -- ADR 0010). The settings
// proper are not files at all on macOS and Windows -- see apppaths.h.
#define BOOT_COUNTER_CONFIG_FILE "boot_counter.dat"
#define USM_USERS_CONFIG_FILE    "usm_users.dat"
#define AGENTS_CONFIG_FILE       "agents.ini"
#define LOG_CONFIG_FILE          "log.ini"


Snmpb::~Snmpb()
{
    // Tear down in dependency order rather than Qt's child order, which is
    // unspecified between these: the discovery thread must be stopped (and
    // waited for) first; the Agent owns the engine and the notification
    // listeners. Then the runtime unloads what its Init loaded (the
    // OpenSSL legacy provider -- after the last cipher use, so a leak
    // check sees it released).
    delete discovery;
    delete agent;
    NetSnmpRuntime::Shutdown();
}

Snmpb::Snmpb()
{
    // The trap window is created in BindToGUI(), i.e. after the agent has
    // already opened its notification sockets. A notification can therefore
    // arrive while `trap` does not exist yet -- including inside the modal
    // dialogs of CheckForConfigFiles(). A defined null turns that into "drop
    // one notification" instead of a crash.
    trap = nullptr;

    // First thing to do is to give up root privileges that allow permission to
    // bind on privileged ports (<1024). This is needed to bind on 
    // the RFC-defined trap port number 162 on UNIX machines.
    prefs = new Preferences(this);
#ifndef WIN32 
    // Allows to bind on privileged ports only if it is the standard trap port...
    if (! (prefs->ShouldListenStdTrapPort4() || prefs->ShouldListenStdTrapPort6()))
    {
        // The report cannot go to the Log tab yet (the window does not
        // exist); BindToGUI() drains these into it first thing.
        if (setuid(getuid()) < 0)
            startup_warnings << tr("Unable to drop root privileges: %1")
                .arg(QString::fromLatin1(std::strerror(errno)));
    }
#endif
    // The wire runtime's net-snmp initialisation (transport, USM, alarms)
    // has to exist before the Agent's trap listener starts; the MIB tree is
    // the MIB backend's alone.
    NetSnmpRuntime::Init();
    agent = new Agent(this);
    start_issuccess = agent->GetStartupResult(start_msg);    
#ifndef WIN32 
    // Drop root privileges
    if (setuid(getuid()) < 0)
    {
        startup_warnings << tr("Unable to drop root privileges: %1")
            .arg(QString::fromLatin1(std::strerror(errno)));
    }
#endif
    // Note: beware as anything BEFORE this point is run as root on UNIX ... 

    CheckForConfigFiles();
}

void Snmpb::BindToGUI(QMainWindow* mw)
{
    if (start_issuccess == false)
    {
        QMessageBox::critical(nullptr, tr("SnmpB"), start_msg, QMessageBox::Ok);

        // The old "desperate measures" wiped ALL of QSettings here --
        // bookmarks, MIB paths, the engine ID, the UI state -- because one
        // session construction failed (a transient socket error was
        // enough), while the files a restart actually needs (agents.ini,
        // usm_users.dat) live in the data directory and were never
        // touched. The only stored state that can block a restart is the
        // two transport flags; reset exactly those and keep the rest.
        {
            QSettings settings;
            settings.setValue("network/enableipv4", true);
            settings.setValue("network/enableipv6", true);
            settings.sync();
        }
        exit (-1);
    }
    else
    {
        if (start_msg != "")
            QMessageBox::warning(nullptr, tr("SnmpB"), start_msg, QMessageBox::Ok);
        agent->StartTrapTimer();
    }

    w.setupUi(mw);
    mainwin = mw;

    // Settings -> Language: one entry per embedded catalog plus English.
    // The names are native; the label goes through the MainW context so the
    // menu reads like the rest of the UI. Accepting a choice stores it and
    // restarts the application; live retranslation would need a retranslate
    // pass over every widget.
    {
        struct LangEntry { const char *code, *name; };
        // Names stay in their native language on purpose: the menu has
        // to stay readable no matter which language the UI uses.
        static const LangEntry langs[] = {
            {"",      "English"},
            {"uk_UA", "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430"},
            {"zh_CN", "\u7B80\u4F53\u4E2D\u6587"},
            {"ru_RU", "\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},
            {"sv_SE", "Svenska"},
            {"el_GR", "\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC"},
            {"fr_FR", "Fran\u00E7ais"},
            {"it_IT", "Italiano"},
            {"es_ES", "Espa\u00F1ol"},
            {"pt_PT", "Portugu\u00EAs"},
        };
        const QString current =
            QSettings().value("app/language").toString();
        auto *group = new QActionGroup(w.menuLanguage);
        for (const LangEntry &lang : langs)
        {
            auto *action = w.menuLanguage->addAction(
                QString::fromUtf8(lang.name));
            action->setCheckable(true);
            action->setChecked(current == QString::fromUtf8(lang.code));
            action->setData(QString::fromUtf8(lang.code));
            group->addAction(action);
            connect(action, &QAction::triggered, this, [this, action, group]
            {
                if (!ChangeLanguage(action->data().toString(),
                                    action->text()))
                {
                    // Declined: put the mark back on the active language.
                    const QString cur =
                        QSettings().value("app/language").toString();
                    for (QAction *a : group->actions())
                        a->setChecked(a->data().toString() == cur);
                }
            });
        }
    }

    // F1 anywhere opens the manual page for what is focused (ADR 0009).
    HelpBroker::Install();

    // Screenshot hook for the manual (tools/help-shots.sh). Started after
    // the window is up so the first grab sees the filled tree.
    if (qEnvironmentVariableIsSet("SNMPB_SHOTS"))
        QTimer::singleShot(3500, this, &Snmpb::TakeHelpShots);

    // The tree describes a node; the pane renders it. Connected here rather
    // than in the .ui file because the signal carries a struct, which a
    // Designer connection cannot express.
    connect(w.MIBTree, &MibView::NodeDetails,
            w.NodeInfo, &ObjectDetails::SetDetails);

    prefs->RestoreWindowGeometry(*mw);
    static auto saver = std::bind(&Preferences::SaveWindowGeometry, std::ref(*mw));
    connect(QApplication::instance(), &QCoreApplication::aboutToQuit, saver);

    // QSettings writes its file on sync() and says nothing when the directory
    // is not writable. CheckForConfigFiles() already told the user, before the
    // main window existed; keep the same sentence in the Log tab so it is not
    // lost with a dismissed dialog.
    if (!startup_warning.isEmpty())
        w.LogOutput->appendPlainText(startup_warning);
    // The setuid() failures from the constructor (no window existed yet).
    for (const QString &warning : std::as_const(startup_warnings))
        w.LogOutput->appendPlainText(warning);
    startup_warnings.clear();

    connect(&loader, SIGNAL ( LogError(QString) ),
            w.LogOutput, SLOT ( appendPlainText(QString) ));

    // Where each MIB load spent its time; see MibViewLoader::Load.
    connect(&loader, SIGNAL ( Timing(QString) ),
            w.LogOutput, SLOT ( appendPlainText(QString) ));

    // Creation order is VERY important here
    logsnmpb = new LogSnmpb(this);
    modules = new MibModule(this);
    apm = new AgentProfileManager(this);
    prefs->Init();
    trap = new Trap(this);
    agent->Init();
    upm = new USMProfileManager(this);
    // The trap receiver started before the USM profiles existed (the
    // Agent's constructor runs first); restart it so the receiver's
    // v3 users are in (stage 3b).
    if (agent && agent->IsTrapReceiverListening())
        agent->RestartTrapReceiver();
    editor = new MibEditor(this);
    discovery = new Discovery(this);

    // The library is the module collection; it must exist before the workspace
    // puts it next to the other result pages.
    library = new MibLibrary(this);

    // The watch panel asks the agent for values and the bookmark manager
    // asks the tree and the profile list for restore targets, so both need
    // to exist before the wiring below. The poll panel is a monitor of its
    // own: it reads the profile list, the address bar and the agent.
    watchpanel = new WatchPanel(this);
    pollpanel = new PollPanel(this);
    bookmarks = new BookmarkManager(this);
    bookmarks->Load();

    // Re-parent the 2.0 tab pages into a dock + result area before the first
    // TabSelected() call. Must happen after the objects exist (the editor
    // window takes ownership of its page), but before anything reads TabW.
    BuildWorkspace(mw);
    // Connect some signals
    connect(w.actionManageAgentProfiles, &QAction::triggered,
            this, &Snmpb::ManageAgentProfiles);
    connect(w.actionManageUSMProfiles, &QAction::triggered,
            this, &Snmpb::ManageUSMProfiles);
    connect(w.actionPreferences, &QAction::triggered,
            this, &Snmpb::ManagePreferences);
    connect(w.actionTestAgent, &QAction::triggered,
            this, &Snmpb::ShowAgentSimulator);
    connect(w.actionTrapSender, &QAction::triggered, this,
            [this]() { ShowTrapSender(); });
    connect(w.actionTakeSnapshot, &QAction::triggered, this,
            &Snmpb::TakeDeviceSnapshot);
    connect(w.actionCompareSnapshots, &QAction::triggered, this,
            &Snmpb::ShowSnapshotCompare);
    connect(agent, &Agent::SnapshotFinished, this, [this](bool ok) {
        if (!ok)
        {
            if (!agent->LastSnapshotError().isEmpty())
                QMessageBox::warning(mainwin, tr("Device Snapshot"),
                                     agent->LastSnapshotError());
            return;
        }
        const QString start = AppPaths::ExportFilePath(
            QStringLiteral("snmpb-snapshot-%1.json")
                .arg(QDate::currentDate().toString(Qt::ISODate)));
        const QString path = QFileDialog::getSaveFileName(
            mainwin, tr("Save Device Snapshot"), start,
            tr("JSON files (*.json)"));
        if (path.isEmpty())
            return;
        QFile file(path);
        if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate) ||
            file.write(QJsonDocument(DeviceSnapshot::ToJson(agent->LastSnapshot()))
                           .toJson(QJsonDocument::Indented)) < 0)
        {
            QMessageBox::warning(mainwin, tr("Device Snapshot"),
                                 tr("Could not write %1: %2")
                                     .arg(path, file.errorString()));
            return;
        }
        w.LogOutput->appendPlainText(tr("Snapshot saved to %1").arg(path));
    });
    connect(w.MIBTree, &MibView::SendTrapFromOid,
            this, &Snmpb::ShowTrapSender);
    // Automated-verification hook (same family as SNMPB_AUTO_QUIT_MS):
    // open the agent simulator at startup so a scripted harness can reach it
    // without driving menus.
    if (qEnvironmentVariableIsSet("SNMPB_TEST_AGENT"))
        QTimer::singleShot(0, this, &Snmpb::ShowAgentSimulator);

    // Tools -> Trap Receiver: releases or re-opens the notification ports
    // without quitting, which is what a user needs when another tool wants
    // port 162. The checkmark is the persisted user intent.
    w.actionTrapReceiver->setChecked(agent->IsTrapReceiverEnabled());
    connect( w.actionTrapReceiver, &QAction::toggled, this,
             [this](bool on) { agent->SetTrapReceiverEnabled(on); } );

    // The action check mark is the persisted intent; the trap tab's status
    // line carries the actual listening state or the bind error. The agent
    // emits this whenever the intent is applied or a reopen is attempted.
    connect( agent, &Agent::TrapReceiverChanged, this, [this] {
        const bool enabled = agent->IsTrapReceiverEnabled();
        QSignalBlocker block(w.actionTrapReceiver);
        w.actionTrapReceiver->setChecked(enabled);
        if (trap)
            trap->SetListenStatus();
    } );

    // A persisted enabled receiver that could not open during construction
    // gets one retry once the window exists, so a privileged-port elevation
    // prompt has a parent. Disabled stays disabled.
    QTimer::singleShot(0, this, [this] {
        if (agent && agent->IsTrapReceiverEnabled()
            && !agent->IsTrapReceiverListening())
            agent->SetTrapReceiverEnabled(true);
    });
    connect(w.helpAboutAction, &QAction::triggered, this, &Snmpb::AboutBox);
    connect(w.fileExportTrapsAction, &QAction::triggered,
            trap, &Trap::ExportAllTraps);

    // The query pane owns its own export and filter, because it is the only
    // widget that knows which rows are visible.
    connect(w.fileExportResultsAction, &QAction::triggered,
            w.Query, &QueryView::exportCsv);
    connect(w.actionFindInResults, &QAction::triggered,
            w.Query, &QueryView::focusFilter);

    // Operations started from the result pane: the global OID bar, a row's
    // detail window and its context menu all go through the same Agent slots
    // the tree menu uses, so there is one implementation of GET, WALK and SET,
    // not three.
    connect(w.Query, &QueryView::resultsActivated,
            this, &Snmpb::ShowQueryResults);
    WireOperations(w.Query);
    // The scoped row refresh is QueryView-only: the OID bar has no row
    // to stay inside of, so it lives outside the shared template.
    connect(w.Query, &QueryView::refreshRequested,
            agent, &Agent::RefreshOid);
    connect(w.Query, &QueryView::cellDetailsRequested,
            agent, &Agent::ShowCellDetails);
    WireOperations(operations);
    connect(operations, &OperationBar::setRequested,
            agent, &Agent::SetFrom);
    connect(w.Query, &QueryView::setValueRequested,
            agent, &Agent::SetFromValue);
    connect(w.Query, &QueryView::rowStatusRequested,
            agent, &Agent::SetRowStatus);

    // Selecting a node fills the OID field with the address a GET can use: a
    // scalar gets its .0 instance. iReasoning does the same, and it is what
    // makes "select, press Get" work without retyping. The result table feeds
    // the same field when a row is selected.
    connect( w.MIBTree, &MibView::SelectedQueryOid,
             operations, &OperationBar::setOid );
    connect( w.Query, &QueryView::oidSelected,
             operations, &OperationBar::setOid );
    connect( agent, &Agent::StartWalk,
             operations, &OperationBar::setWalkInProgress );

    // The Operations menu offers the same node-scoped actions as the MIB
    // tree's context menu; Stop and the varbinds dialog are the application-
    // wide ones, because they are not tied to a single selected node.
    w.MIBTree->AddOperationsToMenu(w.menuOperations);
    w.menuOperations->addSeparator();
    w.menuOperations->addAction(w.actionMultipleVarbinds);
    w.menuOperations->addAction(w.actionStop);

    connect(w.actionViewTree, &QAction::triggered, this, &Snmpb::ShowTreeTab);
    connect(w.actionViewModules, &QAction::triggered, this, &Snmpb::ShowModulesTab);
    connect(w.actionViewEditor, &QAction::triggered, this, &Snmpb::ShowEditorTab);
    connect(w.actionViewDiscovery, &QAction::triggered, this, &Snmpb::ShowDiscoveryTab);
    connect(w.actionViewTraps, &QAction::triggered, this, &Snmpb::ShowTrapsTab);
    connect(w.actionViewLog, &QAction::triggered, this, &Snmpb::ShowLogTab);
    connect(w.actionViewWatches, &QAction::triggered, this, &Snmpb::ShowWatchesTab);
    connect(w.actionViewPolls, &QAction::triggered, this, &Snmpb::ShowPollsTab);

    // Polls. The Polls menu's two entries: create opens the dialog, manage
    // raises the page that is the managed list. Nothing else to route: the
    // panel owns its timers.
    connect(w.actionCreatePoll, &QAction::triggered, this, &Snmpb::CreatePoll);
    connect(w.actionManagePolls, &QAction::triggered, this, &Snmpb::ShowPollsTab);

    // Bookmarks. The menu's stored list is rebuilt by the manager on every
    // show; the two fixed entries route here.
    bookmarks->AttachMenu(w.menuBookmarks);

    // The watch list's Object labels resolve against the loaded modules;
    // until the asynchronous load finishes they would come back as the
    // "iso." skeleton walk, so they are re-resolved once it lands. The poll
    // chart's series labels follow the same rule.
    connect(&loader, &MibViewLoader::LoadFinished,
            watchpanel, &WatchPanel::resolveLabels);
    connect(&loader, &MibViewLoader::LoadFinished,
            pollpanel, &PollPanel::updateDetails);
    connect(w.actionBookmarkThisOid, &QAction::triggered,
            this, &Snmpb::BookmarkCurrentOid);
    connect(w.actionManageBookmarks, &QAction::triggered,
            bookmarks, &BookmarkManager::Manage);
    connect( bookmarks, &BookmarkManager::restoreRequested,
             this, &Snmpb::RestoreBookmark );
    // Bookmarking needs something to name: the action follows the address
    // bar, the same field every other operation reads.
    connect( operations, &OperationBar::oidEdited, this, [this](QString oid) {
        w.actionBookmarkThisOid->setEnabled(!oid.trimmed().isEmpty());
    } );
    w.actionBookmarkThisOid->setEnabled(!operations->currentOid().isEmpty());

    // Watches. The panel asks for the address bar's OID through its signal,
    // so it stays independent of where that OID came from; a result row's
    // context menu names its own OID explicitly.
    connect( watchpanel, &WatchPanel::addFromOidRequested, this, [this] {
        watchpanel->addFromOid(operations->currentOid());
    } );
    connect( w.Query, &QueryView::watchRequested,
             watchpanel, &WatchPanel::addFromOid );
    connect( w.Query, &QueryView::watchRequested,
             this, &Snmpb::ShowWatchesTab );
    connect( w.MIBTree, &MibView::WatchFromOid,
             watchpanel, &WatchPanel::addFromOid );
    connect( w.MIBTree, &MibView::WatchFromOid,
             this, &Snmpb::ShowWatchesTab );

    // "Find in MIB tree" from a result row, a table cell or the inspector:
    // the same jump the Go to OID action makes, minus the input dialog.
    // The failure message reuses the Go to OID strings so the catalogs
    // gain no new entries for a rare corner (rows and cells come from
    // loaded MIB nodes almost always).
    connect( w.Query, &QueryView::findInTreeRequested, this,
             [this](const QString &oid) {
        ShowTreeTab();
        QString resolved;
        if (!w.MIBTree->GoToOid(oid, &resolved))
        {
            QMessageBox::information(
                mainwin, tr("Go to OID"),
                tr("No loaded MIB node matches OID %1. Load the module that "
                   "defines it in Tools -> MIB Library.").arg(oid));
        }
    } );

    // Find is routed by focus: the MIB tree when the main window is active,
    // the editor when its window is -- the actions must never point at an
    // invisible widget.
    connect(w.actionFind, &QAction::triggered, this, &Snmpb::Find);
    connect(w.actionGoToOid, &QAction::triggered, this, &Snmpb::GoToOid);
    connect(w.actionFindNext, &QAction::triggered, this, &Snmpb::FindNext);
    connect(w.actionReloadMibs, &QAction::triggered, this, &Snmpb::ReloadMibs);
    connect(w.actionImportMibs, &QAction::triggered, library, &MibLibrary::Import);
    // Reload MIB Index (F5) has no menu entry: the MIB world keeps one
    // front door, Tools > MIB Library. The action still belongs to this
    // window, or its shortcut would fire nowhere.
    mainwin->addAction(w.actionReloadMibs);
    connect(w.actionMibLibrary, &QAction::triggered, this, &Snmpb::ShowModulesTab);

    // Editing a module always goes through the library: it is the only place
    // that knows which file a module name belongs to.
    connect(library, &MibLibrary::EditRequested,
            editor, qOverload<QString>(&MibEditor::MibFileOpen));
    // The library's New button is the one creation path into the editor;
    // the main window's File menu no longer carries document commands.
    connect(library, &MibLibrary::NewRequested,
            editor, &MibEditor::MibFileNew);
    connect(w.MIBTree, &MibView::EditMibFile,
            editor, qOverload<QString>(&MibEditor::MibFileOpen));
    connect(w.MIBTree, &MibView::UnloadMibFile,
            library, &MibLibrary::UnloadModule);

    connect(w.actionExpandAll, &QAction::triggered,
            w.MIBTree, &QTreeWidget::expandAll);
    connect(w.actionCollapseAll, &QAction::triggered,
            w.MIBTree, &QTreeWidget::collapseAll);
    connect(w.actionHelpShortcuts, &QAction::triggered,
            this, &Snmpb::HelpShortcuts);
    connect(w.actionHelpManual, &QAction::triggered,
            this, &Snmpb::HelpManual);
    connect(w.actionAboutQt, &QAction::triggered, qApp, &QApplication::aboutQt);


    // The loader needs the display setting before the tree is populated.
    loader.SetShowArcs(prefs->GetShowNodeArcs());
    // Register every MIB tree to the MIB loader object
    w.MIBTree->RegisterToLoader(&loader);

    // The tree is built once the loader knows about it. In 2.0 this happened
    // as a side effect of selecting the tree tab; the tree is now permanent.
    //
    // The load itself is deferred to the first event-loop turn: compiling the
    // preload set takes seconds on a real collection, and the window is only
    // shown after this constructor returns, so a synchronous load here keeps
    // the user staring at an empty desktop. main() shows the window right
    // after BindToGUI(), so a zero-timer lands after the first paint: the
    // window is on screen and interactive while the MIBs compile, and the
    // tree fills in as soon as they are parsed.
    QTimer::singleShot(0, this, [this] {
        QElapsedTimer startup;
        startup.start();

        // Scan first: the compile resolves paths and error positions through
        // the index, and MibModule's constructor no longer does it pre-paint.
        // This is the cold-start collection walk; on a warm cache it is a
        // few file-stat calls.
        modules->ScanIndex();

        modules->Refresh();

        // A rebuild replaces every item, so the tree comes back fully
        // collapsed and looks like it lost everything. Open the first levels
        // again -- the same thing ReloadMibs() does on the slow path.
        w.MIBTree->expandToDepth(2);

        w.LogOutput->appendPlainText(tr(
            "Startup MIB load finished in %1 ms. The Log tab reports where "
            "each load spent its time (compilation vs tree build).")
            .arg(startup.elapsed()));
    });
}

Ui_MainW* Snmpb::MainUI()
{
    return (&w);
}

QWidget* Snmpb::MainWindow()
{
    return mainwin;
}

/*
 * The 2.x workspace.
 *
 * 2.0 had six peer tabs: Tree, Modules, Editor, Discovery, Traps, Log. Two of
 * them were the same question asked twice ("where is this object" vs "which
 * files do I have"), one of them was an editor that vanished when you switched
 * to the tree, and the tree -- the thing you navigate with -- disappeared
 * whenever you looked at results.
 *
 * This workspace keeps the same widgets but gives them the shape every professional tool
 * uses: navigation pinned left, results tabbed in the centre, the editor a
 * document of its own.
 */
void Snmpb::BuildWorkspace(QMainWindow *mw)
{
    // Left: the tree with the object details underneath it. That pair already
    // exists as NodeInfoSplitter inside the old "MIB Tree" tab.
    explorerDock = new QDockWidget(tr("MIB Explorer"), mw);
    explorerDock->setObjectName(QLatin1String("MibExplorerDock"));
    explorerDock->setAllowedAreas(Qt::LeftDockWidgetArea | Qt::RightDockWidgetArea);
    explorerDock->setFeatures(QDockWidget::DockWidgetMovable |
                              QDockWidget::DockWidgetFloatable);
    explorerDock->setWidget(w.NodeInfoSplitter);

    // The tree is the working surface; the details pane is read once per
    // selection. Two thirds to one third is enough to show every OBJECT-TYPE
    // clause of a typical object without scrolling, and the splitter is there
    // for the objects whose DESCRIPTION runs long.
    w.NodeInfoSplitter->setStretchFactor(0, 3);
    w.NodeInfoSplitter->setStretchFactor(1, 1);
    w.NodeInfoSplitter->setSizes({620, 300});
    w.MIBTree->setMinimumHeight(160);
    w.NodeInfo->setMinimumHeight(200);

    // Section headers, in the same voice as the labels inside the details
    // pane: quiet, small, and not competing with the content.
    for (QLabel *header : {w.MIBTreeL, w.NodeInfoL})
    {
        QFont font = header->font();
        if (font.pointSizeF() > 0)
            font.setPointSizeF(qMax(7.5, font.pointSizeF() - 0.5));
        font.setWeight(QFont::DemiBold);
        header->setFont(font);

        QColor muted = mw->palette().color(QPalette::Text);
        const QColor base = mw->palette().color(QPalette::Base);
        muted = QColor((muted.red() + base.red()) / 2,
                       (muted.green() + base.green()) / 2,
                       (muted.blue() + base.blue()) / 2);
        header->setStyleSheet(QStringLiteral("color: rgb(%1,%2,%3);")
                                  .arg(muted.red())
                                  .arg(muted.green())
                                  .arg(muted.blue()));
    }

    mw->addDockWidget(Qt::LeftDockWidgetArea, explorerDock);

    // Centre: one result area. Pages are moved, not rebuilt, so their layouts
    // and signal wiring are untouched. QueryLayout was the lower half of the
    // old Tree tab; the rest are the former peer tabs.
    workspace = new QTabWidget(mw);
    workspace->setObjectName(QLatin1String("Workspace"));
    workspace->setDocumentMode(true);
    workspace->setMovable(true);
    workspace->addTab(w.QueryLayout,  tr("Query Results"));
    workspace->addTab(watchpanel,     tr("Watches"));
    workspace->addTab(pollpanel,      tr("Polls"));
    workspace->addTab(w.TrapsTab,     tr("Trap Receiver"));
    workspace->addTab(w.LogTab,       tr("Log"));
    workspace->addTab(w.DiscoveryTab, tr("Discovery"));
    workspace->addTab(library,        tr("MIB Library"));

    // The editor becomes a window of its own, like any editor worth the name.
    // Its page has to be re-parented before TabW is destroyed, below.
    editor->AttachWindow(w.EditorTab);

    // The operation bar belongs above the tabs, not inside one page: the OID
    // and the operations that read it are session state, and the user may be
    // on the trap list when the next thing he wants is a walk.
    operations = new OperationBar(mw);

    auto *central = new QWidget(mw);
    auto *central_layout = new QVBoxLayout(central);
    central_layout->setContentsMargins(6, 4, 6, 0);
    central_layout->setSpacing(0);
    central_layout->addWidget(operations);
    central_layout->addWidget(workspace, 1);

    // setCentralWidget() deletes the previous central widget, i.e. TabW. That
    // is intended: every page worth keeping has been re-parented by now. The
    // generated pointer is cleared so a later use cannot dereference it.
    mw->setCentralWidget(central);
    w.TabW = nullptr;

    mw->resizeDocks({explorerDock}, {380}, Qt::Horizontal);
    mw->installEventFilter(this);
}

bool Snmpb::eventFilter(QObject *obj, QEvent *event)
{
    // Close the editor together with the main window. Otherwise closing the
    // main window with the editor open leaves an orphan process window, since
    // lastWindowClosed() only fires once the editor is closed too.
    if (obj == mainwin && event->type() == QEvent::Close)
        editor->CloseWindow();

    return QObject::eventFilter(obj, event);
}

Agent* Snmpb::AgentObj()
{
    return (agent);
}

Trap* Snmpb::TrapObj()
{
    return (trap);
}

MibViewLoader* Snmpb::MibLoaderObj()
{
    return (&loader);
}

MibModule* Snmpb::MibModuleObj()
{
    return (modules);
}

MibEditor* Snmpb::MibEditorObj()
{
    return (editor);
}

AgentProfileManager* Snmpb::APManagerObj()
{
    return (apm);
}

USMProfileManager* Snmpb::UPManagerObj()
{
    return (upm);
}

Preferences* Snmpb::PreferencesObj()
{
    return (prefs);
}

void Snmpb::CheckForConfigFiles()
{
    QSettings settings;

    // The directory, not the file: QSettings writes through a temporary file
    // in the same directory and renames it, so a writable file in a read-only
    // directory cannot be saved either. QSettings' own isWritable() answers
    // for the backend as a whole (and is all there is on Windows), so both
    // tests are kept.
    const QFileInfo file(settings.fileName());
#ifndef WIN32
    const QDir dir(file.absolutePath());
    const bool dir_usable = dir.exists()
                                ? QFileInfo(dir.absolutePath()).isWritable()
                                : dir.mkpath(QStringLiteral("."));
#else
    const bool dir_usable = true;
#endif

    if (settings.isWritable() && dir_usable)
        return;

    // One modal, here, before the main window exists: the settings cannot be
    // saved and nobody finds out until the next start, when the work is gone.
    // The same sentence also goes to the Log tab once there is one (BindToGUI)
    // so a dismissed dialog is not the only copy.
    startup_warning =
        tr("Settings cannot be saved: %1 is not writable.\n\n"
           "Profiles, MIB paths and the window layout will be lost when SnmpB "
           "exits. Fix the permissions of that directory, or point "
           "XDG_CONFIG_HOME at a directory you own.")
            .arg(file.absolutePath());

    QMessageBox::warning(nullptr, tr("SnmpB"), startup_warning, QMessageBox::Ok);
}

QString Snmpb::GetBootCounterConfigFile()
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(BOOT_COUNTER_CONFIG_FILE);
}

QString Snmpb::GetUsmUsersConfigFile()
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(USM_USERS_CONFIG_FILE);
}

QString Snmpb::GetAgentsConfigFile()
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(AGENTS_CONFIG_FILE);
}

QString Snmpb::GetLogConfigFile()
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(LOG_CONFIG_FILE);
}

void Snmpb::ManageAgentProfiles(bool)
{
    // Same preamble as the toolbar button next to the agent combo: state which
    // profile the application is using before the dialog decides what to show,
    // otherwise the dialog opens on the profile it displayed last.
    apm->SetSelectedAgent(w.AgentProfile->currentText());
    apm->Execute();
}

void Snmpb::ManageUSMProfiles(bool)
{
    upm->Execute();
}

bool Snmpb::ChangeLanguage(const QString &locale, const QString &name)
{
    QSettings settings;
    if (locale == settings.value("app/language").toString())
        return true;
    // The catalogs cover the main window and every dialog, but the
    // session's runtime-built texts (query rows, trap rows, log lines)
    // stay in the old language until the widgets are rebuilt. A restart
    // applies the choice everywhere; the new process takes over the
    // command line so an opened file survives the handover.
    const auto answer = QMessageBox::question(nullptr, tr("SnmpB"),
        tr("Switch the interface language to %1? The application will "
           "restart.").arg(name),
        QMessageBox::Yes | QMessageBox::No, QMessageBox::Yes);
    if (answer != QMessageBox::Yes)
        return false;
    settings.setValue("app/language", locale);
    // Release the trap socket before the replacement process starts: the old
    // instance holds port 162 until it exits, which makes Windows refuse the
    // new instance's bind. This closes the listeners without changing the
    // persisted user intent, so the new process restores the same state.
    settings.sync();
    if (agent)
        agent->ReleaseTrapReceiverForRestart();
    QProcess::startDetached(QCoreApplication::applicationFilePath(),
                            QCoreApplication::arguments().mid(1));
    QCoreApplication::quit();
    return true;
}

void Snmpb::ManagePreferences(bool)
{
    prefs->Execute();
}

/*
 * Navigation. Each menu entry now names a place, not a tab index: the tree is
 * a dock, the editor is a window, the rest are pages of the result area.
 */
void Snmpb::ShowTreeTab()
{
    explorerDock->show();
    explorerDock->raise();
    w.MIBTree->setFocus();
}

void Snmpb::ShowModulesTab()   { workspace->setCurrentIndex(ModulesPage); }
void Snmpb::ShowEditorTab()    { editor->ShowWindow(); }
void Snmpb::ShowDiscoveryTab() { workspace->setCurrentIndex(DiscoveryPage); }
void Snmpb::ShowTrapsTab()     { workspace->setCurrentIndex(TrapPage); }
void Snmpb::ShowLogTab()       { workspace->setCurrentIndex(LogPage); }
void Snmpb::ShowWatchesTab()   { workspace->setCurrentIndex(WatchPage); }
void Snmpb::ShowPollsTab()     { workspace->setCurrentIndex(PollPage); }

QString Snmpb::OperationBarOid() const
{
    return operations->currentOid();
}

void Snmpb::RestoreBookmark(const QString &oid, const QString &profile)
{
    // The agent first: the address bar and every operation read that
    // selection, and restoring the OID without its agent would answer for
    // a different device than the bookmark names.
    if (!profile.isEmpty())
    {
        const int index = w.AgentProfile->findText(profile);
        if (index < 0)
        {
            // Cause plus remedy, in the log where it is not lost with a
            // dismissed dialog.
            w.LogOutput->appendPlainText(
                tr("The bookmark's agent \"%1\" no longer exists; the "
                   "currently selected agent stays in use. Re-add the "
                   "profile or edit the bookmark.").arg(profile));
        }
        else
        {
            w.AgentProfile->setCurrentIndex(index);
        }
    }

    // The object behind the instance OID: the tree selects nodes, and the
    // selection fills the address bar (scalars get their ".0" back).
    const MibNodeInfo *node = MibNodeForOid(oid);
    if (!node)
    {
        w.LogOutput->appendPlainText(
            tr("The bookmarked OID %1 does not resolve to an object in "
               "the loaded MIB modules. Load its module, or check the "
               "bookmark.").arg(oid));
        return;
    }

    ShowTreeTab();
    w.MIBTree->SelectAndRevealFromOid(node->OidString());
}

// Both the OID bar and a result row's detail window describe an operation with
// the same signal names. One routing table keeps them from drifting apart.
// The template parameter is what makes pointer-to-member connects possible
// here: OperationBar and QueryView share the signal names but no base class.
template<typename Source>
void Snmpb::WireOperations(Source *source)
{
    connect(source, &Source::getRequested, agent, &Agent::GetOid);
    connect(source, &Source::getNextRequested, agent, &Agent::GetNextOid);
    connect(source, &Source::getBulkRequested, agent, &Agent::GetBulkOid);
    connect(source, &Source::walkRequested, agent, &Agent::WalkFrom);
    connect(source, &Source::tableRequested, agent, &Agent::TableViewFrom);
    connect(source, &Source::stopRequested, agent, &Agent::Stop);
    // SET is the one operation whose two sources differ: the bar has no value
    // to offer, the row inspector does. Each is wired where it is created.
}

void Snmpb::ShowQueryResults()
{
    if (!workspace)
        return;

    // Deferred by one event-loop turn on purpose: a menu action fires before
    // its menu closes, and closing a QMenu hands the focus back to the widget
    // that opened it. Raising immediately would be undone a millisecond later.
    QTimer::singleShot(0, this, [this]() {
        workspace->setCurrentWidget(w.QueryLayout);

        // The MIB editor is a window of its own and can be on top of the main
        // window; a query started from the main window must not leave its
        // results behind another window. activateWindow() is skipped when the
        // main window is already active: on X11 it asks the window manager for
        // focus, which restores the widget that had it and would undo the
        // setFocus() below.
        if (mainwin && !mainwin->isActiveWindow())
        {
            mainwin->raise();
            mainwin->activateWindow();
        }

        w.Query->focusResults();
    });
}

void Snmpb::GoToOid()
{
    bool ok = false;
    const QString typed = QInputDialog::getText(
        mainwin, tr("Go to OID"),
        tr("OID (dotted numeric, for example 1.3.6.1.2.1.1.5.0):"),
        QLineEdit::Normal, operations->currentOid(), &ok);
    if (!ok)
        return;

    const QString oid = MibOidUtil::NormalizeInput(typed);
    const QString error = SnmpBValueParser::ValidateOid(oid);
    if (!error.isEmpty())
    {
        QMessageBox::warning(mainwin, tr("Go to OID"), error);
        return;
    }

    ShowTreeTab();
    QString resolved;
    if (!w.MIBTree->GoToOid(oid, &resolved))
    {
        QMessageBox::information(
            mainwin, tr("Go to OID"),
            tr("No loaded MIB node matches OID %1. Load the module that "
               "defines it in Tools -> MIB Library.").arg(oid));
    }
}

void Snmpb::Find()
{
    if (editor->IsWindowActive())
        editor->Find();
    else
    {
        ShowTreeTab();
        w.MIBTree->FindFromNode();
    }
}

void Snmpb::BookmarkCurrentOid()
{
    bookmarks->PromptNew(operations->currentOid());
}

void Snmpb::CreatePoll()
{
    pollpanel->createPoll();
}

void Snmpb::ShowAgentSimulator()
{
    // Automated-verification hook (same family as SNMPB_AUTO_QUIT_MS):
    // open the dialog at startup with TLS preconfigured, so a scripted
    // harness can exercise the TLS listener without driving menus.
    if (qEnvironmentVariableIsSet("SNMPB_TEST_AGENT"))
    {
        // Single instance, like the normal path below: a second
        // ShowAgentSimulator() under the harness env must not orphan the
        // still-open dialog.
        if (!agentsim)
        {
            agentsim = new AgentSimulatorDialog(this, mainwin);
            agentsim->SetTlsFixture(
                qEnvironmentVariable("SNMPB_TEST_AGENT_TLS") == "1",
                qEnvironmentVariable("SNMPB_TEST_AGENT_CERT"),
                qEnvironmentVariable("SNMPB_TEST_AGENT_KEY"));
            agentsim->SetFixturePorts(
                qEnvironmentVariable("SNMPB_TEST_AGENT_UDP_PORT").toInt(),
                qEnvironmentVariable("SNMPB_TEST_AGENT_TCP_PORT").toInt(),
                qEnvironmentVariable("SNMPB_TEST_AGENT_TLS_PORT").toInt());
        }
        // Windows placed this wide dialog at the WM cascade spot, partly
        // off-screen on the rig; center it on the browser window.
        agentsim->adjustSize();
        agentsim->move(mainwin->geometry().center()
                       - agentsim->rect().center());
        WindowPolicy::RaiseAndFocus(agentsim);
        return;
    }
    if (!agentsim)
        agentsim = new AgentSimulatorDialog(this, mainwin);
    if (agentsim->isMinimized())
    if (!agentsim->isVisible())
    {
        agentsim->adjustSize();
        agentsim->move(mainwin->geometry().center()
                       - agentsim->rect().center());
    }
    WindowPolicy::RaiseAndFocus(agentsim);
}

void Snmpb::ShowTrapSender(const QString &oid)
{
    if (!trapSender)
        trapSender = new AgentSimulatorDialog(this, mainwin, true);
    if (!oid.isEmpty())
        trapSender->PrefillNotification(oid);
    if (!trapSender->isVisible())
    {
        trapSender->adjustSize();
        trapSender->move(mainwin->geometry().center()
                         - trapSender->rect().center());
    }
    WindowPolicy::RaiseAndFocus(trapSender);
}

void Snmpb::TakeDeviceSnapshot()
{
    agent->TakeSnapshot();
}

void Snmpb::ShowSnapshotCompare()
{
    if (!snapshotDialog)
        snapshotDialog = new SnapshotCompareDialog(mainwin);
    WindowPolicy::RaiseAndFocus(snapshotDialog);
}

void Snmpb::FindNext()
{
    if (editor->IsWindowActive())
        editor->ExecuteFindNext();
    else
        w.MIBTree->ExecuteFindNext();
}

void Snmpb::ReloadMibs()
{
    // Explicit user request: re-read the search paths, reload the preloaded
    // modules and rebuild the tree. This is the slow path on purpose -- it is
    // bound to F5, not to startup.
    modules->Refresh();
    w.MIBTree->Populate();

    // A rebuild replaces every item, so the tree comes back fully collapsed
    // and looks like it lost everything. Open the first levels again.
    w.MIBTree->expandToDepth(2);
}

void Snmpb::HelpShortcuts(bool)
{
    // The manual carries the shortcuts page; the message box it replaces
    // duplicated content that was already drifting out of step with the
    // .ui files (ADR 0009: one canonical source per fact).
    HelpTopics::ShowManual(QStringLiteral("shortcuts"));
}

void Snmpb::HelpManual(bool)
{
    HelpTopics::ShowManual(QStringLiteral("index"));
}

void Snmpb::TakeHelpShots()
{
    ScheduleShot(0);
}

void Snmpb::ScheduleShot(int index)
{
    const QString dir = qEnvironmentVariable("SNMPB_SHOTS");

    // One entry per surface of the manual. Dialog entries run their menu
    // action — the same path a user takes; the modal exec() blocks until
    // the pre-scheduled grab has closed the window. Page entries are
    // raised and grabbed directly.
    struct Shot
    {
        QString name;
        QAction *trigger;
        QWidget *page;
    };
    const QVector<Shot> shots = {
        { QStringLiteral("MainW"),           nullptr,                    nullptr },
        { QStringLiteral("AgentProfile"),    w.actionManageAgentProfiles, nullptr },
        { QStringLiteral("USMProfile"),      w.actionManageUSMProfiles,   nullptr },
        { QStringLiteral("Preferences"),     w.actionPreferences,         nullptr },
        { QStringLiteral("Varbinds"),        w.actionMultipleVarbinds,    nullptr },
        { QStringLiteral("MibImportDialog"), w.actionImportMibs,          nullptr },
        { QStringLiteral("AgentSimulatorDialog"), w.actionTestAgent,           nullptr },
        { QStringLiteral("MibEditorWindow"), w.actionViewEditor,          nullptr },
        { QStringLiteral("ManualBrowser"),   w.actionHelpManual,          nullptr },
        { QStringLiteral("MibLibrary"),      nullptr,                     library },
        { QStringLiteral("TrapsTab"),        nullptr,                     w.TrapsTab },
        { QStringLiteral("DiscoveryTab"),    nullptr,                     w.DiscoveryTab },
    };

    if (index >= shots.size())
    {
        // All surfaces taken: leave through the normal exit path.
        mainwin->close();
        return;
    }
    const Shot &shot = shots[index];

    auto grabAndContinue = [this, index, dir, shots]()
    {
        // A page entry is raised in the workspace and the whole window is
        // grabbed: the tab bar shows which page is open, and the window
        // has the size a reader recognises. A dialog entry is grabbed on
        // its own widget.
        QWidget *target = shots[index].page ? mainwin : nullptr;
        if (!target)
        {
            for (QWidget *top : QApplication::topLevelWidgets())
            {
                if (top->isVisible() && top->objectName() == shots[index].name)
                {
                    target = top;
                    break;
                }
            }
        }
        if (target)
        {
            const QString file = dir + QLatin1Char('/') +
                                 shots[index].name + QStringLiteral(".png");
            target->grab().save(file, "PNG");
            // Closing a modal dialog ends its exec(); closing the editor
            // window just hides it. The main window stays open.
            if (!shots[index].page && shots[index].name != QStringLiteral("MainW"))
                target->close();
        }
        QTimer::singleShot(150, this, [this, index]()
                           { ScheduleShot(index + 1); });
    };

    if (shot.page)
        workspace->setCurrentWidget(shot.page);
    // The first shot doubles as "the tree has filled": give the deferred
    // MIB load and the layout the extra time it needs.
    const int settle = index == 0 ? 1500 : 700;
    QTimer::singleShot(settle, this, grabAndContinue);
    if (shot.trigger)
        shot.trigger->trigger();
}

void Snmpb::AboutBox(bool)
{
    // QMessageBox:about() renders rich text and keeps the box a consistent
    // size.  Everything here is HTML-escaped ASCII so the source stays
    // encoding-independent, and the whole block is one tr() unit so a
    // translator sees it as the single message it is.  The build identifier
    // is inserted below the heading afterwards (see the end of this function).
    QString body = tr(
        "<h2>SnmpB %1</h2>"
        "<p>SNMP MIB browser, MIB editor and trap receiver.</p>"

        "<p><b>Copyright</b><br>"
        "&copy; 2026 Nikos Toutountzoglou "
        "&lt;<a href=\"mailto:nikos.toutou@protonmail.com\">"
        "nikos.toutou@protonmail.com</a>&gt;<br>"
        "&copy; 2004&ndash;2017 Martin Jolicoeur "
        "&lt;<a href=\"mailto:snmpb1@gmail.com\">snmpb1@gmail.com</a>&gt; "
        "(original author)<br>"
        "Project home: "
        "<a href=\"https://github.com/nt74-labs/snmpb\">github.com/nt74-labs/snmpb</a>. "
        "Original project: "
        "<a href=\"https://sourceforge.net/projects/snmpb/\">SourceForge</a>, "
        "2004&ndash;2017.</p>"

        "<p><b>Standards implemented</b><br>"
        "SNMPv1 &mdash; RFC 1157<br>"
        "SNMPv2c &mdash; RFC 1901, RFC 3416<br>"
        "SNMPv3 &mdash; RFC 3411&ndash;3414, RFC 3416&ndash;3418<br>"
        "USM privacy &mdash; AES, RFC 3826<br>"
        "USM authentication &mdash; HMAC-SHA-2, RFC 7860<br>"
        "SNMP over TCP &mdash; RFC 3430<br>"
        "SNMP over TLS &mdash; RFC 6353 (TSM, RFC 5591)<br>"
        "Engine ID discovery &mdash; RFC 5343<br>"
        "SMIv1 &mdash; RFC 1155, RFC 1212, RFC 1215<br>"
        "SMIv2 &mdash; RFC 2578, RFC 2579, RFC 2580<br>"
        "<small>VACM (RFC 3415) is an agent-side access-control model and is "
        "not implemented by a management application.</small></p>"

        "<p><b>Built with</b><br>"
        "net-snmp %2 (SNMP engine and MIB compiler) &mdash; "
        "<a href=\"https://www.net-snmp.org\">net-snmp.org</a><br>"
        "OpenSSL %3 &mdash; "
        "<a href=\"https://www.openssl.org\">openssl.org</a><br>"
        "Qt %4 &mdash; <a href=\"https://www.qt.io\">qt.io</a></p>"

        "<p><b>Licence</b><br>"
        "This program is free software: you can redistribute it and/or modify "
        "it under the terms of the GNU General Public License as published by "
        "the Free Software Foundation, either version 2 of the Licence, or "
        "(at your option) any later version.<br>"
        "This program is distributed in the hope that it will be useful, but "
        "WITHOUT ANY WARRANTY; without even the implied warranty of "
        "MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU "
        "General Public License for more details: "
        "<a href=\"https://www.gnu.org/licenses/old-licenses/gpl-2.0.html\">"
        "gnu.org/licenses/gpl-2.0</a>.</p>"

        "<p><b>Source</b><br>"
        "github.com/nt74-labs/snmpb</p>")

        .arg(SNMPB_VERSION_STRING)
        .arg(NetSnmpRuntime::LibraryVersion())
        .arg(QString::fromLatin1(OPENSSL_VERSION_TEXT).section(QChar(32), 1, 1))
        .arg(QT_VERSION_STR);

    // The build identifier goes under the heading, outside the translated
    // block above so that adding it leaves that block's translations valid.
    // A source archive builds without git and carries no identifier.
    const QString revision = QString::fromLatin1(SNMPB_GIT_REVISION);
    const int end_of_heading = body.indexOf(QStringLiteral("</h2>"));
    if (revision != QLatin1String("unknown") && end_of_heading >= 0)
        body.insert(end_of_heading + 5,
                    QStringLiteral("<p><small>%1</small></p>")
                        .arg(tr("Build %1").arg(revision.toHtmlEscaped())));

    QMessageBox::about(MainWindow(), tr("About SnmpB"), body);
}

