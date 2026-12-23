// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include "devicesnapshot.h"

class TestDeviceSnapshot : public QObject
{
    Q_OBJECT

private slots:
    void jsonRoundTrip();
    void comparesChanges();
    void reportsCsvAndHtml();
    void rejectsInvalidJson();
};

static DeviceSnapshot::Entry Entry(const QString &oid, const QString &value)
{
    DeviceSnapshot::Entry entry;
    entry.oid = oid;
    entry.type = QStringLiteral("OCTET STRING");
    entry.value = value;
    entry.raw = value.toUtf8().toHex();
    return entry;
}

void TestDeviceSnapshot::jsonRoundTrip()
{
    DeviceSnapshot::Snapshot snapshot;
    snapshot.agent = QStringLiteral("127.0.0.1/1161");
    snapshot.createdAt = QStringLiteral("2026-12-23T12:00:00Z");
    snapshot.objects = {Entry(QStringLiteral("1.3.6.1.2.1.1.5.0"),
                              QStringLiteral("router-a"))};
    const QJsonObject root = DeviceSnapshot::ToJson(snapshot);
    DeviceSnapshot::Snapshot parsed;
    QString error;
    QVERIFY2(DeviceSnapshot::FromJson(root, &parsed, &error),
             qPrintable(error));
    QCOMPARE(parsed.agent, snapshot.agent);
    QCOMPARE(parsed.createdAt, snapshot.createdAt);
    QCOMPARE(parsed.objects.size(), 1);
    QCOMPARE(parsed.objects.first().oid, QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QCOMPARE(parsed.objects.first().value, QStringLiteral("router-a"));
}

void TestDeviceSnapshot::comparesChanges()
{
    DeviceSnapshot::Snapshot before;
    before.agent = QStringLiteral("a");
    before.objects = {
        Entry(QStringLiteral("1.3.6.1.2.1.1.1.0"), QStringLiteral("same")),
        Entry(QStringLiteral("1.3.6.1.2.1.1.5.0"), QStringLiteral("old")),
        Entry(QStringLiteral("1.3.6.1.2.1.1.6.0"), QStringLiteral("gone"))
    };
    DeviceSnapshot::Snapshot after;
    after.agent = QStringLiteral("b");
    after.objects = {
        Entry(QStringLiteral("1.3.6.1.2.1.1.1.0"), QStringLiteral("same")),
        Entry(QStringLiteral("1.3.6.1.2.1.1.5.0"), QStringLiteral("new")),
        Entry(QStringLiteral("1.3.6.1.2.1.1.7.0"), QStringLiteral("added"))
    };
    const QVector<DeviceSnapshot::Diff> diff =
        DeviceSnapshot::Compare(before, after);
    QCOMPARE(diff.size(), 4);
    QCOMPARE(diff.at(0).change, DeviceSnapshot::Change::Unchanged);
    QCOMPARE(diff.at(1).change, DeviceSnapshot::Change::Changed);
    QCOMPARE(diff.at(1).before.value, QStringLiteral("old"));
    QCOMPARE(diff.at(1).after.value, QStringLiteral("new"));
    QCOMPARE(diff.at(2).change, DeviceSnapshot::Change::Removed);
    QCOMPARE(diff.at(3).change, DeviceSnapshot::Change::Added);

    const QJsonObject report = DeviceSnapshot::DiffToJson(before, after, diff);
    QCOMPARE(report.value(QStringLiteral("added")).toInt(), 1);
    QCOMPARE(report.value(QStringLiteral("removed")).toInt(), 1);
    QCOMPARE(report.value(QStringLiteral("changed")).toInt(), 1);
    QCOMPARE(report.value(QStringLiteral("unchanged")).toInt(), 1);
}

void TestDeviceSnapshot::reportsCsvAndHtml()
{
    DeviceSnapshot::Snapshot before;
    before.agent = QStringLiteral("a");
    before.objects = {Entry(QStringLiteral("1.3.6.1.2.1.1.5.0"),
                            QStringLiteral("old"))};
    DeviceSnapshot::Snapshot after = before;
    after.agent = QStringLiteral("b");
    after.objects = {Entry(QStringLiteral("1.3.6.1.2.1.1.5.0"),
                           QStringLiteral("new"))};
    const QVector<DeviceSnapshot::Diff> diff =
        DeviceSnapshot::Compare(before, after);
    const QByteArray csv = DeviceSnapshot::ToCsv(diff);
    QVERIFY(csv.contains("OID,Change,Type,Value,Raw"));
    QVERIFY(csv.contains("1.3.6.1.2.1.1.5.0,changed"));
    QVERIFY(csv.contains("old"));
    QVERIFY(csv.contains("new"));
    const QByteArray html = DeviceSnapshot::ToHtml(before, after, diff);
    QVERIFY(html.contains("class=\"changed\""));
    QVERIFY(html.contains("old"));
    QVERIFY(html.contains("new"));
}

void TestDeviceSnapshot::rejectsInvalidJson()
{
    DeviceSnapshot::Snapshot snapshot;
    QString error;
    QVERIFY(!DeviceSnapshot::FromJson(QJsonObject(), &snapshot, &error));
    QVERIFY(!error.isEmpty());
    QJsonObject root = DeviceSnapshot::ToJson(snapshot);
    root.insert(QStringLiteral("objects"), QStringLiteral("nope"));
    QVERIFY(!DeviceSnapshot::FromJson(root, &snapshot, &error));
}

QTEST_MAIN(TestDeviceSnapshot)
#include "tst_devicesnapshot.moc"
