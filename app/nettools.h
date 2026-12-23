// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// System ping/traceroute command builders. The CLI and a future GUI
// wrapper run these through QProcess without a shell.

#ifndef NETTOOLS_H
#define NETTOOLS_H

#include <QString>
#include <QStringList>

namespace NetTools
{

struct Command
{
    QString program;
    QStringList arguments;
};

Command BuildPing(const QString &host, int count, int timeoutSeconds);
Command BuildTraceroute(const QString &host, int maxHops, int timeoutSeconds);

}  // namespace NetTools

#endif  // NETTOOLS_H
