// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "agentsimscenario.h"

#include <cmath>

#include <QJsonArray>
#include <QJsonValue>

namespace AgentScenario
{

namespace
{

bool Fail(QString *error, const QString &message)
{
    if (error)
        *error = message;
    return false;
}

bool ReadInt(const QJsonObject &object, const QString &key, int min, int max,
             int *out, QString *error)
{
    if (!object.contains(key))
        return true;
    const QJsonValue value = object.value(key);
    if (!value.isDouble())
        return Fail(error, QStringLiteral("%1 must be a number").arg(key));
    const double number = value.toDouble();
    if (std::floor(number) != number || number < min || number > max)
        return Fail(error, QStringLiteral("%1 must be an integer from %2 to %3")
                               .arg(key).arg(min).arg(max));
    *out = int(number);
    return true;
}

bool ReadString(const QJsonObject &object, const QString &key,
                QString *out, QString *error)
{
    if (!object.contains(key))
        return true;
    const QJsonValue value = object.value(key);
    if (!value.isString())
        return Fail(error, QStringLiteral("%1 must be a string").arg(key));
    *out = value.toString();
    return true;
}

bool ReadBool(const QJsonObject &object, const QString &key, bool *out,
              QString *error)
{
    if (!object.contains(key))
        return true;
    const QJsonValue value = object.value(key);
    if (!value.isBool())
        return Fail(error, QStringLiteral("%1 must be true or false").arg(key));
    *out = value.toBool();
    return true;
}

bool ParseOverride(const QJsonObject &object, Override *out, QString *error)
{
    if (!ReadString(object, QStringLiteral("oid"), &out->oid, error))
        return false;
    if (!ReadString(object, QStringLiteral("type"), &out->type, error))
        return false;
    if (!ReadString(object, QStringLiteral("value"), &out->value, error))
        return false;
    if (!ReadBool(object, QStringLiteral("writable"), &out->writable, error))
        return false;
    if (out->oid.trimmed().isEmpty())
        return Fail(error, QStringLiteral("override.oid is required"));
    if (out->type.trimmed().isEmpty())
        return Fail(error, QStringLiteral("override.type is required"));
    return true;
}

bool ParseOverrides(const QJsonObject &root, const QString &key,
                    QVector<Override> *out, QString *error)
{
    const QJsonValue value = root.value(key);
    if (value.isUndefined())
        return true;
    if (!value.isArray())
        return Fail(error, QStringLiteral("%1 must be an array").arg(key));
    const QJsonArray array = value.toArray();
    for (int i = 0; i < array.size(); i++)
    {
        if (!array.at(i).isObject())
            return Fail(error, QStringLiteral("%1[%2] must be an object")
                                   .arg(key).arg(i));
        Override item;
        if (!ParseOverride(array.at(i).toObject(), &item, error))
            return false;
        out->append(item);
    }
    return true;
}

QString NormalizeVarbindType(const QString &type)
{
    const QString t = type.trimmed().toLower();
    if (t == QLatin1String("integer") || t == QLatin1String("int") ||
        t == QLatin1String("integer32"))
        return QStringLiteral("i");
    if (t == QLatin1String("string") || t == QLatin1String("octets") ||
        t == QLatin1String("octetstring"))
        return QStringLiteral("s");
    if (t == QLatin1String("oid") || t == QLatin1String("objectid"))
        return QStringLiteral("o");
    if (t == QLatin1String("timeticks"))
        return QStringLiteral("t");
    if (t == QLatin1String("counter64"))
        return QStringLiteral("U");
    if (t == QLatin1String("counter32") || t == QLatin1String("gauge32") ||
        t == QLatin1String("unsigned"))
        return QStringLiteral("u");
    if (t == QLatin1String("ipaddress"))
        return QStringLiteral("a");
    if (t == QLatin1String("bits"))
        return QStringLiteral("b");
    if (t == QLatin1String("hex"))
        return QStringLiteral("x");
    if (type.size() == 1)
        return type;
    return QString();
}

bool ParseVarbind(const QJsonObject &object, AgentSim::Varbind *out,
                  QString *error)
{
    if (!ReadString(object, QStringLiteral("oid"), &out->oid, error))
        return false;
    QString type;
    if (!ReadString(object, QStringLiteral("type"), &type, error))
        return false;
    if (!ReadString(object, QStringLiteral("value"), &out->value, error))
        return false;
    if (out->oid.trimmed().isEmpty())
        return Fail(error, QStringLiteral("varbind.oid is required"));
    const QString normalized = NormalizeVarbindType(type);
    if (normalized.isEmpty())
        return Fail(error, QStringLiteral("unknown varbind type: %1").arg(type));
    out->type = normalized.at(0).toLatin1();
    return true;
}

bool ParseNotification(const QJsonObject &object, Notification *out,
                       QString *error)
{
    if (!ReadInt(object, QStringLiteral("atMs"), 0, 86400000,
                 &out->atMs, error) ||
        !ReadString(object, QStringLiteral("host"), &out->host, error) ||
        !ReadInt(object, QStringLiteral("port"), 1, 65535,
                 &out->port, error) ||
        !ReadString(object, QStringLiteral("version"), &out->version, error) ||
        !ReadString(object, QStringLiteral("community"), &out->community, error) ||
        !ReadBool(object, QStringLiteral("inform"), &out->inform, error) ||
        !ReadString(object, QStringLiteral("oid"), &out->oid, error) ||
        !ReadInt(object, QStringLiteral("dropEvery"), 0, 1000000,
                 &out->dropEvery, error) ||
        !ReadInt(object, QStringLiteral("timeout"), 1, 86400,
                 &out->timeout, error) ||
        !ReadInt(object, QStringLiteral("retries"), 0, 100,
                 &out->retries, error) ||
        !ReadString(object, QStringLiteral("user"), &out->user, error) ||
        !ReadString(object, QStringLiteral("auth"), &out->auth, error) ||
        !ReadString(object, QStringLiteral("authPass"), &out->authPass, error) ||
        !ReadString(object, QStringLiteral("priv"), &out->priv, error) ||
        !ReadString(object, QStringLiteral("privPass"), &out->privPass, error) ||
        !ReadString(object, QStringLiteral("securityLevel"),
                    &out->securityLevel, error) ||
        !ReadString(object, QStringLiteral("enterprise"), &out->enterprise, error) ||
        !ReadInt(object, QStringLiteral("generic"), 0, 6,
                 &out->generic, error) ||
        !ReadInt(object, QStringLiteral("specific"), 0, 2147483647,
                 &out->specific, error))
        return false;

    const QString version = out->version.toLower();
    if (version != QLatin1String("1") && version != QLatin1String("v1") &&
        version != QLatin1String("2") && version != QLatin1String("2c") &&
        version != QLatin1String("v2c") && version != QLatin1String("3") &&
        version != QLatin1String("v3"))
        return Fail(error, QStringLiteral("invalid notification.version: %1")
                               .arg(out->version));
    if (out->host.trimmed().isEmpty())
        return Fail(error, QStringLiteral("notification.host is required"));
    if (out->oid.trimmed().isEmpty())
        return Fail(error, QStringLiteral("notification.oid is required"));

    const QJsonValue varbinds = object.value(QStringLiteral("varbinds"));
    if (!varbinds.isUndefined())
    {
        if (!varbinds.isArray())
            return Fail(error, QStringLiteral("notification.varbinds must be an array"));
        const QJsonArray array = varbinds.toArray();
        for (int i = 0; i < array.size(); i++)
        {
            if (!array.at(i).isObject())
                return Fail(error, QStringLiteral("notification.varbinds[%1] must be an object")
                                       .arg(i));
            AgentSim::Varbind vb;
            if (!ParseVarbind(array.at(i).toObject(), &vb, error))
                return false;
            out->varbinds.append(vb);
        }
    }
    return true;
}

bool ParseNotifications(const QJsonObject &root, QVector<Notification> *out,
                        QString *error)
{
    const QJsonValue value = root.value(QStringLiteral("notifications"));
    if (value.isUndefined())
        return true;
    if (!value.isArray())
        return Fail(error, QStringLiteral("notifications must be an array"));
    const QJsonArray array = value.toArray();
    for (int i = 0; i < array.size(); i++)
    {
        if (!array.at(i).isObject())
            return Fail(error, QStringLiteral("notifications[%1] must be an object")
                                   .arg(i));
        Notification item;
        if (!ParseNotification(array.at(i).toObject(), &item, error))
            return false;
        out->append(item);
    }
    return true;
}

bool ParseFaults(const QJsonObject &root, Faults *out, QString *error)
{
    const QJsonValue value = root.value(QStringLiteral("faults"));
    if (value.isUndefined())
        return true;
    if (!value.isObject())
        return Fail(error, QStringLiteral("faults must be an object"));
    const QJsonObject object = value.toObject();
    if (!ReadInt(object, QStringLiteral("dropEvery"), 0, 1000000,
                 &out->dropEvery, error) ||
        !ReadBool(object, QStringLiteral("truncate"), &out->truncate, error) ||
        !ReadInt(object, QStringLiteral("lossPercent"), 0, 100,
                 &out->lossPercent, error) ||
        !ReadInt(object, QStringLiteral("delayMinMs"), 0, 60000,
                 &out->delayMinMs, error) ||
        !ReadInt(object, QStringLiteral("delayMaxMs"), 0, 60000,
                 &out->delayMaxMs, error) ||
        !ReadInt(object, QStringLiteral("outageAtMs"), 0, 86400000,
                 &out->outageAtMs, error) ||
        !ReadInt(object, QStringLiteral("outageMs"), 0, 86400000,
                 &out->outageMs, error) ||
        !ReadInt(object, QStringLiteral("errorStatus"), 0, 18,
                 &out->errorStatus, error) ||
        !ReadInt(object, QStringLiteral("errorIndex"), 0, 1000,
                 &out->errorIndex, error) ||
        !ReadInt(object, QStringLiteral("rebootAtMs"), 0, 86400000,
                 &out->rebootAtMs, error))
        return false;
    if (out->delayMinMs > out->delayMaxMs)
        return Fail(error, QStringLiteral("faults.delayMinMs exceeds delayMaxMs"));
    if (out->errorStatus > 0 && out->errorIndex == 0)
        out->errorIndex = 1;
    return true;
}

bool ParseChecks(const QJsonObject &root, Checks *out, QString *error)
{
    const QJsonValue value = root.value(QStringLiteral("checks"));
    if (value.isUndefined())
        return true;
    if (!value.isObject())
        return Fail(error, QStringLiteral("checks must be an object"));
    const QJsonObject object = value.toObject();
    if (!ReadInt(object, QStringLiteral("minRequests"), 0, 100000000,
                 &out->minRequests, error) ||
        !ReadInt(object, QStringLiteral("maxRequests"), -1, 100000000,
                 &out->maxRequests, error) ||
        !ReadInt(object, QStringLiteral("minAnswered"), 0, 100000000,
                 &out->minAnswered, error) ||
        !ReadInt(object, QStringLiteral("maxAnswered"), -1, 100000000,
                 &out->maxAnswered, error) ||
        !ReadInt(object, QStringLiteral("minDropped"), 0, 100000000,
                 &out->minDropped, error) ||
        !ReadInt(object, QStringLiteral("minTrapsSent"), 0, 100000000,
                 &out->minTrapsSent, error) ||
        !ReadInt(object, QStringLiteral("minInformsAcked"), 0, 100000000,
                 &out->minInformsAcked, error) ||
        !ReadInt(object, QStringLiteral("minInformsFailed"), 0, 100000000,
                 &out->minInformsFailed, error) ||
        !ReadBool(object, QStringLiteral("rebooted"), &out->rebooted, error))
        return false;
    if (!ParseOverrides(object, QStringLiteral("setValues"), &out->setValues,
                        error))
        return false;
    return true;
}

}  // namespace

bool Parse(const QJsonObject &root, Scenario *scenario, QString *error)
{
    if (!scenario)
        return Fail(error, QStringLiteral("scenario output is missing"));
    Scenario result;
    if (!ReadString(root, QStringLiteral("name"), &result.name, error) ||
        !ReadInt(root, QStringLiteral("durationMs"), 0, 86400000,
                 &result.durationMs, error) ||
        !ReadString(root, QStringLiteral("bind"), &result.bind, error) ||
        !ReadInt(root, QStringLiteral("port"), 0, 65535,
                 &result.port, error) ||
        !ReadString(root, QStringLiteral("community"), &result.community, error) ||
        !ReadInt(root, QStringLiteral("tableRows"), 0, 10000,
                 &result.tableRows, error) ||
        !ReadInt(root, QStringLiteral("bulkCap"), 1, 1000,
                 &result.bulkCap, error))
        return false;
    if (root.contains(QStringLiteral("seed")))
    {
        const QJsonValue seed = root.value(QStringLiteral("seed"));
        if (!seed.isDouble() || std::floor(seed.toDouble()) != seed.toDouble() ||
            seed.toDouble() < 0 || seed.toDouble() > 4294967295.0)
            return Fail(error, QStringLiteral("seed must be an integer from 0 to 4294967295"));
        result.seed = quint32(seed.toDouble());
    }
    if (result.name.trimmed().isEmpty())
        result.name = QStringLiteral("scenario");
    if (result.bind.trimmed().isEmpty())
        return Fail(error, QStringLiteral("bind must not be empty"));
    if (!ParseOverrides(root, QStringLiteral("overrides"), &result.overrides,
                        error) ||
        !ParseFaults(root, &result.faults, error) ||
        !ParseNotifications(root, &result.notifications, error) ||
        !ParseChecks(root, &result.checks, error))
        return false;
    if (result.checks.maxRequests >= 0 &&
        result.checks.maxRequests < result.checks.minRequests)
        return Fail(error, QStringLiteral("checks.maxRequests is below minRequests"));
    if (result.checks.maxAnswered >= 0 &&
        result.checks.maxAnswered < result.checks.minAnswered)
        return Fail(error, QStringLiteral("checks.maxAnswered is below minAnswered"));
    *scenario = result;
    return true;
}

}  // namespace AgentScenario
