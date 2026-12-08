// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The table-view locator's column choice, without a window: the guard
// that decides "an instance under this row entry" from "anything else",
// where the old code indexed first and asked questions later.

#include <QtTest>

#include "tablewalk.h"

using SnmpBTableWalk::LocatorColumn;

class TestTableWalk : public QObject
{
    Q_OBJECT

private slots:
    void takesTheArcBelowTheRowEntry();
    void takesTheFirstArcOfADeeperInstance();
    void rejectsTheRowEntryItself();
    void rejectsAShorterAnswer();
    void rejectsAnswersOutsideTheRowEntry();
};

void TestTableWalk::takesTheArcBelowTheRowEntry()
{
    // The normal first answer: ifEntry.1.1 names column 1.
    QString column;
    QVERIFY(LocatorColumn(QStringLiteral("1.3.6.1.2.1.2.2.1"),
                          QStringLiteral("1.3.6.1.2.1.2.2.1.1"), &column));
    QCOMPARE(column, QStringLiteral("1"));
}

void TestTableWalk::takesTheFirstArcOfADeeperInstance()
{
    // The instance tail is the row's business, not the column's: only
    // the first arc below the row entry names the column.
    QString column;
    QVERIFY(LocatorColumn(QStringLiteral("1.3.6.1.2.1.2.2.1"),
                          QStringLiteral("1.3.6.1.2.1.2.2.1.5.9.3"),
                          &column));
    QCOMPARE(column, QStringLiteral("5"));
}

void TestTableWalk::rejectsTheRowEntryItself()
{
    // An agent answering get_next(entry) with the entry itself named no
    // column -- the shape that read one element past the array.
    QString column = QStringLiteral("999");
    QVERIFY(!LocatorColumn(QStringLiteral("1.3.6.1.2.1.2.2.1"),
                           QStringLiteral("1.3.6.1.2.1.2.2.1"), &column));
}

void TestTableWalk::rejectsAShorterAnswer()
{
    // The agent's view ended: the next object lies above the row entry.
    QString column = QStringLiteral("999");
    QVERIFY(!LocatorColumn(QStringLiteral("1.3.6.1.2.1.2.2.1"),
                           QStringLiteral("1.3.6.1.2.1.2.2"), &column));
}

void TestTableWalk::rejectsAnswersOutsideTheRowEntry()
{
    // Same length as the row entry but a different arc: the read the
    // old code performed one element past the array.
    QString column = QStringLiteral("999");
    QVERIFY(!LocatorColumn(QStringLiteral("1.3.6.1.2.1.2.2.1"),
                           QStringLiteral("1.3.6.1.2.1.2.2.5"), &column));

    // Longer, but from a different row entry entirely.
    QVERIFY(!LocatorColumn(QStringLiteral("1.3.6.1.2.1.2.2.1"),
                           QStringLiteral("1.3.6.1.2.1.2.2.2.7"), &column));
}

QTEST_MAIN(TestTableWalk)
#include "tst_tablewalk.moc"
