// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "bookmarks.h"

#include <QComboBox>
#include <QDialog>
#include <QDialogButtonBox>
#include <QFontDatabase>
#include <QFormLayout>
#include <QHBoxLayout>
#include <QHeaderView>
#include <QLabel>
#include <QLineEdit>
#include <QMenu>
#include <QMessageBox>
#include <QPair>
#include <QSettings>
#include <QTableWidget>
#include <QVBoxLayout>

#include "agentprofile.h"
#include "dialogdraft.h"
#include "mibbackend.h"
#include "snmpb.h"
#include "uimetrics.h"

#include <algorithm>

// ---------------------------------------------------------------------------
// The "Bookmark This OID…" dialog
//
// A small form: what the bookmark is called, what it points at (read-only:
// the OID comes from the tree, a result row or the address bar), and which
// agent profile it restores. QDialogButtonBox for the buttons, tab order
// name -> profile -> buttons, so it is fully operable from the keyboard.
// ---------------------------------------------------------------------------

namespace
{

class BookmarkDialog : public QDialog
{
public:
    BookmarkDialog(const QString &oid, const QStringList &profiles,
                   const QString &currentProfile, QWidget *parent)
        : QDialog(parent)
    {
        // Named for the F1 focus map; a programmatic dialog has no .ui
        // objectName.
        setObjectName(QLatin1String("BookmarkDialog"));
        setWindowTitle(QObject::tr("Bookmark This OID"));
        setModal(true);

        m_name = new QLineEdit(this);
        m_name->setAccessibleName(QObject::tr("Bookmark name"));
        // A label is prefilled from the MIB when one resolves the OID; the
        // raw OID is the honest fallback.
        m_name->setText(MibLabelForOid(oid));
        if (m_name->text().isEmpty())
            m_name->setText(oid);
        m_name->selectAll();

        m_oid = new QLineEdit(oid, this);
        m_oid->setReadOnly(true);
        m_oid->setAccessibleName(QObject::tr("Object identifier"));
        QFont fixed = QFontDatabase::systemFont(QFontDatabase::FixedFont);
        const qreal size = font().pointSizeF();
        if (size > 0)
            fixed.setPointSizeF(size);
        m_oid->setFont(fixed);

        m_profile = new QComboBox(this);
        m_profile->setAccessibleName(QObject::tr("Agent profile"));
        m_profile->addItems(profiles);
        if (!currentProfile.isEmpty())
        {
            const int index = m_profile->findText(currentProfile);
            if (index >= 0)
                m_profile->setCurrentIndex(index);
        }

        auto *buttons = new QDialogButtonBox(
            QDialogButtonBox::Ok | QDialogButtonBox::Cancel, this);
        buttons->button(QDialogButtonBox::Ok)
            ->setText(QObject::tr("Bookmark"));
        connect(buttons, &QDialogButtonBox::accepted, this, &QDialog::accept);
        connect(buttons, &QDialogButtonBox::rejected, this, &QDialog::reject);

        auto *form = new QFormLayout;
        form->addRow(QObject::tr("&Name"), m_name);
        form->addRow(QObject::tr("&OID"), m_oid);
        form->addRow(QObject::tr("A&gent"), m_profile);

        auto *layout = new QVBoxLayout(this);
        layout->addLayout(form);
        layout->addWidget(buttons);

        UiMetrics::TuneDialog(this);
        setTabOrder(m_name, m_profile);
        setTabOrder(m_profile, buttons);
        setTabOrder(buttons, m_oid);
    }

    QString bookmarkName() const { return m_name->text(); }
    QString bookmarkProfile() const { return m_profile->currentText(); }

private:
    QLineEdit *m_name;
    QLineEdit *m_oid;
    QComboBox *m_profile;
};

// ---------------------------------------------------------------------------
// The manage dialog
//
// The list on the table, the two actions on the left, Close on the right --
// the same hand-built row the other list dialogs use. Name is editable in
// place (double-click or F2); the edits reach the store only on Accept,
// which is also what Restore is: publishing the visible list and jumping to
// the selected row. Close and Escape discard.
// ---------------------------------------------------------------------------

class ManageDialog : public QDialog
{
public:
    ManageDialog(const QVector<Bookmark> &entries, QWidget *parent)
        : QDialog(parent)
    {
        // Named for the F1 focus map; a programmatic dialog has no .ui
        // objectName.
        setObjectName(QLatin1String("ManageDialog"));
        setWindowTitle(QObject::tr("Manage Bookmarks"));
        setModal(true);

        m_table = new QTableWidget(entries.size(), 3, this);
        m_table->setHorizontalHeaderLabels({QObject::tr("Name"),
                                            QStringLiteral("OID"),
                                            QObject::tr("Agent")});
        m_table->verticalHeader()->setVisible(false);
        m_table->setSelectionBehavior(QAbstractItemView::SelectRows);
        m_table->setSelectionMode(QAbstractItemView::SingleSelection);
        m_table->setEditTriggers(QAbstractItemView::DoubleClicked |
                                 QAbstractItemView::EditKeyPressed);
        m_table->setFrameShape(QFrame::NoFrame);
        m_table->setCornerButtonEnabled(false);
        m_table->setAccessibleName(QObject::tr("Bookmarks"));
        m_table->horizontalHeader()->setStretchLastSection(true);
        m_table->horizontalHeader()->setSectionResizeMode(
            0, QHeaderView::Stretch);
        m_table->horizontalHeader()->setSectionResizeMode(
            1, QHeaderView::Interactive);

        QFont fixed = QFontDatabase::systemFont(QFontDatabase::FixedFont);
        const qreal size = font().pointSizeF();
        if (size > 0)
            fixed.setPointSizeF(size);

        for (int row = 0; row < entries.size(); row++)
        {
            auto *name = new QTableWidgetItem(entries.at(row).name);
            auto *oid = new QTableWidgetItem(entries.at(row).oid);
            auto *profile = new QTableWidgetItem(entries.at(row).profile);
            // Which stored entry a table row is, so edits and removals name
            // the right bookmark even after rows above it are removed.
            name->setData(Qt::UserRole, row);
            oid->setFont(fixed);
            oid->setFlags(oid->flags() & ~Qt::ItemIsEditable);
            profile->setFlags(profile->flags() & ~Qt::ItemIsEditable);
            m_table->setItem(row, 0, name);
            m_table->setItem(row, 1, oid);
            m_table->setItem(row, 2, profile);
        }

        m_restore = new QPushButton(QObject::tr("&Restore"), this);
        m_restore->setToolTip(QObject::tr(
            "Select this bookmark's agent and object in the main window"));
        m_restore->setEnabled(false);
        m_remove = new QPushButton(QObject::tr("&Remove"), this);
        m_remove->setToolTip(QObject::tr(
            "Remove the selected bookmark from the list"));
        m_remove->setEnabled(false);

        connect(m_table, &QTableWidget::itemSelectionChanged, this, [this] {
            const bool selected = !m_table->selectedItems().isEmpty();
            m_restore->setEnabled(selected);
            m_remove->setEnabled(selected);
        });
        connect(m_remove, &QPushButton::clicked, this, [this] {
            const int row = m_table->currentRow();
            if (row < 0)
                return;
            m_removed.append(
                m_table->item(row, 0)->data(Qt::UserRole).toInt());
            m_table->removeRow(row);
        });

        auto *buttons = new QDialogButtonBox(QDialogButtonBox::Close, this);
        connect(buttons, &QDialogButtonBox::rejected, this, &QDialog::reject);

        auto *actions = new QHBoxLayout;
        actions->addWidget(m_restore);
        actions->addWidget(m_remove);
        actions->addStretch(1);
        actions->addWidget(buttons);

        auto *layout = new QVBoxLayout(this);
        layout->addWidget(m_table, 1);
        layout->addLayout(actions);

        UiMetrics::TuneDialog(this);
        setTabOrder(m_table, m_restore);
        setTabOrder(m_restore, m_remove);
        setTabOrder(m_remove, buttons);

        if (entries.isEmpty())
            m_restore->setEnabled(false);
        connect(m_restore, &QPushButton::clicked, this, [this] {
            // Captured before accept() hides the dialog, so the manager can
            // restore the row the user is looking at after publishing.
            m_restoreRow = m_table->currentRow();
            accept();
        });
    }

    // -1 when nothing is selected or the list is empty.
    int selectedRow() const
    {
        return m_table->currentRow();
    }

    // The row the Restore button was pressed on, -1 when Close was.
    int restoreRow() const { return m_restoreRow; }

    // Remaining rows as (stored index, edited name), so the manager can
    // publish renames against the right bookmark after removals.
    QVector<QPair<int, QString>> editedNames() const
    {
        QVector<QPair<int, QString>> result;
        for (int row = 0; row < m_table->rowCount(); row++)
        {
            result.append(qMakePair(
                m_table->item(row, 0)->data(Qt::UserRole).toInt(),
                m_table->item(row, 0)->text()));
        }
        return result;
    }

    // Stored indices of the rows removed in the dialog.
    const QVector<int> &removedIndices() const { return m_removed; }

private:
    QTableWidget *m_table;
    QPushButton *m_restore;
    QPushButton *m_remove;
    QVector<int> m_removed;
    int m_restoreRow = -1;
};

} // namespace

// ---------------------------------------------------------------------------
// BookmarkManager
//

BookmarkManager::BookmarkManager(Snmpb *snmpb)
    : QObject(snmpb)
    , s(snmpb)
{
}

void BookmarkManager::Load()
{
    QSettings settings;
    m_store.load(settings);
}

void BookmarkManager::AttachMenu(QMenu *menu)
{
    m_menu = menu;

    // The stored list lives between the two fixed entries of the .ui menu.
    const QList<QAction *> actions = menu->actions();
    m_separator = menu->insertSeparator(actions.last());

    connect(menu, &QMenu::aboutToShow, this, &BookmarkManager::RebuildList);
    connect(menu, &QMenu::triggered, this, [this](QAction *action) {
        if (!m_listActions.contains(action))
            return;
        Restore(action->data().toInt());
    });
}

void BookmarkManager::RebuildList()
{
    if (!m_menu)
        return;

    for (QAction *action : m_listActions)
    {
        m_menu->removeAction(action);
        action->deleteLater();
    }
    m_listActions.clear();

    const QVector<Bookmark> entries = m_store.entries();

    if (entries.isEmpty())
    {
        QAction *placeholder = new QAction(
            QObject::tr("No bookmarks yet"), m_menu);
        placeholder->setEnabled(false);
        m_listActions.append(placeholder);
        m_menu->insertAction(m_separator, placeholder);
        return;
    }

    for (int row = 0; row < entries.size(); row++)
    {
        QAction *action = new QAction(entries.at(row).name, m_menu);
        // The restore is one click, so the two facts the click will use are
        // in the tooltip, not hidden behind a properties dialog.
        action->setToolTip(QObject::tr("%1 — agent %2")
                               .arg(entries.at(row).oid,
                                    entries.at(row).profile.isEmpty()
                                        ? QObject::tr("current")
                                        : entries.at(row).profile));
        action->setData(row);
        m_listActions.append(action);
        m_menu->insertAction(m_separator, action);
    }
}

void BookmarkManager::PromptNew(const QString &oid)
{
    QWidget *parent = s->MainWindow();

    if (oid.trimmed().isEmpty())
    {
        QMessageBox::information(
            parent, QObject::tr("Bookmark This OID"),
            QObject::tr("The OID field is empty. Select an object in the "
                        "MIB tree or a result row, or type an OID, then "
                        "bookmark it again."),
            QMessageBox::Ok);
        return;
    }

    const QStringList profiles = s->APManagerObj()->GetAgentsList();
    const QString current = s->MainUI()->AgentProfile->currentText();

    BookmarkDialog dialog(oid, profiles, current, parent);
    while (dialog.exec() == QDialog::Accepted)
    {
        const QString error = m_store.add(dialog.bookmarkName(), oid,
                                          dialog.bookmarkProfile());
        if (error.isEmpty())
        {
            Save();
            return;
        }

        // The duplicate is not a dead end: the sentence names the bookmark
        // in the way and the two ways out.
        QMessageBox::critical(parent, QObject::tr("Bookmark This OID"),
                              error, QMessageBox::Ok);
    }
}

void BookmarkManager::Manage()
{
    QWidget *parent = s->MainWindow();

    // The dialog edits a draft; only Accepted publishes to the store and
    // the settings (dialogdraft.h). Close and Escape discard everything.
    const QVector<Bookmark> before = m_store.entries();
    DialogDraft draft([this, before] {
        m_store.setEntries(before);
    });

    ManageDialog dialog(before, parent);

    if (dialog.exec() != QDialog::Accepted)
        return;   // the draft restores the snapshot in its destructor

    // Publish: renames against the stored indices, then the removals.
    for (const auto &edit : dialog.editedNames())
        m_store.rename(edit.first, edit.second);
    for (int index : dialog.removedIndices())
        m_store.remove(index);
    Save();
    draft.commit();

    if (dialog.restoreRow() >= 0)
        Restore(dialog.restoreRow());
}

void BookmarkManager::Restore(int row)
{
    const QVector<Bookmark> entries = m_store.entries();
    if ((row < 0) || (row >= entries.size()))
        return;

    const Bookmark &entry = entries.at(row);
    emit restoreRequested(entry.oid, entry.profile);
}

void BookmarkManager::Save()
{
    QSettings settings;
    m_store.save(settings);
}
