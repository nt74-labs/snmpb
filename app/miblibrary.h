// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The MIB Library: one place where every module the application knows about
// is listed, with its state, and every operation on it starts here.
//
// This replaces the 2.0 "MIB Modules" tab, which had two lists (loaded,
// unloaded) with no way to reach a module's file at all: you could add and
// remove a module, but not open it, not look at it, not delete it, and not see
// why it failed. Every professional MIB browser -- MG-SOFT, AGENT++ MIB
// Explorer, iReasoning -- treats the module collection as the centre of the
// workflow, because that is where the answer to "what do I have?" lives.
#ifndef MIBLIBRARY_H
#define MIBLIBRARY_H

#include <QWidget>

#include "mibindex.h"

class QCheckBox;
class QLabel;
class QLineEdit;
class QPushButton;
class QTextBrowser;
class QTreeWidget;

class Snmpb;

class MibLibrary : public QWidget
{
    Q_OBJECT

public:
    explicit MibLibrary(Snmpb *snmpb, QWidget *parent = nullptr);

public slots:
    void Refresh();
    void Import();
    void LoadMibs();

    void EditSelected();
    void RepairSelected();
    void LoadSelected();
    void UnloadSelected();
    void UnloadModule(const QString &module);
    void DeleteSelected();
    void RevealSelected();

signals:
    void EditRequested(const QString &path);
    void NewRequested();

private slots:
    void ApplyFilter();
    void SelectionChanged();

private:
    void BuildUi();
    void SetDetails(const MibIndexEntry *entry);
    void ApplyStatusText();

    QString SelectedModule() const;
    QString SelectedPath() const;
    void SetStatus(const QString &text, const QString &detailText = QString());
    void UnloadModules(const QStringList &chosen);

protected:
    void resizeEvent(QResizeEvent *event) override;

private:
    Snmpb *s;

    QLineEdit *search;
    QCheckBox *loadedOnly;
    QTreeWidget *modules;
    QTextBrowser *details;
    QLabel *status;
    QString statusFull;
    QString statusDetails;
    QPushButton *newButton;
    QPushButton *importButton;
    QPushButton *summaryButton;
    QPushButton *loadFilesButton;
    QPushButton *loadButton;
    QPushButton *unloadButton;
    QPushButton *editButton;
    QPushButton *repairButton;
    QPushButton *revealButton;
    QPushButton *deleteButton;
};

#endif // MIBLIBRARY_H
