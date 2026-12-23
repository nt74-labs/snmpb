// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibindex.h"

#include "miblint.h"
#include "mibencoding.h"

#include <QDateTime>
#include <QDir>
#include <QDirIterator>
#include <QFile>
#include <QFileInfo>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QObject>
#include <QRegularExpression>
#include <QSaveFile>
#include <QSet>
#include <QStandardPaths>

#include <algorithm>
#include <functional>

namespace
{
// Enough for a module header even in a file that opens with a long copyright
// block; vendor MIBs put DEFINITIONS and IMPORTS in the first screens.
constexpr qint64 kMaxHeaderBytes = 256 * 1024;

constexpr int kCacheVersion = 3;

// ASN.1 comments run to the end of the line. Removing them is what keeps a
// copyright block from matching DEFINITIONS, and the newline is preserved
// because it is not part of the match.
QString WithoutComments(const QString &text)
{
    static const QRegularExpression comment(QStringLiteral("--[^\\n]*"));
    QString out = text;
    out.remove(comment);
    return out;
}

QString FormatRevision(const QString &raw)
{
    // REVISION "202109220000Z" -> "2021-09-22"
    if (raw.size() < 8)
        return raw;

    const QString y = raw.left(4);
    const QString m = raw.mid(4, 2);
    const QString d = raw.mid(6, 2);

    bool ok = false;
    y.toInt(&ok);
    if (!ok)
        return raw;

    return QStringLiteral("%1-%2-%3").arg(y, m, d);
}
} // namespace

bool MibIndex::LooksLikeMibFile(const QString &fileName)
{
    const QString suffix = QFileInfo(fileName).suffix();

    if (suffix.isEmpty())
        return true;

    if (suffix.compare(QLatin1String("mib"), Qt::CaseInsensitive) == 0 ||
        suffix.compare(QLatin1String("pib"), Qt::CaseInsensitive) == 0 ||
        suffix.compare(QLatin1String("smi"), Qt::CaseInsensitive) == 0 ||
        suffix.compare(QLatin1String("my"), Qt::CaseInsensitive) == 0 ||
        suffix.compare(QLatin1String("txt"), Qt::CaseInsensitive) == 0 ||
        suffix.compare(QLatin1String("smiv2"), Qt::CaseInsensitive) == 0 ||
        suffix.compare(QLatin1String("sming"), Qt::CaseInsensitive) == 0)
        return true;

    // Vendors that ship one naming scheme per business unit: IF-MIB, IP-MIB,
    // PAN-GLOBAL-REG, RFC1213-TC, CISCO-TYPES.
    static const char *const kBareSuffixes[] = {
        "-MIB", "-PIB", "-SMI", "-TC", "-TYPES", "-REG", "-CONF", "-CAPS",
    };
    for (const char *bare : kBareSuffixes)
    {
        if (fileName.endsWith(QLatin1String(bare), Qt::CaseInsensitive))
            return true;
    }

    // Editor backup / merge leftovers of files that would otherwise match.
    if (fileName.endsWith(QLatin1String("~")) ||
        fileName.endsWith(QLatin1String("-orig")) ||
        fileName.endsWith(QLatin1String(".bak")))
        return false;

    return false;
}

MibIndexEntry MibIndex::Probe(const QString &path)
{
    MibIndexEntry entry;
    entry.path = QFileInfo(path).absoluteFilePath();
    entry.file = QFileInfo(path).fileName();

    QFile file(entry.path);
    QFileInfo info(entry.path);
    entry.mtime = info.lastModified().toMSecsSinceEpoch();
    entry.size = info.size();

    if (!file.open(QIODevice::ReadOnly))
    {
        entry.problem = QObject::tr("cannot read file: %1").arg(file.errorString());
        return entry;
    }

    const QByteArray raw = file.read(kMaxHeaderBytes);
    file.close();

    // MIB files are ASCII or Latin-1 in practice; anything else in the header
    // MIB files are ASCII, Latin-1, UTF-8 or UTF-16; decode the header
    // before matching declarations.
    const QString text = WithoutComments(MibEncoding::DecodeText(raw));

    const QRegularExpressionMatch defsMatch = MibDefinitionsRegex().match(text);
    if (!defsMatch.hasMatch())
    {
        entry.problem = raw.size() < 512
            ? QObject::tr("not a MIB: file is too short")
            : QObject::tr("not a MIB: no \"DEFINITIONS ::= BEGIN\"");
        return entry;
    }

    entry.module = defsMatch.captured(1);

    if (text.contains(QLatin1String("PIB-DEFINITIONS")))
        entry.language = QStringLiteral("SPPI");
    else if (text.contains(QLatin1String("MODULE-IDENTITY")))
        entry.language = QStringLiteral("SMIv2");
    else
        entry.language = QStringLiteral("SMIv1");

    // IMPORTS runs to the first semicolon. Every FROM names one module; a
    // module may import many symbols, and one contract may span lines.
    static const QRegularExpression importsRe(
        QStringLiteral("\\bIMPORTS\\b([^;]*);"));
    static const QRegularExpression fromRe(
        QStringLiteral("\\bFROM\\s+([A-Za-z][A-Za-z0-9_-]*)"));

    const QRegularExpressionMatch importsMatch = importsRe.match(text);
    if (importsMatch.hasMatch())
    {
        const QString block = importsMatch.captured(1);
        QRegularExpressionMatchIterator it = fromRe.globalMatch(block);
        while (it.hasNext())
        {
            const QString name = it.next().captured(1);
            if (!entry.imports.contains(name))
                entry.imports << name;
        }
    }

    // MODULE-IDENTITY's own OID, i.e. the module's root. Used for automatic
    // module loading: it is the one OID we can know without compiling.
    // The anchor is the definition shape -- a symbol followed by the keyword
    // AND by LAST-UPDATED, the clause that must follow the header. Two
    // weaker anchors were tried and both bound the wrong OID: a bare
    // keyword anchor matches at the first mention (the IMPORTS list, or a
    // DESCRIPTION); the symbol-keyword pair alone matches "IMPORTS
    // MODULE-IDENTITY", because the IMPORTS keyword is itself shaped like
    // a symbol and MODULE-IDENTITY is commonly the first symbol imported
    // from SNMPv2-SMI -- from there the lazy gap bound the next
    // assignment's OID instead of the module root's. A file that omits
    // LAST-UPDATED simply gets no root indexed (the loader degrades
    // gracefully), as SMIv1 files already do. PCRE2 caps a bounded repeat
    // at 65535, so the gap between the header and its own OID is
    // unbounded-lazy rather than {0,65536}: a repeat limit one over the
    // cap makes the whole pattern invalid, and an invalid pattern fails
    // silently -- hasMatch() is just false. (Only a "::= { parent n }"
    // quoted inside the body's own DESCRIPTION can still fool the gap;
    // nothing else in a well-formed MODULE-IDENTITY body matches the
    // tail.)
    static const QRegularExpression identityRe(
        QStringLiteral("\\b[A-Za-z][A-Za-z0-9_-]*\\s+MODULE-IDENTITY\\s+"
                       "LAST-UPDATED\\b[\\s\\S]*?::=\\s*\\{\\s*"
                       "([A-Za-z][A-Za-z0-9_-]*)\\s*(?:\\(\\s*\\d+\\s*\\))?\\s+"
                       "(\\d+)\\s*\\}"));

    const QRegularExpressionMatch identityMatch = identityRe.match(text);
    if (identityMatch.hasMatch())
    {
        entry.identityParent = identityMatch.captured(1);
        entry.identitySubid = identityMatch.captured(2).toUInt();
    }

    // Last REVISION clause is the most recent one by convention, but take the
    // maximum so a file that lists them newest-first still reads correctly.
    static const QRegularExpression revisionRe(
        QStringLiteral("\\bREVISION\\s+\"([0-9]{8,12})"));
    QString newest;
    QRegularExpressionMatchIterator rev = revisionRe.globalMatch(text);
    while (rev.hasNext())
    {
        const QString value = rev.next().captured(1);
        if (value > newest)
            newest = value;
    }
    entry.revision = FormatRevision(newest);

    return entry;
}

static bool PathStartsWithRoot(const QString &path, const QString &root)
{
    const QString cleanPath = QDir::cleanPath(path);
    const QString cleanRoot = QDir::cleanPath(root);
    if (cleanPath == cleanRoot)
        return true;
    const QString prefix = cleanRoot.endsWith(QLatin1Char('/'))
                               ? cleanRoot : cleanRoot + QLatin1Char('/');
    return cleanPath.startsWith(prefix);
}

// The search root that owns `path`; the order of the roots decides ties, so
// a file in a nested root still belongs to the first matching root.
static void FillLocation(MibIndexEntry &entry, const QStringList &dirs,
                         const QString &path)
{
    entry.root.clear();
    entry.folder.clear();

    for (const QString &dir : dirs) {
        if (!PathStartsWithRoot(path, dir))
            continue;

        entry.root = dir;
        const QString rel = QDir(dir).relativeFilePath(
            QFileInfo(path).absolutePath());
        entry.folder = (rel == QLatin1String(".")) ? QString() : rel;
        return;
    }
}

void MibIndex::Scan(const QStringList &directories, bool recursive,
                    const QString &alwaysRecursive)
{
    QHash<QString, MibIndexEntry> cached;
    const bool haveCache = CacheLoad();

    if (haveCache)
    {
        for (const MibIndexEntry &entry : entries)
            cached.insert(entry.path, entry);
    }

    entries.clear();
    searchDirs = directories;
    // Recursive roots can overlap (a search path inside another search
    // path). QDirIterator descends each root independently, so without this
    // dedup the same file is collected twice and shadows itself in Reindex().
    QSet<QString> seen;

    for (const QString &dirPath : directories)
    {
        const QDir dir(dirPath);
        if (!dir.exists())
            continue;
        const bool descend =
            recursive ||
            (!alwaysRecursive.isEmpty() &&
             QString::compare(QDir::cleanPath(dirPath),
                              QDir::cleanPath(alwaysRecursive),
                              Qt::CaseInsensitive) == 0);

        QList<QFileInfo> files;
        if (descend)
        {
            QDirIterator it(dirPath, QDir::Files | QDir::Readable,
                            QDirIterator::Subdirectories);
            while (it.hasNext()) {
                it.next();
                files << it.fileInfo();
            }
            std::sort(files.begin(), files.end(),
                      [](const QFileInfo &a, const QFileInfo &b)
            {
                return QString::compare(a.absoluteFilePath(),
                                        b.absoluteFilePath(),
                                        Qt::CaseInsensitive) < 0;
            });
        }
        else
            files = dir.entryInfoList(QDir::Files | QDir::Readable,
                                      QDir::Name);

        for (const QFileInfo &info : files)
        {
            if (!LooksLikeMibFile(info.fileName()))
                continue;

            const QString path = info.absoluteFilePath();
            const QString canonical = info.canonicalFilePath();
            const QString seenKey = canonical.isEmpty()
                                        ? QDir::cleanPath(path)
                                        : canonical;
            if (seen.contains(seenKey))
                continue;
            seen.insert(seenKey);
            const qint64 stamp = info.lastModified().toMSecsSinceEpoch();

            const auto it = cached.constFind(path);
            if (it != cached.constEnd() &&
                it->mtime == stamp && it->size == info.size())
            {
                MibIndexEntry entry = it.value();
                FillLocation(entry, directories, path);
                entries << entry;
                continue;
            }

            MibIndexEntry entry = Probe(path);
            FillLocation(entry, directories, path);
            entries << entry;
        }
    }

    Reindex();
}

void MibIndex::Refresh(const QString &path)
{
    const QString absolute = QFileInfo(path).absoluteFilePath();

    MibIndexEntry fresh = Probe(absolute);
    FillLocation(fresh, searchDirs, absolute);
    for (int i = 0; i < entries.size(); ++i)
    {
        if (entries[i].path == absolute)
        {
            entries[i] = fresh;
            Reindex();
            return;
        }
    }

    entries << fresh;
    Reindex();
}

// Search-path position decides who owns a module name. Files outside every
// search path sort last, so they never shadow an indexed one.
static int RankFor(const QStringList &dirs, const QString &path)
{
    for (int i = 0; i < dirs.size(); ++i)
        if (PathStartsWithRoot(path, dirs.at(i)))
            return i;
    return dirs.size() + 1;
}

void MibIndex::Reindex()
{
    std::stable_sort(entries.begin(), entries.end(),
                     [this](const MibIndexEntry &a, const MibIndexEntry &b)
    {
        const int ra = RankFor(searchDirs, a.path);
        const int rb = RankFor(searchDirs, b.path);
        if (ra != rb)
            return ra < rb;
        if (a.folder != b.folder) {
            if (a.folder.isEmpty() || b.folder.isEmpty())
                return a.folder.isEmpty();
            const int da = a.folder.count(QLatin1Char('/'));
            const int db = b.folder.count(QLatin1Char('/'));
            if (da != db)
                return da < db;
            const int fc = QString::compare(a.folder, b.folder,
                                            Qt::CaseInsensitive);
            if (fc != 0)
                return fc < 0;
        }
        const int name_cmp = QString::compare(a.file, b.file,
                                               Qt::CaseInsensitive);
        if (name_cmp != 0)
            return name_cmp < 0;
        return QString::compare(a.path, b.path, Qt::CaseInsensitive) < 0;
    });

    byModule.clear();
    byPath.clear();

    for (int i = 0; i < entries.size(); ++i)
    {
        MibIndexEntry &entry = entries[i];
        entry.shadowedBy.clear();

        byPath.insert(entry.path, i);

        if (!entry.isValid())
            continue;

        const auto found = byModule.constFind(entry.module);
        if (found == byModule.constEnd())
        {
            byModule.insert(entry.module, i);
            continue;
        }

        entries[*found].shadowedBy.clear();
        entry.shadowedBy = entries[*found].path;
    }
}

const MibIndexEntry *MibIndex::Entry(const QString &module) const
{
    const auto it = byModule.constFind(module);
    if (it == byModule.constEnd())
        return nullptr;
    return &entries.at(*it);
}

const MibIndexEntry *MibIndex::EntryForPath(const QString &path) const
{
    const auto it = byPath.constFind(QFileInfo(path).absoluteFilePath());
    if (it == byPath.constEnd())
        return nullptr;
    return &entries.at(*it);
}

QStringList MibIndex::ModuleNames() const
{
    QStringList names;
    names.reserve(byModule.size());
    for (auto it = byModule.cbegin(); it != byModule.cend(); ++it)
        names << it.key();
    names.sort(Qt::CaseInsensitive);
    return names;
}

QStringList MibIndex::MissingImports(const MibIndexEntry &entry) const
{
    QStringList missing;

    for (const QString &name : entry.imports)
    {
        // Well-known modules are compiled into net-snmp and resolve without a
        // file; they must not be reported as missing. The list lives in the
        // linter as well, so a module is "builtin" in exactly one place.
        if (byModule.contains(name))
            continue;
        if (MibLint::IsBuiltinModule(name))
            continue;

        missing << name;
    }

    return missing;
}

QStringList MibIndex::LoadOrder(const QStringList &modules) const
{
    QStringList order;
    QSet<QString> visiting;
    QSet<QString> done;

    std::function<void(const QString &)> visit =
        [&](const QString &name) {
            if (done.contains(name) || visiting.contains(name))
                return;
            visiting.insert(name);

            if (!MibLint::IsBuiltinModule(name)) {
                if (const MibIndexEntry *entry = Entry(name)) {
                    for (const QString &dependency : entry->imports) {
                        if (MibLint::IsBuiltinModule(dependency))
                            continue;
                        if (!Entry(dependency))
                            continue;
                        visit(dependency);
                    }
                }
            }

            visiting.remove(name);
            done.insert(name);
            order << name;
        };

    for (const QString &module : modules)
        visit(module);

    return order;
}

QStringList MibIndex::Dependents(const QString &module) const
{
    QStringList dependents;

    for (const MibIndexEntry &entry : entries)
    {
        if (entry.module == module)
            continue;
        if (entry.imports.contains(module))
            dependents << entry.module;
    }

    dependents.sort(Qt::CaseInsensitive);
    dependents.removeDuplicates();
    return dependents;
}

QString MibIndex::CachePath()
{
    const QString dir = QStandardPaths::writableLocation(QStandardPaths::CacheLocation);

    if (dir.isEmpty())
        return QString();

    QDir().mkpath(dir);
    return dir + QStringLiteral("/mibindex.json");
}

bool MibIndex::CacheLoad()
{
    const QString path = CachePath();
    if (path.isEmpty())
        return false;

    QFile file(path);
    if (!file.open(QIODevice::ReadOnly))
        return false;

    QJsonParseError error{};
    const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &error);
    file.close();

    if (error.error != QJsonParseError::NoError || !doc.isObject())
        return false;

    const QJsonObject root = doc.object();
    if (root.value(QStringLiteral("version")).toInt() != kCacheVersion)
        return false;

    const QJsonArray files = root.value(QStringLiteral("files")).toArray();

    entries.clear();
    entries.reserve(files.size());

    for (const QJsonValue &value : files)
    {
        const QJsonObject object = value.toObject();

        MibIndexEntry entry;
        entry.path = object.value(QStringLiteral("path")).toString();
        entry.file = object.value(QStringLiteral("file")).toString();
        entry.module = object.value(QStringLiteral("module")).toString();
        entry.language = object.value(QStringLiteral("language")).toString();
        entry.revision = object.value(QStringLiteral("revision")).toString();
        entry.identityParent = object.value(QStringLiteral("identityParent")).toString();
        entry.identitySubid =
            static_cast<quint32>(object.value(QStringLiteral("identitySubid")).toDouble());
        entry.mtime = static_cast<qint64>(object.value(QStringLiteral("mtime")).toDouble());
        entry.size = static_cast<qint64>(object.value(QStringLiteral("size")).toDouble());
        entry.problem = object.value(QStringLiteral("problem")).toString();

        const QJsonArray imports = object.value(QStringLiteral("imports")).toArray();
        for (const QJsonValue &import : imports)
            entry.imports << import.toString();

        if (entry.path.isEmpty())
            continue;

        entries << entry;
    }

    return true;
}

void MibIndex::CacheSave() const
{
    const QString path = CachePath();
    if (path.isEmpty())
        return;

    QJsonArray files;
    for (const MibIndexEntry &entry : entries)
    {
        QJsonObject object;
        object.insert(QStringLiteral("path"), entry.path);
        object.insert(QStringLiteral("file"), entry.file);
        object.insert(QStringLiteral("module"), entry.module);
        object.insert(QStringLiteral("language"), entry.language);
        object.insert(QStringLiteral("revision"), entry.revision);
        object.insert(QStringLiteral("identityParent"), entry.identityParent);
        object.insert(QStringLiteral("identitySubid"),
                      static_cast<double>(entry.identitySubid));
        object.insert(QStringLiteral("mtime"), static_cast<double>(entry.mtime));
        object.insert(QStringLiteral("size"), static_cast<double>(entry.size));
        object.insert(QStringLiteral("problem"), entry.problem);

        QJsonArray imports;
        for (const QString &name : entry.imports)
            imports.append(name);
        object.insert(QStringLiteral("imports"), imports);

        files.append(object);
    }

    QJsonObject root;
    root.insert(QStringLiteral("version"), kCacheVersion);
    root.insert(QStringLiteral("files"), files);

    // QSaveFile: an interrupted write must not leave a truncated cache behind,
    // because the next start would silently re-parse every MIB instead.
    QSaveFile file(path);
    if (!file.open(QIODevice::WriteOnly))
        return;

    file.write(QJsonDocument(root).toJson(QJsonDocument::Compact));
    file.commit();
}
