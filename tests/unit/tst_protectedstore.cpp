// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The at-rest policy, exercised the way the writers and readers use it:
// publish a plaintext working file, read it back through a temporary file.
//
// The tests adapt to the machine they run on. Where the OS secret store is
// available (Windows DPAPI, macOS Keychain, a Linux desktop session), the
// published file is an envelope and the round trip goes through it. Where
// it is not (a headless machine), the published file is the
// plaintext, restricted to the owner, and the store stays out of the way.
// Both behaviours are the contract; neither is a failure state.
//
// The branches that must never happen silently -- a store that exists but
// cannot service the call right now -- are pinned with injected providers
// (secretstore.h), so they run on every machine and CI runner, whatever
// the host's own store does.

#include <QtTest>

#include <QFile>
#include <QSaveFile>
#include <fstream>
#include <QSettings>
#include <QTemporaryDir>
#include <QTemporaryFile>
#include <QUuid>

#include "protectedstore.h"
#include "secretstore.h"
#include "filecrypto.h"
#include "secureconfig.h"

#include <cstdio>

namespace
{
// Same chase as the main() markers below: provenance of the silent
// Windows CI failure. stderr, unbuffered, before everything.
struct StartupMarker
{
    StartupMarker()
    {
        std::fprintf(stderr, "[tst-protectedstore] static init\n");
    }
};
const StartupMarker startupMarker;
} // namespace
class TestProtectedStore : public QObject
{
    Q_OBJECT

private slots:
    void publishesAndReadsBack();
    void leavesAnUndecryptableFileAside();
    void restrictsThePublishedFileToTheOwner();
    void refusesDowngradeWhileStoreIsUnavailable();
    void fallsBackDeliberatelyWhenNoStore();
    void settingsWriteThroughAReleasedHandle();
    void saveUsersAtomicReplaceNeedsAPlainName();
    // Part of the same chase as the main() markers: on the Windows CI
    // runner QtTest's stdout report is lost even on a clean exit, so
    // each slot states on stderr where it is and whether it failed.
    // Remove with the markers when the cause is fixed.
    void init();
    void cleanup();
};

void TestProtectedStore::init()
{
    std::fprintf(stderr, "[tst-protectedstore] begin %s\n",
                 QTest::currentTestFunction());
}

void TestProtectedStore::cleanup()
{
    std::fprintf(stderr, "[tst-protectedstore] end %s%s\n",
                 QTest::currentTestFunction(),
                 QTest::currentTestFailed() ? " FAILED" : "");
}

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

// Named below; declared here because the slot traces below use them.
static const char *ReadName(ProtectedStore::Read read);
static const char *PublishName(ProtectedStore::PublishResult result);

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
    // Part of the stdout-is-lost chase on the Windows runner: this
    // slot adapts to the host store, so record which world it saw.
    // Remove with the other markers when the cause is fixed.
    std::fprintf(stderr, "[tst-protectedstore] publish verdict: %s\n",
                 PublishName(verdict));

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
    if (SecretStore::FileKey().status != SecretStore::Status::Ready)
    {
        // Distinguish skip from pass in the stderr trace: the Windows
        // runner eats QtTest's report, so the skip line would be lost
        // too. Remove with the other markers.
        std::fprintf(stderr,
                     "[tst-protectedstore] aside test skipped: real "
                     "store status %d\n",
                     int(SecretStore::FileKey().status));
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

// A stable key, so an envelope written before a provider switch still
// decrypts after it.
QByteArray FixedTestKey()
{
    static const QByteArray key = FileCrypto::NewKey();
    return key;
}

SecretStore::KeyResult ProvideReady()
{
    return { FixedTestKey(), SecretStore::Status::Ready };
}

SecretStore::KeyResult ProvideMissing()
{
    return { QByteArray(), SecretStore::Status::Missing };
}

SecretStore::KeyResult ProvideUnavailable()
{
    return { QByteArray(), SecretStore::Status::Unavailable };
}

// Whatever a failing assertion below interrupts, the real store must be
// back in place for the tests that run after these.
struct RestoreProvider
{
    ~RestoreProvider() { SecretStore::SetKeyProviderForTests(nullptr); }
};

static const char *ReadName(ProtectedStore::Read read)
{
    switch (read)
    {
    case ProtectedStore::Read::PlainPath:
        return "PlainPath";
    case ProtectedStore::Read::TempPath:
        return "TempPath";
    case ProtectedStore::Read::Undecryptable:
        return "Undecryptable";
    case ProtectedStore::Read::StoreUnavailable:
        return "StoreUnavailable";
    }
    return "?";
}

static const char *PublishName(ProtectedStore::PublishResult result)
{
    switch (result)
    {
    case ProtectedStore::PublishResult::Encrypted:
        return "Encrypted";
    case ProtectedStore::PublishResult::PlainFallback:
        return "PlainFallback";
    case ProtectedStore::PublishResult::StoreUnavailable:
        return "StoreUnavailable";
    case ProtectedStore::PublishResult::Failed:
        return "Failed";
    }
    return "?";
}

void TestProtectedStore::refusesDowngradeWhileStoreIsUnavailable()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString target = dir.path() + QStringLiteral("/refused.ini");
    const QByteArray content = QByteArrayLiteral("[agents]\n1\\name=x\n");
    RestoreProvider restore;

    // An envelope written while the store was healthy -- injected, so the
    // test runs everywhere, whatever the host's own store does.
    SecretStore::SetKeyProviderForTests(&ProvideReady);
    QVERIFY2((PublishContent(dir, content, target) ==
              ProtectedStore::PublishResult::Encrypted),
             "with an injected Ready store the file must be an envelope");
    QFile stored(target);
    QVERIFY(stored.open(QIODevice::ReadOnly));
    const QByteArray before = stored.readAll();
    stored.close();
    QVERIFY(FileCrypto::IsEnvelope(before));

    // The store exists but cannot be reached right now (a locked keyring
    // at its most benign): the save is refused, the envelope is left
    // byte-identical, nothing is moved aside, and a read reports the same
    // refusal instead of displacing the file.
    SecretStore::SetKeyProviderForTests(&ProvideUnavailable);
    const ProtectedStore::PublishResult refused =
        PublishContent(dir, QByteArrayLiteral("[changed]\n"), target);
    QVERIFY2(refused == ProtectedStore::PublishResult::StoreUnavailable,
             PublishName(refused));
    QVERIFY(stored.open(QIODevice::ReadOnly));
    QCOMPARE(stored.readAll(), before);
    stored.close();
    QVERIFY(!QFile::exists(target + QStringLiteral(".undecryptable")));

    QTemporaryFile temp;
    QString plainPath;
    const ProtectedStore::Read read =
        ProtectedStore::MaterializeForRead(target, Purpose, &temp,
                                           &plainPath);
    QVERIFY2(read == ProtectedStore::Read::StoreUnavailable,
             ReadName(read));
    QVERIFY(QFile::exists(target));

    // The same envelope decrypts again the moment the store answers --
    // nothing was downgraded, nothing was stranded.
    SecretStore::SetKeyProviderForTests(&ProvideReady);
    QTemporaryFile back;
    QString backPath;
    QCOMPARE(ProtectedStore::MaterializeForRead(target, Purpose, &back,
                                                &backPath),
             ProtectedStore::Read::TempPath);
    QFile decrypted(backPath);
    QVERIFY(decrypted.open(QIODevice::ReadOnly));
    QCOMPARE(decrypted.readAll(), content);
}

void TestProtectedStore::fallsBackDeliberatelyWhenNoStore()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString target = dir.path() + QStringLiteral("/fallback.ini");
    const QByteArray content = QByteArrayLiteral("[usm]\nuser=x\n");
    RestoreProvider restore;

    // A machine with no store at all: plaintext, owner-only, readable
    // as-is. The documented headless behaviour, and a save the user is
    // told about rather than an error.
    SecretStore::SetKeyProviderForTests(&ProvideMissing);
    const ProtectedStore::PublishResult first =
        PublishContent(dir, content, target);
    std::fprintf(stderr, "[tst-protectedstore] phase 1 publish: %s\n",
                 PublishName(first));
    QVERIFY2(first == ProtectedStore::PublishResult::PlainFallback,
             "a Missing store must publish plaintext, not an envelope");
    QTemporaryFile temp;
    QString plainPath;
    const ProtectedStore::Read firstRead =
        ProtectedStore::MaterializeForRead(target, Purpose, &temp,
                                           &plainPath);
    std::fprintf(stderr, "[tst-protectedstore] phase 1 read: %s\n",
                 ReadName(firstRead));
    QCOMPARE(firstRead, ProtectedStore::Read::PlainPath);
    QFile plain(target);
    QVERIFY(plain.open(QIODevice::ReadOnly));
    QCOMPARE(plain.readAll(), content);
    // Windows-only: closed before phase 2 publishes over this file. The
    // open read handle does not share delete, so the replacing rename in
    // QSaveFile::commit() fails with access denied where POSIX would let
    // it through -- the phase-2 marker printed "Failed" until this close.
    plain.close();

    // A machine that once had a store: its envelope's key is unreachable
    // for good (the blob came from another machine or user), so reading
    // keeps today's behaviour -- the credential file moves aside, and the
    // next save starts fresh in the fallback form.
    SecretStore::SetKeyProviderForTests(&ProvideReady);
    const ProtectedStore::PublishResult second =
        PublishContent(dir, QByteArrayLiteral("data"), target);
    std::fprintf(stderr, "[tst-protectedstore] phase 2 publish: %s\n",
                 PublishName(second));
    QVERIFY(second == ProtectedStore::PublishResult::Encrypted);
    SecretStore::SetKeyProviderForTests(&ProvideMissing);
    QTemporaryFile temp2;
    QString path2;
    const ProtectedStore::Read read = ProtectedStore::MaterializeForRead(
        target, Purpose, &temp2, &path2);
    std::fprintf(stderr, "[tst-protectedstore] phase 3 read: %s, target "
                 "exists: %d, aside exists: %d\n",
                 ReadName(read), int(QFile::exists(target)),
                 int(QFile::exists(target +
                                   QStringLiteral(".undecryptable"))));
    QVERIFY2(read == ProtectedStore::Read::Undecryptable, ReadName(read));
    QVERIFY(!QFile::exists(target));
    QVERIFY(QFile::exists(target + QStringLiteral(".undecryptable")));
}

// The agent-profile working copy holds one more contract: a QSettings
// built on its path must be able to write it back -- every QSettings
// save replaces the target atomically, and on Windows a file created
// by QTemporaryFile refuses that replacement even after every handle
// is released (reproduced here while chasing it: AccessError, the
// underlying QSaveFile commit answers "access denied"; a file created
// the plain QFile way takes the same save without complaint). The
// application therefore creates the working copy as a QFile at a
// unique, owner-restricted path; this test pins exactly that shape.
// POSIX runners cannot fail this: rename over their files is legal.
void TestProtectedStore::settingsWriteThroughAReleasedHandle()
{
    std::fprintf(stderr, "[tst-protectedstore] released-handle write\n");

    QTemporaryDir dir;
    QFile working(dir.path() + QStringLiteral("/agents-")
                  + QUuid::createUuid().toString(QUuid::Id128)
                  + QStringLiteral(".ini"));
    QVERIFY2(working.open(QIODevice::ReadWrite), qPrintable(working.errorString()));
    working.close();

    QSettings settings(working.fileName(), QSettings::IniFormat);
    settings.setValue(QStringLiteral("agents"), 1);
    settings.sync();

    QFile reread(working.fileName());
    QVERIFY2(reread.open(QIODevice::ReadOnly), qPrintable(reread.errorString()));
    const QByteArray content = reread.readAll();
    reread.close();
    std::fprintf(stderr, "[tst-protectedstore] after sync: status=%d, "
                 "file=%d bytes\n",
                 int(settings.status()), int(content.size()));
    QVERIFY2(settings.status() == QSettings::NoError,
             "the sync must succeed");
    QVERIFY2(content.contains("agents=1"),
             "the sync must have written through to the working file");
}

// The USM save goes through snmp++'s save_users, which writes
// "<file>.tmp", then replaces the target with unlink + rename
// (usm_v3.cpp). That sequence cannot run against a path that is itself an
// open QTemporaryFile: on Windows the unlink fails on the open handle and
// the rename fails on the still-existing target (reproduced on the test
// box with a real Qt 6 probe, audit B1), the return value was ignored,
// and the empty QTemporaryFile got published as the encrypted store. This
// slot pins both halves: the failure shape (why the in-place
// QTemporaryFile pattern is forbidden for C-library writers) and the
// working shape (a plain file name inside a private directory), using the
// same C calls save_users makes.
void TestProtectedStore::saveUsersAtomicReplaceNeedsAPlainName()
{
    // --- the forbidden shape: an open QTemporaryFile as the target ---
    QTemporaryFile plain;
    QVERIFY2(plain.open(), qPrintable(plain.errorString()));
    const std::string target = plain.fileName().toStdString();
    const std::string tmp = target + ".tmp";

    {
        // What save_users does: write the sibling temp file, close it.
        std::ofstream out(tmp, std::ios::out | std::ios::trunc);
        QVERIFY2(out.is_open(), "the tmp sibling must be writable");
        out << "usmUserSecurityName=testuser\n";
    }
    // ... then unlink the target and rename the tmp over it.
    const int removed = std::remove(target.c_str());
    const int renamed = std::rename(tmp.c_str(), target.c_str());
    std::fprintf(stderr, "[tst-protectedstore] in-place shape: "
                 "remove=%d rename=%d\n", removed, renamed);

    QFile after(QString::fromStdString(target));
    QByteArray leaked;
    if (after.open(QIODevice::ReadOnly))
        leaked = after.readAll();
    after.close();
    std::fprintf(stderr, "[tst-protectedstore] in-place shape: "
                 "target=%d bytes, tmp still there: %d\n",
                 int(leaked.size()),
                 int(QFile::exists(QString::fromStdString(tmp))));

#ifdef Q_OS_WIN
    // The box probe: _unlink fails (the handle is open) and rename fails
    // (the target survives), so the data never lands and the tmp with the
    // plaintext stays behind.
    QVERIFY2(leaked.isEmpty(),
             "on Windows the in-place shape must NOT deliver the data");
    QVERIFY2(QFile::exists(QString::fromStdString(tmp)),
             "on Windows the plaintext tmp must still be there");
#else
    // POSIX unlinks open files, so the same calls succeed; the pin is the
    // platform difference itself.
    QVERIFY2(!leaked.isEmpty(),
             "on POSIX the in-place shape does deliver the data");
#endif

    // --- the working shape: a plain name inside a private directory ---
    QTemporaryDir workdir;
    QVERIFY2(workdir.isValid(), qPrintable(workdir.errorString()));
    const std::string good = (workdir.path()
                              + QStringLiteral("/usm_users.txt"))
                                 .toStdString();
    const std::string goodTmp = good + ".tmp";

    {
        std::ofstream out(goodTmp, std::ios::out | std::ios::trunc);
        QVERIFY2(out.is_open(), "the private dir must be writable");
        out << "usmUserSecurityName=testuser\n";
    }
    const int renamed2 = std::rename(goodTmp.c_str(), good.c_str());
    std::fprintf(stderr, "[tst-protectedstore] plain-name shape: "
                 "rename=%d\n", renamed2);
    QVERIFY2(renamed2 == 0, "the rename must succeed for a plain name");

    QFile done(QString::fromStdString(good));
    QVERIFY2(done.open(QIODevice::ReadOnly),
             qPrintable(done.errorString()));
    const QByteArray saved = done.readAll();
    done.close();
    QVERIFY2(saved.contains("usmUserSecurityName=testuser"),
             "the plain-name shape must deliver the data");
    QVERIFY2(!QFile::exists(QString::fromStdString(goodTmp)),
             "no tmp sibling may survive the rename");
}

// A hand-written main rather than QTEST_GUILESS_MAIN, while the Windows CI
// failure is being chased (silent exit 1, not a line of test output). The
// stderr markers are unbuffered and survive anything that eats QtTest's
// buffered stdout, so the next run localises the death: not even "static
// init" means the process never started; no "main entered" means a bad
// static constructor; no "qExec returned" means death inside the run.
int main(int argc, char *argv[])
{
    std::fprintf(stderr, "[tst-protectedstore] main entered\n");
    QCoreApplication app(argc, argv);
    std::fprintf(stderr, "[tst-protectedstore] core app up\n");
    TestProtectedStore tc;
    std::fprintf(stderr, "[tst-protectedstore] running %d test slots\n",
                 tc.metaObject()->methodCount());
    const int failed = QTest::qExec(&tc, argc, argv);
    std::fprintf(stderr, "[tst-protectedstore] qExec returned %d\n", failed);
    return failed;
}
#include "tst_protectedstore.moc"
