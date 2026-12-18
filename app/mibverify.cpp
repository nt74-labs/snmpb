// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "mibverify.h"

#include <QCoreApplication>
#include <QFile>
#include <QFileInfo>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QProcess>
#include <cstdio>

int RunMibVerifier(const QString &file, const QStringList &paths)
{
    MibBackend *mib = Mib();
    QJsonArray diagnostics;
    mib->SetErrorHandler([&diagnostics](const MibError &error) {
        diagnostics.append(QJsonObject{
            {"path", error.path}, {"line", error.line}, {"severity", error.severity},
            {"message", error.message}, {"tag", error.tag}});
    });
    mib->SetErrorLevel(MibErrorLevel::All);
    QString module;
    if (mib->Init(paths))
        module = mib->LoadModule(QFileInfo(file).absoluteFilePath());
    mib->SetErrorHandler({});

    const QByteArray result = QJsonDocument(QJsonObject{
        {"module", module}, {"diagnostics", diagnostics}}).toJson(QJsonDocument::Compact);
    QFile output;
    return output.open(stdout, QIODevice::WriteOnly) &&
           output.write(result) == result.size() && output.flush() ? 0 : 1;
}

void VerifyMibFile(const QString &executable, const QString &file,
                   const QStringList &paths, const MibBackend::ErrorHandler &report)
{
    QProcess worker;
    worker.start(executable, QStringList{QLatin1String(MibVerifyOption), file} + paths);
    if (!worker.waitForFinished(30000))
    {
        // A verifier that hangs must not freeze the editor forever.
        worker.kill();
        worker.waitForFinished(2000);
    }
    if (worker.exitStatus() != QProcess::NormalExit ||
        worker.exitCode() != 0)
    {
        const QString message = QCoreApplication::translate("MibEditor",
            "The MIB verifier could not complete its check.");
        report({file, 0, 0, message, {}});
        return;
    }

    const QJsonObject result = QJsonDocument::fromJson(worker.readAllStandardOutput()).object();
    if (!result.value("diagnostics").isArray() || !result.value("module").isString())
    {
        const QString message = QCoreApplication::translate("MibEditor",
            "The MIB verifier returned an unreadable result.");
        report({file, 0, 0, message, {}});
        return;
    }
    for (const auto &entry : result.value("diagnostics").toArray())
    {
        const QJsonObject item = entry.toObject();
        report({item.value("path").toString(), item.value("line").toInt(),
                item.value("severity").toInt(), item.value("message").toString(),
                item.value("tag").toString()});
    }
    if (result.value("module").toString().isEmpty())
    {
        const QString message = QCoreApplication::translate("MibEditor",
            "The MIB compiler produced no module from this file.");
        report({file, 0, 0, message, {}});
    }
}
