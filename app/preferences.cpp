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
#include <memory>
#include <qmessagebox.h> 
#include <qfileinfo.h>
#include <qtextstream.h>
#include <QCoreApplication>
#include <QDir>
#include <QFileDialog>
#include <QGuiApplication>
#include <QScreen>

#include "agent.h"
#include "apppaths.h"

#include "mibmodule.h"
#include "preferences.h"
#include "dialogdraft.h"

// Modules loaded before the first query. Small on purpose: a browser has to be
// able to render a device it has never seen, and these are the subtrees a first
// walk lands in -- MIB-II for the system group, IF-MIB for interfaces,
// BRIDGE-MIB for switches, HOST-RESOURCES-MIB for servers, the SNMPv3 framework
// for USM/VACM management, and the notification/disMAN modules the poll and
// trap views use. Everything else loads on demand when a response points at it
// (MibModule::LoadBestModule), so a 340-module tree costs nothing at startup.
const char default_mib_config[] = R"(
BRIDGE-MIB
HOST-RESOURCES-MIB
IF-MIB
RFC1213-MIB
SNMP-FRAMEWORK-MIB
SNMP-NOTIFICATION-MIB
SNMP-USER-BASED-SM-MIB
SNMP-VIEW-BASED-ACM-MIB
SNMPv2-MIB
SNMPv2-TM
)";

#define STANDARD_TRAP_PORT       162


Preferences::Preferences(Snmpb *snmpb)
{
    s = snmpb;

    // The application identity is set once in main.cpp: name "SnmpB" and domain
    // "snmpb.org", which Qt turns into ~/Library/Preferences/org.snmpb.SnmpB.plist
    // on macOS -- the same identifier as the bundle, so `defaults` and MDM see
    // it. This constructor used to override the domain and force IniFormat,
    // which is why every platform wrote a Linux-style ~/.config tree.
    AppPaths::MigrateLegacyConfig();

    // read early settings necessary to decide when to drop root
    QSettings settings;
    settings.beginGroup("network");
    enableipv4 = settings.value("enableipv4", true).toBool();
    trapport4 = settings.value("trapport4", 162).toInt();
    enableipv6 = settings.value("enableipv6", true).toBool();
    trapport6 = settings.value("trapport6", 162).toInt();
}

// The preferences form's Ui struct is allocated in Init(); nothing else
// owns it. The dialog itself is parented to the main window and goes with it.
Preferences::~Preferences()
{
    delete p;
}

void Preferences::Init(void)
{
    p = new Ui_Preferences();
    pw = new QDialog(s->MainWindow());
    p->setupUi(pw);

    // Set some properties for the Preferences TreeView
    p->PreferencesTree->header()->hide();
    p->PreferencesTree->setSortingEnabled( false );
    p->PreferencesTree->header()->setSortIndicatorShown( false );
    p->PreferencesTree->setLineWidth( 2 );
    p->PreferencesTree->setAllColumnsShowFocus( false );
    p->PreferencesTree->setFrameShape(QFrame::WinPanel);
    p->PreferencesTree->setFrameShadow(QFrame::Plain);
    p->PreferencesTree->setRootIsDecorated( true );

    transport = new QTreeWidgetItem(p->PreferencesTree);
    transport->setText(0, tr("Transport"));
    mibtree = new QTreeWidgetItem(p->PreferencesTree);
    mibtree->setText(0, tr("MIB Tree"));
    modules = new QTreeWidgetItem(p->PreferencesTree);
    modules->setText(0, tr("Modules"));
    traps = new QTreeWidgetItem(p->PreferencesTree);
    traps->setText(0, tr("Traps"));

    connect( p->PreferencesTree, 
             SIGNAL( currentItemChanged( QTreeWidgetItem *, QTreeWidgetItem * ) ),
             this, SLOT( SelectedPreferences( QTreeWidgetItem *, QTreeWidgetItem * ) ) );
    connect( p->HorizontalSplit, SIGNAL( toggled(bool) ),
             this, SLOT( SetHorizontalSplit(bool) ) );
    connect( p->TrapPort, SIGNAL( valueChanged( int ) ), 
             this, SLOT ( SetTrapPort() ) );
    connect( p->TrapPort6, SIGNAL( valueChanged( int ) ), 
             this, SLOT ( SetTrapPort6() ) );
    connect( p->EnableIPv4, SIGNAL( toggled(bool) ),
             this, SLOT( SetEnableIPv4(bool) ) );
    connect( p->EnableIPv6, SIGNAL( toggled(bool) ),
             this, SLOT( SetEnableIPv6(bool) ) );
    connect( p->ExpandTrapBinding, SIGNAL( toggled(bool) ),
             this, SLOT( SetExpandTrapBinding(bool) ) );
    connect( p->MibLoadingEnable, SIGNAL( toggled(bool) ),
             this, SLOT( SelectAutomaticLoading() ) );
    connect( p->MibLoadingEnablePrompt, SIGNAL( toggled(bool) ),
             this, SLOT( SelectAutomaticLoading() ) );
    connect( p->MibLoadingDisable, SIGNAL( toggled(bool) ),
             this, SLOT( SelectAutomaticLoading() ) );
    connect( p->ShowAgentName, SIGNAL( toggled(bool) ),
             this, SLOT( SetShowAgentName(bool) ) );
    connect( p->ModulePathsReset, 
             SIGNAL( clicked() ), this, SLOT( MibPathReset() ));
    connect( p->ModulePathsAdd, 
             SIGNAL( clicked() ), this, SLOT( MibPathAdd() ));
    connect( p->ModulePathsDelete, 
             SIGNAL( clicked() ), this, SLOT( MibPathDelete() ));

    // Load preferences from the user-scope INI file
    QSettings settings;
    horizontalsplit = settings.value("ui/horizontalsplit", false).toBool();
    p->HorizontalSplit->setChecked(horizontalsplit);

    p->EnableIPv4->setChecked(enableipv4);
    p->EnableIPv6->setChecked(enableipv6);

    expandtrapbinding = settings.value("ui/expandtrapbinding", true).toBool();
    p->ExpandTrapBinding->setChecked(expandtrapbinding);

    showagentname = settings.value("misc/showagentname", false).toBool();
    p->ShowAgentName->setChecked(showagentname);

    automaticloading = settings.value("misc/automaticloading", 2).toInt();
    if (automaticloading == 1) p->MibLoadingEnable->setChecked(true);
    else if (automaticloading == 2) p->MibLoadingEnablePrompt->setChecked(true);
    else if (automaticloading == 3) p->MibLoadingDisable->setChecked(true);

    curprofile = settings.value("ui/selectedprofile", "localhost").toString();
    curproto = settings.value("ui/selectedproto", 0).toInt();

    // Reset the MIB paths when nothing usable is stored: either this is a
    // first run, or the stored directories no longer exist (the application
    // was moved, a MIB collection was deleted). Without this second case the
    // MIB tree comes up silently empty, which looks like a broken install.
    if (!MibPathsUsable()) {
        MibPathReset();
    }

    MibPathRefresh();

    // reset to default MIB preload list if needed
    if (settings.value("mibpreloads/size", 0) == 0) {
        MibPreloadsReset();
    }

    p->PreferencesTree->setCurrentItem(p->PreferencesTree->topLevelItem(0));
}

void Preferences::Execute (void)
{
    // A preference is a draft until OK. The widgets write into these members
    // as the user types, so a rejected dialog would otherwise leave the process
    // with values the file does not contain -- a trap port that looks changed
    // in the next dialog and in any listener that asks for it, but is not.
    const PreferencesState before = Snapshot();
    DialogDraft draft([this, before]() { Restore(before); });

    // The dialog is shown again when a value cannot be accepted (a relative
    // MIB path, for instance). Closing on a validation error would throw away
    // every other preference the user just changed.
    while (pw->exec() == QDialog::Accepted)
    {
        QSettings settings;

        // Two different kinds of change, with two different consequences:
        //
        // - the trap ports only affect the notification listeners, which the
        //   application owns (app/trapreceiver.h), so they are re-opened in
        //   place -- no restart, and a port that is already taken is reported
        //   immediately instead of at the next start;
        // - the transport flags decide how the SNMP session itself was created,
        //   so those still need a restart.
        //
        // The keys are read with the same names Save() writes. They used to be
        // compared against "trapport"/"enableipv4", which no code ever writes,
        // so any port other than 162 looked like a change.
        const bool portsChanged =
            trapport4 != settings.value("network/trapport4", 162).toInt() ||
            trapport6 != settings.value("network/trapport6", 162).toInt();
        const bool transportChanged =
            enableipv4 != settings.value("network/enableipv4", true).toBool() ||
            enableipv6 != settings.value("network/enableipv6", true).toBool();

        if (!Save())
            continue;

        if (portsChanged)
            s->AgentObj()->RestartTrapReceiver();

        if (transportChanged)
            QMessageBox::information(NULL,
                                     tr("Restart needed"),
                                     tr("SnmpB transport protocol has changed.\n"
                                        "Please restart SnmpB for the changes to take effect."),
                                     QMessageBox::Ok);

        draft.commit();
        return;
    }

    MibPathRefresh();
}

bool Preferences::Save()
{
    // MIB paths are checked before anything is written: a rejected path must
    // leave the rest of the preferences untouched, and the dialog open.
    QStringList mibpaths;
    QStringList relative;

    const QList<QListWidgetItem *> rows =
        p->ModulePaths->findItems("*", Qt::MatchWildcard);

    for (int i = 0; i < rows.size(); ++i)
    {
        const QString text = rows[i]->text().trimmed();
        if (text.isEmpty())
            continue;

        // "~" is expanded by NormalizeDir; anything else relative is refused.
        // A GUI launch has no meaningful working directory, so "./mibs" would
        // resolve differently depending on how SnmpB was started -- the kind
        // of path that works until the user clicks the menu instead of the
        // terminal.
        if (text != QLatin1String("~") &&
            !text.startsWith(QLatin1String("~/")) &&
            QDir::isRelativePath(QDir::fromNativeSeparators(text)))
        {
            relative << text;
            continue;
        }

        const QString dir = AppPaths::NormalizeDir(text);
        if (!dir.isEmpty() && !mibpaths.contains(dir))
            mibpaths << dir;
    }

    if (!relative.isEmpty())
    {
        QMessageBox::warning(pw, tr("MIB Paths"),
                             tr("These MIB directories are not full paths:\n\n%1\n\n"
                                "Use Add to choose a directory, or write the "
                                "complete path (for example /usr/share/snmp/mibs).")
                                 .arg(relative.join(QStringLiteral("\n"))));
        return false;
    }

    QSettings settings;

    // Save preferences
    settings.setValue("network/trapport4", trapport4);
    settings.setValue("network/trapport6", trapport6);
    settings.setValue("network/enableipv4", enableipv4);
    settings.setValue("network/enableipv6", enableipv6);

    settings.setValue("ui/horizontalsplit", horizontalsplit);
    settings.setValue("ui/expandtrapbinding", expandtrapbinding);
    settings.setValue("misc/showagentname", showagentname);
    settings.setValue("misc/automaticloading", automaticloading);

    // MIB paths go through the module layer: it enforces the collection-first
    // rule, writes one canonical spelling and re-indexes. Writing the array
    // here as well would be a second implementation of the same rule, which is
    // how "<prefix>/bin/../share/..." survived in the first place.
    s->MibModuleObj()->SetSearchPaths(mibpaths);

    // Save MIB preload list
    QStringList preloads = s->MibModuleObj()->GetWantedModules();
    settings.remove("mibpreloads");
    settings.beginWriteArray("mibpreloads");
    for (int i = 0; i < preloads.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue("mib", preloads[i]);
    }
    settings.endArray();

    // The layout preference is applied here, with the rest: toggling it used
    // to move the splitter while the dialog was open, which made Cancel a lie
    // about the one change the user could see behind the window.
    s->MainUI()->QuerySplitter->setOrientation(horizontalsplit ? Qt::Vertical
                                                              : Qt::Horizontal);

    // Refresh UI: the tree is a permanent dock, so refresh it directly.
    s->MainUI()->MIBTree->Populate();

    return true;
}

namespace
{

// The screen the window will open on, or a sane stand-in when there is no
// screen information yet (offscreen platforms, headless test runs).
QRect UsableGeometry(const QMainWindow &mw)
{
    const QScreen *screen = mw.screen();
    if (!screen)
        screen = QGuiApplication::primaryScreen();

    return screen ? screen->availableGeometry() : QRect(0, 0, 1280, 800);
}

// Opening at a working size for the current display. The .ui was drawn at
// 819x600, which is smaller than any laptop sold today and leaves the MIB tree
// and the properties panel fighting over the same 400 px.
QSize DefaultWindowSize(const QRect &available)
{
    return QSize(qBound(1100, available.width() * 3 / 4, 1400),
                 qBound(720, available.height() * 3 / 4, 900));
}

} // namespace

void Preferences::SaveWindowGeometry(const QMainWindow& mw)
{
    QSettings settings;
    settings.beginGroup("mainwindow");

    // normalGeometry() is the pre-maximise rectangle: a maximised window still
    // remembers a sensible size to return to.
    const QRect normal = mw.normalGeometry();
    settings.setValue("size", normal.size());
    settings.setValue("pos", normal.topLeft());
    settings.setValue("maximized", mw.isMaximized());
}

void Preferences::RestoreWindowGeometry(QMainWindow & mw)
{
    QSettings settings;
    settings.beginGroup("mainwindow");

    const QRect available = UsableGeometry(mw);

    // A stored size is only usable if it is big enough to be a window; a
    // 20x20 config (or one from a much smaller screen) is replaced.
    QSize size = settings.value("size").toSize();
    if (size.width() < 640 || size.height() < 480)
        size = DefaultWindowSize(available);

    size = size.boundedTo(available.size());
    // A stored position is honoured only when the whole window still fits on
    // a screen that exists right now -- monitors get unplugged.
    QPoint pos = settings.value("pos").toPoint();
    const bool pos_usable = settings.contains("pos") &&
                            available.contains(QRect(pos, size));

    if (!pos_usable)
        pos = available.center() - QPoint(size.width() / 2, size.height() / 2);

    // Size and position in one call: two separate calls let the platform
    // window manager re-place the window between them.
    mw.setGeometry(QRect(pos, size));

    if (settings.value("maximized", false).toBool())
        mw.setWindowState(mw.windowState() | Qt::WindowMaximized);
}

void Preferences::MibPathAdd()
{
    // A directory chooser, not a blank editable row. It returns an existing
    // absolute path, which is the only kind this list accepts, and it removes
    // the easiest way to get a typo onto the compiler's search path.
    const QString chosen = QFileDialog::getExistingDirectory(
        pw, tr("Add MIB Directory"), AppPaths::MibCollectionDir(),
        QFileDialog::ShowDirsOnly | QFileDialog::DontResolveSymlinks);

    if (chosen.isEmpty())
        return;

    const QString dir = AppPaths::NormalizeDir(chosen);

    if (!dir.isEmpty() &&
        p->ModulePaths->findItems(dir, Qt::MatchExactly).isEmpty())
        new QListWidgetItem(dir, p->ModulePaths);
}

void Preferences::MibPathDelete()
{
    QList<QListWidgetItem *> todel  = p->ModulePaths->selectedItems();
    QList<QListWidgetItem *> total = p->ModulePaths->findItems("*", Qt::MatchWildcard);

    // The collection is not a preference and cannot be removed: every import
    // and every editor save writes there. It is shown so the list is honest,
    // not so it can be deleted.
    const QString collection = AppPaths::MibCollectionDir();

    for (int i = todel.size() - 1; i >= 0; --i)
    {
        if (AppPaths::NormalizeDir(todel[i]->text()) == collection)
            todel.removeAt(i);
    }

    // Protection
    if (todel.size() >= total.size() || total.size() - todel.size() < 1)
    {
        QMessageBox::warning(NULL, tr("SnmpB warning"),
                             tr("At least one MIB directory must remain on the "
                                "search path. Delete failed."),
                             QMessageBox::Ok);
        return;
    }

    for (int i = 0; i < todel.size(); i++)
        delete p->ModulePaths->takeItem(p->ModulePaths->row(todel[i]));
}

void Preferences::MibPathRefresh()
{
    // The list shows what the loader is actually using, in the order it uses
    // it. Reading the settings file back here would be a second copy of the
    // same state, and the two can disagree (a stored path that no longer
    // exists, an entry the collection rule reorders).
    ShowSearchPaths(s->MibModuleObj()->SearchPaths());
}

void Preferences::ShowSearchPaths(const QStringList &paths)
{
    p->ModulePaths->clear();

    const QString collection = AppPaths::MibCollectionDir();

    for (const QString &dir : paths)
    {
        QListWidgetItem *item = new QListWidgetItem(dir, p->ModulePaths);

        if (dir == collection)
        {
            // Always first and always present. Editing it would be a lie: the
            // loader re-prepends the real collection on every save.
            item->setFlags(item->flags() & ~Qt::ItemIsEditable);
            item->setToolTip(tr("Your MIB collection. Imports and editor saves "
                                "go here, and it always comes first."));
        }
        else
        {
            item->setFlags(item->flags() | Qt::ItemIsEditable);
            item->setToolTip(dir);
        }
    }
}

bool Preferences::MibPathsUsable(void) const
{
    QSettings settings;
    const int size = settings.beginReadArray("mibpaths");

    bool usable = false;
    for (int i = 0; i < size && !usable; ++i)
    {
        settings.setArrayIndex(i);
        const QString dir = settings.value("dir").toString();
        usable = !dir.isEmpty() && QDir(dir).exists();
    }

    settings.endArray();
    return usable;
}

void Preferences::MibPathReset()
{
    // "Reset to default" for MIB paths. The app's own collection comes first,
    // then the packs shipped next to the binary, so an AppImage / .app bundle /
    // Windows install is self-contained.
    //
    // The list changes; the loader does not. Save() applies the paths through
    // the module layer, which is the only place that writes them, so Cancel
    // leaves the compiler's search path exactly as it was.
    QStringList defaultpaths;
    defaultpaths << AppPaths::MibCollectionDir();
    defaultpaths << AppPaths::BundledMibDirs();

    ShowSearchPaths(defaultpaths);
}

void Preferences::MibPreloadsReset()
{
    // "Reset to default" for Wanted MIB list
    QStringList preloaddefaults = QString(default_mib_config).split('\n');
    preloaddefaults.removeAll("");

    QSettings settings;
    settings.beginWriteArray("mibpreloads");
    for (int i = 0; i < preloaddefaults.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue("mib", preloaddefaults[i]);
    }
    settings.endArray();

    s->MibModuleObj()->Refresh();
}

void Preferences::SetHorizontalSplit(bool checked)
{
    horizontalsplit = checked;
}

void Preferences::SetTrapPort()
{
    trapport4 = p->TrapPort->value();
}

void Preferences::SetTrapPort6()
{
    trapport6 = p->TrapPort6->value();
}

void Preferences::SetEnableIPv4(bool checked)
{
    if (!checked && !enableipv6)
    {
        QMessageBox::critical(NULL, tr("SnmpB error"),
                              tr("Must enable at least one transport protocol."),
                              QMessageBox::Ok);
        p->EnableIPv4->setCheckState(Qt::Checked);
        return;
    }

    enableipv4 = checked;
}

void Preferences::SetEnableIPv6(bool checked)
{
    if (!checked && !enableipv4)
    {
        QMessageBox::critical(NULL, tr("SnmpB error"),
                              tr("Must enable at least one transport protocol."),
                              QMessageBox::Ok);
        p->EnableIPv6->setCheckState(Qt::Checked);
        return;
    }

    enableipv6 = checked;
}

void Preferences::SetExpandTrapBinding(bool checked)
{
    expandtrapbinding = checked;
}

void Preferences::SetShowAgentName(bool checked)
{
    showagentname = checked;
}

void Preferences::SelectAutomaticLoading()
{
    if (p->MibLoadingEnable->isChecked()) automaticloading = 1;
    else if (p->MibLoadingEnablePrompt->isChecked()) automaticloading = 2;
    else if (p->MibLoadingDisable->isChecked()) automaticloading = 3;
}

bool Preferences::GetExpandTrapBinding(void)
{
    return expandtrapbinding;
}

bool Preferences::GetShowAgentName(void)
{
    return showagentname;
}

bool Preferences::GetEnableIPv4()
{
    return enableipv4;
}

bool Preferences::GetEnableIPv6()
{
    return enableipv6;
}

int Preferences::GetAutomaticLoading(void)
{
    return automaticloading;
}

int Preferences::GetTrapPort4(void)
{
    return trapport4;
}

int Preferences::GetTrapPort6(void)
{
    return trapport6;
}

bool Preferences::ShouldListenStdTrapPort4()
{
    return enableipv4 && trapport4 == STANDARD_TRAP_PORT;
}

bool Preferences::ShouldListenStdTrapPort6()
{
    return enableipv6 && trapport6 == STANDARD_TRAP_PORT;
}

void Preferences::SaveCurrentProfile(QString &name, int proto)
{
    curprofile = name;
    curproto = proto;
    QSettings settings;
    settings.setValue("ui/selectedprofile", curprofile);
    settings.setValue("ui/selectedproto", curproto);
}

int Preferences::GetCurrentProfile(QString &name)
{
    name = curprofile;
    return curproto;
}

PreferencesState Preferences::Snapshot(void) const
{
    PreferencesState state;
    state.horizontalsplit = horizontalsplit;
    state.trapport4 = trapport4;
    state.trapport6 = trapport6;
    state.enableipv4 = enableipv4;
    state.enableipv6 = enableipv6;
    state.expandtrapbinding = expandtrapbinding;
    state.showagentname = showagentname;
    state.automaticloading = automaticloading;
    return state;
}

void Preferences::Restore(const PreferencesState &state)
{
    horizontalsplit = state.horizontalsplit;
    trapport4 = state.trapport4;
    trapport6 = state.trapport6;
    enableipv4 = state.enableipv4;
    enableipv6 = state.enableipv6;
    expandtrapbinding = state.expandtrapbinding;
    showagentname = state.showagentname;
    automaticloading = state.automaticloading;
}

void Preferences::SelectedPreferences(QTreeWidgetItem * item, QTreeWidgetItem *)
{
    if (item == transport)
    {
        p->PreferencesProps->setCurrentIndex(0);

        p->EnableIPv4->setCheckState(enableipv4==true?Qt::Checked:Qt::Unchecked);
        p->EnableIPv6->setCheckState(enableipv6==true?Qt::Checked:Qt::Unchecked);
    }
    else
    if (item == mibtree)
    {
        p->PreferencesProps->setCurrentIndex(1);

        p->HorizontalSplit->setCheckState(horizontalsplit==true?Qt::Checked:Qt::Unchecked);
        if (automaticloading == 1) p->MibLoadingEnable->setChecked(true);
        else if (automaticloading == 2) p->MibLoadingEnablePrompt->setChecked(true);
        else if (automaticloading == 3) p->MibLoadingDisable->setChecked(true);
    }
    else
    if (item == modules)
    {
        p->PreferencesProps->setCurrentIndex(2);

        MibPathRefresh();
    }
    else
    if (item == traps)
    {
        p->PreferencesProps->setCurrentIndex(3);

        p->TrapPort->setValue(trapport4);
        p->TrapPort6->setValue(trapport6);
        p->ExpandTrapBinding->setCheckState(expandtrapbinding==true?Qt::Checked:Qt::Unchecked);
        p->ShowAgentName->setCheckState(showagentname==true?Qt::Checked:Qt::Unchecked);
    }
}

