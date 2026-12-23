// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "nettools.h"

namespace NetTools
{

Command BuildPing(const QString &host, int count, int timeoutSeconds)
{
    Command command;
#if defined(Q_OS_WIN)
    command.program = QStringLiteral("ping");
    command.arguments = {
        QStringLiteral("-n"), QString::number(count),
        QStringLiteral("-w"), QString::number(timeoutSeconds * 1000),
        host
    };
#elif defined(Q_OS_MACOS)
    command.program = QStringLiteral("ping");
    command.arguments = {
        QStringLiteral("-c"), QString::number(count),
        QStringLiteral("-W"), QString::number(timeoutSeconds * 1000),
        host
    };
#else
    command.program = QStringLiteral("ping");
    command.arguments = {
        QStringLiteral("-c"), QString::number(count),
        QStringLiteral("-W"), QString::number(timeoutSeconds),
        host
    };
#endif
    return command;
}

Command BuildTraceroute(const QString &host, int maxHops, int timeoutSeconds)
{
    Command command;
#if defined(Q_OS_WIN)
    command.program = QStringLiteral("tracert");
    command.arguments = {
        QStringLiteral("-h"), QString::number(maxHops),
        QStringLiteral("-w"), QString::number(timeoutSeconds * 1000),
        host
    };
#else
    command.program = QStringLiteral("traceroute");
    command.arguments = {
        QStringLiteral("-m"), QString::number(maxHops),
        QStringLiteral("-w"), QString::number(timeoutSeconds),
        host
    };
#endif
    return command;
}

}  // namespace NetTools
