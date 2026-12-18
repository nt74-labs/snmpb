// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The permission contract of the credential-bearing data files.
//
// agents.ini and usm_users.dat hold secrets in plaintext, and their writers
// re-create the file on every save before calling RestrictToOwner. These
// cases pin that contract: a file left permissive by its creator ends
// owner-only, a file that is already restricted stays that way, and a
// missing file is reported rather than silently "succeeding".

#include <QtTest>

#include <QFile>
#include <QTemporaryDir>

#include "secureconfig.h"

// The owner read/write pair. Qt 6 reports those same two mode bits through
// the User aliases as well (ReadUser == ReadOwner for a file the user
// owns), so an owner-only file reports exactly this set and nothing else.
static constexpr QFile::Permissions OwnerOnly =
    QFile::ReadOwner | QFile::WriteOwner |
    QFile::ReadUser | QFile::WriteUser;

class TestSecureConfig : public QObject
{
    Q_OBJECT

private slots:
    void restrictsAPermissiveFile();
    void keepsAnAlreadyRestrictedFile();
    void reportsAMissingFile();
};

// Writes an empty file at @p path and leaves it deliberately wider than
// owner-only, whatever the process umask was, so a case that calls this
// tests the tightening and not the umask of the machine running it.
#if !defined(Q_OS_WIN)
static bool WritePermissive(const QString &path)
{
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly))
        return false;
    file.close();
    return QFile::setPermissions(path,
                                 QFile::ReadOwner | QFile::WriteOwner |
                                 QFile::ReadGroup | QFile::ReadOther);
}
#endif

void TestSecureConfig::restrictsAPermissiveFile()
{
#if defined(Q_OS_WIN)
    QSKIP("Windows restricts by inherited ACL, not by this call", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());

    const QString path = dir.path() + QStringLiteral("/agents.ini");
    QVERIFY(WritePermissive(path));
    QVERIFY((QFile::permissions(path) & ~OwnerOnly) &
            (QFile::ReadGroup | QFile::ReadOther));

    QVERIFY(RestrictToOwner(path));
    QCOMPARE(QFile::permissions(path), OwnerOnly);
#endif
}

void TestSecureConfig::keepsAnAlreadyRestrictedFile()
{
#if defined(Q_OS_WIN)
    QSKIP("Windows restricts by inherited ACL, not by this call", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());

    const QString path = dir.path() + QStringLiteral("/usm_users.dat");
    QVERIFY(WritePermissive(path));
    QVERIFY(RestrictToOwner(path));

    // Every writer calls this after every save; the common case must be a
    // no-op that reports success, not a failure.
    QVERIFY(RestrictToOwner(path));
    QCOMPARE(QFile::permissions(path), OwnerOnly);
#endif
}

void TestSecureConfig::reportsAMissingFile()
{
#if defined(Q_OS_WIN)
    // On Windows the call is a no-op: there is nothing to restrict, so it
    // reports success for any path and the POSIX contract does not apply.
    QSKIP("Windows restricts by inherited ACL, not by this call", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());

    // A caller warns on false; returning true for a file that is not there
    // would make the warning useless.
    QVERIFY(!RestrictToOwner(dir.path() +
                             QStringLiteral("/never-written.ini")));
#endif
}

QTEST_GUILESS_MAIN(TestSecureConfig)
#include "tst_secureconfig.moc"
