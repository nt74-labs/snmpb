// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// A dialog must not edit the running application until it is accepted.
//
// Qt gives a modal dialog the mechanics for this (exec() returns Accepted or
// Rejected) but not the isolation. Our managers are older than that idea: a
// widget's editingFinished() signal is wired straight to the model object the
// agent is already using, so typing an address into the profile dialog changed
// the address of the *running* profile at once. Cancel then closed the window
// and wrote nothing, which looked like a revert but was not: the process kept
// the half-typed value until the next start, and the next query failed with an
// error that named neither the profile nor the dialog that caused it.
//
// The rule from here on is one sentence: a dialog is a draft, and only
// Accepted publishes it. This helper makes the "discard" half hard to forget --
// the snapshot is restored by the destructor unless commit() ran, so every
// early return, Escape and window-close path is covered by construction.
//
// Usage:
//
//     const auto before = Snapshot();
//     DialogDraft draft([this, before] { Restore(before); });
//     if (dialog.exec() != QDialog::Accepted)
//         return;                       // draft restores here
//     Publish();
//     draft.commit();                   // accepted: throw the snapshot away

#ifndef DIALOGDRAFT_H
#define DIALOGDRAFT_H

#include <functional>
#include <utility>

class DialogDraft
{
public:
    explicit DialogDraft(std::function<void()> restore)
        : m_restore(std::move(restore))
    {
    }

    DialogDraft(const DialogDraft &) = delete;
    DialogDraft &operator=(const DialogDraft &) = delete;

    ~DialogDraft()
    {
        if (!m_committed && m_restore)
            m_restore();
    }

    // The dialog was accepted and its values are now the live state: keep
    // them and do not restore anything.
    void commit()
    {
        m_restore = nullptr;
        m_committed = true;
    }

private:
    std::function<void()> m_restore;
    bool m_committed = false;
};

#endif  // DIALOGDRAFT_H
