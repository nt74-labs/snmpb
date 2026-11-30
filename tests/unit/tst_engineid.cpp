// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The per-installation SNMPv3 engine identity, without the application
// around it: a fresh settings store gets a generated 32-octet value
// that is then stable, two installations never share a suffix, and a
// pre-seeded valid value -- whatever wrote it -- is honored as-is.

#include <QtTest>

#include <QSettings>
#include <QTemporaryDir>

#include "engineid.h"

using SnmpBEngineId::LoadOrCreate;

class TestEngineId : public QObject
{
    Q_OBJECT

private slots:
    void generatedOnceIsStableAndWellFormed()
    {
        QTemporaryDir dir;
        QSettings settings(dir.path() + "/engine.ini", QSettings::IniFormat);
        const QByteArray first = LoadOrCreate(settings);

        QCOMPARE(first.size(), SnmpBEngineId::TotalLength);
        QCOMPARE(static_cast<unsigned char>(first[0]), 0xFF);
        QCOMPARE(static_cast<unsigned char>(first[1]), 0x78);
        QCOMPARE(static_cast<unsigned char>(first[2]), 0x00);
        QCOMPARE(static_cast<unsigned char>(first[3]), 0x00);

        // The generated value must also be the stored value, and a
        // second load must return exactly the same identity.
        const QString stored = settings.value("engineid").toString();
        QCOMPARE(QByteArray::fromHex(stored.toLatin1()), first);

        QSettings reRead(dir.path() + "/engine.ini", QSettings::IniFormat);
        QCOMPARE(LoadOrCreate(reRead), first);
    }

    void twoInstallationsDiffer()
    {
        QTemporaryDir a, b;
        QSettings sa(a.path() + "/engine.ini", QSettings::IniFormat);
        QSettings sb(b.path() + "/engine.ini", QSettings::IniFormat);
        const QByteArray first = LoadOrCreate(sa);
        const QByteArray second = LoadOrCreate(sb);

        QCOMPARE(first.size(), second.size());
        QVERIFY(first != second);
    }

    void preseededValidValueIsHonored()
    {
        QTemporaryDir dir;
        QSettings settings(dir.path() + "/engine.ini", QSettings::IniFormat);
        const QByteArray mine = QByteArray::fromHex("0102030405");
        settings.setValue("engineid", QString::fromLatin1(mine.toHex()));

        QCOMPARE(LoadOrCreate(settings), mine);
    }

    void storedGarbageIsRegenerated()
    {
        QTemporaryDir dir;
        QSettings settings(dir.path() + "/engine.ini", QSettings::IniFormat);
        // Below the RFC's five-octet minimum: not a usable identity.
        settings.setValue("engineid", QString("0102"));

        const QByteArray fresh = LoadOrCreate(settings);
        QCOMPARE(fresh.size(), SnmpBEngineId::TotalLength);
        const QString stored = settings.value("engineid").toString();
        QCOMPARE(QByteArray::fromHex(stored.toLatin1()), fresh);
    }
};

QTEST_MAIN(TestEngineId)
#include "tst_engineid.moc"
