// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPB_H
#define SNMPB_H

#include "ui_mainw.h"

// Generated from project(VERSION) at configure time: single source of truth.
#include "SnmpBVersion.h"

class MibModule;
class Trap;
class Agent;
class MibEditor;
class LogSnmpb;
class Discovery;
class AgentProfileManager;
class USMProfileManager;
class Preferences;
class MibLibrary;
class OperationBar;
class WatchPanel;
class PollPanel;
class BookmarkManager;
class AgentSimulatorDialog;
class SnapshotCompareDialog;

class QDockWidget;
class QTabWidget;
class QMainWindow;
class QEvent;

class Snmpb: public QObject
{
    Q_OBJECT
    
public:
    Snmpb();
    ~Snmpb();
    void BindToGUI(QMainWindow *mw);
    Ui_MainW* MainUI();
    QWidget* MainWindow();
    Agent* AgentObj();
    // The address bar's current OID, trimmed and without a leading dot; the
    // poll dialog's "Add Current" button takes it as its candidate.
    QString OperationBarOid() const;
    Trap* TrapObj();
    MibViewLoader* MibLoaderObj();
    MibModule* MibModuleObj();
    MibEditor* MibEditorObj();
    AgentProfileManager* APManagerObj();
    USMProfileManager* UPManagerObj();
    Preferences* PreferencesObj();

    void CheckForConfigFiles();
    QString GetBootCounterConfigFile();
    QString GetUsmUsersConfigFile();
    QString GetAgentsConfigFile();
    QString GetLogConfigFile();

public slots:
    void ShowTreeTab();
    void ShowModulesTab();
    void ShowEditorTab();
    void ShowDiscoveryTab();
    void ShowTrapsTab();
    void ShowLogTab();
    void ShowWatchesTab();
    void ShowPollsTab();
    // "Bookmark This OID…" for whatever the address bar currently holds.
    void BookmarkCurrentOid();
    // Opens the Create Poll dialog.
    void CreatePoll();
    // Tools -> Agent Simulator: the read-only counterpart the fault tests run
    // against (agentsim.h). Created on first open so its ports are held
    // only while the tool is in use.
    void ShowAgentSimulator();
    // Tools -> Trap Sender: the sender section without the responder. A
    // selected MIB notification prefills the OID.
    void ShowTrapSender(const QString &oid = QString());
    void TakeDeviceSnapshot();
    void ShowSnapshotCompare();
    // A bookmark's restore: selects its agent profile (when it still exists)
    // and reveals its object in the MIB tree, which fills the address bar.
    void RestoreBookmark(const QString &oid, const QString &profile);
    // Raises the Query Results page and gives it the keyboard. Every operation
    // (walk, get, set, table view) lands there, so it is what the user asked
    // for, not wherever the focus happened to be.
    void ShowQueryResults();
    void Find();
    void GoToOid();
    void FindNext();
    void ReloadMibs();
    void ManageAgentProfiles(bool);
    void ManageUSMProfiles(bool);
    void ManagePreferences(bool);
    // Settings -> Language: asks for confirmation, stores the choice and
    // restarts the application. Returns false when the user declined.
    bool ChangeLanguage(const QString &locale, const QString &name);
    void AboutBox(bool);
    void HelpShortcuts(bool);
    void HelpManual(bool);

protected:
    bool eventFilter(QObject *obj, QEvent *event) override;

private:
    void BuildWorkspace(QMainWindow *mw);

    // Manual screenshots (ADR 0009): SNMPB_SHOTS=<dir> opens each dialog
    // and panel in turn, grabs it to <dir>/<name>.png, and exits through
    // the normal path. tools/help-shots.sh drives it; inert unless set.
    void TakeHelpShots();
    void ScheduleShot(int index);

    // Two widgets emit the same operation signals -- the global bar and a
    // result row's detail window. Both end in the same Agent slots; this is
    // that one routing table.
    // Both the operation bar and the query pane declare the same request
    // signals without sharing a base class; the template keeps one routing
    // table over pointer-to-member connects.
    template<typename Source>
    void WireOperations(Source *source);

    // The six peer tabs of 2.0 became one result area; the editor became a
    // window of its own. These are its pages, in this order.
    enum WorkspacePage
    {
        QueryPage = 0,
        WatchPage,
        PollPage,
        TrapPage,
        LogPage,
        DiscoveryPage,
        ModulesPage
    };

    QMainWindow *mainwin;
    QTabWidget *workspace;
    QDockWidget *explorerDock;
    OperationBar *operations;
    MibLibrary *library;
    WatchPanel *watchpanel;
    PollPanel *pollpanel;
    BookmarkManager *bookmarks;

private:
    Ui_MainW w;
    AgentProfileManager *apm;
    // Null until the managers are constructed: the Agent's
    // constructor starts the trap receiver first (stage 3b), and the
    // receiver's USM users come from this manager.
    USMProfileManager *upm = nullptr;
    Preferences *prefs;

    MibModule *modules;
    MibViewLoader loader;
    Trap *trap;
    Agent *agent;
    MibEditor *editor;
    LogSnmpb *logsnmpb;
    Discovery *discovery;
    AgentSimulatorDialog *agentsim = nullptr;
    AgentSimulatorDialog *trapSender = nullptr;
    SnapshotCompareDialog *snapshotDialog = nullptr;

    QString start_msg;
    // Set by CheckForConfigFiles() when the settings cannot be saved; shown as
    // a modal there and copied into the Log tab by BindToGUI().
    QString startup_warning;
    // Collected in the constructor (the setuid failures happen before any
    // window exists) and drained into the Log tab by BindToGUI().
    QStringList startup_warnings;
    bool start_issuccess;
};

#endif /* SNMPB_H */

