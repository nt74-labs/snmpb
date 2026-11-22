// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Bookmarks: a named OID plus the agent profile it belongs to.
//
// The workflow a bookmark serves is "check on that object again tomorrow":
// the tree position, the module and the agent the object was found on are
// all part of the answer, so all three are stored. Restoring selects the
// profile in the Remote SNMP Agent box and selects the object in the MIB
// tree — the same two gestures a user would make by hand, so the protocol
// selection stays where the user left it and remains visible in the window.
//
// The list lives in QSettings next to the agent profiles; the store is
// separate from the dialogs so the unit tests can round-trip it without a
// screen.

#ifndef BOOKMARKS_H
#define BOOKMARKS_H

#include <QObject>
#include <QString>
#include <QVector>

class QMenu;
class QAction;
class QWidget;

class Snmpb;

#include "bookmarkstore.h"

// Wires the store to the menu, the dialogs and the session.
class BookmarkManager : public QObject
{
    Q_OBJECT

public:
    explicit BookmarkManager(Snmpb *snmpb);

    // Loads the stored list. Called once at startup.
    void Load(void);

    // The Bookmarks menu, as built by mainw.ui: the two fixed entries stay,
    // the stored list appears between them and is rebuilt on every show.
    void AttachMenu(QMenu *menu);

    BookmarkStore &store(void) { return m_store; }

public slots:
    // Opens the "Bookmark This OID…" dialog for `oid`. Refusals (empty OID,
    // duplicate) are answered with a cause-first sentence in the dialog, so
    // the user keeps typing in place.
    void PromptNew(const QString &oid);

    // Opens the manage dialog; edits are published on accept only.
    void Manage(void);

    // Selects the bookmark's profile and OID in the main window.
    void Restore(int row);

signals:
    // The manager knows the data; the session knows the widgets. Restoring
    // means "select this profile and this OID", and the session performs it.
    void restoreRequested(const QString &oid, const QString &profile);

private slots:
    void RebuildList(void);

private:
    void Save(void);

    Snmpb *s;
    BookmarkStore m_store;
    QMenu *m_menu = nullptr;
    QAction *m_separator = nullptr;
    QVector<QAction *> m_listActions;
};

#endif  // BOOKMARKS_H
