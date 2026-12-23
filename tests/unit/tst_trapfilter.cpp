// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include "trapfilter.h"

class TestTrapFilter : public QObject
{
    Q_OBJECT

private slots:
    void oidMatchesSubtree();
    void sourceMatchesDisplayedAddress();
    void varbindMatchesValue();
    void unmatchedReturnsEmpty();
};

void TestTrapFilter::oidMatchesSubtree()
{
    const QStringList rules{TrapFilter::OidRule(QStringLiteral("1.3.6.1.4.1.1773"))};

    QCOMPARE(TrapFilter::Match(rules, QStringLiteral("1.3.6.1.4.1.1773.1.2"),
                               QStringLiteral("192.0.2.10"), {}),
             QStringLiteral("oid:1.3.6.1.4.1.1773"));
    QVERIFY(TrapFilter::Match(rules, QStringLiteral("1.3.6.1.4.1.17731.2"),
                              QStringLiteral("192.0.2.10"), {}).isEmpty());
}

void TestTrapFilter::sourceMatchesDisplayedAddress()
{
    const QStringList rules{TrapFilter::SourceRule(QStringLiteral("192.0.2.10"))};

    QCOMPARE(TrapFilter::Match(rules, QStringLiteral("1.3.6.1.6.3.1.1.5.3"),
                               QStringLiteral("192.0.2.10"), {}),
             QStringLiteral("source:192.0.2.10"));
    QCOMPARE(TrapFilter::Match(rules, QStringLiteral("1.3.6.1.6.3.1.1.5.3"),
                               QStringLiteral("agent.example/192.0.2.10"), {}),
             QStringLiteral("source:192.0.2.10"));
}

void TestTrapFilter::varbindMatchesValue()
{
    const QStringList rules{TrapFilter::VarbindRule(QStringLiteral("linkDown"))};

    QCOMPARE(TrapFilter::Match(rules, QStringLiteral("1.3.6.1.2.1.1.1.0"),
                               QStringLiteral("192.0.2.10"),
                               QStringList() << QStringLiteral("ifOperStatus.3: linkDown")),
             QStringLiteral("varbind:linkDown"));
}

void TestTrapFilter::unmatchedReturnsEmpty()
{
    const QStringList rules{TrapFilter::SourceRule(QStringLiteral("192.0.2.10"))};
    QVERIFY(TrapFilter::Match(rules, QStringLiteral("1.3.6.1.2.1.1.1.0"),
                              QStringLiteral("192.0.2.11"), {}).isEmpty());
}

QTEST_APPLESS_MAIN(TestTrapFilter)
#include "tst_trapfilter.moc"
