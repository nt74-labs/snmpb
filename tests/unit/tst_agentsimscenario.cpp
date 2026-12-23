// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QJsonDocument>
#include <QJsonObject>
#include <QJsonParseError>
#include <QtTest>

#include "agentsimscenario.h"

class TestAgentSimScenario : public QObject
{
    Q_OBJECT

private slots:
    void defaults();
    void parsesScenario();
    void rejectsInvalid();
};

static QJsonObject ParseObject(const QByteArray &json)
{
    QJsonParseError error;
    const QJsonDocument document = QJsonDocument::fromJson(json, &error);
    Q_ASSERT(error.error == QJsonParseError::NoError);
    return document.object();
}

void TestAgentSimScenario::defaults()
{
    AgentScenario::Scenario scenario;
    QString error;
    QVERIFY(AgentScenario::Parse(QJsonObject(), &scenario, &error));
    QCOMPARE(scenario.name, QStringLiteral("scenario"));
    QCOMPARE(scenario.durationMs, 1000);
    QCOMPARE(scenario.port, 1161);
    QCOMPARE(scenario.tableRows, 2);
    QCOMPARE(scenario.community, QStringLiteral("public"));
    QCOMPARE(scenario.checks.minRequests, 0);
    QVERIFY(scenario.notifications.isEmpty());
}

void TestAgentSimScenario::parsesScenario()
{
    const QJsonObject root = ParseObject(R"json({
        "name": "smoke",
        "durationMs": 1500,
        "seed": 42,
        "bind": "127.0.0.1",
        "port": 1165,
        "overrides": [
            {"oid": "1.3.6.1.2.1.1.5.0", "type": "string", "value": "sim", "writable": true}
        ],
        "faults": {"dropEvery": 2, "lossPercent": 10, "delayMinMs": 5, "delayMaxMs": 10},
        "notifications": [
            {"atMs": 100, "port": 1166, "version": "2c", "inform": true,
             "oid": "1.3.6.1.6.3.1.1.5.1",
             "varbinds": [{"oid": "1.3.6.1.2.1.1.5.0", "type": "string", "value": "x"}]}
        ],
        "checks": {"minRequests": 1, "minInformsAcked": 1, "rebooted": true,
                   "setValues": [{"oid": "1.3.6.1.2.1.1.5.0", "type": "string", "value": "sim"}]}
    })json");
    AgentScenario::Scenario scenario;
    QString error;
    QVERIFY(AgentScenario::Parse(root, &scenario, &error));
    QCOMPARE(scenario.name, QStringLiteral("smoke"));
    QCOMPARE(scenario.durationMs, 1500);
    QCOMPARE(scenario.seed, quint32(42));
    QCOMPARE(scenario.overrides.size(), 1);
    QVERIFY(scenario.overrides.first().writable);
    QCOMPARE(scenario.faults.dropEvery, 2);
    QCOMPARE(scenario.faults.lossPercent, 10);
    QCOMPARE(scenario.notifications.size(), 1);
    QVERIFY(scenario.notifications.first().inform);
    QCOMPARE(scenario.notifications.first().varbinds.size(), 1);
    QCOMPARE(scenario.notifications.first().varbinds.first().type, 's');
    QCOMPARE(scenario.checks.minRequests, 1);
    QCOMPARE(scenario.checks.minInformsAcked, 1);
    QVERIFY(scenario.checks.rebooted);
    QCOMPARE(scenario.checks.setValues.size(), 1);
}

void TestAgentSimScenario::rejectsInvalid()
{
    AgentScenario::Scenario scenario;
    QString error;
    QVERIFY(!AgentScenario::Parse(ParseObject(R"json({"durationMs": -1})json"),
                                  &scenario, &error));
    QVERIFY(!error.isEmpty());
    QVERIFY(!AgentScenario::Parse(ParseObject(R"json({"faults": {"lossPercent": 101}})json"),
                                  &scenario, &error));
    QVERIFY(!AgentScenario::Parse(ParseObject(R"json({"faults": {"delayMinMs": 10, "delayMaxMs": 5}})json"),
                                  &scenario, &error));
    QVERIFY(!AgentScenario::Parse(ParseObject(R"json({"notifications": [{"version": "4"}]})json"),
                                  &scenario, &error));
    QVERIFY(!AgentScenario::Parse(ParseObject(R"json({"checks": {"minRequests": 2, "maxRequests": 1}})json"),
                                  &scenario, &error));
}

QTEST_MAIN(TestAgentSimScenario)
#include "tst_agentsimscenario.moc"
