// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snmpcli_internal.h"

#include "netaddress.h"
#include "nettools.h"

#include <QJsonDocument>
#include <QJsonObject>
#include <QProcess>
#include <QStringList>
#include <cstdio>

// The system-tool wrappers (`--cli ping` and `--cli traceroute`): the
// process plumbing plus one JSON document per --json run, whatever the
// platform tool does.
int RunNetToolCli(const CliOptions &opts)
{
    const QString host = opts.host.trimmed();
    const QString hostError = NetAddress::DescribeProblem(host, true);
    if (!hostError.isEmpty())
        return UsageError(hostError);

    const NetTools::Command command =
        opts.command == QLatin1String("ping")
            ? NetTools::BuildPing(host, opts.count, opts.timeout)
            : NetTools::BuildTraceroute(host, opts.maxHops, opts.timeout);

    QProcess process;
    process.setProcessChannelMode(QProcess::MergedChannels);
    process.start(command.program, command.arguments);
    if (!process.waitForStarted(5000))
        return ErrorResult(opts, QStringLiteral("could not start %1: %2")
                                    .arg(command.program, process.errorString()),
                           QStringLiteral("nettools"), 1);

    const int waitMs = qMax(10000, opts.timeout * 1000 *
                                        (opts.command == QLatin1String("ping")
                                             ? opts.count + 2
                                             : opts.maxHops + 2));
    const bool finished = process.waitForFinished(waitMs);
    if (!finished)
    {
        process.kill();
        process.waitForFinished(1000);
    }
    const QByteArray output = process.readAll();
    if (opts.json)
    {
        QJsonObject root;
        root.insert(QStringLiteral("command"), opts.command);
        root.insert(QStringLiteral("host"), host);
        root.insert(QStringLiteral("exitCode"), process.exitCode());
        root.insert(QStringLiteral("timedOut"), !finished);
        root.insert(QStringLiteral("output"),
                    QString::fromLocal8Bit(output));
        PrintJson(root);
    }
    else
    {
        std::fwrite(output.constData(), 1, size_t(output.size()), stdout);
        std::fflush(stdout);
    }
    if (!finished)
    {
        // The JSON document above already carries timedOut=true; a second
        // error object here would hand one-document-per-run consumers two
        // documents on the same stdout.
        if (!opts.json)
            std::fprintf(stderr, "snmpb: command timed out\n");
        return 1;
    }
    return process.exitStatus() == QProcess::NormalExit &&
           process.exitCode() == 0 ? 0 : 1;
}
