// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "protectedstore.h"

#include "filecrypto.h"
#include "secretstore.h"
#include "secureconfig.h"

#include <QFile>
#include <QSaveFile>
#include <QTemporaryFile>

namespace
{
// The fallback changes what is on disk, so it is said once per process,
// not once per save.
void WarnNoSecretStore(void)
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
void SetAside(const QString &path)
{
    const QString aside = path + QStringLiteral(".undecryptable");
    QFile::remove(aside);
    QFile::rename(path, aside);
}
} // namespace

namespace ProtectedStore
{
Read MaterializeForRead(const QString &path, const QByteArray &purpose,
                        QTemporaryFile *temp, QString *plainPath)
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

    const std::optional<QByteArray> key = SecretStore::FileKey();
    QByteArray plain;
    if (!key || !FileCrypto::Decrypt(*key, purpose, bytes, &plain))
    {
        SetAside(path);
        qWarning("SnmpB: %s could not be decrypted and was kept as %s "
                 "instead; the profiles it held are not available on this "
                 "machine or for this user",
                 qPrintable(path), qPrintable(path +
                                              QStringLiteral(
                                                  ".undecryptable")));
        return Read::Undecryptable;
    }

    if (!temp->isOpen() && !temp->open())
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
    const std::optional<QByteArray> key = SecretStore::FileKey();
    if (key && FileCrypto::Encrypt(*key, purpose, bytes, &out))
    {
        QSaveFile save(target);
        if (!save.open(QIODevice::WriteOnly) ||
            save.write(out) != out.size() || !save.commit())
            return PublishResult::Failed;
        if (!RestrictToOwner(target))
            return PublishResult::Failed;
        return PublishResult::Encrypted;
    }

    if (!key)
    {
        // No OS store: keep the file usable, plaintext and owner-only.
        QSaveFile save(target);
        if (!save.open(QIODevice::WriteOnly) ||
            save.write(bytes) != bytes.size() || !save.commit())
            return PublishResult::Failed;
        if (!RestrictToOwner(target))
            return PublishResult::Failed;
        WarnNoSecretStore();
        return PublishResult::PlainFallback;
    }

    return PublishResult::Failed;
}
} // namespace ProtectedStore
