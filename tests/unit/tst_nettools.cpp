// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include "nettools.h"

class TestNetTools : public QObject
{
    Q_OBJECT

private slots:
    void pingCommand();
    void tracerouteCommand();
};

void TestNetTools::pingCommand()
{
    const NetTools::Command command =
        NetTools::BuildPing(QStringLiteral("192.0.2.10"), 3, 2);
#if defined(Q_OS_WIN)
    QCOMPARE(command.program, QStringLiteral("ping"));
    QCOMPARE(command.arguments,
             QStringList({QStringLiteral("-n"), QStringLiteral("3"),
                          QStringLiteral("-w"), QStringLiteral("2000"),
                          QStringLiteral("192.0.2.10")}));
#elif defined(Q_OS_MACOS)
    QCOMPARE(command.program, QStringLiteral("ping"));
    QCOMPARE(command.arguments,
             QStringList({QStringLiteral("-c"), QStringLiteral("3"),
                          QStringLiteral("-W"), QStringLiteral("2000"),
                          QStringLiteral("192.0.2.10")}));
#else
    QCOMPARE(command.program, QStringLiteral("ping"));
    QCOMPARE(command.arguments,
             QStringList({QStringLiteral("-c"), QStringLiteral("3"),
                          QStringLiteral("-W"), QStringLiteral("2"),
                          QStringLiteral("192.0.2.10")}));
#endif
}

void TestNetTools::tracerouteCommand()
{
    const NetTools::Command command =
        NetTools::BuildTraceroute(QStringLiteral("192.0.2.10"), 12, 2);
#if defined(Q_OS_WIN)
    QCOMPARE(command.program, QStringLiteral("tracert"));
    QCOMPARE(command.arguments,
             QStringList({QStringLiteral("-h"), QStringLiteral("12"),
                          QStringLiteral("-w"), QStringLiteral("2000"),
                          QStringLiteral("192.0.2.10")}));
#else
    QCOMPARE(command.program, QStringLiteral("traceroute"));
    QCOMPARE(command.arguments,
             QStringList({QStringLiteral("-m"), QStringLiteral("12"),
                          QStringLiteral("-w"), QStringLiteral("2"),
                          QStringLiteral("192.0.2.10")}));
#endif
}

QTEST_MAIN(TestNetTools)
#include "tst_nettools.moc"
