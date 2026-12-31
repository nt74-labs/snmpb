// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Shared plumbing for the --cli command implementations. snmpcli.cpp owns
// option parsing, usage output, the dispatch and the query commands; the
// other command families live in their own translation units
// (snmpcli_scenario.cpp and friends). This header carries the option
// struct and the helpers every command family shares. It is internal to
// the application and is not installed.

#ifndef SNMPCLI_INTERNAL_H
#define SNMPCLI_INTERNAL_H

#include "tlsclient.h"
#include "agentsimsender.h"
#include "snmpengine.h"

#include <QJsonObject>
#include <QString>
#include <QStringList>

namespace SnmpB
{
struct EngineVb;
}

// One parsed --cli invocation. Filled by the option loop in RunSnmpCli;
// every command family reads it.
struct CliOptions
{
    QString command;
    QStringList oids;
    QStringList types;
    QStringList values;
    QString host;
    int port = 0;
    QString version = QStringLiteral("2c");
    QString community = QStringLiteral("public");
    int timeout = 1;
    int retries = 1;
    bool json = false;
    bool toEnd = false;
    int nonRepeaters = 0;
    int maxRepetitions = 10;
    QString user;
    QString auth;
    QString authPass;
    QString priv;
    QString privPass;
    QString securityLevel;
    QString context;
    QString transport = QStringLiteral("udp");
    TlsSettings tls;
    QStringList mibPaths;
    bool numeric = false;
    QString file;
    bool strict = false;
    bool syntax = false;
    QStringList varbinds;
    QString enterprise;
    int generic = 6;
    int specific = 0;
    QString report;
    QString junit;
    QString after;
    QString before;   // compare: first snapshot (--before, alias of --file)
    QString csv;
    QString html;
    QString recording;
    int count = 4;
    int maxHops = 30;
    QStringList hosts;
};

void PrintJson(const QJsonObject &object);
bool WriteScenarioFile(const QString &path, const QByteArray &data,
                       QString *error);
int ErrorResult(const CliOptions &opts, const QString &message,
                const QString &status = QString(), int code = 1);
int UsageError(const QString &message);
int AuthId(const QString &text);
int PrivId(const QString &text);
AgentSim::AuthProto AuthProtoForCli(int id);
AgentSim::PrivProto PrivProtoForCli(int id);
bool BuildSetVb(const QString &oid, const QString &type,
                const QString &value, SnmpB::EngineVb *vb,
                QString *error);

int RunScenarioCli(const CliOptions &opts);
int RunNotificationCli(const CliOptions &opts, SnmpB::EngineVersion version,
                       int authId, int privId, int securityLevel,
                       bool mibsLoaded);
QString ResolveCliOid(const QString &text, bool mibsLoaded);
int RunCompareCli(const CliOptions &opts);
int RunNetToolCli(const CliOptions &opts);
bool LoadCliMibs(const QStringList &paths, QString *error);
QString CliNameForOid(const QString &oid, bool mibsLoaded, bool numeric);
int RunVerifyMibCli(const CliOptions &opts);

#endif // SNMPCLI_INTERNAL_H
