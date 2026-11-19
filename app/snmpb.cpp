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
#include <functional>
#include <QtGui>
#include <qfileinfo.h>
#include <qdir.h>
#include <qmessagebox.h>
#include "snmpb.h"
#include "apppaths.h"
#include "mibbackend.h"
#include "mibmodule.h"
#include "agent.h"
#include "trap.h"
#include "logsnmpb.h"
#include "mibeditor.h"
#include "discovery.h"

#include "agentprofile.h"
#include "usmprofile.h"
#include "preferences.h"

// These are needed to get the libraries version strings for the about box
#include <openssl/opensslv.h>
#include "snmp_pp/config_snmp_pp.h"

// Extensions describe the contents, not the old Unix-daemon habit: the two
// files QSettings parses are INI, the two snmp++ writes itself are opaque
// state. The settings proper are not files at all on macOS and Windows -- see
// apppaths.h.
#define BOOT_COUNTER_CONFIG_FILE "boot_counter.dat"
#define USM_USERS_CONFIG_FILE    "usm_users.dat"
#define AGENTS_CONFIG_FILE       "agents.ini"
#define LOG_CONFIG_FILE          "log.ini"


Snmpb::Snmpb(void)
{
    // First thing to do is to give up root privileges that allow permission to
    // bind on privileged ports (<1024). This is needed to bind on 
    // the RFC-defined trap port number 162 on UNIX machines.
    prefs = new Preferences(this);
#ifndef WIN32 
    // Allows to bind on privileged ports only if it is the standard trap port...
    if (! (prefs->ShouldListenStdTrapPort4() || prefs->ShouldListenStdTrapPort6()))
    {
        setuid(getuid());
    }
#endif
    agent = new Agent(this);
    start_issuccess = agent->GetStartupResult(start_msg);    
#ifndef WIN32 
    // Drop root privileges
    if (setuid(getuid()) < 0)
    {
        printf("Unable to drop root privileges: %m\n");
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

        // Desperate measures: drop the stored preferences so the next
        // startup has a chance to work. clear() is used rather than removing
        // QSettings::fileName(), because with the native backends that name is
        // a plist on macOS but a registry key on Windows -- not a file.
        {
            QSettings settings;
            settings.clear();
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
    prefs->RestoreWindowGeometry(*mw);
    static auto saver = std::bind(&Preferences::SaveWindowGeometry, std::ref(*mw));
    connect(QApplication::instance(), &QCoreApplication::aboutToQuit, saver);

    connect(&loader, SIGNAL ( LogError(QString) ),
            w.LogOutput, SLOT ( append (QString) ));

    // Creation order is VERY important here
    logsnmpb = new LogSnmpb(this);
    modules = new MibModule(this);
    apm = new AgentProfileManager(this);
    prefs->Init();
    trap = new Trap(this);
    agent->Init();
    upm = new USMProfileManager(this);
    editor = new MibEditor(this);
    discovery = new Discovery(this);

    // Connect some signals
    connect( w.TabW, SIGNAL( currentChanged(int) ),
             this, SLOT( TabSelected() ) );
    connect( w.actionManageAgentProfiles, SIGNAL( triggered(bool) ),
             this, SLOT( ManageAgentProfiles(bool) ) );
    connect( w.actionManageUSMProfiles, SIGNAL( triggered(bool) ),
             this, SLOT( ManageUSMProfiles(bool) ) );
    connect( w.actionPreferences, SIGNAL( triggered(bool) ),
             this, SLOT( ManagePreferences(bool) ) );
    connect( w.helpAboutAction, SIGNAL( triggered(bool) ),
             this, SLOT( AboutBox(bool) ) );
    connect( w.fileExportTrapsAction, SIGNAL( triggered(bool) ),
             trap, SLOT( ExportAllTraps() ) );

    // The query pane owns its own export and filter, because it is the only
    // widget that knows which rows are visible.
    connect( w.fileExportResultsAction, SIGNAL( triggered(bool) ),
             w.Query, SLOT( exportCsv() ) );
    connect( w.actionFindInResults, SIGNAL( triggered(bool) ),
             w.Query, SLOT( focusFilter() ) );

    // The Operations menu offers the same node-scoped actions as the MIB
    // tree's context menu; Stop and the varbinds dialog are the application-
    // wide ones, because they are not tied to a single selected node.
    w.MIBTree->AddOperationsToMenu(w.menuOperations);
    w.menuOperations->addSeparator();
    w.menuOperations->addAction(w.actionMultipleVarbinds);
    w.menuOperations->addAction(w.actionStop);

    connect( w.actionViewTree, SIGNAL( triggered() ), this, SLOT( ShowTreeTab() ) );
    connect( w.actionViewModules, SIGNAL( triggered() ), this, SLOT( ShowModulesTab() ) );
    connect( w.actionViewEditor, SIGNAL( triggered() ), this, SLOT( ShowEditorTab() ) );
    connect( w.actionViewDiscovery, SIGNAL( triggered() ), this, SLOT( ShowDiscoveryTab() ) );
    connect( w.actionViewTraps, SIGNAL( triggered() ), this, SLOT( ShowTrapsTab() ) );
    connect( w.actionViewLog, SIGNAL( triggered() ), this, SLOT( ShowLogTab() ) );

    connect( w.actionExpandAll, SIGNAL( triggered() ),
             w.MIBTree, SLOT( expandAll() ) );
    connect( w.actionCollapseAll, SIGNAL( triggered() ),
             w.MIBTree, SLOT( collapseAll() ) );
    connect( w.actionHelpShortcuts, SIGNAL( triggered(bool) ),
             this, SLOT( HelpShortcuts(bool) ) );
    connect( w.actionAboutQt, SIGNAL( triggered() ),
             qApp, SLOT( aboutQt() ) );

    // Register every MIB tree to the MIB loader object
    w.MIBTree->RegisterToLoader(&loader);
    TabSelected();
}

Ui_MainW* Snmpb::MainUI(void)
{
    return (&w);
}

Agent* Snmpb::AgentObj(void)
{
    return (agent);
}

Trap* Snmpb::TrapObj(void)
{
    return (trap);
}

MibViewLoader* Snmpb::MibLoaderObj(void)
{
    return (&loader);
}

MibModule* Snmpb::MibModuleObj(void)
{
    return (modules);
}

MibEditor* Snmpb::MibEditorObj(void)
{
    return (editor);
}

AgentProfileManager* Snmpb::APManagerObj(void)
{
    return (apm);
}

USMProfileManager* Snmpb::UPManagerObj(void)
{
    return (upm);
}

Preferences* Snmpb::PreferencesObj(void)
{
    return (prefs);
}

void Snmpb::CheckForConfigFiles(void)
{
    QSettings settings;

    if (!settings.isWritable())
    {
        QMessageBox::warning(nullptr, tr("SnmpB"),
                             tr("SnmpB settings are not writable:\n%1\n"
                                "If it continues to be, changes in preferences will not be saved!")
                             .arg(settings.fileName()),
                             QMessageBox::Ok);
    }
}

QString Snmpb::GetBootCounterConfigFile(void)
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(BOOT_COUNTER_CONFIG_FILE);
}

QString Snmpb::GetUsmUsersConfigFile(void)
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(USM_USERS_CONFIG_FILE);
}

QString Snmpb::GetAgentsConfigFile(void)
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(AGENTS_CONFIG_FILE);
}

QString Snmpb::GetLogConfigFile(void)
{
    // Data files live in the platform's application-data directory, not next
    // to the settings: on macOS that would be ~/Library/Preferences (a plist
    // directory) and on Windows a registry key with no directory at all.
    return AppPaths::DataDir() + QLatin1Char('/')
           + QLatin1String(LOG_CONFIG_FILE);
}

void Snmpb::ManageAgentProfiles(bool)
{
    apm->Execute();
}

void Snmpb::ManageUSMProfiles(bool)
{
    upm->Execute();
}

void Snmpb::ManagePreferences(bool)
{
    prefs->Execute();
}

void Snmpb::SetEditorMenus(bool value)
{
    MainUI()->fileNewAction->setEnabled(value);
    MainUI()->fileOpenAction->setEnabled(value);
    MainUI()->fileSaveAction->setEnabled(value);
    MainUI()->fileSaveAsAction->setEnabled(value);
    MainUI()->actionVerifyMIB->setEnabled(value);
    MainUI()->actionExtractMIBfromRFC->setEnabled(value);
    MainUI()->actionGotoLine->setEnabled(value);
    MainUI()->actionFind->setEnabled(value);
    MainUI()->actionReplace->setEnabled(value);
    MainUI()->actionFindNext->setEnabled(value);
}

/* 
 * This is where anything related to a tab being selected happens:
 * graying-out GUI parts, refreshing MIB trees, ...
 */
void Snmpb::ShowTreeTab(void)      { w.TabW->setCurrentWidget(w.TreeTab); }
void Snmpb::ShowModulesTab(void)   { w.TabW->setCurrentWidget(w.ModulesTab); }
void Snmpb::ShowEditorTab(void)    { w.TabW->setCurrentWidget(w.EditorTab); }
void Snmpb::ShowDiscoveryTab(void) { w.TabW->setCurrentWidget(w.DiscoveryTab); }
void Snmpb::ShowTrapsTab(void)     { w.TabW->setCurrentWidget(w.TrapsTab); }
void Snmpb::ShowLogTab(void)       { w.TabW->setCurrentWidget(w.LogTab); }

void Snmpb::TabSelected(void)
{
    switch (w.TabW->currentIndex())
    {
    case 0: // Tree
        SetEditorMenus(false);
        // Set find func to MIB tree
        MainUI()->actionFind->setEnabled(true);
        MainUI()->actionFindNext->setEnabled(true);
        disconnect(MainUI()->actionFind, SIGNAL( triggered() ), 0, 0);
        disconnect(MainUI()->actionFindNext, SIGNAL( triggered() ), 0, 0);
        connect( MainUI()->actionFind, SIGNAL( triggered() ),
                w.MIBTree, SLOT( FindFromNode() ) );
        connect( MainUI()->actionFindNext, SIGNAL( triggered() ),
                w.MIBTree, SLOT( ExecuteFindNext() ) );
        MainUI()->actionMultipleVarbinds->setEnabled(true);
        // Refresh MIB tree if needed
        w.MIBTree->Populate();
        break;
    case 1: // Modules
        SetEditorMenus(false);
        MainUI()->actionMultipleVarbinds->setEnabled(false);
        break;
    case 2: // Editor
        SetEditorMenus(true);
        // Set find func to MIB editor 
        disconnect(MainUI()->actionFind, SIGNAL( triggered() ), 0, 0);
        disconnect(MainUI()->actionFindNext, SIGNAL( triggered() ), 0, 0);
        connect( MainUI()->actionFind, SIGNAL( triggered() ),
                editor, SLOT( Find() ) );
        connect( MainUI()->actionFindNext, SIGNAL( triggered() ),
                editor, SLOT( ExecuteFindNext() ) );
        MainUI()->actionMultipleVarbinds->setEnabled(false);
        break;
    case 3: // Discovery
        SetEditorMenus(false);
        MainUI()->actionMultipleVarbinds->setEnabled(false);
        break;
    case 4: // Traps
        SetEditorMenus(false);
        MainUI()->actionMultipleVarbinds->setEnabled(false);
        break;
    case 5: // Log
        SetEditorMenus(false);
        MainUI()->actionMultipleVarbinds->setEnabled(false);
        break;
    default:
        break;
    }
}

void Snmpb::HelpShortcuts(bool)
{
    // Kept in step with the .ui files; QKeySequence renders Ctrl as Cmd on
    // macOS, so the table says "Ctrl/Cmd" rather than pretending otherwise.
    const QString text = tr(
        "<h3>Keyboard Shortcuts</h3>"
        "<table cellpadding=\"3\">"
        "<tr><td><b>Ctrl/Cmd+1&hellip;6</b></td><td>MIB Tree, Modules, "
        "MIB Editor, Discovery, Traps, Log</td></tr>"
        "<tr><td><b>Ctrl/Cmd+N</b></td><td>New MIB module</td></tr>"
        "<tr><td><b>Ctrl/Cmd+O</b></td><td>Open MIB module</td></tr>"
        "<tr><td><b>Ctrl/Cmd+S</b></td><td>Save MIB module</td></tr>"
        "<tr><td><b>Ctrl/Cmd+F</b></td><td>Find</td></tr>"
        "<tr><td><b>F3</b></td><td>Find next</td></tr>"
        "<tr><td><b>Ctrl/Cmd+R</b></td><td>Replace</td></tr>"
        "<tr><td><b>Ctrl/Cmd+G</b></td><td>Go to line</td></tr>"
        "<tr><td><b>Ctrl/Cmd+M</b></td><td>Multiple variable bindings</td></tr>"
        "<tr><td><b>Ctrl/Cmd+Shift+V</b></td><td>Verify MIB syntax</td></tr>"
        "<tr><td><b>Esc</b></td><td>Stop walk</td></tr>"
        "</table>");

    QMessageBox::information(MainUI()->TabW, tr("Keyboard Shortcuts"), text);
}

void Snmpb::AboutBox(bool)
{
    // QMessageBox:about() renders rich text and keeps the box a consistent
    // size.  Everything here is HTML-escaped ASCII so the source stays
    // encoding-independent, and the whole block is one tr() unit so a
    // translator sees it as the single message it is.
    const QString body = tr(
        "<h2>SnmpB %1</h2>"
        "<p>SNMP MIB browser, MIB editor and trap receiver.</p>"

        "<p><b>Copyright</b><br>"
        "&copy; 2026 Nikos Toutountzoglou "
        "&lt;<a href=\"mailto:nikos.toutou@protonmail.com\">"
        "nikos.toutou@protonmail.com</a>&gt;<br>"
        "&copy; 2004&ndash;2017 Martin Jolicoeur "
        "&lt;<a href=\"mailto:snmpb1@gmail.com\">snmpb1@gmail.com</a>&gt; "
        "(original author)<br>"
        "Original project: "
        "<a href=\"https://sourceforge.net/projects/snmpb/\">SourceForge</a>, "
        "2004&ndash;2017.</p>"

        "<p><b>Standards implemented</b><br>"
        "SNMPv1 &mdash; RFC 1157<br>"
        "SNMPv2c &mdash; RFC 1901, RFC 3416<br>"
        "SNMPv3 &mdash; RFC 3411&ndash;3414, RFC 3416&ndash;3418<br>"
        "USM privacy &mdash; AES, RFC 3826<br>"
        "USM authentication &mdash; HMAC-SHA-2, RFC 7860<br>"
        "SMIv1 &mdash; RFC 1155, RFC 1212, RFC 1215<br>"
        "SMIv2 &mdash; RFC 2578, RFC 2579, RFC 2580<br>"
        "<small>VACM (RFC 3415) is an agent-side access-control model and is "
        "not implemented by a management application.</small></p>"

        "<p><b>Built with</b><br>"
        "snmp++ %2 &mdash; "
        "<a href=\"https://www.agentpp.com\">agentpp.com</a><br>"
        "OpenSSL %3 &mdash; "
        "<a href=\"https://www.openssl.org\">openssl.org</a><br>"
        "%4 %5 &mdash; MIB compiler<br>"
        "Qt %6 &mdash; <a href=\"https://www.qt.io\">qt.io</a></p>"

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
        "github.com/nt74/snmpb</p>")

        .arg(SNMPB_VERSION_STRING)
        .arg(SNMP_PP_VERSION_STRING)
        .arg(QString::fromLatin1(OPENSSL_VERSION_TEXT).section(QChar(32), 1, 1))
        .arg(Mib()->Name())
        .arg(Mib()->Version())
        .arg(QT_VERSION_STR);

    QMessageBox::about(MainUI()->TabW, tr("About SnmpB"), body);
}

