// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// One variable binding, opened from a row of the result table.
//
// A result row is one line in a table that can hold thousands of rows, and a
// value such as a 4 kB octet string or a long OID has no room there. Network
// tools solve this with a detail window per row: iReasoning shows the full
// value and lets the same window start the next operation, MG-SOFT does the
// same from its result grid. This is that window.
//
// It is modeless and reused: double-clicking another row replaces the content
// instead of stacking windows, which is what makes comparing two rows in a
// walk practical.

#ifndef QUERYDETAIL_H
#define QUERYDETAIL_H

#include <QDialog>

#include "querymodels.h"

class QCheckBox;
class QLabel;
class QPlainTextEdit;
class QPushButton;

class QueryDetailDialog : public QDialog
{
    Q_OBJECT

public:
    explicit QueryDetailDialog(QWidget *parent = nullptr);

    // Fills the window and shows it. The caller keeps ownership.
    void showEntry(const QueryResultEntry &entry);

signals:
    void getRequested(const QString &oid);
    void getNextRequested(const QString &oid);
    void walkRequested(const QString &oid);
    void tableRequested(const QString &oid);
    void setValueRequested(const QString &oid, int syntax,
                           const QString &value);

private slots:
    void hexToggled(bool hex);
    void copyValue();
    void copyRow();

private:
    // What the value field should show right now: the rendered text, or the
    // bytes as a hex dump with an ASCII column.
    QString displayedValue() const;

    QueryResultEntry m_entry;
    bool m_hasRaw = false;

    QLabel *m_name;
    QLabel *m_oid;
    QLabel *m_type;
    QLabel *m_status;
    QLabel *m_size;
    QPlainTextEdit *m_value;
    QCheckBox *m_hex;

    QPushButton *m_get;
    QPushButton *m_get_next;
    QPushButton *m_walk;
    QPushButton *m_table;
    QPushButton *m_set;
};

#endif /* QUERYDETAIL_H */
