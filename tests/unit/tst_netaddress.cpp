// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// What the address field accepts.
//
// The point of these cases is not the regex: it is that the dialog refuses a
// value that cannot work at the moment the user accepts it, in words that name
// the cause and the remedy. "c" is the interesting one -- it is a legal
// single-label DNS name, so no shape check can reject it; only resolution can.

#include <QtTest>

#include "netaddress.h"

class TestNetAddress : public QObject
{
    Q_OBJECT

private slots:
    void classifiesLiterals();
    void classifiesNames();
    void rejectsImpossibleStrings();
    void normalizesBracketedIpv6();
    void portMustBeDecimalInRange();

    void problemNamesTheCause();
    void unresolvableNameIsRefused();
    void shapeOnlyModeAllowsAnUnresolvedName();
};

void TestNetAddress::classifiesLiterals()
{
    QCOMPARE(NetAddress::Classify(QStringLiteral("192.0.2.10")),
             NetAddress::Kind::Ipv4);
    QCOMPARE(NetAddress::Classify(QStringLiteral("255.255.255.255")),
             NetAddress::Kind::Ipv4);
    QCOMPARE(NetAddress::Classify(QStringLiteral("::1")),
             NetAddress::Kind::Ipv6);
    QCOMPARE(NetAddress::Classify(QStringLiteral("fe80::1%eth0")),
             NetAddress::Kind::Ipv6);
    QCOMPARE(NetAddress::Classify(QStringLiteral("[::1]")),
             NetAddress::Kind::Ipv6);

    // A numeric group above 255 is a mistyped address, not a host name.
    QCOMPARE(NetAddress::Classify(QStringLiteral("192.0.2.300")),
             NetAddress::Kind::Invalid);
    QCOMPARE(NetAddress::Classify(QStringLiteral("192.0.2")),
             NetAddress::Kind::Invalid);
}

void TestNetAddress::classifiesNames()
{
    QCOMPARE(NetAddress::Classify(QStringLiteral("switch-01")),
             NetAddress::Kind::Hostname);
    QCOMPARE(NetAddress::Classify(QStringLiteral("switch-01.example.net")),
             NetAddress::Kind::Hostname);
    QCOMPARE(NetAddress::Classify(QStringLiteral("sw_01.example.net")),
             NetAddress::Kind::Hostname);
    QCOMPARE(NetAddress::Classify(QStringLiteral("localhost")),
             NetAddress::Kind::Hostname);

    // A label may not start or end with a hyphen (RFC 1123).
    QCOMPARE(NetAddress::Classify(QStringLiteral("-bad.example.net")),
             NetAddress::Kind::Invalid);
    QCOMPARE(NetAddress::Classify(QStringLiteral("bad-.example.net")),
             NetAddress::Kind::Invalid);
}

void TestNetAddress::rejectsImpossibleStrings()
{
    QCOMPARE(NetAddress::Classify(QString()), NetAddress::Kind::Empty);
    QCOMPARE(NetAddress::Classify(QStringLiteral("   ")),
             NetAddress::Kind::Empty);
    QCOMPARE(NetAddress::Classify(QStringLiteral("a b")),
             NetAddress::Kind::Invalid);
    QCOMPARE(NetAddress::Classify(QStringLiteral("192.0.2.1/161")),
             NetAddress::Kind::Invalid);
    QCOMPARE(NetAddress::Classify(QStringLiteral("host!")),
             NetAddress::Kind::Invalid);
    QCOMPARE(NetAddress::Classify(QStringLiteral("::1::2")),
             NetAddress::Kind::Invalid);
}

void TestNetAddress::normalizesBracketedIpv6()
{
    QCOMPARE(NetAddress::Normalized(QStringLiteral("  [::1]  ")),
             QStringLiteral("::1"));
    QCOMPARE(NetAddress::Normalized(QStringLiteral("192.0.2.1")),
             QStringLiteral("192.0.2.1"));
}

void TestNetAddress::portMustBeDecimalInRange()
{
    QVERIFY(NetAddress::IsValidPort(QStringLiteral("161")));
    QVERIFY(NetAddress::IsValidPort(QStringLiteral("1")));
    QVERIFY(NetAddress::IsValidPort(QStringLiteral("65535")));

    QVERIFY(!NetAddress::IsValidPort(QString()));
    QVERIFY(!NetAddress::IsValidPort(QStringLiteral("0")));
    QVERIFY(!NetAddress::IsValidPort(QStringLiteral("65536")));
    QVERIFY(!NetAddress::IsValidPort(QStringLiteral("16x")));
    QVERIFY(!NetAddress::IsValidPort(QStringLiteral("-1")));
}

void TestNetAddress::problemNamesTheCause()
{
    // Each failure mode names its specific cause, not one generic sentence.
    const QString empty = NetAddress::DescribeProblem(QString());
    QVERIFY(empty.contains(QStringLiteral("empty")));
    QVERIFY(empty.contains(QStringLiteral("192.0.2.10")));

    const QString spaces = NetAddress::DescribeProblem(QStringLiteral("a b"));
    QVERIFY(spaces.contains(QStringLiteral("space")));

    const QString slash =
        NetAddress::DescribeProblem(QStringLiteral("192.0.2.1/161"));
    QVERIFY(slash.contains(QStringLiteral("/")));
    QVERIFY(slash.contains(QStringLiteral("port"), Qt::CaseInsensitive));

    const QString range =
        NetAddress::DescribeProblem(QStringLiteral("192.0.2.300"));
    QVERIFY(range.contains(QStringLiteral("0 and 255")));

    // A literal is usable and produces no complaint.
    QVERIFY(NetAddress::DescribeProblem(QStringLiteral("192.0.2.10")).isEmpty());
    QVERIFY(NetAddress::DescribeProblem(QStringLiteral("::1")).isEmpty());
    // The bracketed form is what people type out of a URL: the profile
    // dialog's accept must take it too (it failed in the field once).
    QVERIFY(NetAddress::DescribeProblem(QStringLiteral("[::1]")).isEmpty());
    QCOMPARE(NetAddress::DescribeProblem(QStringLiteral("[::1]")),
             NetAddress::DescribeProblem(QStringLiteral("::1")));
}

void TestNetAddress::unresolvableNameIsRefused()
{
    // Pin the resolver: a live lookup of ".invalid" is deterministic per
    // RFC 2606 on a well-behaved resolver, but a wildcarding resolver
    // (some ISP resolvers answer every name) would flip the case. The
    // hook answers "does not resolve" and the test checks the refusal
    // wording instead of the network.
    NetAddress::SetResolverForTests(
        [](const QString &) { return false; });
    // ".invalid" is reserved by RFC 2606 and guaranteed not to resolve, so this
    // case is deterministic even on a machine with a search domain.
    const QString problem = NetAddress::DescribeProblem(
        QStringLiteral("no-such-agent.invalid"));

    QVERIFY(!problem.isEmpty());
    QVERIFY(problem.contains(QStringLiteral("cannot resolve")));
    QVERIFY(problem.contains(QStringLiteral("numeric address")));
}

void TestNetAddress::shapeOnlyModeAllowsAnUnresolvedName()
{
    // The live editor wants to know only "is this the right kind of string".
    // Resolution belongs to the accept path, where a DNS failure can be
    // reported with a message and the dialog stays open.
    QVERIFY(NetAddress::DescribeProblem(QStringLiteral("switch-01.example.net"),
                                        /*allowUnresolved=*/true)
                .isEmpty());

    // Shape failures are still reported in that mode.
    QVERIFY(!NetAddress::DescribeProblem(QStringLiteral("a b"),
                                         /*allowUnresolved=*/true)
                 .isEmpty());
}

QTEST_GUILESS_MAIN(TestNetAddress)
#include "tst_netaddress.moc"
