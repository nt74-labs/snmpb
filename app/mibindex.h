// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The MIB index: what modules exist on disk, keyed by declared module name.
//
// SnmpB used to answer "which MIBs do I have?" by compiling every file in
// every search path at startup and remembering the file names it saw. Both
// halves of that were wrong:
//
//   * File name is not module name. PAN-PRODUCT-MIB.my declares
//     PAN-PRODUCTS-MIB; keying the lists on the file name meant the module was
//     listed as missing, could not be unloaded by name, and never matched its
//     own preload entry. Every vendor pack with a plural in the name broke.
//
//   * Compiling to list is wasteful. net-snmp parses a vendor MIB in
//     milliseconds but a thousand of them in seconds, and any file with an
//     error produced a modal dialog *before* the user asked for anything.
//
// So: the index reads only the module header (name, IMPORTS, MODULE-IDENTITY,
// last REVISION) with a few regular expressions, caches the result against
// (path, mtime, size), and never invokes the compiler. The compiler is then
// only used for modules the user actually loads -- which is also what MG-SOFT
// and AGENT++ MIB Explorer do, with a compiled repository in between.
#ifndef MIBINDEX_H
#define MIBINDEX_H

#include <QHash>
#include <QList>
#include <QString>
#include <QStringList>

struct MibIndexEntry
{
    QString module;         // declared name, e.g. PAN-PRODUCTS-MIB
    QString path;           // absolute path of the file
    QString file;           // base name, e.g. PAN-PRODUCT-MIB.my
    QString language;       // SMIv1 / SMIv2 / SPPI
    QString revision;       // last REVISION, as 2008-05-15
    QString identityName;   // MODULE-IDENTITY symbol
    QString identityParent; // its parent, unresolved
    quint32 identitySubid = 0;

    QStringList imports;    // distinct module names in the IMPORTS clause

    qint64 mtime = 0;
    qint64 size = 0;

    // Why this file is in the index but unusable, empty when it is fine.
    QString problem;

    // Set when another directory earlier on the search path defines the same
    // module name. The earlier file wins; this one is dead weight on disk and
    // the Library says so instead of silently listing the module twice.
    QString shadowedBy;

    bool isValid() const { return module.isEmpty() == false && problem.isEmpty(); }
};

class MibIndex
{
public:
    // Fast reject by file name. Content is what actually matters, so this is
    // a filter for directory listings only -- Probe() decides.
    static bool LooksLikeMibFile(const QString &fileName);

    // Rebuild the index for the given directories, in order. Directories
    // earlier in the list win when two files declare the same module.
    // Unchanged files come from the cache, so a rescan after adding one file
    // is cheap.
    void Scan(const QStringList &directories);

    // Add or replace a single file without rescanning the directories. Used by
    // the importer and after an editor save.
    void Refresh(const QString &path);

    bool CacheLoad(void);
    void CacheSave(void) const;

    void Clear(void);

    const QList<MibIndexEntry> &Entries() const { return entries; }

    const MibIndexEntry *Entry(const QString &module) const;
    const MibIndexEntry *EntryForPath(const QString &path) const;

    QStringList ModuleNames(void) const;

    // Imports of `entry` that no indexed module satisfies.
    QStringList MissingImports(const MibIndexEntry &entry) const;

    // Modules that import `module`, i.e. what breaks if it is deleted.
    QStringList Dependents(const QString &module) const;

    // Parse a header without touching the compiler. Returns an entry with an
    // empty module name and a `problem` when the file is not a MIB.
    static MibIndexEntry Probe(const QString &path);

private:
    static QString CachePath(void);
    void Reindex(void);

    QList<MibIndexEntry> entries;
    QStringList searchDirs;
    QHash<QString, int> byModule;
    QHash<QString, int> byPath;
};

#endif // MIBINDEX_H
