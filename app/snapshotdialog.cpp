// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "snapshotdialog.h"
#include "detailstyle.h"

#include "devicesnapshot.h"
#include "windowpolicy.h"

#include <QColor>
#include <QFile>
#include <QFileDialog>
#include <QFileInfo>
#include <QHBoxLayout>
#include <QHeaderView>
#include <QJsonDocument>
#include <QJsonObject>
#include <QJsonParseError>
#include <QLabel>
#include <QMessageBox>
#include <QPushButton>
#include <QTableWidget>
#include <QTableWidgetItem>
#include <QVBoxLayout>

namespace
{

bool ReadSnapshot(const QString &path, DeviceSnapshot::Snapshot *snapshot,
                  QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly))
    {
        if (error)
            *error = QStringLiteral("%1: %2").arg(path, file.errorString());
        return false;
    }
    QJsonParseError parseError;
    const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &parseError);
    if (doc.isNull() || !doc.isObject())
    {
        if (error)
            *error = QStringLiteral("%1: %2").arg(path, parseError.errorString());
        return false;
    }
    return DeviceSnapshot::FromJson(doc.object(), snapshot, error);
}

QString ChangeSymbol(DeviceSnapshot::Change change)
{
    switch (change)
    {
    case DeviceSnapshot::Change::Added: return QStringLiteral("+");
    case DeviceSnapshot::Change::Removed: return QStringLiteral("-");
    case DeviceSnapshot::Change::Changed: return QStringLiteral("~");
    case DeviceSnapshot::Change::Unchanged: return QStringLiteral("=");
    }
    return QStringLiteral("=");
}

}  // namespace

SnapshotCompareDialog::SnapshotCompareDialog(QWidget *parent)
    : QDialog(parent)
{
    // Named for the F1 focus map; a programmatic dialog has no .ui
    // file to set it.
    setObjectName(QStringLiteral("SnapshotCompareDialog"));
    WindowPolicy::MakeTool(this);
    setSizeGripEnabled(true);
    setWindowTitle(tr("Device Snapshot Compare"));
    resize(760, 480);

    m_table = new QTableWidget(this);
    m_table->setColumnCount(3);
    m_table->setHorizontalHeaderLabels(
        {tr("Change"), tr("OID"), tr("Value")});
    m_table->setEditTriggers(QAbstractItemView::NoEditTriggers);
    m_table->setSelectionBehavior(QAbstractItemView::SelectRows);
    m_table->horizontalHeader()->setStretchLastSection(true);

    m_status = new QLabel(tr("Open two snapshot files to compare."), this);

    m_open = new QPushButton(tr("Open…"), this);
    m_csv = new QPushButton(tr("Export CSV…"), this);
    m_html = new QPushButton(tr("Export HTML…"), this);
    m_close = new QPushButton(tr("Close"), this);
    m_csv->setEnabled(false);
    m_html->setEnabled(false);

    auto *buttons = new QHBoxLayout;
    buttons->addWidget(m_open);
    buttons->addWidget(m_csv);
    buttons->addWidget(m_html);
    buttons->addStretch(1);
    buttons->addWidget(m_close);

    auto *layout = new QVBoxLayout(this);
    layout->addWidget(m_table, 1);
    layout->addWidget(m_status);
    layout->addLayout(buttons);

    connect(m_open, &QPushButton::clicked, this,
            &SnapshotCompareDialog::openSnapshots);
    connect(m_csv, &QPushButton::clicked, this,
            &SnapshotCompareDialog::exportCsv);
    connect(m_html, &QPushButton::clicked, this,
            &SnapshotCompareDialog::exportHtml);
    connect(m_close, &QPushButton::clicked, this, &QDialog::accept);
}

void SnapshotCompareDialog::openSnapshots()
{
    const QString beforePath = QFileDialog::getOpenFileName(
        this, tr("Select Before Snapshot"), QString(),
        tr("Snapshot JSON (*.json)"));
    if (beforePath.isEmpty())
        return;
    const QString afterPath = QFileDialog::getOpenFileName(
        this, tr("Select After Snapshot"),
        QFileInfo(beforePath).absolutePath(), tr("Snapshot JSON (*.json)"));
    if (afterPath.isEmpty())
        return;

    DeviceSnapshot::Snapshot before;
    DeviceSnapshot::Snapshot after;
    QString error;
    if (!ReadSnapshot(beforePath, &before, &error) ||
        !ReadSnapshot(afterPath, &after, &error))
    {
        QMessageBox::warning(this, windowTitle(), error);
        return;
    }
    m_before = before;
    m_after = after;
    m_diff = DeviceSnapshot::Compare(before, after);
    m_loaded = true;
    m_csv->setEnabled(true);
    m_html->setEnabled(true);
    updateTable();
}

void SnapshotCompareDialog::updateTable()
{
    m_table->setRowCount(m_diff.size());
    int added = 0, removed = 0, changed = 0, unchanged = 0;
    for (int row = 0; row < m_diff.size(); row++)
    {
        const DeviceSnapshot::Diff &item = m_diff.at(row);
        const QString oid = item.change == DeviceSnapshot::Change::Added
            ? item.after.oid : item.before.oid;
        QString value;
        switch (item.change)
        {
        case DeviceSnapshot::Change::Added:
            value = item.after.value;
            ++added;
            break;
        case DeviceSnapshot::Change::Removed:
            value = item.before.value;
            ++removed;
            break;
        case DeviceSnapshot::Change::Changed:
            value = item.before.value + QStringLiteral(" -> ") + item.after.value;
            ++changed;
            break;
        case DeviceSnapshot::Change::Unchanged:
            value = item.before.value;
            ++unchanged;
            break;
        }
        auto *changeItem = new QTableWidgetItem(ChangeSymbol(item.change));
        auto *oidItem = new QTableWidgetItem(oid);
        auto *valueItem = new QTableWidgetItem(value);
        const QPalette pal = palette();
        QColor colour;
        if (item.change == DeviceSnapshot::Change::Added)
            colour = DetailStyle::DiffAdded(pal);
        else if (item.change == DeviceSnapshot::Change::Removed)
            colour = DetailStyle::DiffRemoved(pal);
        else if (item.change == DeviceSnapshot::Change::Changed)
            colour = DetailStyle::DiffChanged(pal);
        if (colour.isValid())
        {
            changeItem->setBackground(colour);
            oidItem->setBackground(colour);
            valueItem->setBackground(colour);
        }
        m_table->setItem(row, 0, changeItem);
        m_table->setItem(row, 1, oidItem);
        m_table->setItem(row, 2, valueItem);
    }
    m_table->resizeColumnsToContents();
    m_status->setText(tr("%1 added, %2 removed, %3 changed, %4 unchanged")
                          .arg(added).arg(removed).arg(changed).arg(unchanged));
}

void SnapshotCompareDialog::exportCsv()
{
    if (!m_loaded)
        return;
    const QString path = QFileDialog::getSaveFileName(
        this, tr("Save Comparison CSV"), QString(), tr("CSV files (*.csv)"));
    if (path.isEmpty())
        return;
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate) ||
        file.write(DeviceSnapshot::ToCsv(m_diff)) < 0)
    {
        QMessageBox::warning(this, windowTitle(),
                             tr("Could not write %1: %2")
                                 .arg(path, file.errorString()));
    }
}

void SnapshotCompareDialog::exportHtml()
{
    if (!m_loaded)
        return;
    const QString path = QFileDialog::getSaveFileName(
        this, tr("Save Comparison HTML"), QString(), tr("HTML files (*.html)"));
    if (path.isEmpty())
        return;
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate) ||
        file.write(DeviceSnapshot::ToHtml(m_before, m_after, m_diff)) < 0)
    {
        QMessageBox::warning(this, windowTitle(),
                             tr("Could not write %1: %2")
                                 .arg(path, file.errorString()));
    }
}
