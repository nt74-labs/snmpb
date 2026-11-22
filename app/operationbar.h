// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The address + operation bar, above the result area.
//
// Every SNMP browser puts one of these at the top of the window: an OID field
// and the operations that read it. It is global on purpose -- the user may be
// looking at the trap list, the log or the library when the next thing he wants
// is a walk, and making him switch to a results tab first only to type an OID
// is a step no other tool asks for.
//
// The widget owns no protocol code: it emits what was asked, and Snmpb routes
// every request to the same Agent slots the MIB tree's menu uses.

#ifndef OPERATIONBAR_H
#define OPERATIONBAR_H

#include <QWidget>

class QLineEdit;
class QPushButton;

class OperationBar : public QWidget
{
    Q_OBJECT

public:
    explicit OperationBar(QWidget *parent = nullptr);

public slots:
    // The selected tree node or result row. A scalar arrives with its ".0"
    // instance already appended, because that is what a GET can address.
    void setOid(const QString &oid);

    // Enables Stop only while something is running.
    void setWalkInProgress(bool running);

signals:
    void getRequested(const QString &oid);
    void getNextRequested(const QString &oid);
    void getBulkRequested(const QString &oid);
    void walkRequested(const QString &oid);
    void setRequested(const QString &oid);
    void tableRequested(const QString &oid);
    void stopRequested();

    // Emitted whenever the field changes, with the trimmed OID (possibly
    // empty): the watchers that act on "what the bar currently says" --
    // bookmarking, pinning a watch -- enable and read through it.
    void oidEdited(const QString &oid);

public:
    // The OID the operations above would act on right now: the field's text,
    // trimmed and without a leading dot. Empty when the field is empty.
    QString currentOid(void) const { return targetOid(); }

private slots:
    void oidChanged();
    void oidReturnPressed();

private:
    QString targetOid() const;

    QLineEdit *m_oid;
    QPushButton *m_get;
    QPushButton *m_get_next;
    QPushButton *m_get_bulk;
    QPushButton *m_walk;
    QPushButton *m_set;
    QPushButton *m_table;
    QPushButton *m_stop;
};

#endif /* OPERATIONBAR_H */
