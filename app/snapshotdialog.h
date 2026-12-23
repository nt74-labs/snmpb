// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#ifndef SNAPSHOTDIALOG_H
#define SNAPSHOTDIALOG_H

#include <QDialog>
#include <QVector>

#include "devicesnapshot.h"

class QLabel;
class QPushButton;
class QTableWidget;

class SnapshotCompareDialog : public QDialog
{
    Q_OBJECT

public:
    explicit SnapshotCompareDialog(QWidget *parent = nullptr);

private slots:
    void openSnapshots();
    void exportCsv();
    void exportHtml();

private:
    void updateTable();

    QTableWidget *m_table;
    QLabel *m_status;
    QPushButton *m_open;
    QPushButton *m_csv;
    QPushButton *m_html;
    QPushButton *m_close;
    DeviceSnapshot::Snapshot m_before;
    DeviceSnapshot::Snapshot m_after;
    QVector<DeviceSnapshot::Diff> m_diff;
    bool m_loaded = false;
};

#endif  // SNAPSHOTDIALOG_H
