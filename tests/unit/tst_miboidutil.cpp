// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include "miboidutil.h"

class TestMibOidUtil : public QObject
{
    Q_OBJECT

private slots:
    void normalizesLeadingDot();
    void lastArc();
    void displayLabel();
    void bestNodeMatchesExactAndInstance();
    void bestNodeDoesNotMatchAcrossArcBoundary();
    void returnsEmptyWhenNothingMatches();
    void rootAloneDoesNotMatchDescendants();
};

void TestMibOidUtil::normalizesLeadingDot()
{
    QCOMPARE(MibOidUtil::NormalizeInput(QStringLiteral(" .1.3.6.1.2.1.1.5.0 ")),
             QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QCOMPARE(MibOidUtil::NormalizeInput(QStringLiteral("...")), QString());
}

void TestMibOidUtil::lastArc()
{
    QCOMPARE(MibOidUtil::LastArc(QStringLiteral("1.3.6.1.2.1.2")),
             QStringLiteral("2"));
    QCOMPARE(MibOidUtil::LastArc(QStringLiteral("iso")), QStringLiteral("iso"));
    QCOMPARE(MibOidUtil::LastArc(QString()), QString());
}

void TestMibOidUtil::displayLabel()
{
    QCOMPARE(MibOidUtil::DisplayLabel(QStringLiteral("org"),
                                      QStringLiteral("1.3"), false),
             QStringLiteral("org"));
    QCOMPARE(MibOidUtil::DisplayLabel(QStringLiteral("org"),
                                      QStringLiteral("1.3"), true),
             QStringLiteral("org(3)"));
    QCOMPARE(MibOidUtil::DisplayLabel(QStringLiteral("iso"),
                                      QStringLiteral("1"), true),
             QStringLiteral("iso(1)"));
    QCOMPARE(MibOidUtil::DisplayLabel(QStringLiteral("label"), QString(), true),
             QStringLiteral("label"));
    QCOMPARE(MibOidUtil::DisplayLabel(QString(), QStringLiteral("1.3"), true),
             QStringLiteral("3"));
}

void TestMibOidUtil::bestNodeMatchesExactAndInstance()
{
    const QStringList candidates = {
        QStringLiteral("1"),
        QStringLiteral("1.3.6.1.2.1.1"),
        QStringLiteral("1.3.6.1.2.1.1.5"),
        QStringLiteral("1.3.6.1.2.1.1.5.1"),
    };

    QCOMPARE(MibOidUtil::BestNodeOid(QStringLiteral("1.3.6.1.2.1.1.5"),
                                     candidates),
             QStringLiteral("1.3.6.1.2.1.1.5"));
    QCOMPARE(MibOidUtil::BestNodeOid(QStringLiteral("1.3.6.1.2.1.1.5.0"),
                                     candidates),
             QStringLiteral("1.3.6.1.2.1.1.5"));
    QCOMPARE(MibOidUtil::BestNodeOid(QStringLiteral(".1.3.6.1.2.1.1.5"),
                                     candidates),
             QStringLiteral("1.3.6.1.2.1.1.5"));
}

void TestMibOidUtil::bestNodeDoesNotMatchAcrossArcBoundary()
{
    const QStringList candidates = {
        QStringLiteral("1.3.6.1.2.1.1"),
        QStringLiteral("1.3.6.1.2.1"),
    };

    QCOMPARE(MibOidUtil::BestNodeOid(QStringLiteral("1.3.6.1.2.1.10.0"),
                                     candidates),
             QStringLiteral("1.3.6.1.2.1"));
}

void TestMibOidUtil::returnsEmptyWhenNothingMatches()
{
    const QStringList candidates = {
        QStringLiteral("1.3.6.1.4.1"),
    };

    QVERIFY(MibOidUtil::BestNodeOid(QStringLiteral("1.3.6.99"), candidates)
                .isEmpty());
    QVERIFY(MibOidUtil::BestNodeOid(QString(), candidates).isEmpty());
}

void TestMibOidUtil::rootAloneDoesNotMatchDescendants()
{
    const QStringList candidates = {QStringLiteral("1")};
    QVERIFY(MibOidUtil::BestNodeOid(QStringLiteral("1.3.6.1.4.1.99999.1"),
                                    candidates).isEmpty());
    QCOMPARE(MibOidUtil::BestNodeOid(QStringLiteral("1"), candidates),
             QStringLiteral("1"));
}

QTEST_GUILESS_MAIN(TestMibOidUtil)
#include "tst_miboidutil.moc"
