// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibsummary.h"

#include "mibindex.h"
#include "mibmodule.h"
#include "snmpb.h"

#include <QCoreApplication>
#include <QDialogButtonBox>
#include <QDir>
#include <QFileInfo>
#include <QFrame>
#include <QHeaderView>
#include <QLabel>
#include <QSet>
#include <QSettings>
#include <QTreeWidget>
#include <QVBoxLayout>

MibSummaryDialog::MibSummaryDialog(Snmpb *snmpb, QWidget *parent)
    : QDialog(parent)
{
    setObjectName(QStringLiteral("MibSummaryDialog"));
    setWindowTitle(tr("MIB Modules Summary"));
    resize(760, 480);

    auto *layout = new QVBoxLayout(this);

    const MibIndex *index = snmpb->MibModuleObj()->Index();
    const QStringList repairedList =
        QSettings().value(QStringLiteral("mib/repaired")).toStringList();
    const QSet<QString> repairedSet(repairedList.cbegin(), repairedList.cend());

    int loaded_count = 0;
    int preloaded_count = 0;
    int error_count = 0;
    int repaired_count = 0;

    m_tree = new QTreeWidget(this);
    m_tree->setObjectName(QStringLiteral("MibSummaryTree"));
    m_tree->setFrameShape(QFrame::NoFrame);
    m_tree->setRootIsDecorated(false);
    m_tree->setAlternatingRowColors(true);
    m_tree->setSelectionBehavior(QAbstractItemView::SelectRows);
    m_tree->setAllColumnsShowFocus(true);
    m_tree->setHeaderLabels({
        QCoreApplication::translate("MibLibrary", "Module"),
        QCoreApplication::translate("MibLibrary", "State"),
        QCoreApplication::translate("MibLibrary", "Revision"),
        QCoreApplication::translate("MibLibrary", "File")});
    m_tree->header()->setStretchLastSection(true);

    const auto stateText = [](const char *text) {
        return QCoreApplication::translate("MibLibrary", text);
    };

    for (const MibIndexEntry &entry : index->Entries())
    {
        const bool preloaded = snmpb->MibModuleObj()->IsPreloaded(entry.module);
        const bool loaded = snmpb->MibModuleObj()->IsLoaded(entry.module);
        const QString error = snmpb->MibModuleObj()->LastLoadError(entry.module);
        const QString problem = snmpb->MibModuleObj()->LastLoadProblem(entry.module);
        const QString cleanPath =
            QDir::cleanPath(QFileInfo(entry.path).absoluteFilePath());
        const bool repaired = repairedSet.contains(cleanPath);

        const bool has_error = !error.isEmpty();
        const bool has_problem = !problem.isEmpty() && !loaded;
        if (!loaded && !preloaded && !has_error && !has_problem && !repaired)
            continue;

        if (loaded)
            ++loaded_count;
        if (preloaded)
            ++preloaded_count;
        if (has_error || has_problem)
            ++error_count;
        if (repaired)
            ++repaired_count;

        QString state;
        if (has_error)
            state = stateText("Error");
        else if (has_problem && !loaded)
            state = stateText("Not loaded");
        else if (loaded && preloaded)
            state = repaired ? tr("Loaded (repaired)") : stateText("Loaded");
        else if (loaded)
            state = repaired ? tr("Loaded (repaired)")
                             : stateText("Loaded (dependency)");
        else if (repaired)
            state = stateText("Repaired");
        else
            state = stateText("Pending");

        new QTreeWidgetItem(m_tree, QStringList{
            entry.module.isEmpty() ? entry.file : entry.module,
            state, entry.revision, entry.file});
        m_tree->topLevelItem(m_tree->topLevelItemCount() - 1)
            ->setToolTip(3, entry.path);
    }

    auto *summary = new QLabel(
        tr("%1 loaded, %2 preloaded, %3 errors, %4 repaired")
            .arg(loaded_count).arg(preloaded_count)
            .arg(error_count).arg(repaired_count),
        this);
    summary->setWordWrap(true);
    layout->addWidget(summary);
    layout->addWidget(m_tree, 1);

    auto *buttons = new QDialogButtonBox(QDialogButtonBox::Close, this);
    connect(buttons, &QDialogButtonBox::rejected, this, &QDialog::reject);
    connect(buttons, &QDialogButtonBox::accepted, this, &QDialog::accept);
    layout->addWidget(buttons);
}
