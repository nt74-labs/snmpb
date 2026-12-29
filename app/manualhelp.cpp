// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QSettings>
#include "manualhelp.h"

#include "detailstyle.h"
#include "windowpolicy.h"

#include <QApplication>
#include <QEvent>
#include <QFile>
#include <QFileInfo>
#include <QFrame>
#include <QFontDatabase>
#include <QHBoxLayout>
#include <QKeyEvent>
#include <QPalette>
#include <QPointer>
#include <QRegularExpression>
#include <QSplitter>
#include <QStyle>
#include <QTextBrowser>
#include <QTextDocument>
#include <QToolBar>
#include <QToolButton>
#include <QTreeWidget>
#include <QVBoxLayout>

namespace HelpTopics
{
namespace
{
// Reading order per ISO/IEC/IEEE 26514: getting started, how to,
// reference, troubleshooting, terminology. One topic per task; the
// contents page (:index.html) is the tree root, not a registry entry.
const QVector<TopicSpec> kRegistry = {
    { "first-get",         QT_TRANSLATE_NOOP("HelpTopics", "Getting started") },
    { "mib-explorer",      QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "profiles",          QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "usm",               QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "tables-and-walks",  QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "varbinds",          QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "mib-library",       QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "mib-editor",        QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "traps",             QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "notifications",     QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "discovery",         QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "agent-simulator",   QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "watches",           QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "bookmarks",         QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "preferences",       QT_TRANSLATE_NOOP("HelpTopics", "How to") },
    { "cli",               "Reference" },
    { "networking",        QT_TRANSLATE_NOOP("HelpTopics", "Reference") },
    { "files",             QT_TRANSLATE_NOOP("HelpTopics", "Reference") },
    { "credentials",       QT_TRANSLATE_NOOP("HelpTopics", "Reference") },
    { "shortcuts",         QT_TRANSLATE_NOOP("HelpTopics", "Reference") },
    { "troubleshooting",   QT_TRANSLATE_NOOP("HelpTopics", "Troubleshooting") },
    { "glossary",          QT_TRANSLATE_NOOP("HelpTopics", "Terminology") },
};

// Widget objectName -> topic. Keys are dialog top-levels (the .ui root or
// the setObjectName of a programmatic dialog), main-window tab pages, and
// inner panels that need their own page. Leaf-first resolution makes an
// inner panel outrank its tab automatically.
const QHash<QString, QString> kFocusMap = {
    // Dialogs
    { "AgentProfile",      "profiles" },
    { "USMProfile",        "usm" },
    { "Preferences",       "preferences" },
    { "FindDialog",        "mib-editor" },
    { "ReplaceDialog",     "mib-editor" },
    { "GotoLineDialog",    "mib-editor" },
    { "MibEditorWindow",   "mib-editor" },
    { "Varbinds",          "varbinds" },
    { "AgentSimulatorDialog", "agent-simulator" },
    { "TrapSenderDialog",  "traps" },
    { "SnapshotCompareDialog", "tables-and-walks" },
    { "SelectInstanceDialog", "tables-and-walks" },
    { "TypeInstanceDialog",   "tables-and-walks" },
    { "MibImportDialog",   "mib-library" },
    { "MibImportReport",   "mib-library" },
    { "MibLibrary",        "mib-library" },
    { "MibLibraryTree",    "mib-library" },
    { "MibSummaryDialog",  "mib-library" },
    { "MibSelection",      "varbinds" },
    { "QueryDetailDialog", "tables-and-walks" },
    { "BookmarkDialog",    "bookmarks" },
    { "ManageDialog",      "bookmarks" },
    { "PollDialog",        "watches" },
    { "WatchPanel",        "watches" },
    { "PollPanel",         "watches" },
    // Main-window tabs
    { "TreeTab",           "mib-explorer" },
    { "MibExplorerDock",   "mib-explorer" },
    { "EditorTab",         "mib-editor" },
    { "DiscoveryTab",      "discovery" },
    { "TrapsTab",          "traps" },
    { "LogTab",            "troubleshooting" },
    // Inner panels with their own page
    { "NotificationHook",  "notifications" },
    { "QueryLayout",       "tables-and-walks" },
};

// The single manual window; a second F1 raises the first one.
QPointer<ManualBrowser> s_browser;

// The manual follows the interface language. The localized topic page is
// used when the build embedded one (app/manual/l10n/<locale>/, generated
// by tools/translate-manual.py); English is the fallback for pages or
// whole locales that do not exist. Same precedence as main.cpp: the
// stored Settings -> Language choice wins, SNMPB_LANG is the override.
QString TopicResource(const QString &topicId)
{
    QSettings settings;
    QString lang = settings.value("app/language").toString();
    if (lang.isEmpty())
        lang = QString::fromLocal8Bit(qgetenv("SNMPB_LANG"));
    if (!lang.isEmpty())
    {
        const QString localized =
            QStringLiteral(":/manual/%1/%2.html").arg(lang, topicId);
        if (QFile::exists(localized))
            return localized;
    }
    return QStringLiteral(":/manual/%1.html").arg(topicId);
}

// The <h1> of a topic page, entity-decoded. One source of truth: the title
// shown in the contents tree is the title the page itself carries.
QString TopicTitle(const QString &topicId)
{
    QFile page(TopicResource(topicId));
    if (!page.open(QIODevice::ReadOnly))
        return topicId;

    static const QRegularExpression h1(
        QStringLiteral("<h1>(.*?)</h1>"),
        QRegularExpression::DotMatchesEverythingOption);
    const QString html = QString::fromUtf8(page.readAll());
    const QRegularExpressionMatch m = h1.match(html);
    if (!m.hasMatch())
        return topicId;

    QString title = m.captured(1).simplified();
    title.replace(QLatin1String("&amp;"), QLatin1String("&"));
    return title;
}

void SelectInContents(QTreeWidgetItem *root, const QString &topicId)
{
    for (int i = 0; i < root->childCount(); ++i)
    {
        QTreeWidgetItem *item = root->child(i);
        if (item->data(0, Qt::UserRole).toString() == topicId)
        {
            root->treeWidget()->setCurrentItem(item);
            return;
        }
        SelectInContents(item, topicId);
    }
}
} // namespace

const QVector<TopicSpec> &Registry()
{
    return kRegistry;
}

const QHash<QString, QString> &FocusMap()
{
    return kFocusMap;
}

QUrl TopicUrl(const QString &topicId)
{
    if (topicId.isEmpty())
        return QUrl(TopicResource(QStringLiteral("index"))
                        .prepend(QStringLiteral("qrc")));
    // TopicResource is a resource path (":/manual/..."); the scheme
    // prefix attaches without a second colon.
    return QUrl(TopicResource(topicId).prepend(QStringLiteral("qrc")));
}

QString TopicForWidget(QWidget *widget)
{
    for (const QWidget *w = widget; w; w = w->parentWidget())
    {
        const QString name = w->objectName();
        if (kFocusMap.contains(name))
            return kFocusMap.value(name);
    }
    return QString();
}

void ShowManual(const QString &topicId)
{
    if (!s_browser)
        s_browser = new ManualBrowser(QApplication::activeWindow());

    s_browser->OpenTopic(topicId);
    WindowPolicy::RaiseAndFocus(s_browser);
}
} // namespace HelpTopics

bool HelpBroker::eventFilter(QObject *watched, QEvent *event)
{
    if (event->type() == QEvent::KeyPress)
    {
        auto *key = static_cast<QKeyEvent *>(event);
        if (key->key() == Qt::Key_F1 || key->key() == Qt::Key_Help)
        {
            const QString topic = HelpTopics::TopicForWidget(
                QApplication::focusWidget());
            HelpTopics::ShowManual(topic);
            return true;
        }
    }
    return QObject::eventFilter(watched, event);
}

void HelpBroker::Install()
{
    qApp->installEventFilter(new HelpBroker(qApp));
}

ManualBrowser::ManualBrowser(QWidget *parent)
    : QDialog(parent)
{
    setObjectName(QStringLiteral("ManualBrowser"));
    setWindowTitle(tr("SnmpB Manual"));
    setAttribute(Qt::WA_DeleteOnClose);
    WindowPolicy::MakeTool(this);
    setSizeGripEnabled(true);
    resize(860, 620);

    contents_ = new QTreeWidget(this);
    contents_->setObjectName(QStringLiteral("ManualContents"));
    contents_->setFrameShape(QFrame::NoFrame);
    contents_->setHeaderHidden(true);
    contents_->setRootIsDecorated(true);

    page_ = new QTextBrowser(this);
    page_->setObjectName(QStringLiteral("ManualPage"));
    page_->setOpenExternalLinks(false);
    page_->setFrameShape(QFrame::NoFrame);

    auto *back = new QToolButton(this);
    back->setObjectName(QStringLiteral("ManualBack"));
    back->setText(tr("Back"));
    back->setIcon(style()->standardIcon(QStyle::SP_ArrowBack));
    back->setToolButtonStyle(Qt::ToolButtonTextBesideIcon);
    // The small-control font the style hands a tool button would make the
    // bar a size nobody else in the window uses; the manual is one document,
    // so its chrome carries the application font.
    back->setFont(font());
    back->setToolTip(tr("Go back one page"));
    connect(back, &QToolButton::clicked, page_, &QTextBrowser::backward);
    connect(page_, &QTextBrowser::backwardAvailable, back, &QToolButton::setEnabled);

    auto *forward = new QToolButton(this);
    forward->setObjectName(QStringLiteral("ManualForward"));
    forward->setText(tr("Forward"));
    forward->setIcon(style()->standardIcon(QStyle::SP_ArrowForward));
    forward->setToolButtonStyle(Qt::ToolButtonTextBesideIcon);
    forward->setFont(font());
    forward->setToolTip(tr("Go forward one page"));
    connect(forward, &QToolButton::clicked, page_, &QTextBrowser::forward);
    connect(page_, &QTextBrowser::forwardAvailable, forward, &QToolButton::setEnabled);

    auto *bar = new QWidget(this);
    bar->setObjectName(QStringLiteral("ManualBar"));
    // Without a vertical constraint the dialog's layout would share the
    // height between the bar and the page; the bar keeps its natural
    // height and the page takes the rest.
    bar->setSizePolicy(QSizePolicy::Preferred, QSizePolicy::Fixed);
    auto *barLayout = new QHBoxLayout(bar);
    // Generous left/right breathing room: a button's text must never touch
    // the window edge (ISO 9241-112 affordance).
    barLayout->setContentsMargins(8, 4, 8, 4);
    barLayout->setSpacing(4);
    barLayout->addWidget(back);
    barLayout->addWidget(forward);
    barLayout->addStretch(1);

    auto *split = new QSplitter(Qt::Horizontal, this);
    split->setObjectName(QStringLiteral("ManualSplit"));
    split->addWidget(contents_);
    split->addWidget(page_);
    split->setStretchFactor(0, 0);
    split->setStretchFactor(1, 1);

    auto *layout = new QVBoxLayout(this);
    layout->setContentsMargins(0, 0, 0, 0);
    layout->setSpacing(0);
    layout->addWidget(bar);
    layout->addWidget(split);

    // Navigating by link updates the selection; picking from the contents
    // updates the page. The guard keeps the two from feeding each other.
    connect(contents_, &QTreeWidget::currentItemChanged, this,
            [this](QTreeWidgetItem *current, QTreeWidgetItem *)
            {
                if (!current)
                    return;
                const QString id = current->data(0, Qt::UserRole).toString();
                if (!id.isEmpty() &&
                    QFileInfo(page_->source().path()).baseName() != id)
                    page_->setSource(HelpTopics::TopicUrl(id));
            });
    connect(page_, &QTextBrowser::sourceChanged, this, [this](const QUrl &src)
            {
                const QString id = QFileInfo(src.path()).baseName();
                if (!id.isEmpty())
                    HelpTopics::SelectInContents(contents_->invisibleRootItem(), id);
            });

    BuildContents();
    ApplyStyles();
}

void ManualBrowser::BuildContents()
{
    // Groups in registry order; "index" (the contents page itself) is the
    // first entry so every page is reachable from the tree.
    auto *home = new QTreeWidgetItem(contents_);
    home->setText(0, tr("Contents"));
    home->setData(0, Qt::UserRole, QStringLiteral("index"));

    const QVector<HelpTopics::TopicSpec> &registry = HelpTopics::Registry();
    QString lastGroup;
    QTreeWidgetItem *groupItem = nullptr;
    for (const HelpTopics::TopicSpec &spec : registry)
    {
        if (!lastGroup.isEmpty() && spec.group != lastGroup)
            groupItem = nullptr;
        lastGroup = spec.group;
        if (!groupItem)
        {
            groupItem = new QTreeWidgetItem(contents_);
            // The NOOP marks the strings as HelpTopics; tr() here would
            // look under ManualBrowser and miss the catalog entries.
            groupItem->setText(0, QCoreApplication::translate(
                "HelpTopics", spec.group));
        }
        auto *topic = new QTreeWidgetItem(groupItem);
        topic->setText(0, HelpTopics::TopicTitle(spec.id));
        topic->setData(0, Qt::UserRole, spec.id);
        topic->setFlags(topic->flags() | Qt::ItemIsSelectable);
    }
    contents_->expandAll();
}

void ManualBrowser::OpenTopic(const QString &topicId)
{
    HelpTopics::SelectInContents(contents_->invisibleRootItem(), topicId);
    page_->setSource(HelpTopics::TopicUrl(topicId));
}

void ManualBrowser::changeEvent(QEvent *event)
{
    if (event->type() == QEvent::PaletteChange)
        ApplyStyles();
    QDialog::changeEvent(event);
}

void ManualBrowser::ApplyStyles()
{
    // Colour follows the running palette; no literal in it is fixed, and no
    // selector borrows a role that one theme renders invisible. The roles,
    // deliberately (ISO 9241-12: presentation adapts to the user's display
    // settings):
    //
    //   purpose — the shared label ink (DetailStyle::Muted, pinned at WCAG
    //             AA for both themes by tst_detailstyle), italic to mark it
    //             as a lede rather than body text;
    //   code    — the normal text colour on a faint tint of the base, so a
    //             key or a quoted message reads as a key cap in a light and
    //             a dark theme alike, at one step under the body size so a
    //             long key stays inside its table column;
    //   links   — the palette's Link colour, underlined so the affordance
    //             never depends on colour alone.
    const QPalette &pal = palette();
    const qreal body =
        page_->document()->defaultFont().pointSizeF() > 0
            ? page_->document()->defaultFont().pointSizeF()
            : qreal(10);
    page_->document()->setDefaultStyleSheet(
        QStringLiteral(
            "p.purpose { color: %1; font-style: italic; }\n"
            "code { color: %2; background-color: %3; "
            "font-family: '%4'; font-size: %5pt; }\n"
            "a { color: %6; text-decoration: underline; }\n")
            .arg(DetailStyle::Rgba(DetailStyle::Muted(pal)))
            .arg(DetailStyle::Rgba(pal.color(QPalette::Text)))
            .arg(DetailStyle::Rgba(DetailStyle::Blend(
                pal.color(QPalette::Base), pal.color(QPalette::Text), 0.12)))
            .arg(QFontDatabase::systemFont(QFontDatabase::FixedFont).family())
            .arg(QString::number(body * 0.88, 'f', 1))
            .arg(DetailStyle::Rgba(pal.color(QPalette::Link))));
}
