// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-FileCopyrightText: 2026 SnmpB contributors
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
#ifndef MIBMODULE_H
#define MIBMODULE_H

#include "snmpb.h"
#include "mibview.h"
#include "mibbackend.h"
#include "mibindex.h"

// The MIB subsystem's state: which directories are searched, which modules are
// compiled in, and which of them load automatically at start-up.
//
// Two collections, deliberately separate:
//
//   MibIndex           what exists on disk (cheap, header-only, cached)
//   MibBackend         what is compiled in the process (expensive, authoritative)
//
// Everything user-facing is keyed on the *declared module name*, never on the
// file name. A file called PAN-PRODUCT-MIB.my declares PAN-PRODUCTS-MIB, and
// the two must not be confused: net-snmp resolves by declared name, so a
// file-name key lists a module as available that the compiler calls missing.
class MibModule: public QObject
{
    Q_OBJECT

public:
    enum AutomaticLoadingPolicy {MIBLOAD_ALL, MIBLOAD_DEFAULT, MIBLOAD_NONE};

    MibModule(Snmpb *snmpb);

    void SendLogError(const QString& text){ErrorWhileLoading=true; emit LogError(text);}

    // Called when a response names an OID nothing has defined yet: find the
    // module whose root covers it and compile that module in.
    QString LoadBestModule(QString oid);

    void SetLoadingPolicy(enum AutomaticLoadingPolicy p) {Policy = p;}
    enum AutomaticLoadingPolicy LoadingPolicy(void) const { return Policy; }

    void ReadMibPaths();
    void ReadMibPreloads();
    QStringList GetWantedModules() { return Wanted; }

    MibIndex *Index(void) { return &index; }
    QStringList SearchPaths(void) const { return Mib()->SearchPaths(); }

    bool IsLoaded(const QString &module) const;
    bool IsPreloaded(const QString &module) const;
    QStringList LoadedModules(void) const;

    // Library operations. Load/Unload are idempotent and each ends in exactly
    // one rebuild, so importing twenty files compiles once, not twenty times.
    void LoadModules(const QStringList &modules);
    void UnloadModules(const QStringList &modules);
    void UnloadAll(void);

    // Adds directories to the end of the search path (used by "import in
    // place") and re-indexes. The user collection stays first.
    void AddSearchPaths(const QStringList &dirs);

    // Replaces the whole search path: persists it in canonical form, re-indexes
    // and recompiles what is loaded. The user collection is always first.
    void SetSearchPaths(const QStringList &dirs);

    // A file was rewritten on disk (the editor saved it). Re-index it and, if
    // it belongs to the loaded set, rebuild the compiler and the tree.
    void ModuleFileChanged(const QString &path);

    // Diagnostic from the last attempt to compile `module`, empty on success.
    QString LastLoadError(const QString &module) const;

    // Set when the module was handed to the compiler and did not come back:
    // the compiler had nothing to say (no error, no nodes), so this is the
    // explanation the Library shows instead of leaving the row on "Pending".
    QString LastLoadProblem(const QString &module) const;

signals:
    void ModulesChanged();
    void LogError(const QString& text);
    void StopAgentTimer();

public slots:
    void Refresh();
    void RescanPath();

private:
    void InitLib(int restart);
    void RebuildRoots(void);
    void RecordLoadProblems(void);
    QString ModuleForEntry(const QString &entry) const;
    void SaveMibPreloads(void);
    void ReadMibFirstLoads(void);
    void SaveMibFirstLoads(void);
    void WriteMibPaths(const QStringList &paths);
    void CompilerError(const MibError &error);
    QString ResolveModuleName(const QString &nameOrFile) const;

private:
    Snmpb *s;

    MibIndex index;
    QStringList Wanted;                 // module names loaded at every start
    QStringList FirstLoad;              // modules that must be parsed first
    QStringList Stuck;                  // modules that fail even when parsed first
    QHash<QString, QString> RootOids;   // module -> numeric root, built lazily
    QHash<QString, QString> LoadErrors;
    QHash<QString, QString> LoadProblems;

    enum AutomaticLoadingPolicy Policy;
    bool ErrorWhileLoading;
};

#endif /* MIBMODULE_H */
