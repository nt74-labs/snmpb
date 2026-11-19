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
#include <QtGui>
#include <QAbstractItemView>
#include <QCompleter>
#include <QHelpEvent>
#include <QRegularExpression>
#include <QScrollBar>
#include <QSet>
#include <QStringListModel>
#include <QToolTip>
#include <qfileinfo.h>
#include <qmessagebox.h>

#include <algorithm>

#include "miblint.h"
#include "mibtextedit.h"

namespace
{
QColor SeverityColor(int severity)
{
    switch (severity)
    {
    case 0: return QColor(0xd9, 0x30, 0x25);   // error
    case 1: return QColor(0xb2, 0x6a, 0x00);   // warning
    default: return QColor(0x1a, 0x73, 0xe8);  // info
    }
}

bool IsWordChar(const QChar &c)
{
    return c.isLetterOrNumber() || c == QLatin1Char('_') ||
           c == QLatin1Char('-');
}
} // namespace

MibTextEdit::MibTextEdit(QWidget *parent):QTextEdit(parent)
{
    setTabChangesFocus(false);
    setLineWrapMode(QTextEdit::WidgetWidth);
    setWordWrapMode(QTextOption::WrapAtWordBoundaryOrAnywhere);
    setCursorWidth(2);

    basePointSize = font().pointSize();
    if (basePointSize <= 0)
        basePointSize = 11;

    // Completion. The popup takes focus while it is open, which is why the
    // editor's key handler does not have to forward arrows and Enter: Qt does
    // it, and the chosen word comes back through activated().
    completer = new QCompleter(this);
    completer->setWidget(this);
    completer->setCompletionMode(QCompleter::PopupCompletion);
    completer->setCaseSensitivity(Qt::CaseInsensitive);
    completer->setModel(new QStringListModel(this));

    connect(completer,
            QOverload<const QString &>::of(&QCompleter::activated),
            this, [this](const QString &word) { InsertCompletion(word); });

    connect(this, &QTextEdit::cursorPositionChanged,
            this, [this]() { UpdateHighlights(); });
    connect(this, &QTextEdit::textChanged, this, [this]() {
        wordsDirty = true;
        UpdateHighlights();
    });

    UpdateHighlights();
}

bool MibTextEdit::canInsertFromMimeData( const QMimeData *source ) const
{
    if (source->hasUrls() || source->hasText())
        return true;
    else
        return QTextEdit::canInsertFromMimeData(source);
}

void MibTextEdit::insertFromMimeData( const QMimeData *source )
{
    // This is simply pasted text, just add it to the textedit
    if ((source->hasText() == true) && (source->hasUrls() == false))
    {
        insertPlainText(source->text());
        return;
    }

    // Else, this is a dragged & dropped file (or a list of),
    // loop through all dropped files and open them in editor

    // Note: right now, only one opened file at a time is
    // supported so the loop below will overwrite each file in the
    // list with the previous one, leaving only the last one opened.
    QList<QUrl> url_list = source->urls();

    for (int i = 0; i < url_list.size(); i++)
    {
        QString fileName = url_list[i].toLocalFile();

        // Accept only .smi, mib, .pib, or no extension files
        QString ext = QFileInfo(fileName.toLatin1()).suffix();
        if (!fileName.isEmpty() && 
            (ext.isEmpty() || (ext == "smi") || (ext == "mib") || (ext == "pib")))
        {
            QFile file(fileName);

            if (file.open(QIODevice::ReadOnly | QFile::Text))
            {
                setPlainText(file.readAll());
                emit FileLoaded(fileName);
            }
            else
            {
                QMessageBox::critical(NULL, tr("SnmpB: Open MIB File"),
                        tr("Cannot open file %1: %2.\n")
                        .arg(file.fileName())
                        .arg(file.errorString()));
            }

            file.close();
        }
    }
}

void MibTextEdit::SetVocabulary(const QStringList &words)
{
    vocabulary = words;

    if (completer->model())
    {
        // Force a re-read on the next popup: the module list changes when the
        // library changes, without the document changing.
        RefreshCompletionModel();
    }
}

void MibTextEdit::SetDiagnostics(const QVector<EditorDiagnostic> &list)
{
    diagnostics = list;
    UpdateHighlights();
}

void MibTextEdit::ClearDiagnostics(void)
{
    if (diagnostics.isEmpty())
        return;

    diagnostics.clear();
    UpdateHighlights();
}

const EditorDiagnostic *MibTextEdit::DiagnosticAt(int line) const
{
    for (const EditorDiagnostic &diagnostic : diagnostics)
    {
        if (diagnostic.line == line)
            return &diagnostic;
    }

    return nullptr;
}

void MibTextEdit::UpdateHighlights(void)
{
    QList<QTextEdit::ExtraSelection> selections;

    const QTextCursor cursor = textCursor();

    // Current line, but only when nothing is selected: the selection has its
    // own colour and two overlapping backgrounds look like a bug.
    if (!cursor.hasSelection())
    {
        QTextEdit::ExtraSelection current;
        current.cursor = cursor;
        current.cursor.clearSelection();
        current.format.setProperty(QTextFormat::FullWidthSelection, true);

        QColor background = palette().color(QPalette::Highlight);
        background.setAlpha(26);
        current.format.setBackground(background);
        selections.append(current);
    }

    // Bracket match under or just behind the cursor.
    const QString text = toPlainText();
    int bracket = -1;

    for (int candidate : {cursor.position() - 1, cursor.position()})
    {
        if (candidate < 0 || candidate >= text.size())
            continue;
        if (QStringLiteral("{}()[]").contains(text.at(candidate)))
        {
            bracket = candidate;
            break;
        }
    }

    if (bracket >= 0)
    {
        const int match = MatchingBracket(bracket);
        if (match >= 0)
        {
            QColor color = palette().color(QPalette::Highlight);
            color.setAlpha(110);

            QTextCharFormat format;
            format.setBackground(color);

            for (int position : {bracket, match})
            {
                QTextEdit::ExtraSelection sel;
                sel.cursor = QTextCursor(document());
                sel.cursor.setPosition(position);
                sel.cursor.movePosition(QTextCursor::Right,
                                        QTextCursor::KeepAnchor);
                sel.format = format;
                selections.append(sel);
            }
        }
    }

    // Diagnostics: a wavy underline, never a background, so the text stays
    // readable and the highlighter's colours keep working underneath.
    for (const EditorDiagnostic &diagnostic : diagnostics)
    {
        QTextBlock block = document()->findBlockByNumber(diagnostic.line - 1);
        if (!block.isValid())
            continue;

        const int lineStart = block.position();

        // An empty line still gets one character of range: the paragraph
        // separator. Without that floor, a diagnostic on a blank line would
        // produce an inverted range and qBound() asserts on it.
        const int lineLength = qMax(1, block.length() - 1);
        const int lineEnd = lineStart + lineLength;

        int start = lineStart + qBound(0, diagnostic.column - 1, lineLength - 1);
        int end = diagnostic.length > 0 ? start + diagnostic.length : lineEnd;

        end = qMin(end, lineEnd);
        if (end <= start)
            end = qMin(start + 1, lineEnd);

        QTextEdit::ExtraSelection sel;
        sel.cursor = QTextCursor(document());
        sel.cursor.setPosition(start);
        sel.cursor.setPosition(end, QTextCursor::KeepAnchor);
        sel.format.setUnderlineStyle(QTextCharFormat::SpellCheckUnderline);
        sel.format.setUnderlineColor(SeverityColor(diagnostic.severity));
        selections.append(sel);
    }

    setExtraSelections(selections);
}

int MibTextEdit::MatchingBracket(int position) const
{
    const QString text = toPlainText();

    if (position < 0 || position >= text.size())
        return -1;

    const QChar open = text.at(position);
    QChar close;
    int step = 0;

    if (open == QLatin1Char('{'))      { close = QLatin1Char('}'); step = 1; }
    else if (open == QLatin1Char('}')) { close = QLatin1Char('{'); step = -1; }
    else if (open == QLatin1Char('(')) { close = QLatin1Char(')'); step = 1; }
    else if (open == QLatin1Char(')')) { close = QLatin1Char('('); step = -1; }
    else if (open == QLatin1Char('[')) { close = QLatin1Char(']'); step = 1; }
    else if (open == QLatin1Char(']')) { close = QLatin1Char('['); step = -1; }
    else return -1;

    int depth = 0;
    for (int i = position; i >= 0 && i < text.size(); i += step)
    {
        if (text.at(i) == open)
            ++depth;
        else if (text.at(i) == close)
        {
            --depth;
            if (depth == 0)
                return i;
        }
    }

    return -1;
}

bool MibTextEdit::event(QEvent *event)
{
    if (event->type() == QEvent::ToolTip && !diagnostics.isEmpty())
    {
        QHelpEvent *help = static_cast<QHelpEvent *>(event);
        const QTextCursor cursor = cursorForPosition(help->pos());

        if (const EditorDiagnostic *diagnostic =
                DiagnosticAt(cursor.blockNumber() + 1))
        {
            QToolTip::showText(help->globalPos(), diagnostic->message, this);
            return true;
        }
    }

    return QTextEdit::event(event);
}

void MibTextEdit::keyPressEvent(QKeyEvent *event)
{
    const QString inserted = event->text();

    // Ctrl+Space opens completion even inside a word the popup declined.
    if (event->key() == Qt::Key_Space &&
        event->modifiers().testFlag(Qt::ControlModifier))
    {
        ShowCompletions();
        return;
    }

    if (event->key() == Qt::Key_Return || event->key() == Qt::Key_Enter)
    {
        const QTextCursor cursor = textCursor();
        const QString line = cursor.block().text();
        const int column = cursor.positionInBlock();

        const QString before = line.left(column);
        QString indent;
        for (const QChar c : before)
        {
            if (c == QLatin1Char(' ') || c == QLatin1Char('\t'))
                indent += c;
            else
                break;
        }

        const QChar previous = before.isEmpty()
            ? QChar() : before.at(before.size() - 1);
        const QChar next = column < line.size() ? line.at(column) : QChar();

        // Enter between an auto-inserted pair puts the closing half on its own
        // line, which is how every OID block ends up formatted.
        if ((previous == QLatin1Char('{') && next == QLatin1Char('}')) ||
            (previous == QLatin1Char('(') && next == QLatin1Char(')')))
        {
            insertPlainText(QStringLiteral("\n") + indent + QStringLiteral("    ") +
                            QStringLiteral("\n") + indent);

            QTextCursor placed = textCursor();
            placed.movePosition(QTextCursor::Up);
            placed.movePosition(QTextCursor::EndOfLine);
            setTextCursor(placed);
            return;
        }

        const bool opens = previous == QLatin1Char('{') ||
                           previous == QLatin1Char('(') ||
                           previous == QLatin1Char('[');

        insertPlainText(QStringLiteral("\n") + indent +
                        (opens ? QStringLiteral("    ") : QString()));
        ensureCursorVisible();
        return;
    }

    if (event->key() == Qt::Key_Tab)
    {
        if (textCursor().hasSelection())
            IndentSelection();
        else
            insertPlainText(QStringLiteral("    "));
        return;
    }

    if (event->key() == Qt::Key_Backtab)
    {
        UnindentSelection();
        return;
    }

    // A closing character typed in front of the same character it would close
    // just moves over it: otherwise every "}" the user types becomes "}}".
    if (inserted.size() == 1 && QStringLiteral("}])>\"").contains(inserted.at(0)) &&
        !textCursor().hasSelection())
    {
        const QTextCursor cursor = textCursor();
        const QString line = cursor.block().text();
        const int column = cursor.positionInBlock();

        if (column < line.size() && line.at(column) == inserted.at(0))
        {
            QTextCursor moved = cursor;
            moved.movePosition(QTextCursor::Right);
            setTextCursor(moved);
            return;
        }
    }

    // Auto-close. With a selection the pair goes around it instead of after.
    if (inserted.size() == 1)
    {
        const QChar typed = inserted.at(0);
        QString closing;

        if (typed == QLatin1Char('{'))      closing = QStringLiteral("}");
        else if (typed == QLatin1Char('(')) closing = QStringLiteral(")");
        else if (typed == QLatin1Char('[')) closing = QStringLiteral("]");
        else if (typed == QLatin1Char('"')) closing = QStringLiteral("\"");

        if (!closing.isEmpty())
        {
            if (textCursor().hasSelection())
            {
                QTextCursor cursor = textCursor();
                const QString selected = cursor.selectedText();
                cursor.insertText(QString(typed) + selected + closing);
                return;
            }

            insertPlainText(QString(typed) + closing);

            QTextCursor inside = textCursor();
            inside.movePosition(QTextCursor::Left);
            setTextCursor(inside);
            return;
        }
    }

    QTextEdit::keyPressEvent(event);

    // Offer completion once a word is worth predicting. Typing anything else
    // dismisses the popup, as it does in an IDE.
    if (!inserted.isEmpty() && inserted.size() == 1)
    {
        if (IsWordChar(inserted.at(0)))
        {
            if (CurrentWordPrefix().size() >= 2)
                ShowCompletions();
            else
                completer->popup()->hide();
        }
        else
            completer->popup()->hide();
    }
}

QString MibTextEdit::CurrentWordPrefix(void) const
{
    QTextCursor cursor = textCursor();
    const QString line = cursor.block().text();
    int column = cursor.positionInBlock();

    int start = column;
    while (start > 0 && IsWordChar(line.at(start - 1)))
        --start;

    return line.mid(start, column - start);
}

void MibTextEdit::RefreshCompletionModel(void)
{
    if (wordsDirty)
    {
        documentWords.clear();

        static const QRegularExpression word(
            QStringLiteral("[A-Za-z_][A-Za-z0-9_-]*"));

        QRegularExpressionMatchIterator it = word.globalMatch(toPlainText());
        QSet<QString> seen;

        while (it.hasNext() && documentWords.size() < 20000)
        {
            const QString candidate = it.next().captured(0);
            if (seen.contains(candidate))
                continue;
            seen.insert(candidate);
            documentWords << candidate;
        }

        wordsDirty = false;
    }

    QSet<QString> all(vocabulary.cbegin(), vocabulary.cend());
    for (const QString &word : documentWords)
        all.insert(word);

    QStringList sorted(all.cbegin(), all.cend());
    sorted.sort(Qt::CaseInsensitive);

    if (auto *model = qobject_cast<QStringListModel *>(completer->model()))
        model->setStringList(sorted);
}

void MibTextEdit::ShowCompletions(void)
{
    if (textCursor().hasSelection())
        return;

    RefreshCompletionModel();

    const QString prefix = CurrentWordPrefix();
    completer->setCompletionPrefix(prefix);

    if (completer->completionCount() == 0 ||
        (completer->completionCount() == 1 &&
         completer->currentCompletion() == prefix))
    {
        completer->popup()->hide();
        return;
    }

    QRect rect = cursorRect();
    rect.setWidth(completer->popup()->sizeHintForColumn(0) +
                  completer->popup()->verticalScrollBar()->sizeHint().width() + 16);
    completer->complete(rect);
}

void MibTextEdit::InsertCompletion(const QString &word)
{
    QTextCursor cursor = textCursor();
    const QString prefix = CurrentWordPrefix();

    cursor.movePosition(QTextCursor::Left, QTextCursor::KeepAnchor,
                        prefix.size());
    cursor.insertText(word);
    setTextCursor(cursor);
}

void MibTextEdit::IndentSelection(void)
{
    QTextCursor cursor = textCursor();

    const QTextBlock first = document()->findBlock(cursor.selectionStart());
    const QTextBlock last = document()->findBlock(cursor.selectionEnd());

    QTextCursor edit(document());
    edit.beginEditBlock();

    for (QTextBlock block = first; block.isValid(); block = block.next())
    {
        if (!block.text().trimmed().isEmpty())
        {
            QTextCursor at(block);
            at.movePosition(QTextCursor::StartOfBlock);
            at.insertText(QStringLiteral("    "));
        }

        if (block == last)
            break;
    }

    edit.endEditBlock();
}

void MibTextEdit::UnindentSelection(void)
{
    QTextCursor cursor = textCursor();

    const QTextBlock first = document()->findBlock(cursor.selectionStart());
    const QTextBlock last = document()->findBlock(cursor.selectionEnd());

    QTextCursor edit(document());
    edit.beginEditBlock();

    for (QTextBlock block = first; block.isValid(); block = block.next())
    {
        const QString text = block.text();
        int remove = 0;

        while (remove < 4 && remove < text.size() &&
               text.at(remove) == QLatin1Char(' '))
            ++remove;

        if (remove == 0 && !text.isEmpty() &&
            text.at(0) == QLatin1Char('\t'))
            remove = 1;

        if (remove > 0)
        {
            QTextCursor at(block);
            at.movePosition(QTextCursor::StartOfBlock);
            at.movePosition(QTextCursor::Right, QTextCursor::KeepAnchor, remove);
            at.removeSelectedText();
        }

        if (block == last)
            break;
    }

    edit.endEditBlock();
}

void MibTextEdit::ReplaceBlockText(int blockNumber, const QString &text)
{
    const QTextBlock block = document()->findBlockByNumber(blockNumber);
    if (!block.isValid())
        return;

    QTextCursor cursor(block);
    cursor.movePosition(QTextCursor::StartOfBlock);
    cursor.movePosition(QTextCursor::EndOfBlock, QTextCursor::KeepAnchor);
    cursor.insertText(text);
}

void MibTextEdit::MoveLine(int delta)
{
    QTextCursor cursor = textCursor();

    const int number = cursor.blockNumber();
    const int target = number + delta;

    if (target < 0 || target >= document()->blockCount())
        return;

    const int column = cursor.positionInBlock();
    const QString moved = document()->findBlockByNumber(number).text();
    const QString swapped = document()->findBlockByNumber(target).text();

    QTextCursor edit(document());
    edit.beginEditBlock();
    ReplaceBlockText(number, swapped);
    ReplaceBlockText(target, moved);
    edit.endEditBlock();

    QTextCursor placed(document()->findBlockByNumber(target));
    placed.movePosition(QTextCursor::StartOfBlock);
    placed.movePosition(QTextCursor::Right, QTextCursor::MoveAnchor,
                        qMin(column, moved.size()));
    setTextCursor(placed);
    ensureCursorVisible();
}

void MibTextEdit::MoveLineUp(void)
{
    MoveLine(-1);
}

void MibTextEdit::MoveLineDown(void)
{
    MoveLine(1);
}

void MibTextEdit::DuplicateLine(void)
{
    const QTextCursor cursor = textCursor();
    const int number = cursor.blockNumber();
    const int column = cursor.positionInBlock();
    const QString text = cursor.block().text();

    QTextCursor edit(cursor);
    edit.movePosition(QTextCursor::EndOfBlock);
    edit.insertText(QStringLiteral("\n") + text);

    QTextCursor placed(document()->findBlockByNumber(number + 1));
    placed.movePosition(QTextCursor::StartOfBlock);
    placed.movePosition(QTextCursor::Right, QTextCursor::MoveAnchor,
                        qMin(column, text.size()));
    setTextCursor(placed);
}

void MibTextEdit::DeleteLine(void)
{
    const QTextBlock block = textCursor().block();

    QTextCursor cursor(block);
    cursor.movePosition(QTextCursor::StartOfBlock);

    if (block.next().isValid())
        cursor.movePosition(QTextCursor::EndOfBlock, QTextCursor::KeepAnchor);
    else if (block.previous().isValid())
    {
        // Last line: the newline that has to go belongs to the line above.
        cursor.movePosition(QTextCursor::Left, QTextCursor::KeepAnchor, 1);
        cursor.movePosition(QTextCursor::EndOfBlock, QTextCursor::KeepAnchor);
    }
    else
        cursor.movePosition(QTextCursor::EndOfBlock, QTextCursor::KeepAnchor);

    cursor.removeSelectedText();
}

void MibTextEdit::ToggleComment(void)
{
    QTextCursor cursor = textCursor();

    const QTextBlock first = document()->findBlock(cursor.selectionStart());
    QTextBlock last = document()->findBlock(cursor.selectionEnd());

    // A selection that ends at column 0 does not include that last line.
    if (last != first && cursor.selectionEnd() == last.position())
        last = last.previous();

    bool any = false;
    bool allCommented = true;

    for (QTextBlock block = first; block.isValid(); block = block.next())
    {
        const QString text = block.text().trimmed();
        if (!text.isEmpty())
        {
            any = true;
            if (!text.startsWith(QLatin1String("--")))
                allCommented = false;
        }

        if (block == last)
            break;
    }

    if (!any)
    {
        insertPlainText(QStringLiteral("-- "));
        return;
    }

    QTextCursor edit(document());
    edit.beginEditBlock();

    for (QTextBlock block = first; block.isValid(); block = block.next())
    {
        const QString text = block.text();
        int indent = 0;
        while (indent < text.size() &&
               (text.at(indent) == QLatin1Char(' ') ||
                text.at(indent) == QLatin1Char('\t')))
            ++indent;

        QTextCursor at(block);
        at.movePosition(QTextCursor::StartOfBlock);

        if (allCommented)
        {
            const QString rest = text.mid(indent);
            const int length = rest.startsWith(QLatin1String("-- "))
                ? 3 : 2;

            at.movePosition(QTextCursor::Right, QTextCursor::MoveAnchor, indent);
            at.movePosition(QTextCursor::Right, QTextCursor::KeepAnchor, length);
            at.removeSelectedText();
        }
        else if (!text.trimmed().isEmpty())
        {
            at.movePosition(QTextCursor::Right, QTextCursor::MoveAnchor, indent);
            at.insertText(QStringLiteral("-- "));
        }

        if (block == last)
            break;
    }

    edit.endEditBlock();
}

void MibTextEdit::ZoomIn(void)
{
    QFont current = document()->defaultFont();
    const int size = qMin(32, qMax(6, current.pointSize() + 1));
    current.setPointSize(size);
    document()->setDefaultFont(current);
}

void MibTextEdit::ZoomOut(void)
{
    QFont current = document()->defaultFont();
    const int size = qMax(6, current.pointSize() - 1);
    current.setPointSize(size);
    document()->setDefaultFont(current);
}

void MibTextEdit::ZoomReset(void)
{
    QFont current = document()->defaultFont();
    current.setPointSize(basePointSize);
    document()->setDefaultFont(current);
}

void MibTextEdit::ToggleWordWrap(void)
{
    setLineWrapMode(lineWrapMode() == QTextEdit::WidgetWidth
                        ? QTextEdit::NoWrap
                        : QTextEdit::WidgetWidth);
}

void MibTextEdit::FormatDocument(void)
{
    const QString before = toPlainText();
    const QString after = MibLint::Format(before);

    if (before == after)
        return;

    const int line = textCursor().blockNumber();

    QTextCursor edit(document());
    edit.beginEditBlock();
    edit.movePosition(QTextCursor::Start);
    edit.movePosition(QTextCursor::End, QTextCursor::KeepAnchor);
    edit.insertText(after);
    edit.endEditBlock();

    QTextCursor placed(document()->findBlockByNumber(line));
    placed.movePosition(QTextCursor::StartOfBlock);
    setTextCursor(placed);
}
