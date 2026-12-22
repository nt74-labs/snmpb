// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "apppaths.h"

#include <QCoreApplication>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QSettings>
#include <QStandardPaths>

namespace
{
// Legacy name -> current name. The first two are INI files parsed by
// QSettings, the last two are opaque text in the old engine's line
// formats (ADR 0010's migration contract); the old ".conf" suffix
// described neither.
struct DataFileRename
{
    const char *legacy;
    const char *current;
};

const DataFileRename kDataFiles[] = {
    {"agents.conf", "agents.ini"},
    {"log.conf", "log.ini"},
    {"usm_users.conf", "usm_users.dat"},
    {"boot_counter.conf", "boot_counter.dat"},
};

QString LegacyConfigDir()
{
    // Reconstruct the path with QSettings instead of QStandardPaths: on macOS
    // Qt writes IniFormat settings under ~/.config even though
    // GenericConfigLocation is ~/Library/Preferences, and the old build did
    // exactly this. Asking QSettings keeps the migration correct on all three
    // platforms without hard-coded directories.
    const QSettings legacy(QSettings::IniFormat, QSettings::UserScope,
                           QStringLiteral("snmpb.sourceforge.net"),
                           QStringLiteral("SnmpB"));

    return QFileInfo(legacy.fileName()).dir().absolutePath();
}

// Whether the new location already holds SnmpB settings.
//
// Emptiness is not a usable test on macOS: CFPreferences resolves a preference
// domain that does not exist yet to the global domain, so allKeys() returns
// several dozen system keys for a fresh install. Only keys this application
// writes count.
bool HasOurSettings(const QSettings &settings)
{
    if (settings.contains(QStringLiteral("migration/legacy-imported")))
        return true;

    static const char *const kPrefixes[] = {
        "mainwindow/", "mibpaths.", "mibpreloads.",
        "misc/", "network/", "ui/",
    };

    const QStringList keys = settings.allKeys();
    for (const QString &key : keys)
        for (const char *prefix : kPrefixes)
            if (key.startsWith(QLatin1String(prefix)))
                return true;

    return false;
}
} // namespace

QString AppPaths::DataDir()
{
    // GenericDataLocation rather than AppDataLocation: the latter appends the
    // organization *and* the application name, and both are "SnmpB", so it
    // would produce .../SnmpB/SnmpB. One level is what the platform
    // conventions show for a single-application vendor.
    const QString dir =
        QStandardPaths::writableLocation(QStandardPaths::GenericDataLocation)
        + QStringLiteral("/SnmpB");

    QDir().mkpath(dir);
    return dir;
}

QString AppPaths::MibCollectionDir()
{
    const QString dir = DataDir() + QStringLiteral("/mibs");
    QDir().mkpath(dir);
    return dir;
}

QString AppPaths::NormalizeDir(const QString &path)
{
    QString cleaned = path.trimmed();

    if (cleaned.isEmpty())
        return QString();

    // A path typed by hand on Windows may use "\"; QDir and every file this
    // application writes use "/".
    cleaned = QDir::fromNativeSeparators(cleaned);

    if (cleaned == QLatin1String("~"))
        cleaned = QDir::homePath();
    else if (cleaned.startsWith(QLatin1String("~/")))
        cleaned = QDir::homePath() + cleaned.mid(1);

    // absolutePath() anchors a relative path at the process directory and
    // cleans it; cleanPath is what actually resolves "..".
    return QDir::cleanPath(QDir(cleaned).absolutePath());
}

QString AppPaths::ExportFilePath(const QString &fileName)
{
    const QString name = QFileInfo(fileName).fileName();
    const QStringList candidates = {
        QStandardPaths::writableLocation(QStandardPaths::DocumentsLocation),
        QStandardPaths::writableLocation(QStandardPaths::HomeLocation),
        QDir::homePath(),
        QDir::tempPath(),
    };

    for (const QString &candidate : candidates) {
        if (candidate.isEmpty())
            continue;
        const QFileInfo info(candidate);
        if (info.isDir() && info.isWritable())
            return QDir(candidate).filePath(name);
    }

    return QDir(QDir::tempPath()).filePath(name);
}

QStringList AppPaths::BundledMibDirs()
{
    // The packs sit next to the binary in every layout: ../share/snmpb/mibs on
    // Linux, ../mibs inside a Windows install, ../Resources/mibs inside
    // a .app.
    // The candidate is therefore built as an absolute path and cleaned once,
    // here, so the string that reaches the settings file, the Preferences list
    // and net-snmp is "/opt/snmpb/share/snmpb/mibs", never
    // "/opt/snmpb/bin/../share/snmpb/mibs".
    const QDir appdir(QCoreApplication::applicationDirPath());

#if defined(Q_OS_MACOS)
    const QDir bundled(NormalizeDir(appdir.absolutePath() +
                                    QStringLiteral("/../Resources/mibs")));
#elif defined(Q_OS_WIN)
    // The installer puts the pack at the install root
    // (C:\Program Files\SnmpB\mibs), one level up from bin\.
    const QDir bundled(NormalizeDir(appdir.absolutePath() +
                                    QStringLiteral("/../mibs")));
#else
    // Installed Linux uses <prefix>/share/snmpb/mibs; a raw build tree
    // stages the collection at <build>/mibs, one level up from the
    // binary (app/CMakeLists.txt). Prefer the installed layout and fall
    // back to the build-tree one.
    QDir bundled(NormalizeDir(appdir.absolutePath() +
                              QStringLiteral("/../share/snmpb/mibs")));
    if (!bundled.exists())
        bundled = QDir(NormalizeDir(appdir.absolutePath() +
                                    QStringLiteral("/../mibs")));
#endif

    QStringList paths;
    if (!bundled.exists())
        return paths;

    const QStringList subs = bundled.entryList(QDir::Dirs | QDir::NoDotAndDotDot,
                                               QDir::Name);
    for (const QString &sub : subs)
        paths << NormalizeDir(bundled.filePath(sub));

    return paths;
}

namespace
{
// Early 2.0 builds already used the data directory but still wrote *.conf.
// Rename those in place; no content changes, and nothing is overwritten.
void UpgradeDataFileNames()
{
    const QString data = AppPaths::DataDir();

    for (const DataFileRename &file : kDataFiles)
    {
        const QString from = data + QLatin1Char('/') + QLatin1String(file.legacy);
        const QString to = data + QLatin1Char('/') + QLatin1String(file.current);

        if (QFileInfo::exists(from) && !QFileInfo::exists(to))
            QFile::rename(from, to);
    }
}
} // namespace

void AppPaths::MigrateLegacyConfig()
{
    UpgradeDataFileNames();

    const QString legacy_dir = LegacyConfigDir();
    const QString legacy_ini = legacy_dir + QStringLiteral("/SnmpB.ini");

    if (!QFileInfo::exists(legacy_ini))
        return;

    QSettings current;

    // Anything already stored under the new identity is newer than the legacy
    // file: importing on top of it would undo choices the user made after
    // upgrading.
    if (HasOurSettings(current))
        return;

    QSettings legacy(legacy_ini, QSettings::IniFormat);
    for (const QString &key : legacy.allKeys())
    {
        // MIB paths are imported separately: a path that no longer exists
        // would leave the browser with an empty tree after an upgrade, which
        // looks exactly like data loss.
        if (key.startsWith(QStringLiteral("mibpaths.")))
            continue;

        current.setValue(key, legacy.value(key));
    }

    QStringList mib_dirs;
    const int mib_count = legacy.value(QStringLiteral("mibpaths.size"), 0).toInt();
    for (int i = 1; i <= mib_count; ++i)
    {
        // The legacy value may be a relative spelling ("../mibs" from a
        // development tree, ".../bin/../share/snmpb/mibs" from an install).
        // Import it normalized to its canonical form, or the upgrade carries
        // a path that no longer resolves.
        const QString dir = NormalizeDir(
            legacy.value(QStringLiteral("mibpaths.%1.dir").arg(i)).toString());

        if (!dir.isEmpty() && QFileInfo(dir).isDir() && !mib_dirs.contains(dir))
            mib_dirs << dir;
    }

    // Renumber, so a dropped entry cannot leave a hole the reader stops at.
    current.remove(QStringLiteral("mibpaths"));
    for (int i = 0; i < mib_dirs.size(); ++i)
        current.setValue(QStringLiteral("mibpaths.%1.dir").arg(i + 1),
                         mib_dirs.at(i));
    if (!mib_dirs.isEmpty())
        current.setValue(QStringLiteral("mibpaths.size"), mib_dirs.size());

    current.setValue(QStringLiteral("migration/legacy-imported"), true);
    current.sync();

    const QString data = DataDir();
    for (const DataFileRename &file : kDataFiles)
    {
        const QString from = legacy_dir + QLatin1Char('/') + QLatin1String(file.legacy);
        const QString to = data + QLatin1Char('/') + QLatin1String(file.current);

        if (QFileInfo::exists(from) && !QFileInfo::exists(to))
            QFile::copy(from, to);
    }
}
