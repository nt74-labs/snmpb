// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "netaddress.h"
#include <QCoreApplication>

#include <QStringList>

#include <cstring>

#ifdef _WIN32
#  include <winsock2.h>
#  include <ws2tcpip.h>
#else
#  include <arpa/inet.h>
#  include <netdb.h>
#  include <sys/socket.h>
#  include <sys/types.h>
#endif

namespace
{

// nullptr = the system resolver; a test seam pins DNS behaviour.
NetAddress::ResolverHook resolver_hook = nullptr;

bool IsAsciiDigit(const QChar ch)
{
    return ch >= QLatin1Char('0') && ch <= QLatin1Char('9');
}

// Dotted quad, checked by hand rather than by a regex so the 0..255 range can
// be reported precisely ("192.0.2.300" is not a name either).
bool IsIpv4Literal(const QString &text, bool *lookedNumeric)
{
    const QStringList parts = text.split(QLatin1Char('.'));

    bool numeric = !parts.isEmpty();
    for (const QString &part : parts)
    {
        if (part.isEmpty())
            numeric = false;

        for (const QChar ch : part)
            if (!IsAsciiDigit(ch))
                numeric = false;
    }

    if (numeric && lookedNumeric)
        *lookedNumeric = true;

    if (parts.size() != 4)
        return false;

    for (const QString &part : parts)
    {
        if (part.isEmpty() || part.size() > 3)
            return false;

        for (const QChar ch : part)
            if (!IsAsciiDigit(ch))
                return false;

        bool ok = false;
        const int value = part.toInt(&ok);
        if (!ok || value > 255)
            return false;
    }

    return true;
}

// RFC 1123 host name: labels of letters, digits, hyphens and (because real
// device names use them) underscores; at most 63 characters per label and 253
// for the whole name; a label may not start or end with a hyphen.
bool IsHostname(const QString &text)
{
    QString name = text;
    if (name.endsWith(QLatin1Char('.')))
        name.chop(1);

    if (name.isEmpty() || name.size() > 253)
        return false;

    const QStringList labels = name.split(QLatin1Char('.'));
    for (const QString &label : labels)
    {
        if (label.isEmpty() || label.size() > 63)
            return false;

        if (label.startsWith(QLatin1Char('-')) ||
            label.endsWith(QLatin1Char('-')))
            return false;

        for (const QChar ch : label)
        {
            const bool allowed =
                (ch >= QLatin1Char('a') && ch <= QLatin1Char('z')) ||
                (ch >= QLatin1Char('A') && ch <= QLatin1Char('Z')) ||
                IsAsciiDigit(ch) || ch == QLatin1Char('-') ||
                ch == QLatin1Char('_');

            if (!allowed)
                return false;
        }
    }

    return true;
}

}  // namespace

namespace NetAddress
{

void SetResolverForTests(ResolverHook hook)
{
    resolver_hook = hook;
}


QString Normalized(const QString &text)
{
    QString value = text.trimmed();

    // [::1] is how an IPv6 literal is written where a colon would be
    // ambiguous (a URL). People type it into address fields, so accept it.
    if (value.size() >= 2 && value.startsWith(QLatin1Char('[')) &&
        value.endsWith(QLatin1Char(']')))
        value = value.mid(1, value.size() - 2);

    return value;
}

Kind Classify(const QString &text)
{
    const QString value = Normalized(text);

    if (value.isEmpty())
        return Kind::Empty;

    // Anything with a colon is an IPv6 attempt. The zone identifier
    // (fe80::1%eth0) is a local interface name, not part of the address.
    if (value.contains(QLatin1Char(':')))
    {
        QString literal = value;
        const int zone = literal.indexOf(QLatin1Char('%'));
        if (zone >= 0)
            literal.truncate(zone);

        unsigned char buffer[16];
        return inet_pton(AF_INET6, literal.toLatin1().constData(), buffer) == 1
                   ? Kind::Ipv6
                   : Kind::Invalid;
    }

    bool lookedNumeric = false;
    const bool ipv4 = IsIpv4Literal(value, &lookedNumeric);
    if (ipv4)
        return Kind::Ipv4;

    // Four dotted numeric groups that failed the range check are a mistyped
    // address, not a host name -- saying "not a DNS name" there would send the
    // user looking in the wrong place.
    if (lookedNumeric && value.contains(QLatin1Char('.')))
        return Kind::Invalid;

    if (IsHostname(value))
        return Kind::Hostname;

    return Kind::Invalid;
}

bool IsValidPort(const QString &text)
{
    const QString value = text.trimmed();
    if (value.isEmpty())
        return false;

    bool ok = false;
    const int port = value.toInt(&ok);

    return ok && port >= 1 && port <= 65535;
}

bool Resolves(const QString &text)
{
    // Test seam first: a hook answers without touching the network.
    if (resolver_hook)
        return resolver_hook(Normalized(text));
    const QString value = Normalized(text);
    if (value.isEmpty())
        return false;

    struct addrinfo hints;
    memset(&hints, 0, sizeof(hints));
    hints.ai_family = AF_UNSPEC;
    hints.ai_socktype = SOCK_DGRAM;

    struct addrinfo *result = nullptr;
    const int rc = getaddrinfo(value.toLatin1().constData(), nullptr, &hints,
                               &result);
    if (result)
        freeaddrinfo(result);

    return rc == 0;
}

QString DescribeProblem(const QString &text, bool allowUnresolved)
{
    const QString value = Normalized(text);

    switch (Classify(value))
    {
    case Kind::Empty:
        return QCoreApplication::translate("NetAddress", 
            "The agent address is empty. Enter an IP address (for example "
            "192.0.2.10) or a DNS name (for example switch-01.example.net).");

    case Kind::Ipv4:
    case Kind::Ipv6:
        return QString();

    case Kind::Hostname:
        if (allowUnresolved)
            return QString();

        if (Resolves(value))
            return QString();

        return QCoreApplication::translate("NetAddress", 
                   "\"%1\" is a valid DNS name but this machine cannot resolve "
                   "it. Check the spelling, or enter the numeric address "
                   "(for example 192.0.2.10).")
            .arg(value);

    case Kind::Invalid:
        break;
    }

    if (value.contains(QLatin1Char(' ')) || value.contains(QLatin1Char('\t')))
        return QCoreApplication::translate("NetAddress", 
            "The agent address contains a space. An IP address or a DNS name "
            "cannot contain spaces.");

    // A slash would be read as the port separator by the SNMP library.
    if (value.contains(QLatin1Char('/')))
        return QCoreApplication::translate("NetAddress", 
            "The agent address contains \"/\". The port has its own field; "
            "remove the \"/\" and the number after it.");

    const QStringList groups = value.split(QLatin1Char('.'));
    bool numeric = groups.size() == 4;
    for (const QString &group : groups)
        if (group.isEmpty() || group.size() > 4)
            numeric = false;

    if (numeric)
        return QCoreApplication::translate("NetAddress", 
                   "\"%1\" is not a valid IPv4 address: each of the four parts "
                   "must be a number between 0 and 255.")
            .arg(value);

    return QCoreApplication::translate("NetAddress", 
               "\"%1\" is neither an IP address nor a DNS name. A DNS name is "
               "made of letters, digits, hyphens and underscores, separated by "
               "dots (for example switch-01.example.net).")
        .arg(value);
}

}  // namespace NetAddress
