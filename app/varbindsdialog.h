// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The varbinds dialog: the user's list of variable bindings for
// multi-varbind GET/GETNEXT/GETBULK/SET operations, with the value editor
// behind it. Extracted from Agent (roadmap 12.4 step 4): the dialog owns
// its list and hands a copy to every operation as a parameter, so the
// Agent no longer carries shared varbind state between UI flows.

#ifndef SNMPB_VARBINDSDIALOG_H
#define SNMPB_VARBINDSDIALOG_H

#include <QObject>
#include <QVector>

#include "snmpengine.h"

#include "ui_varbinds.h"

class QDialog;
class Snmpb;
class MibSelection;

class VarbindsDialog : public QObject
{
    Q_OBJECT

public:
    VarbindsDialog(Snmpb *snmpb);
    ~VarbindsDialog() override;

    // The modal dialog. Run opens it as the user asked;
    // RunFrom first runs the MIB selection in the background, adds the
    // resulting varbind, then opens the dialog (the MIB tree's
    // "varbinds" action).
    void Run();
    void RunFrom(const QString &oid);

    // The dialog's varbinds, in list order; empty when it holds none.
    // Every operation takes this as a parameter.
    QVector<SnmpB::EngineVb> Varbinds() const;

private slots:
    void New();
    void Edit();
    void Delete();
    void DeleteAll();
    void MoveUp();
    void MoveDown();
    void Quit();
    void Selected();
    void DoGet();
    void DoGetNext();
    void DoGetBulk();
    void DoSet();

private:
    // The printable value for the list column, with the ENUM and
    // Counter64 special cases the raw printable form would garble.
    QString ValueString(MibSelection &ms,
                          const SnmpB::EngineVb *vb);

    Snmpb *s;
    QDialog *vbd;
    Ui_Varbinds *vbui;
};

#endif
