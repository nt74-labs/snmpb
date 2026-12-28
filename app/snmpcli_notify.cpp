// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snmpcli_internal.h"

#include "agentsimsendwire.h"
#include "agentsimsender.h"
#include "engineid.h"
#include "netsnmp_runtime.h"
#include "snmpengine.h"

#include <QCoreApplication>
#include <QElapsedTimer>
#include <QEventLoop>
#include <QJsonArray>
#include <QJsonObject>
#include <QStringList>
#include <QThread>
#include <cstdio>

// The notification commands (`--cli trap` and `--cli inform`): payload
// varbind parsing, the sender-side engine set-up, and the INFORM
// acknowledge wait.
bool ParseVarbind(const QString &spec, bool mibsLoaded,
                  AgentSim::Varbind *out, QString *error)
{
    const int eq = spec.indexOf(QLatin1Char('='));
    const int colon = spec.indexOf(QLatin1Char(':'), eq + 1);
    if (eq <= 0 || colon <= eq + 1 || colon + 1 >= spec.size())
    {
        *error = QStringLiteral("varbind %1 is not OID=type:value").arg(spec);
        return false;
    }
    const QString oid = ResolveCliOid(spec.left(eq), mibsLoaded);
    if (oid.isEmpty())
    {
        *error = QStringLiteral("unknown varbind OID: %1").arg(spec.left(eq));
        return false;
    }
    const QString type = spec.mid(eq + 1, colon - eq - 1).trimmed();
    if (type.size() != 1)
    {
        *error = QStringLiteral("invalid varbind type in %1").arg(spec);
        return false;
    }
    out->oid = oid;
    out->type = type.at(0).toLatin1();
    out->value = spec.mid(colon + 1);
    return true;
}

struct InformWait
{
    bool done = false;
    AgentSimWire::SendEvent event = AgentSimWire::SendEvent::Other;
};

void InformEvent(void *magic, AgentSimWire::SendEvent event, int)
{
    auto *wait = static_cast<InformWait *>(magic);
    if (wait)
    {
        wait->done = true;
        wait->event = event;
    }
}

int RunNotificationCli(const CliOptions &opts, SnmpB::EngineVersion version,
                       int authId, int privId, int securityLevel,
                       bool mibsLoaded)
{
    AgentSim::NotificationSpec spec;
    spec.version = version == SnmpB::EngineVersion::V1
                       ? AgentSim::NotificationVersion::V1
                   : version == SnmpB::EngineVersion::V2c
                       ? AgentSim::NotificationVersion::V2c
                       : AgentSim::NotificationVersion::V3;
    spec.inform = opts.command == QLatin1String("inform");
    spec.host = opts.host;
    spec.port = static_cast<unsigned short>(opts.port);
    if (spec.version == AgentSim::NotificationVersion::V3)
    {
        spec.securityName = opts.user;
        spec.securityLevel = securityLevel + 1;
        spec.authProto = AuthProtoForCli(authId);
        spec.privProto = PrivProtoForCli(privId);
        spec.authPassphrase = opts.authPass;
        spec.privPassphrase = opts.privPass;
        if (!spec.inform)
        {
            // Traps are sender-authoritative; an INFORM is receiver-
            // authoritative and must run RFC 5343 discovery instead.
            spec.engineId = SnmpBEngineId::LoadOrCreate();
            spec.boots = 1;
            spec.seconds = 0;
        }
    }
    else
        spec.community = opts.community;

    spec.notifyOid = opts.oids.first();
    spec.generic = opts.generic;
    spec.specific = opts.specific;
    if (!opts.enterprise.trimmed().isEmpty())
    {
        const QString enterprise = ResolveCliOid(opts.enterprise, mibsLoaded);
        if (enterprise.isEmpty())
            return UsageError(QStringLiteral("unknown enterprise OID: %1")
                                  .arg(opts.enterprise));
        spec.enterprise = enterprise;
    }
    spec.timeoutSecs = opts.timeout;
    spec.retries = opts.retries;

    for (const QString &raw : opts.varbinds)
    {
        AgentSim::Varbind vb;
        QString error;
        if (!ParseVarbind(raw, mibsLoaded, &vb, &error))
            return UsageError(error);
        spec.payload.append(vb);
    }

    InformWait wait;
    QString error;
    struct snmp_session *session = AgentSimWire::OpenSendSession(
        spec, &wait, &InformEvent, &error);
    if (!session)
        return ErrorResult(opts, error, QStringLiteral("open"));

    struct snmp_pdu *pdu = AgentSim::BuildPdu(spec, &error);
    if (!pdu)
    {
        AgentSimWire::CloseSendSession(session);
        return ErrorResult(opts, error, QStringLiteral("build"));
    }
    if (!AgentSimWire::SendPdu(session, pdu, &error))
    {
        AgentSimWire::CloseSendSession(session);
        return ErrorResult(opts, error, QStringLiteral("send"));
    }

    if (opts.command == QLatin1String("trap"))
    {
        AgentSimWire::CloseSendSession(session);
        if (opts.json)
        {
            QJsonObject root;
            root.insert(QStringLiteral("command"), QStringLiteral("trap"));
            root.insert(QStringLiteral("oid"), opts.oids.first());
            root.insert(QStringLiteral("status"), QStringLiteral("sent"));
            PrintJson(root);
        }
        else
            std::fprintf(stdout, "sent trap to %s:%d\n",
                         opts.host.toUtf8().constData(), opts.port);
        return 0;
    }

    const int limit = (opts.timeout + 1) * (opts.retries + 1) * 1000 + 1000;
    QElapsedTimer timer;
    timer.start();
    while (!wait.done && timer.elapsed() < limit)
    {
        NetSnmpRuntime::Pump();
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        QThread::msleep(10);
    }
    AgentSimWire::CloseSendSession(session);

    if (!wait.done ||
        wait.event != AgentSimWire::SendEvent::Acknowledged)
    {
        const QString status =
            wait.event == AgentSimWire::SendEvent::TimedOut
                ? QStringLiteral("timeout")
                : QStringLiteral("no-ack");
        return ErrorResult(opts,
                           QStringLiteral("inform was not acknowledged"),
                           status);
    }

    if (opts.json)
    {
        QJsonObject root;
        root.insert(QStringLiteral("command"), QStringLiteral("inform"));
        root.insert(QStringLiteral("oid"), opts.oids.first());
        root.insert(QStringLiteral("status"), QStringLiteral("acknowledged"));
        PrintJson(root);
    }
    else
        std::fprintf(stdout, "inform acknowledged by %s:%d\n",
                     opts.host.toUtf8().constData(), opts.port);
    return 0;
}
