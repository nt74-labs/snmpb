// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-FileCopyrightText: 2026 SnmpB contributors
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
#ifndef MIBTEXTEDIT_H
#define MIBTEXTEDIT_H

#include <QTextEdit>
#include <QVector>

class QCompleter;

// One diagnostic as the editor paints it: a wavy underline plus a hover text.
// The linter speaks in these, but so could any future check (spelling, a
// project rule), so the editor does not need to know where they came from.
struct EditorDiagnostic
{
    int line = 1;       // 1-based
    int column = 1;     // 1-based
    int length = 0;     // 0 = underline to end of line
    int severity = 0;   // 0 error, 1 warning, 2 info
    QString message;
};

class MibTextEdit: public QTextEdit
{
    Q_OBJECT

public:
    MibTextEdit(QWidget *parent = 0);

    // Extra words offered by completion on top of the document's own
    // identifiers: the MIB keywords, the base types, the module names the
    // library knows about.
    void SetVocabulary(const QStringList &words);

    void SetDiagnostics(const QVector<EditorDiagnostic> &list);
    void ClearDiagnostics(void);

    bool canInsertFromMimeData( const QMimeData *source ) const override;
    void insertFromMimeData( const QMimeData *source ) override;

signals:
    void FileLoaded( const QString& fileName );

public slots:
    void ToggleComment(void);
    void DuplicateLine(void);
    void DeleteLine(void);
    void MoveLineUp(void);
    void MoveLineDown(void);
    void IndentSelection(void);
    void UnindentSelection(void);
    void ZoomIn(void);
    void ZoomOut(void);
    void ZoomReset(void);
    void ToggleWordWrap(void);
    void FormatDocument(void);
    void ShowCompletions(void);

protected:
    void keyPressEvent(QKeyEvent *event) override;
    bool event(QEvent *event) override;

private:
    void UpdateHighlights(void);
    void MoveLine(int delta);
    void ReplaceBlockText(int blockNumber, const QString &text);
    void InsertCompletion(const QString &word);
    QString CurrentWordPrefix(void) const;
    void RefreshCompletionModel(void);
    const EditorDiagnostic *DiagnosticAt(int line) const;
    int MatchingBracket(int position) const;

    QVector<EditorDiagnostic> diagnostics;
    QCompleter *completer;
    QStringList vocabulary;
    QStringList documentWords;
    bool wordsDirty;
    int basePointSize;
};

#endif /* MIBTEXTEDIT_H */
