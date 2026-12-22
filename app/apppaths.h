// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Where SnmpB keeps its per-user files.
//
// Two kinds of state, two mechanisms:
//
//   preferences   QSettings with its native format, so each platform does what
//                 it expects -- ~/Library/Preferences/org.snmpb.SnmpB.plist on
//                 macOS, HKCU\Software\SnmpB\SnmpB on Windows, ~/.config on
//                 Linux -- the identifier `defaults` and the platform backup
//                 tools recognise.
//
//   data files    agents.ini, usm_users.dat, boot_counter.dat and log.ini
//                 (the .conf names are the pre-2.0 spellings and are migrated
//                 on first start -- see the table in apppaths.cpp).
//                 These are not settings, so they do not belong next to the
//                 settings file (on Windows that would be a registry path, and
//                 on macOS a directory the user is not supposed to write to).

#pragma once

#include <QString>

namespace AppPaths
{
// Directory holding the four data files, created if missing.
//
// ~/Library/Application Support/SnmpB on macOS, %APPDATA%\SnmpB on Windows,
// ~/.local/share/SnmpB on Linux.
QString DataDir();

// The user's own MIB collection: <DataDir>/mibs, created if missing.
//
// This is where Import writes to and where the editor saves by default. It is
// always the first entry on the MIB search path, so a module the user added
// shadows a bundled one with the same name instead of colliding with it.
QString MibCollectionDir();

// The one spelling of a directory, for everything that stores or shows one.
//
// Absolute, with no "./", no "../", no doubled or trailing separator:
// "/opt/snmpb/share/snmpb/mibs", never "/opt/snmpb/bin/../share/snmpb/mibs" or
// "./mibs". QDir::cleanPath does the cleaning but leaves a relative path
// relative, so the path is anchored first; a leading "~" is shell syntax QDir
// does not know, so it is expanded here. Native separators are accepted on
// input and normalised to "/", which is what QSettings, net-snmp and every
// path this application writes expect.
//
// Returns an empty string for empty input, which callers use to drop a blank
// preference row.
QString NormalizeDir(const QString &path);

// Absolute suggested path for a file dialog export. Prefers Documents,
// falls back to Home and then Temp, and never returns a path relative to the
// process working directory (which can be an unwritable install directory).
QString ExportFilePath(const QString &fileName);

// MIB packs shipped next to the binary (share/snmpb/mibs/<pack> on Linux,
// Resources/mibs/<pack> in a .app, mibs/<pack> in the Windows install).
// Empty when the application is running from a build tree with no packs,
// in which case only the collection directory is on the path.
QStringList BundledMibDirs();

// One-time import of the pre-2.0 layout: settings and data files under
// <config>/snmpb.sourceforge.net/{SnmpB.ini,agents.conf,...} on every
// platform. Does nothing when the legacy directory or existing settings
// are absent.
void MigrateLegacyConfig();
} // namespace AppPaths
