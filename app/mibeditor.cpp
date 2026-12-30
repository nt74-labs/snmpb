// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QAction>
#include <QDialog>
#include <QDir>
#include <QIcon>
#include <QKeySequence>
#include <QListWidget>
#include <QPushButton>
#include <QStackedWidget>
#include <QTextStream>
#include <QRegularExpression>
#include <QScrollBar>
#include <QFileDialog>
#include <QMessageBox>
#include <QEvent>
#include <QMenu>
#include <QMenuBar>
#include <QTimer>
#include <QVBoxLayout>
#include <QFileInfo>
#include <QTemporaryFile>
#include <QSaveFile>
#include <QPainter>
#include "mibeditor.h"
#include "apppaths.h"
#include "detailstyle.h"
#include <QGuiApplication>
#include "mibencoding.h"
#include "mibverify.h"
#include "mibindex.h"
#include "miblint.h"
#include "mibmodule.h"

namespace {

// Vendors name their MIB files after the module, or ship them as *.txt, *.mib
// or *.my (Palo Alto, Brocade, several broadcast vendors). Filtering on a
// hand-picked suffix list hides files that are sitting right there, so accept
// the lot and let the compiler decide -- with "All Files" as the escape hatch.
QString MibFileDialogFilter()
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
    connect(s->MainUI()->fileNewAction, &QAction::triggered,
            this, &MibEditor::MibFileNew);
    connect(s->MainUI()->fileOpenAction, &QAction::triggered,
            this, qOverload<>(&MibEditor::MibFileOpen));
    connect(s->MainUI()->fileSaveAction, &QAction::triggered,
            this, &MibEditor::MibFileSave);
    connect(s->MainUI()->fileSaveAsAction, &QAction::triggered,
            this, &MibEditor::MibFileSaveAs);
    connect(s->MainUI()->actionVerifyMIB, &QAction::triggered,
            this, &MibEditor::VerifyMIB);
    connect(s->MainUI()->actionExtractMIBfromRFC, &QAction::triggered,
            this, &MibEditor::ExtractMIBfromRFC);
    connect(s->MainUI()->actionCheckMibSyntax, &QAction::triggered,
            this, &MibEditor::CheckSyntax);
    connect(s->MainUI()->actionFormatMib, &QAction::triggered,
            s->MainUI()->MIBFile, &MibTextEdit::FormatDocument);
    connect(s->MainUI()->MIBLog, &QListWidget::itemDoubleClicked,
            this, &MibEditor::SelectedLogEntry);
    connect(s->MainUI()->MIBFile->document(), &QTextDocument::modificationChanged,
            this, &MibEditor::MibFileModified);
    connect(s->MainUI()->MIBFile, &MibTextEdit::FileLoaded,
            this, [this](const QString &fileName) { MibFileOpen(fileName); });
    connect(s->MainUI()->actionGotoLine, &QAction::triggered,
            this, &MibEditor::GotoLine);
    // Find and Find-next are routed by Snmpb::Find()/FindNext(), which decide
    // between the tree and this editor from the active window. Connecting them
    // here as well would make both fire on every trigger.
    connect(s->MainUI()->actionReplace, &QAction::triggered,
            this, qOverload<>(&MibEditor::Replace));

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

    // The linter's verdict lives in the status bar: it is always visible, it
    // never steals focus, and clicking it jumps to the first finding.
    lsyntax = new QLabel();
    lsyntax->setTextFormat(Qt::RichText);
    lsyntax->setTextInteractionFlags(Qt::TextBrowserInteraction);
    s->MainUI()->MIBFileStatus->addPermanentWidget(lsyntax);

    connect(lsyntax, &QLabel::linkActivated,
            this, [this](const QString &) { JumpToFirstProblem(); });

    SetCurrentFileName("");

    connect(s->MainUI()->MIBFile, &QTextEdit::cursorPositionChanged,
            this, &MibEditor::SetLineNumStatus);

    SetLineNumStatus();

    s->MainUI()->MIBFile->setAcceptDrops(true);

    find_string = "";
    replace_string = "";

    // Live structural checks. 400 ms is the usual debounce for an editor: a
    // burst of typing costs one pass, but the squiggles still feel attached to
    // the keystroke that caused them.
    lintTimer = new QTimer(this);
    lintTimer->setSingleShot(true);
    lintTimer->setInterval(400);

    connect(lintTimer, &QTimer::timeout, this, [this]() { RunLint(); });
    connect(s->MainUI()->MIBFile, &QTextEdit::textChanged,
            this, [this]() { lintTimer->start(); });

    RefreshVocabulary();

    connect(s->MibModuleObj(), &MibModule::ModulesChanged,
            this, [this]() { RefreshVocabulary(); RunLint(); });

    RunLint();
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
        ui->fileSaveAsAction, ui->actionVerifyMIB, ui->actionCheckMibSyntax,
        ui->actionFormatMib, ui->actionExtractMIBfromRFC,
        ui->actionGotoLine, ui->actionFind, ui->actionFindNext,
        ui->actionReplace, ui->actionImportMibs, ui->actionMibLibrary,
        ui->actionReloadMibs,
    };

    for (QAction *command : commands)
        window->addAction(command);

    BuildMenuBar(window, layout);

    // Closing the window with unsaved changes must ask first: the editor is a
    // single document window, so a mis-click on the title bar loses the work.
    window->installEventFilter(this);

    window->resize(1100, 780);
}

void MibEditor::BuildMenuBar(QWidget *parentWindow, QVBoxLayout *layout)
{
    Ui_MainW *ui = s->MainUI();
    MibTextEdit *edit = s->MainUI()->MIBFile;

    QMenuBar *bar = new QMenuBar(parentWindow);

    QMenu *fileMenu = bar->addMenu(tr("&File"));
    fileMenu->addAction(ui->fileNewAction);
    fileMenu->addAction(ui->fileOpenAction);
    fileMenu->addAction(ui->fileSaveAction);
    fileMenu->addAction(ui->fileSaveAsAction);
    fileMenu->addSeparator();
    fileMenu->addAction(ui->actionVerifyMIB);
    fileMenu->addAction(ui->actionCheckMibSyntax);
    fileMenu->addAction(ui->actionFormatMib);
    fileMenu->addSeparator();

    QAction *closeAction = fileMenu->addAction(tr("&Close"));
    closeAction->setShortcut(QKeySequence::Close);
    connect(closeAction, &QAction::triggered, parentWindow, &QWidget::close);
    parentWindow->addAction(closeAction);

    QMenu *editMenu = bar->addMenu(tr("&Edit"));

    // Undo/redo/cut/copy/paste have no QAction in the main window: the text
    // edit handles the keys itself, so these exist to make the operations
    // discoverable, not to add shortcuts.
    QAction *undo = editMenu->addAction(tr("&Undo"));
    undo->setShortcut(QKeySequence::Undo);
    connect(undo, &QAction::triggered, edit, &QTextEdit::undo);

    QAction *redo = editMenu->addAction(tr("&Redo"));
    redo->setShortcut(QKeySequence::Redo);
    connect(redo, &QAction::triggered, edit, &QTextEdit::redo);

    editMenu->addSeparator();

    QAction *cut = editMenu->addAction(tr("Cu&t"));
    cut->setShortcut(QKeySequence::Cut);
    connect(cut, &QAction::triggered, edit, &QTextEdit::cut);

    QAction *copy = editMenu->addAction(tr("&Copy"));
    copy->setShortcut(QKeySequence::Copy);
    connect(copy, &QAction::triggered, edit, &QTextEdit::copy);

    QAction *paste = editMenu->addAction(tr("&Paste"));
    paste->setShortcut(QKeySequence::Paste);
    connect(paste, &QAction::triggered, edit, &QTextEdit::paste);

    for (QAction *action : {undo, redo, cut, copy, paste})
        parentWindow->addAction(action);

    editMenu->addSeparator();
    editMenu->addAction(ui->actionFind);
    editMenu->addAction(ui->actionFindNext);
    editMenu->addAction(ui->actionReplace);
    editMenu->addAction(ui->actionGotoLine);
    editMenu->addSeparator();

    struct LocalCommand
    {
        QString text;
        QKeySequence shortcut;
        void (MibTextEdit::*slot)();
    };

    const QList<LocalCommand> local = {
        {tr("Toggle &Comment"), QKeySequence(Qt::CTRL | Qt::Key_Slash),
         &MibTextEdit::ToggleComment},
        {tr("&Duplicate Line"), QKeySequence(Qt::CTRL | Qt::SHIFT | Qt::Key_D),
         &MibTextEdit::DuplicateLine},
        {tr("De&lete Line"), QKeySequence(Qt::CTRL | Qt::SHIFT | Qt::Key_K),
         &MibTextEdit::DeleteLine},
        {tr("Move Line &Up"), QKeySequence(Qt::ALT | Qt::Key_Up),
         &MibTextEdit::MoveLineUp},
        {tr("Move Line Do&wn"), QKeySequence(Qt::ALT | Qt::Key_Down),
         &MibTextEdit::MoveLineDown},
        {tr("&Indent"), QKeySequence(Qt::CTRL | Qt::Key_BracketRight),
         &MibTextEdit::IndentSelection},
        {tr("Unin&dent"), QKeySequence(Qt::CTRL | Qt::Key_BracketLeft),
         &MibTextEdit::UnindentSelection},
    };

    for (const LocalCommand &command : local)
    {
        QAction *action = editMenu->addAction(command.text);
        action->setShortcut(command.shortcut);
        connect(action, &QAction::triggered, edit, command.slot);
        parentWindow->addAction(action);
    }

    editMenu->addSeparator();

    QAction *complete = editMenu->addAction(tr("&Complete Symbol"));
    complete->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_Space));
    connect(complete, &QAction::triggered, edit, &MibTextEdit::ShowCompletions);
    parentWindow->addAction(complete);

    QMenu *viewMenu = bar->addMenu(tr("&View"));

    const QList<QPair<QString, void (MibTextEdit::*)()>> viewCommands = {
        {tr("Zoom &In"), &MibTextEdit::ZoomIn},
        {tr("Zoom &Out"), &MibTextEdit::ZoomOut},
        {tr("&Reset Zoom"), &MibTextEdit::ZoomReset},
        {tr("&Word Wrap"), &MibTextEdit::ToggleWordWrap},
    };

    for (const auto &command : viewCommands)
    {
        QAction *action = viewMenu->addAction(command.first);
        connect(action, &QAction::triggered, edit, command.second);
        parentWindow->addAction(action);
    }

    QMenu *mibMenu = bar->addMenu(tr("&MIB"));
    mibMenu->addAction(ui->actionImportMibs);
    mibMenu->addAction(ui->actionMibLibrary);
    mibMenu->addSeparator();
    mibMenu->addAction(ui->actionReloadMibs);

    layout->setMenuBar(bar);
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

void MibEditor::ShowWindow()
{
    if (!window)
        return;

    window->show();
    window->raise();
    window->activateWindow();
}

void MibEditor::CloseWindow()
{
    if (window)
        window->close();
}

bool MibEditor::IsWindowActive() const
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

void MibEditor::UpdateWindowTitle()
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

bool MibEditor::MaybeSave()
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

QString MibEditor::SuggestedFileName() const
{
    // Vendors name the file after the module often enough that the module
    // name in the document is the best guess available.

    // Editing a bundled module keeps the name the vendor gave the file: the
    // copy in the collection shadows it by module name, not by file name, so
    // there is no reason to rename it on the way in.
    if (!LoadedFile.isEmpty())
        return QDir(AppPaths::MibCollectionDir()).filePath(QFileInfo(LoadedFile).fileName());

    QString base = QStringLiteral("UNTITLED-MIB");

    const QRegularExpressionMatch match =
        MibDefinitionsRegex().match(s->MainUI()->MIBFile->toPlainText());
    if (match.hasMatch())
        base = match.captured(1);

    return QDir(AppPaths::MibCollectionDir()).filePath(base + QStringLiteral(".mib"));
}

void MibEditor::MibFileModified(bool modified)
{
    s->MainUI()->fileSaveAction->setEnabled(modified);

    QString ShownName;
    if (LoadedFile.isEmpty())
        ShownName = tr("UNTITLED-MIB");
    else
        ShownName = QFileInfo(LoadedFile).fileName();

    if (modified)
        lfn->setText(tr("%1 *").arg(ShownName));
    else
        lfn->setText(tr("%1").arg(ShownName));

    UpdateWindowTitle();
}

void MibEditor::MibFileNew()
{
    ShowWindow();

    if (!MaybeSave())
        return;

    s->MainUI()->MIBFile->clear();
    SetCurrentFileName("");
}

void MibEditor::GotoLine()
{
    ShowWindow();
    QDialog d(s->MainUI()->MIBFile);

    goto_uid.setupUi(&d);
    connect(goto_uid.buttonGoTo, &QPushButton::clicked,
            this, &MibEditor::ExecuteGotoLine);
    connect(goto_uid.buttonGoTo, &QPushButton::clicked, &d, &QDialog::accept);
    goto_uid.spinLine->setFocus(Qt::TabFocusReason);
    d.exec();
}

void MibEditor::ExecuteGotoLine()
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

void MibEditor::Find()
{
    QDialog d(s->MainUI()->MIBFile);

    find_uid.setupUi(&d);
    connect(find_uid.buttonFindNext, &QPushButton::clicked,
            this, &MibEditor::ExecuteFind);
    find_uid.comboFind->setFocus(Qt::TabFocusReason);

    find_uid.comboFind->addItems(find_strings);
    if (!find_string.isEmpty())
        find_uid.comboFind->setCurrentIndex(find_uid.comboFind->findText(find_string));
    d.exec();
}

void MibEditor::ExecuteFindNext()
{
    Find(false);
}

void MibEditor::ExecuteFind()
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

void MibEditor::Replace()
{
    ShowWindow();
    QDialog d(s->MainUI()->MIBFile);

    replace_uid.setupUi(&d);
    connect(replace_uid.buttonReplace, &QPushButton::clicked,
            this, &MibEditor::ExecuteReplace);
    connect(replace_uid.buttonFindNext, &QPushButton::clicked,
            this, &MibEditor::ExecuteFindNextReplace);
    connect(replace_uid.buttonReplaceAll, &QPushButton::clicked,
            this, &MibEditor::ExecuteReplaceAll);
    replace_uid.comboFind->setFocus(Qt::TabFocusReason);

    replace_uid.comboFind->addItems(find_strings);
    if (!find_string.isEmpty())
        replace_uid.comboFind->setCurrentIndex(replace_uid.comboFind->findText(find_string));
    replace_uid.comboReplace->addItems(replace_strings);
    if (!replace_string.isEmpty())
        replace_uid.comboReplace->setCurrentIndex(replace_uid.comboReplace->findText(replace_string));
    d.exec();
}

void MibEditor::ExecuteReplace()
{
    Replace(true);
}

void MibEditor::ExecuteFindNextReplace()
{
    Replace(false);
}

void MibEditor::ExecuteReplaceAll()
{
    // A backward replace-all whose replacement contains the search text
    // re-finds the pattern inside the text it just inserted: every pass
    // inserts again, the document grows without bound and the GUI thread
    // freezes. Refuse that combination; forward replace-all moves past
    // its own insertions and terminates.
    if (replace_uid.checkBackward->isChecked() &&
        !replace_uid.comboFind->currentText().isEmpty() &&
        replace_uid.comboReplace->currentText().contains(
            replace_uid.comboFind->currentText()))
    {
        QMessageBox::information(
            s->MainUI()->MIBFile, tr("Replace All"),
            tr("Replace All cannot run backward when the replacement "
               "contains the search text: it would keep finding the text "
               "it just inserted. Search forward instead, or use a "
               "replacement that does not contain the search text."));
        return;
    }
    while (!Replace(true))
        ;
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
    // A cancelled dialog (or an empty path from a caller) must not open
    // the editor window: the editor shows only when there is something
    // to show.
    if (fileName.isEmpty())
        return;

    ShowWindow();

    if (!MaybeSave())
        return;

    {
        QFile file(fileName);
        if (file.open(QIODevice::ReadOnly))
        {
            const QByteArray bytes = file.readAll();
            const QString text = MibEncoding::DecodeText(bytes);
            s->MainUI()->MIBFile->setPlainText(text);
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

void MibEditor::MibFileOpen()
{
    // Start where the MIBs are, not in the working directory (on
    // Windows that is the system directory when the application is
    // launched by a service): the user's collection first, and the
    // last folder once one was used.
    static QString last_dir;
    const QString dir =
        last_dir.isEmpty() ? AppPaths::MibCollectionDir() : last_dir;

    const QString fileName = QFileDialog::getOpenFileName(
        s->MainUI()->MIBFile, tr("Open File"), dir,
        MibFileDialogFilter());

    if (!fileName.isEmpty())
    {
        last_dir = QFileInfo(fileName).absolutePath();
        MibFileOpen(fileName);
    }
}

bool MibEditor::WriteFile(const QString &path, QString *error)
{
    QSaveFile file(path);
    if (!file.open(QFile::WriteOnly))
    {
        if (error)
            *error = file.errorString();
        return false;
    }

    {
        QTextStream ts(&file);
        ts << s->MainUI()->MIBFile->toPlainText();
        ts.flush();
        if (ts.status() != QTextStream::Ok)
        {
            if (error)
                *error = tr("The MIB text could not be written.");
            return false;
        }
    }

    if (!file.commit())
    {
        if (error)
            *error = file.errorString();
        return false;
    }
    return true;
}

void MibEditor::AfterSave()
{
    SetCurrentFileName(LoadedFile);

    // The undo history is bounded by this, not by a depth limit: QTextEdit
    // keeps every edit of the session, and a MIB file edited all afternoon
    // grows an unbounded stack. A
    // document that was just saved matches the file on disk; undoing past
    // that point reaches states that no longer correspond to anything, so
    // the stack starts fresh at every save. Redo of pre-save edits goes with
    // it -- that is the accepted trade of clear-on-save. (QTextDocument has
    // no maximum-depth setting; emulating one would mean reimplementing the
    // stack for no gain over this.)
    s->MainUI()->MIBFile->document()->clearUndoRedoStacks();

    // Order matters. Verify first: it parses the file with full diagnostics
    // and reports them in this window. Re-indexing afterwards rebuilds the
    // tree, and a rebuild would hide the fact that the parse just failed.
    RunLint();
    VerifyMIB();

    s->MibModuleObj()->ModuleFileChanged(LoadedFile);
}

void MibEditor::MibFileSave()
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

void MibEditor::MibFileSaveAs()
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
            item_brush.setColor(DetailStyle::Error(QGuiApplication::palette()));
            break;
        case 4:
        case 5:
            message += tr("Warning ");
            num_warning++;
            item_brush.setColor(DetailStyle::Warning(QGuiApplication::palette()));
            break;
        case 6:
        case 7:
        case 8:
        case 9:
            message += tr("Info ");
            num_info++;
            item_brush.setColor(DetailStyle::InfoText(QGuiApplication::palette()));
            break;
    }

    // net-snmp's compiler messages carry no tag. Printing the empty pair as
    // "[]" in front of every line looks like a broken character, which is
    // exactly the kind of thing a user reports as garbage.
    if (error.tag.isEmpty())
        message += tr("(level %1), line %2: %3")
                           .arg(error.severity).arg(error.line)
                           .arg(error.message);
    else
        message += tr("(level %1), line %2: [%3] %4")
                           .arg(error.severity).arg(error.line)
                           .arg(error.tag, error.message);
    item = new QListWidgetItem(message, s->MainUI()->MIBLog);
    item->setForeground(item_brush);
    s->MainUI()->MIBLog->addItem(item);
}

void MibEditor::VerifyMIB()
{
    if (LoadedFile.isEmpty())
    {
        s->MainUI()->MIBLog->clear();
        s->MainUI()->MIBLog->addItem(new QListWidgetItem(
            tr("Save the module first: verification reads the file from disk."),
            s->MainUI()->MIBLog));
        return;
    }

    s->MainUI()->MIBLog->clear();
    num_error = 0;
    num_warning = 0;
    num_info = 0;

    QString start_msg = tr("Starting MIB verification…");
    s->MainUI()->MIBLog->addItem(new QListWidgetItem(start_msg, 
                                                     s->MainUI()->MIBLog));

    // net-snmp caches modules by name in a process-wide tree. A worker
    // verifies the current file while the browser keeps its loaded nodes.
    VerifyMibFile(QCoreApplication::applicationFilePath(),
        LoadedFile, Mib()->SearchPaths(), [this](const MibError &error) { ErrorHandler(error); });

    //: %1, %2, %3 are placeholders for pluralized num. of errors, warnings, infos
    QString stop_msg = tr("Verification complete. %1, %2, %3")
                          .arg(tr("%n errors", "", num_error))
                          .arg(tr("%n warnings", "", num_warning))
                          .arg(tr("%n infos", "", num_info))
                          ;
    s->MainUI()->MIBLog->addItem(new QListWidgetItem(stop_msg, 
                                                     s->MainUI()->MIBLog));
}

void MibEditor::RefreshVocabulary()
{
    knownModules = s->MibModuleObj()->Index()->ModuleNames();

    static const QStringList keywords = {
        QStringLiteral("ACCESS"),
        QStringLiteral("AGENT-CAPABILITIES"),
        QStringLiteral("APPLICATION"),
        QStringLiteral("AUGMENTS"),
        QStringLiteral("BEGIN"),
        QStringLiteral("BITS"),
        QStringLiteral("CONTACT-INFO"),
        QStringLiteral("CREATION-REQUIRES"),
        QStringLiteral("DEFINITIONS"),
        QStringLiteral("DEFVAL"),
        QStringLiteral("DESCRIPTION"),
        QStringLiteral("DISPLAY-HINT"),
        QStringLiteral("END"),
        QStringLiteral("ENTERPRISE"),
        QStringLiteral("EXTENDS"),
        QStringLiteral("FROM"),
        QStringLiteral("GROUP"),
        QStringLiteral("IDENTIFIER"),
        QStringLiteral("IMPLICIT"),
        QStringLiteral("IMPLIED"),
        QStringLiteral("IMPORTS"),
        QStringLiteral("INDEX"),
        QStringLiteral("INTEGER"),
        QStringLiteral("LAST-UPDATED"),
        QStringLiteral("MANDATORY-GROUPS"),
        QStringLiteral("MAX-ACCESS"),
        QStringLiteral("MIN-ACCESS"),
        QStringLiteral("MODULE-COMPLIANCE"),
        QStringLiteral("MODULE-IDENTITY"),
        QStringLiteral("NOTIFICATION-GROUP"),
        QStringLiteral("NOTIFICATION-TYPE"),
        QStringLiteral("NOTIFICATIONS"),
        QStringLiteral("OBJECT-GROUP"),
        QStringLiteral("OBJECT-IDENTITY"),
        QStringLiteral("OBJECT-TYPE"),
        QStringLiteral("OBJECTS"),
        QStringLiteral("OCTET"),
        QStringLiteral("ORGANIZATION"),
        QStringLiteral("REFERENCE"),
        QStringLiteral("REVISION"),
        QStringLiteral("SEQUENCE"),
        QStringLiteral("SIZE"),
        QStringLiteral("STATUS"),
        QStringLiteral("STRING"),
        QStringLiteral("SYNTAX"),
        QStringLiteral("TEXTUAL-CONVENTION"),
        QStringLiteral("TRAP-TYPE"),
        QStringLiteral("UNITS"),
        QStringLiteral("VARIABLES"),
        QStringLiteral("Counter32"),
        QStringLiteral("Counter64"),
        QStringLiteral("Gauge32"),
        QStringLiteral("Integer32"),
        QStringLiteral("IpAddress"),
        QStringLiteral("TimeTicks"),
        QStringLiteral("Unsigned32"),
        QStringLiteral("accessible-for-notify"),
        QStringLiteral("current"),
        QStringLiteral("deprecated"),
        QStringLiteral("not-accessible"),
        QStringLiteral("obsolete"),
        QStringLiteral("read-create"),
        QStringLiteral("read-only"),
        QStringLiteral("read-write"),
    };

    QStringList words = keywords;
    words << knownModules;

    s->MainUI()->MIBFile->SetVocabulary(words);
}

void MibEditor::RunLint()
{
    const QString text = s->MainUI()->MIBFile->toPlainText();

    lintIssues.clear();

    QVector<EditorDiagnostic> painted;
    QHash<int, int> gutter;

    if (!text.trimmed().isEmpty())
    {
        lintIssues = MibLint::Check(text, knownModules);

        for (const MibLintIssue &issue : lintIssues)
        {
            // Notes are listed by "Check Syntax" but not painted: sloppy
            // vendor files carry dozens of them, and a gutter of blue dots on
            // a file that compiles is noise, not information.
            if (issue.severity > MibLintIssue::Warning)
                continue;

            EditorDiagnostic diagnostic;
            diagnostic.line = issue.line;
            diagnostic.column = issue.column;
            diagnostic.length = issue.length;
            diagnostic.severity = issue.severity;
            diagnostic.message = tr("%1: %2")
                .arg(MibLint::SeverityName(issue.severity), issue.message);

            painted << diagnostic;

            // One dot per line: the worst finding on that line decides the
            // colour, because a gutter cannot show two dots in one row.
            const auto existing = gutter.constFind(issue.line);
            if (existing == gutter.constEnd() || issue.severity < existing.value())
                gutter.insert(issue.line, issue.severity);
        }
    }

    s->MainUI()->MIBFile->SetDiagnostics(painted);
    s->MainUI()->MIBFileMarker->setDiagnostics(gutter);

    UpdateSyntaxStatus();
}

void MibEditor::UpdateSyntaxStatus()
{
    if (!lsyntax)
        return;

    int errors = 0;
    int warnings = 0;

    for (const MibLintIssue &issue : lintIssues)
    {
        if (issue.severity == MibLintIssue::Error)
            ++errors;
        else if (issue.severity == MibLintIssue::Warning)
            ++warnings;
    }

    const int visible = errors + warnings;

    if (visible == 0)
    {
        lsyntax->setText(QStringLiteral("<span style='color:%1;'>%2</span>")
                             .arg(DetailStyle::Rgba(
                                      DetailStyle::OkText(lsyntax->palette())),
                                  tr("Lint: no problems")));
        lsyntax->setToolTip(tr("Structural checks: braces, strings, IMPORTS, "
                               "OID parents, keyword values. \"Verify MIB\" runs "
                               "the real compiler on the saved file.") +
                            (lintIssues.isEmpty()
                                 ? QString()
                                 : QLatin1Char('\n') +
                                       tr("%n note(s) -- press Ctrl+Shift+V to list them.",
                                          "", lintIssues.size())));
        return;
    }

    const QString label = tr("Lint: %n problem(s)", "", visible);
    const QString color = DetailStyle::Rgba(
        errors > 0 ? DetailStyle::Error(lsyntax->palette())
                   : DetailStyle::Warning(lsyntax->palette()));

    lsyntax->setText(QStringLiteral("<a href='#first' style='color:%1;"
                                    "text-decoration:none;'>%2</a>")
                         .arg(color, label));

    const MibLintIssue &first = lintIssues.first();
    lsyntax->setToolTip(tr("First: line %1 — %2").arg(first.line).arg(first.message));
}

void MibEditor::CheckSyntax()
{
    ShowWindow();
    RunLint();

    QListWidget *log = s->MainUI()->MIBLog;
    log->clear();

    if (lintIssues.isEmpty())
    {
        log->addItem(new QListWidgetItem(tr("Syntax check: no problems found."), log));
        log->addItem(new QListWidgetItem(
            tr("Structural checks only. \"Verify MIB\" compiles the saved file "
               "with net-snmp for the authoritative answer."),
            log));
        return;
    }

    int errors = 0;
    int warnings = 0;

    for (const MibLintIssue &issue : lintIssues)
    {
        QString label;

        if (issue.severity == MibLintIssue::Error)
        {
            label = tr("Error");
            ++errors;
        }
        else if (issue.severity == MibLintIssue::Warning)
        {
            label = tr("Warning");
            ++warnings;
        }
        else
            label = tr("Info");

        // The " line N: " shape is what SelectedLogEntry() parses, so every
        // entry stays one double-click away from its line.
        QListWidgetItem *item = new QListWidgetItem(
            tr("%1, line %2: %3").arg(label).arg(issue.line).arg(issue.message),
            log);

        item->setForeground(issue.severity == MibLintIssue::Error
                            ? QBrush(DetailStyle::Error(QGuiApplication::palette()))
                            : issue.severity == MibLintIssue::Warning
                                  ? QBrush(DetailStyle::Warning(QGuiApplication::palette()))
                                  : QBrush(DetailStyle::InfoText(QGuiApplication::palette())));
    }

    log->addItem(new QListWidgetItem(
        tr("%1 errors, %2 warnings, %3 infos")
            .arg(errors)
            .arg(warnings)
            .arg(lintIssues.size() - errors - warnings),
        log));
}

void MibEditor::JumpToFirstProblem()
{
    if (lintIssues.isEmpty())
        return;

    ShowWindow();
    s->MainUI()->MIBFileMarker->setMarker(lintIssues.first().line);
}

void MibEditor::ExtractMIBfromRFC()
{
    // Not MibDefinitionsRegex(): this strips RFC page furniture around a
    // module, where "::= BEGIN" can sit on the following line.
    QRegularExpression module_regexp("^[ \t]*([A-Za-z0-9-]*) *(PIB-)?DEFINITIONS *(::=)? *(BEGIN)? *$");
    QRegularExpression page_regexp("\\[[pP]age [iv0-9]*\\] *");
    QRegularExpression macro_regexp("^[ \t]*[A-Za-z0-9-]* *MACRO *::=");
    QRegularExpression end_regexp("^[ \t]*END[ \t]*$");
    QRegularExpression blankline_regexp("^[ \t]*$");
    QRegularExpression blank_regexp("[^ \t]");
    QRegularExpression leadingspaces_regexp("^([ ]*)");
    QRegularExpression draft_regexp("^[ ]*Internet[ \\-]Draft");

    QFile file_in("empty");
    QTemporaryFile file_tmpout;
    QFile file_out("empty");
    QTextStream in(&file_in);
    QTextStream tmpout; 
    QTextStream out; 

    QString line;
    QString module;
    QStringList modules;

    QString dir = nullptr, filename = nullptr;
    int skipmibfile = 0, skip = 0, skipped = 0, macro = 0;

    // Open RFC file
    filename = QFileDialog::getOpenFileName(s->MainUI()->MIBFile,
                                        tr("Open RFC file"), "", 
                                        tr("RFC files (*.txt);;All Files (*.*)"));

    if (!filename.isEmpty())
    {
        file_in.setFileName(filename);
        if (!file_in.open(QFile::ReadOnly | QFile::Text))
        {
            QMessageBox::warning(nullptr, tr("SnmpB: Extract MIB from RFC"),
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
        QMessageBox::warning(nullptr, tr("SnmpB: Extract MIB from RFC"),
                             tr("No directory selected. Aborting.\n"));
        file_in.close();
        return;
    }

    if (!QFileInfo(dir).isWritable())
    {
        QMessageBox::warning(nullptr, tr("SnmpB: Extract MIB from RFC"),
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

            // Create temporary output file
            // An unpredictable, auto-cleaned temporary file (QTemporaryFile):
            // the predictable /tmp/<module>.tmp let a local user pre-create
            // or pre-place the path.
            file_tmpout.setFileTemplate(QDir::tempPath()+"/snmpb-rfc-XXXXXX.tmp");
            // QTemporaryFile's flag taking open() is protected in Qt 6;
            // the plain open() is ReadWrite, and the text translator the
            // original QFile::Text flag installed follows afterwards.
            if (!file_tmpout.open())
            {
                QMessageBox::warning(nullptr, tr("SnmpB: Extract MIB from RFC"),
                                     tr("Cannot create file %1: %2. Abort.\n")
                                     .arg(file_tmpout.fileName())
                                     .arg(file_tmpout.errorString()));
                file_in.close();
                return;
            }
            file_tmpout.setTextModeEnabled(true);
            // close() only resets the position: a shorter module
            // written after a longer one would keep the old tail.
            file_tmpout.resize(0);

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
                    QMessageBox::warning(nullptr, tr("SnmpB: Extract MIB from RFC"),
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
                // we have skipped four lines. remember the minimum of lines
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
            tmpout << line << Qt::endl;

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

                // Close for reuse by the next module; the destructor's
                // autoRemove deletes the file whichever path exits.
                file_tmpout.close();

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
        QMessageBox::information(nullptr, tr("SnmpB: Extract MIB from RFC"),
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

void MibEditor::SetLineNumStatus()
{
    QString lc = tr("Line: %1, Col: %2").
                     arg(s->MainUI()->MIBFile->textCursor().blockNumber()+1).
                     arg(s->MainUI()->MIBFile->textCursor().columnNumber()+1);

    lnum->setText(lc);
}
