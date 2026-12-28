// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snmpcli.h"

#include "bulkwalk.h"
#include "snmpengine.h"
#include "agentsimsender.h"
#include "agentsimsendwire.h"
#include "engineid.h"
#include "mibbackend.h"
#include "mibindex.h"
#include "valueparser.h"
#include "netsnmp_runtime.h"
#include "syntaxnames.h"
#include "agentsimresponder.h"
#include "agentsimresponderwire.h"
#include "agentsimscenario.h"
#include "devicesnapshot.h"
#include "recordingimport.h"
#include "nettools.h"
#include "netaddress.h"

#include <algorithm>
#include <QDateTime>
#include <QProcess>
#include <QDir>
#include <QDirIterator>
#include <QFile>
#include <QMap>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QStringList>
#include <QTemporaryFile>
#include <QTextStream>
#include <QCoreApplication>
#include <QElapsedTimer>
#include <QFileInfo>
#include <QThread>
#include <QEventLoop>
#include <cstdio>
#include <QEventLoop>
#include <QHostAddress>
#include <QRandomGenerator>
#include <QUdpSocket>
#include <QXmlStreamWriter>
#include <cstdio>
#include <memory>

namespace {

struct CliOptions
{
    QString command;
    QStringList oids;
    QStringList types;
    QStringList values;
    QString host;
    int port = 0;
    QString version = QStringLiteral("2c");
    QString community = QStringLiteral("public");
    int timeout = 1;
    int retries = 1;
    bool json = false;
    bool toEnd = false;
    int nonRepeaters = 0;
    int maxRepetitions = 10;
    QString user;
    QString auth;
    QString authPass;
    QString priv;
    QString privPass;
    QString securityLevel;
    QString context;
    QString transport = QStringLiteral("udp");
    TlsSettings tls;
    QStringList mibPaths;
    bool numeric = false;
    QString file;
    bool strict = false;
    bool syntax = false;
    QStringList varbinds;
    QString enterprise;
    int generic = 6;
    int specific = 0;
    QString report;
    QString junit;
    QString after;
    QString csv;
    QString html;
    QString recording;
    int count = 4;
    int maxHops = 30;
    QStringList hosts;
};

struct Value
{
    QString oid;
    QString type;
    QString value;
    QString raw;
    QString name;
};

void PrintJson(const QJsonObject &object);
int ErrorResult(const CliOptions &opts, const QString &message,
                const QString &status = QString(), int code = 1);
int UsageError(const QString &message);

void Usage(FILE *out)
{
    std::fprintf(out,
        "Usage: snmpb --cli <command> --host <host> --oid <oid> [options]\n"
        "\n"
        "Commands:\n"
        "  get      read one or more OIDs\n"
        "  getnext  read the next OID for each --oid\n"
        "  getbulk  read a GETBULK range\n"
        "  set      change one or more object values\n"
        "  trap     send an unconfirmed notification\n"
        "  inform   send a confirmed notification and wait for its ACK\n"
        "  verify-mib  parse one MIB file and report diagnostics\n"
        "  simulate    run a deterministic agent-simulator scenario\n"
        "  snapshot    collect the standard groups into a JSON snapshot\n"
        "  compare     compare two snapshot files with CSV/HTML output\n"
        "  ping        run the system ping for --host\n"
        "  traceroute  run the system traceroute for --host\n"
        "  walk     bounded subtree walk (use --to-end for the full MIB)\n"
        "  subtree  alias of walk (same bounded subtree walk)\n"
        "  help     show this text\n"
        "\n"
        "Transport and security:\n"
        "  --host <host>             agent address (repeatable for get/getnext/getbulk/set/walk)\n"
        "  --port <port>             UDP/TCP port (default 161; 162 for traps)\n"
        "  --version <1|2c|3>        SNMP version (default 2c)\n"
        "  --community <name>        v1/v2c community (default public)\n"
        "  --timeout <seconds>       request timeout (default 1)\n"
        "  --retries <count>         retries (default 1)\n"
        "  --transport <udp|tcp|tls> transport (default udp)\n"
        "  --user <name>             SNMPv3 USM user\n"
        "  --auth <md5|sha1|sha224|sha256|sha384|sha512|none>\n"
        "  --auth-pass <pass>        SNMPv3 authentication passphrase\n"
        "  --priv <des|aes128|aes192|aes256|none>\n"
        "  --priv-pass <pass>        SNMPv3 privacy passphrase\n"
        "  --security-level <noauth|auth|priv>\n"
        "  --context <name>          SNMPv3 context name\n"
        "  --tls-cert <file>         TLS certificate (transport tls)\n"
        "  --tls-key <file>          TLS private key (default: in cert)\n"
        "  --tls-passphrase <pass>   TLS key passphrase\n"
        "  --tls-ca <file|dir>       TLS trust store\n"
        "  --tls-security-name <name> TLS tmSecurityName\n"
        "  --tls-identity <name>     expected server identity\n"
        "  --tls-pin <sha256>        pinned server certificate fingerprint\n"
        "  --tls-min-version <12|13> minimum TLS version\n"
        "\n"
        "Output and walk:\n"
        "  --oid <oid>               repeatable for get/getnext/getbulk\n"
        "  --json                    JSON output (one object on stdout)\n"
        "  --to-end                  walk past the initial subtree\n"
        "  --type <type>             SET value type (integer, string, oid, ipaddress,\n"
        "                            counter32, gauge32, timeticks, counter64, bits)\n"
        "  --value <value>           SET value (repeat with --oid/--type)\n"
        "  --non-repeaters <n>       GETBULK non-repeaters (default 0)\n"
        "  --max-repetitions <n>     GETBULK and walk page size (default 10)\n"
        "  --numeric                 keep OIDs numeric (omit resolved names)\n"
        "  --mib-path <dir>          load MIBs from a directory (repeatable)\n"
        "  --varbind <oid=type:val>  notification payload binding (repeatable)\n"
        "  --enterprise <oid>        v1 trap enterprise OID\n"
        "  --generic <n>             v1 generic trap type (default 6)\n"
        "  --specific <n>            v1 specific trap code (default 0)\n"
        "  --file <path>             MIB file (verify-mib) or scenario JSON (simulate)\n"
        "  --report <path>           simulate: write JSON report\n"
        "  --junit <path>            simulate: write JUnit XML report\n"
        "  --after <path>            compare: second snapshot JSON\n"
        "  --csv <path>              compare: write CSV report\n"
        "  --html <path>             compare: write HTML report\n"
        "  --recording <path>        simulate: import CSV or JSON walk/table export\n"
        "  --count <n>               ping: packet count (default 4)\n"
        "  --max-hops <n>            traceroute: maximum hops (default 30)\n"
        "  --strict                  verify-mib: report all warnings; errors fail\n"
        "  --lenient                 verify-mib: only errors fail (default)\n"
        "  --syntax                  verify-mib: include syntax/info diagnostics\n"
        "\n"
        "Exit codes: 0 success, 1 SNMP/transport error, 2 usage error.\n");
}

QString RawValue(const SnmpB::EngineVb &vb)
{
    switch (vb.syntax)
    {
    case SyntaxTags::Int32:
        return QString::number(vb.signedValue);
    case SyntaxTags::Counter32:
    case SyntaxTags::Gauge32:
    case SyntaxTags::TimeTicks:
    case SyntaxTags::Counter64:
        return QString::number(vb.unsignedValue);
    case SyntaxTags::Octets:
    case SyntaxTags::Opaque:
    case SyntaxTags::IpAddress:
    case SyntaxTags::Bits:
        return QString::fromLatin1(vb.bytes.toHex());
    case SyntaxTags::Oid:
    {
        QString joined;
        for (int i = 0; i < vb.oidValue.size(); i++)
        {
            if (i)
                joined += QLatin1Char('.');
            joined += QString::number(vb.oidValue.at(i));
        }
        return joined;
    }
    default:
        return vb.printable;
    }
}

QString DisplayValue(const SnmpB::EngineVb &vb)
{
    if (!vb.printable.isEmpty())
        return vb.printable;
    return RawValue(vb);
}

Value ToValue(const SnmpB::EngineVb &vb)
{
    return {vb.oid, SyntaxNames::CsvField(vb.syntax),
            DisplayValue(vb), RawValue(vb), QString()};
}

bool BuildSetVb(const QString &oid, const QString &type,
                const QString &value, SnmpB::EngineVb *vb,
                QString *error)
{
    const QString t = type.trimmed().toLower();
    SnmpBValueParser::Wire wire = SnmpBValueParser::Wire::Integer32;
    int syntax = SyntaxTags::Int32;
    if (t == QLatin1String("integer") || t == QLatin1String("int") ||
        t == QLatin1String("integer32"))
    {
        wire = SnmpBValueParser::Wire::Integer32;
        syntax = SyntaxTags::Int32;
    }
    else if (t == QLatin1String("string") || t == QLatin1String("octets") ||
             t == QLatin1String("octet-string") ||
             t == QLatin1String("octetstring"))
    {
        wire = SnmpBValueParser::Wire::Octets;
        syntax = SyntaxTags::Octets;
    }
    else if (t == QLatin1String("oid") ||
             t == QLatin1String("objectidentifier") ||
             t == QLatin1String("object-identifier"))
    {
        wire = SnmpBValueParser::Wire::Oid;
        syntax = SyntaxTags::Oid;
    }
    else if (t == QLatin1String("ip") || t == QLatin1String("ipaddress") ||
             t == QLatin1String("ip-address"))
    {
        wire = SnmpBValueParser::Wire::IpAddress;
        syntax = SyntaxTags::IpAddress;
    }
    else if (t == QLatin1String("counter32") || t == QLatin1String("counter"))
    {
        wire = SnmpBValueParser::Wire::Counter32;
        syntax = SyntaxTags::Counter32;
    }
    else if (t == QLatin1String("gauge32") || t == QLatin1String("gauge") ||
             t == QLatin1String("unsigned32"))
    {
        wire = SnmpBValueParser::Wire::Gauge32;
        syntax = SyntaxTags::Gauge32;
    }
    else if (t == QLatin1String("timeticks"))
    {
        wire = SnmpBValueParser::Wire::TimeTicks;
        syntax = SyntaxTags::TimeTicks;
    }
    else if (t == QLatin1String("counter64"))
    {
        wire = SnmpBValueParser::Wire::Counter64;
        syntax = SyntaxTags::Counter64;
    }
    else if (t == QLatin1String("bits") || t == QLatin1String("bitstring"))
    {
        wire = SnmpBValueParser::Wire::Bits;
        syntax = SyntaxTags::Octets;
    }
    else
    {
        *error = QStringLiteral("unknown SET value type: %1").arg(type);
        return false;
    }

    const SnmpBValueParser::Result parsed =
        SnmpBValueParser::Parse(wire, value, nullptr);
    if (!parsed.error.isEmpty())
    {
        *error = parsed.error;
        return false;
    }

    vb->oid = oid;
    vb->syntax = syntax;
    switch (parsed.form)
    {
    case SnmpBValueParser::Result::Form::Empty:
        if (syntax == SyntaxTags::Oid || syntax == SyntaxTags::IpAddress)
        {
            *error = QStringLiteral("a value is required for type %1").arg(type);
            return false;
        }
        break;
    case SnmpBValueParser::Result::Form::Integer:
        vb->signedValue = parsed.integer;
        break;
    case SnmpBValueParser::Result::Form::Unsigned:
        vb->unsignedValue = parsed.unsigned_;
        break;
    case SnmpBValueParser::Result::Form::Bytes:
        vb->bytes = parsed.bytes;
        break;
    case SnmpBValueParser::Result::Form::Text:
        if (syntax == SyntaxTags::Oid)
        {
            vb->printable = parsed.text;
        }
        else if (syntax == SyntaxTags::IpAddress)
        {
            const QStringList parts = parsed.text.split(QLatin1Char('.'));
            if (parts.size() != 4)
            {
                *error = QStringLiteral("invalid IPv4 address: %1").arg(value);
                return false;
            }
            for (const QString &part : parts)
                vb->bytes.append(char(part.toInt()));
        }
        else
        {
            *error = QStringLiteral("the value could not be converted for type %1")
                         .arg(type);
            return false;
        }
        break;
    }
    return true;
}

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

bool ParseVarbind(const QString &spec, bool mibsLoaded,
                  AgentSim::Varbind *out, QString *error)
{
    const int eq = spec.indexOf(QLatin1Char('='));
    const int colon = spec.indexOf(QLatin1Char(':'), eq + 1);
    if (eq <= 0 || colon <= eq + 1 || colon + 1 >= spec.size())
    {
        *error = QStringLiteral("varbind %1 is not OID=type:value").arg(spec);
        return false;
    }
    const QString oid = ResolveCliOid(spec.left(eq), mibsLoaded);
    if (oid.isEmpty())
    {
        *error = QStringLiteral("unknown varbind OID: %1").arg(spec.left(eq));
        return false;
    }
    const QString type = spec.mid(eq + 1, colon - eq - 1).trimmed();
    if (type.size() != 1)
    {
        *error = QStringLiteral("invalid varbind type in %1").arg(spec);
        return false;
    }
    out->oid = oid;
    out->type = type.at(0).toLatin1();
    out->value = spec.mid(colon + 1);
    return true;
}

struct InformWait
{
    bool done = false;
    AgentSimWire::SendEvent event = AgentSimWire::SendEvent::Other;
};

void InformEvent(void *magic, AgentSimWire::SendEvent event, int)
{
    auto *wait = static_cast<InformWait *>(magic);
    if (wait)
    {
        wait->done = true;
        wait->event = event;
    }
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

AgentSim::AuthProto AuthProtoForCli(int id)
{
    switch (id)
    {
    case 1: return AgentSim::AuthProto::Md5;
    case 2: return AgentSim::AuthProto::Sha1;
    case 3: return AgentSim::AuthProto::Sha224;
    case 4: return AgentSim::AuthProto::Sha256;
    case 5: return AgentSim::AuthProto::Sha384;
    case 6: return AgentSim::AuthProto::Sha512;
    default: return AgentSim::AuthProto::None;
    }
}

AgentSim::PrivProto PrivProtoForCli(int id)
{
    switch (id)
    {
    case 1: return AgentSim::PrivProto::Des;
    case 4: return AgentSim::PrivProto::Aes128;
    case 5: return AgentSim::PrivProto::Aes192;
    case 6: return AgentSim::PrivProto::Aes256;
    default: return AgentSim::PrivProto::None;
    }
}

int RunNotificationCli(const CliOptions &opts, SnmpB::EngineVersion version,
                       int authId, int privId, int securityLevel,
                       bool mibsLoaded)
{
    AgentSim::NotificationSpec spec;
    spec.version = version == SnmpB::EngineVersion::V1
                       ? AgentSim::NotificationVersion::V1
                   : version == SnmpB::EngineVersion::V2c
                       ? AgentSim::NotificationVersion::V2c
                       : AgentSim::NotificationVersion::V3;
    spec.inform = opts.command == QLatin1String("inform");
    spec.host = opts.host;
    spec.port = static_cast<unsigned short>(opts.port);
    if (spec.version == AgentSim::NotificationVersion::V3)
    {
        spec.securityName = opts.user;
        spec.securityLevel = securityLevel + 1;
        spec.authProto = AuthProtoForCli(authId);
        spec.privProto = PrivProtoForCli(privId);
        spec.authPassphrase = opts.authPass;
        spec.privPassphrase = opts.privPass;
        if (!spec.inform)
        {
            // Traps are sender-authoritative; an INFORM is receiver-
            // authoritative and must run RFC 5343 discovery instead.
            spec.engineId = SnmpBEngineId::LoadOrCreate();
            spec.boots = 1;
            spec.seconds = 0;
        }
    }
    else
        spec.community = opts.community;

    spec.notifyOid = opts.oids.first();
    spec.generic = opts.generic;
    spec.specific = opts.specific;
    if (!opts.enterprise.trimmed().isEmpty())
    {
        const QString enterprise = ResolveCliOid(opts.enterprise, mibsLoaded);
        if (enterprise.isEmpty())
            return UsageError(QStringLiteral("unknown enterprise OID: %1")
                                  .arg(opts.enterprise));
        spec.enterprise = enterprise;
    }
    spec.timeoutSecs = opts.timeout;
    spec.retries = opts.retries;

    for (const QString &raw : opts.varbinds)
    {
        AgentSim::Varbind vb;
        QString error;
        if (!ParseVarbind(raw, mibsLoaded, &vb, &error))
            return UsageError(error);
        spec.payload.append(vb);
    }

    InformWait wait;
    QString error;
    struct snmp_session *session = AgentSimWire::OpenSendSession(
        spec, &wait, &InformEvent, &error);
    if (!session)
        return ErrorResult(opts, error, QStringLiteral("open"));

    struct snmp_pdu *pdu = AgentSim::BuildPdu(spec, &error);
    if (!pdu)
    {
        AgentSimWire::CloseSendSession(session);
        return ErrorResult(opts, error, QStringLiteral("build"));
    }
    if (!AgentSimWire::SendPdu(session, pdu, &error))
    {
        AgentSimWire::CloseSendSession(session);
        return ErrorResult(opts, error, QStringLiteral("send"));
    }

    if (opts.command == QLatin1String("trap"))
    {
        AgentSimWire::CloseSendSession(session);
        if (opts.json)
        {
            QJsonObject root;
            root.insert(QStringLiteral("command"), QStringLiteral("trap"));
            root.insert(QStringLiteral("oid"), opts.oids.first());
            root.insert(QStringLiteral("status"), QStringLiteral("sent"));
            PrintJson(root);
        }
        else
            std::fprintf(stdout, "sent trap to %s:%d\n",
                         opts.host.toUtf8().constData(), opts.port);
        return 0;
    }

    const int limit = (opts.timeout + 1) * (opts.retries + 1) * 1000 + 1000;
    QElapsedTimer timer;
    timer.start();
    while (!wait.done && timer.elapsed() < limit)
    {
        NetSnmpRuntime::Pump();
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        QThread::msleep(10);
    }
    AgentSimWire::CloseSendSession(session);

    if (!wait.done ||
        wait.event != AgentSimWire::SendEvent::Acknowledged)
    {
        const QString status =
            wait.event == AgentSimWire::SendEvent::TimedOut
                ? QStringLiteral("timeout")
                : QStringLiteral("no-ack");
        return ErrorResult(opts,
                           QStringLiteral("inform was not acknowledged"),
                           status);
    }

    if (opts.json)
    {
        QJsonObject root;
        root.insert(QStringLiteral("command"), QStringLiteral("inform"));
        root.insert(QStringLiteral("oid"), opts.oids.first());
        root.insert(QStringLiteral("status"), QStringLiteral("acknowledged"));
        PrintJson(root);
    }
    else
        std::fprintf(stdout, "inform acknowledged by %s:%d\n",
                     opts.host.toUtf8().constData(), opts.port);
    return 0;
}

void PrintText(const QList<Value> &values)
{
    for (const Value &value : values)
    {
        const QString label = value.name.isEmpty()
            ? value.oid
            : value.name + QStringLiteral(" (") + value.oid + QLatin1Char(')');
        const QString line = label + QStringLiteral(" = ") + value.value;
        std::fwrite(line.toUtf8().constData(), 1, size_t(line.toUtf8().size()),
                    stdout);
        std::fputc('\n', stdout);
    }
    std::fflush(stdout);
}

void PrintJson(const QJsonObject &object)
{
    const QByteArray data = QJsonDocument(object).toJson(QJsonDocument::Compact);
    std::fwrite(data.constData(), 1, size_t(data.size()), stdout);
    std::fputc('\n', stdout);
    std::fflush(stdout);
}

int ErrorResult(const CliOptions &opts, const QString &message,
                const QString &status, int code)
{
    if (opts.json)
    {
        QJsonObject object;
        object.insert(QStringLiteral("error"), message);
        if (!status.isEmpty())
            object.insert(QStringLiteral("status"), status);
        PrintJson(object);
    }
    else
    {
        std::fprintf(stderr, "snmpb: %s\n", message.toUtf8().constData());
    }
    return code;
}

int UsageError(const QString &message)
{
    std::fprintf(stderr, "snmpb: %s\n", message.toUtf8().constData());
    Usage(stderr);
    return 2;
}

bool TakeValue(const QStringList &args, int *index, bool inlineValue,
               const QString &inlineText, QString *value, QString *error)
{
    if (inlineValue)
    {
        *value = inlineText;
        return true;
    }
    if (*index + 1 >= args.size())
    {
        *error = QStringLiteral("missing value after %1").arg(args.at(*index));
        return false;
    }
    *value = args.at(++*index);
    return true;
}

bool ParseInt(const QString &text, int min, int max, int *out)
{
    bool ok = false;
    const int value = text.toInt(&ok);
    if (!ok || value < min || value > max)
        return false;
    *out = value;
    return true;
}

int AuthId(const QString &text)
{
    const QString value = text.toLower();
    if (value.isEmpty() || value == QLatin1String("none"))
        return 0;
    if (value == QLatin1String("md5")) return 1;
    if (value == QLatin1String("sha1") || value == QLatin1String("sha")) return 2;
    if (value == QLatin1String("sha224")) return 3;
    if (value == QLatin1String("sha256")) return 4;
    if (value == QLatin1String("sha384")) return 5;
    if (value == QLatin1String("sha512")) return 6;
    return -1;
}

int PrivId(const QString &text)
{
    const QString value = text.toLower();
    if (value.isEmpty() || value == QLatin1String("none"))
        return 0;
    if (value == QLatin1String("des")) return 1;
    if (value == QLatin1String("aes128")) return 4;
    if (value == QLatin1String("aes192")) return 5;
    if (value == QLatin1String("aes256")) return 6;
    return -1;
}

QString StatusName(SnmpB::EngineStatus status)
{
    switch (status)
    {
    case SnmpB::EngineStatus::Answered: return QStringLiteral("answered");
    case SnmpB::EngineStatus::Timeout: return QStringLiteral("timeout");
    case SnmpB::EngineStatus::TransportFailure: return QStringLiteral("transport");
    case SnmpB::EngineStatus::TransportUnsupported: return QStringLiteral("transport-unsupported");
    case SnmpB::EngineStatus::TransportInUse: return QStringLiteral("transport-in-use");
    case SnmpB::EngineStatus::TransportAccessDenied: return QStringLiteral("transport-access-denied");
    case SnmpB::EngineStatus::Failure: return QStringLiteral("failure");
    }
    return QStringLiteral("failure");
}

QString HexEncode(const QString &text)
{
    return QString::fromLatin1(text.toUtf8().toHex());
}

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

bool ReadSnapshotFile(const QString &path, DeviceSnapshot::Snapshot *snapshot,
                      QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly))
    {
        if (error)
            *error = QStringLiteral("could not read %1: %2")
                         .arg(path, file.errorString());
        return false;
    }
    QJsonParseError parseError;
    const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &parseError);
    if (doc.isNull() || !doc.isObject())
    {
        if (error)
            *error = QStringLiteral("invalid snapshot JSON %1: %2")
                         .arg(path, parseError.errorString());
        return false;
    }
    return DeviceSnapshot::FromJson(doc.object(), snapshot, error);
}

int RunCompareCli(const CliOptions &opts)
{
    if (opts.file.isEmpty() || opts.after.isEmpty())
        return UsageError(QStringLiteral("compare requires --file and --after"));
    DeviceSnapshot::Snapshot before;
    DeviceSnapshot::Snapshot after;
    QString error;
    if (!ReadSnapshotFile(opts.file, &before, &error))
        return ErrorResult(opts, error, QStringLiteral("snapshot"), 2);
    if (!ReadSnapshotFile(opts.after, &after, &error))
        return ErrorResult(opts, error, QStringLiteral("snapshot"), 2);
    const QVector<DeviceSnapshot::Diff> diff =
        DeviceSnapshot::Compare(before, after);
    const QJsonObject report =
        DeviceSnapshot::DiffToJson(before, after, diff);
    if (!opts.csv.isEmpty())
    {
        if (!WriteScenarioFile(opts.csv, DeviceSnapshot::ToCsv(diff), &error))
            return ErrorResult(opts, error, QStringLiteral("csv"), 2);
    }
    if (!opts.html.isEmpty())
    {
        if (!WriteScenarioFile(opts.html,
                               DeviceSnapshot::ToHtml(before, after, diff),
                               &error))
            return ErrorResult(opts, error, QStringLiteral("html"), 2);
    }
    if (opts.json)
        PrintJson(report);
    else
    {
        for (const DeviceSnapshot::Diff &item : diff)
        {
            const QString oid = item.change == DeviceSnapshot::Change::Added
                ? item.after.oid : item.before.oid;
            if (item.change == DeviceSnapshot::Change::Added)
                std::fprintf(stdout, "+ %s = %s\n",
                             oid.toUtf8().constData(),
                             item.after.value.toUtf8().constData());
            else if (item.change == DeviceSnapshot::Change::Removed)
                std::fprintf(stdout, "- %s = %s\n",
                             oid.toUtf8().constData(),
                             item.before.value.toUtf8().constData());
            else if (item.change == DeviceSnapshot::Change::Changed)
                std::fprintf(stdout, "~ %s: %s -> %s\n",
                             oid.toUtf8().constData(),
                             item.before.value.toUtf8().constData(),
                             item.after.value.toUtf8().constData());
        }
        std::fprintf(stdout, "added=%d removed=%d changed=%d unchanged=%d\n",
                     report.value(QStringLiteral("added")).toInt(),
                     report.value(QStringLiteral("removed")).toInt(),
                     report.value(QStringLiteral("changed")).toInt(),
                     report.value(QStringLiteral("unchanged")).toInt());
        std::fflush(stdout);
    }
    return 0;
}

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

int RunMultiHostCli(const QStringList &args, const CliOptions &opts)
{
    QStringList childArgs;
    for (int i = 0; i < args.size(); ++i)
    {
        const QString token = args.at(i);
        if (token == QLatin1String("--host"))
        {
            ++i;
            continue;
        }
        if (token.startsWith(QLatin1String("--host=")))
            continue;
        childArgs << token;
    }

    QJsonArray agents;
    bool anyError = false;
    bool anyUsage = false;
    for (const QString &host : opts.hosts)
    {
        QStringList runArgs = childArgs;
        runArgs << QStringLiteral("--host") << host;
        if (opts.json)
            runArgs << QStringLiteral("--json");

        QStringList processArgs;
        processArgs << QStringLiteral("--cli") << runArgs;
        QProcess process;
        process.setProcessChannelMode(QProcess::SeparateChannels);
        process.start(QCoreApplication::applicationFilePath(), processArgs);
        bool started = process.waitForStarted(5000);
        bool finished = false;
        if (started)
            finished = process.waitForFinished(-1);
        if (!finished && started)
        {
            process.kill();
            process.waitForFinished(1000);
        }
        const QByteArray out = process.readAllStandardOutput();
        const QByteArray err = process.readAllStandardError();
        const int code = process.exitCode();
        if (!started || !finished || code != 0)
            anyError = true;
        if (code == 2)
            anyUsage = true;

        if (opts.json)
        {
            QJsonObject agent;
            agent.insert(QStringLiteral("host"), host);
            agent.insert(QStringLiteral("ok"), started && finished && code == 0);
            agent.insert(QStringLiteral("exitCode"), code);
            QJsonParseError parseError;
            const QJsonDocument doc = QJsonDocument::fromJson(out, &parseError);
            if (doc.isObject())
                agent.insert(QStringLiteral("result"), doc.object());
            else
                agent.insert(QStringLiteral("output"), QString::fromLocal8Bit(out));
            if (!err.isEmpty() && code != 0)
                agent.insert(QStringLiteral("stderr"),
                             QString::fromLocal8Bit(err).trimmed());
            agents.append(agent);
        }
        else
        {
            std::fprintf(stdout, "=== %s ===\n", host.toUtf8().constData());
            std::fwrite(out.constData(), 1, size_t(out.size()), stdout);
            std::fwrite(err.constData(), 1, size_t(err.size()), stderr);
            std::fflush(stdout);
        }
    }

    if (opts.json)
    {
        QJsonObject root;
        root.insert(QStringLiteral("command"), opts.command);
        root.insert(QStringLiteral("agents"), agents);
        PrintJson(root);
    }
    return anyUsage ? 2 : (anyError ? 1 : 0);
}

} // namespace

int RunSnmpCli(const QStringList &args)
{
    CliOptions opts;
    QString parseError;

    for (int i = 0; i < args.size(); i++)
    {
        QString token = args.at(i);
        QString inlineValue;
        bool hasInline = false;
        if (token.startsWith(QLatin1String("--")))
        {
            const int equals = token.indexOf(QLatin1Char('='));
            if (equals > 2)
            {
                inlineValue = token.mid(equals + 1);
                token = token.left(equals);
                hasInline = true;
            }
        }

        auto need = [&](QString *value) {
            return TakeValue(args, &i, hasInline, inlineValue, value, &parseError);
        };

        if (token == QLatin1String("help") || token == QLatin1String("--help") ||
            token == QLatin1String("-h"))
        {
            Usage(stdout);
            return 0;
        }
        if (token == QLatin1String("--json"))
        {
            opts.json = true;
            continue;
        }
        if (token == QLatin1String("--numeric"))
        {
            opts.numeric = true;
            continue;
        }
        if (token == QLatin1String("--strict"))
        {
            opts.strict = true;
            continue;
        }
        if (token == QLatin1String("--lenient"))
        {
            opts.strict = false;
            continue;
        }
        if (token == QLatin1String("--syntax"))
        {
            opts.syntax = true;
            continue;
        }
        if (token == QLatin1String("--mib-path"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            opts.mibPaths << text;
            continue;
        }
        if (token == QLatin1String("--report"))
        {
            if (!need(&opts.report))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--junit"))
        {
            if (!need(&opts.junit))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--after"))
        {
            if (!need(&opts.after))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--csv"))
        {
            if (!need(&opts.csv))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--html"))
        {
            if (!need(&opts.html))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--file"))
        {
            if (!need(&opts.file))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--recording"))
        {
            if (!need(&opts.recording))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--count"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 1, 100, &opts.count))
                return UsageError(QStringLiteral("invalid count: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--max-hops"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 1, 255, &opts.maxHops))
                return UsageError(QStringLiteral("invalid max-hops: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--varbind"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            opts.varbinds << text;
            continue;
        }
        if (token == QLatin1String("--enterprise"))
        {
            if (!need(&opts.enterprise))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--generic"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 0, 6, &opts.generic))
                return UsageError(QStringLiteral("invalid generic trap type: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--specific"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 0, 2147483647, &opts.specific))
                return UsageError(QStringLiteral("invalid specific trap code: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--to-end"))
        {
            opts.toEnd = true;
            continue;
        }
        if (token == QLatin1String("--host"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            opts.hosts << text;
            if (opts.hosts.size() == 1)
                opts.host = text;
            continue;
        }
        if (token == QLatin1String("--port"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 1, 65535, &opts.port))
                return UsageError(QStringLiteral("invalid port: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--version"))
        {
            if (!need(&opts.version))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--community"))
        {
            if (!need(&opts.community))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--timeout"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 1, 86400, &opts.timeout))
                return UsageError(QStringLiteral("invalid timeout: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--retries"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 0, 100, &opts.retries))
                return UsageError(QStringLiteral("invalid retries: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--oid"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            opts.oids << text;
            continue;
        }
        if (token == QLatin1String("--type"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            opts.types << text;
            continue;
        }
        if (token == QLatin1String("--value"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            opts.values << text;
            continue;
        }
        if (token == QLatin1String("--transport"))
        {
            if (!need(&opts.transport))
                return UsageError(parseError);
            opts.transport = opts.transport.toLower();
            if (opts.transport != QLatin1String("udp") &&
                opts.transport != QLatin1String("tcp") &&
                opts.transport != QLatin1String("tls"))
                return UsageError(QStringLiteral("invalid transport: %1").arg(opts.transport));
            continue;
        }
        if (token == QLatin1String("--user"))
        {
            if (!need(&opts.user))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--auth"))
        {
            if (!need(&opts.auth))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--auth-pass"))
        {
            if (!need(&opts.authPass))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--priv"))
        {
            if (!need(&opts.priv))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--priv-pass"))
        {
            if (!need(&opts.privPass))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--security-level"))
        {
            if (!need(&opts.securityLevel))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--context"))
        {
            if (!need(&opts.context))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--non-repeaters"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 0, 1000, &opts.nonRepeaters))
                return UsageError(QStringLiteral("invalid non-repeaters: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--max-repetitions"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (!ParseInt(text, 1, 1000, &opts.maxRepetitions))
                return UsageError(QStringLiteral("invalid max-repetitions: %1").arg(text));
            continue;
        }
        if (token == QLatin1String("--tls-cert"))
        {
            if (!need(&opts.tls.certFile))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--tls-key"))
        {
            if (!need(&opts.tls.keyFile))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--tls-passphrase"))
        {
            if (!need(&opts.tls.passphrase))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--tls-ca"))
        {
            if (!need(&opts.tls.caFile))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--tls-security-name"))
        {
            if (!need(&opts.tls.securityName))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--tls-identity"))
        {
            if (!need(&opts.tls.identity))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--tls-pin"))
        {
            if (!need(&opts.tls.pin))
                return UsageError(parseError);
            continue;
        }
        if (token == QLatin1String("--tls-min-version"))
        {
            QString text;
            if (!need(&text))
                return UsageError(parseError);
            if (text != QLatin1String("12") && text != QLatin1String("13"))
                return UsageError(QStringLiteral("invalid TLS minimum version: %1").arg(text));
            opts.tls.minVersion = text.toInt();
            continue;
        }
        if (token.startsWith(QLatin1Char('-')))
            return UsageError(QStringLiteral("unknown option: %1").arg(token));
        if (opts.command.isEmpty())
        {
            opts.command = token;
            continue;
        }
        return UsageError(QStringLiteral("unexpected argument: %1").arg(token));
    }

    if (opts.command.isEmpty())
        return UsageError(QStringLiteral("missing command"));
    if (opts.command != QLatin1String("get") &&
        opts.command != QLatin1String("getnext") &&
        opts.command != QLatin1String("getbulk") &&
        opts.command != QLatin1String("walk") &&
        opts.command != QLatin1String("subtree") &&
        opts.command != QLatin1String("set") &&
        opts.command != QLatin1String("trap") &&
        opts.command != QLatin1String("inform") &&
        opts.command != QLatin1String("verify-mib") &&
        opts.command != QLatin1String("simulate") &&
        opts.command != QLatin1String("snapshot") &&
        opts.command != QLatin1String("compare") &&
        opts.command != QLatin1String("ping") &&
        opts.command != QLatin1String("traceroute"))
        return UsageError(QStringLiteral("unknown command: %1").arg(opts.command));
    if (opts.hosts.size() > 1)
    {
        const bool bulk =
            opts.command == QLatin1String("get") ||
            opts.command == QLatin1String("getnext") ||
            opts.command == QLatin1String("getbulk") ||
            opts.command == QLatin1String("set") ||
            opts.command == QLatin1String("walk") ||
            opts.command == QLatin1String("subtree");
        if (!bulk)
            return UsageError(QStringLiteral(
                "multiple --host values are only valid for get, getnext, "
                "getbulk, set, walk and subtree"));
        return RunMultiHostCli(args, opts);
    }
    if (opts.command == QLatin1String("verify-mib"))
        return RunVerifyMibCli(opts);
    if (opts.command == QLatin1String("simulate"))
        return RunScenarioCli(opts);
    if (opts.command == QLatin1String("compare"))
        return RunCompareCli(opts);
    if (opts.command == QLatin1String("ping") ||
        opts.command == QLatin1String("traceroute"))
        return RunNetToolCli(opts);

    if (opts.host.isEmpty())
        return UsageError(QStringLiteral("--host is required"));
    if (opts.oids.isEmpty() && opts.command != QLatin1String("snapshot"))
        return UsageError(QStringLiteral("--oid is required"));
    if (opts.command == QLatin1String("walk") ||
        opts.command == QLatin1String("subtree"))
    {
        if (opts.oids.size() != 1)
            return UsageError(QStringLiteral("walk takes one --oid"));
    }
    if (opts.command == QLatin1String("trap") ||
        opts.command == QLatin1String("inform"))
    {
        if (opts.oids.size() != 1)
            return UsageError(QStringLiteral("%1 takes one --oid")
                                  .arg(opts.command));
        if (!opts.types.isEmpty() || !opts.values.isEmpty())
            return UsageError(QStringLiteral("--type and --value are only valid with set"));
        if (opts.transport != QLatin1String("udp"))
            return UsageError(QStringLiteral("trap and inform support udp only"));
    }
    if (opts.command == QLatin1String("set"))
    {
        if (opts.types.isEmpty() || opts.values.isEmpty())
            return UsageError(QStringLiteral("set requires --type and --value"));
        if (opts.types.size() != opts.oids.size() ||
            opts.values.size() != opts.oids.size())
            return UsageError(QStringLiteral("set needs one --type and --value "
                                            "per --oid"));
    }
    else if (!opts.types.isEmpty() || !opts.values.isEmpty())
        return UsageError(QStringLiteral("--type and --value are only valid with set"));

    SnmpB::EngineVersion version;
    const QString versionText = opts.version.toLower();
    if (versionText == QLatin1String("1") || versionText == QLatin1String("v1"))
        version = SnmpB::EngineVersion::V1;
    else if (versionText == QLatin1String("2") || versionText == QLatin1String("2c") ||
             versionText == QLatin1String("v2c"))
        version = SnmpB::EngineVersion::V2c;
    else if (versionText == QLatin1String("3") || versionText == QLatin1String("v3"))
        version = SnmpB::EngineVersion::V3;
    else
        return UsageError(QStringLiteral("invalid SNMP version: %1").arg(opts.version));

    int authId = 0;
    int privId = 0;
    int securityLevel = 0;
    const bool tlsTransport = opts.transport == QLatin1String("tls");
    if (version == SnmpB::EngineVersion::V3 && !tlsTransport)
    {
        if (opts.user.isEmpty())
            return UsageError(QStringLiteral("--user is required for SNMPv3"));
        authId = AuthId(opts.auth);
        if (authId < 0)
            return UsageError(QStringLiteral("invalid auth protocol: %1").arg(opts.auth));
        privId = PrivId(opts.priv);
        if (privId < 0)
            return UsageError(QStringLiteral("invalid privacy protocol: %1").arg(opts.priv));
        if (privId > 0 && authId == 0)
            return UsageError(QStringLiteral("privacy requires authentication"));
        const QString level = opts.securityLevel.toLower();
        if (level.isEmpty())
            securityLevel = privId > 0 ? 2 : (authId > 0 ? 1 : 0);
        else if (level == QLatin1String("noauth") || level == QLatin1String("noauthnopriv"))
            securityLevel = 0;
        else if (level == QLatin1String("auth") || level == QLatin1String("authnopriv"))
            securityLevel = 1;
        else if (level == QLatin1String("priv") || level == QLatin1String("authpriv"))
            securityLevel = 2;
        else
            return UsageError(QStringLiteral("invalid security level: %1").arg(opts.securityLevel));
        if (securityLevel >= 1 && authId == 0)
            return UsageError(QStringLiteral("security level requires --auth"));
        if (securityLevel >= 2 && privId == 0)
            return UsageError(QStringLiteral("security level requires --priv"));
    }

    if (opts.transport == QLatin1String("tls") &&
        version != SnmpB::EngineVersion::V3)
        return UsageError(QStringLiteral("TLS requires SNMPv3"));
    bool mibsLoaded = false;
    if (!opts.mibPaths.isEmpty())
    {
        QString mibError;
        if (!LoadCliMibs(opts.mibPaths, &mibError))
            return ErrorResult(opts, mibError, QStringLiteral("mib"));
        mibsLoaded = true;
    }
    for (QString &oid : opts.oids)
    {
        const QString resolved = ResolveCliOid(oid, mibsLoaded);
        if (resolved.isEmpty())
            return UsageError(QStringLiteral("unknown OID: %1").arg(oid));
        oid = resolved;
    }
    if (opts.command == QLatin1String("get") && mibsLoaded)
    {
        for (QString &oid : opts.oids)
        {
            const MibNodeInfo *node = MibNodeForOid(oid);
            if (node && node->Kind() == MibKind::Scalar &&
                MibInstanceSuffix(node, oid).isEmpty())
                oid += QStringLiteral(".0");
        }
    }


    if (opts.port == 0)
    {
        if (opts.command == QLatin1String("trap") ||
            opts.command == QLatin1String("inform"))
            opts.port = 162;
        else
            opts.port = opts.transport == QLatin1String("tls") ? 10161 : 161;
    }

    if (opts.command == QLatin1String("trap") ||
        opts.command == QLatin1String("inform"))
        return RunNotificationCli(opts, version, authId, privId,
                                  securityLevel, mibsLoaded);

    SnmpB::EngineTarget target;
    target.addressText = opts.host + QLatin1Char('/') + QString::number(opts.port);
    target.version = version;
    target.readCommunity = opts.community;
    target.writeCommunity = opts.community;
    target.securityName = opts.user;
    target.securityLevel = securityLevel;
    target.contextName = opts.context;
    target.timeout = opts.timeout;
    target.retries = opts.retries;
    target.transport = opts.transport == QLatin1String("tcp")
                           ? SnmpB::EngineTarget::Transport::Tcp
                       : opts.transport == QLatin1String("tls")
                           ? SnmpB::EngineTarget::Transport::Tls
                           : SnmpB::EngineTarget::Transport::Udp;
    target.tls = opts.tls;

    std::unique_ptr<SnmpB::SnmpEngine> engine(
        SnmpB::CreateNetSnmpEngine(nullptr));
    if (!engine)
        return ErrorResult(opts, QStringLiteral("could not create the SNMP engine"));
    NetSnmpRuntime::Init();

    std::unique_ptr<QTemporaryFile> usersFile;
    if (version == SnmpB::EngineVersion::V3 && !tlsTransport)
    {
        static const char *const authIds[] = {
            "none", "HMAC-MD5", "HMAC-SHA", "HMAC-128-SHA-224",
            "HMAC-192-SHA-256", "HMAC-256-SHA-384", "HMAC-384-SHA-512"
        };
        static const char *const privIds[] = {
            "none", "DES", "IDEA", "3DESEDE", "AES128", "AES192", "AES256"
        };
        usersFile = std::make_unique<QTemporaryFile>(
            QDir::tempPath() + QStringLiteral("/snmpb-cli-users-XXXXXX.ini"));
        if (!usersFile->open())
            return ErrorResult(opts, QStringLiteral("could not create a USM user file"));
        QTextStream stream(usersFile.get());
        stream << HexEncode(opts.user) << '\n'
               << HexEncode(opts.user) << '\n'
               << HexEncode(opts.authPass) << '\n'
               << HexEncode(opts.privPass) << '\n'
               << authIds[authId] << '\n'
               << privIds[privId] << '\n';
        stream.flush();
        usersFile->close();
        QString seedError;
        if (!engine->SeedUsers(usersFile->fileName(), &seedError))
            return ErrorResult(opts, seedError);
    }

    QString openError;
    if (!engine->Open(target, &openError))
        return ErrorResult(opts, openError, QStringLiteral("open"));

    QList<Value> values;
    auto send = [&](const SnmpB::EnginePdu &request,
                    SnmpB::EnginePdu *response, QString *error,
                    QString *status) -> bool
    {
        QString statusText;
        const SnmpB::EngineStatus result =
            engine->SendBlocking(request, response, &statusText);
        if (result != SnmpB::EngineStatus::Answered)
        {
            *error = statusText;
            *status = StatusName(result);
            return false;
        }
        if (response->type == SnmpB::EnginePduType::Report)
        {
            *error = QStringLiteral("the agent returned a REPORT PDU");
            *status = QStringLiteral("report");
            return false;
        }
        if (response->errorStatus != 0)
        {
            *error = QStringLiteral("agent error-status %1 (index %2)")
                         .arg(response->errorStatus).arg(response->errorIndex);
            *status = QStringLiteral("agent-error");
            return false;
        }
        return true;
    };

    auto appendVb = [&](const SnmpB::EngineVb &vb) {
        Value value = ToValue(vb);
        value.name = CliNameForOid(vb.oid, mibsLoaded, opts.numeric);
        values.append(value);
    };
    auto appendPdu = [&](const SnmpB::EnginePdu &response) {
        for (const SnmpB::EngineVb &vb : response.vbs)
            appendVb(vb);
    };

    if (opts.command == QLatin1String("set"))
    {
        SnmpB::EnginePdu request;
        request.type = SnmpB::EnginePduType::Set;
        for (int i = 0; i < opts.oids.size(); i++)
        {
            SnmpB::EngineVb vb;
            QString build_error;
            if (!BuildSetVb(opts.oids.at(i), opts.types.at(i),
                            opts.values.at(i), &vb, &build_error))
                return ErrorResult(opts, build_error, QStringLiteral("usage"));
            request.vbs.push_back(vb);
        }
        SnmpB::EnginePdu response;
        QString error;
        QString status;
        if (!send(request, &response, &error, &status))
            return ErrorResult(opts, error, status);
        appendPdu(response);
    }
    else if (opts.command == QLatin1String("get") ||
        opts.command == QLatin1String("getnext") ||
        opts.command == QLatin1String("getbulk"))
    {
        SnmpB::EnginePdu request;
        request.type = opts.command == QLatin1String("get")
                           ? SnmpB::EnginePduType::Get
                       : opts.command == QLatin1String("getnext")
                           ? SnmpB::EnginePduType::GetNext
                           : SnmpB::EnginePduType::GetBulk;
        if (request.type == SnmpB::EnginePduType::GetBulk)
        {
            request.nonrepeaters = opts.nonRepeaters;
            request.maxrepetitions = opts.maxRepetitions;
        }
        for (const QString &oid : opts.oids)
        {
            SnmpB::EngineVb vb;
            vb.oid = oid;
            request.vbs.push_back(vb);
        }
        SnmpB::EnginePdu response;
        QString error;
        QString status;
        if (!send(request, &response, &error, &status))
            return ErrorResult(opts, error, status);
        appendPdu(response);
    }
    else if (opts.command == QLatin1String("snapshot"))
    {
        QStringList roots = opts.oids;
        if (roots.isEmpty())
        {
            static const char *const defaults[] = {
                "1.3.6.1.2.1.1",     // system
                "1.3.6.1.2.1.2",     // interfaces
                "1.3.6.1.2.1.4",     // IP
                "1.3.6.1.2.1.6",     // TCP
                "1.3.6.1.2.1.7",     // UDP
                "1.3.6.1.2.1.25.1",  // host resources system
                "1.3.6.1.2.1.25.2"   // host resources storage
            };
            for (const char *root : defaults)
                roots << QString::fromLatin1(root);
        }

        QMap<QString, DeviceSnapshot::Entry> objects;

        // Snapshots walk bounded roots, so they read v2c/v3 agents in
        // GETBULK pages with the same shared end rule as walk; v1 keeps
        // one GETNEXT per object (no GETBULK PDU on that wire).
        const bool bulkwalk = version != SnmpB::EngineVersion::V1;
        for (const QString &root : roots)
        {
            QString current = root;
            for (int step = 0; step < 100000; step++)
            {
                SnmpB::EnginePdu request;
                request.type = bulkwalk ? SnmpB::EnginePduType::GetBulk
                                        : SnmpB::EnginePduType::GetNext;
                if (bulkwalk)
                    request.maxrepetitions = qMax(1, opts.maxRepetitions);
                SnmpB::EngineVb vb;
                vb.oid = current;
                request.vbs.push_back(vb);
                SnmpB::EnginePdu response;
                QString error;
                QString status;
                if (!send(request, &response, &error, &status))
                    return ErrorResult(opts, error, status);
                if (response.vbs.empty())
                    break;
                const QString pageSeed = current;
                bool ended = false;
                for (const SnmpB::EngineVb &answer : response.vbs)
                {
                    if (SnmpBBulkWalk::TakeVb(answer, root, pageSeed,
                                              false)
                        != SnmpBBulkWalk::Take::Keep)
                    {
                        ended = true;
                        break;
                    }
                    const Value value = ToValue(answer);
                    DeviceSnapshot::Entry entry;
                    entry.oid = value.oid;
                    entry.type = value.type;
                    entry.value = value.value;
                    entry.raw = value.raw;
                    objects.insert(entry.oid, entry);
                    current = answer.oid;
                }
                if (ended)
                    break;
            }
        }

        engine->Close();
        DeviceSnapshot::Snapshot snapshot;
        snapshot.agent = opts.host + QLatin1Char('/') +
                         QString::number(opts.port);
        snapshot.createdAt =
            QDateTime::currentDateTimeUtc().toString(Qt::ISODate);
        for (auto it = objects.constBegin(); it != objects.constEnd(); ++it)
            snapshot.objects.append(it.value());
        QJsonObject rootObject = DeviceSnapshot::ToJson(snapshot);
        rootObject.insert(QStringLiteral("command"), QStringLiteral("snapshot"));
        if (!opts.file.isEmpty())
        {
            QString writeError;
            if (!WriteScenarioFile(opts.file,
                                   QJsonDocument(rootObject).toJson(QJsonDocument::Indented),
                                   &writeError))
                return ErrorResult(opts, writeError, QStringLiteral("snapshot"), 2);
        }
        if (opts.json || opts.file.isEmpty())
            PrintJson(rootObject);
        else
        {
            std::fprintf(stdout, "snapshot: %d object(s) written to %s\n",
                         int(snapshot.objects.size()),
                         opts.file.toUtf8().constData());
            std::fflush(stdout);
        }
        return 0;
    }
    else
    {
        // Walk is a bounded subtree walk: stop when the answer leaves the
        // starting OID. --to-end is the explicit unbounded form. v2c/v3
        // read the subtree in GETBULK pages; the v1 wire has no GETBULK
        // PDU, so v1 keeps one GETNEXT per object. Both forms end by the
        // shared rule in bulkwalk.h.
        const QString root = opts.oids.first();
        const bool bulkwalk = version != SnmpB::EngineVersion::V1;
        QString current = root;
        for (int step = 0; step < 100000; step++)
        {
            SnmpB::EnginePdu request;
            request.type = bulkwalk ? SnmpB::EnginePduType::GetBulk
                                    : SnmpB::EnginePduType::GetNext;
            if (bulkwalk)
                request.maxrepetitions = qMax(1, opts.maxRepetitions);
            SnmpB::EngineVb vb;
            vb.oid = current;
            request.vbs.push_back(vb);
            SnmpB::EnginePdu response;
            QString error;
            QString status;
            if (!send(request, &response, &error, &status))
                return ErrorResult(opts, error, status);
            if (response.vbs.empty())
                break;
            // The page seed classifies the whole page: an answer at or
            // before it, outside the root, or an exception ends the walk.
            const QString pageSeed = current;
            bool ended = false;
            for (const SnmpB::EngineVb &answer : response.vbs)
            {
                if (SnmpBBulkWalk::TakeVb(answer, root, pageSeed,
                                          opts.toEnd)
                    != SnmpBBulkWalk::Take::Keep)
                {
                    ended = true;
                    break;
                }
                appendVb(answer);
                current = answer.oid;
            }
            if (ended)
                break;
        }
    }

    engine->Close();

    if (opts.json)
    {
        QJsonArray results;
        for (const Value &value : values)
        {
            QJsonObject object;
            object.insert(QStringLiteral("oid"), value.oid);
            object.insert(QStringLiteral("type"), value.type);
            object.insert(QStringLiteral("value"), value.value);
            object.insert(QStringLiteral("raw"), value.raw);
            if (!value.name.isEmpty())
                object.insert(QStringLiteral("name"), value.name);
            results.append(object);
        }
        QJsonObject root;
        root.insert(QStringLiteral("command"), opts.command);
        root.insert(QStringLiteral("results"), results);
        PrintJson(root);
    }
    else
        PrintText(values);

    return 0;
}
