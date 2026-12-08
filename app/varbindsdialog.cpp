// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The varbinds dialog, extracted from Agent (roadmap 12.4 step 4). See
// varbindsdialog.h. The Agent-side Varbinds* methods moved here verbatim;
// only the operation entry points changed: they hand the dialog's list to
// the Agent as a parameter instead of filling Agent::vblist.

#include "varbindsdialog.h"
#include "syntaxnames.h"

#include "agent.h"
#include "mibbackend.h"
#include "mibselection.h"
#include "snmpb.h"

#include <QDialog>
#include <QDialog>
#include <QMessageBox>
#include <QTreeWidget>
#include <QTreeWidgetItem>
#include <algorithm>

// One row's payload: the varbind as built, the syntax code the selection
// dialog chose, and the value text the user typed (kept verbatim so an
// edit round-trips what was entered, not a re-rendering of it).
typedef struct
{
    SnmpB::EngineVb vb;
    int syntax;
    QString val;
} vb_data;

Q_DECLARE_METATYPE(vb_data);

VarbindsDialog::VarbindsDialog(Snmpb *snmpb)
{
    s = snmpb;

    vbui = new Ui_Varbinds();
    vbd = new QDialog(s->MainUI()->MIBTree);
    vbui->setupUi(vbd);
    connect(vbui->NewOp, &QPushButton::clicked, this, &VarbindsDialog::New);
    connect(vbui->EditOp, &QPushButton::clicked, this, &VarbindsDialog::Edit);
    connect(vbui->DeleteOp, &QPushButton::clicked, this, &VarbindsDialog::Delete);
    connect(vbui->DeleteAllOp, &QPushButton::clicked, this, &VarbindsDialog::DeleteAll);
    connect(vbui->MoveUpOp, &QPushButton::clicked, this, &VarbindsDialog::MoveUp);
    connect(vbui->MoveDownOp, &QPushButton::clicked, this, &VarbindsDialog::MoveDown);
    connect(vbui->QuitOp, &QPushButton::clicked, this, &VarbindsDialog::Quit);
    connect(vbui->GetOp, &QPushButton::clicked, this, &VarbindsDialog::DoGet);
    connect(vbui->GetNextOp, &QPushButton::clicked, this, &VarbindsDialog::DoGetNext);
    connect(vbui->GetBulkOp, &QPushButton::clicked, this, &VarbindsDialog::DoGetBulk);
    connect(vbui->SetOp, &QPushButton::clicked, this, &VarbindsDialog::DoSet);
    connect(vbui->VarbindsList, &QTreeWidget::itemSelectionChanged,
            this, &VarbindsDialog::Selected);
    connect(vbui->VarbindsList, &QTreeWidget::itemDoubleClicked,
            this, &VarbindsDialog::Edit);
}

VarbindsDialog::~VarbindsDialog()
{
    delete vbui;
}

void VarbindsDialog::Run()
{
    vbui->GetBulkOp->setEnabled(s->MainUI()->AgentProtoV1->isChecked()!=true);
    vbd->exec();
}

void VarbindsDialog::RunFrom(const QString& oid)
{
    // Do a background run of the mib selection dialog
    MibSelection ms(s, vbd, tr("New VarBind"), MibSelectionFlags());

    ms.bgrun(oid);

    const SnmpB::EngineVb *vb = ms.GetVarbind();
    if (vb)
    {
        QStringList sl;
        sl << ms.GetName() << ms.GetOid()
           << ms.GetSyntaxLabel() << ValueString(ms, vb);

        vb_data data;
        data.vb = *vb;
        data.syntax = ms.GetSyntaxCode();
        data.val = ms.GetValue();
        QTreeWidgetItem *qtwi = new QTreeWidgetItem(sl);
        QVariant qv;
        qv.setValue(data);
        qtwi->setData(0, Qt::UserRole, qv);
        vbui->VarbindsList->addTopLevelItem(qtwi);

        vbui->VarbindsList->setCurrentItem(qtwi);

        vbui->SNMPOps->setEnabled(true);
        vbui->GetBulkOp->setEnabled(s->MainUI()->AgentProtoV1->isChecked()!=true);
    }

    vbd->exec();
}

QVector<SnmpB::EngineVb> VarbindsDialog::Varbinds() const
{
    QVector<SnmpB::EngineVb> list;

    for(int i = 0; i < vbui->VarbindsList->topLevelItemCount(); i++)
        list += vbui->VarbindsList->topLevelItem(i)
                    ->data(0, Qt::UserRole).value<vb_data>().vb;

    return list;
}

void VarbindsDialog::New()
{
    // Create and run the mib selection dialog
    MibSelection ms(s, vbd, tr("New VarBind"), MibSelectionFlag::Set | MibSelectionFlag::Value);

    if (ms.run())
    {
        const SnmpB::EngineVb *vb = ms.GetVarbind();
        if (vb)
        {
            QStringList sl;
            sl << ms.GetName() << ms.GetOid()
               << ms.GetSyntaxLabel() << ValueString(ms, vb);

            vb_data data;
            data.vb = *vb;
            data.syntax = ms.GetSyntaxCode();
            data.val = ms.GetValue();
            QTreeWidgetItem *qtwi = new QTreeWidgetItem(sl);
            QVariant qv;
            qv.setValue(data);
            qtwi->setData(0, Qt::UserRole, qv);
            vbui->VarbindsList->addTopLevelItem(qtwi);

            vbui->SNMPOps->setEnabled(true);
            vbui->GetBulkOp->setEnabled(s->MainUI()->AgentProtoV1->isChecked()!=true);
        }
    }
}

void VarbindsDialog::Edit()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();
    if (items.size() != 1)
    {
        // Guidance, not a failure: the user simply has to pick one first.
        QMessageBox::information( nullptr, tr("Edit VarBind"),
                tr("Select a single variable binding"), QMessageBox::Ok);
        return;
    }

    // Create and run the mib selection dialog
    MibSelection ms(s, vbd, tr("Edit VarBind"), MibSelectionFlag::Set | MibSelectionFlag::Value);

    vb_data data = items[0]->data(0, Qt::UserRole).value<vb_data>();

    if (ms.run(items[0]->text(1), data.syntax, data.val))
    {
        const SnmpB::EngineVb *vb = ms.GetVarbind();
        if (vb)
        {
            items[0]->setText(0, ms.GetName());
            items[0]->setText(1, ms.GetOid());
            items[0]->setText(2, ms.GetSyntaxLabel());
            items[0]->setText(3, ValueString(ms, vb));

            data.vb = *vb;
            data.syntax = ms.GetSyntaxCode();
            data.val = ms.GetValue();
            QVariant qv;
            qv.setValue(data);
            items[0]->setData(0, Qt::UserRole, qv);
        }
    }
}

void VarbindsDialog::Delete()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();

    // All varbinds are top-level items, so the first deleted row's index
    // is the stable handle for re-selection. The old code picked the
    // item above/below the selection *before* deleting -- with the last
    // two rows selected that target was itself deleted, and
    // setCurrentItem() on the freed pointer crashed.
    if (items.isEmpty())
        return;
    const int first_row = vbl->indexOfTopLevelItem(items.first());
    for (int i = 0; i < items.size(); i++)
        delete vbl->takeTopLevelItem(vbl->indexOfTopLevelItem(items[i]));
    if (first_row >= 0 && first_row < vbl->topLevelItemCount())
        vbl->setCurrentItem(vbl->topLevelItem(first_row));

    if (vbui->VarbindsList->topLevelItemCount() == 0)
        vbui->SNMPOps->setEnabled(false);
}

void VarbindsDialog::DeleteAll()
{
    vbui->VarbindsList->clear();

    if (vbui->VarbindsList->topLevelItemCount() == 0)
        vbui->SNMPOps->setEnabled(false);
}

// External C function
bool CompareItemPositions(QTreeWidgetItem *i1, QTreeWidgetItem *i2)
{
    return (i1->treeWidget()->indexOfTopLevelItem(i1) <
            i1->treeWidget()->indexOfTopLevelItem(i2));
}

void VarbindsDialog::MoveUp()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();
    bool cleared = false;

    std::sort(items.begin(), items.end(), CompareItemPositions);

    for (int i = 0; i < items.size(); i++)
    {
        int idx = vbl->indexOfTopLevelItem(items[i]);
        int previdx = vbl->indexOfTopLevelItem(vbl->itemAbove(items[i]));

        if (previdx >= 0)
        {
            if (!cleared)
            {
                vbl->clearSelection();
                cleared = true;
            }

            QTreeWidgetItem *item = vbl->takeTopLevelItem(idx);

            vbl->insertTopLevelItem(previdx, item);
            item->setSelected(true);
        }
        else
            break;
    }
}

void VarbindsDialog::MoveDown()
{
    QTreeWidget *vbl = vbui->VarbindsList;
    QList<QTreeWidgetItem *> items = vbl->selectedItems();
    bool cleared = false;

    std::sort(items.begin(), items.end(), CompareItemPositions);

    for (int i = items.size()-1; i >= 0; i--)
    {
        int idx = vbl->indexOfTopLevelItem(items[i]);
        int nextidx = vbl->indexOfTopLevelItem(vbl->itemBelow(items[i]));

        if (nextidx > 0)
        {
            if (!cleared)
            {
                vbl->clearSelection();
                cleared = true;
            }

            QTreeWidgetItem *item = vbl->takeTopLevelItem(idx);

            vbl->insertTopLevelItem(nextidx, item);
            item->setSelected(true);
        }
        else
            break;
    }
}

void VarbindsDialog::Quit()
{
    vbd->accept();
}

void VarbindsDialog::Selected()
{
    QList<QTreeWidgetItem *> items = vbui->VarbindsList->selectedItems();

    if (items.isEmpty())
    {
        vbui->EditOp->setEnabled(false);
        vbui->DeleteOp->setEnabled(false);
        vbui->MoveUpOp->setEnabled(false);
        vbui->MoveDownOp->setEnabled(false);
    }
    else
    {
        vbui->EditOp->setEnabled(true);
        vbui->DeleteOp->setEnabled(true);
        vbui->MoveUpOp->setEnabled(true);
        vbui->MoveDownOp->setEnabled(true);
    }
}

void VarbindsDialog::DoGet()
{
    s->AgentObj()->Get(Varbinds());
}

void VarbindsDialog::DoGetNext()
{
    s->AgentObj()->GetNext(Varbinds());
}

void VarbindsDialog::DoGetBulk()
{
    s->AgentObj()->GetBulk(Varbinds());
}

void VarbindsDialog::DoSet()
{
    s->AgentObj()->Set(Varbinds());
}

QString VarbindsDialog::ValueString(MibSelection &ms,
                                     const SnmpB::EngineVb *vb)
{
    // Get the printable value, with an exception for the ENUMs and C64
    if (!ms.GetValue().isEmpty())
    {
        const MibTypeInfo *type = ms.GetNode() ? ms.GetNode()->Type() : nullptr;

        if (type && (type->BaseType() == MibBaseType::Enum) &&
            (ms.GetSyntaxCode() == SyntaxTags::Int32))
        {
            return Agent::GetPrintableValue(ms.GetNode(), vb);
        }
        else
            if (ms.GetSyntaxCode() == SyntaxTags::Counter64)
            {
                MibValue value;
                value.type = MibBaseType::Unsigned64;
                value.unsignedValue = vb->unsignedValue;
                return Mib()->RenderValue(value, nullptr).pretty;
            }
            else
                return Agent::GetPrintableValue(ms.GetNode(), vb);
    }

    return "";
}
