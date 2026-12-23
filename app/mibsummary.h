// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The MIB Modules summary: one compact answer to what is compiled in, from
// which file, with which revision, what failed and what was repaired.

#ifndef MIBSUMMARY_H
#define MIBSUMMARY_H

#include <QDialog>

class QTreeWidget;
class Snmpb;

class MibSummaryDialog : public QDialog
{
    Q_OBJECT

public:
    explicit MibSummaryDialog(Snmpb *snmpb, QWidget *parent = nullptr);

private:
    QTreeWidget *m_tree;
};

#endif // MIBSUMMARY_H
