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
//                 Linux. SnmpB used to force IniFormat everywhere, which is
//                 why a macOS install ended up with a Linux-style ~/.config
//                 tree that `defaults` and the platform backup tools ignore.
//
//   data files    agents.conf, usm_users.conf, boot_counter.conf and log.conf.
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

// One-time import of the pre-2.0 layout, which was
// <config>/snmpb.sourceforge.net/{SnmpB.ini,agents.conf,...} on every platform
// because the settings format and organization domain were overridden.
// Does nothing when the legacy directory or existing settings are absent.
void MigrateLegacyConfig();
} // namespace AppPaths
