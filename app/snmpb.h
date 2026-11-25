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

class QDockWidget;
class QTabWidget;
class QMainWindow;
class QEvent;

class Snmpb: public QObject
{
    Q_OBJECT
    
public:
    Snmpb(void);
    ~Snmpb();
    void BindToGUI(QMainWindow *mw);
    Ui_MainW* MainUI(void);
    QWidget* MainWindow(void);
    Agent* AgentObj(void);
    // The address bar's current OID, trimmed and without a leading dot; the
    // poll dialog's "Add Current" button takes it as its candidate.
    QString OperationBarOid(void) const;
    Trap* TrapObj(void);
    MibViewLoader* MibLoaderObj(void);
    MibModule* MibModuleObj(void);
    MibEditor* MibEditorObj(void);
    AgentProfileManager* APManagerObj(void);
    USMProfileManager* UPManagerObj(void);
    Preferences* PreferencesObj(void);

    void CheckForConfigFiles(void);
    QString GetBootCounterConfigFile(void);
    QString GetUsmUsersConfigFile(void);
    QString GetAgentsConfigFile(void);
    QString GetLogConfigFile(void);

public slots:
    void ShowTreeTab(void);
    void ShowModulesTab(void);
    void ShowEditorTab(void);
    void ShowDiscoveryTab(void);
    void ShowTrapsTab(void);
    void ShowLogTab(void);
    void ShowWatchesTab(void);
    void ShowPollsTab(void);
    // "Bookmark This OID…" for whatever the address bar currently holds.
    void BookmarkCurrentOid(void);
    // Opens the Create Poll dialog.
    void CreatePoll(void);
    // A bookmark's restore: selects its agent profile (when it still exists)
    // and reveals its object in the MIB tree, which fills the address bar.
    void RestoreBookmark(const QString &oid, const QString &profile);
    // Raises the Query Results page and gives it the keyboard. Every operation
    // (walk, get, set, table view) lands there, so it is what the user asked
    // for, not wherever the focus happened to be.
    void ShowQueryResults(void);
    void Find(void);
    void FindNext(void);
    void ReloadMibs(void);
    void ManageAgentProfiles(bool);
    void ManageUSMProfiles(bool);
    void ManagePreferences(bool);
    void AboutBox(bool);
    void HelpShortcuts(bool);

protected:
    bool eventFilter(QObject *obj, QEvent *event) override;

private:
    void BuildWorkspace(QMainWindow *mw);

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
    USMProfileManager *upm;
    Preferences *prefs;

    MibModule *modules;
    MibViewLoader loader;
    Trap *trap;
    Agent *agent;
    MibEditor *editor;
    LogSnmpb *logsnmpb;
    Discovery *discovery;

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

