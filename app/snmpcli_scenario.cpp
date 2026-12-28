// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snmpcli_internal.h"

#include "agentsimscenario.h"
#include "agentsimsendwire.h"
#include "agentsimresponder.h"
#include "agentsimresponderwire.h"
#include "engineid.h"
#include "netsnmp_runtime.h"
#include "recordingimport.h"
#include "snmpengine.h"
#include "syntaxnames.h"

#include <algorithm>
#include <QElapsedTimer>
#include <QFile>
#include <QHostAddress>
#include <QJsonArray>
#include <QJsonDocument>
#include <QObject>
#include <QRandomGenerator>
#include <QUdpSocket>
#include <cstdio>
#include <memory>
#include <QXmlStreamWriter>

// The deterministic scenario runner (`--cli simulate`): replays a JSON
// scenario against the engine as a varbind answering agent, records the
// exchange, and reports in text, JSON or JUnit form.
struct ScenarioPendingAnswer
{
    QByteArray bytes;
    qint64 dueMs = 0;
    QHostAddress address;
    quint16 port = 0;
};

struct ScenarioPendingInform
{
    struct snmp_session *session = nullptr;
    qint64 deadlineMs = 0;
    bool done = false;
    bool acked = false;
    bool failed = false;
};

void ScenarioInformEvent(void *magic, AgentSimWire::SendEvent event, int)
{
    ScenarioPendingInform *pending =
        static_cast<ScenarioPendingInform *>(magic);
    if (!pending)
        return;
    if (event == AgentSimWire::SendEvent::Acknowledged)
    {
        pending->acked = true;
        pending->done = true;
    }
    else if (event == AgentSimWire::SendEvent::TimedOut ||
             event == AgentSimWire::SendEvent::SendFailed ||
             event == AgentSimWire::SendEvent::Other)
    {
        pending->failed = true;
        pending->done = true;
    }
}

bool ScenarioVbSupported(int syntax)
{
    return syntax == SyntaxTags::Int32 ||
           syntax == SyntaxTags::Octets ||
           syntax == SyntaxTags::Oid ||
           syntax == SyntaxTags::TimeTicks ||
           syntax == SyntaxTags::Counter64;
}

bool ScenarioValuesEqual(const SnmpB::EngineVb &a, const SnmpB::EngineVb &b)
{
    if (a.syntax != b.syntax)
        return false;
    switch (a.syntax)
    {
    case SyntaxTags::Int32:
        return a.signedValue == b.signedValue;
    case SyntaxTags::Counter32:
    case SyntaxTags::Gauge32:
    case SyntaxTags::TimeTicks:
    case SyntaxTags::Counter64:
        return a.unsignedValue == b.unsignedValue;
    case SyntaxTags::Octets:
    case SyntaxTags::Opaque:
    case SyntaxTags::IpAddress:
    case SyntaxTags::Bits:
        return a.bytes == b.bytes;
    case SyntaxTags::Oid:
        return a.oidValue == b.oidValue;
    default:
        return a.printable == b.printable;
    }
}

bool BuildScenarioView(const AgentScenario::Scenario &scenario,
                       QVector<AgentSim::ViewEntry> *view, QString *error)
{
    QVector<AgentSim::ViewEntry> built = AgentSim::BuildView(scenario.tableRows);
    for (const AgentScenario::Override &item : scenario.overrides)
    {
        SnmpB::EngineVb vb;
        if (!BuildSetVb(item.oid, item.type, item.value, &vb, error))
            return false;
        if (!ScenarioVbSupported(vb.syntax))
            return (error ? (*error = QStringLiteral(
                                 "unsupported scenario override type: %1").arg(item.type),
                             false)
                          : false);
        const QVector<quint32> key = AgentSim::ParseOid(item.oid);
        if (key.isEmpty())
            return (error ? (*error = QStringLiteral("invalid OID: %1").arg(item.oid),
                             false)
                          : false);
        bool found = false;
        for (AgentSim::ViewEntry &entry : built)
        {
            if (entry.key == key)
            {
                vb.oid = item.oid;
                entry.value = vb;
                entry.writable = item.writable;
                found = true;
                break;
            }
        }
        if (!found)
        {
            AgentSim::ViewEntry entry;
            entry.oid = item.oid;
            entry.key = key;
            entry.value = vb;
            entry.value.oid = item.oid;
            entry.writable = item.writable;
            built.append(entry);
        }
    }
    std::sort(built.begin(), built.end(),
              [](const AgentSim::ViewEntry &a, const AgentSim::ViewEntry &b)
              { return a.key < b.key; });
    *view = built;
    return true;
}

bool WriteScenarioFile(const QString &path, const QByteArray &data,
                       QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate))
    {
        if (error)
            *error = QStringLiteral("could not write %1: %2")
                         .arg(path, file.errorString());
        return false;
    }
    if (file.write(data) != data.size())
    {
        if (error)
            *error = QStringLiteral("could not write %1: %2")
                         .arg(path, file.errorString());
        return false;
    }
    return true;
}

QByteArray ScenarioJUnit(const AgentScenario::Scenario &scenario,
                         const QStringList &failures, int requestCount,
                         int answered, int notificationsSent,
                         int informsAcked)
{
    QByteArray data;
    QXmlStreamWriter writer(&data);
    writer.writeStartDocument();
    writer.writeStartElement(QStringLiteral("testsuite"));
    writer.writeAttribute(QStringLiteral("name"), QStringLiteral("snmpb-simulate"));
    writer.writeAttribute(QStringLiteral("tests"), QStringLiteral("1"));
    writer.writeAttribute(QStringLiteral("failures"),
                          failures.isEmpty() ? QStringLiteral("0")
                                             : QStringLiteral("1"));
    writer.writeStartElement(QStringLiteral("testcase"));
    writer.writeAttribute(QStringLiteral("classname"), QStringLiteral("AgentSimulator"));
    writer.writeAttribute(QStringLiteral("name"), scenario.name);
    if (!failures.isEmpty())
    {
        writer.writeStartElement(QStringLiteral("failure"));
        writer.writeAttribute(QStringLiteral("message"), failures.join(QStringLiteral("; ")));
        writer.writeCharacters(QStringLiteral("requests=%1 answered=%2 traps=%3 informs=%4")
                                   .arg(requestCount).arg(answered)
                                   .arg(notificationsSent).arg(informsAcked));
        writer.writeEndElement();
    }
    writer.writeEndElement();
    writer.writeEndElement();
    writer.writeEndDocument();
    return data;
}

int RunScenarioCli(const CliOptions &opts)
{
    if (opts.file.isEmpty())
        return UsageError(QStringLiteral("--file is required for simulate"));

    QFile input(opts.file);
    if (!input.open(QIODevice::ReadOnly))
        return ErrorResult(opts, QStringLiteral("could not read %1: %2")
                                    .arg(opts.file, input.errorString()),
                           QStringLiteral("scenario"), 2);
    QJsonParseError parseError;
    const QJsonDocument doc = QJsonDocument::fromJson(input.readAll(), &parseError);
    if (doc.isNull() || !doc.isObject())
        return ErrorResult(opts, QStringLiteral("invalid scenario JSON: %1")
                                    .arg(parseError.errorString()),
                           QStringLiteral("scenario"), 2);
    AgentScenario::Scenario scenario;
    QString error;
    if (!AgentScenario::Parse(doc.object(), &scenario, &error))
        return ErrorResult(opts, error, QStringLiteral("scenario"), 2);
    if (!opts.recording.isEmpty())
    {
        QVector<RecordingImport::Value> recorded;
        if (!RecordingImport::LoadFile(opts.recording, &recorded, &error))
            return ErrorResult(opts, error, QStringLiteral("recording"), 2);
        QVector<AgentScenario::Override> combined;
        for (const RecordingImport::Value &value : recorded)
        {
            AgentScenario::Override override;
            override.oid = value.oid;
            override.type = value.type;
            override.value = value.value;
            combined.append(override);
        }
        combined += scenario.overrides;
        scenario.overrides = combined;
    }
    QVector<AgentSim::ViewEntry> view;
    if (!BuildScenarioView(scenario, &view, &error))
        return ErrorResult(opts, error, QStringLiteral("scenario"), 2);

    QUdpSocket socket;
    if (!socket.bind(QHostAddress(scenario.bind), quint16(scenario.port)))
        return ErrorResult(opts, QStringLiteral("could not bind %1:%2: %3")
                                    .arg(scenario.bind)
                                    .arg(scenario.port)
                                    .arg(socket.errorString()),
                           QStringLiteral("bind"), 1);
    const int boundPort = int(socket.localPort());
    NetSnmpRuntime::Init();

    QElapsedTimer clock;
    clock.start();
    QRandomGenerator rng(scenario.seed);
    QVector<bool> fired(scenario.notifications.size(), false);
    QVector<ScenarioPendingAnswer> pendingAnswers;
    QVector<ScenarioPendingInform *> informs;
    int requestCount = 0;
    int answeredCount = 0;
    int notificationsSent = 0;
    int notificationsFailed = 0;
    int notificationsDropped = 0;
    int informsAcked = 0;
    int informsFailed = 0;
    bool rebooted = false;
    qint64 rebootAtMs = -1;

    auto sendPendingAnswers = [&](qint64 elapsed) {
        for (int i = 0; i < pendingAnswers.size();)
        {
            if (pendingAnswers.at(i).dueMs <= elapsed)
            {
                const ScenarioPendingAnswer item = pendingAnswers.at(i);
                socket.writeDatagram(item.bytes, item.address, item.port);
                pendingAnswers.removeAt(i);
            }
            else
                ++i;
        }
    };

    auto finishInforms = [&](bool force) {
        for (int i = 0; i < informs.size();)
        {
            ScenarioPendingInform *pending = informs.at(i);
            const qint64 elapsed = clock.elapsed();
            if (pending->done || (force || elapsed >= pending->deadlineMs))
            {
                if (!pending->done)
                {
                    pending->failed = true;
                    pending->done = true;
                }
                if (pending->session)
                {
                    AgentSimWire::CloseSendSession(pending->session);
                    pending->session = nullptr;
                }
                if (pending->acked)
                    informsAcked++;
                else
                    informsFailed++;
                delete pending;
                informs.removeAt(i);
            }
            else
                ++i;
        }
    };

    auto fireNotification = [&](const AgentScenario::Notification &item,
                                qint64 elapsed) {
        AgentSim::NotificationSpec spec;
        const QString version = item.version.toLower();
        if (version == QLatin1String("1") || version == QLatin1String("v1"))
            spec.version = AgentSim::NotificationVersion::V1;
        else if (version == QLatin1String("3") || version == QLatin1String("v3"))
            spec.version = AgentSim::NotificationVersion::V3;
        else
            spec.version = AgentSim::NotificationVersion::V2c;
        if (spec.version == AgentSim::NotificationVersion::V1 && item.inform)
        {
            notificationsFailed++;
            return;
        }
        if (!AgentSim::ShouldSend(1, item.dropEvery))
        {
            notificationsDropped++;
            return;
        }
        spec.inform = item.inform;
        spec.host = item.host;
        spec.port = quint16(item.port);
        spec.community = item.community;
        spec.notifyOid = item.oid;
        spec.payload = item.varbinds;
        spec.enterprise = item.enterprise;
        spec.generic = item.generic;
        spec.specific = item.specific;
        spec.dropEveryNth = item.dropEvery;
        spec.timeoutSecs = item.timeout;
        spec.retries = item.retries;
        if (spec.version == AgentSim::NotificationVersion::V3)
        {
            const int authId = AuthId(item.auth);
            const int privId = PrivId(item.priv);
            const QString level = item.securityLevel.toLower();
            int securityLevel = 0;
            if (level.isEmpty())
                securityLevel = privId > 0 ? 2 : (authId > 0 ? 1 : 0);
            else if (level == QLatin1String("noauth") ||
                     level == QLatin1String("noauthnopriv"))
                securityLevel = 0;
            else if (level == QLatin1String("auth") ||
                     level == QLatin1String("authnopriv"))
                securityLevel = 1;
            else if (level == QLatin1String("priv") ||
                     level == QLatin1String("authpriv"))
                securityLevel = 2;
            if (item.user.isEmpty() || authId < 0 || privId < 0 ||
                (privId > 0 && authId == 0) ||
                (securityLevel >= 1 && authId == 0) ||
                (securityLevel >= 2 && privId == 0))
            {
                notificationsFailed++;
                return;
            }
            spec.securityName = item.user;
            spec.securityLevel = securityLevel + 1;
            spec.authProto = AuthProtoForCli(authId);
            spec.privProto = PrivProtoForCli(privId);
            spec.authPassphrase = item.authPass;
            spec.privPassphrase = item.privPass;
            if (!spec.inform)
            {
                // Traps are sender-authoritative; an INFORM is receiver-
                // authoritative and must run RFC 5343 discovery instead.
                spec.engineId = SnmpBEngineId::LoadOrCreate();
                spec.boots = 1;
                spec.seconds = 0;
            }
        }

        ScenarioPendingInform *pending = nullptr;
        QString sendError;
        struct snmp_session *session = nullptr;
        if (spec.inform)
        {
            pending = new ScenarioPendingInform();
            pending->deadlineMs = elapsed +
                qint64(item.timeout) * 1000 * (item.retries + 1) + 300;
            session = AgentSimWire::OpenSendSession(spec, pending,
                                                    ScenarioInformEvent,
                                                    &sendError);
        }
        else
        {
            session = AgentSimWire::OpenSendSession(spec, nullptr, nullptr,
                                                    &sendError);
        }
        if (!session)
        {
            delete pending;
            notificationsFailed++;
            return;
        }
        struct snmp_pdu *pdu = AgentSim::BuildPdu(spec, &sendError);
        if (!pdu || !AgentSimWire::SendPdu(session, pdu, &sendError))
        {
            AgentSimWire::CloseSendSession(session);
            delete pending;
            notificationsFailed++;
            return;
        }
        if (spec.inform)
        {
            pending->session = session;
            informs.append(pending);
        }
        else
        {
            AgentSimWire::CloseSendSession(session);
            notificationsSent++;
        }
    };

    while (true)
    {
        const qint64 elapsed = clock.elapsed();
        if (elapsed >= scenario.durationMs)
            break;

        if (!rebooted && scenario.faults.rebootAtMs > 0 &&
            elapsed >= scenario.faults.rebootAtMs)
        {
            rebooted = true;
            rebootAtMs = elapsed;
        }
        const quint64 nowCs = rebooted
            ? quint64((elapsed - rebootAtMs) / 10)
            : quint64(elapsed / 10);

        for (int i = 0; i < scenario.notifications.size(); i++)
        {
            if (!fired.at(i) && elapsed >= scenario.notifications.at(i).atMs)
            {
                fired[i] = true;
                fireNotification(scenario.notifications.at(i), elapsed);
            }
        }
        sendPendingAnswers(elapsed);
        NetSnmpRuntime::Pump();
        finishInforms(false);

        while (socket.hasPendingDatagrams())
        {
            QByteArray datagram;
            datagram.resize(int(socket.pendingDatagramSize()));
            QHostAddress sender;
            quint16 senderPort = 0;
            const qint64 size = socket.readDatagram(datagram.data(), datagram.size(),
                                                    &sender, &senderPort);
            if (size < 0)
                continue;
            datagram.resize(int(size));
            requestCount++;

            const bool outage = scenario.faults.outageMs > 0 &&
                elapsed >= scenario.faults.outageAtMs &&
                elapsed < scenario.faults.outageAtMs + scenario.faults.outageMs;
            const bool lost = scenario.faults.lossPercent > 0 &&
                rng.bounded(100) < scenario.faults.lossPercent;
            if (outage || lost)
                continue;

            QByteArray answer;
            QString log;
            bool answered = false;
            AgentSim::HookEvent hook = AgentSim::HookEvent::None;
            AgentSimResponderWire::HandleRequest(
                datagram, view, nowCs, scenario.bulkCap, scenario.community,
                scenario.faults.dropEvery, scenario.faults.truncate,
                requestCount, &answer, &log, &answered,
                AgentSimResponderWire::V3Context(), &hook,
                scenario.faults.errorStatus, scenario.faults.errorIndex);
            if (!answered || answer.isEmpty())
                continue;
            answeredCount++;
            int delay = 0;
            if (scenario.faults.delayMaxMs > 0)
            {
                delay = scenario.faults.delayMinMs;
                if (scenario.faults.delayMaxMs > scenario.faults.delayMinMs)
                    delay += rng.bounded(scenario.faults.delayMaxMs -
                                         scenario.faults.delayMinMs + 1);
            }
            if (delay > 0)
            {
                ScenarioPendingAnswer item;
                item.bytes = answer;
                item.dueMs = elapsed + delay;
                item.address = sender;
                item.port = senderPort;
                pendingAnswers.append(item);
            }
            else
                socket.writeDatagram(answer, sender, senderPort);
        }

        if (!socket.hasPendingDatagrams())
            socket.waitForReadyRead(10);
    }

    sendPendingAnswers(clock.elapsed());
    NetSnmpRuntime::Pump();
    finishInforms(true);

    QStringList failures;
    const int dropped = requestCount - answeredCount;
    const AgentScenario::Checks &checks = scenario.checks;
    if (requestCount < checks.minRequests)
        failures << QStringLiteral("requestCount %1 < %2")
                        .arg(requestCount).arg(checks.minRequests);
    if (checks.maxRequests >= 0 && requestCount > checks.maxRequests)
        failures << QStringLiteral("requestCount %1 > %2")
                        .arg(requestCount).arg(checks.maxRequests);
    if (answeredCount < checks.minAnswered)
        failures << QStringLiteral("answered %1 < %2")
                        .arg(answeredCount).arg(checks.minAnswered);
    if (checks.maxAnswered >= 0 && answeredCount > checks.maxAnswered)
        failures << QStringLiteral("answered %1 > %2")
                        .arg(answeredCount).arg(checks.maxAnswered);
    if (dropped < checks.minDropped)
        failures << QStringLiteral("dropped %1 < %2")
                        .arg(dropped).arg(checks.minDropped);
    if (notificationsSent < checks.minTrapsSent)
        failures << QStringLiteral("notificationsSent %1 < %2")
                        .arg(notificationsSent).arg(checks.minTrapsSent);
    if (informsAcked < checks.minInformsAcked)
        failures << QStringLiteral("informsAcked %1 < %2")
                        .arg(informsAcked).arg(checks.minInformsAcked);
    if (informsFailed < checks.minInformsFailed)
        failures << QStringLiteral("informsFailed %1 < %2")
                        .arg(informsFailed).arg(checks.minInformsFailed);
    if (checks.rebooted && !rebooted)
        failures << QStringLiteral("expected a reboot");

    for (const AgentScenario::Override &expected : checks.setValues)
    {
        SnmpB::EngineVb vb;
        QString valueError;
        if (!BuildSetVb(expected.oid, expected.type, expected.value, &vb,
                        &valueError))
        {
            failures << QStringLiteral("setValues %1: %2")
                            .arg(expected.oid, valueError);
            continue;
        }
        const QVector<quint32> key = AgentSim::ParseOid(expected.oid);
        const AgentSim::ViewEntry *match = nullptr;
        for (const AgentSim::ViewEntry &entry : view)
        {
            if (entry.key == key)
            {
                match = &entry;
                break;
            }
        }
        if (!match)
            failures << QStringLiteral("setValues %1: OID not found")
                            .arg(expected.oid);
        else if (!ScenarioValuesEqual(match->value, vb))
            failures << QStringLiteral("setValues %1: value differs")
                            .arg(expected.oid);
    }

    QJsonObject report;
    report.insert(QStringLiteral("command"), QStringLiteral("simulate"));
    report.insert(QStringLiteral("name"), scenario.name);
    report.insert(QStringLiteral("ok"), failures.isEmpty());
    report.insert(QStringLiteral("bind"), scenario.bind);
    report.insert(QStringLiteral("port"), boundPort);
    report.insert(QStringLiteral("durationMs"), clock.elapsed());
    report.insert(QStringLiteral("requestCount"), requestCount);
    report.insert(QStringLiteral("answered"), answeredCount);
    report.insert(QStringLiteral("dropped"), dropped);
    report.insert(QStringLiteral("notificationsSent"), notificationsSent);
    report.insert(QStringLiteral("notificationsFailed"), notificationsFailed);
    report.insert(QStringLiteral("notificationsDropped"), notificationsDropped);
    report.insert(QStringLiteral("informsAcked"), informsAcked);
    report.insert(QStringLiteral("informsFailed"), informsFailed);
    report.insert(QStringLiteral("rebooted"), rebooted);
    QJsonArray failureArray;
    for (const QString &failure : failures)
        failureArray.append(failure);
    report.insert(QStringLiteral("failures"), failureArray);

    if (!opts.report.isEmpty())
    {
        if (!WriteScenarioFile(opts.report,
                               QJsonDocument(report).toJson(QJsonDocument::Indented),
                               &error))
            return ErrorResult(opts, error, QStringLiteral("report"), 2);
    }
    if (!opts.junit.isEmpty())
    {
        if (!WriteScenarioFile(opts.junit,
                               ScenarioJUnit(scenario, failures, requestCount,
                                             answeredCount, notificationsSent,
                                             informsAcked),
                               &error))
            return ErrorResult(opts, error, QStringLiteral("junit"), 2);
    }

    if (opts.json)
        PrintJson(report);
    else
    {
        std::fprintf(stdout, "scenario: %s\n",
                     scenario.name.toUtf8().constData());
        std::fprintf(stdout, "ok: %s\n",
                     failures.isEmpty() ? "yes" : "no");
        std::fprintf(stdout, "requests=%d answered=%d dropped=%d "
                             "notificationsSent=%d informsAcked=%d "
                             "informsFailed=%d rebooted=%s\n",
                     requestCount, answeredCount, dropped,
                     notificationsSent, informsAcked, informsFailed,
                     rebooted ? "yes" : "no");
        for (const QString &failure : failures)
            std::fprintf(stderr, "snmpb: scenario check failed: %s\n",
                         failure.toUtf8().constData());
        std::fflush(stdout);
    }
    return failures.isEmpty() ? 0 : 1;
}
