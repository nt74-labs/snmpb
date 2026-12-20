// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// MIB search-path persistence and healing.
//
// The bundled MIB directories can live under a transient path: in an AppImage
// they sit inside the extraction directory, whose name changes when the image
// is updated or mounted. Keeping a stale bundled path in settings leaves the
// next launch with missing standard modules and an almost empty tree. Reading
// therefore drops directories that no longer exist and restores the current
// bundled set when an earlier one vanished.
//
// Writing must also preserve the sibling recursive flag: QSettings arrays do
// not shrink on their own, so the array writer clears the whole "mibpaths"
// group, which also removed "mibpaths/recursive".

#ifndef MIBPATHSTORE_H
#define MIBPATHSTORE_H

#include <QDir>
#include <QSettings>
#include <QString>
#include <QStringList>

#include "qsettingsarray.h"

namespace SnmpBMibPaths
{

inline QStringList Resolve(const QStringList &normalized,
                           const QStringList &bundled,
                           const QString &collection)
{
    QStringList paths;
    bool dropped_missing = false;

    for (const QString &dir : normalized) {
        if (dir.isEmpty() || paths.contains(dir))
            continue;
        if (!QDir(dir).exists()) {
            dropped_missing = true;
            continue;
        }
        paths << dir;
    }

    if (paths.isEmpty() || dropped_missing) {
        for (const QString &dir : bundled)
            if (!dir.isEmpty() && !paths.contains(dir) && QDir(dir).exists())
                paths << dir;
    }

    if (!collection.isEmpty()) {
        paths.removeAll(collection);
        paths.prepend(collection);
    }
    return paths;
}

inline void WritePaths(QSettings &settings, const QStringList &ordered,
                       bool recursive)
{
    WriteStringArray(settings, "mibpaths", "dir", ordered);
    settings.setValue("mibpaths/recursive", recursive);
    settings.sync();
}

}  // namespace SnmpBMibPaths

#endif  // MIBPATHSTORE_H
