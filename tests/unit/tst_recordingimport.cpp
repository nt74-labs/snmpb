// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include "recordingimport.h"

class TestRecordingImport : public QObject
{
    Q_OBJECT

private slots:
    void canonicalTypes();
    void parsesCsvExport();
    void parsesJsonExports();
    void rejectsBrokenInput();
};

void TestRecordingImport::canonicalTypes()
{
    QCOMPARE(RecordingImport::CanonicalType(QStringLiteral("OCTET STRING")),
             QStringLiteral("string"));
    QCOMPARE(RecordingImport::CanonicalType(QStringLiteral("Gauge32")),
             QStringLiteral("gauge32"));
    QCOMPARE(RecordingImport::CanonicalType(QStringLiteral("OBJECT IDENTIFIER")),
             QStringLiteral("oid"));
    QCOMPARE(RecordingImport::CanonicalType(QStringLiteral("TimeTicks")),
             QStringLiteral("timeticks"));
    QVERIFY(RecordingImport::CanonicalType(QStringLiteral("mystery")).isEmpty());
}

void TestRecordingImport::parsesCsvExport()
{
    const QByteArray csv =
        "\xEF\xBB\xBF"
        "#,Object,OID,Type,Status,Value,Value (raw)\r\n"
        "1,sysName.0,1.3.6.1.2.1.1.5.0,OCTET STRING,,router-a,726f757465722d61\r\n"
        "2,ifAdminStatus.1,1.3.6.1.2.1.2.2.1.7.1,INTEGER,,up (1),1\r\n"
        "3,missing.1,1.3.6.1.2.1.2.2.1.8.1,INTEGER,No Such Instance,\r\n"
        "4,quoted.0,1.3.6.1.2.1.1.6.0,OCTET STRING,,\"a, b\",\"612c2062\"\r\n";
    QVector<RecordingImport::Value> values;
    QString error;
    QVERIFY2(RecordingImport::ParseCsv(csv, &values, &error), qPrintable(error));
    QCOMPARE(values.size(), 3);
    QCOMPARE(values.at(0).oid, QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QCOMPARE(values.at(0).type, QStringLiteral("string"));
    QCOMPARE(values.at(0).value, QStringLiteral("router-a"));
    QCOMPARE(values.at(1).type, QStringLiteral("integer"));
    QCOMPARE(values.at(1).value, QStringLiteral("1"));
    QCOMPARE(values.at(2).value, QStringLiteral("a, b"));
}

void TestRecordingImport::parsesJsonExports()
{
    const QByteArray snapshot = R"json({
        "objects": [
            {"oid": "1.3.6.1.2.1.1.5.0", "type": "OCTET STRING", "value": "router-a", "raw": ""},
            {"oid": "1.3.6.1.2.1.1.3.0", "type": "TimeTicks", "value": "0", "raw": "0"}
        ]
    })json";
    QVector<RecordingImport::Value> values;
    QString error;
    QVERIFY2(RecordingImport::ParseJson(snapshot, &values, &error), qPrintable(error));
    QCOMPARE(values.size(), 2);
    QCOMPARE(values.at(0).type, QStringLiteral("string"));
    QCOMPARE(values.at(1).type, QStringLiteral("timeticks"));

    const QByteArray results = R"json({
        "results": [
            {"oid": "1.3.6.1.2.1.1.7.0", "type": "INTEGER", "value": "72", "raw": "72"}
        ]
    })json";
    QVERIFY2(RecordingImport::ParseJson(results, &values, &error), qPrintable(error));
    QCOMPARE(values.size(), 1);
    QCOMPARE(values.first().value, QStringLiteral("72"));
}

void TestRecordingImport::rejectsBrokenInput()
{
    QVector<RecordingImport::Value> values;
    QString error;
    QVERIFY(!RecordingImport::ParseCsv("A,B\n1,2\n", &values, &error));
    QVERIFY(!error.isEmpty());
    QVERIFY(!RecordingImport::ParseCsv(
                 "OID,Type,Value\n1.3.6.1.2.1.1.5.0,mystery,x\n",
                 &values, &error));
    QVERIFY(!RecordingImport::ParseJson("not json", &values, &error));
    QVERIFY(!RecordingImport::ParseJson("{}", &values, &error));
}

QTEST_MAIN(TestRecordingImport)
#include "tst_recordingimport.moc"
