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

#include <algorithm>
#include <qfileinfo.h>
#include <qdir.h>
#include <qmessagebox.h>
#include <QSettings>
#include <QStringBuilder>

#include "mibmodule.h"
#include "agent.h"
#include "preferences.h"
#include "apppaths.h"

MibModule::MibModule(Snmpb *snmpb)
    : s(snmpb)
    , Policy(MIBLOAD_DEFAULT)
    , ErrorWhileLoading(false)
{
    // Must be connected before the first compile ...
    connect(this, SIGNAL ( LogError(QString) ),
            s->MainUI()->LogOutput, SLOT ( appendPlainText(QString) ));
    connect(this, SIGNAL( StopAgentTimer() ),
            s->AgentObj(), SLOT( StopTimer() ));

    InitLib(0);
    // The index only: this constructor runs before the main window is shown,
    // and compiling the preload set takes seconds on a real collection. The
    // load itself is deferred (Snmpb::BindToGUI) so the window comes up
    // immediately and the tree fills right after the first paint.
    ReadMibPaths();
    index.Scan(Mib()->SearchPaths());
    index.CacheSave();
}

void MibModule::CompilerError(const MibError &error)
{
    // Severity 0-3 are errors, 4-5 warnings, 6-9 information. Loading reports
    // errors only; "Verify MIB" asks the backend for everything.
    if (error.severity > 1)
        return;

    // net-snmp names the file it choked on, so the module can be identified
    // without the caller having to keep track of what it was compiling.
    QString module;
    if (const MibIndexEntry *entry = index.EntryForPath(error.path))
        module = entry->module;
    if (module.isEmpty())
        module = QFileInfo(error.path).fileName();

    if (!LoadErrors.contains(module))
    {
        LoadErrors.insert(module,
                          error.line > 0
                              ? tr("line %1: %2").arg(error.line).arg(error.message)
                              : error.message);
    }

    ErrorWhileLoading = true;
    emit LogError(tr("ERROR(%1) loading %2: %3")
                      .arg(error.severity)
                      .arg(error.path, error.message));
}

void MibModule::ReadMibPaths()
{
    QStringList paths;
    QStringList stored;     // verbatim, so a heal can be detected

    QSettings settings;
    const int size = settings.beginReadArray("mibpaths");
    for (int i = 0; i < size; ++i) {
        settings.setArrayIndex(i);
        const QString value = settings.value("dir").toString();
        if (value.isEmpty())
            continue;

        // Normalise on the way in. A configuration written before the paths
        // were cleaned holds "/opt/snmpb/bin/../share/snmpb/mibs/ietf", and
        // nothing rewrote it: every restart reloaded the same string and the
        // Preferences list kept showing it.
        const QString dir = AppPaths::NormalizeDir(value);

        if (!stored.contains(value))
            stored << value;
        if (!dir.isEmpty() && !paths.contains(dir))
            paths << dir;
    }
    settings.endArray();

    // Nothing usable stored: this is either a first run or a configuration
    // whose directories were deleted. Fall back to the packs shipped next to
    // the binary rather than coming up with an empty tree.
    if (paths.isEmpty())
        paths = AppPaths::BundledMibDirs();

    // The user's own collection always comes first. Import writes into it, the
    // editor saves into it, and a module the user added has to shadow the
    // bundled module of the same name instead of colliding with it.
    const QString collection = AppPaths::MibCollectionDir();
    paths.removeAll(collection);
    paths.prepend(collection);

    Mib()->SetSearchPaths(paths);

    // Heal the stored copy only when there was something to heal. Rewriting a
    // first run (no array at all) would pin the bundled directories into the
    // settings file, and that is exactly what the "the application was moved,
    // fall back to the packs next to it" path must stay free to do.
    if (!stored.isEmpty() && paths != stored)
        WriteMibPaths(paths);
}

void MibModule::WriteMibPaths(const QStringList &paths)
{
    const QString collection = AppPaths::MibCollectionDir();

    // One spelling, and no duplicates: the list is shown in Preferences and
    // handed to net-snmp as-is, so "<prefix>/bin/../share/..." must not be
    // able to leave this function.
    QStringList ordered;
    for (const QString &path : paths) {
        const QString dir = AppPaths::NormalizeDir(path);
        if (!dir.isEmpty() && !ordered.contains(dir))
            ordered << dir;
    }

    ordered.removeAll(collection);
    ordered.prepend(collection);

    QSettings settings;

    // Same reason as the preload array: an array written over a longer one
    // keeps the old tail.
    settings.remove(QStringLiteral("mibpaths"));

    settings.beginWriteArray("mibpaths");
    for (int i = 0; i < ordered.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue("dir", ordered[i]);
    }
    settings.endArray();

    // SetSearchPaths() writes and then rescans, and the rescan re-reads this
    // array; syncing keeps the two passes from disagreeing about what is on
    // disk.
    settings.sync();
}

void MibModule::SetSearchPaths(const QStringList &dirs)
{
    QStringList paths = dirs;

    // The collection is not a preference: every operation in this class
    // assumes it is first on the path, so it is enforced here instead of in
    // each caller.
    const QString collection = AppPaths::MibCollectionDir();
    paths.removeAll(collection);
    paths.prepend(collection);

    WriteMibPaths(paths);
    RescanPath();
}

void MibModule::AddSearchPaths(const QStringList &dirs)
{
    QStringList paths = Mib()->SearchPaths();
    const QStringList before = paths;

    for (const QString &dir : dirs) {
        const QString clean = AppPaths::NormalizeDir(dir);
        if (!clean.isEmpty() && !paths.contains(clean))
            paths << clean;
    }

    if (paths == before)
        return;

    WriteMibPaths(paths);
    RescanPath();
}

void MibModule::ReadMibPreloads()
{
    QStringList stored;

    QSettings settings;
    const int size = settings.beginReadArray("mibpreloads");
    for (int i = 0; i < size; ++i) {
        settings.setArrayIndex(i);
        const QString value = settings.value("mib").toString();
        if (!value.isEmpty())
            stored << value;
    }
    settings.endArray();

    // 2.0 stored file names here. Translate once: the whole point of the index
    // is that a preload follows the module, not the name of the file it came
    // in (PAN-PRODUCT-MIB.my declares PAN-PRODUCTS-MIB).
    Wanted.clear();
    for (const QString &value : stored) {
        const QString name = ResolveModuleName(value);
        if (!name.isEmpty() && !Wanted.contains(name))
            Wanted << name;
    }
}

void MibModule::SaveMibPreloads(void)
{
    QSettings settings;

    // A settings array never shrinks on its own: writing two entries over a
    // five-entry list leaves the last three in place. Unloading a module would
    // then come back after the next start-up.
    settings.remove(QStringLiteral("mibpreloads"));

    settings.beginWriteArray("mibpreloads");
    for (int i = 0; i < Wanted.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue("mib", Wanted[i]);
    }
    settings.endArray();
}

void MibModule::ReadMibFirstLoads(void)
{
    QSettings settings;

    QStringList storedFirst;
    const int first = settings.beginReadArray("mibfirst");
    for (int i = 0; i < first; ++i) {
        settings.setArrayIndex(i);
        const QString value = settings.value("mib").toString();
        if (!value.isEmpty())
            storedFirst << value;
    }
    settings.endArray();

    QStringList storedStuck;
    const int stuck = settings.beginReadArray("mibstuck");
    for (int i = 0; i < stuck; ++i) {
        settings.setArrayIndex(i);
        const QString value = settings.value("mib").toString();
        if (!value.isEmpty())
            storedStuck << value;
    }
    settings.endArray();

    // Only a module that is still preloaded has any business holding a slot in
    // either set: unloading a module must not leave a phantom entry behind.
    FirstLoad.clear();
    for (const QString &name : storedFirst)
        if (Wanted.contains(name) && !FirstLoad.contains(name))
            FirstLoad << name;

    Stuck.clear();
    for (const QString &name : storedStuck)
        if (Wanted.contains(name) && !Stuck.contains(name))
            Stuck << name;

    if (FirstLoad != storedFirst || Stuck != storedStuck)
        SaveMibFirstLoads();
}

void MibModule::SaveMibFirstLoads(void)
{
    QSettings settings;

    // Same reason as SaveMibPreloads: a QSettings array never shrinks on its
    // own, so an emptied key would keep its old entries alive.
    settings.remove(QStringLiteral("mibfirst"));
    settings.beginWriteArray("mibfirst");
    for (int i = 0; i < FirstLoad.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue("mib", FirstLoad[i]);
    }
    settings.endArray();

    settings.remove(QStringLiteral("mibstuck"));
    settings.beginWriteArray("mibstuck");
    for (int i = 0; i < Stuck.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue("mib", Stuck[i]);
    }
    settings.endArray();
}

QString MibModule::ResolveModuleName(const QString &nameOrFile) const
{
    if (nameOrFile.isEmpty())
        return QString();

    if (const MibIndexEntry *entry = index.Entry(nameOrFile))
        return entry->module;

    if (const MibIndexEntry *entry = index.EntryForPath(nameOrFile))
        return entry->module;

    // A bare file name, as stored by 2.0 and as given on a command line:
    // translate it through the index.
    const QString base = QFileInfo(nameOrFile).fileName();
    for (const MibIndexEntry &entry : index.Entries()) {
        if (entry.isValid() && entry.file.compare(base, Qt::CaseInsensitive) == 0)
            return entry.module;
    }

    return nameOrFile;
}

bool MibModule::IsLoaded(const QString &module) const
{
    // The loader knows what it compiled, including modules that arrived as
    // imports of another module. That is the authoritative answer.
    if (s->MibLoaderObj()->IsModuleLoaded(module))
        return true;

    const MibModuleInfo *info = Mib()->ModuleByName(module);
    if (!info)
        return false;

    // "Found" is not "loaded". net-snmp's which_module() answers for any module
    // it has seen while indexing a MIB directory, including the ones it never
    // parsed, so an index of 337 files looks like 337 loaded modules. A module
    // that was really read in contributes at least one node to the tree.
    //
    // The exception is the modules whose whole content is macro and type
    // definitions: they have no nodes by nature, and they are always pulled in
    // as dependencies, so they are reported as available and harmless.
    if (!Mib()->ModuleNodes(info).isEmpty())
        return true;

    static const QStringList typeOnly = {
        QStringLiteral("SNMPv2-TC"),
        QStringLiteral("SNMPv2-CONF"),
        QStringLiteral("RFC-1212"),
        QStringLiteral("RFC-1215"),
        QStringLiteral("IPV6-TC"),
    };

    return typeOnly.contains(module);
}

bool MibModule::IsPreloaded(const QString &module) const
{
    return Wanted.contains(module);
}

QStringList MibModule::LoadedModules(void) const
{
    QStringList names;

    for (const MibModuleInfo *info : Mib()->Modules())
        names << info->Name();

    names.sort(Qt::CaseInsensitive);
    return names;
}

QString MibModule::LastLoadError(const QString &module) const
{
    return LoadErrors.value(module);
}

void MibModule::LoadModules(const QStringList &modules)
{
    QStringList added;

    for (const QString &module : modules) {
        const QString resolved = ResolveModuleName(module);
        if (resolved.isEmpty() || Wanted.contains(resolved))
            continue;
        Wanted << resolved;
        added << resolved;
    }

    if (added.isEmpty())
        return;

    SaveMibPreloads();
    Refresh();
}

void MibModule::UnloadModules(const QStringList &modules)
{
    bool changed = false;

    for (const QString &module : modules) {
        const QString resolved = ResolveModuleName(module);
        if (resolved.isEmpty())
            continue;
        if (Wanted.removeAll(resolved) > 0)
            changed = true;
    }

    if (!changed)
        return;

    SaveMibPreloads();
    Refresh();
}

void MibModule::UnloadAll(void)
{
    if (Wanted.isEmpty())
        return;

    Wanted.clear();
    SaveMibPreloads();
    Refresh();
}

void MibModule::ModuleFileChanged(const QString &path)
{
    // A file outside every search path is not part of the library. Editing a
    // copy somewhere else must not make the same module appear twice in the
    // index -- and must not make the compiler parse two files that declare
    // the same module name, which it reports as a "replacement" warning.
    const QString dir = QFileInfo(path).absolutePath();
    if (!Mib()->SearchPaths().contains(dir))
    {
        emit ModulesChanged();
        return;
    }

    index.Refresh(path);
    index.CacheSave();

    const MibIndexEntry *entry = index.EntryForPath(path);
    if (!entry || !entry->isValid()) {
        emit ModulesChanged();
        return;
    }

    // Only a module that is part of the compiled set changes what the tree can
    // show. A file the user opened from somewhere else just gets indexed.
    if (Wanted.contains(entry->module) || IsLoaded(entry->module))
        Refresh();
    else
        emit ModulesChanged();
}

void MibModule::Refresh()
{
    ReadMibPaths();
    ReadMibPreloads();
    ReadMibFirstLoads();

    // The editor installs its own handler while verifying a module; every
    // library operation takes the handler back.
    Mib()->SetErrorHandler([this](const MibError &error) { CompilerError(error); });
    Mib()->SetErrorLevel(MibErrorLevel::Errors);

    LoadErrors.clear();
    ErrorWhileLoading = false;

    // Restart: the preload set may have changed, and a module that failed to
    // compile last time must get another chance. net-snmp never unloads a
    // single module, so this is a full rebuild by design.
    InitLib(1);

    // Hand the compiler the files the index found rather than the module
    // names. net-snmp resolves a name by searching its MIB directories, and
    // that search is built once per process: a file copied into the collection
    // while the application is running is invisible to it, so loading by name
    // silently finds nothing. The index already knows the file for every
    // module, and the path form of LoadModule() reads it directly.
    //
    // Modules that once needed to be read before anything else go first, so a
    // machine that hit the compiler quirk below pays for its retry exactly
    // once, not on every start.
    QStringList files;
    QStringList deferred;
    for (const QString &module : Wanted) {
        const MibIndexEntry *entry = index.Entry(module);
        const QString file = entry ? entry->path : module;  // type-only / built-in
        if (FirstLoad.contains(module))
            files << file;
        else
            deferred << file;
    }
    files += deferred;

    s->MibLoaderObj()->Load(files);

    // net-snmp cannot unload a single module, so retrying anything means
    // rebuilding the tree. That is still worth doing after a failure, because
    // one measured case is order-dependent rather than broken: 5.9.4.pre2
    // refuses CISCO-IP-STAT-MIB once *any* other module has been parsed, and
    // accepts it as the first thing it reads. Give those files the front of the
    // queue, rebuild once, and remember the outcome.
    //
    // Two sets, because the two outcomes cost very different things:
    //   mibfirst  the retry rescued them -- load them first from now on, so the
    //             retry itself never happens again;
    //   mibstuck  the retry did not rescue them -- do not try again. Retrying a
    //             genuinely broken file every start would mean two full tree
    //             builds on every start, forever.
    const QStringList failures = s->MibLoaderObj()->Failures();
    if (!failures.isEmpty())
    {
        QStringList retryable;
        for (const QString &entry : failures)
        {
            const QString module = ModuleForEntry(entry);
            // Only a file that exists can be order-dependent. A bare module
            // name that no path declares is simply absent, and handing it to
            // net-snmp again is worse than useless: a failed read leaves the
            // parser's pending IMPORTS behind, and the *next* file inherits
            // them (measured: one stale preload cost fifteen working modules).
            const bool is_file = entry.contains(QLatin1Char('/')) &&
                                 QFileInfo::exists(entry);
            if (is_file && !Stuck.contains(module))
                retryable << entry;
        }

        if (!retryable.isEmpty())
        {
            QStringList retry = retryable;
            for (const QString &file : files)
                if (!retry.contains(file))
                    retry << file;

            emit LogError(tr("Retrying %n module(s) before the rest: the compiler "
                             "only reads them on a fresh tree.", "",
                             retryable.size()));

            InitLib(1);
            s->MibLoaderObj()->Load(retry);

            const QStringList after = s->MibLoaderObj()->Failures();

            if (after.size() > failures.size())
            {
                // The retry lost more modules than it saved. Undo it rather
                // than keep a tree that is missing working modules: these files
                // are not order-dependent, they are incompatible, and they must
                // not be retried again.
                for (const QString &entry : retryable)
                {
                    const QString module = ModuleForEntry(entry);
                    if (!module.isEmpty() && !Stuck.contains(module))
                        Stuck << module;
                }
                SaveMibFirstLoads();

                InitLib(1);
                s->MibLoaderObj()->Load(files);
            }
            else
            {
                for (const QString &entry : retryable)
                {
                    const QString module = ModuleForEntry(entry);
                    if (module.isEmpty())
                        continue;
                    if (after.contains(entry))
                    {
                        if (!Stuck.contains(module))
                            Stuck << module;
                    }
                    else if (!FirstLoad.contains(module))
                    {
                        FirstLoad << module;
                    }
                }
                SaveMibFirstLoads();
            }
        }
    }

    RecordLoadProblems();

    RootOids.clear();

    emit ModulesChanged();
}

void MibModule::RecordLoadProblems(void)
{
    // A module can be in the preload list, have a file in the index, be handed
    // to the compiler and still not appear in the tree. Until now that showed
    // as "Pending" with no explanation, which reads like "queued" and never
    // resolves. Record the loader's answer per module so the Library can say
    // what happened; the log line is the long form.
    LoadProblems.clear();

    for (const QString &entry : s->MibLoaderObj()->Failures())
    {
        const QString module = ModuleForEntry(entry);

        // Two different failures hide behind the same empty answer from the
        // compiler, and the remedy differs: a file that is gone needs the
        // module removed or re-imported, a file that is present needs a
        // compiler it can be read by.
        const bool is_path = entry.contains(QLatin1Char('/'))
                          || entry.contains(QLatin1Char('\\'));
        QString problem;
        if (!is_path)
            problem = tr("No file on the MIB search paths declares %1.").arg(entry);
        else if (QFileInfo::exists(entry))
            problem = tr("The MIB compiler read %1 but produced no module for it. "
                         "This MIB may need a different net-snmp version.")
                          .arg(entry);
        else
            problem = tr("%1 is no longer on disk. Remove the module, or import "
                         "the file again.").arg(entry);

        LoadProblems.insert(module, problem);
        emit LogError(tr("Error: `%1` cannot be loaded: %2").arg(entry, problem));
    }
}

QString MibModule::ModuleForEntry(const QString &entry) const
{
    if (const MibIndexEntry *found = index.EntryForPath(entry))
        return found->module;

    // A bare module name (type-only or built-in) is already a module name.
    if (!entry.contains(QLatin1Char('/')) && !entry.contains(QLatin1Char('\\')))
        return entry;

    return QFileInfo(entry).fileName();
}

QString MibModule::LastLoadProblem(const QString &module) const
{
    return LoadProblems.value(module);
}

void MibModule::RescanPath()
{
    ReadMibPaths();

    index.Scan(Mib()->SearchPaths());
    index.CacheSave();

    Refresh();
}

void MibModule::InitLib(int restart)
{
    MibBackend *mib = Mib();

    mib->SetErrorHandler([this](const MibError &error) { CompilerError(error); });
    mib->SetErrorLevel(MibErrorLevel::Errors);

    if (restart)
        mib->Restart();
    else if (mib->SearchPaths().isEmpty())
        mib->Init(QStringList());
}

/*
 * Automatic module loading.
 *
 * The 2.0 implementation compiled every file in every search path at start-up,
 * kept the file names that worked, and looked up an unknown OID among their
 * root OIDs. That is why a vendor directory with one broken MIB produced a
 * modal dialog before the user had done anything, and why the whole thing took
 * seconds with a large collection.
 *
 * The index knows each module's MODULE-IDENTITY from the header alone, so the
 * same lookup is now arithmetic: resolve the identity's parent to a numeric
 * OID once, then compare prefixes. Nothing is compiled until a response
 * actually needs it.
 */
void MibModule::RebuildRoots(void)
{
    RootOids.clear();

    MibBackend *mib = Mib();

    // The handful of names every MODULE-IDENTITY hangs off, resolved without
    // asking the compiler. Most modules point at one of these; the rest point
    // at a symbol inside a sibling module, which needs that module loaded and
    // simply yields no root until it is.
    static const QHash<QString, QString> wellKnown = {
        {QStringLiteral("iso"), QStringLiteral("1")},
        {QStringLiteral("org"), QStringLiteral("1.3")},
        {QStringLiteral("dod"), QStringLiteral("1.3.6")},
        {QStringLiteral("internet"), QStringLiteral("1.3.6.1")},
        {QStringLiteral("directory"), QStringLiteral("1.3.6.1.1")},
        {QStringLiteral("mgmt"), QStringLiteral("1.3.6.1.2")},
        {QStringLiteral("mib-2"), QStringLiteral("1.3.6.1.2.1")},
        {QStringLiteral("transmission"), QStringLiteral("1.3.6.1.2.1.10")},
        {QStringLiteral("experimental"), QStringLiteral("1.3.6.1.3")},
        {QStringLiteral("private"), QStringLiteral("1.3.6.1.4")},
        {QStringLiteral("enterprises"), QStringLiteral("1.3.6.1.4.1")},
        {QStringLiteral("security"), QStringLiteral("1.3.6.1.5")},
        {QStringLiteral("snmpV2"), QStringLiteral("1.3.6.1.6")},
        {QStringLiteral("snmpDomains"), QStringLiteral("1.3.6.1.6.1")},
        {QStringLiteral("snmpProxys"), QStringLiteral("1.3.6.1.6.2")},
        {QStringLiteral("snmpModules"), QStringLiteral("1.3.6.1.6.3")},
    };

    for (const MibIndexEntry &entry : index.Entries()) {
        if (!entry.isValid() || entry.identityParent.isEmpty() ||
            entry.identitySubid == 0)
            continue;

        if (RootOids.contains(entry.module))
            continue;

        QString parent;

        if (const MibNodeInfo *node = mib->NodeByName(entry.identityParent))
            parent = node->OidString();
        else
            parent = wellKnown.value(entry.identityParent);

        if (parent.isEmpty())
            continue;

        RootOids.insert(entry.module,
                        parent + QLatin1Char('.') +
                            QString::number(entry.identitySubid));
    }
}

QString MibModule::LoadBestModule(QString oid)
{
    // If automatic loading is disabled, return
    if ((s->PreferencesObj()->GetAutomaticLoading() == 3) ||
        (Policy == MIBLOAD_NONE))
        return "";

    if (RootOids.isEmpty())
        RebuildRoots();

    QString best_module;
    QString best_oid;

    for (auto it = RootOids.cbegin(); it != RootOids.cend(); ++it) {
        const QString &root = it.value();

        if (!oid.startsWith(root))
            continue;
        if (root.size() <= best_oid.size())
            continue;
        if (IsLoaded(it.key()))
            continue;

        best_module = it.key();
        best_oid = root;
    }

    if (best_module.isEmpty())
        return "";

    // If automatic loading prompt is enabled and load policy is not set to all
    if ((s->PreferencesObj()->GetAutomaticLoading() == 2) &&
        (Policy != MIBLOAD_ALL))
    {
        emit StopAgentTimer();

        int ret = QMessageBox::question (
                    s->MainUI()->MIBTree,
                    tr("SnmpB automatic MIB loading"),
                    tr("Unknown OID %1\nAttempt to load MIB module %2 where this OID is defined?").arg(oid, best_module),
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

    Wanted << best_module;
    SaveMibPreloads();
    Refresh();

    return best_module;
}
