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
#include <QtGui>
#include <QRegularExpression>
#include <QScrollBar>
#include <QFileDialog>
#include <QMessageBox>
#include <QEvent>
#include <QVBoxLayout>
#include <qfileinfo.h>
#include <qpainter.h>
#include "mibeditor.h"
#include "apppaths.h"
#include "mibbackend.h"
#include "mibmodule.h"

namespace {

// Vendors name their MIB files after the module, or ship them as *.txt, *.mib
// or *.my (Palo Alto, Brocade, several broadcast vendors). Filtering on a
// hand-picked suffix list hides files that are sitting right there, so accept
// the lot and let the compiler decide -- with "All Files" as the escape hatch.
QString MibFileDialogFilter(void)
{
    return QCoreApplication::translate("MibEditor",
        "MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.MIB *.TXT *.MY);;All Files (*)");
}

}

MibEditor::MibEditor(Snmpb *snmpb)
{
    s = snmpb;
    window = nullptr;

    // Menu items
    connect( s->MainUI()->fileNewAction, SIGNAL( triggered() ),
             this, SLOT( MibFileNew() ) );
    connect( s->MainUI()->fileOpenAction, SIGNAL( triggered() ),
             this, SLOT( MibFileOpen() ) );
    connect( s->MainUI()->fileSaveAction, SIGNAL( triggered() ),
             this, SLOT( MibFileSave() ) );
    connect( s->MainUI()->fileSaveAsAction, SIGNAL( triggered() ),
             this, SLOT( MibFileSaveAs() ) );
    connect( s->MainUI()->actionVerifyMIB, SIGNAL( triggered() ),
             this, SLOT( VerifyMIB() ) );
    connect( s->MainUI()->actionExtractMIBfromRFC, SIGNAL( triggered() ),
             this, SLOT( ExtractMIBfromRFC() ) );
    connect( s->MainUI()->MIBLog, SIGNAL ( itemDoubleClicked ( QListWidgetItem* ) ),
             this, SLOT( SelectedLogEntry ( QListWidgetItem* ) ) );
    connect( s->MainUI()->MIBFile->document(), SIGNAL(modificationChanged(bool)),
             this, SLOT( MibFileModified(bool) ));
    connect( s->MainUI()->MIBFile, SIGNAL( FileLoaded( const QString& ) ),
             this, SLOT( SetCurrentFileName( const QString& ) ));
    connect( s->MainUI()->actionGotoLine, SIGNAL( triggered() ),
             this, SLOT( GotoLine() ) );
    // Find and Find-next are routed by Snmpb::Find()/FindNext(), which decide
    // between the tree and this editor from the active window. Connecting them
    // here as well would make both fire on every trigger.
    connect( s->MainUI()->actionReplace, SIGNAL( triggered() ),
             this, SLOT( Replace() ) );

    // Syntax highlighter
    highlighter = new MibHighlighter(s->MainUI()->MIBFile->document());

    // Marker widget
    s->MainUI()->MIBFileMarker->setTextEditor(s->MainUI()->MIBFile);

    // Line number statusbar widget
    lnum = new QLabel();
    s->MainUI()->MIBFileStatus->addPermanentWidget(lnum);

    // Filename statusbar widget
    lfn = new QLabel();
    s->MainUI()->MIBFileStatus->addWidget(lfn);

    SetCurrentFileName("");

    connect( s->MainUI()->MIBFile, SIGNAL( cursorPositionChanged() ),
             this, SLOT( SetLineNumStatus() ) );

    SetLineNumStatus();

    s->MainUI()->MIBFile->setAcceptDrops(true);

    find_string = "";
    replace_string = "";
}

void MibEditor::AttachWindow(QWidget *page)
{
    window = new QWidget(nullptr, Qt::Window);
    window->setObjectName(QLatin1String("MibEditorWindow"));
    window->setWindowIcon(QIcon(QLatin1String(":/images/snmpb.png")));
    window->setWindowTitle(tr("MIB Editor"));

    QVBoxLayout *layout = new QVBoxLayout(window);
    layout->setContentsMargins(0, 0, 0, 0);
    layout->setSpacing(0);
    layout->addWidget(page);

    // The page came out of a QStackedWidget, which hides every non-current
    // page. That hide is an explicit flag, so showing the new parent is not
    // enough: without this the window opens with an empty body.
    page->show();

    // A QAction's shortcut only fires in a window that carries the action.
    // The document commands live in the main window's menu, so without this
    // Ctrl+S, Ctrl+O, Ctrl+F and Ctrl+G are dead in the editor -- which is
    // precisely where they are needed. Adding the same QAction to a second
    // window is supported; the trigger still runs once.
    Ui_MainW *ui = s->MainUI();
    const QList<QAction *> commands = {
        ui->fileNewAction, ui->fileOpenAction, ui->fileSaveAction,
        ui->fileSaveAsAction, ui->actionVerifyMIB, ui->actionExtractMIBfromRFC,
        ui->actionGotoLine, ui->actionFind, ui->actionFindNext,
        ui->actionReplace,
    };

    for (QAction *command : commands)
        window->addAction(command);

    // Closing the window with unsaved changes must ask first: the editor is a
    // single document window, so a mis-click on the title bar loses the work.
    window->installEventFilter(this);

    window->resize(960, 700);
}

bool MibEditor::eventFilter(QObject *obj, QEvent *event)
{
    if (obj == window && event->type() == QEvent::Close && !MaybeSave())
    {
        event->ignore();
        return true;
    }

    return QObject::eventFilter(obj, event);
}

void MibEditor::ShowWindow(void)
{
    if (!window)
        return;

    window->show();
    window->raise();
    window->activateWindow();
}

void MibEditor::CloseWindow(void)
{
    if (window)
        window->close();
}

bool MibEditor::IsWindowActive(void) const
{
    return window && window->isActiveWindow();
}

void MibEditor::SetCurrentFileName(const QString &FileName)
{
    LoadedFile = FileName;
    s->MainUI()->MIBFile->document()->setModified(false);
    MibFileModified(false);
    UpdateWindowTitle();
}

void MibEditor::UpdateWindowTitle(void)
{
    if (!window)
        return;

    QString name = LoadedFile.isEmpty() ? tr("Untitled")
                                        : QFileInfo(LoadedFile).fileName();

    // A module that came from a read-only place (a system MIB directory, a
    // mounted pack) can still be edited and saved elsewhere, but the window
    // has to say so before the user wastes an afternoon on it.
    if (!LoadedFile.isEmpty() && !QFileInfo(LoadedFile).isWritable())
        name += tr(" [read-only]");

    if (s->MainUI()->MIBFile->document()->isModified())
        name += QLatin1String(" *");

    window->setWindowTitle(tr("%1 — MIB Editor").arg(name));
}

bool MibEditor::MaybeSave(void)
{
    if (!s->MainUI()->MIBFile->document()->isModified())
        return true;

    const QString name = LoadedFile.isEmpty() ? tr("Untitled")
                                              : QFileInfo(LoadedFile).fileName();

    const int answer = QMessageBox::warning(
        window, tr("MIB Editor"),
        tr("%1 has unsaved changes.\n\nSave them before closing?").arg(name),
        QMessageBox::Save | QMessageBox::Discard | QMessageBox::Cancel,
        QMessageBox::Save);

    if (answer == QMessageBox::Cancel)
        return false;

    if (answer == QMessageBox::Discard)
        return true;

    MibFileSave();

    return !s->MainUI()->MIBFile->document()->isModified();
}

QString MibEditor::SuggestedFileName(void) const
{
    // Vendors name the file after the module often enough that the module
    // name in the document is the best guess available.
    static const QRegularExpression defs(
        QStringLiteral("\\b([A-Za-z][A-Za-z0-9_-]*)\\s+(?:PIB-)?DEFINITIONS\\s*"
                       "(?:AUTOMATIC\\s+TAGS\\s*)?::=\\s*BEGIN"));

    QString base = QStringLiteral("UNTITLED-MIB");

    const QRegularExpressionMatch match =
        defs.match(s->MainUI()->MIBFile->toPlainText());
    if (match.hasMatch())
        base = match.captured(1);

    return QDir(AppPaths::MibCollectionDir()).filePath(base + QStringLiteral(".mib"));
}

void MibEditor::MibFileModified(bool modified)
{
    s->MainUI()->fileSaveAction->setEnabled(modified);

    QString ShownName;
    if (LoadedFile.isEmpty())
        ShownName = "UNTITLED-MIB";
    else
        ShownName = QFileInfo(LoadedFile).fileName();

    if (modified)
        lfn->setText(tr("%1 *").arg(ShownName));
    else
        lfn->setText(tr("%1").arg(ShownName));
}

void MibEditor::MibFileNew(void)
{
    ShowWindow();

    if (!MaybeSave())
        return;

    s->MainUI()->MIBFile->clear();
    SetCurrentFileName("");
}

void MibEditor::GotoLine(void)
{
    ShowWindow();
    QDialog d(s->MainUI()->MIBFile);

    goto_uid.setupUi(&d);
    connect( goto_uid.PushButton2, SIGNAL( clicked() ), 
             this, SLOT( ExecuteGotoLine() ));
    connect( goto_uid.PushButton2, SIGNAL( clicked() ), 
             &d, SLOT( accept() ));
    goto_uid.spinLine->setFocus(Qt::TabFocusReason);
    d.exec();
}

void MibEditor::ExecuteGotoLine(void)
{
    QTextBlock currentBlock = s->MainUI()->MIBFile->document()->begin();
    QTextBlock foundBlock;
    int l = 1;
    int found = 0;

    int line = goto_uid.spinLine->value();

    // Loop through the blocks
    while(currentBlock.isValid())
    {
        if (l == line)
        {
            found = 1;
            foundBlock = currentBlock;
            break;
        }

        currentBlock = currentBlock.next();
        l++;
    };

    if (found)
    {
        // Change scrollbar to put the marker visible in the middle of the editor
        int halfViewPortHeight = s->MainUI()->MIBFile->maximumViewportSize().height()/2;
        int yCoord = (int)foundBlock.layout()->position().y();
        int yAdjust = (yCoord < halfViewPortHeight)?yCoord : halfViewPortHeight;
        int halfLineHeight = (int)foundBlock.layout()->boundingRect().height()/2;

        s->MainUI()->MIBFile->verticalScrollBar()->setValue(yCoord - yAdjust);

        // Set the cursor position to the marker line
        QPoint cursorPos(0, yAdjust+halfLineHeight);
        QTextCursor tc = s->MainUI()->MIBFile->cursorForPosition(cursorPos);

        s->MainUI()->MIBFile->setTextCursor(tc);

        // Finally, set the focus to the editor
        s->MainUI()->MIBFile->setFocus(Qt::OtherFocusReason);
    }
}

void MibEditor::Find(void)
{
    QDialog d(s->MainUI()->MIBFile);

    find_uid.setupUi(&d);
    connect( find_uid.buttonFindNext, SIGNAL( clicked() ), 
             this, SLOT( ExecuteFind() ));
    find_uid.comboFind->setFocus(Qt::TabFocusReason);

    find_uid.comboFind->addItems(find_strings);
    if (!find_string.isEmpty())
        find_uid.comboFind->setCurrentIndex(find_uid.comboFind->findText(find_string));
    d.exec();
}

void MibEditor::ExecuteFindNext(void)
{
    Find(false);
}

void MibEditor::ExecuteFind(void)
{
    Find(true);
}

void MibEditor::Find(bool reevaluate)
{
    QTextCursor tc;

    if (reevaluate)
    {
        ff = QTextDocument::FindFlags();
        find_string = find_uid.comboFind->currentText();
        if (!find_strings.contains(find_string))
            find_strings.append(find_string);

        if (find_uid.checkWords->isChecked())
            ff |= QTextDocument::FindWholeWords;
        if (find_uid.checkCase->isChecked())
            ff |= QTextDocument::FindCaseSensitively;
        if (find_uid.checkBackward->isChecked())
            ff |= QTextDocument::FindBackward;
    }

    tc = s->MainUI()->MIBFile->document()->find(find_string, 
                                                s->MainUI()->MIBFile->textCursor(), 
                                                ff);

    if (!tc.isNull())
    {
        s->MainUI()->MIBFile->setTextCursor(tc);
        tc.select(QTextCursor::WordUnderCursor);
    }
}

void MibEditor::Replace(void)
{
    ShowWindow();
    QDialog d(s->MainUI()->MIBFile);

    replace_uid.setupUi(&d);
    connect( replace_uid.buttonReplace, SIGNAL( clicked() ), 
             this, SLOT( ExecuteReplace() ));
    connect( replace_uid.buttonFindNext, SIGNAL( clicked() ), 
             this, SLOT( ExecuteFindNextReplace() ));
    connect( replace_uid.buttonReplaceAll, SIGNAL( clicked() ), 
             this, SLOT( ExecuteReplaceAll() ));
    replace_uid.comboFind->setFocus(Qt::TabFocusReason);

    replace_uid.comboFind->addItems(find_strings);
    if (!find_string.isEmpty())
        replace_uid.comboFind->setCurrentIndex(replace_uid.comboFind->findText(find_string));
    replace_uid.comboReplace->addItems(replace_strings);
    if (!replace_string.isEmpty())
        replace_uid.comboReplace->setCurrentIndex(replace_uid.comboReplace->findText(replace_string));
    d.exec();
}

void MibEditor::ExecuteReplace(void)
{
    Replace(true);
}

void MibEditor::ExecuteFindNextReplace(void)
{
    Replace(false);
}

void MibEditor::ExecuteReplaceAll(void)
{
    while(!Replace(true)) ;
}

// 
// Replace text if doreplace is true, otherwise only do "find next"
// Returns true if the find next failed (end of document)
//
bool MibEditor::Replace(bool doreplace)
{
    QTextCursor tc;

    ff = QTextDocument::FindFlags();
    find_string = replace_uid.comboFind->currentText(); 
    if (!find_strings.contains(find_string))
        find_strings.append(find_string);
    replace_string = replace_uid.comboReplace->currentText();
    if (!replace_strings.contains(replace_string))
            replace_strings.append(replace_string);

    if (replace_uid.checkWords->isChecked())
        ff |= QTextDocument::FindWholeWords;
    if (replace_uid.checkCase->isChecked())
        ff |= QTextDocument::FindCaseSensitively;
    if (replace_uid.checkBackward->isChecked())
        ff |= QTextDocument::FindBackward;

    tc = s->MainUI()->MIBFile->textCursor();
    if(doreplace && !tc.isNull() && tc.hasSelection() && 
       (tc.selectedText().compare(find_string, 
                                  (replace_uid.checkCase->isChecked()?
                                  Qt::CaseSensitive:Qt::CaseInsensitive))==0))
        tc.insertText(replace_uid.comboReplace->currentText());

    tc = s->MainUI()->MIBFile->document()->find(find_string,
                                                s->MainUI()->MIBFile->textCursor(),
                                                ff);

    if (!tc.isNull())
    {
        s->MainUI()->MIBFile->setTextCursor(tc);
        tc.select(QTextCursor::WordUnderCursor);
    }

    return (tc.isNull()?true:false);
}

void MibEditor::MibFileOpen(QString fileName)
{
    ShowWindow();

    if (fileName.isEmpty())
        return;

    if (!MaybeSave())
        return;

    {
        QFile file(fileName);
        if (file.open(QIODevice::ReadOnly | QFile::Text))
        {
            s->MainUI()->MIBFile->setPlainText(file.readAll());
            SetCurrentFileName(fileName);
            s->MainUI()->MIBFile->moveCursor(QTextCursor::Start);
        }
        else
        {
            QMessageBox::critical(nullptr, tr("SnmpB: Open MIB File"),
                                  tr("Cannot open file %1: %2.\n")
                                  .arg(file.fileName())
                                  .arg(file.errorString()));
        }

        file.close();
    }
}

void MibEditor::MibFileOpen(void)
{
    QString fileName = NULL;

    fileName = QFileDialog::getOpenFileName(s->MainUI()->MIBFile,
                                            tr("Open File"), "", 
                                            MibFileDialogFilter());
    MibFileOpen(fileName);
}

bool MibEditor::WriteFile(const QString &path, QString *error)
{
    QFile file(path);
    if (!file.open(QFile::WriteOnly | QFile::Truncate))
    {
        if (error)
            *error = file.errorString();
        return false;
    }

    QTextStream ts(&file);
    ts << s->MainUI()->MIBFile->toPlainText();
    file.close();

    return true;
}

void MibEditor::AfterSave(void)
{
    SetCurrentFileName(LoadedFile);

    // Order matters. Verify first: it parses the file with full diagnostics
    // and reports them in this window. Re-indexing afterwards rebuilds the
    // tree, and a rebuild would hide the fact that the parse just failed.
    VerifyMIB();

    s->MibModuleObj()->ModuleFileChanged(LoadedFile);
}

void MibEditor::MibFileSave(void)
{
    if (LoadedFile.isEmpty())
        return MibFileSaveAs();

    const QFileInfo info(LoadedFile);

    if (info.exists() && !info.isWritable())
    {
        QMessageBox::information(window, tr("SnmpB: Save MIB File"),
                                 tr("%1 is read-only.\n\n"
                                    "Save a copy into your MIB collection instead.")
                                     .arg(info.fileName()));
        return MibFileSaveAs();
    }

    QString error;
    if (!WriteFile(LoadedFile, &error))
    {
        QMessageBox::warning(window, tr("SnmpB: Save MIB File"),
                             tr("Cannot save file %1: %2")
                                 .arg(LoadedFile, error));
        return;
    }

    AfterSave();
}

void MibEditor::MibFileSaveAs(void)
{
    QString fileName = QFileDialog::getSaveFileName(
        window, tr("Save As…"), SuggestedFileName(), MibFileDialogFilter());

    if (fileName.isEmpty())
        return;

    QString error;
    if (!WriteFile(fileName, &error))
    {
        QMessageBox::warning(window, tr("SnmpB: Save MIB File"),
                             tr("Cannot save file %1: %2").arg(fileName, error));
        return;
    }

    LoadedFile = fileName;
    AfterSave();
}

void MibEditor::ErrorHandler(const MibError &error)
{
    QString message;
    QListWidgetItem *item;
    QBrush item_brush;

    switch (error.severity)
    {
        case 0:
        case 1:
        case 2:
        case 3:
            message += tr("Error ");
            num_error++;
            item_brush.setColor(Qt::red);
            break;
        case 4:
        case 5:
            message += tr("Warning ");
            num_warning++;
            item_brush.setColor(Qt::darkYellow);
            break;
        case 6:
        case 7:
        case 8:
        case 9:
            message += tr("Info ");
            num_info++;
            item_brush.setColor(Qt::blue);
            break;
    }

    message += tr("(level %1), line %2: [%3] %4")
                       .arg(error.severity).arg(error.line)
                       .arg(error.tag, error.message);
    item = new QListWidgetItem(message, s->MainUI()->MIBLog);
    item->setForeground(item_brush);
    s->MainUI()->MIBLog->addItem(item);
}

MibEditor *CurrentEditorObject = NULL;
static void ErrorHdlr(const MibError &error)
{
    if (CurrentEditorObject)
        CurrentEditorObject->ErrorHandler(error);
}

void MibEditor::VerifyMIB(void)
{
    if (LoadedFile.isEmpty())
    {
        s->MainUI()->MIBLog->clear();
        s->MainUI()->MIBLog->addItem(new QListWidgetItem(
            tr("Save the module first: verification reads the file from disk."),
            s->MainUI()->MIBLog));
        return;
    }

    MibBackend *mib = Mib();

    s->MainUI()->MIBLog->clear();
    CurrentEditorObject = this;
    mib->SetErrorHandler(ErrorHdlr);
    mib->SetErrorLevel(MibErrorLevel::All);

    num_error = 0;
    num_warning = 0;
    num_info = 0;

    QString start_msg = tr("Starting MIB verification…");
    s->MainUI()->MIBLog->addItem(new QListWidgetItem(start_msg, 
                                                     s->MainUI()->MIBLog));

    mib->LoadModule(QDir::toNativeSeparators(LoadedFile));

    //: %1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos
    QString stop_msg = tr("Verification complete. %1, %2, %3")
                          .arg(tr("%n errors", "", num_error))
                          .arg(tr("%n warnings", "", num_warning))
                          .arg(tr("%n infos", "", num_info))
                          ;
    s->MainUI()->MIBLog->addItem(new QListWidgetItem(stop_msg, 
                                                     s->MainUI()->MIBLog));

    // Reload everything
    s->MibModuleObj()->Refresh();
}

void MibEditor::ExtractMIBfromRFC(void)
{
    QRegularExpression module_regexp("^[ \t]*([A-Za-z0-9-]*) *(PIB-)?DEFINITIONS *(::=)? *(BEGIN)? *$");
    QRegularExpression page_regexp("\\[[pP]age [iv0-9]*\\] *");
    QRegularExpression macro_regexp("^[ \t]*[A-Za-z0-9-]* *MACRO *::=");
    QRegularExpression end_regexp("^[ \t]*END[ \t]*$");
    QRegularExpression blankline_regexp("^[ \t]*$");
    QRegularExpression blank_regexp("[^ \t]");
    QRegularExpression leadingspaces_regexp("^([ ]*)");
    QRegularExpression draft_regexp("^[ ]*Internet[ \\-]Draft");

    QFile file_in("empty");
    QFile file_tmpout("empty");
    QFile file_out("empty");
    QTextStream in(&file_in);
    QTextStream tmpout; 
    QTextStream out; 

    QString line;
    QString module;
    QStringList modules;

    QString dir = NULL, filename = NULL;
    int skipmibfile = 0, skip = 0, skipped = 0, macro = 0, n = 0;

    // Open RFC file
    filename = QFileDialog::getOpenFileName(s->MainUI()->MIBFile,
                                        tr("Open RFC file"), "", 
                                        tr("RFC files (*.txt);;All Files (*.*)"));

    if (!filename.isEmpty())
    {
        file_in.setFileName(filename);
        if (!file_in.open(QFile::ReadOnly | QFile::Text))
        {
            QMessageBox::warning(NULL, tr("SnmpB: Extract MIB from RFC"),
                                 tr("Cannot read file %1: %2\n")
                                 .arg(file_in.fileName())
                                 .arg(file_in.errorString()));
            return;
        }
    }
    else
        return;

    // Ask for directory where to save MIB files 
    dir = QFileDialog::getExistingDirectory(s->MainUI()->MIBFile,
                           tr("Select a destination folder for MIB modules"), "");

    if (dir.isEmpty())
    {
        QMessageBox::warning(NULL, tr("SnmpB: Extract MIB from RFC"),
                             tr("No directory selected. Aborting.\n"));
        file_in.close();
        return;
    }

    if (!QFileInfo(dir).isWritable())
    {
        QMessageBox::warning(NULL, tr("SnmpB: Extract MIB from RFC"),
                tr("Directory not writable by this user. Aborting.\n"));
        file_in.close();
        return;
    }

    // Extract & save each modules ...

    // Process each line
    while (in.atEnd() != true)
    {
        line = in.readLine();

        if (draft_regexp.match(line).hasMatch())
            continue;

        // Start of module
        if (module_regexp.match(line).hasMatch())
        {
            module = module_regexp.match(line).captured(1); 
            skip = 9;
            skipped = -1;
            macro = 0;
            n = 0;

            // Create temporary output file
            file_tmpout.setFileName(QDir::tempPath()+"/"+module+".tmp");
            file_tmpout.remove();
            if (!file_tmpout.open(QFile::ReadWrite | QFile::Text))
            {
                QMessageBox::warning(NULL, tr("SnmpB: Extract MIB from RFC"),
                                     tr("Cannot create file %1: %2. Abort.\n")
                                     .arg(file_tmpout.fileName())
                                     .arg(file_tmpout.errorString()));
                file_in.close();
                return;
            }

            tmpout.setDevice(&file_tmpout); 

            // Create output file
            file_out.setFileName(dir+"/"+module);
            if (file_out.exists())
            {
                QMessageBox mb(QMessageBox::Question, 
                               tr("SnmpB: Extract MIB from RFC"), 
                               tr("The file %1 already exists.\n")
                               .arg(file_out.fileName()));
                QPushButton *ob = mb.addButton(tr("Overwrite"), 
                                               QMessageBox::YesRole);
                QPushButton *sb = mb.addButton(tr("Skip"), 
                                               QMessageBox::NoRole);
                mb.exec();

                if (mb.clickedButton() == ob)
                {
                    // overwrite 
                    skipmibfile = 0;
                }
                else if (mb.clickedButton() == sb)
                {
                    // skip 
                    skipmibfile = 1;
                }
            }
            else
                skipmibfile = 0;

            if (!skipmibfile)
            {
                file_out.remove();
                if (!file_out.open(QFile::ReadWrite | QFile::Text))
                {
                    QMessageBox::warning(NULL, tr("SnmpB: Extract MIB from RFC"),
                                         tr("Cannot create file %1: %2. Skipping.\n")
                                         .arg(file_out.fileName())
                                         .arg(file_out.errorString()));
                    skipmibfile = 1;
                }
                else
                    out.setDevice(&file_out);
            }
        }

        // At the end of a page we start the counter skipped to skip the
        // next few lines.
        if (page_regexp.match(line).hasMatch())
            skipped = 0;

        // If we are skipping...
        if (skipped >= 0)
        {
            skipped++;

            // If we have skipped enough lines to the top of the next page...
            if (skipped >= skip)
            {
                skipped = -1;
            }
            else
            {
                // Finish skipping, if we find a non-empty line, but not before
                // we have skipped four lines. remember the miminum of lines
                // we have ever skipped to keep empty lines in a modules that
                // appear near the top of a page.
                if ((skipped >= 4) && (blank_regexp.match(line).hasMatch()))
                {
                    if (skipped < skip)
                        skip = skipped;

                    skipped = -1;
                }   
            }
        }

        // So, if we are not skipping and inside a module, remember the line.
        if ((skipped == -1) && (module.length() > 0))
        {
            n++;
            tmpout << line << Qt::endl;
        }

        // Remember when we enter a macro definition
        if (macro_regexp.match(line).hasMatch())
            macro = 1;

        // End of module
        if (end_regexp.match(line).hasMatch())
        {
            if (macro == 0)
            {
                tmpout.flush(); 
                tmpout.seek(0);

                int strip = 99, p = 0;

                while (tmpout.atEnd() != true)
                {
                    line = tmpout.readLine();

                    // Find the minimum column that contains non-blank
                    // characters in order to cut a blank prefix off.
                    // Ignore lines that only contain white spaces.
                    if (!blankline_regexp.match(line).hasMatch())
                    {
                        if (leadingspaces_regexp.match(line).hasMatch())
                        {
                            p = leadingspaces_regexp.match(line).captured(1).length(); 
                            if ((p < strip) && (line.length() > p))
                                strip = p;
                        }
                    }
                }

                tmpout.seek(0);

                if (!skipmibfile)
                {
                    int num_bl = 0;

                    while (tmpout.atEnd() != true)
                    {
                        line = tmpout.readLine();
                        // For each block of consecutive blank lines,
                        // remove all lines but one.
                        if (blankline_regexp.match(line).hasMatch())
                        {
                            num_bl++;
                            continue;
                        }
                        else
                        {
                            if (num_bl > 0)
                                out << Qt::endl;
                            num_bl = 0;
                        }

                        out << line.remove(0, strip) << Qt::endl;
                    }

                    out.flush(); 
                    file_out.close();

                    modules << module;
                }

                file_tmpout.remove();

                module = "";
            }
            else
            {
                macro = 0;
            }
        }
    }

    file_in.close();
 
    if(modules.size() > 0)
    {
        QMessageBox::information(NULL, tr("SnmpB: Extract MIB from RFC"),
                                 //: %n is the number of MIBs for pluralization; %1 is multiline list of that many filenames.
                                 tr("%n MIB module(s) have been extracted. "
                                    "The following MIB modules were created: %1",
                                    "", modules.size())
                                 .arg(modules.join("\n\t")));
    }
}

void MibEditor::SelectedLogEntry(QListWidgetItem *item)
{
    QRegularExpression expression(" line ([1-9][0-9]*|0): ");
    QRegularExpressionMatch expression_match = expression.match(item->text());
    int line = expression_match.captured(1).toInt();

    s->MainUI()->MIBFileMarker->setMarker(line); 
}

void MibEditor::SetLineNumStatus(void)
{
    QString lc = tr("Line: %1, Col: %2").
                     arg(s->MainUI()->MIBFile->textCursor().blockNumber()+1).
                     arg(s->MainUI()->MIBFile->textCursor().columnNumber()+1);

    lnum->setText(lc);
}
