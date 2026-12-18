// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// One spelling for every path.
//
// The same strings reach the settings file, the Preferences list and net-snmp,
// so a segment like "bin/../share" is something the user sees, not an internal
// detail. These cases pin the contract of AppPaths::NormalizeDir, including the
// forms a folder chooser, a settings file written by an older build, or a path
// typed by hand can produce.

#include <QtTest>

#include <QDir>

#include "apppaths.h"

class TestPaths : public QObject
{
    Q_OBJECT

private slots:
    void collapsesParentSegments();
    void collapsesTheInstalledPrefixForm();
    void collapsesDotAndDuplicateSeparators();
    void dropsTrailingSeparator();
    void keepsRoot();
    void anchorsRelativePaths();
    void expandsHome();
    void treatsBlankAsEmpty();
    void neverLeavesAParentSegment();
};

void TestPaths::collapsesParentSegments()
{
    const QString base = QDir::tempPath();

    QCOMPARE(AppPaths::NormalizeDir(base + QStringLiteral("/sibling/../mibs")),
             base + QStringLiteral("/mibs"));
}

void TestPaths::collapsesTheInstalledPrefixForm()
{
    // The exact string an older build wrote into the settings file: the
    // bundled packs live next to the binary, so the naive join kept the
    // traversal. It has to come back out as one canonical directory.
#if defined(Q_OS_WIN)
    QSKIP("POSIX install layout", );
#else
    QCOMPARE(AppPaths::NormalizeDir(
                 QStringLiteral("/opt/snmpb/bin/../share/snmpb/mibs/ietf")),
             QStringLiteral("/opt/snmpb/share/snmpb/mibs/ietf"));
#endif
}

void TestPaths::collapsesDotAndDuplicateSeparators()
{
    const QString base = QDir::tempPath();

    QCOMPARE(AppPaths::NormalizeDir(base + QStringLiteral("//./mibs")),
             base + QStringLiteral("/mibs"));
}

void TestPaths::dropsTrailingSeparator()
{
    const QString base = QDir::tempPath();

    QCOMPARE(AppPaths::NormalizeDir(base + QStringLiteral("/mibs/")),
             base + QStringLiteral("/mibs"));
}

void TestPaths::keepsRoot()
{
    // "/" is the one legitimate path that ends with a separator.
    QCOMPARE(AppPaths::NormalizeDir(QDir::rootPath()), QDir::rootPath());
}

void TestPaths::anchorsRelativePaths()
{
    // Relative input is anchored at the process directory, and what comes back
    // is always absolute: a GUI launch has no meaningful working directory, so
    // this is the only stable answer.
    const QString result = AppPaths::NormalizeDir(QStringLiteral("./mibs"));

    QVERIFY(QDir::isAbsolutePath(result));
    QCOMPARE(result, QDir::cleanPath(QDir::currentPath() +
                                     QStringLiteral("/mibs")));
}

void TestPaths::expandsHome()
{
    QCOMPARE(AppPaths::NormalizeDir(QStringLiteral("~/mibs")),
             QDir::homePath() + QStringLiteral("/mibs"));

    const QString bare = AppPaths::NormalizeDir(QStringLiteral("~"));
    QCOMPARE(bare, QDir::homePath());
}

void TestPaths::treatsBlankAsEmpty()
{
    QCOMPARE(AppPaths::NormalizeDir(QString()), QString());
    QCOMPARE(AppPaths::NormalizeDir(QStringLiteral("   ")), QString());
}

void TestPaths::neverLeavesAParentSegment()
{
    const QStringList inputs = {
        QStringLiteral("a/../b"),
        QStringLiteral("./a"),
        QStringLiteral("../mibs"),
        QStringLiteral("/a//b/"),
        QStringLiteral("a/./b/../c"),
        QDir::tempPath() + QStringLiteral("/x/../../y"),
    };

    for (const QString &input : inputs)
    {
        const QString result = AppPaths::NormalizeDir(input);

        QVERIFY2(!result.contains(QLatin1String("/../")), qPrintable(input));
        QVERIFY2(!result.contains(QLatin1String("/./")), qPrintable(input));
        QVERIFY2(!result.endsWith(QLatin1Char('/')), qPrintable(result));
        QVERIFY2(QDir::isAbsolutePath(result), qPrintable(result));
    }
}

QTEST_GUILESS_MAIN(TestPaths)
#include "tst_paths.moc"
