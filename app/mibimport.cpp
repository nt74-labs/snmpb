// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibimport.h"

#include "detailstyle.h"

#include <QColor>
#include <QDir>
#include <QDirIterator>
#include <QFile>
#include <QFileDialog>
#include <QSaveFile>
#include <QFileInfo>
#include <QFrame>
#include <QHBoxLayout>
#include <QHash>
#include <QMap>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QFontDatabase>
#include <QGuiApplication>
#include <QClipboard>
#include <QLabel>
#include <QListWidget>
#include <QMessageBox>
#include <QRadioButton>
#include <QVBoxLayout>
#include <QLineEdit>
#include <QSettings>

#include "apppaths.h"
#include "mibindex.h"
#include "mibmodule.h"
#include "mibgroup.h"
#include "snmpb.h"

namespace
{
// The path lives in the item's data, never in its text or tooltip: the text is
// decorated with the module name and the tooltip carries the parse problem.
QString PathOf(const QListWidgetItem *item)
{
    return item->data(Qt::UserRole).toString();
}

QString MibFileFilter()
{
    return QCoreApplication::translate("MibImportDialog",
        "MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)");
}

QString LastImportDir()
{
    QSettings settings;
    const QString stored =
        settings.value(QStringLiteral("mibimport/lastdir")).toString();
    if (!stored.isEmpty() && QFileInfo(stored).isDir())
        return stored;
    return AppPaths::MibCollectionDir();
}

void RememberImportDir(const QString &path)
{
    const QFileInfo info(path);
    const QString dir = info.isDir() ? info.absoluteFilePath()
                                     : info.absolutePath();
    if (dir.isEmpty())
        return;
    QSettings settings;
    settings.setValue(QStringLiteral("mibimport/lastdir"), dir);
}

} // namespace

MibImportDialog::MibImportDialog(Snmpb *snmpb, QWidget *parent)
    : QDialog(parent)
    , s(snmpb)
{
    setObjectName(QLatin1String("MibImportDialog"));
    setWindowTitle(tr("Import MIB Files"));
    resize(760, 520);

    QVBoxLayout *outer = new QVBoxLayout(this);

    QLabel *intro = new QLabel(this);
    intro->setWordWrap(true);
    intro->setText(tr("Select the MIB files a vendor shipped. Each file is read "
                      "for its declared module name, copied into your MIB "
                      "collection (or used where it is), indexed and compiled. "
                      "Missing imports are reported before anything is loaded."));
    outer->addWidget(intro);

    files = new QListWidget(this);
    files->setObjectName(QLatin1String("ImportFiles"));
    files->setFrameShape(QFrame::NoFrame);
    files->setSelectionMode(QAbstractItemView::ExtendedSelection);
    outer->addWidget(files, 1);

    QHBoxLayout *addRow = new QHBoxLayout();
    QPushButton *addFiles = new QPushButton(tr("Add Files…"), this);
    addFiles->setObjectName(QLatin1String("AddFiles"));
    QPushButton *addFolder = new QPushButton(tr("Add Folder…"), this);
    addFolder->setObjectName(QLatin1String("AddFolder"));
    QPushButton *remove = new QPushButton(tr("Remove"), this);
    remove->setObjectName(QLatin1String("RemoveFile"));
    addRow->addWidget(addFiles);
    addRow->addWidget(addFolder);
    addRow->addStretch(1);
    addRow->addWidget(remove);
    outer->addLayout(addRow);

    QLabel *where = new QLabel(tr("Where the files go:"), this);
    outer->addWidget(where);

    // Mnemonics on both options: arrow-key navigation between radio buttons is
    // not reliable on every platform/theme, and Tab treats an exclusive group
    // as one stop, so Alt+C / Alt+U is the only guaranteed way for a keyboard
    // user to change the choice.
    copyIn = new QRadioButton(tr("&Copy into my MIB collection: %1")
                                  .arg(AppPaths::MibCollectionDir()), this);
    copyIn->setObjectName(QLatin1String("CopyIntoCollection"));
    copyIn->setChecked(true);
    inPlace = new QRadioButton(tr("&Use the files where they are (adds their "
                                  "folder to the MIB search path)"), this);
    inPlace->setObjectName(QLatin1String("UseInPlace"));

    outer->addWidget(copyIn);
    outer->addWidget(inPlace);

    QLabel *groupLabel = new QLabel(tr("Group name:"), this);
    group = new QLineEdit(MibGroup::DefaultName(), this);
    group->setObjectName(QLatin1String("ImportGroupName"));
    groupLabel->setBuddy(group);
    group->setEnabled(copyIn->isChecked());
    groupLabel->setEnabled(copyIn->isChecked());
    connect(copyIn, &QRadioButton::toggled, group, &QWidget::setEnabled);
    connect(copyIn, &QRadioButton::toggled, groupLabel, &QWidget::setEnabled);

    QHBoxLayout *groupRow = new QHBoxLayout();
    groupRow->addWidget(groupLabel);
    groupRow->addWidget(group, 1);
    outer->addLayout(groupRow);

    summary = new QLabel(this);
    summary->setWordWrap(true);
    summary->setStyleSheet(DetailStyle::MutedSheet(palette()));
    outer->addWidget(summary);

    QHBoxLayout *bottom = new QHBoxLayout();
    QPushButton *cancel = new QPushButton(tr("Cancel"), this);
    cancel->setObjectName(QLatin1String("CancelButton"));
    QPushButton *import = new QPushButton(tr("Import"), this);
    import->setObjectName(QLatin1String("ImportButton"));
    import->setDefault(true);
    bottom->addStretch(1);
    bottom->addWidget(cancel);
    bottom->addWidget(import);
    outer->addLayout(bottom);

    connect(addFiles, &QPushButton::clicked, this, &MibImportDialog::AddFiles);
    connect(addFolder, &QPushButton::clicked, this, &MibImportDialog::AddFolder);
    connect(remove, &QPushButton::clicked, this, &MibImportDialog::RemoveSelected);
    connect(import, &QPushButton::clicked, this, &MibImportDialog::DoImport);
    connect(cancel, &QPushButton::clicked, this, &QDialog::reject);

    RefreshSummary();
}

// Start the pickers in the MIB collection rather than the process working
// directory: a desktop/shortcut launch leaves that at the program folder,
// the launcher directory, or / on macOS.
void MibImportDialog::AddFiles()
{
    const QStringList chosen = QFileDialog::getOpenFileNames(
        this, tr("Add MIB Files"), LastImportDir(),
        MibFileFilter());

    if (!chosen.isEmpty())
        RememberImportDir(chosen.first());
    AddPaths(chosen);
}

void MibImportDialog::AddFolder()
{
    const QString dir = QFileDialog::getExistingDirectory(
        this, tr("Add MIB Folder"), LastImportDir(),
        QFileDialog::ShowDirsOnly | QFileDialog::DontResolveSymlinks);

    if (dir.isEmpty())
        return;

    RememberImportDir(dir);

    // Recursive: vendor packs arrive as a directory tree with one folder per
    // product line, and picking through them by hand is what makes people stop
    // bothering to import MIBs at all.
    QStringList found;
    QDirIterator it(dir, QDir::Files | QDir::Readable, QDirIterator::Subdirectories);
    while (it.hasNext())
    {
        const QString path = it.next();
        if (MibIndex::LooksLikeMibFile(path))
            found << path;
    }

    found.sort();
    AddPaths(found);
}

void MibImportDialog::AddPaths(const QStringList &paths)
{
    for (const QString &path : paths)
    {
        const QString absolute = QFileInfo(path).absoluteFilePath();

        bool duplicate = false;
        for (int i = 0; i < files->count(); ++i)
        {
            if (files->item(i)->data(Qt::UserRole).toString() == absolute)
            {
                duplicate = true;
                break;
            }
        }
        if (duplicate)
            continue;

        QListWidgetItem *item = new QListWidgetItem(files);
        item->setData(Qt::UserRole, absolute);

        // Show the declared module name next to the file: that is what the
        // user will look for in the Library afterwards.
        const MibIndexEntry entry = MibIndex::Probe(absolute);
        if (!entry.isValid())
        {
            item->setForeground(DetailStyle::Error(palette()));
            item->setToolTip(tr("Not a MIB file: %1").arg(entry.problem));
        }
        else
        {
            item->setText(tr("%1  —  %2").arg(entry.module, absolute));
            item->setToolTip(absolute);
        }
    }

    RefreshSummary();
}

void MibImportDialog::RemoveSelected()
{
    qDeleteAll(files->selectedItems());
    RefreshSummary();
}

void MibImportDialog::RefreshSummary()
{
    int valid = 0;
    int invalid = 0;

    for (int i = 0; i < files->count(); ++i)
    {
        if (MibIndex::Probe(PathOf(files->item(i))).isValid())
            ++valid;
        else
            ++invalid;
    }

    QString text = tr("%n file(s) selected", "", files->count());
    // QStringLiteral, not QLatin1String: the separator is an em dash, and
    // Latin-1 would turn its three UTF-8 bytes into three characters
    // ("â€”").
    if (invalid > 0)
        text += QStringLiteral(" — ") + tr("%n file(s) will be skipped (not a MIB)", "", invalid);
    if (valid > 0)
        text += QStringLiteral(" — ") + tr("%n module(s) to import", "", valid);

    summary->setText(text);
}

int MibImportDialog::ImportOne(const QString &path, QStringList &imported,
                               QStringList &failed, QStringList &shadowed,
                               QHash<QString, QString> &outcomes)
{
    const MibIndexEntry source = MibIndex::Probe(path);

    if (!source.isValid())
    {
        failed << tr("%1 — %2").arg(QFileInfo(path).fileName(), source.problem);
        outcomes.insert(path, tr("skipped — %1").arg(source.problem));
        return 0;
    }

    QString target = QFileInfo(path).absoluteFilePath();

    if (copyIn->isChecked())
    {
        const QDir collection(AppPaths::MibCollectionDir());
        const QString groupDir = MibGroup::DirectoryFor(
            collection.absolutePath(),
            group ? group->text() : MibGroup::DefaultName());
        QDir().mkpath(groupDir);
        target = QDir(groupDir).filePath(source.file);

        if (QFileInfo::exists(target) &&
            QFileInfo(target).absoluteFilePath() != QFileInfo(path).absoluteFilePath())
        {
            const QString question =
                tr("%1 already exists in your MIB collection.\n\nReplace it?")
                    .arg(source.file);

            const int answer = QMessageBox::question(
                this, tr("Import MIB"), question,
                QMessageBox::Yes | QMessageBox::No | QMessageBox::Cancel,
                QMessageBox::No);

            if (answer == QMessageBox::Cancel)
                return -1;

            if (answer == QMessageBox::No)
            {
                // Same declared module, kept on purpose: the collection copy is
                // older or unwanted. Nothing to do for this file.
                imported << source.module;
                outcomes.insert(path, tr("kept the copy already in the collection (%1)")
                                         .arg(source.module));
                return 0;
            }
        }

        if (QFileInfo(path).absoluteFilePath() != target)
        {
            // Stage through QSaveFile: the previous good file in the
            // collection is replaced atomically on commit(), so a failed
            // copy (disk full, source vanished) leaves it intact. The
            // old remove-then-copy destroyed it before the copy was
            // known to succeed.
            QFile source_file(path);
            QSaveFile out(target);
            if (!source_file.open(QIODevice::ReadOnly) ||
                !out.open(QIODevice::WriteOnly) ||
                out.write(source_file.readAll()) == -1 ||
                !out.commit())
            {
                failed << tr("%1 — cannot copy to %2").arg(source.file, target);
                outcomes.insert(path, tr("failed — cannot copy to %1").arg(target));
                return 0;
            }
        }
    }

    // Index the file at its final location.
    MibIndex *index = s->MibModuleObj()->Index();
    index->Refresh(target);

    const MibIndexEntry *entry = index->Entry(source.module);
    if (entry && !entry->shadowedBy.isEmpty() &&
        entry->path == QFileInfo(target).absoluteFilePath())
    {
        shadowed << source.module;
    }

    imported << source.module;
    outcomes.insert(path, tr("imported as %1").arg(source.module));
    return 1;
}

void MibImportDialog::DoImport()
{
    // Enter is the default action, and an empty list must not silently close
    // the dialog: it reads as "done" when nothing happened at all.
    if (files->count() == 0)
        return;

    if (inPlace->isChecked())
    {
        QStringList dirs;
        for (int i = 0; i < files->count(); ++i)
        {
            const QString dir = QFileInfo(PathOf(files->item(i))).absolutePath();
            if (!dirs.contains(dir))
                dirs << dir;
        }
        s->MibModuleObj()->AddSearchPaths(dirs);
    }

    QStringList imported;
    QStringList failed;
    QStringList shadowed;
    QHash<QString, QString> outcomes;

    for (int i = 0; i < files->count(); ++i)
    {
        if (ImportOne(PathOf(files->item(i)), imported, failed, shadowed,
                      outcomes) < 0)
            return; // cancelled
    }

    // One rebuild for the whole batch: LoadModules compiles once.
    imported.removeDuplicates();
    const QStringList toLoad = ResolveMissingImports(imported);
    if (!toLoad.isEmpty())
        s->MibModuleObj()->LoadModules(toLoad);

    // Group the outcome by source folder. A vendor drop is usually one folder,
    // but an import can mix several, and then "what came from where" is the
    // question the user actually has. This report is transient, so it is
    // allowed to be long and to scroll; the always-visible footer stays a
    // single elided line.
    QMap<QString, QStringList> perDir;
    for (int i = 0; i < files->count(); ++i)
    {
        const QString path = PathOf(files->item(i));
        const QString line = outcomes.value(path);
        if (line.isEmpty())
            continue;
        perDir[QFileInfo(path).absolutePath()]
            << QStringLiteral("    %1 — %2")
                   .arg(QFileInfo(path).fileName(), line);
    }

    QStringList report;
    report << tr("%1 file(s) read, %2 module(s) imported, %3 failed, %4 shadowed")
                  .arg(files->count())
                  .arg(imported.size())
                  .arg(failed.size())
                  .arg(shadowed.size());

    for (QMap<QString, QStringList>::const_iterator it = perDir.constBegin();
         it != perDir.constEnd(); ++it)
    {
        report << QString();
        report << tr("%1  (%2 file(s))").arg(it.key()).arg(it.value().size());
        report << it.value();
    }

    if (!shadowed.isEmpty())
    {
        report << QString();
        report << tr("Shadowed by a copy earlier on the MIB search path:");
        report << QStringLiteral("    ") + shadowed.join(QStringLiteral(", "));
    }

    QStringList compileFailed;
    for (const QString &module : toLoad)
    {
        const QString error = s->MibModuleObj()->LastLoadError(module);
        if (!error.isEmpty()) {
            compileFailed << tr("%1 — %2").arg(module, error);
            continue;
        }
        const QString problem = s->MibModuleObj()->LastLoadProblem(module);
        if (!problem.isEmpty())
            compileFailed << tr("%1 — %2").arg(module, problem);
    }

    if (!compileFailed.isEmpty())
    {
        report << QString();
        report << tr("Imported but failed to compile:");
        for (const QString &line : compileFailed)
            report << QStringLiteral("    ") + line;
    }

    // Quiet happy path: one folder, nothing skipped, nothing shadowed. Anything
    // worth reading gets the scrollable report instead of a message box that
    // truncates at twenty lines.
    if (!failed.isEmpty() || !shadowed.isEmpty() || perDir.size() > 1 ||
        !compileFailed.isEmpty())
        ShowReport(report.join(QLatin1Char('\n')));

    accept();
}

void MibImportDialog::ShowReport(const QString &text)
{
    QDialog report(this);
    report.setObjectName(QLatin1String("MibImportReport"));
    report.setWindowTitle(tr("Import MIB — Result"));
    report.resize(720, 400);

    QVBoxLayout *layout = new QVBoxLayout(&report);

    QPlainTextEdit *view = new QPlainTextEdit(&report);
    view->setFrameShape(QFrame::NoFrame);
    view->setReadOnly(true);
    view->setPlainText(text);
    view->setLineWrapMode(QPlainTextEdit::NoWrap);
    view->setFont(QFontDatabase::systemFont(QFontDatabase::FixedFont));
    layout->addWidget(view);

    QHBoxLayout *buttons = new QHBoxLayout();
    buttons->addStretch(1);
    QPushButton *copy = new QPushButton(tr("Copy"), &report);
    QPushButton *close = new QPushButton(tr("Close"), &report);
    close->setDefault(true);
    buttons->addWidget(copy);
    buttons->addWidget(close);
    layout->addLayout(buttons);

    connect(copy, &QPushButton::clicked, view, [view]() {
        QGuiApplication::clipboard()->setText(view->toPlainText());
    });
    connect(close, &QPushButton::clicked, &report, &QDialog::accept);

    report.exec();
}

QStringList MibImportDialog::ResolveMissingImports(const QStringList &modules)
{
    MibIndex *index = s->MibModuleObj()->Index();
    QStringList resolved = modules;

    for (;;)
    {
        QStringList missing;

        for (const QString &module : resolved)
        {
            const MibIndexEntry *entry = index->Entry(module);
            if (!entry)
                continue;

            for (const QString &name : index->MissingImports(*entry))
            {
                if (!missing.contains(name))
                    missing << name;
            }
        }

        if (missing.isEmpty())
            return resolved;

        QMessageBox box(this);
        box.setWindowTitle(tr("Missing Imports"));
        box.setIcon(QMessageBox::Warning);
        box.setText(tr("These modules are imported but not in the MIB library:"));
        box.setInformativeText(missing.join(QStringLiteral("\n")));
        box.setDetailedText(tr("A module that imports a missing module cannot be "
                               "compiled. Locate the vendor file that defines it, "
                               "or ignore this and load the module later."));

        QPushButton *locate = box.addButton(tr("Locate…"), QMessageBox::AcceptRole);
        QPushButton *ignore = box.addButton(tr("Ignore"), QMessageBox::RejectRole);
        box.setDefaultButton(locate);
        box.exec();

        if (box.clickedButton() != locate)
            return resolved;

        const QStringList chosen = QFileDialog::getOpenFileNames(
            this, tr("Locate Missing MIB Modules"),
            AppPaths::MibCollectionDir(), MibFileFilter());

        if (chosen.isEmpty())
            return resolved;

        QStringList failed;
        QStringList shadowed;
        QHash<QString, QString> outcomes;
        int added = 0;

        for (const QString &path : chosen)
        {
            if (ImportOne(path, resolved, failed, shadowed, outcomes) > 0)
                ++added;
        }

        if (added == 0)
            return resolved;

        resolved.removeDuplicates();
        Q_UNUSED(ignore);
        // Loop: the newly added files may import something else.
    }
}
