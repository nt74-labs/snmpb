// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The at-rest policy for the credential files (agents.ini, usm_users.dat).
//
// On disk the files are envelopes: AES-256-GCM (filecrypto.h) under a key
// held by the operating system's secret store (secretstore.h). The files
// the user backs up, syncs or copies therefore carry no readable secret and
// no key next to it.
//
// Readers and writers here are awkward: QSettings and snmp++'s
// load_users/save_users can only read and write a plaintext *path*. The
// bridge is a plaintext working file that lives only for the duration of a
// read or a save, created by the caller with QTemporaryFile (which is
// owner-only by default and removes itself):
//
//   reading   MaterializeForRead: an envelope is decrypted into the
//             caller's temporary file; plaintext (including a file written
//             by a build before this existed) is read where it lies; a file
//             that cannot be decrypted -- the key is gone, the file was
//             copied from another machine or user -- is moved aside to
//             <name>.undecryptable rather than destroyed, so it can be
//             taken back to wherever the key lives.
//
//   writing   Publish: the plaintext working file is encrypted over the
//             target through QSaveFile (atomic, owner-only). Without an
//             OS secret store -- a headless Linux machine has none -- the
//             plaintext itself becomes the stored file, still owner-only,
//             and the one-time warning says so. That fallback is a
//             deliberate downgrade, not an error.
//
// Windows always has its store (DPAPI); macOS always has the Keychain;
// Linux has one when a desktop session does, and is built without the
// code otherwise (SNMPB_HAVE_LIBSECRET).

#ifndef PROTECTEDSTORE_H
#define PROTECTEDSTORE_H

#include <QString>

class QTemporaryFile;

// The purpose strings binding each file to its identity (filecrypto.h).
inline constexpr char AgentsCredentialPurpose[] = "snmpb/agent-profiles";
inline constexpr char UsmCredentialPurpose[] = "snmpb/usm-users";

namespace ProtectedStore
{
enum class Read
{
    PlainPath,     // read the stored file directly; may be absent or empty
    TempPath,      // decrypted plaintext written into the caller's temp
    Undecryptable  // stored aside as <path>.undecryptable; treat as empty
};

// Prepares @p path for a reader that only understands plaintext paths.
// When TempPath is returned, @p temp holds the decrypted bytes and
// *@p plainPath names it; otherwise *@p plainPath is @p path itself.
Read MaterializeForRead(const QString &path, const QByteArray &purpose,
                        QTemporaryFile *temp, QString *plainPath);

enum class PublishResult
{
    Encrypted,     // envelope written over the target, owner-only
    PlainFallback, // no OS store: plaintext stored owner-only instead
    Failed         // I/O or crypto failure; the target is untouched
};

// Replaces @p target with the protected form of the plaintext @p plainPath.
PublishResult Publish(const QString &plainPath, const QString &target,
                      const QByteArray &purpose);
}

#endif // PROTECTEDSTORE_H
