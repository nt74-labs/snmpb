// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include "mibreparer.h"

class TestMibRepair : public QObject
{
    Q_OBJECT

private slots:
    void oddCommentDashesAreMadeEven();
    void underscoresAreReplacedOutsideStrings();
    void leavesQuotedTextAndCommentsAlone();
    void unchangedTextReportsNoChanges();
    void nestedCommentOpenerIsFlattened();
};

void TestMibRepair::oddCommentDashesAreMadeEven()
{
    const MibRepair::Result result = MibRepair::RepairText(
        QStringLiteral("-- Root Definitions ---\n"
                       "foo OBJECT-TYPE\n"));
    QCOMPARE(result.changes.size(), 1);
    QVERIFY(result.changes.first().contains(QStringLiteral("1")));
    QCOMPARE(result.text,
             QStringLiteral("-- Root Definitions ----\nfoo OBJECT-TYPE\n"));
}

void TestMibRepair::underscoresAreReplacedOutsideStrings()
{
    const MibRepair::Result result = MibRepair::RepairText(
        QStringLiteral("input_Unknown(0)\n"
                       "controllerType_2450\n"));
    QCOMPARE(result.changes.size(), 2);
    QCOMPARE(result.text,
             QStringLiteral("input-Unknown(0)\ncontrollerType-2450\n"));
}

void TestMibRepair::leavesQuotedTextAndCommentsAlone()
{
    const MibRepair::Result result = MibRepair::RepairText(
        QStringLiteral("DESCRIPTION \"keep_this_name\"\n"
                       "-- keep_this_comment ---\n"));
    QCOMPARE(result.changes.size(), 1);
    QCOMPARE(result.text,
             QStringLiteral("DESCRIPTION \"keep_this_name\"\n"
                            "-- keep_this_comment ----\n"));
}

void TestMibRepair::unchangedTextReportsNoChanges()
{
    const QString text = QStringLiteral("clean-name OBJECT-TYPE\n-- clean ----\n");
    const MibRepair::Result result = MibRepair::RepairText(text);
    QVERIFY(result.changes.isEmpty());
    QCOMPARE(result.text, text);
}

void TestMibRepair::nestedCommentOpenerIsFlattened()
{
    const MibRepair::Result result = MibRepair::RepairText(
        QStringLiteral(" -- -- a nested comment not supported when compiling MIB file\n"));
    QCOMPARE(result.changes.size(), 1);
    QVERIFY(result.changes.first().contains(QStringLiteral("nested")));
    QCOMPARE(result.text,
             QStringLiteral(" -- - - a nested comment not supported when compiling MIB file\n"));
}

QTEST_GUILESS_MAIN(TestMibRepair)
#include "tst_mibreparer.moc"
