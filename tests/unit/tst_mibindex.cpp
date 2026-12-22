// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The MIB index's header probes, without a MIB compiler or a GUI.
//
// The module-root OID (the MODULE-IDENTITY's own assignment) is the one OID
// known without compiling, and the automatic-loading decision in mibmodule
// acts on it -- so the index probe must bind the root's OID, not the OID of
// whatever assignment happens to follow the first mention of the keyword.

#include <QtTest>

#include <QTemporaryDir>
#include <QDir>
#include <QFile>

#include "mibgroup.h"
#include "mibindex.h"

namespace
{

// Probe() reads a real file; the header read is capped well above these
// sizes, and a probe result only counts when no problem was reported.
void ProbeText(const QByteArray &text, MibIndexEntry *entry)
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("TST-MIB.my"));
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly));
    QVERIFY(file.write(text) == text.size());
    file.close();

    *entry = MibIndex::Probe(path);
    QVERIFY2(entry->problem.isEmpty(), qPrintable(entry->problem));
}

// A SMIv2 module with the root defined the usual way: the IMPORTS list
// mentions MODULE-IDENTITY, so the file exercises the anchor even before
// the distractor file below does.
const char *simpleModule =
    "TST-MIB DEFINITIONS ::= BEGIN\n"
    "\n"
    "IMPORTS\n"
    "    MODULE-IDENTITY, OBJECT-TYPE, Integer32\n"
    "    FROM SNMPv2-SMI;\n"
    "\n"
    "testModule MODULE-IDENTITY\n"
    "    LAST-UPDATED \"202611250000Z\"\n"
    "    ORGANIZATION \"SnmpB tests\"\n"
    "    CONTACT-INFO \"nobody\"\n"
    "    DESCRIPTION \"A plain module whose root OID the index must find. \"\n"
    "        \"The clause body is padded so the file passes the size check. \"\n"
    "        \"More padding follows to be safe about the header window.\"\n"
    "    REVISION \"202611250000Z\"\n"
    "    DESCRIPTION \"Initial version.\"\n"
    "::= { tstRoot 8072 }\n"
    "\n"
    "tstRoot OBJECT IDENTIFIER ::= { enterprises 42 }\n"
    "\n"
    "END\n";

// A MODULE-IDENTITY mentioned in the IMPORTS list, with another node's OID
// assignment defined before the real root: the lazy gap from the first
// mention binds notTheRoot's OID (111), not the module root's (8072).
const char *mentionBeforeDefinition =
    "TST-MIB DEFINITIONS ::= BEGIN\n"
    "\n"
    "IMPORTS\n"
    "    MODULE-IDENTITY, OBJECT-TYPE, Integer32\n"
    "    FROM SNMPv2-SMI;\n"
    "\n"
    "notTheRoot OBJECT-TYPE\n"
    "    SYNTAX Integer32\n"
    "    MAX-ACCESS read-only\n"
    "    STATUS current\n"
    "    DESCRIPTION \"A node that merely talks about MODULE-IDENTITY \"\n"
    "        \"clauses in its description, and owns an OID of its own. \"\n"
    "        \"The index must not take this OID for the module root.\"\n"
    "::= { tstRoot 111 }\n"
    "\n"
    "testModule MODULE-IDENTITY\n"
    "    LAST-UPDATED \"202611250000Z\"\n"
    "    ORGANIZATION \"SnmpB tests\"\n"
    "    CONTACT-INFO \"nobody\"\n"
    "    DESCRIPTION \"The real module root. Padded for the size check. \"\n"
    "        \"More padding follows.\"\n"
    "    REVISION \"202611250000Z\"\n"
    "    DESCRIPTION \"Initial version.\"\n"
    "::= { tstRoot 8072 }\n"
    "\n"
    "END\n";

} // namespace

class TestMibIndex: public QObject
{
    Q_OBJECT

private slots:
    void bindsTheModuleRootOid();
    void smiv1FileHasNoRoot();
    void oldRegexWouldHaveBoundTheWrongOid();
    void recursiveScanAndFolderMetadataAndShadowing();
    void nestedSearchRootsDoNotDuplicateFiles();
    void groupNamesAreSafePathComponents();
    void collectionRootAlwaysRecurses();
    void loadOrderPutsDependenciesFirst();
};

void TestMibIndex::bindsTheModuleRootOid()
{
    MibIndexEntry entry;
    ProbeText(simpleModule, &entry);
    QCOMPARE(entry.module, QStringLiteral("TST-MIB"));
    QCOMPARE(entry.language, QStringLiteral("SMIv2"));
    QCOMPARE(entry.identityParent, QStringLiteral("tstRoot"));
    QCOMPARE(entry.identitySubid, 8072u);
}

void TestMibIndex::smiv1FileHasNoRoot()
{
    const QByteArray smiv1 =
        "TST-MIB DEFINITIONS ::= BEGIN\n"
        "\n"
        "IMPORTS\n"
        "    DisplayString\n"
        "    FROM RFC1213-MIB;\n"
        "\n"
        "-- No MODULE-IDENTITY clause: SMIv1 modules have none, and the\n"
        "-- index must leave the root unset rather than bind something.\n"
        "tstRoot OBJECT IDENTIFIER ::= { enterprises 42 }\n"
        "\n"
        "END\n";
    MibIndexEntry entry;
    ProbeText(smiv1, &entry);
    // Also proves clause mentions inside "--" comments are stripped before
    // the language check: a non-stripped mention would report SMIv2.
    QCOMPARE(entry.language, QStringLiteral("SMIv1"));
    QVERIFY(entry.identityParent.isEmpty());
    QCOMPARE(entry.identitySubid, 0u);
}

void TestMibIndex::oldRegexWouldHaveBoundTheWrongOid()
{
    // With the definition anchor, the mention + earlier assignment cannot
    // divert the binding. (Before the anchor existed, this file bound
    // identitySubid == 111: the first MODULE-IDENTITY mention was in the
    // IMPORTS list, and the lazy gap then swallowed notTheRoot's
    // "::= { tstRoot 111 }".)
    MibIndexEntry entry;
    ProbeText(mentionBeforeDefinition, &entry);
    QCOMPARE(entry.identityParent, QStringLiteral("tstRoot"));
    QCOMPARE(entry.identitySubid, 8072u);
}

void TestMibIndex::recursiveScanAndFolderMetadataAndShadowing()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString root = dir.path();
    QVERIFY(QDir(root).mkdir(QStringLiteral("sub")));
    QVERIFY(QDir(root).mkdir(QStringLiteral("sub/deep")));

    const QString topPath = root + QStringLiteral("/TOP-MIB.my");
    const QString subPath = root + QStringLiteral("/sub/SUB-MIB.my");
    const QString dupPath = root + QStringLiteral("/sub/deep/TOP-MIB.my");

    QFile top(topPath);
    QVERIFY(top.open(QIODevice::WriteOnly));
    QVERIFY(top.write(simpleModule) > 0);
    top.close();

    QByteArray sub = QByteArray(simpleModule);
    sub.replace("TST-MIB", "SUB-MIB");
    sub.replace("testModule", "subModule");
    QFile subFile(subPath);
    QVERIFY(subFile.open(QIODevice::WriteOnly));
    QVERIFY(subFile.write(sub) > 0);
    subFile.close();

    QFile dup(dupPath);
    QVERIFY(dup.open(QIODevice::WriteOnly));
    QVERIFY(dup.write(simpleModule) > 0);
    dup.close();

    MibIndex index;
    index.Scan({root}, false);
    QCOMPARE(index.Entries().size(), 1);
    QCOMPARE(index.Entries().first().module, QStringLiteral("TST-MIB"));
    QVERIFY(index.Entries().first().folder.isEmpty());

    index.Scan({root}, true);
    QCOMPARE(index.Entries().size(), 3);

    bool sawSub = false;
    bool sawDeep = false;
    for (const MibIndexEntry &entry : index.Entries()) {
        if (entry.path == subPath) {
            sawSub = true;
            QCOMPARE(entry.folder, QStringLiteral("sub"));
            QCOMPARE(entry.root, root);
        }
        if (entry.path == dupPath) {
            sawDeep = true;
            QCOMPARE(entry.folder, QStringLiteral("sub/deep"));
            QCOMPARE(entry.root, root);
            QVERIFY(!entry.shadowedBy.isEmpty());
        }
    }
    QVERIFY(sawSub);
    QVERIFY(sawDeep);
}

void TestMibIndex::nestedSearchRootsDoNotDuplicateFiles()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString root = dir.path();
    QVERIFY(QDir(root).mkdir(QStringLiteral("vendor")));
    const QString subPath = root + QStringLiteral("/vendor/VENDOR-MIB.my");

    QByteArray sub = QByteArray(simpleModule);
    sub.replace("TST-MIB", "VENDOR-MIB");
    sub.replace("testModule", "vendorModule");
    QFile file(subPath);
    QVERIFY(file.open(QIODevice::WriteOnly));
    QVERIFY(file.write(sub) > 0);
    file.close();

    MibIndex index;
    index.Scan({root, root + QStringLiteral("/vendor")}, true);
    QCOMPARE(index.Entries().size(), 1);
    QCOMPARE(index.Entries().first().path, subPath);
    QVERIFY(index.Entries().first().shadowedBy.isEmpty());
}

void TestMibIndex::groupNamesAreSafePathComponents()
{
    QCOMPARE(MibGroup::DefaultName(), QStringLiteral("enterprise"));
    QCOMPARE(MibGroup::Sanitize(QStringLiteral("  MediaKind  ")),
             QStringLiteral("MediaKind"));
    QCOMPARE(MibGroup::Sanitize(QStringLiteral("vendor/one")),
             QStringLiteral("vendor-one"));
    QCOMPARE(MibGroup::Sanitize(QStringLiteral("../evil")),
             QStringLiteral("-evil"));
    QCOMPARE(MibGroup::Sanitize(QStringLiteral("..")),
             MibGroup::DefaultName());
    QCOMPARE(MibGroup::Sanitize(QStringLiteral("CON")),
             MibGroup::DefaultName());
    QCOMPARE(MibGroup::Sanitize(QStringLiteral("CON.txt")),
             MibGroup::DefaultName());
    QCOMPARE(MibGroup::Sanitize(QStringLiteral("name. ")),
             QStringLiteral("name"));
    QCOMPARE(MibGroup::Sanitize(QString()), MibGroup::DefaultName());

    const QString collection = QStringLiteral("/tmp/collection");
    const QString expectedDir = QDir(collection).filePath(QStringLiteral("Vendor X"));
    QCOMPARE(MibGroup::DirectoryFor(collection, QStringLiteral("Vendor X")),
             expectedDir);
    QCOMPARE(MibGroup::TargetFor(collection, QStringLiteral("Vendor X"),
                                 QStringLiteral("A-MIB.mib")),
             QDir(expectedDir).filePath(QStringLiteral("A-MIB.mib")));
}

void TestMibIndex::collectionRootAlwaysRecurses()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString root = dir.path();
    const QString collection = root + QStringLiteral("/mibs");
    QVERIFY(QDir(root).mkpath(QStringLiteral("mibs/enterprise")));
    const QString path = collection + QStringLiteral("/enterprise/ENT-MIB.my");
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly));
    QVERIFY(file.write(simpleModule) > 0);
    file.close();

    MibIndex index;
    index.Scan({collection}, false, collection);
    QCOMPARE(index.Entries().size(), 1);
    QCOMPARE(index.Entries().first().folder, QStringLiteral("enterprise"));
    QCOMPARE(index.Entries().first().root, collection);

    // Collection recursion is explicit; a plain non-recursive scan still
    // ignores the folder, so the global preference keeps its meaning for
    // every other search path.
    index.Scan({collection}, false);
    QVERIFY(index.Entries().isEmpty());
}

void TestMibIndex::loadOrderPutsDependenciesFirst()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString root = dir.path();

    const QByteArray base =
        "BASE-MIB DEFINITIONS ::= BEGIN\n"
        "\n"
        "IMPORTS\n"
        "    MODULE-IDENTITY\n"
        "        FROM SNMPv2-SMI;\n"
        "\n"
        "baseRoot OBJECT IDENTIFIER ::= { enterprises 999 }\n"
        "\n"
        "END\n";
    const QByteArray alarm =
        "ALARM-MIB DEFINITIONS ::= BEGIN\n"
        "\n"
        "IMPORTS\n"
        "    MODULE-IDENTITY\n"
        "        FROM SNMPv2-SMI\n"
        "    baseRoot\n"
        "        FROM BASE-MIB;\n"
        "\n"
        "alarmRoot OBJECT IDENTIFIER ::= { baseRoot 1 }\n"
        "\n"
        "END\n";

    QFile baseFile(root + QStringLiteral("/Base.mib"));
    QVERIFY(baseFile.open(QIODevice::WriteOnly));
    QVERIFY(baseFile.write(base) == base.size());
    baseFile.close();

    QFile alarmFile(root + QStringLiteral("/Alarm.mib"));
    QVERIFY(alarmFile.open(QIODevice::WriteOnly));
    QVERIFY(alarmFile.write(alarm) == alarm.size());
    alarmFile.close();

    MibIndex index;
    index.Scan({root}, true);

    const QStringList expected = {QStringLiteral("BASE-MIB"),
                                  QStringLiteral("ALARM-MIB")};
    QCOMPARE(index.LoadOrder({QStringLiteral("ALARM-MIB")}), expected);
    QCOMPARE(index.LoadOrder({QStringLiteral("ALARM-MIB"),
                              QStringLiteral("BASE-MIB")}), expected);
}

QTEST_MAIN(TestMibIndex)
#include "tst_mibindex.moc"
