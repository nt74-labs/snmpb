// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "protectedstore.h"

#include "filecrypto.h"
#include "secretstore.h"
#include "secureconfig.h"

#include <QFile>
#include <QSaveFile>
#include <QFile>

namespace
{
// The fallback changes what is on disk, so it is said once per process,
// not once per save.
void WarnNoSecretStore()
{
    static bool said = false;
    if (said)
        return;
    said = true;
    qWarning("SnmpB: the operating system's credential store is not "
             "available; the agent and USM files stay plaintext, "
             "restricted to the owner");
}

// Moves @p path aside instead of destroying it: the ciphertext is useless
// here but may still decrypt on the machine (or as the user) that wrote it.
bool SetAside(const QString &path)
{
    QString aside = path + QStringLiteral(".undecryptable");
    for (int n = 1; QFile::exists(aside); ++n)
        aside = path + QStringLiteral(".undecryptable.")
                + QString::number(n);
    return QFile::rename(path, aside);
}

bool IsEnvelopeFile(const QString &path)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly))
        return false;
    return FileCrypto::IsEnvelope(file.read(64));
}
} // namespace

namespace ProtectedStore
{
Read MaterializeForRead(const QString &path, const QByteArray &purpose,
                        QFile *temp, QString *plainPath)
{
    QFile stored(path);
    if (!stored.open(QIODevice::ReadOnly))
    {
        // Absent, or unreadable for another reason: the caller's default
        // behaviour for an empty file matches both.
        *plainPath = path;
        return Read::PlainPath;
    }
    const QByteArray bytes = stored.readAll();
    stored.close();

    if (!FileCrypto::IsEnvelope(bytes))
    {
        // Plaintext: a pre-envelope file, migrated on the next save.
        *plainPath = path;
        return Read::PlainPath;
    }

    const SecretStore::KeyResult key = SecretStore::FileKey();
    if (key.status == SecretStore::Status::Unavailable ||
        key.status == SecretStore::Status::Missing)
    {
        // A locked keyring, a refused prompt, or a machine with no
        // store at all: the envelope decrypts again the moment the
        // store answers (or on the machine that wrote it). Moving it
        // aside now would discard readable credentials for nothing, so
        // it stays exactly as it is and the caller reports that the
        // stored credentials are unreachable for now (secretstore.h).
        qWarning("SnmpB: the OS credential store is unavailable or could "
                 "not be reached; %s was left untouched and its "
                 "credentials are unavailable for now",
                 qPrintable(path));
        return Read::StoreUnavailable;
    }

    QByteArray plain;
    if (key.status != SecretStore::Status::Ready ||
        !FileCrypto::Decrypt(key.key, purpose, bytes, &plain))
    {
        if (!SetAside(path))
            qWarning("SnmpB: %s could not be set aside; the file was left "
                     "in place", qPrintable(path));
        qWarning("SnmpB: %s could not be decrypted and was kept as %s "
                 "instead; the profiles it held are not available on this "
                 "machine or for this user",
                 qPrintable(path), qPrintable(path +
                                              QStringLiteral(
                                                  ".undecryptable")));
        return Read::Undecryptable;
    }

    if (!temp->isOpen() && !temp->open(QIODevice::ReadWrite))
        return Read::Undecryptable;
    temp->write(plain);
    temp->flush();
    *plainPath = temp->fileName();
    return Read::TempPath;
}

PublishResult Publish(const QString &plainPath, const QString &target,
                      const QByteArray &purpose)
{
    QFile plain(plainPath);
    if (!plain.open(QIODevice::ReadOnly))
        return PublishResult::Failed;
    const QByteArray bytes = plain.readAll();
    plain.close();

    QByteArray out;
    const SecretStore::KeyResult key = SecretStore::FileKey();
    if (key.status == SecretStore::Status::Ready &&
        FileCrypto::Encrypt(key.key, purpose, bytes, &out))
    {
        QSaveFile save(target);
        if (!save.open(QIODevice::WriteOnly))
            return PublishResult::Failed;
#ifndef Q_OS_WIN
        if (!save.setPermissions(QFileDevice::ReadOwner |
                                 QFileDevice::WriteOwner))
            return PublishResult::Failed;
#endif
        if (save.write(out) != out.size() || !save.commit())
            return PublishResult::Failed;
        if (!RestrictToOwner(target))
            return PublishResult::Failed;
        return PublishResult::Encrypted;
    }

    // Strictly no store at all (or a key known lost): the deliberate
    // fallback. Anything else -- Ready with a refused cipher, or a store
    // that exists but cannot be reached -- refuses the save; falling back
    // there would downgrade an encrypted file to plaintext just because
    // a keyring was locked (secretstore.h).
    if (key.status == SecretStore::Status::Missing &&
        IsEnvelopeFile(target))
    {
        // The target holds an envelope whose key is not in this store:
        // writing the plaintext fallback over it would silently downgrade
        // credentials that may still decrypt on the machine that wrote
        // them. Leave it untouched, like any other unavailable store.
        qWarning("SnmpB: %s is encrypted and the OS credential store has "
                 "no key for it; refusing to overwrite it with plaintext",
                 qPrintable(target));
        return PublishResult::StoreUnavailable;
    }

    if (key.status == SecretStore::Status::Missing)
    {
        // No OS store: keep the file usable, plaintext and owner-only.
        QSaveFile save(target);
        if (!save.open(QIODevice::WriteOnly))
            return PublishResult::Failed;
#ifndef Q_OS_WIN
        if (!save.setPermissions(QFileDevice::ReadOwner |
                                 QFileDevice::WriteOwner))
            return PublishResult::Failed;
#endif
        if (save.write(bytes) != bytes.size() || !save.commit())
            return PublishResult::Failed;
        if (!RestrictToOwner(target))
            return PublishResult::Failed;
        WarnNoSecretStore();
        return PublishResult::PlainFallback;
    }

    if (key.status == SecretStore::Status::Unavailable)
    {
        qWarning("SnmpB: the OS credential store could not be reached; %s "
                 "was not rewritten",
                 qPrintable(target));
        return PublishResult::StoreUnavailable;
    }

    return PublishResult::Failed;
}
} // namespace ProtectedStore
