// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <memory>
#include <QMessageBox> 
#include <QFileInfo>
#include <QSettings>
#include <QTextStream>
#include <QCoreApplication>
#include <QDir>
#include <QFileDialog>
#include <QFrame>
#include <QGuiApplication>
#include <QScreen>
#include <QNetworkInterface>
#include <QHostAddress>
#include <QComboBox>

#include "agent.h"
#include "apppaths.h"

#include "mibmodule.h"
#include "mibpreloads.h"
#include "preferences.h"
#include "dialogdraft.h"
#include "qsettingsarray.h"

// "Reset to default" and the first-run reset now write the first-run
// skeleton from mibpreloads.h. The 10-module list the original
// application (and 2.0 before the skeleton) wrote here lived only in
// this file and masked the skeleton on every platform; it is kept as
// SnmpBMibPreloads::LegacyDefault(), the upgrade fingerprint, so a
// stored list that is exactly it upgrades to the skeleton once.

// Modules loaded before the first query: the first-run skeleton from
// mibpreloads.h, in SnmpBMibPreloads::Skeleton(). Small on purpose: a browser
// has to be able to render a device it has never seen, and the skeleton is
// the subtrees a first walk lands in -- MIB-II for the system group, the
// interface stack, BRIDGE-MIB for switches, HOST-RESOURCES and ENTITY for
// servers, the SNMPv3 framework, and the notification/disMAN/RMON modules
// the poll and trap views use. Everything else loads on demand when a
// response points at it (MibModule::LoadBestModule), so a 340-module tree
// costs nothing at startup.

#define STANDARD_TRAP_PORT       162

namespace
{
QStringList TrapBindAddresses()
{
    QStringList addresses;
    const QList<QNetworkInterface> interfaces = QNetworkInterface::allInterfaces();
    for (const QNetworkInterface &iface : interfaces) {
        if (!(iface.flags() & QNetworkInterface::IsUp))
            continue;
        const QList<QNetworkAddressEntry> entries = iface.addressEntries();
        for (const QNetworkAddressEntry &entry : entries) {
            const QString address = entry.ip().toString();
            if (!address.isEmpty() && !addresses.contains(address))
                addresses << address;
        }
    }
    addresses.sort();
    return addresses;
}
}


Preferences::Preferences(Snmpb *snmpb)
{
    s = snmpb;

    // The application identity is set once in main.cpp: name "SnmpB" and domain
    // "snmpb.org", which Qt turns into ~/Library/Preferences/org.snmpb.SnmpB.plist
    // on macOS -- the same identifier as the bundle, so `defaults` and MDM see
    // it.
    AppPaths::MigrateLegacyConfig();

    // read early settings necessary to decide when to drop root
    QSettings settings;
    settings.beginGroup("network");
    enableipv4 = settings.value("enableipv4", true).toBool();
    enableipv6 = settings.value("enableipv6", true).toBool();
    // A hand-edited settings file can carry anything; clamp to the spin
    // boxes' 1..65535 so a bad value cannot disable the receiver silently.
    trapport4 = qBound(1, settings.value("trapport4", 162).toInt(), 65535);
    trapport6 = qBound(1, settings.value("trapport6", 162).toInt(), 65535);
    trapbindaddress = settings.value("trapbindaddress").toString();
    trapcommandenabled = settings.value("trapcommandenabled", false).toBool();
    trapcommand = settings.value("trapcommand").toString();
}

// The preferences form's Ui struct is allocated in Init(); nothing else
// owns it. The dialog itself is parented to the main window and goes with it.
Preferences::~Preferences()
{
    delete p;
}

void Preferences::Init()
{
    p = new Ui_Preferences();
    pw = new QDialog(s->MainWindow());
    p->setupUi(pw);
    p->TrapBindAddress->addItem(tr("All interfaces"), QString());
    for (const QString &address : TrapBindAddresses())
        p->TrapBindAddress->addItem(address, address);
    const int bindIndex = p->TrapBindAddress->findData(trapbindaddress);
    if (bindIndex < 0 && !trapbindaddress.isEmpty()) {
        p->TrapBindAddress->addItem(trapbindaddress, trapbindaddress);
        p->TrapBindAddress->setCurrentIndex(p->TrapBindAddress->count() - 1);
    } else {
        p->TrapBindAddress->setCurrentIndex(bindIndex < 0 ? 0 : bindIndex);
    }

    // Set some properties for the Preferences TreeView
    p->PreferencesTree->header()->hide();
    p->PreferencesTree->setSortingEnabled( false );
    p->PreferencesTree->header()->setSortIndicatorShown( false );
    p->PreferencesTree->setAllColumnsShowFocus( false );
    // Reading surfaces are framed by the shared card stylesheet, not by a
    // per-dialog legacy WinPanel.
    p->PreferencesTree->setFrameShape(QFrame::NoFrame);
    p->PreferencesTree->setRootIsDecorated( true );
    p->ModulePaths->setFrameShape(QFrame::NoFrame);

    transport = new QTreeWidgetItem(p->PreferencesTree);
    transport->setText(0, tr("Transport"));
    mibtree = new QTreeWidgetItem(p->PreferencesTree);
    mibtree->setText(0, tr("MIB Tree"));
    modules = new QTreeWidgetItem(p->PreferencesTree);
    modules->setText(0, tr("Modules"));
    traps = new QTreeWidgetItem(p->PreferencesTree);
    traps->setText(0, tr("Traps"));

    connect(p->PreferencesTree, &QTreeWidget::currentItemChanged,
            this, &Preferences::SelectedPreferences);
    connect(p->TrapPort, &QSpinBox::valueChanged,
            this, &Preferences::SetTrapPort);
    connect(p->TrapPort6, &QSpinBox::valueChanged,
            this, &Preferences::SetTrapPort6);
    connect(p->TrapBindAddress, &QComboBox::currentIndexChanged,
            this, [this](int index) {
                trapbindaddress =
                    p->TrapBindAddress->itemData(index).toString();
            });
    connect(p->EnableIPv4, &QCheckBox::toggled,
            this, &Preferences::SetEnableIPv4);
    connect(p->EnableIPv6, &QCheckBox::toggled,
            this, &Preferences::SetEnableIPv6);
    connect(p->ExpandTrapBinding, &QCheckBox::toggled,
            this, &Preferences::SetExpandTrapBinding);
    connect(p->MibLoadingEnable, &QCheckBox::toggled,
            this, &Preferences::SelectAutomaticLoading);
    connect(p->MibLoadingEnablePrompt, &QCheckBox::toggled,
            this, &Preferences::SelectAutomaticLoading);
    connect(p->MibLoadingDisable, &QCheckBox::toggled,
            this, &Preferences::SelectAutomaticLoading);
    connect(p->ShowAgentName, &QCheckBox::toggled,
            this, &Preferences::SetShowAgentName);
    connect(p->ShowNodeArcs, &QCheckBox::toggled,
            this, [this](bool checked) { shownodearcs = checked; });
    connect(p->RecursivePaths, &QCheckBox::toggled,
            this, [this](bool checked) { recursivepaths = checked; });
    connect(p->TrapCommandEnabled, &QCheckBox::toggled,
            this, [this](bool checked) { trapcommandenabled = checked; });
    connect(p->TrapCommand, &QLineEdit::textChanged,
            this, [this](const QString &text) { trapcommand = text; });
    connect(p->ModulePathsReset, &QPushButton::clicked,
            this, &Preferences::MibPathReset);
    connect(p->ModulePathsAdd, &QPushButton::clicked,
            this, &Preferences::MibPathAdd);
    connect(p->ModulePathsDelete, &QPushButton::clicked,
            this, &Preferences::MibPathDelete);

    // Load preferences from the user-scope INI file
    QSettings settings;

    p->EnableIPv4->setChecked(enableipv4);
    p->EnableIPv6->setChecked(enableipv6);

    expandtrapbinding = settings.value("ui/expandtrapbinding", true).toBool();
    p->ExpandTrapBinding->setChecked(expandtrapbinding);

    showagentname = settings.value("misc/showagentname", false).toBool();
    p->ShowAgentName->setChecked(showagentname);

    shownodearcs = settings.value("ui/shownodearcs", false).toBool();
    p->ShowNodeArcs->setChecked(shownodearcs);

    recursivepaths = settings.value("mibpaths/recursive", false).toBool();
    p->RecursivePaths->setChecked(recursivepaths);

    p->TrapCommandEnabled->setChecked(trapcommandenabled);
    p->TrapCommand->setText(trapcommand);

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

    // Reset to the default MIB preload list when needed: either nothing is
    // stored (first run), or the stored list is exactly the pre-skeleton
    // default the original application and pre-skeleton 2.0 builds wrote on
    // every start -- that list is an upgrade fingerprint, not a curated
    // choice, and leaving it in place would mask the skeleton forever.
    // Anything else, including an explicitly emptied list, is the user's.
    if (settings.value("mibpreloads/size", 0) == 0 ||
        SnmpBMibPreloads::IsLegacyDefault(
            ReadStringArray(settings, "mibpreloads", "mib")))
    {
        MibPreloadsReset();
    }

    p->PreferencesTree->setCurrentItem(p->PreferencesTree->topLevelItem(0));
}

void Preferences::Execute ()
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
        //   application owns (app/netsnmptrapreceive.h), so they are re-opened in
        //   place -- no restart, and a port that is already taken is reported
        //   immediately instead of at the next start;
        // - the transport flags decide how the SNMP session itself was created,
        //   so those still need a restart.
        //
        // The keys are read with the same names Save() writes.
        const bool portsChanged =
            trapport4 != settings.value("network/trapport4", 162).toInt() ||
            trapport6 != settings.value("network/trapport6", 162).toInt() ||
            trapbindaddress !=
                settings.value("network/trapbindaddress").toString();
        const bool transportChanged =
            enableipv4 != settings.value("network/enableipv4", true).toBool() ||
            enableipv6 != settings.value("network/enableipv6", true).toBool();

        if (!Save())
            continue;

        if (portsChanged)
            s->AgentObj()->RestartTrapReceiver();

        if (transportChanged)
            QMessageBox::information(nullptr,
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


    // Notification command is validated before anything is written; an
    // enabled but empty command would be silently dead.
    if (trapcommandenabled && trapcommand.trimmed().isEmpty())
    {
        QMessageBox::warning(pw, tr("Notification command"),
                             tr("Enable a command to run on notifications "
                                "or clear the checkbox."));
        return false;
    }

    QSettings settings;

    // Save preferences
    settings.setValue("network/trapport4", trapport4);
    settings.setValue("network/trapport6", trapport6);
    settings.setValue("network/trapbindaddress", trapbindaddress);
    settings.setValue("network/enableipv4", enableipv4);
    settings.setValue("network/enableipv6", enableipv6);

    settings.setValue("ui/expandtrapbinding", expandtrapbinding);
    settings.setValue("misc/showagentname", showagentname);
    settings.setValue("misc/automaticloading", automaticloading);
    settings.setValue("ui/shownodearcs", shownodearcs);
    settings.setValue("network/trapcommandenabled", trapcommandenabled);
    settings.setValue("network/trapcommand", trapcommand.trimmed());
    settings.sync();

    // MIB paths go through the module layer: it enforces the collection-first
    // rule, writes one canonical spelling and re-indexes. Writing the array
    // here as well would be a second implementation of the same rule, which is
    // how "<prefix>/bin/../share/..." survived in the first place.
    s->MibModuleObj()->SetSearchPaths(mibpaths, recursivepaths);

    // Save MIB preload list
    QStringList preloads = s->MibModuleObj()->GetWantedModules();
    settings.remove("mibpreloads");
    settings.beginWriteArray("mibpreloads");
    for (int i = 0; i < preloads.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue("mib", preloads[i]);
    }
    settings.endArray();


    // Display changes need a tree rebuild; changing the command is live.
    if (s->MibLoaderObj()->ShowArcsEnabled() != shownodearcs)
    {
        s->MibLoaderObj()->SetShowArcs(shownodearcs);
        s->MainUI()->MIBTree->RefreshTree();
    }
    if (s->TrapObj())
        s->TrapObj()->ReloadNotificationHook();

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
        QMessageBox::warning(nullptr, tr("SnmpB warning"),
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

bool Preferences::MibPathsUsable() const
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
    // "Reset to default" for the Wanted MIB list: the first-run skeleton
    // from mibpreloads.h -- the same set a fresh install is seeded with.
    // This used to write the original application's 10-module list, which
    // every start-up re-wrote and thereby masked the skeleton everywhere.
    QSettings settings;
    WriteStringArray(settings, "mibpreloads", "mib",
                     SnmpBMibPreloads::Skeleton());

    // Settings only: the deferred load in Snmpb::BindToGUI recompiles the
    // whole preload set from this array after the window is shown. The
    // old synchronous Refresh() here compiled everything twice on first
    // start, the first time before the window existed.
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
        QMessageBox::critical(nullptr, tr("SnmpB error"),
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
        QMessageBox::critical(nullptr, tr("SnmpB error"),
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

bool Preferences::GetExpandTrapBinding()
{
    return expandtrapbinding;
}

bool Preferences::GetShowAgentName()
{
    return showagentname;
}

bool Preferences::GetShowNodeArcs()
{
    return shownodearcs;
}

bool Preferences::GetTrapCommandEnabled()
{
    return trapcommandenabled;
}

QString Preferences::GetTrapCommand()
{
    return trapcommand;
}

bool Preferences::GetEnableIPv4()
{
    return enableipv4;
}

bool Preferences::GetEnableIPv6()
{
    return enableipv6;
}

int Preferences::GetAutomaticLoading()
{
    return automaticloading;
}

int Preferences::GetTrapPort4()
{
    return trapport4;
}

int Preferences::GetTrapPort6()
{
    return trapport6;
}

QString Preferences::GetTrapBindAddress()
{
    return trapbindaddress;
}

bool Preferences::ShouldListenStdTrapPort4()
{
    if (!enableipv4 || trapport4 != STANDARD_TRAP_PORT)
        return false;
    if (trapbindaddress.isEmpty())
        return true;
    QHostAddress address;
    return address.setAddress(trapbindaddress) &&
           address.protocol() == QAbstractSocket::IPv4Protocol;
}

bool Preferences::ShouldListenStdTrapPort6()
{
    if (!enableipv6 || trapport6 != STANDARD_TRAP_PORT)
        return false;
    if (trapbindaddress.isEmpty())
        return true;
    QHostAddress address;
    return address.setAddress(trapbindaddress) &&
           address.protocol() == QAbstractSocket::IPv6Protocol;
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

PreferencesState Preferences::Snapshot() const
{
    PreferencesState state;
    state.trapport4 = trapport4;
    state.trapport6 = trapport6;
    state.trapbindaddress = trapbindaddress;
    state.enableipv4 = enableipv4;
    state.enableipv6 = enableipv6;
    state.expandtrapbinding = expandtrapbinding;
    state.showagentname = showagentname;
    state.shownodearcs = shownodearcs;
    state.recursivepaths = recursivepaths;
    state.trapcommandenabled = trapcommandenabled;
    state.trapcommand = trapcommand;
    state.automaticloading = automaticloading;
    return state;
}

void Preferences::Restore(const PreferencesState &state)
{
    trapport4 = state.trapport4;
    trapport6 = state.trapport6;
    trapbindaddress = state.trapbindaddress;
    enableipv4 = state.enableipv4;
    enableipv6 = state.enableipv6;
    expandtrapbinding = state.expandtrapbinding;
    showagentname = state.showagentname;
    shownodearcs = state.shownodearcs;
    recursivepaths = state.recursivepaths;
    trapcommandenabled = state.trapcommandenabled;
    trapcommand = state.trapcommand;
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

        p->ShowNodeArcs->setChecked(shownodearcs);
        if (automaticloading == 1) p->MibLoadingEnable->setChecked(true);
        else if (automaticloading == 2) p->MibLoadingEnablePrompt->setChecked(true);
        else if (automaticloading == 3) p->MibLoadingDisable->setChecked(true);
    }
    else
    if (item == modules)
    {
        p->PreferencesProps->setCurrentIndex(2);
        p->RecursivePaths->setChecked(recursivepaths);
        MibPathRefresh();
    }
    else
    if (item == traps)
    {
        p->PreferencesProps->setCurrentIndex(3);

        p->TrapPort->setValue(trapport4);
        p->TrapPort6->setValue(trapport6);
        const int bindIndex =
            p->TrapBindAddress->findData(trapbindaddress);
        p->TrapBindAddress->setCurrentIndex(bindIndex < 0 ? 0 : bindIndex);
        p->ExpandTrapBinding->setCheckState(expandtrapbinding==true?Qt::Checked:Qt::Unchecked);
        p->ShowAgentName->setCheckState(showagentname==true?Qt::Checked:Qt::Unchecked);
        p->TrapCommandEnabled->setChecked(trapcommandenabled);
        p->TrapCommand->setText(trapcommand);
    }
}

