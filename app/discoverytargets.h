// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef DISCOVERYTARGETS_H
#define DISCOVERYTARGETS_H

#include <QHostAddress>
#include <QList>
#include <QNetworkAddressEntry>
#include <QNetworkInterface>
#include <QString>
#include <QVector>

/* Which addresses a discovery scan sends to.
 *
 * Pure functions over the interface data Discovery reads from Qt, so the
 * choice is testable without sockets: the scan itself (discovery.cpp) only
 * sends to what comes out of here. */
namespace DiscoveryTargets
{
// The same limit as a typed-in address range.
constexpr quint64 kMaxAddresses = 4096;

struct Target
{
    QHostAddress address;
    int scopeId = 0;    // IPv6 link-local destination: the interface
};

// Why LocalTargets could not return a normal IPv4 sweep (or an IPv6
// interface target list). None means the returned targets are the sweep.
enum class FallbackReason
{
    None,
    NoInterface,
    TooLarge
};

// One network interface, reduced to what the choice needs.
struct Link
{
    int index = 0;
    QNetworkInterface::InterfaceFlags flags;
    bool has_ipv6 = false;
    QList<QNetworkAddressEntry> entries;
};

// Every host address of one IPv4 subnet. The network and the broadcast
// address of a subnet with a prefix of 30 bits or more are left out. Empty
// when the entry is not IPv4, has no usable prefix, or the subnet holds
// more than kMaxAddresses host addresses; tooLarge reports the last case.
inline QVector<QHostAddress> SubnetHosts(const QNetworkAddressEntry &entry,
                                          bool *tooLarge = nullptr)
{
    if (tooLarge)
        *tooLarge = false;
    QVector<QHostAddress> hosts;

    const QHostAddress ip = entry.ip();
    if (ip.protocol() != QAbstractSocket::IPv4Protocol)
        return hosts;

    int prefix = entry.prefixLength();
    if (prefix < 0)
    {
        // An older Qt fills the netmask instead of the prefix length.
        const QHostAddress mask = entry.netmask();
        if (mask.protocol() != QAbstractSocket::IPv4Protocol)
            return hosts;
        prefix = 0;
        quint32 bits = mask.toIPv4Address();
        while (prefix < 32 && (bits & (0x80000000u >> prefix)))
            ++prefix;
    }
    if (prefix < 0 || prefix > 32)
        return hosts;

    const quint64 count = 1ULL << (32 - prefix);
    const quint64 keep = prefix <= 30 ? count - 2 : count;
    if (keep == 0)
        return hosts;
    if (keep > kMaxAddresses)
    {
        if (tooLarge)
            *tooLarge = true;
        return hosts;
    }

    const quint64 mask = prefix == 0 ? 0 : ~0ULL << (32 - prefix);
    const quint64 base = quint64(ip.toIPv4Address()) & mask;
    for (quint64 i = 0; i < count; ++i)
    {
        if (prefix <= 30 && (i == 0 || i == count - 1))
            continue;
        hosts.append(QHostAddress(quint32(base + i)));
    }
    return hosts;
}

// An interface a discovery probe may leave through: up, running and able
// to multicast, and neither the loop-back interface nor a point-to-point
// link such as a tunnel.
inline bool IsEligible(QNetworkInterface::InterfaceFlags flags)
{
    return flags.testFlag(QNetworkInterface::IsUp) &&
           flags.testFlag(QNetworkInterface::IsRunning) &&
           flags.testFlag(QNetworkInterface::CanMulticast) &&
           !flags.testFlag(QNetworkInterface::IsLoopBack) &&
           !flags.testFlag(QNetworkInterface::IsPointToPoint);
}

// A destination that belongs to one link: an IPv6 link-local unicast
// address, or a multicast address of interface-local or link-local scope.
inline bool IsLinkLocal(const QHostAddress &address)
{
    if (address.protocol() != QAbstractSocket::IPv6Protocol)
        return false;
    if (address.isMulticast())
        return (address.toIPv6Address().c[1] & 0x0f) <= 2;
    return address.isLinkLocal();
}

// The interface a request to a link-local address leaves through when the
// address itself names none (an address typed by hand): the first eligible
// interface with IPv6, or none.
inline int DefaultInterface(const QList<Link> &links)
{
    for (const Link &link : links)
        if (link.has_ipv6 && IsEligible(link.flags))
            return link.index;
    return 0;
}

// The interfaces of this computer, as the choice below reads them.
inline QList<Link> ReadLinks()
{
    QList<Link> links;
    const auto interfaces = QNetworkInterface::allInterfaces();
    for (const QNetworkInterface &iface : interfaces)
    {
        Link link;
        link.index = int(iface.index());
        link.flags = iface.flags();
        link.entries = iface.addressEntries();
        for (const QNetworkAddressEntry &entry : link.entries)
            if (entry.ip().protocol() == QAbstractSocket::IPv6Protocol)
                link.has_ipv6 = true;
        links.append(link);
    }
    return links;
}

// The targets of a "Local subnet(s)" scan.
//
// IPv4: every host address of the computer's own IPv4 subnets, one request
// per address, the way network management systems scan. When those hold
// more than kMaxAddresses addresses, or no local IPv4 subnet was found, the
// local broadcast address is used and fallback says which case happened.
//
// IPv6: a subnet holds 2^64 addresses, so the all-nodes multicast address
// (RFC 4291, section 2.7.1) is used, once per eligible interface. A
// link-local multicast address belongs to one link, so each request names
// its interface; when no eligible interface with IPv6 exists, no IPv6 target
// is returned rather than an unscoped link-local multicast that the kernel
// would reject.
inline QVector<Target> LocalTargets(const QList<Link> &links, bool ipv4,
                                    FallbackReason *fallback = nullptr)
{
    if (fallback)
        *fallback = FallbackReason::None;
    QVector<Target> targets;

    if (ipv4)
    {
        QVector<QHostAddress> known;
        bool too_large = false;
        const auto append = [&targets, &known](const Target &target) {
            // Two interfaces can share a subnet: each address once.
            if (!known.contains(target.address))
            {
                known.append(target.address);
                targets.append(target);
            }
        };
        for (const Link &link : links)
        {
            if (!IsEligible(link.flags))
                continue;
            for (const QNetworkAddressEntry &entry : link.entries)
            {
                bool entry_too_large = false;
                const QVector<QHostAddress> hosts =
                    SubnetHosts(entry, &entry_too_large);
                if (entry_too_large)
                    too_large = true;
                for (const QHostAddress &host : hosts)
                    append(Target{host, 0});
            }
        }
        const bool size_fallback =
            too_large || quint64(targets.size()) > kMaxAddresses;
        if (size_fallback || targets.isEmpty())
        {
            targets.clear();
            targets.append(
                Target{QHostAddress(QStringLiteral("255.255.255.255")), 0});
            if (fallback)
                *fallback = size_fallback ? FallbackReason::TooLarge
                                          : FallbackReason::NoInterface;
        }
        return targets;
    }

    const QHostAddress allNodes(QStringLiteral("ff02::1"));
    for (const Link &link : links)
        if (link.has_ipv6 && IsEligible(link.flags))
            targets.append(Target{allNodes, link.index});
    if (targets.isEmpty() && fallback)
        *fallback = FallbackReason::NoInterface;
    return targets;
}
} // namespace DiscoveryTargets

#endif /* DISCOVERYTARGETS_H */
