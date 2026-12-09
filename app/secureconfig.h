// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Permission enforcement for the credential-bearing data files.
//
// agents.ini (the read and write communities, the TLS key passphrase) and
// usm_users.dat (the USM authentication and privacy passwords, in the
// line format the old snmp++ store used -- ADR 0010's migration
// contract) are the only files the application writes that hold
// credentials. Their writers pick the permissions, and both re-create
// the file on every save -- QSettings commits through QSaveFile, which
// writes a new file with umask-derived permissions and renames it over
// the old one, and the user-store writer opens the file directly. A
// one-time restriction after the first write would be undone by the
// next profile edit, so every writer calls RestrictToOwner
// after flushing.
//
// On Windows there is nothing to enforce: the data directory lives under
// %APPDATA%, whose inherited ACL grants only the user and the
// administrators, and QFile::setPermissions would at most toggle the
// read-only attribute. The manual documents the inherited ACL instead of
// calling this a no-op.

#ifndef SECURECONFIG_H
#define SECURECONFIG_H

#include <QFile>
#include <QString>
#include <QtGlobal>

// Restricts @p path to its owner (read and write), and to nobody else.
// Returns false when the restriction did not apply -- the file does not
// exist, or the platform refused the change -- so a caller that cares can
// say so. On Windows there is nothing to enforce (the data directory lives
// behind an inherited per-user ACL) and the call reports success for any
// path, including a missing one; the POSIX cases below are what hold on
// the other platforms.
inline bool RestrictToOwner(const QString &path)
{
#ifdef Q_OS_WIN
    Q_UNUSED(path);
    return true;
#else
    return QFile::setPermissions(path,
                                 QFile::ReadOwner | QFile::WriteOwner);
#endif
}

#endif // SECURECONFIG_H
