// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QApplication>
#include <algorithm>
#include <QFileInfo>
#include <QDir>
#include <QMessageBox>
#include <QSettings>
#include <QStringBuilder>

#include "mibmodule.h"
#include "agent.h"
#include "mibpreloads.h"
#include "miblint.h"
#include "qsettingsarray.h"
#include "mibpathstore.h"
#include "preferences.h"
#include "apppaths.h"

MibModule::MibModule(Snmpb *snmpb)
    : s(snmpb)
    , Policy(AutomaticLoadingPolicy::Default)
{
    // Must be connected before the first compile ...
    connect(this, &MibModule::LogError,
            s->MainUI()->LogOutput, &QPlainTextEdit::appendPlainText);
    connect(this, &MibModule::StopAgentTimer,
            s->AgentObj(), &Agent::StopTimer);
    // Runtime net-snmp events -- the trap receiver's silent v3 USM
    // rejects ("Authentication failed for <user>" from the library)
    // land in the Log tab beside the load-time ones.
    Mib()->SetRuntimeLogHandler(
        [this](const QString &line) { emit LogError(line); });

    InitLib(0);
    // Settings only: the constructor runs before the main window is shown,
    // and scanning a real collection walks every search path, so the scan
    // lives in ScanIndex(), called from the deferred startup step
    // (Snmpb::BindToGUI) after the first paint. The preload compile that
    // follows has the same property, and the tree fills in after both.
    ReadMibPaths();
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

    emit LogError(tr("ERROR(%1) loading %2: %3")
                      .arg(error.severity)
                      .arg(error.path, error.message));
}

void MibModule::ReadMibPaths()
{
    QStringList normalized;
    QStringList stored;     // verbatim, so a heal can be detected

    QSettings settings;
    const QStringList values = ReadStringArray(settings, "mibpaths", "dir");

    // Normalise on the way in. A configuration written before the paths
    // were cleaned holds "/opt/snmpb/bin/../share/snmpb/mibs/ietf", and
    // nothing rewrote it: every restart reloaded the same string and the
    // Preferences list kept showing it.
    for (const QString &value : values) {
        const QString dir = AppPaths::NormalizeDir(value);

        if (!stored.contains(value))
            stored << value;
        if (!dir.isEmpty() && !normalized.contains(dir))
            normalized << dir;
    }

    // Drop directories that vanished (an AppImage extraction path from a
    // previous build, a removed collection) and restore missing bundled
    // packs. The user's own collection always comes first: Import writes into
    // it, the editor saves into it, and a module the user added has to shadow
    // the bundled module of the same name instead of colliding with it.
    const QString collection = AppPaths::MibCollectionDir();
    QStringList paths = SnmpBMibPaths::Resolve(
        normalized, AppPaths::BundledMibDirs(), collection);

    Recursive = settings.value("mibpaths/recursive", false).toBool();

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

    // Keep the recursive flag beside the array; WriteStringArray() removes
    // the whole group, so writing it after the array is what preserves it.
    SnmpBMibPaths::WritePaths(settings, ordered, Recursive);
}

void MibModule::SetSearchPaths(const QStringList &dirs)
{
    SetSearchPaths(dirs, Recursive);
}

void MibModule::SetSearchPaths(const QStringList &dirs, bool recursive)
{
    Recursive = recursive;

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
    QSettings settings;
    const QStringList stored = ReadStringArray(settings, "mibpreloads", "mib");

    // 2.0 stored file names here. Translate once: the whole point of the index
    // is that a preload follows the module, not the name of the file it came
    // in (PAN-PRODUCT-MIB.my declares PAN-PRODUCTS-MIB).
    Wanted.clear();
    for (const QString &value : stored) {
        const QString name = ResolveModuleName(value);
        if (!name.isEmpty() && !Wanted.contains(name))
            Wanted << name;
    }

    // First run, nothing ever saved: seed the skeleton that mirrors
    // mibs/CORE.list minus the modules the backend carries compiled in.
    // The logic (and its contract with the closure test) lives in
    // mibpreloads.h, free of the application object, so the unit suite
    // asserts it on every platform CI builds.
    Wanted = SnmpBMibPreloads::ApplyFirstRunSeed(settings, Wanted);
}

void MibModule::SaveMibPreloads()
{
    QSettings settings;

    WriteStringArray(settings, "mibpreloads", "mib", Wanted);
}

void MibModule::ReadMibFirstLoads()
{
    QSettings settings;

    const QStringList storedFirst =
        ReadStringArray(settings, "mibfirst", "mib");
    const QStringList storedStuck =
        ReadStringArray(settings, "mibstuck", "mib");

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

void MibModule::SaveMibFirstLoads()
{
    QSettings settings;

    WriteStringArray(settings, "mibfirst", "mib", FirstLoad);
    WriteStringArray(settings, "mibstuck", "mib", Stuck);
}


QString MibModule::ResolveOid(const QString &nameOrOid) const
{
    const QString trimmed = nameOrOid.trimmed();
    if (trimmed.isEmpty())
        return QString();

    // Numeric dotted form passes through untouched; anything else is a
    // label the loaded modules may know (the address bar's rule).
    const QStringList parts = trimmed.split('.');
    bool numeric = !parts.isEmpty();
    for (const QString &part : parts)
    {
        bool ok = false;
        part.toULong(&ok);
        if (part.isEmpty() || !ok)
        {
            numeric = false;
            break;
        }
    }
    if (numeric)
        return trimmed;

    if (const MibNodeInfo *node = Mib()->NodeByName(trimmed))
        return node->OidString();
    return QString();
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

    return MibLint::IsTypeOnlyModule(module);
}

bool MibModule::IsPreloaded(const QString &module) const
{
    return Wanted.contains(module);
}

QStringList MibModule::LoadedModules() const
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

void MibModule::ModuleFileChanged(const QString &path)
{
    // A file outside every search path is not part of the library. Editing a
    // copy somewhere else must not make the same module appear twice in the
    // index -- and must not make the compiler parse two files that declare
    // the same module name, which it reports as a "replacement" warning.
    const QString absolute = QFileInfo(path).absoluteFilePath();
    bool in_search = false;
    for (const QString &root : Mib()->SearchPaths()) {
        const QString cleanRoot = QDir::cleanPath(root);
        const QString prefix = cleanRoot.endsWith(QLatin1Char('/'))
                                   ? cleanRoot
                                   : cleanRoot + QLatin1Char('/');
        if (Recursive && absolute.startsWith(prefix)) {
            in_search = true;
            break;
        }
        if (!Recursive && QFileInfo(path).absolutePath() == root) {
            in_search = true;
            break;
        }
    }
    if (!in_search)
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

    Mib()->SetErrorHandler([this](const MibError &error) { CompilerError(error); });
    Mib()->SetErrorLevel(MibErrorLevel::Errors);

    LoadErrors.clear();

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
    const QStringList ordered = index.LoadOrder(Wanted);
    for (const QString &module : ordered) {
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
    // some failures are order-dependent rather than broken: 5.9.4.pre2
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
            // them.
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

void MibModule::RecordLoadProblems()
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

void MibModule::ScanIndex()
{
    ReadMibPaths();

    index.Scan(Mib()->SearchPaths(), Recursive, AppPaths::MibCollectionDir());
    index.CacheSave();
}

void MibModule::RescanPath()
{
    ScanIndex();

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
void MibModule::RebuildRoots()
{
    RootOids.clear();

    MibBackend *mib = Mib();

    // The handful of names every MODULE-IDENTITY hangs off, resolved without
    // asking the compiler (the table the linter shares). Most modules point
    // at one of these; the rest point at a symbol inside a sibling module,
    // which needs that module loaded and simply yields no root until it is.
    const QHash<QString, QString> &wellKnown = MibLint::WellKnownRootOids();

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
        (Policy == AutomaticLoadingPolicy::None))
        return "";

    if (RootOids.isEmpty())
        RebuildRoots();

    QString best_module;
    QString best_oid;

    for (auto it = RootOids.cbegin(); it != RootOids.cend(); ++it) {
        const QString &root = it.value();

        // Arc-boundary-safe prefix match: a plain startsWith() lets
        // "1.3.6.1.2.1.25.3.2" match the root "1.3.6.1.2.1.2" because the
        // arc "25" starts with the character "2", and the wrong module
        // wins the longest-prefix contest.
        if (!oid.startsWith(root) ||
            (oid.size() > root.size() &&
             oid.at(root.size()) != QLatin1Char('.')))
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
        (Policy != AutomaticLoadingPolicy::All))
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
                Policy = AutomaticLoadingPolicy::None;
                [[fallthrough]];
            case QMessageBox::No:
                return "";
            case QMessageBox::YesToAll:
                Policy = AutomaticLoadingPolicy::All;
                break;
            case QMessageBox::Yes:
            default:
                break;
        }
    }

    Wanted << best_module;
    SaveMibPreloads();
    // Refresh() restarts the compiler backend and recompiles the whole
    // preload set -- seconds on the GUI thread (single-threaded by
    // design, see snmpb.cpp). A real agent response just came back, so
    // this runs mid-browsing: the busy cursor says why the window is
    // not repainting.
    QApplication::setOverrideCursor(Qt::WaitCursor);
    Refresh();
    QApplication::restoreOverrideCursor();

    return best_module;
}
