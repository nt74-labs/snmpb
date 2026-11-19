// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
/*
    Copyright (C) 2004-2011 Martin Jolicoeur (snmpb1@gmail.com) 

    This file is part of the SnmpB project 
    (http://sourceforge.net/projects/snmpb)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/
#ifndef MIBEDITOR_H
#define MIBEDITOR_H

#include <qwidget.h>
#include <qlabel.h>
#include <qtextedit.h>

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
    void ShowWindow(void);
    void CloseWindow(void);
    bool IsWindowActive(void) const;

protected:
    bool eventFilter(QObject *obj, QEvent *event) override;

public slots:
    void MibFileNew(void);
    void MibFileOpen(void);
    void MibFileOpen(QString fileName);
    void MibFileSave(void);
    void MibFileSaveAs(void);
    void VerifyMIB(void);
    void ExtractMIBfromRFC(void);
    void SelectedLogEntry(QListWidgetItem *item);
    void SetLineNumStatus(void); 
    void MibFileModified(bool modified);
    void GotoLine(void);
    void Find(void);
    void Replace(void);
    void ExecuteGotoLine(void);
    void ExecuteFind(void);
    void ExecuteFindNext(void);
    void ExecuteReplace(void);
    void ExecuteFindNextReplace(void);
    void ExecuteReplaceAll(void);
    void SetCurrentFileName(const QString &FileName);

    // Runs the structural checks and repaints the squiggles. Debounced while
    // typing, so it is cheap enough to run on every change.
    void RunLint(void);

    // MIB -> Check Syntax: the same checks, listed in the log so every finding
    // is one double-click away from its line.
    void CheckSyntax(void);
    void JumpToFirstProblem(void);

private:
    void Find(bool reevaluate);
    bool Replace(bool doreplace);

    // A save is not finished when the bytes are on disk: the module has to be
    // re-parsed, re-indexed and, when it is loaded, put back into the tree.
    bool WriteFile(const QString &path, QString *error);
    void AfterSave(void);
    bool MaybeSave(void);
    void UpdateWindowTitle(void);
    QString SuggestedFileName(void) const;

    // A menu bar of its own: the window is separate, so a File menu that only
    // exists in the main window is a File menu the user cannot find.
    void BuildMenuBar(QWidget *window, QVBoxLayout *layout);
    void UpdateSyntaxStatus(void);
    void RefreshVocabulary(void);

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

