// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include <QFile>
#include <QFileInfo>
#include <QJsonDocument>
#include <QJsonObject>
#include <QTemporaryDir>

#include "traphook.h"

class TestTrapHook : public QObject
{
    Q_OBJECT

private slots:
    void payloadIsCompactJsonWithNewline();
    void commandPartsKeepDirectArguments();
    void runsCommandWithJsonOnStdinAndEnvironment();
    void disabledHookRunsNothing();
    void disablingHookDropsQueuedNotifications();
    void delayedNotificationRunsAfterDelay();
    void delayedNotificationCanBeCancelled();
};

void TestTrapHook::payloadIsCompactJsonWithNewline()
{
    QJsonObject note;
    note.insert(QStringLiteral("notification_oid"),
                QStringLiteral("1.3.6.1.4.1.99999.1.1"));
    note.insert(QStringLiteral("message_type"), QStringLiteral("Trap(v2)"));

    const QByteArray payload = TrapHook::Payload(note);
    QVERIFY(payload.endsWith('\n'));
    QCOMPARE(QJsonDocument::fromJson(payload).object().value(
                 QStringLiteral("notification_oid")).toString(),
             QStringLiteral("1.3.6.1.4.1.99999.1.1"));
}

void TestTrapHook::commandPartsKeepDirectArguments()
{
    const QStringList parts =
        TrapHook::CommandParts(QStringLiteral("/usr/bin/msmtp -t \"a b\""));
    QCOMPARE(parts, QStringList({QStringLiteral("/usr/bin/msmtp"),
                                 QStringLiteral("-t"),
                                 QStringLiteral("a b")}));
}

void TestTrapHook::runsCommandWithJsonOnStdinAndEnvironment()
{
#ifdef Q_OS_WIN
    QSKIP("shell script fixture is POSIX-only", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString script = dir.filePath(QStringLiteral("hook.sh"));
    const QString payload = dir.filePath(QStringLiteral("payload.json"));
    const QString envout = dir.filePath(QStringLiteral("env.txt"));
    const QString oidout = dir.filePath(QStringLiteral("oid.txt"));

    QFile file(script);
    QVERIFY(file.open(QIODevice::WriteOnly));
    QVERIFY(file.write("#!/bin/sh\n"
                       "cat > \"$1\"\n"
                       "printf '%s\\n' \"$SNMPB_NOTIFICATION_OID\" > \"$2\"\n"
                       "printf '%s\\n' \"$SNMPB_NOTIFICATION_SOURCE\" > \"$3\"\n") > 0);
    file.close();
    QVERIFY(QFile::setPermissions(script, QFileDevice::ReadOwner |
                                              QFileDevice::WriteOwner |
                                              QFileDevice::ExeOwner));

    TrapHook hook;
    hook.SetEnabled(true);
    hook.SetCommand(QStringLiteral("/bin/sh %1 %2 %3 %4")
                        .arg(script, payload, oidout, envout));

    QJsonObject note;
    note.insert(QStringLiteral("notification_oid"),
                QStringLiteral("1.3.6.1.4.1.99999.1.1"));
    note.insert(QStringLiteral("message_type"), QStringLiteral("Trap(v2)"));
    note.insert(QStringLiteral("agent_address"), QStringLiteral("127.0.0.1"));
    note.insert(QStringLiteral("version"), QStringLiteral("SNMPv2c"));
    note.insert(QStringLiteral("sequence"), 7);

    hook.Notify(note);
    QTRY_VERIFY_WITH_TIMEOUT(QFileInfo::exists(payload) &&
                                 QFileInfo::exists(oidout) &&
                                 QFileInfo::exists(envout),
                             5000);

    QFile in(payload);
    QVERIFY(in.open(QIODevice::ReadOnly));
    const QJsonObject got = QJsonDocument::fromJson(in.readAll()).object();
    QCOMPARE(got.value(QStringLiteral("notification_oid")).toString(),
             QStringLiteral("1.3.6.1.4.1.99999.1.1"));
    QCOMPARE(got.value(QStringLiteral("sequence")).toInt(), 7);

    QFile oid(oidout);
    QVERIFY(oid.open(QIODevice::ReadOnly));
    QCOMPARE(QString::fromUtf8(oid.readAll()).trimmed(),
             QStringLiteral("1.3.6.1.4.1.99999.1.1"));
    QFile envFile(envout);
    QVERIFY(envFile.open(QIODevice::ReadOnly));
    QCOMPARE(QString::fromUtf8(envFile.readAll()).trimmed(),
             QStringLiteral("127.0.0.1"));
#endif
}

void TestTrapHook::disabledHookRunsNothing()
{
#ifdef Q_OS_WIN
    QSKIP("shell script fixture is POSIX-only", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString marker = dir.filePath(QStringLiteral("ran"));
    TrapHook hook;
    hook.SetEnabled(false);
    hook.SetCommand(QStringLiteral("/bin/sh -c \"touch %1\"").arg(marker));
    hook.Notify(QJsonObject());
    QTest::qWait(250);
    QVERIFY(!QFileInfo::exists(marker));
#endif
}

void TestTrapHook::disablingHookDropsQueuedNotifications()
{
#ifdef Q_OS_WIN
    QSKIP("shell script fixture is POSIX-only", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString script = dir.filePath(QStringLiteral("slow.sh"));
    const QString marker = dir.filePath(QStringLiteral("runs.txt"));
    QFile file(script);
    QVERIFY(file.open(QIODevice::WriteOnly));
    QVERIFY(file.write("#!/bin/sh\n"
                       "printf 'run\\n' >> \"$1\"\n"
                       "sleep 1\n") > 0);
    file.close();
    QVERIFY(QFile::setPermissions(script, QFileDevice::ReadOwner |
                                              QFileDevice::WriteOwner |
                                              QFileDevice::ExeOwner));

    TrapHook hook;
    hook.SetEnabled(true);
    hook.SetCommand(QStringLiteral("/bin/sh %1 %2").arg(script, marker));
    hook.Notify(QJsonObject());
    hook.Notify(QJsonObject());
    QTRY_VERIFY_WITH_TIMEOUT(QFileInfo::exists(marker), 1000);

    hook.SetEnabled(false);
    QTest::qWait(1500);

    QFile runs(marker);
    QVERIFY(runs.open(QIODevice::ReadOnly));
    QCOMPARE(runs.readAll().count('\n'), 1);
#endif
}

void TestTrapHook::delayedNotificationRunsAfterDelay()
{
#ifdef Q_OS_WIN
    QSKIP("shell script fixture is POSIX-only", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString script = dir.filePath(QStringLiteral("delay.sh"));
    const QString marker = dir.filePath(QStringLiteral("ran"));
    QFile file(script);
    QVERIFY(file.open(QIODevice::WriteOnly));
    QVERIFY(file.write("#!/bin/sh\ntouch \"$1\"\n") > 0);
    file.close();
    QVERIFY(QFile::setPermissions(script, QFileDevice::ReadOwner |
                                              QFileDevice::WriteOwner |
                                              QFileDevice::ExeOwner));
    TrapHook hook;
    hook.SetEnabled(true);
    hook.SetCommand(QStringLiteral("/bin/sh %1 %2").arg(script, marker));
    QJsonObject note;
    note.insert(QStringLiteral("sequence"), 3);
    hook.Notify(note, 250);
    QVERIFY(!QFileInfo::exists(marker));
    QTRY_VERIFY_WITH_TIMEOUT(QFileInfo::exists(marker), 2000);
#endif
}

void TestTrapHook::delayedNotificationCanBeCancelled()
{
#ifdef Q_OS_WIN
    QSKIP("shell script fixture is POSIX-only", );
#else
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString script = dir.filePath(QStringLiteral("cancel.sh"));
    const QString marker = dir.filePath(QStringLiteral("ran"));
    QFile file(script);
    QVERIFY(file.open(QIODevice::WriteOnly));
    QVERIFY(file.write("#!/bin/sh\ntouch \"$1\"\n") > 0);
    file.close();
    QVERIFY(QFile::setPermissions(script, QFileDevice::ReadOwner |
                                              QFileDevice::WriteOwner |
                                              QFileDevice::ExeOwner));
    TrapHook hook;
    hook.SetEnabled(true);
    hook.SetCommand(QStringLiteral("/bin/sh %1 %2").arg(script, marker));
    QJsonObject ack;
    ack.insert(QStringLiteral("sequence"), 7);
    ack.insert(QStringLiteral("agent_address"), QStringLiteral("192.0.2.10"));
    hook.Notify(ack, 500);
    QCOMPARE(hook.PendingCount(), 1);
    hook.CancelSequence(7);
    QCOMPARE(hook.PendingCount(), 0);
    QJsonObject clearing;
    clearing.insert(QStringLiteral("sequence"), 8);
    clearing.insert(QStringLiteral("agent_address"), QStringLiteral("192.0.2.11"));
    hook.Notify(clearing, 500);
    QCOMPARE(hook.CancelMatching([](const QJsonObject &note) {
        return note.value(QStringLiteral("agent_address")).toString() ==
               QStringLiteral("192.0.2.11");
    }), 1);
    QCOMPARE(hook.PendingCount(), 0);
    QTest::qWait(700);
    QVERIFY(!QFileInfo::exists(marker));
#endif
}

QTEST_GUILESS_MAIN(TestTrapHook)
#include "tst_traphook.moc"
