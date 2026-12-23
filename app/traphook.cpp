// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "traphook.h"

#include <QDateTime>
#include <QJsonDocument>
#include <QProcessEnvironment>
#include <QTimer>

#include <climits>

TrapHook::TrapHook(QObject *parent)
    : QObject(parent)
{
    // ponytail: one process at a time, 16 queued, 100 ms between starts.
    // Batch delivery or a configurable rate belongs here if notification
    // volumes ever justify it.
    Throttle = new QTimer(this);
    Throttle->setSingleShot(true);
    Throttle->setInterval(kMinIntervalMs);
    connect(Throttle, &QTimer::timeout, this, &TrapHook::StartNext);

    DelayTimer = new QTimer(this);
    DelayTimer->setSingleShot(true);
    connect(DelayTimer, &QTimer::timeout, this, &TrapHook::ScheduleNext);
}

TrapHook::~TrapHook()
{
    if (Process) {
        Process->disconnect(this);
        if (Process->state() != QProcess::NotRunning) {
            Process->kill();
            Process->waitForFinished(1000);
        }
        delete Process;
        Process = nullptr;
    }
}

void TrapHook::SetEnabled(bool enabled)
{
    Enabled = enabled;
    if (!Enabled) {
        Pending.clear();
        Throttle->stop();
        DelayTimer->stop();
    }
}

void TrapHook::SetCommand(const QString &command)
{
    CommandLine = command.trimmed();
}

QByteArray TrapHook::Payload(const QJsonObject &notification)
{
    return QJsonDocument(notification).toJson(QJsonDocument::Compact) +
           QByteArrayLiteral("\n");
}

QStringList TrapHook::CommandParts(const QString &command)
{
    return QProcess::splitCommand(command.trimmed());
}

void TrapHook::Notify(const QJsonObject &notification, int delayMs)
{
    if (!Enabled || CommandLine.isEmpty())
        return;

    if (Pending.size() >= kMaxPending) {
        ++Dropped;
        if (!DropLogged) {
            DropLogged = true;
            emit Diagnostic(
                tr("Notification command queue is full; further "
                   "notifications are dropped."));
        }
        return;
    }

    PendingItem item;
    item.notification = notification;
    item.dueMs = QDateTime::currentMSecsSinceEpoch() + qMax(0, delayMs);
    Pending.append(item);
    ScheduleNext();
}

void TrapHook::CancelSequence(int sequence)
{
    for (int i = Pending.size() - 1; i >= 0; --i) {
        if (Pending.at(i).notification.value(QStringLiteral("sequence"))
                .toInt() == sequence)
            Pending.removeAt(i);
    }
    if (Pending.isEmpty())
        DelayTimer->stop();
}

int TrapHook::CancelMatching(
    const std::function<bool(const QJsonObject &)> &predicate)
{
    int cancelled = 0;
    for (int i = Pending.size() - 1; i >= 0; --i) {
        if (predicate(Pending.at(i).notification)) {
            Pending.removeAt(i);
            ++cancelled;
        }
    }
    if (Pending.isEmpty())
        DelayTimer->stop();
    return cancelled;
}

void TrapHook::StartNext()
{
    if (!Enabled || Running || Pending.isEmpty())
        return;

    const qint64 now = QDateTime::currentMSecsSinceEpoch();
    int best = -1;
    qint64 earliest = LLONG_MAX;
    for (int i = 0; i < Pending.size(); ++i) {
        if (Pending.at(i).dueMs < earliest) {
            earliest = Pending.at(i).dueMs;
            best = i;
        }
    }
    if (best < 0)
        return;
    if (earliest > now) {
        DelayTimer->start(int(qMin<qint64>(earliest - now, INT_MAX)));
        return;
    }

    const QJsonObject notification = Pending.takeAt(best).notification;
    const QStringList parts = CommandParts(CommandLine);
    if (parts.isEmpty()) {
        emit Diagnostic(tr("Notification command is empty or invalid."));
        ScheduleNext();
        return;
    }

    const QString program = parts.first();
    QStringList arguments = parts.mid(1);

    Process = new QProcess(this);
    connect(Process, qOverload<int, QProcess::ExitStatus>(&QProcess::finished),
            this, &TrapHook::ProcessFinished);
    connect(Process, &QProcess::errorOccurred,
            this, &TrapHook::ProcessError);

    QProcessEnvironment env = QProcessEnvironment::systemEnvironment();
    env.insert(QStringLiteral("SNMPB_NOTIFICATION_TYPE"),
               notification.value(QStringLiteral("message_type")).toString());
    env.insert(QStringLiteral("SNMPB_NOTIFICATION_OID"),
               notification.value(QStringLiteral("notification_oid")).toString());
    env.insert(QStringLiteral("SNMPB_NOTIFICATION_SOURCE"),
               notification.value(QStringLiteral("agent_address")).toString());
    env.insert(QStringLiteral("SNMPB_NOTIFICATION_VERSION"),
               notification.value(QStringLiteral("version")).toString());
    env.insert(QStringLiteral("SNMPB_NOTIFICATION_SEQUENCE"),
               QJsonValue(notification.value(QStringLiteral("sequence")))
                   .toVariant().toString());
    Process->setProcessEnvironment(env);

    QProcess *started = Process;
    QTimer::singleShot(kTimeoutMs, started, [this, started]() {
        if (started->state() != QProcess::NotRunning) {
            emit Diagnostic(
                tr("Notification command timed out after %1 ms.")
                    .arg(kTimeoutMs));
            started->kill();
        }
    });

    Running = true;
    Process->setProgram(program);
    Process->setArguments(arguments);
    const QByteArray payload = Payload(notification);
    QProcess *startedProcess = Process;
    connect(startedProcess, &QProcess::started, startedProcess,
            [startedProcess, payload]() {
        startedProcess->write(payload);
        startedProcess->closeWriteChannel();
    });
    Process->start();
}

void TrapHook::ProcessFinished(int exitCode, QProcess::ExitStatus status)
{
    if (!Process)
        return;

    QProcess *finished = Process;
    if (status == QProcess::CrashExit)
        emit Diagnostic(tr("Notification command crashed."));
    else if (exitCode != 0)
        emit Diagnostic(
            tr("Notification command exited with status %1.").arg(exitCode));

    Process = nullptr;
    finished->deleteLater();
    FinishCurrent();
}

void TrapHook::ProcessError(QProcess::ProcessError error)
{
    if (!Process)
        return;

    if (error == QProcess::FailedToStart) {
        emit Diagnostic(
            tr("Could not start notification command: %1")
                .arg(Process->errorString()));
        QProcess *failed = Process;
        Process = nullptr;
        failed->deleteLater();
        FinishCurrent();
    }
}

void TrapHook::FinishCurrent()
{
    Running = false;
    ScheduleNext();
}

void TrapHook::ScheduleNext()
{
    if (!Enabled || Running || Pending.isEmpty())
        return;

    const qint64 now = QDateTime::currentMSecsSinceEpoch();
    qint64 earliest = LLONG_MAX;
    for (const PendingItem &item : Pending)
        earliest = qMin(earliest, item.dueMs);
    if (earliest > now) {
        DelayTimer->start(int(qMin<qint64>(earliest - now, INT_MAX)));
        return;
    }
    if (!Throttle->isActive())
        Throttle->start();
}

void TrapHook::LogDiagnostic(const QString &message)
{
    emit Diagnostic(message);
}
