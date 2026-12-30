// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Where a "Local subnet(s)" discovery scan sends to.
//
// A scan used to be one broadcast to 255.255.255.255 and one multicast to
// ff02::1 without an interface. On macOS the second send to ff02::1 fails
// when no interface is named, and the scan ended without a word. These
// cases pin the replacement: every host of the computer's own IPv4
// subnets, and ff02::1 once per interface with that interface named.

#include <QtTest>

#include <QNetworkAddressEntry>
#include <QNetworkInterface>

#include "discoverytargets.h"

namespace
{
using DiscoveryTargets::FallbackReason;
using DiscoveryTargets::Link;

QNetworkAddressEntry Entry(const QString &ip, int prefix)
{
    QNetworkAddressEntry entry;
    entry.setIp(QHostAddress(ip));
    entry.setPrefixLength(prefix);
    return entry;
}

QNetworkInterface::InterfaceFlags Up()
{
    return QNetworkInterface::IsUp | QNetworkInterface::IsRunning |
           QNetworkInterface::CanMulticast | QNetworkInterface::CanBroadcast;
}

QStringList Text(const QVector<DiscoveryTargets::Target> &targets)
{
    QStringList out;
    for (const DiscoveryTargets::Target &target : targets)
        out << target.address.toString() + QLatin1Char('%') +
                   QString::number(target.scopeId);
    return out;
}

Link Ethernet(int index, const QNetworkAddressEntry &entry)
{
    Link link;
    link.index = index;
    link.flags = Up();
    link.has_ipv6 = true;
    link.entries << entry;
    return link;
}
} // namespace

class TestDiscoveryTargets : public QObject
{
    Q_OBJECT

private slots:
    void subnetSkipsNetworkAndBroadcast();
    void subnetKeepsEveryAddressOfSmallSubnets();
    void subnetRejectsWhatIsTooLargeOrNotIPv4();
    void subnetFallsBackToNetmaskWhenPrefixIsMissing();
    void localIPv4SweepsTheOwnSubnets();
    void localIPv4FallsBackToBroadcastWhenTooLarge();
    void localIPv4FallsBackWhenOneSubnetIsTooLarge();
    void localIPv4FallsBackToBroadcastWithoutEligibleInterface();
    void localIPv6NamesEachInterface();
    void localIPv6WithoutInterfaceSendsNothing();
    void tunnelsAndLoopbackAreSkipped();
    void readLinksSeesThisComputer();
    void linkLocalAddressesAreToldApart();
    void defaultInterfaceIsTheFirstWithIPv6();
};

void TestDiscoveryTargets::subnetSkipsNetworkAndBroadcast()
{
    const QVector<QHostAddress> hosts =
        DiscoveryTargets::SubnetHosts(Entry(QStringLiteral("192.0.2.77"), 24));

    QCOMPARE(hosts.size(), 254);
    QCOMPARE(hosts.first().toString(), QStringLiteral("192.0.2.1"));
    QCOMPARE(hosts.last().toString(), QStringLiteral("192.0.2.254"));
}

void TestDiscoveryTargets::subnetKeepsEveryAddressOfSmallSubnets()
{
    QCOMPARE(DiscoveryTargets::SubnetHosts(
                 Entry(QStringLiteral("192.0.2.1"), 31)).size(), 2);
    QCOMPARE(DiscoveryTargets::SubnetHosts(
                 Entry(QStringLiteral("192.0.2.9"), 32)).size(), 1);
    QCOMPARE(DiscoveryTargets::SubnetHosts(
                 Entry(QStringLiteral("192.0.2.1"), 30)).size(), 2);
}

void TestDiscoveryTargets::subnetRejectsWhatIsTooLargeOrNotIPv4()
{
    // 65 534 host addresses: above the 4 096 limit of a typed-in range.
    bool tooLarge = false;
    QVERIFY(DiscoveryTargets::SubnetHosts(
                Entry(QStringLiteral("192.0.2.3"), 16), &tooLarge).isEmpty());
    QVERIFY(tooLarge);
    QVERIFY(DiscoveryTargets::SubnetHosts(
                Entry(QStringLiteral("2001:db8::1"), 64)).isEmpty());
}

void TestDiscoveryTargets::subnetFallsBackToNetmaskWhenPrefixIsMissing()
{
    QNetworkAddressEntry entry;
    entry.setIp(QHostAddress(QStringLiteral("192.0.2.77")));
    entry.setPrefixLength(-1);
    entry.setNetmask(QHostAddress(QStringLiteral("255.255.255.0")));
    const QVector<QHostAddress> hosts = DiscoveryTargets::SubnetHosts(entry);
    QCOMPARE(hosts.size(), 254);
    QCOMPARE(hosts.first().toString(), QStringLiteral("192.0.2.1"));
}

void TestDiscoveryTargets::localIPv4SweepsTheOwnSubnets()
{
    QList<Link> links;
    links << Ethernet(5, Entry(QStringLiteral("192.0.2.10"), 24))
          << Ethernet(6, Entry(QStringLiteral("198.51.100.1"), 30));
    FallbackReason fallback = FallbackReason::TooLarge;

    const QVector<DiscoveryTargets::Target> targets =
        DiscoveryTargets::LocalTargets(links, true, &fallback);

    QCOMPARE(fallback, FallbackReason::None);
    QCOMPARE(targets.size(), 256);
    QCOMPARE(targets.first().address.toString(), QStringLiteral("192.0.2.1"));
    QCOMPARE(targets.last().address.toString(),
             QStringLiteral("198.51.100.2"));
    QCOMPARE(targets.last().scopeId, 0);
}

void TestDiscoveryTargets::localIPv4FallsBackToBroadcastWhenTooLarge()
{
    QList<Link> links;
    links << Ethernet(5, Entry(QStringLiteral("198.51.100.3"), 20))
          << Ethernet(6, Entry(QStringLiteral("192.0.2.10"), 24));
    FallbackReason fallback = FallbackReason::None;

    const QVector<DiscoveryTargets::Target> targets =
        DiscoveryTargets::LocalTargets(links, true, &fallback);

    QCOMPARE(fallback, FallbackReason::TooLarge);
    QCOMPARE(Text(targets), QStringList{QStringLiteral("255.255.255.255%0")});
}

void TestDiscoveryTargets::localIPv4FallsBackWhenOneSubnetIsTooLarge()
{
    // A /16 cannot be swept host by host, but its presence must still force
    // the broadcast fallback even when another interface has a small subnet.
    QList<Link> links;
    links << Ethernet(5, Entry(QStringLiteral("198.51.100.3"), 16))
          << Ethernet(6, Entry(QStringLiteral("192.0.2.10"), 24));
    FallbackReason fallback = FallbackReason::None;

    const QVector<DiscoveryTargets::Target> targets =
        DiscoveryTargets::LocalTargets(links, true, &fallback);

    QCOMPARE(fallback, FallbackReason::TooLarge);
    QCOMPARE(Text(targets), QStringList{QStringLiteral("255.255.255.255%0")});
}

void TestDiscoveryTargets::localIPv4FallsBackToBroadcastWithoutEligibleInterface()
{
    // Only the loop-back interface has an IPv4 address.
    Link loopback;
    loopback.index = 1;
    loopback.flags = Up() | QNetworkInterface::IsLoopBack;
    loopback.entries << Entry(QStringLiteral("127.0.0.1"), 8);
    FallbackReason fallback = FallbackReason::None;

    const QVector<DiscoveryTargets::Target> targets =
        DiscoveryTargets::LocalTargets(QList<Link>{loopback}, true, &fallback);

    QCOMPARE(fallback, FallbackReason::NoInterface);
    QCOMPARE(targets.size(), 1);
    QCOMPARE(targets.first().address.toString(),
             QStringLiteral("255.255.255.255"));
}

void TestDiscoveryTargets::localIPv6NamesEachInterface()
{
    QList<Link> links;
    links << Ethernet(5, Entry(QStringLiteral("192.0.2.10"), 24))
          << Ethernet(7, Entry(QStringLiteral("198.51.100.1"), 24));
    FallbackReason fallback = FallbackReason::TooLarge;

    const QVector<DiscoveryTargets::Target> targets =
        DiscoveryTargets::LocalTargets(links, false, &fallback);

    QCOMPARE(fallback, FallbackReason::None);
    QCOMPARE(Text(targets), QStringList({QStringLiteral("ff02::1%5"),
                                         QStringLiteral("ff02::1%7")}));
}

void TestDiscoveryTargets::localIPv6WithoutInterfaceSendsNothing()
{
    QList<Link> links;
    links << Ethernet(5, Entry(QStringLiteral("192.0.2.10"), 24));
    links.last().has_ipv6 = false;
    FallbackReason fallback = FallbackReason::None;

    QVERIFY(DiscoveryTargets::LocalTargets(links, false, &fallback).isEmpty());
    QCOMPARE(fallback, FallbackReason::NoInterface);
}

void TestDiscoveryTargets::tunnelsAndLoopbackAreSkipped()
{
    Link tunnel;
    tunnel.index = 9;
    tunnel.flags = Up() | QNetworkInterface::IsPointToPoint;
    tunnel.has_ipv6 = true;
    tunnel.entries << Entry(QStringLiteral("198.51.100.1"), 24);

    Link loopback;
    loopback.index = 1;
    loopback.flags = Up() | QNetworkInterface::IsLoopBack;
    loopback.has_ipv6 = true;
    loopback.entries << Entry(QStringLiteral("127.0.0.1"), 8);

    Link down;
    down.index = 11;
    down.flags = QNetworkInterface::IsUp | QNetworkInterface::CanMulticast;
    down.entries << Entry(QStringLiteral("192.0.2.10"), 24);

    const QList<Link> links{tunnel, loopback, down};

    // IPv4: nothing eligible, so the broadcast is used.
    FallbackReason fallback = FallbackReason::None;
    const QVector<DiscoveryTargets::Target> v4 =
        DiscoveryTargets::LocalTargets(links, true, &fallback);
    QCOMPARE(fallback, FallbackReason::NoInterface);
    QCOMPARE(v4.size(), 1);

    // IPv6: no interface is named, so nothing is sent rather than an
    // unscoped link-local multicast destination.
    fallback = FallbackReason::None;
    QVERIFY(DiscoveryTargets::LocalTargets(links, false, &fallback).isEmpty());
    QCOMPARE(fallback, FallbackReason::NoInterface);
}

void TestDiscoveryTargets::readLinksSeesThisComputer()
{
    const QList<Link> links = DiscoveryTargets::ReadLinks();

    QVERIFY(!links.isEmpty());
    for (const Link &link : links)
        QCOMPARE(link.flags, QNetworkInterface::interfaceFromIndex(
                                  unsigned(link.index)).flags());
}

void TestDiscoveryTargets::linkLocalAddressesAreToldApart()
{
    using DiscoveryTargets::IsLinkLocal;

    QVERIFY(IsLinkLocal(QHostAddress(QStringLiteral("ff02::1"))));
    QVERIFY(IsLinkLocal(QHostAddress(QStringLiteral("ff01::1"))));
    QVERIFY(IsLinkLocal(QHostAddress(QStringLiteral("fe80::1"))));
    QVERIFY(!IsLinkLocal(QHostAddress(QStringLiteral("ff05::1"))));
    QVERIFY(!IsLinkLocal(QHostAddress(QStringLiteral("ff0e::1"))));
    QVERIFY(!IsLinkLocal(QHostAddress(QStringLiteral("2001:db8::1"))));
    QVERIFY(!IsLinkLocal(QHostAddress(QStringLiteral("192.0.2.1"))));
}

void TestDiscoveryTargets::defaultInterfaceIsTheFirstWithIPv6()
{
    QList<Link> links;
    Link ipv4Only = Ethernet(3, Entry(QStringLiteral("192.0.2.10"), 24));
    ipv4Only.has_ipv6 = false;
    links << ipv4Only << Ethernet(4, Entry(QStringLiteral("192.0.2.11"), 24))
          << Ethernet(6, Entry(QStringLiteral("192.0.2.12"), 24));

    QCOMPARE(DiscoveryTargets::DefaultInterface(links), 4);
    QCOMPARE(DiscoveryTargets::DefaultInterface(QList<Link>{ipv4Only}), 0);
    QCOMPARE(DiscoveryTargets::DefaultInterface(QList<Link>{}), 0);
}
QTEST_GUILESS_MAIN(TestDiscoveryTargets)
#include "tst_discoverytargets.moc"
