// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "miblibrary.h"
#include "mibencoding.h"
#include <QCheckBox>
#include <QCoreApplication>
#include <QDesktopServices>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QFileDialog>
#include <QFrame>
#include <QHBoxLayout>
#include <QHeaderView>
#include <QLabel>
#include <QLineEdit>
#include <QMessageBox>
#include <QPushButton>
#include <QResizeEvent>
#include <QSplitter>
#include <QTextBrowser>
#include <QTreeWidget>
#include <QSaveFile>
#include <QSettings>
#include <QSet>
#include <QHash>

#include <QFont>
#include <QUrl>
#include <QVBoxLayout>

#include "apppaths.h"
#include "detailstyle.h"
#include "mibimport.h"
#include "mibsummary.h"
#include "mibreparer.h"
#include "mibmodule.h"
#include "snmpb.h"
#include "uimetrics.h"

namespace
{
enum Column
{
    ModuleColumn = 0,
    StateColumn,
    LanguageColumn,
    RevisionColumn,
    FileColumn,
    ColumnCount
};
class MibLibraryItem : public QTreeWidgetItem
{
public:
    using QTreeWidgetItem::QTreeWidgetItem;

    bool operator<(const QTreeWidgetItem &other) const override
    {
        const int column = treeWidget() ? treeWidget()->sortColumn()
                                       : ModuleColumn;
        const QString left = text(column);
        const QString right = other.text(column);
        int cmp = QString::compare(left, right, Qt::CaseInsensitive);
        if (cmp == 0)
            cmp = QString::compare(left, right, Qt::CaseSensitive);
        return cmp < 0;
    }
};

QString GroupKey(const MibIndexEntry &entry)
{
    return entry.root + QLatin1Char('\n') + entry.folder;
}

QString GroupLabel(const MibIndexEntry &entry)
{
    if (!entry.folder.isEmpty())
        return entry.folder;
    if (!entry.root.isEmpty())
        return QFileInfo(entry.root).fileName();
    return QFileInfo(entry.path).absolutePath();
}

} // namespace

MibLibrary::MibLibrary(Snmpb *snmpb, QWidget *parent)
    : QWidget(parent)
    , s(snmpb)
{
    // Named for the F1 focus map; a programmatic pane has no .ui
    // objectName.
    setObjectName(QLatin1String("MibLibrary"));
    BuildUi();

    connect(s->MibModuleObj(), &MibModule::ModulesChanged,
            this, &MibLibrary::Refresh);

    Refresh();
}

void MibLibrary::BuildUi()
{
    QVBoxLayout *outer = new QVBoxLayout(this);
    UiMetrics::ApplyPageLayout(outer);

    QHBoxLayout *filterRow = new QHBoxLayout();
    filterRow->setContentsMargins(0, 0, 0, 0);
    filterRow->setSpacing(UiMetrics::ControlSpacing());
    search = new QLineEdit(this);
    search->setPlaceholderText(tr("Filter by module, file or path…"));
    search->setClearButtonEnabled(true);

    loadedOnly = new QCheckBox(tr("Loaded only"), this);

    filterRow->addWidget(search, 1);
    filterRow->addWidget(loadedOnly);
    outer->addLayout(filterRow);

    QSplitter *splitter = new QSplitter(Qt::Vertical, this);

    modules = new QTreeWidget(splitter);
    modules->setObjectName(QLatin1String("MibLibraryTree"));
    modules->setFrameShape(QFrame::NoFrame);
    modules->setRootIsDecorated(true);
    modules->setAlternatingRowColors(true);
    modules->setSelectionMode(QAbstractItemView::ExtendedSelection);
    modules->setSortingEnabled(true);
    modules->sortByColumn(ModuleColumn, Qt::AscendingOrder);
    modules->setAllColumnsShowFocus(true);

    QStringList headers;
    headers << tr("Module") << tr("State") << tr("Language") << tr("Revision")
            << tr("File");
    modules->setHeaderLabels(headers);
    // Module names are long and the file path is the elastic field; the state,
    // language and revision columns only need their own contents. The default
    // 100 px for all five was sized for none of them.
    QStringList samples;
    samples << QStringLiteral("ACCOUNTING-CONTROL-MIB")   // the longest real name
            << QStringLiteral("Available")
            << QStringLiteral("SMIv2") << QStringLiteral("2002-10-16")
            << QString();
    UiMetrics::SizeColumns(modules->header(), samples,
                           FileColumn, 36);

    details = new QTextBrowser(splitter);
    details->setObjectName(QLatin1String("MibLibraryDetails"));
    details->setFrameShape(QFrame::NoFrame);
    details->setOpenExternalLinks(true);

    splitter->addWidget(modules);
    splitter->addWidget(details);
    splitter->setStretchFactor(0, 3);
    splitter->setStretchFactor(1, 1);
    outer->addWidget(splitter, 1);

    QHBoxLayout *buttons = new QHBoxLayout();
    buttons->setContentsMargins(0, 0, 0, 0);
    buttons->setSpacing(UiMetrics::ControlSpacing());

    newButton = new QPushButton(tr("New…"), this);
    newButton->setToolTip(tr("Create a new MIB module in the MIB editor"));
    importButton = new QPushButton(tr("Import…"), this);
    importButton->setToolTip(tr("Add MIB files to the library"));
    loadFilesButton = new QPushButton(tr("Load MIBs…"), this);
    loadFilesButton->setToolTip(tr("Open MIB files and load them; files outside "
                                   "the collection are copied into it first"));
    summaryButton = new QPushButton(tr("Summary…"), this);
    summaryButton->setToolTip(tr("Show the MIB Modules summary"));
    loadButton = new QPushButton(tr("Load"), this);
    loadButton->setToolTip(tr("Compile the module and load it again at every start"));
    unloadButton = new QPushButton(tr("Unload"), this);
    unloadButton->setToolTip(tr("Remove the module from the loaded set"));
    editButton = new QPushButton(tr("Edit"), this);
    editButton->setToolTip(tr("Open the module's file in the MIB editor"));
    repairButton = new QPushButton(tr("Repair…"), this);
    repairButton->setToolTip(tr("Repair underscores, odd comment dashes and nested comment "
                                "openers in a copy of the selected MIB"));
    // "Show in Folder" (the browser/industry wording): the action opens
    // the containing directory in the system file manager -- it does not
    // select the file, so "Reveal" would promise more than it does.
    revealButton = new QPushButton(tr("Show in Folder"), this);
    revealButton->setToolTip(tr("Open the folder that contains the file "
                                "in the system file manager"));
    deleteButton = new QPushButton(tr("Delete"), this);
    deleteButton->setToolTip(tr("Move the file to the trash and unload the module"));

    buttons->addWidget(newButton);
    buttons->addWidget(importButton);
    buttons->addWidget(summaryButton);
    buttons->addWidget(loadFilesButton);
    buttons->addStretch(1);
    buttons->addWidget(loadButton);
    buttons->addWidget(unloadButton);
    buttons->addWidget(editButton);
    buttons->addWidget(repairButton);
    buttons->addWidget(revealButton);
    buttons->addWidget(deleteButton);

    outer->addLayout(buttons);

    status = new QLabel(this);
    status->setObjectName(QLatin1String("MibLibraryStatus"));
    status->setStyleSheet(DetailStyle::MutedSheet(palette()));
    // Never let this label decide the pane's width: the text is elided to the
    // space that is actually there (see ApplyStatusText) and the full string
    // is in the tooltip.
    status->setMinimumWidth(0);
    status->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Preferred);
    outer->addWidget(status);

    connect(search, &QLineEdit::textChanged, this, &MibLibrary::ApplyFilter);
    connect(loadedOnly, &QCheckBox::toggled, this, &MibLibrary::ApplyFilter);
    connect(modules, &QTreeWidget::itemSelectionChanged,
            this, &MibLibrary::SelectionChanged);
    connect(modules, &QTreeWidget::itemDoubleClicked,
            this, &MibLibrary::EditSelected);

    connect(importButton, &QPushButton::clicked, this, &MibLibrary::Import);
    connect(summaryButton, &QPushButton::clicked, this, [this] {
        MibSummaryDialog dialog(s, this);
        dialog.exec();
    });
    connect(loadButton, &QPushButton::clicked, this, &MibLibrary::LoadSelected);
    connect(loadFilesButton, &QPushButton::clicked, this, &MibLibrary::LoadMibs);
    connect(unloadButton, &QPushButton::clicked, this, &MibLibrary::UnloadSelected);
    connect(editButton, &QPushButton::clicked, this, &MibLibrary::EditSelected);
    connect(repairButton, &QPushButton::clicked, this, &MibLibrary::RepairSelected);
    connect(newButton, &QPushButton::clicked, this,
            &MibLibrary::NewRequested);
    connect(revealButton, &QPushButton::clicked, this, &MibLibrary::RevealSelected);
    connect(deleteButton, &QPushButton::clicked, this, &MibLibrary::DeleteSelected);

    SelectionChanged();
}

void MibLibrary::Refresh()
{
    const QString previous = SelectedModule();
    // Fit the module column to the real names the first time the tree is
    // filled, and only then: a refresh after an import must not undo a width
    // the user dragged.
    const bool first_fill = (modules->topLevelItemCount() == 0);

    const MibIndex *index = s->MibModuleObj()->Index();

    modules->setSortingEnabled(false);
    modules->clear();

    int module_count = 0;
    int loaded_count = 0;
    int error_count = 0;
    int shadowed_count = 0;
    const QStringList repairedList =
        QSettings().value(QStringLiteral("mib/repaired")).toStringList();
    const QSet<QString> repairedPaths(repairedList.cbegin(),
                                      repairedList.cend());

    QHash<QString, MibLibraryItem *> groups;

    for (const MibIndexEntry &entry : index->Entries())
    {
        const bool preloaded = s->MibModuleObj()->IsPreloaded(entry.module);
        const QString error = s->MibModuleObj()->LastLoadError(entry.module);
        const QString problem = s->MibModuleObj()->LastLoadProblem(entry.module);
        const bool loaded = s->MibModuleObj()->IsLoaded(entry.module);

        QString state;
        if (!error.isEmpty())
        {
            state = tr("Error");
            ++error_count;
        }
        else if (!entry.shadowedBy.isEmpty())
        {
            // Before any "loaded" test: this row is a file whose module is
            // already defined by an earlier directory. IsLoaded() answers
            // per module name and cannot tell the copies apart, so the
            // shadowed one is named as what it is.
            state = tr("Shadowed");
            ++shadowed_count;
        }
        else if (!problem.isEmpty() && !loaded)
        {
            state = tr("Not loaded");
            ++error_count;
        }
        else if (loaded && preloaded)
        {
            state = tr("Loaded");
            ++loaded_count;
        }
        else if (loaded)
        {
            state = tr("Loaded (dependency)");
            ++loaded_count;
        }
        else if (preloaded)
        {
            state = tr("Pending");
        }
        else if (!entry.isValid())
        {
            state = tr("Not a MIB");
        }
        else
        {
            state = tr("Available");
        }
        const QString cleanEntryPath =
            QDir::cleanPath(QFileInfo(entry.path).absoluteFilePath());
        if (repairedPaths.contains(cleanEntryPath))
        {
            if (loaded)
                state = tr("Loaded (repaired)");
            else if (entry.isValid() && problem.isEmpty() &&
                     entry.shadowedBy.isEmpty())
                state = tr("Repaired");
        }
        QStringList columns;
        columns << (entry.module.isEmpty() ? entry.file : entry.module)
                << state
                << entry.language
                << entry.revision
                << entry.file;

        const QString group_key = GroupKey(entry);
        MibLibraryItem *group = groups.value(group_key, nullptr);
        if (!group)
        {
            group = new MibLibraryItem(modules,
                                       QStringList(GroupLabel(entry)));
            group->setFirstColumnSpanned(true);
            group->setFlags(group->flags() & ~Qt::ItemIsSelectable);
            QFont group_font = group->font(ModuleColumn);
            group_font.setBold(true);
            group->setFont(ModuleColumn, group_font);
            group->setExpanded(true);
            groups.insert(group_key, group);
        }

        QTreeWidgetItem *item = new MibLibraryItem(group, columns);
        item->setData(ModuleColumn, Qt::UserRole, entry.path);
        item->setData(ModuleColumn, Qt::UserRole + 1, entry.module);
        item->setData(StateColumn, Qt::UserRole, loaded);
        ++module_count;
        if (loaded)
        {
            // The standard list convention for an active item: a bold
            // face marks what is compiled in right now, the state
            // column still spells it out.
            QFont loaded_font = item->font(ModuleColumn);
            loaded_font.setBold(true);
            item->setFont(ModuleColumn, loaded_font);
        }

        if (!error.isEmpty() || (!problem.isEmpty() && !loaded
                                 && entry.shadowedBy.isEmpty()))
        {
            const QBrush red(DetailStyle::Error(palette()));
            item->setForeground(StateColumn, red);
            item->setToolTip(StateColumn,
                             error.isEmpty() ? problem : error);
        }
        else if (!entry.isValid())
        {
            item->setToolTip(StateColumn, entry.problem);
        }
        else if (!entry.shadowedBy.isEmpty())
        {
            item->setToolTip(StateColumn,
                             tr("Not in use: the module is already defined by %1, "
                                "which comes earlier on the MIB search path.")
                                 .arg(entry.shadowedBy));
        }
    }

    // Module names run from "IP-MIB" to a 39-character DOCS-IETF name, so no
    // fixed sample covers them: this is Excel's AutoFit, run once over the
    // 345 rows (cheap) and capped so one outlier cannot eat the pane.
    if (first_fill)
    {
        modules->resizeColumnToContents(ModuleColumn);
        modules->setColumnWidth(ModuleColumn,
                                qMin(modules->columnWidth(ModuleColumn), 320));
    }

    modules->setSortingEnabled(true);

    if (!previous.isEmpty())
    {
        const QList<QTreeWidgetItem *> found =
            modules->findItems(previous,
                               Qt::MatchExactly | Qt::MatchRecursive,
                               ModuleColumn);
        if (!found.isEmpty())
            found.first()->setSelected(true);
    }

    ApplyFilter();

    // The footer answers "what do I have?" in one line. It names a count, not a
    // path list: someone with ten vendor folders would otherwise get ten paths
    // squeezed into a single label, and a long collection path would set the
    // pane's minimum width (the main window already cannot go below 1660x980).
    // The collection stays visible because that is where Import puts files;
    // every path lives in the tooltip, and the label elides instead of growing.
    const QStringList paths = s->MibModuleObj()->SearchPaths();
    QString footer = tr("%1 modules indexed, %2 loaded, %3 with errors")
                         .arg(module_count)
                         .arg(loaded_count)
                         .arg(error_count);
    if (shadowed_count > 0)
        footer += tr(" · %1 shadowed").arg(shadowed_count);
    if (paths.size() > 1)
        footer += tr(" · %1 MIB paths").arg(paths.size());
    else
        footer += tr(" · collection: %1").arg(AppPaths::MibCollectionDir());
    if (s->MibModuleObj()->SearchRecursive())
        footer += tr(" · including subfolders");

    QStringList detailLines;
    detailLines << tr("MIB collection: %1").arg(AppPaths::MibCollectionDir());
    if (paths.size() > 1)
    {
        detailLines << tr("%1 MIB search paths:").arg(paths.size());
        detailLines << paths;
    }
    SetStatus(footer, detailLines.join(QLatin1Char('\n')));
}

void MibLibrary::ApplyFilter()
{
    const QString needle = search->text().trimmed();
    const bool only_loaded = loadedOnly->isChecked();

    for (int i = 0; i < modules->topLevelItemCount(); ++i)
    {
        QTreeWidgetItem *group = modules->topLevelItem(i);
        bool group_visible = false;

        for (int j = 0; j < group->childCount(); ++j)
        {
            QTreeWidgetItem *item = group->child(j);
            bool visible = true;

            if (only_loaded && !item->data(StateColumn, Qt::UserRole).toBool())
                visible = false;
            if (visible && !needle.isEmpty())
            {
                visible = false;
                for (int c = 0; c < ColumnCount && !visible; ++c)
                    visible = item->text(c).contains(needle,
                                                     Qt::CaseInsensitive);
            }

            item->setHidden(!visible);
            group_visible = group_visible || visible;
        }

        group->setHidden(!group_visible);
        if (group_visible && !needle.isEmpty())
            group->setExpanded(true);
    }

    SelectionChanged();
}

void MibLibrary::SelectionChanged()
{
    QList<QTreeWidgetItem *> selected = modules->selectedItems();

    const bool one = selected.size() == 1;
    const bool any = selected.size() > 0;

    editButton->setEnabled(one);
    repairButton->setEnabled(one && QFileInfo::exists(
        selected.first()->data(ModuleColumn, Qt::UserRole).toString()));
    revealButton->setEnabled(one);
    deleteButton->setEnabled(any);
    loadButton->setEnabled(any);
    unloadButton->setEnabled(any);

    if (one)
        SetDetails(s->MibModuleObj()->Index()->EntryForPath(selected.first()->data(ModuleColumn, Qt::UserRole).toString()));
    else
        details->clear();
}

void MibLibrary::SetDetails(const MibIndexEntry *entry)
{
    if (!entry)
    {
        details->clear();
        return;
    }

    const MibIndex *index = s->MibModuleObj()->Index();
    const MibModuleInfo *info = s->MibModuleObj()->IsLoaded(entry->module)
                                    ? Mib()->ModuleByName(entry->module)
                                    : nullptr;
    const QStringList missing = index->MissingImports(*entry);
    const QStringList dependents = index->Dependents(entry->module);
    const QString error = s->MibModuleObj()->LastLoadError(entry->module);
    const QString problem = s->MibModuleObj()->LastLoadProblem(entry->module);

    QString html;

    const QString muted = DetailStyle::Rgba(DetailStyle::Muted(palette()));
    // One red is unreadable on one of the two themes; pick by background
    // (the same rule the query result errors use).
    const QString errorRed = DetailStyle::Rgba(DetailStyle::Error(palette()));

    html += QStringLiteral("<h3>%1</h3>")
                .arg((entry->module.isEmpty() ? entry->file : entry->module).toHtmlEscaped());

    html += QStringLiteral("<p style='color:%1;'>%2</p>")
                .arg(muted, entry->path.toHtmlEscaped());

    QStringList facts;
    if (!entry->language.isEmpty())
        facts << tr("<b>Language:</b> %1").arg(entry->language);
    if (!entry->revision.isEmpty())
        facts << tr("<b>Last revision:</b> %1").arg(entry->revision);
    facts << tr("<b>Size:</b> %1 bytes").arg(entry->size);
    if (!entry->shadowedBy.isEmpty())
        facts << tr("<b>Shadowed by:</b> %1 <span style='color:%2;'>(not in use)</span>")
                     .arg(entry->shadowedBy.toHtmlEscaped(), muted);
    if (!error.isEmpty())
        facts << tr("<b style='color:%1;'>Error:</b> %2").arg(errorRed, error.toHtmlEscaped());
    else if (!problem.isEmpty())
        facts << tr("<b style='color:%1;'>Not loaded:</b> %2").arg(errorRed, problem.toHtmlEscaped());

    html += QStringLiteral("<p>%1</p>").arg(facts.join(QStringLiteral("<br>")));

    if (!entry->imports.isEmpty())
    {
        QStringList imports;
        for (const QString &name : entry->imports)
        {
            if (missing.contains(name))
                imports << QStringLiteral("<span style='color:%1;'>%2</span>")
                            .arg(DetailStyle::Error(palette()).name(),
                                 name.toHtmlEscaped());
            else
                imports << name.toHtmlEscaped();
        }
        html += QStringLiteral("<p><b>Imports:</b> %1</p>").arg(imports.join(QStringLiteral(", ")));
    }

    if (!missing.isEmpty())
    {
                html += QStringLiteral("<p style='color:%1;'>%2</p>")
                    .arg(DetailStyle::Error(palette()).name(),
                         tr("Missing imports: %1. The module cannot compile until they are in the library; use Import to add them.")
                             .arg(missing.join(QStringLiteral(", ")).toHtmlEscaped()));
    }

    if (!dependents.isEmpty())
    {
        html += QStringLiteral("<p><b>Required by:</b> %1</p>")
                    .arg(dependents.join(QStringLiteral(", ")).toHtmlEscaped());
    }

    if (info)
    {
        if (!info->Description().isEmpty())
        {
            html += QStringLiteral("<p><b>%1</b></p><p style='color:%2;'>%3</p>")
                        .arg(tr("Description:"),
                             DetailStyle::Muted(palette()).name(),
                             info->Description().toHtmlEscaped().replace(QLatin1Char('\n'), QLatin1String("<br>")));
        }
    }
    else if (entry->isValid())
    {
        html += QStringLiteral("<p style='color:%1;'>%2</p>")
                    .arg(muted, tr("Load the module to read its DESCRIPTION."));
    }

    details->setHtml(html);
}

QString MibLibrary::SelectedModule() const
{
    const QList<QTreeWidgetItem *> selected = modules->selectedItems();
    if (selected.isEmpty())
        return QString();
    return selected.first()->data(ModuleColumn, Qt::UserRole + 1).toString();
}

QString MibLibrary::SelectedPath() const
{
    const QList<QTreeWidgetItem *> selected = modules->selectedItems();
    if (selected.isEmpty())
        return QString();
    return selected.first()->data(ModuleColumn, Qt::UserRole).toString();
}

void MibLibrary::Import()
{
    MibImportDialog dialog(s, this);

    if (dialog.exec() == QDialog::Accepted)
        Refresh();
}

void MibLibrary::LoadMibs()
{
    const QString filter = QCoreApplication::translate(
        "MibImportDialog",
        "MIB Files (*-MIB *-PIB *-SMI *-TC *-TYPES *.mib *.txt *.my *.smi *.pib);;All Files (*)");
    const QStringList files = QFileDialog::getOpenFileNames(
        this, tr("Load MIB Files"), AppPaths::MibCollectionDir(), filter);
    if (files.isEmpty())
        return;

    const QString collection = QDir::cleanPath(
        QFileInfo(AppPaths::MibCollectionDir()).absoluteFilePath());
    const QString collectionPrefix =
        collection.endsWith(QLatin1Char('/'))
            ? collection : collection + QLatin1Char('/');
    QStringList loadedModules;
    QStringList failures;

    for (const QString &path : files)
    {
        const MibIndexEntry probed = MibIndex::Probe(path);
        if (!probed.isValid())
        {
            failures << QStringLiteral("%1: %2")
                            .arg(QFileInfo(path).fileName(), probed.problem);
            continue;
        }

        const QString clean =
            QDir::cleanPath(QFileInfo(path).absoluteFilePath());
        const bool inside = clean == collection ||
                            clean.startsWith(collectionPrefix);
        QString target = clean;
        if (!inside)
        {
            target = QDir(collection).filePath(QFileInfo(path).fileName());
            if (QFileInfo::exists(target))
            {
                const int answer = QMessageBox::question(
                    this, tr("Load MIB Files"),
                    tr("%1 already exists in your MIB collection.\n\nReplace it?")
                        .arg(QFileInfo(path).fileName()));
                if (answer != QMessageBox::Yes)
                {
                    const MibIndexEntry existing = MibIndex::Probe(target);
                    if (existing.isValid())
                        loadedModules << existing.module;
                    continue;
                }
            }
            QFile source(path);
            QSaveFile out(target);
            if (!source.open(QIODevice::ReadOnly) ||
                !out.open(QIODevice::WriteOnly) ||
                out.write(source.readAll()) == -1 || !out.commit())
            {
                failures << tr("Could not copy %1").arg(path);
                continue;
            }
        }

        s->MibModuleObj()->Index()->Refresh(target);
        loadedModules << probed.module;
    }

    loadedModules.removeDuplicates();
    if (!loadedModules.isEmpty())
        s->MibModuleObj()->LoadModules(loadedModules);
    int loadedCount = 0;
    for (const QString &module : loadedModules)
        if (s->MibModuleObj()->IsLoaded(module) &&
            s->MibModuleObj()->LastLoadError(module).isEmpty())
            ++loadedCount;
    Refresh();

    if (!failures.isEmpty())
        QMessageBox::warning(this, tr("Load MIB Files"),
                             failures.join(QLatin1Char('\n')));
    else
        SetStatus(tr("Loaded %1 module(s).").arg(loadedCount));
}

void MibLibrary::EditSelected()
{
    const QString path = SelectedPath();

    if (path.isEmpty())
        return;

    if (!QFileInfo::exists(path))
    {
        QMessageBox::warning(this, tr("Edit MIB"),
                             tr("The file does not exist any more:\n%1").arg(path));
        return;
    }

    emit EditRequested(path);
}

void MibLibrary::RepairSelected()
{
    const QString path = SelectedPath();
    if (path.isEmpty())
        return;
    if (!QFileInfo::exists(path))
    {
        QMessageBox::warning(this, tr("Repair MIB"),
                             tr("The file does not exist any more:\n%1").arg(path));
        return;
    }

    QFile file(path);
    if (!file.open(QIODevice::ReadOnly))
    {
        QMessageBox::warning(this, tr("Repair MIB"),
                             tr("Could not read %1: %2")
                                 .arg(path, file.errorString()));
        return;
    }
    const QString input = MibEncoding::DecodeText(file.readAll());
    file.close();

    const MibRepair::Result result = MibRepair::RepairText(input);
    if (result.changes.isEmpty())
    {
        SetStatus(tr("No repair was needed for %1.").arg(QFileInfo(path).fileName()));
        return;
    }

    if (QMessageBox::question(
            this, tr("Repair MIB"),
            tr("Apply the following repairs to a copy of %1? The original "
               "file is left untouched.\n\n%2")
                .arg(QFileInfo(path).fileName(),
                     result.changes.join(QLatin1Char('\n')))) != QMessageBox::Yes)
        return;

    const QString collection =
        QDir::cleanPath(QFileInfo(AppPaths::MibCollectionDir()).absoluteFilePath());
    const QString clean =
        QDir::cleanPath(QFileInfo(path).absoluteFilePath());
    const QString fileName = QFileInfo(path).fileName();
    QString target = QDir(collection).filePath(fileName);
    if (QDir::cleanPath(QFileInfo(target).absoluteFilePath()) != clean &&
        clean.startsWith(collection + QLatin1Char('/')))
    {
        // A file already in the collection's group folder: put the repaired
        // copy at the collection root so it shadows the original.
        target = QDir(collection).filePath(fileName);
    }

    QString backup;
    if (QFileInfo::exists(target))
    {
        backup = target + QStringLiteral(".orig");
        int suffix = 1;
        while (QFileInfo::exists(backup))
            backup = target + QStringLiteral(".orig.%1").arg(suffix++);
        if (!QFile::copy(target, backup))
        {
            QMessageBox::warning(this, tr("Repair MIB"),
                                 tr("Could not back up %1 to %2")
                                     .arg(target, backup));
            return;
        }
    }

    QSaveFile out(target);
    const QByteArray bytes = result.text.toUtf8();
    if (!out.open(QIODevice::WriteOnly) || out.write(bytes) != bytes.size() ||
        !out.commit())
    {
        QMessageBox::warning(this, tr("Repair MIB"),
                             tr("Could not write %1: %2")
                                 .arg(target, out.errorString()));
        return;
    }

    const QString cleanTarget =
        QDir::cleanPath(QFileInfo(target).absoluteFilePath());
    QStringList repaired =
        QSettings().value(QStringLiteral("mib/repaired")).toStringList();
    if (!repaired.contains(cleanTarget))
    {
        repaired << cleanTarget;
        QSettings().setValue(QStringLiteral("mib/repaired"), repaired);
    }

    s->MibModuleObj()->Index()->Refresh(cleanTarget);
    const MibIndexEntry entry = MibIndex::Probe(cleanTarget);
    if (!entry.module.isEmpty())
    {
        if (s->MibModuleObj()->GetWantedModules().contains(entry.module))
            s->MibModuleObj()->ModuleFileChanged(cleanTarget);
        else
            s->MibModuleObj()->LoadModules(QStringList() << entry.module);
    }
    Refresh();

    QString report = tr("%1 repaired and saved as %2.")
                         .arg(fileName, cleanTarget);
    if (!backup.isEmpty())
        report += QLatin1Char('\n') + tr("Original backup: %1").arg(backup);
    report += QLatin1Char('\n') + result.changes.join(QLatin1Char('\n'));
    QMessageBox::information(this, tr("Repair MIB"), report);
}

void MibLibrary::LoadSelected()
{
    QStringList chosen;

    for (QTreeWidgetItem *item : modules->selectedItems())
    {
        const QString module = item->data(ModuleColumn, Qt::UserRole + 1).toString();
        if (!module.isEmpty())
            chosen << module;
    }

    if (chosen.isEmpty())
        return;

    // Load means "compile now and at every start". A module that arrived as a
    // dependency of another one is already in the tree but not preloaded, so
    // it is not "already loaded" in the sense this button means.
    QStringList pending;
    for (const QString &module : chosen)
    {
        if (!s->MibModuleObj()->IsPreloaded(module))
            pending << module;
    }

    if (pending.isEmpty())
    {
        SetStatus(tr("%n module(s) are already loaded at every start.", "",
                     chosen.size()));
        return;
    }

    s->MibModuleObj()->LoadModules(chosen);
}

void MibLibrary::UnloadSelected()
{
    QStringList chosen;

    for (QTreeWidgetItem *item : modules->selectedItems())
    {
        const QString module = item->data(ModuleColumn, Qt::UserRole + 1).toString();
        if (!module.isEmpty())
            chosen << module;
    }

    if (chosen.isEmpty())
        return;
    if (chosen.isEmpty())
        return;

    UnloadModules(chosen);
}

void MibLibrary::UnloadModule(const QString &module)
{
    if (module.isEmpty())
        return;
    QStringList chosen;
    chosen << module;
    UnloadModules(chosen);
}

void MibLibrary::UnloadModules(const QStringList &chosen)
{
    if (chosen.isEmpty())
        return;

    // A module that another loaded module imports cannot be unloaded on its
    // own: net-snmp keeps it in the tree because the importer still needs it.
    // Say so instead of silently doing nothing.
    QStringList blocked;
    for (const QString &module : chosen)
    {
        const QStringList dependents = s->MibModuleObj()->Index()->Dependents(module);
        for (const QString &dependent : dependents)
        {
            if (s->MibModuleObj()->IsPreloaded(dependent) && !chosen.contains(dependent))
                blocked << tr("%1 (required by %2)").arg(module, dependent);
        }
    }

    if (!blocked.isEmpty())
    {
        QMessageBox::information(this, tr("Unload MIB"),
                                 tr("%1\n\nUnload the modules that import it first.")
                                     .arg(blocked.join(QStringLiteral("\n"))));
        return;
    }

    s->MibModuleObj()->UnloadModules(chosen);
}

void MibLibrary::DeleteSelected()
{
    const QList<QTreeWidgetItem *> selected = modules->selectedItems();
    if (selected.isEmpty())
        return;

    const QString cleanCollection =
        QDir::cleanPath(QFileInfo(AppPaths::MibCollectionDir()).absoluteFilePath());
    const QString collectionPrefix =
        cleanCollection.endsWith(QLatin1Char('/'))
            ? cleanCollection : cleanCollection + QLatin1Char('/');
    QStringList paths;
    QStringList names;
    QStringList modulesToUnload;
    QStringList foreign;

    for (QTreeWidgetItem *item : selected)
    {
        const QString path = item->data(ModuleColumn, Qt::UserRole).toString();

        // Delete means "remove this file from my collection". A module that
        // shipped with the application, or that lives in a folder the user
        // only added to the search path, is not ours to delete: the trash
        // either refuses it or -- worse -- succeeds and breaks the install for
        // every user of that copy. Unload is the operation that says "stop
        // using this module"; Import brings a modified copy in, and a copy in
        // the collection shadows the original by module name.
        const QString cleanPath =
            QDir::cleanPath(QFileInfo(path).absoluteFilePath());
        if (cleanPath != cleanCollection &&
            !cleanPath.startsWith(collectionPrefix))
        {
            foreign << item->text(ModuleColumn);
            continue;
        }

        paths << path;
        names << item->text(ModuleColumn);

        const QString module = item->data(ModuleColumn, Qt::UserRole + 1).toString();
        if (!module.isEmpty())
            modulesToUnload << module;
    }

    if (!foreign.isEmpty())
    {
        QMessageBox::information(this, tr("Delete MIB"),
            tr("These modules are not in your MIB collection, so their files "
               "are left alone:\n\n%1\n\nUse Unload to stop compiling a "
               "module, or Import a copy -- a file in your collection shadows "
               "the bundled one with the same module name.")
                .arg(foreign.join(QStringLiteral("\n"))));
    }

    if (paths.isEmpty())
        return;

    QStringList dependents;
    for (const QString &module : modulesToUnload)
    {
        for (const QString &dependent : s->MibModuleObj()->Index()->Dependents(module))
            dependents << dependent;
    }
    dependents.removeDuplicates();

    QString question = tr("Move %n module file(s) to the trash?", "", paths.size());
    question += QLatin1String("\n\n") + names.join(QStringLiteral("\n"));

    if (!dependents.isEmpty())
    {
        question += QLatin1String("\n\n") +
                    tr("These modules import what you are deleting:\n%1")
                        .arg(dependents.join(QStringLiteral(", ")));
    }

    if (QMessageBox::question(this, tr("Delete MIB"), question,
                              QMessageBox::Yes | QMessageBox::No,
                              QMessageBox::No) != QMessageBox::Yes)
        return;

    QStringList failed;

    for (const QString &path : paths)
    {
        if (!QFile::moveToTrash(path))
            failed << path;
    }

    if (!modulesToUnload.isEmpty())
        s->MibModuleObj()->UnloadModules(modulesToUnload);

    // Re-index the directories, not just the deleted files: the library is a
    // picture of what is on disk, and what is on disk just changed.
    s->MibModuleObj()->RescanPath();

    if (!failed.isEmpty())
    {
        QMessageBox::warning(this, tr("Delete MIB"),
                             tr("These files could not be moved to the trash:\n%1")
                                 .arg(failed.join(QStringLiteral("\n"))));
    }
}
void MibLibrary::RevealSelected()
{
    const QString path = SelectedPath();

    if (path.isEmpty())
        return;

    QDesktopServices::openUrl(QUrl::fromLocalFile(QFileInfo(path).absolutePath()));
}

void MibLibrary::SetStatus(const QString &text, const QString &detailText)
{
    statusFull = text;
    statusDetails = detailText;
    ApplyStatusText();
}

// The label does not elide on its own, and QLabel's sizeHint would let a long
// path push the whole pane wider. Middle elision keeps both ends readable (the
// count at the start, the folder name at the end) and the full text is always
// one hover away.
void MibLibrary::ApplyStatusText()
{
    const int available = status->width() > 0 ? status->width() : width() - 24;
    status->setText(status->fontMetrics().elidedText(
        statusFull, Qt::ElideMiddle, qMax(160, available)));

    QString tip = statusFull;
    if (!statusDetails.isEmpty())
        tip += QLatin1String("\n\n") + statusDetails;
    status->setToolTip(tip);
}

void MibLibrary::resizeEvent(QResizeEvent *event)
{
    QWidget::resizeEvent(event);
    ApplyStatusText();
}
