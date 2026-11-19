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
#include <algorithm>
#include <qfileinfo.h>
#include <qdir.h>
#include <qmessagebox.h> 
#include <QStringBuilder>

#include "mibmodule.h"
#include "agent.h"
#include "preferences.h"

LoadedMibModule::LoadedMibModule(const MibModuleInfo* mod)
{
    name = mod->Name();
    module = mod;
}

void LoadedMibModule::PrintProperties(QString& text)
{
    // Create a table and add elements ...
    text = MibModule::tr("<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\" align=\"left\">");
    
    // Add the name
    text += MibModule::tr("<tr><td><b>Name:</b></td><td><font color=#009000><b>%1</b></font></td>")
            .arg(module->Name());
    
    // Add last revision
    const QString revision = module->LastRevision();
    if (!revision.isEmpty())
        text += MibModule::tr("<tr><td><b>Last revision:</b></td><td>%1</td></tr>")
                .arg(revision);
    
    // Add the description
    text += MibModule::tr("<tr><td><b>Description:</b></td><td><font face=fixed color=blue>");
    text += Qt::convertFromPlainText (module->Description());
    text += MibModule::tr("</font></td></tr>");
    
    // Add root node name
    if (const MibNodeInfo *node = module->Identity())
        text += MibModule::tr("<tr><td><b>Root node:</b></td><td>%1</td>")
                .arg(node->Name());
    
    // Add required modules
    text += MibModule::tr("<tr><td><b>Requires:</b></td><td><font color=red>");
    text += module->Imports().join(QStringLiteral("<br>"));
    text += MibModule::tr("</font></td></tr>");
    
    // Add organization
    text += MibModule::tr("<tr><td><b>Organization:</b></td><td>");
    text += Qt::convertFromPlainText (module->Organization());
    text += MibModule::tr("</td></tr>");
    
    // Add contact info
    text += MibModule::tr("<tr><td><b>Contact Info:</b></td><td><font face=fixed>");
    text += Qt::convertFromPlainText (module->ContactInfo());
    text += MibModule::tr("</font></td></tr>");
             
    text += QString("</table>");
}

QString LoadedMibModule::GetMibLanguage()
{
    return module->Language();
}

static MibModule *CurrentModuleObject = NULL;

static void ModuleErrorHandler(const MibError &error)
{
    if (error.severity <= 1 && CurrentModuleObject)
        CurrentModuleObject->SendLogError(MibModule::tr("ERROR(%1) loading %2: %3")
                                          .arg(error.severity).arg(error.path,
                                                                   error.message));
}

MibModule::MibModule(Snmpb *snmpb)
    : s(snmpb)
    , Policy(MIBLOAD_DEFAULT)
{
    // Must be connected before call to InitLib ...
    connect(this, SIGNAL ( LogError(QString) ),
            s->MainUI()->LogOutput, SLOT ( append (QString) ));

    CurrentModuleObject = this;
    InitLib(0);
    RescanPath();

    // Connect some signals
    connect( s->MainUI()->UnloadedModules, 
             SIGNAL(itemDoubleClicked ( QTreeWidgetItem *, int )),
             this, SLOT( AddModule() ) );
    connect( s->MainUI()->LoadedModules, 
             SIGNAL(itemDoubleClicked ( QTreeWidgetItem *, int )),
             this, SLOT( RemoveModule() ) );
    connect( s->MainUI()->LoadedModules, SIGNAL(itemSelectionChanged ()),
             this, SLOT( ShowModuleInfo() ) );
    connect( this, SIGNAL(ModuleProperties(const QString&)),
             (QObject*)s->MainUI()->ModuleInfo, 
             SLOT(setHtml(const QString&)) );
    connect( s->MainUI()->ModuleAdd, 
             SIGNAL( clicked() ), this, SLOT( AddModule() ));
    connect( s->MainUI()->ModuleDelete, 
             SIGNAL( clicked() ), this, SLOT( RemoveModule() ));
    connect( this, SIGNAL( StopAgentTimer() ), 
             s->AgentObj(), SLOT( StopTimer() ));
}

void MibModule::ShowModuleInfo()
{
    QTreeWidgetItem *item;
    QList<QTreeWidgetItem *> item_list = 
                             s->MainUI()->LoadedModules->selectedItems();

    if ((item_list.count() == 1) && ((item = item_list.first()) != 0))
    {
        QString text;
        LoadedMibModule *lmodule;
        for(int i = 0; i < Loaded.count(); i++)
        { 
            lmodule = Loaded[i];
            if (lmodule->name == item->text(0))
            {
                lmodule->PrintProperties(text);
                emit ModuleProperties(text);
                break;
            }
        }
    }    
}

// For sorting total module list based on name
bool compareModule(QStringList s1, QStringList s2)
{
    return s1[0] < s2[0];
}

static bool MibFilenameFilter(const QString& filename)
{
    // This is all futile. FIXME
    // To machine code, file extension says literally nothing about its content.
    // To a human, it *might* vaguely identify the content-type, possibly fooling the human.
    // But code like this function should not exist.
    // Instead, try to load every readable file as MIB, and back off gracefully.

    if (filename.endsWith("-MIB") ||
        filename.endsWith("-SMI") ||
        filename.endsWith("-PIB") ||
        filename.endsWith("-TC")  ||
        filename.endsWith("-TYPES")
        )
        return true;

    /* skip git merge conflict artifacts */
    if (filename.endsWith("-orig"))
        return false;

    QString extension = QFileInfo(filename).suffix();
    if (extension == "mib" || extension == "pib" || extension == "smi" ||
        extension == "MIB" || extension == "PIB" || extension == "SMI" ||
        /* net-snmp distribution */
        extension == "txt" ||
        /* many of taishin/vendor_mibs */
        extension == "my"  ||
        /* SMIv2 body files, as published by the IETF tooling */
        extension == "smiv2" || extension == "sming"
        )
        return true;

    return extension.isEmpty();
}

void MibModule::RebuildTotalList()
{
    MibBackend *mib = Mib();

    /* Enable error reporting */
    mib->SetErrorHandler(ModuleErrorHandler);
    mib->SetErrorLevel(MibErrorLevel::Warnings);

    const QStringList smipaths = mib->SearchPaths();
   
    Total.clear();
    QStringList errored_files;
    for (int i = 0; i < smipaths.size(); ++i)
    {
        QDir d(smipaths[i], "", QDir::Unsorted, QDir::Files | QDir::Readable);
        QStringList list = d.entryList();
        for (QStringListIterator it(list); it.hasNext(); )
        {
            const QString& fn = it.next();
            if (MibFilenameFilter(fn))
            {
                // Load each module and build a list of possible root oids
                // This is used for module auto-loading on mib walk
                QStringList module;

                // If a module has a fatal error, ignore it
                ErrorWhileLoading = false;
                const QString name = mib->LoadModule(fn);
                const MibModuleInfo *info = name.isEmpty() ? nullptr
                                                           : mib->ModuleByName(name);
                if (ErrorWhileLoading == true)
                {
                    errored_files << fn;
                    continue;
                }

                module += QFileInfo(fn.toLatin1()).fileName();

                if (info)
                {
                    if (const MibNodeInfo *node = info->Identity())
                        module += node->OidString();

                    const QList<const MibNodeInfo *> nodes = mib->ModuleNodes(info);
                    for (const MibNodeInfo *node : nodes)
                    {
                        if (node->Decl() == MibDecl::ValueAssignment)
                            module += node->OidString();
                    }
                }
                Total.append(module);
            }
        }
    }

    /* warn if there're MIBs which failed to load */
    if (!errored_files.empty())
    {
        std::sort(errored_files.begin(), errored_files.end());

        QMessageBox::warning (s->MainUI()->MIBTree, tr("MIB loading errors"),
                              tr("<p>The following MIB modules failed to load. See the Log tab.</p>")
                                  % "<code>\n"
                                  % errored_files.join('\n')
                                  % "\n</code>",
                              QMessageBox::Ok, Qt::NoButton);
    }

    std::sort(Total.begin(), Total.end(), compareModule);
}

// Attempts to identify and load a mib module that resolves a specific oid
//
// Returns the mib module's filename if there is a match, otherwise
// returns an empty string
QString MibModule::LoadBestModule(QString oid)
{
    // If automatic loading is disabled, return
    if ((s->PreferencesObj()->GetAutomaticLoading() == 3) || 
        (Policy == MIBLOAD_NONE))
        return "";

    QString best_file = "";
    QString best_oid = "";

    // Loop though all mibs
    for (auto& mib: Total)
    {
        // Loop through all possible root oids for each mib
        for (auto& root_oid: mib)
        {
            // If we have a possible match better than the best so far ...
            if (root_oid != "" && oid.startsWith(root_oid) &&
                root_oid.size() > best_oid.size())
            {
                // ...and it is not loaded ...
                if (Unloaded.contains(mib[0]))
                {
                    // ... note it as best match so far and continue.
                    best_file = mib[0];
                    best_oid = root_oid;
                }
                break;
            }
        }
    }

    // We have a match, try to load it
    if (best_file != "")
    {
        // If automatic loading prompt is enabled and load policy is not set to all
        if ((s->PreferencesObj()->GetAutomaticLoading() == 2) &&
            (Policy != MIBLOAD_ALL))
        {
            emit StopAgentTimer();
            int ret = QMessageBox::question (
                        s->MainUI()->MIBTree,
                        tr("SnmpB automatic MIB loading"),
                        tr("Unknown OID %1\nAttempt to load MIB module where this OID is defined?").arg(oid),
                        QMessageBox::Yes | QMessageBox::No | 
                        QMessageBox::YesToAll | QMessageBox::NoToAll,
                        QMessageBox::Yes
                      );

            switch (ret)
            {
                case QMessageBox::NoToAll:
                    Policy = MIBLOAD_NONE;
                    // fallthrough
                case QMessageBox::No:
                    return "";
                case QMessageBox::YesToAll:
                    Policy = MIBLOAD_ALL;
                    break;
                case QMessageBox::Yes:
                default:
                    break;
            }
        }

        // Load the module
        Wanted.append(best_file.toLatin1().data());
        s->PreferencesObj()->Save();
        Refresh();

        s->TabSelected();
    }

    return best_file;
}

bool lessThanLoadedMibModule(const LoadedMibModule *lm1, 
                             const LoadedMibModule *lm2)
{
    return lm1->name < lm2->name;
}

void MibModule::RebuildLoadedList()
{
    Loaded.clear();
    s->MainUI()->LoadedModules->clear();

    const QList<const MibModuleInfo *> modules = Mib()->Modules();
    for (const MibModuleInfo *mod : modules)
    {
        LoadedMibModule *lmodule = new LoadedMibModule(mod);
        Loaded.append(lmodule);

        QString required = Wanted.contains(lmodule->name) ? tr("yes") : tr("no");

        QStringList columns;
        columns << lmodule->name
                << required
                << lmodule->GetMibLanguage()
                << lmodule->module->Path();
        new QTreeWidgetItem(s->MainUI()->LoadedModules, columns);
    }
    
    std::sort(Loaded.begin(), Loaded.end(), lessThanLoadedMibModule);
}

void MibModule::RebuildUnloadedList()
{
    Unloaded.clear();
    s->MainUI()->UnloadedModules->clear();
    
    for(int i = 0; i < Total.count(); ++i)
    {
        QString current = Total[i][0];

        bool found = false;
        for(int j = 0; j < Loaded.count(); j++)
        { 
            if (QFileInfo(Loaded[j]->module->Path()).fileName() == current)
            {
                found = true;
                break;
            }
        }
        if (!found) {
            Unloaded.append(current);
            new QTreeWidgetItem(s->MainUI()->UnloadedModules, 
                                QStringList(current));
        }
    }
}

void MibModule::AddModule()
{
    QList<QTreeWidgetItem *> item_list = 
                             s->MainUI()->UnloadedModules->selectedItems();

    for (int i = 0; i < item_list.size(); i++)
        Wanted.append(item_list[i]->text(0).toLatin1().data());

    if (!item_list.empty())
    {
        s->PreferencesObj()->Save();
    }
}

void MibModule::RemoveModule()
{
    QList<QTreeWidgetItem *> item_list = 
                             s->MainUI()->LoadedModules->selectedItems();

    for (int i = 0; i < item_list.size(); i++)
        Wanted.removeAll(QFileInfo(item_list[i]->text(3)).fileName());

    if (!item_list.empty())
    {
        s->PreferencesObj()->Save();
    }
}

void MibModule::ReadMibPaths()
{
    // read in MIB path from config
    QStringList paths;
    QSettings settings;
    int size = settings.beginReadArray("mibpaths");
    for (int i = 0; i < size; ++i) {
        settings.setArrayIndex(i);
        paths << settings.value("dir").toString();
    }

    Mib()->SetSearchPaths(paths);
}

void MibModule::ReadMibPreloads()
{
    // read in MIB preload list from preferences
    Wanted.clear();
    QSettings settings;
    int size = settings.beginReadArray("mibpreloads");
    for (int i = 0; i < size; ++i) {
        settings.setArrayIndex(i);
        Wanted << settings.value("mib").toString();
    }
}

void MibModule::Refresh()
{
    const QStringList old_paths = Mib()->SearchPaths();
    ReadMibPaths();

    if (old_paths != Mib()->SearchPaths()) {
        // trigger MIB rescan
        RescanPath();
    }

    ReadMibPreloads();

    InitLib(1);

    s->MibLoaderObj()->Load(Wanted);
    RebuildLoadedList();
    RebuildUnloadedList();
    s->MainUI()->LoadedModules->resizeColumnToContents(0);
    s->MainUI()->UnloadedModules->resizeColumnToContents(0);
    s->MainUI()->LoadedModules->sortByColumn(0, Qt::AscendingOrder);
    s->MainUI()->UnloadedModules->sortByColumn(0, Qt::AscendingOrder);
}

void MibModule::RescanPath()
{
    ReadMibPaths();
    RebuildTotalList(); // this guy is slow...
    Refresh();
}

void MibModule::InitLib(int restart)
{
    MibBackend *mib = Mib();

    mib->SetErrorHandler(ModuleErrorHandler);
    mib->SetErrorLevel(MibErrorLevel::Errors);

    if (restart)
        mib->Restart();
    else if (mib->SearchPaths().isEmpty())
        mib->Init(QStringList());
}
