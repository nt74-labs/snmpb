// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The one rule every configuration dialog follows: until Accepted, its edits
// are a draft. These cases pin the two exits that matter -- a rejected dialog
// restores the snapshot, an accepted one keeps the values -- and the early
// return, which is the path a validation failure takes.

#include <QtTest>

#include "dialogdraft.h"

class TestDialogDraft : public QObject
{
    Q_OBJECT

private slots:
    void rejectedRestores();
    void acceptedKeeps();
    void unterminatedCommitDoesNotRestore();
};

void TestDialogDraft::rejectedRestores()
{
    int value = 1;

    {
        DialogDraft draft([&value]() { value = 1; });
        value = 42;   // the user typed into the dialog
    }                 // rejected: the destructor runs the snapshot

    QCOMPARE(value, 1);
}

void TestDialogDraft::acceptedKeeps()
{
    int value = 1;

    {
        DialogDraft draft([&value]() { value = 1; });
        value = 42;
        draft.commit();
    }

    QCOMPARE(value, 42);
}

void TestDialogDraft::unterminatedCommitDoesNotRestore()
{
    // commit() twice must be harmless: a dialog that validates and then
    // accepts calls it once, but a future retry loop may not.
    int value = 1;

    {
        DialogDraft draft([&value]() { value = 1; });
        value = 42;
        draft.commit();
        draft.commit();
    }

    QCOMPARE(value, 42);
}

QTEST_GUILESS_MAIN(TestDialogDraft)
#include "tst_dialogdraft.moc"
