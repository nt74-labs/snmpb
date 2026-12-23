// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// Deterministic agent-simulator scenario: a small JSON description of a
// virtual device, its fault knobs, scheduled notifications and checks.
// The wire runner lives in the CLI; this unit is widget-free and only
// parses/validates the JSON so the schema can be tested without sockets.

#ifndef AGENTSIMSCENARIO_H
#define AGENTSIMSCENARIO_H

#include <QJsonObject>
#include <QString>
#include <QVector>

#include "agentsimsender.h"

namespace AgentScenario
{

struct Override
{
    QString oid;
    QString type;
    QString value;
    bool writable = false;
};

struct Faults
{
    int dropEvery = 0;
    bool truncate = false;
    int lossPercent = 0;
    int delayMinMs = 0;
    int delayMaxMs = 0;
    int outageAtMs = 0;
    int outageMs = 0;
    int errorStatus = 0;
    int errorIndex = 0;
    int rebootAtMs = 0;
};

struct Notification
{
    int atMs = 0;
    QString host = QStringLiteral("127.0.0.1");
    int port = 162;
    QString version = QStringLiteral("2c");
    QString community = QStringLiteral("public");
    bool inform = false;
    QString oid = QStringLiteral("1.3.6.1.6.3.1.1.5.1");
    QVector<AgentSim::Varbind> varbinds;
    int dropEvery = 0;
    int timeout = 1;
    int retries = 0;
    QString user;
    QString auth;
    QString authPass;
    QString priv;
    QString privPass;
    QString securityLevel;
    QString enterprise;
    int generic = 6;
    int specific = 0;
};

struct Checks
{
    int minRequests = 0;
    int maxRequests = -1;
    int minAnswered = 0;
    int maxAnswered = -1;
    int minDropped = 0;
    int minTrapsSent = 0;
    int minInformsAcked = 0;
    int minInformsFailed = 0;
    bool rebooted = false;
    QVector<Override> setValues;
};

struct Scenario
{
    QString name = QStringLiteral("scenario");
    int durationMs = 1000;
    quint32 seed = 1;
    QString bind = QStringLiteral("127.0.0.1");
    int port = 1161;
    QString community = QStringLiteral("public");
    int tableRows = 2;
    int bulkCap = 100;
    QVector<Override> overrides;
    Faults faults;
    QVector<Notification> notifications;
    Checks checks;
};

bool Parse(const QJsonObject &root, Scenario *scenario, QString *error);

}  // namespace AgentScenario

#endif  // AGENTSIMSCENARIO_H
