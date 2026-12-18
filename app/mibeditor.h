// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MIBEDITOR_H
#define MIBEDITOR_H

#include <QWidget>
#include <QLabel>
#include <QTextEdit>

#include <QHash>
#include <QTimer>
#include <QVector>

#include "snmpb.h"
#include "mibbackend.h"
#include "mibhighlighter.h"
#include "miblint.h"
#include "mibtextedit.h"
#include "ui_gotoline.h"
#include "ui_find.h"
#include "ui_replace.h"

class QVBoxLayout;

class MibEditor: public QObject
{
    Q_OBJECT
    
public:
    MibEditor(Snmpb *snmpb);
    void ErrorHandler(const MibError &error);

    // The editor is a document window of its own, not a tab. The main window
    // hands it the page built by the .ui file, so all of the existing widget
    // wiring (marker, status bar, verification log) keeps working unchanged.
    void AttachWindow(QWidget *page);
    void ShowWindow();
    void CloseWindow();
    bool IsWindowActive() const;

protected:
    bool eventFilter(QObject *obj, QEvent *event) override;

public slots:
    void MibFileNew();
    void MibFileOpen();
    void MibFileOpen(QString fileName);
    void MibFileSave();
    void MibFileSaveAs();
    void VerifyMIB();
    void ExtractMIBfromRFC();
    void SelectedLogEntry(QListWidgetItem *item);
    void SetLineNumStatus(); 
    void MibFileModified(bool modified);
    void GotoLine();
    void Find();
    void Replace();
    void ExecuteGotoLine();
    void ExecuteFind();
    void ExecuteFindNext();
    void ExecuteReplace();
    void ExecuteFindNextReplace();
    void ExecuteReplaceAll();
    void SetCurrentFileName(const QString &FileName);

    // Runs the structural checks and repaints the squiggles. Debounced while
    // typing, so it is cheap enough to run on every change.
    void RunLint();

    // MIB -> Check Syntax: the same checks, listed in the log so every finding
    // is one double-click away from its line.
    void CheckSyntax();
    void JumpToFirstProblem();

private:
    void Find(bool reevaluate);
    bool Replace(bool doreplace);

    // A save is not finished when the bytes are on disk: the module has to be
    // re-parsed, re-indexed and, when it is loaded, put back into the tree.
    bool WriteFile(const QString &path, QString *error);
    void AfterSave();
    bool MaybeSave();
    void UpdateWindowTitle();
    QString SuggestedFileName() const;

    // A menu bar of its own: the window is separate, so a File menu that only
    // exists in the main window is a File menu the user cannot find.
    void BuildMenuBar(QWidget *parentWindow, QVBoxLayout *layout);
    void UpdateSyntaxStatus();
    void RefreshVocabulary();

private:
    Snmpb *s;
    Ui_GotoLineDialog goto_uid;
    Ui_FindDialog find_uid;
    Ui_ReplaceDialog replace_uid;

    MibHighlighter *highlighter;
    QLabel *lnum;
    QLabel *lfn;
    QLabel *lsyntax;

    QTimer *lintTimer;
    QList<MibLintIssue> lintIssues;
    QStringList knownModules;

    QWidget *window;
    
    QString LoadedFile;

    int num_error;
    int num_warning;
    int num_info;

    QTextDocument::FindFlags ff;
    QStringList find_strings;
    QString find_string;
    QStringList replace_strings;
    QString replace_string;
};

#endif /* MIBEDITOR_H */

