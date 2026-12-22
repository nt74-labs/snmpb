// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The import dialog: the one entry point for "here are some MIB files, make
// them usable".
//
// This is deliberately the only way files enter the library. 2.0 made the user
// add a directory in Preferences and hope; MG-SOFT, AGENT++ and iReasoning all
// route this through an explicit import that scans dependencies, copies (or
// references) the files, compiles them and reports what is missing. The
// difference matters: a vendor pack is seven files that import each other and
// two modules that are not in the pack at all, and the tool is expected to say
// so in one screen.
#ifndef MIBIMPORT_H
#define MIBIMPORT_H

#include <QDialog>
#include <QStringList>

class QLabel;
class QListWidget;
class QLineEdit;
class QRadioButton;

class Snmpb;

class MibImportDialog : public QDialog
{
    Q_OBJECT

public:
    explicit MibImportDialog(Snmpb *snmpb, QWidget *parent = nullptr);

private slots:
    void AddFiles();
    void AddFolder();
    void RemoveSelected();
    void DoImport();

private:
    void AddPaths(const QStringList &paths);
    void RefreshSummary();

    // Returns the number of files that ended up in the library. `outcomes`
    // carries one human-readable line per source path, which is what the
    // per-folder report is built from.
    int ImportOne(const QString &path, QStringList &imported, QStringList &failed,
                  QStringList &shadowed, QHash<QString, QString> &outcomes);

    // The result of an import can be many lines (one per folder, then one per
    // file), so it is shown in a scrollable report rather than in the one-line
    // footer or in a stack of message boxes.
    void ShowReport(const QString &text);

    // Walks the imported modules' IMPORTS clauses and offers to add whatever
    // is missing. Returns the modules to load, including any located files.
    QStringList ResolveMissingImports(const QStringList &modules);

    Snmpb *s;

    QListWidget *files;
    QRadioButton *copyIn;
    QRadioButton *inPlace;
    QLineEdit *group;
    QLabel *summary;
};

#endif // MIBIMPORT_H
