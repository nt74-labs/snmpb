// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The at-rest policy, exercised the way the writers and readers use it:
// publish a plaintext working file, read it back through a temporary file.
//
// The tests adapt to the machine they run on. Where the OS secret store is
// available (Windows DPAPI, macOS Keychain, a Linux desktop session), the
// published file is an envelope and the round trip goes through it. Where
// it is not (a headless Linux CI or lab box), the published file is the
// plaintext, restricted to the owner, and the store stays out of the way.
// Both behaviours are the contract; neither is a failure state.

#include <QtTest>

#include <QFile>
#include <QSaveFile>
#include <QTemporaryDir>
#include <QTemporaryFile>

#include "protectedstore.h"
#include "secretstore.h"
#include "filecrypto.h"
#include "secureconfig.h"

class TestProtectedStore : public QObject
{
    Q_OBJECT

private slots:
    void publishesAndReadsBack();
    void leavesAnUndecryptableFileAside();
    void restrictsThePublishedFileToTheOwner();
};

static const QByteArray Purpose =
    QByteArrayLiteral("snmpb/test-protected");

// Writes @p content as the plaintext a writer would have produced.
static bool WritePlain(const QString &path, const QByteArray &content)
{
    QSaveFile save(path);
    if (!save.open(QIODevice::WriteOnly) ||
        save.write(content) != content.size() || !save.commit())
        return false;
    return true;
}

// Publishes @p content to @p target the way a caller does, and returns
// ProtectedStore's verdict.
static ProtectedStore::PublishResult
PublishContent(const QTemporaryDir &dir, const QByteArray &content,
               const QString &target)
{
    const QString plain = dir.path() + QStringLiteral("/plain.tmp");
    if (!WritePlain(plain, content))
        return ProtectedStore::PublishResult::Failed;
    return ProtectedStore::Publish(plain, target, Purpose);
}

void TestProtectedStore::publishesAndReadsBack()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString target = dir.path() + QStringLiteral("/credential.ini");
    const QByteArray content = QByteArrayLiteral("[agents]\n1\\name=x\n");

    const ProtectedStore::PublishResult verdict =
        PublishContent(dir, content, target);
    QVERIFY2(verdict == ProtectedStore::PublishResult::Encrypted ||
                 verdict == ProtectedStore::PublishResult::PlainFallback,
             "publish must succeed with or without an OS secret store");

    // What was published is what comes back, through the temp-file bridge.
    QTemporaryFile temp;
    QString plainPath;
    QCOMPARE((ProtectedStore::MaterializeForRead(target, Purpose, &temp,
                                                 &plainPath)),
             verdict == ProtectedStore::PublishResult::Encrypted
                 ? ProtectedStore::Read::TempPath
                 : ProtectedStore::Read::PlainPath);
    QFile back(plainPath);
    QVERIFY(back.open(QIODevice::ReadOnly));
    QCOMPARE(back.readAll(), content);

    // An envelope is exactly that: not readable INI text any more.
    QFile stored(target);
    QVERIFY(stored.open(QIODevice::ReadOnly));
    const QByteArray onDisk = stored.readAll();
    if (verdict == ProtectedStore::PublishResult::Encrypted)
        QVERIFY(FileCrypto::IsEnvelope(onDisk));
    else
        QCOMPARE(onDisk, content);
}

void TestProtectedStore::leavesAnUndecryptableFileAside()
{
    // With an OS store: a file published for another purpose (or under a
    // key that is gone) is moved aside, not destroyed. Without one,
    // everything is plaintext and the case has no meaning; the store
    // reports which world we are in.
    if (!SecretStore::FileKey().has_value())
    {
        // QSKIP's variadic form is a C++20 extension under -Wpedantic, so
        // this is the call it expands to, spelled out.
        QTest::qSkip("no OS secret store here: files are plaintext by "
                     "design", __FILE__, __LINE__);
        return;
    }

    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString target = dir.path() + QStringLiteral("/wrong.purpose");

    // Published under one purpose, read back as another: authentication
    // fails, the file is set aside, the reader is told so.
    QVERIFY((PublishContent(dir, QByteArrayLiteral("data"), target) ==
             ProtectedStore::PublishResult::Encrypted));
    QVERIFY(QFile::exists(target));

    QTemporaryFile temp;
    QString plainPath;
    QCOMPARE((ProtectedStore::MaterializeForRead(
                  target, QByteArrayLiteral("snmpb/other"), &temp,
                  &plainPath)),
             ProtectedStore::Read::Undecryptable);
    QVERIFY(!QFile::exists(target));
    QVERIFY(QFile::exists(target + QStringLiteral(".undecryptable")));
}

void TestProtectedStore::restrictsThePublishedFileToTheOwner()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString target = dir.path() + QStringLiteral("/restricted.ini");

    QVERIFY((PublishContent(dir, QByteArrayLiteral("[x]\n"), target) !=
             ProtectedStore::PublishResult::Failed));

    // The whole point of the policy: whichever form the file takes, only
    // the owner may touch it (the Windows call is a no-op that reports
    // success; the inherited ACL is the enforcement there).
    QVERIFY(RestrictToOwner(target));
#if !defined(Q_OS_WIN)
    const QFile::Permissions ownerOnly =
        QFile::ReadOwner | QFile::WriteOwner |
        QFile::ReadUser | QFile::WriteUser;
    QCOMPARE(QFile::permissions(target) & ~ownerOnly, QFile::Permissions());
    QVERIFY(QFile::permissions(target) & ownerOnly);
#endif
}

QTEST_GUILESS_MAIN(TestProtectedStore)
#include "tst_protectedstore.moc"
