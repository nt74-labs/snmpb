// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snmpcli.h"

#include "snmpengine.h"
#include "valueparser.h"
#include "netsnmp_runtime.h"
#include "syntaxnames.h"

#include <QDir>
#include <QFile>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QStringList>
#include <QTemporaryFile>
#include <QTextStream>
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
};

struct Value
{
    QString oid;
    QString type;
    QString value;
    QString raw;
};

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
        "  walk     bounded subtree walk (use --to-end for the full MIB)\n"
        "  help     show this text\n"
        "\n"
        "Transport and security:\n"
        "  --host <host>             agent address (required)\n"
        "  --port <port>             UDP/TCP port (default 161, TLS 10161)\n"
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
        "  --max-repetitions <n>     GETBULK max-repetitions (default 10)\n"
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
            DisplayValue(vb), RawValue(vb)};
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

void PrintText(const QList<Value> &values)
{
    for (const Value &value : values)
    {
        const QString line = value.oid + QStringLiteral(" = ") + value.value;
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
                const QString &status = QString(), int code = 1)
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
        if (token == QLatin1String("--to-end"))
        {
            opts.toEnd = true;
            continue;
        }
        if (token == QLatin1String("--host"))
        {
            if (!need(&opts.host))
                return UsageError(parseError);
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
        opts.command != QLatin1String("set"))
        return UsageError(QStringLiteral("unknown command: %1").arg(opts.command));

    if (opts.host.isEmpty())
        return UsageError(QStringLiteral("--host is required"));
    if (opts.oids.isEmpty())
        return UsageError(QStringLiteral("--oid is required"));
    if (opts.command == QLatin1String("walk") ||
        opts.command == QLatin1String("subtree"))
    {
        if (opts.oids.size() != 1)
            return UsageError(QStringLiteral("walk takes one --oid"));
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
    if (version == SnmpB::EngineVersion::V3)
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

    if (opts.port == 0)
        opts.port = opts.transport == QLatin1String("tls") ? 10161 : 161;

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
    if (version == SnmpB::EngineVersion::V3)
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

    auto appendPdu = [&](const SnmpB::EnginePdu &response) {
        for (const SnmpB::EngineVb &vb : response.vbs)
            values.append(ToValue(vb));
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
    else
    {
        // Walk is a bounded subtree walk: stop when GETNEXT leaves the
        // starting OID. --to-end is the explicit unbounded form.
        const QString root = opts.oids.first();
        QString current = root;
        for (int step = 0; step < 100000; step++)
        {
            SnmpB::EnginePdu request;
            request.type = SnmpB::EnginePduType::GetNext;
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
            const SnmpB::EngineVb &first = response.vbs.front();
            if (first.syntax == SyntaxTags::EndOfMibView ||
                first.syntax == SyntaxTags::NoSuchObject ||
                first.syntax == SyntaxTags::NoSuchInstance)
                break;
            if (!opts.toEnd && first.oid != root &&
                !first.oid.startsWith(root + QLatin1Char('.')))
                break;
            if (first.oid == current)
                break;
            values.append(ToValue(first));
            current = first.oid;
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
