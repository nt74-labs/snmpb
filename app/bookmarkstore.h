// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The bookmark store: named OIDs plus the agent profile each belongs to.
//
// The workflow a bookmark serves is "check on that object again tomorrow":
// the agent the object was found on is part of the answer, so it is stored
// next to the OID. The store is widget-free on purpose, so the storage
// rules (order, duplicates, persistence) are testable without a screen.
// The menu and the dialogs live in bookmarks.h.

#ifndef BOOKMARKSTORE_H
#define BOOKMARKSTORE_H

#include <QString>
#include <QVector>

class QSettings;

// One bookmark, exactly what the restore needs.
struct Bookmark
{
    QString name;    // the user's label ("lab uptime")
    QString oid;     // the address to select, instance included
    QString profile; // the agent profile to select; empty = leave as is
};

class BookmarkStore
{
public:
    const QVector<Bookmark> &entries(void) const { return m_entries; }

    // Adds a bookmark. Returns empty on success, otherwise a cause-first
    // sentence: the same OID on the same agent is already bookmarked, and a
    // second row would restore to the same place under a different name.
    QString add(const QString &name, const QString &oid,
                const QString &profile);

    void remove(int row);
    void rename(int row, const QString &name);
    // Replaces the whole list: the manage dialog's draft discard needs it,
    // so a Cancel puts back exactly what was there before the dialog opened.
    void setEntries(const QVector<Bookmark> &entries);

    // QSettings arrays: one entry per bookmark, fields name/oid/profile.
    void load(QSettings &settings);
    void save(QSettings &settings);

private:
    QVector<Bookmark> m_entries;
};

#endif  // BOOKMARKSTORE_H
