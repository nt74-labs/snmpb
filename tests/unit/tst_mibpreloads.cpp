// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The first-run MIB skeleton, without the application around it: what a
// fresh install must load so the first walk answers in names, and what
// it must never do -- override a preload list the user has saved, even
// an empty one.

#include <QtTest>

#include <QSet>
#include <QSettings>
#include <QTemporaryDir>

#include "mibpreloads.h"
#include "qsettingsarray.h"

using SnmpBMibPreloads::ApplyFirstRunSeed;
using SnmpBMibPreloads::Skeleton;

class TestMibPreloads : public QObject
{
    Q_OBJECT

private slots:
    void skeletonMirrorsTheCoreListMinusBackendBuiltins();
    void nothingStoredSeedsTheSkeleton();
    void aStoredListIsNeverSeeded();
    void anExplicitlyEmptyListStaysEmpty();
    void theLegacyDefaultUpgradesToTheSkeleton();
};

void TestMibPreloads::skeletonMirrorsTheCoreListMinusBackendBuiltins()
{
    const QStringList skeleton = Skeleton();

    // Every entry distinct: a duplicated preload is a slow startup, not
    // a broken one, but the set is curated and stays exact.
    QCOMPARE(skeleton.size(), QSet<QString>(skeleton.cbegin(),
                                            skeleton.cend()).size());
    QCOMPARE(skeleton.size(), 20);

    // The skeleton IS mibs/CORE.list minus the modules the net-snmp
    // backend compiles in and minus Historic modules (see below).
    QVERIFY(skeleton.contains("IF-MIB"));
    QVERIFY(skeleton.contains("IP-MIB"));
    QVERIFY(skeleton.contains("TCP-MIB"));
    QVERIFY(skeleton.contains("UDP-MIB"));
    QVERIFY(skeleton.contains("BRIDGE-MIB"));
    QVERIFY(skeleton.contains("HOST-RESOURCES-MIB"));
    QVERIFY(skeleton.contains("ENTITY-MIB"));
    QVERIFY(skeleton.contains("NOTIFICATION-LOG-MIB"));
    QVERIFY(skeleton.contains("RMON-MIB"));
    QVERIFY(skeleton.contains("SNMP-PROXY-MIB"));
    QVERIFY(skeleton.contains("SNMP-COMMUNITY-MIB"));

    // And nothing the backend already carries.
    QVERIFY(!skeleton.contains("SNMPv2-SMI"));
    QVERIFY(!skeleton.contains("SNMPv2-TC"));
    QVERIFY(!skeleton.contains("SNMPv2-CONF"));
    QVERIFY(!skeleton.contains("SNMPv2-MIB"));
    QVERIFY(!skeleton.contains("RFC1155-SMI"));
    QVERIFY(!skeleton.contains("RFC1213-MIB"));
    QVERIFY(!skeleton.contains("RFC-1212"));
    QVERIFY(!skeleton.contains("RFC-1215"));
    QVERIFY(!skeleton.contains("SNMP-FRAMEWORK-MIB"));
    QVERIFY(!skeleton.contains("SNMP-MPD-MIB"));
    QVERIFY(!skeleton.contains("SNMP-USER-BASED-SM-MIB"));
    QVERIFY(!skeleton.contains("SNMP-VIEW-BASED-ACM-MIB"));
    QVERIFY(!skeleton.contains("SNMP-TARGET-MIB"));
    QVERIFY(!skeleton.contains("SNMP-NOTIFICATION-MIB"));
    QVERIFY(!skeleton.contains("IPV6-TC"));
    // RFC 8096 reclassified the IPv6-specific modules Historic:
    // bundled for legacy v6-only agents, never a first-run default.
    // The modern IP/TCP/UDP tables carry IPv6 via InetAddressType.
    QVERIFY(!skeleton.contains("IPV6-MIB"));
}

void TestMibPreloads::nothingStoredSeedsTheSkeleton()
{
    QTemporaryDir dir;
    QSettings settings(dir.filePath("test.ini"), QSettings::IniFormat);

    const QStringList seeded = ApplyFirstRunSeed(settings, QStringList());
    QCOMPARE(seeded, Skeleton());
}

void TestMibPreloads::aStoredListIsNeverSeeded()
{
    QTemporaryDir dir;
    QSettings settings(dir.filePath("test.ini"), QSettings::IniFormat);
    WriteStringArray(settings, "mibpreloads", "mib",
                     {"MY-OWN-MIB", "IF-MIB"});

    const QStringList stored{"MY-OWN-MIB", "IF-MIB"};
    const QStringList kept = ApplyFirstRunSeed(settings, stored);
    QCOMPARE(kept, stored);
}

void TestMibPreloads::anExplicitlyEmptyListStaysEmpty()
{
    QTemporaryDir dir;
    QSettings settings(dir.filePath("test.ini"), QSettings::IniFormat);
    // An empty array still records its size: the user removed every
    // preload, which is a choice, not an invitation to re-seed.
    WriteStringArray(settings, "mibpreloads", "mib", {});

    const QStringList kept = ApplyFirstRunSeed(settings, QStringList());
    QCOMPARE(kept, QStringList());
}

void TestMibPreloads::theLegacyDefaultUpgradesToTheSkeleton()
{
    QTemporaryDir dir;
    QSettings settings(dir.filePath("test.ini"), QSettings::IniFormat);
    // The pre-skeleton default: the original application, and 2.0 before
    // the skeleton, wrote exactly this list on every start. A stored copy
    // of it is an upgrade fingerprint, not a curated choice, so the seed
    // replaces it with the skeleton instead of letting it mask the set a
    // fresh install gets.
    WriteStringArray(settings, "mibpreloads", "mib",
                     SnmpBMibPreloads::LegacyDefault());
    QVERIFY(SnmpBMibPreloads::IsLegacyDefault(
        SnmpBMibPreloads::LegacyDefault()));

    const QStringList upgraded = ApplyFirstRunSeed(
        settings, SnmpBMibPreloads::LegacyDefault());
    QCOMPARE(upgraded, Skeleton());

    // One module more or less anywhere in it means the user touched the
    // list, and it stays untouched.
    QStringList curated = SnmpBMibPreloads::LegacyDefault();
    curated.removeFirst();
    const QStringList kept = ApplyFirstRunSeed(settings, curated);
    QCOMPARE(kept, curated);
}

QTEST_GUILESS_MAIN(TestMibPreloads)
#include "tst_mibpreloads.moc"
