// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Notification command hook: runs a user-configured program, without a shell,
// when a trap or INFORM arrives. The notification JSON is written to stdin;
// a short fixed set of fields is also exported as environment variables.

#ifndef TRAPHOOK_H
#define TRAPHOOK_H

#include <functional>

#include <QByteArray>
#include <QJsonObject>
#include <QList>
#include <QObject>
#include <QProcess>
#include <QString>
#include <QStringList>

class QTimer;

class TrapHook : public QObject
{
    Q_OBJECT

public:
    explicit TrapHook(QObject *parent = nullptr);
    ~TrapHook() override;

    void SetEnabled(bool enabled);
    void SetCommand(const QString &command);
    bool IsEnabled() const { return Enabled; }
    QString Command() const { return CommandLine; }

    // delayMs defers the command; an acknowledged notification or a
    // clearing arrival can cancel it before it runs.
    void Notify(const QJsonObject &notification, int delayMs = 0);
    void CancelSequence(int sequence);
    int CancelMatching(const std::function<bool(const QJsonObject &)> &predicate);

    // Bounded queue: one process at a time and a minimum interval so a trap
    // storm cannot spawn a process per packet without bound.
    int PendingCount() const { return Pending.size(); }
    int DroppedCount() const { return Dropped; }

    static QByteArray Payload(const QJsonObject &notification);
    static QStringList CommandParts(const QString &command);

signals:
    void Diagnostic(const QString &message);

private slots:
    void StartNext();
    void ProcessFinished(int exitCode, QProcess::ExitStatus status);
    void ProcessError(QProcess::ProcessError error);

private:
    struct PendingItem
    {
        QJsonObject notification;
        qint64 dueMs = 0;
    };

    void FinishCurrent();
    void ScheduleNext();
    void LogDiagnostic(const QString &message);

    static constexpr int kMaxPending = 16;
    static constexpr int kMinIntervalMs = 100;
    static constexpr int kTimeoutMs = 10000;

    bool Enabled = false;
    QString CommandLine;
    QList<PendingItem> Pending;
    QProcess *Process = nullptr;
    QTimer *Throttle = nullptr;
    QTimer *DelayTimer = nullptr;
    int Dropped = 0;
    bool DropLogged = false;
    bool Running = false;
};

#endif // TRAPHOOK_H
