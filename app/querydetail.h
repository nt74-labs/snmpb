// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// One variable binding, opened from a row of the result table.
//
// A result row is one line in a table that can hold thousands of rows, and a
// value such as a 4 kB octet string or a long OID has no room there. Network
// tools solve this with a detail window per row: one binding's full value,
// readable at full size, with the operations that act on that instance one
// click away, instead of a context-menu trip per value. This is that window
// for SnmpB's result lists and table cells.
//
// It is modeless and reused: double-clicking another row replaces the content
// instead of stacking windows, which is what makes comparing two rows in a
// walk practical.
//
// An earlier version of this window was four label/value pairs and a plain text
// box. That answered "what is the value" and nothing else: no module, no
// access, no syntax with its constraint, no index, no description, no raw
// bytes. It read like a debug print because it was one.
//
// The window now has the two halves an operator actually asks about:
//
//   * OBJECT  -- the MIB clauses of the object type, in the order RFC 2578
//                defines them (SYNTAX, ACCESS, STATUS, ..., DESCRIPTION);
//   * INSTANCE -- the OID and index suffix that name this particular value,
//                followed by the value itself, its wire type, its size and the
//                raw octets when the value came as an octet string.
//
// The layout and vocabulary are the ones in app/detailstyle.h, so this window
// and the MIB details pane cannot disagree about what "read-create" looks like.

#ifndef QUERYDETAIL_H
#define QUERYDETAIL_H

#include <QDialog>
#include <climits>

#include "querymodels.h"

class QCheckBox;
class QKeyEvent;
class QLabel;
class QPushButton;
class QTextEdit;
class QToolButton;

class QueryDetailDialog : public QDialog
{
    Q_OBJECT

public:
    explicit QueryDetailDialog(QWidget *parent = nullptr);
    ~QueryDetailDialog() override;

    // Step deltas the key handler emits for Home/End; +/-1 are row steps.
    static constexpr int StepFirst = INT_MIN;
    static constexpr int StepLast  = INT_MAX;

    // Fills the window. `present` shows and raises it; without it the
    // content refreshes in place for a row click while it is open, so the
    // results table keeps focus during a scan.
    void showEntry(const QueryResultEntry &entry, bool present = true);

protected:
    // Up/Down/Home/End walk the result list while the window keeps focus.
    // The application-level event filter below grabs them before any
    // focused child (buttons eat Down for their own navigation, text
    // areas scroll), so the keys work from anywhere inside the window.
    void keyPressEvent(QKeyEvent *event) override;
    bool eventFilter(QObject *watched, QEvent *event) override;
    // The two conveniences that need no button of their own: pin this
    // instance in the watch list, or select its object in the MIB tree.
    // The button row is full; the app-wide right-click idiom carries
    // these instead of growing two more buttons.
    void contextMenuEvent(QContextMenuEvent *event) override;

signals:
    void getRequested(const QString &oid);
    // Scoped refresh: unlike the full operations below, it keeps this
    // window open and leaves the result list untouched.
    void refreshRequested(const QString &oid);
    void getNextRequested(const QString &oid);
    void walkRequested(const QString &oid);
    void tableRequested(const QString &oid);
    void stepRequested(int delta);
    void setValueRequested(const QString &oid, int syntax,
                           const QString &value);
    // Context-menu conveniences: this instance in the watch list, this
    // object selected in the MIB tree.
    void watchRequested(const QString &oid);
    void findInTreeRequested(const QString &oid);

private slots:
    void hexToggled(bool hex);
    void copyValue();
    void copyRow();

private:
    // One label/value pair of the object half. Created once and updated in
    // place, exactly like the MIB details pane.
    struct Row
    {
        QLabel *label = nullptr;
        QLabel *value = nullptr;
    };

    Row AddRow(class QGridLayout *grid, int row, const QString &title,
               bool monospace = false);
    void SetRow(const Row &row, const QString &text);
    void SetRowVisible(const Row &row, bool visible);

    void UpdatePills();

    // What the value area should show right now: the rendered text on one
    // page of its stack, or the byte pane on the other.
    void UpdateValueDisplay();

    // The byte pane's status strip: what a sheet shows in its name box is
    // here the selection's offset and size.
    void hexSelectionChanged(int first, int count);

    QueryResultEntry m_entry;
    bool m_hasRaw = false;
    QString m_valueMetaBase;

    QLabel *m_name;
    QLabel *m_kind;
    QLabel *m_accessPill;
    QLabel *m_statusPill;
    QLabel *m_valueMeta;
    QLabel *m_descriptionLabel;
    QLabel *m_description;
    QLabel *m_unresolved;
    QToolButton *m_copyOid;

    class QStackedWidget *m_valueStack;
    QTextEdit *m_value;
    class HexView *m_hexView;
    QCheckBox *m_hex;
    Row m_oid;
    Row m_instance;
    Row m_module;
    Row m_otherModules;
    Row m_syntax;
    Row m_baseType;
    Row m_access;
    Row m_status;
    Row m_defVal;
    Row m_indexes;
    Row m_units;
    Row m_values;
    Row m_reference;
    Row m_wireType;

    QPushButton *m_get;
    QPushButton *m_get_next;
    QPushButton *m_walk;
    QPushButton *m_table;
    QPushButton *m_set;
};

#endif /* QUERYDETAIL_H */
