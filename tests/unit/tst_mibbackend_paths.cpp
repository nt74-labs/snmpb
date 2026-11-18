// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// MibBackend search-path lifecycle.
//
// The GUI never calls Init() with the configured paths. It initialises the
// backend at startup and then MibModule::ReadMibPaths() calls SetSearchPaths()
// on every Refresh(). An early net-snmp implementation rebuilt the compiler
// inside SetSearchPaths() *after* registering the directories, which discarded
// them: the module list came up empty with no error anywhere. This test pins
// the sequence that actually happens, for whichever backend is linked.

#include <QtTest>

#include <QDir>

#include "mibbackend.h"

namespace
{

QStringList MibSearchPaths(void)
{
    QStringList paths;
    QDir root(QStringLiteral(SNMPB_TEST_MIB_DIR));

    const QStringList subdirs =
        root.entryList(QDir::Dirs | QDir::NoDotAndDotDot, QDir::Name);
    for (const QString &sub : subdirs)
        paths << root.filePath(sub);

    return paths;
}

} // namespace

class TestMibBackendPaths : public QObject
{
    Q_OBJECT

private slots:
    void init();
    void cleanup();

    void initRegistersTheGivenPaths();
    void setSearchPathsAfterInitKeepsThemUsable();
    void setSearchPathsIsIdempotent();
    void restartKeepsThePathList();
    void shutdownForgetsThePaths();
    void resettingToAnEmptyListIsIgnored();

private:
    QStringList dirs;
    MibBackend *mib = nullptr;
};

void TestMibBackendPaths::init()
{
    mib = Mib();
    QVERIFY(mib);

    // Start from a known state: every test does its own Init().
    mib->Shutdown();

    dirs = MibSearchPaths();
    QVERIFY2(!dirs.isEmpty(), "MIBDIRS empty: check SNMPB_TEST_MIB_DIR");
}

void TestMibBackendPaths::cleanup()
{
    mib->Shutdown();
}

void TestMibBackendPaths::initRegistersTheGivenPaths()
{
    QVERIFY(mib->Init(dirs));
    QCOMPARE(mib->SearchPaths(), dirs);
}

void TestMibBackendPaths::setSearchPathsAfterInitKeepsThemUsable()
{
    // Exactly what the GUI does: init first, configure paths later.
    QVERIFY(mib->Init(dirs));
    mib->SetSearchPaths(dirs);

    QCOMPARE(mib->SearchPaths(), dirs);

    // The regression: the paths were remembered but the compiler was holding a
    // tree that had never seen them, so every load failed.
    QVERIFY2(!mib->LoadModule(QStringLiteral("IF-MIB")).isEmpty(),
             "IF-MIB must load after SetSearchPaths()");
}

void TestMibBackendPaths::setSearchPathsIsIdempotent()
{
    QVERIFY(mib->Init(dirs));

    mib->SetSearchPaths(dirs);
    mib->SetSearchPaths(dirs);

    QCOMPARE(mib->SearchPaths(), dirs);
    QVERIFY(!mib->LoadModule(QStringLiteral("SNMPv2-MIB")).isEmpty());
}

void TestMibBackendPaths::restartKeepsThePathList()
{
    QVERIFY(mib->Init(dirs));

    mib->Restart();

    QCOMPARE(mib->SearchPaths(), dirs);
    QVERIFY(!mib->LoadModule(QStringLiteral("IF-MIB")).isEmpty());
}

void TestMibBackendPaths::shutdownForgetsThePaths()
{
    QVERIFY(mib->Init(dirs));
    mib->Shutdown();

    QVERIFY(mib->SearchPaths().isEmpty());
    QVERIFY(mib->LoadModule(QStringLiteral("IF-MIB")).isEmpty());
}

void TestMibBackendPaths::resettingToAnEmptyListIsIgnored()
{
    // Preferences can briefly hand over an empty list (no configured paths).
    // That must not destroy a working compiler.
    QVERIFY(mib->Init(dirs));
    mib->SetSearchPaths(QStringList());

    QCOMPARE(mib->SearchPaths(), dirs);
    QVERIFY(!mib->LoadModule(QStringLiteral("IF-MIB")).isEmpty());
}

QTEST_GUILESS_MAIN(TestMibBackendPaths)
#include "tst_mibbackend_paths.moc"
