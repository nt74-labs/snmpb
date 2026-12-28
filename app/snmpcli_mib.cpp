// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snmpcli_internal.h"

#include "mibbackend.h"
#include "mibindex.h"
#include "valueparser.h"

#include <QDir>
#include <QDirIterator>
#include <QFile>
#include <QFileInfo>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QStringList>
#include <cstdio>

// The MIB side of the CLI: search-path expansion for net-snmp, index
// loading, symbolic OID resolution and naming, and the verify-mib
// command.
// net-snmp registers search paths one directory at a time and never
// descends into subdirectories, so --mib-path pointing at a collection
// root (the packaged mibs/ directory with the ietf and iana packs
// inside it) resolved none of its modules. Expand every path with its
// subdirectories; the MIB index scan already recurses on its own.
QStringList ExpandMibPathsForNetSnmp(const QStringList &paths)
{
    QStringList expanded;
    for (const QString &path : paths)
    {
        if (!expanded.contains(path))
            expanded << path;
        QDirIterator it(path,
                        QDir::Dirs | QDir::NoDotAndDotDot | QDir::NoSymLinks,
                        QDirIterator::Subdirectories);
        while (it.hasNext())
        {
            const QString dir = QDir::cleanPath(it.next());
            if (!expanded.contains(dir))
                expanded << dir;
        }
    }
    return expanded;
}

bool LoadCliMibs(const QStringList &paths, QString *error)
{
    if (paths.isEmpty())
        return true;
    MibBackend *mib = Mib();
    if (!mib->Init(ExpandMibPathsForNetSnmp(paths)))
    {
        *error = QStringLiteral("could not initialise the MIB compiler");
        return false;
    }
    mib->SetErrorHandler({});
    MibIndex index;
    index.Scan(paths, true);
    const QStringList modules = index.LoadOrder(index.ModuleNames());
    for (const QString &module : modules)
    {
        const MibIndexEntry *entry = index.Entry(module);
        if (entry && entry->isValid())
            mib->LoadModule(module);
    }
    return true;
}
QString ResolveCliOid(const QString &text, bool mibsLoaded)
{
    const QString trimmed = text.trimmed();
    if (trimmed.isEmpty())
        return QString();
    if (SnmpBValueParser::ValidateOid(trimmed).isEmpty())
        return trimmed;
    if (mibsLoaded)
    {
        if (const MibNodeInfo *node = Mib()->NodeByName(trimmed))
            return node->OidString();
        // Accept the usual name.instance form (sysDescr.0, ifDescr.1) and
        // append the numeric suffix to the resolved node OID.
        const int dot = trimmed.indexOf(QLatin1Char('.'));
        if (dot > 0)
        {
            const QString base = trimmed.left(dot);
            const QString suffix = trimmed.mid(dot + 1);
            bool numeric = !suffix.isEmpty() &&
                           !suffix.startsWith(QLatin1Char('.')) &&
                           !suffix.endsWith(QLatin1Char('.'));
            for (const QChar c : suffix)
                if (!c.isDigit() && c != QLatin1Char('.'))
                    numeric = false;
            if (numeric)
            {
                if (const MibNodeInfo *node = Mib()->NodeByName(base))
                    return node->OidString() + QLatin1Char('.') + suffix;
            }
        }
    }
    return QString();
}
QString CliNameForOid(const QString &oid, bool mibsLoaded, bool numeric)
{
    if (!mibsLoaded || numeric)
        return QString();
    return MibLabelForOid(oid);
}
int RunVerifyMibCli(const CliOptions &opts)
{
    if (opts.file.isEmpty())
        return UsageError(QStringLiteral("--file is required for verify-mib"));

    QJsonArray diagnostics;
    MibBackend *mib = Mib();
    bool fatal = false;
    mib->SetErrorHandler([&diagnostics, &fatal](const MibError &error) {
        diagnostics.append(QJsonObject{
            {"path", error.path}, {"line", error.line},
            {"severity", error.severity}, {"message", error.message},
            {"tag", error.tag}});
        if (error.severity <= 3)
            fatal = true;
    });
    mib->SetErrorLevel((opts.strict || opts.syntax) ? MibErrorLevel::All
                                                    : MibErrorLevel::Errors);

    QStringList paths = opts.mibPaths;
    if (paths.isEmpty())
        paths << QFileInfo(opts.file).absolutePath();
    QString module;
    if (mib->Init(ExpandMibPathsForNetSnmp(paths)))
        module = mib->LoadModule(QFileInfo(opts.file).absoluteFilePath());
    mib->SetErrorHandler({});

    const bool ok = !module.isEmpty() && !fatal;
    if (opts.json)
    {
        QJsonObject root;
        root.insert(QStringLiteral("command"), QStringLiteral("verify-mib"));
        root.insert(QStringLiteral("file"), opts.file);
        root.insert(QStringLiteral("module"), module);
        root.insert(QStringLiteral("ok"), ok);
        root.insert(QStringLiteral("diagnostics"), diagnostics);
        PrintJson(root);
    }
    else
    {
        for (const QJsonValue &entry : diagnostics)
        {
            const QJsonObject item = entry.toObject();
            std::fprintf(stdout, "%s:%d: %s\n",
                         item.value(QStringLiteral("path")).toString()
                             .toUtf8().constData(),
                         item.value(QStringLiteral("line")).toInt(),
                         item.value(QStringLiteral("message")).toString()
                             .toUtf8().constData());
        }
        std::fprintf(stdout, "%s\n", module.isEmpty()
                         ? "module: (not parsed)"
                         : module.toUtf8().constData());
    }
    return ok ? 0 : 1;
}
