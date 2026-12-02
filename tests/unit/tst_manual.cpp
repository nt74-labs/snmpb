// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The manual is a shipped artefact, so its invariants are tested like
// code. Broken cross-references, a topic missing from the contents page,
// or an F1 mapping pointing at a page that does not exist would all be
// invisible until a user pressed F1.

#include <QtTest>

#include <QFile>
#include <QLineEdit>
#include <QRegularExpression>
#include <QTextBrowser>
#include <QTextStream>
#include <QTreeWidget>

#include "manualhelp.h"

namespace
{
QString ReadTopic(const QString &topicId)
{
    QFile page(QStringLiteral(":/manual/%1.html").arg(topicId));
    const bool opened = page.open(QIODevice::ReadOnly);
    Q_UNUSED(opened);
    return QString::fromUtf8(page.readAll());
}

QStringList HrefsIn(const QString &html)
{
    QStringList hrefs;
    static const QRegularExpression re(
        QStringLiteral("href=\"([^\"]+)\""));
    auto it = re.globalMatch(html);
    while (it.hasNext())
        hrefs << it.next().captured(1);
    return hrefs;
}
} // namespace

class TestManual : public QObject
{
    Q_OBJECT

private slots:
    void everyRegisteredTopicShips();
    void everyTopicHasOneTitleAndAPurpose();
    void everyImageResolves();
    void everyLinkResolves();
    void contentsPageLinksEveryTopic();
    void focusMapTargetsShip();
    void focusResolutionWalksLeafFirst();
    void browserNavigatesAndSelects();
    void stylesheetAdaptsToThePalette();
    void noTopicHardCodesColours();

    // The full registry, for the tests that walk it.
    QStringList TopicIds() const
    {
        QStringList ids;
        ids << QStringLiteral("index");
        for (const auto &spec : HelpTopics::Registry())
            ids << spec.id;
        return ids;
    }
};

void TestManual::everyRegisteredTopicShips()
{
    for (const QString &id : TopicIds())
        QVERIFY2(QFile::exists(QStringLiteral(":/manual/%1.html").arg(id)),
                 qPrintable(QStringLiteral("missing topic: %1").arg(id)));
}

void TestManual::everyTopicHasOneTitleAndAPurpose()
{
    // ISO/IEC/IEEE 26514 topic template: the task-named title and the
    // purpose paragraph are what a reader arriving from F1 sees first.
    static const QRegularExpression h1(
        QStringLiteral("<h1>(.*?)</h1>"),
        QRegularExpression::DotMatchesEverythingOption);
    for (const QString &id : TopicIds())
    {
        const QString html = ReadTopic(id);
        qsizetype h1Count = 0;
        auto it = h1.globalMatch(html);
        while (it.hasNext())
        {
            it.next();
            ++h1Count;
        }
        QCOMPARE(h1Count, 1);
        QVERIFY2(html.contains(QStringLiteral("<p class=\"purpose\">")),
                 qPrintable(QStringLiteral("no purpose paragraph: %1").arg(id)));
        // The <title> carries the same words as the <h1>: the window
        // chrome and the page never disagree.
        const QRegularExpression title(
            QStringLiteral("<title>(.*?)</title>"));
        QCOMPARE(title.match(html).captured(1).simplified(),
                 h1.match(html).captured(1).simplified());
    }
}

void TestManual::everyImageResolves()
{
    // A missing screenshot renders as inline alt text: wrong alignment,
    // wrong language, and the reader never sees the picture. Both halves
    // shipped broken once -- the page existed in one locale's images
    // directory only, and the English qrc never listed the file.
    static const QRegularExpression re(
        QStringLiteral("<img[^>]+src=\"([^\"]+)\""));
    for (const QString &id : TopicIds())
    {
        const QString html = ReadTopic(id);
        auto it = re.globalMatch(html);
        while (it.hasNext())
        {
            const QString src = it.next().captured(1);
            QVERIFY2(QFile::exists(QStringLiteral(":/manual/%1").arg(src)),
                     qPrintable(QStringLiteral("missing image on %1: %2")
                                .arg(id, src)));
        }
    }
}

void TestManual::everyLinkResolves()
{
    for (const QString &id : TopicIds())
    {
        const QString html = ReadTopic(id);
        const QStringList hrefs = HrefsIn(html);
        QVERIFY2(!hrefs.isEmpty(),
                 qPrintable(QStringLiteral("no links on: %1").arg(id)));
        for (const QString &href : hrefs)
        {
            if (href.startsWith(QStringLiteral("http")) ||
                href.startsWith(QStringLiteral("mailto:")))
                continue;

            const QString page =
                href.section(QLatin1Char('#'), 0, 0);
            const QString anchor =
                href.section(QLatin1Char('#'), 1);
            QVERIFY2(QFile::exists(QStringLiteral(":/manual/%1").arg(page)),
                     qPrintable(QStringLiteral("broken link on %1: %2")
                                .arg(id, href)));
            if (!anchor.isEmpty())
            {
                const QString target = ReadTopic(
                    page.left(page.size() - 5));
                QVERIFY2(
                    target.contains(QStringLiteral("id=\"%1\"").arg(anchor)),
                    qPrintable(QStringLiteral("missing anchor on %1: %2")
                               .arg(page, anchor)));
            }
        }
    }
}

void TestManual::contentsPageLinksEveryTopic()
{
    const QStringList hrefs = HrefsIn(ReadTopic(QStringLiteral("index")));
    for (const auto &spec : HelpTopics::Registry())
        QVERIFY2(hrefs.contains(spec.id + QStringLiteral(".html")),
                 qPrintable(QStringLiteral("not linked from contents: %1")
                            .arg(spec.id)));
}

void TestManual::focusMapTargetsShip()
{
    // An F1 press that opens a page which does not exist is worse than no
    // mapping at all; the map is only allowed to name shipped pages.
    for (auto it = HelpTopics::FocusMap().constBegin();
         it != HelpTopics::FocusMap().constEnd(); ++it)
    {
        QVERIFY2(QFile::exists(
                     QStringLiteral(":/manual/%1.html").arg(it.value())),
                 qPrintable(QStringLiteral("focus map %1 -> missing %2")
                            .arg(it.key(), it.value())));
    }
}

void TestManual::focusResolutionWalksLeafFirst()
{
    // An inner panel outranks its tab: the query results live inside the
    // tree tab, and F1 there must open the results page, not the tree's.
    QDialog dialog;
    dialog.setObjectName(QStringLiteral("AgentProfile"));
    auto *field = new QLineEdit(&dialog);
    field->setObjectName(QStringLiteral("Address"));
    QCOMPARE(HelpTopics::TopicForWidget(field),
             QStringLiteral("profiles"));

    QWidget tab;
    tab.setObjectName(QStringLiteral("TreeTab"));
    auto *panel = new QWidget(&tab);
    panel->setObjectName(QStringLiteral("QueryLayout"));
    auto *leaf = new QLineEdit(panel);
    QCOMPARE(HelpTopics::TopicForWidget(leaf),
             QStringLiteral("tables-and-walks"));

    // Anything unmapped opens the contents page (empty id).
    QDialog stranger;
    stranger.setObjectName(QStringLiteral("SomethingElse"));
    QCOMPARE(HelpTopics::TopicForWidget(&stranger), QString());
}

void TestManual::browserNavigatesAndSelects()
{
    // The window itself: opening a topic selects it in the contents and
    // renders that page; a link navigation follows and the selection
    // tracks the page.
    ManualBrowser browser;
    browser.OpenTopic(QStringLiteral("profiles"));
    auto *contents = browser.findChild<QTreeWidget *>(
        QStringLiteral("ManualContents"));
    auto *page = browser.findChild<QTextBrowser *>(
        QStringLiteral("ManualPage"));
    QVERIFY(contents);
    QVERIFY(page);

    QCOMPARE(page->source().path(),
             HelpTopics::TopicUrl(QStringLiteral("profiles")).path());
    QCOMPARE(contents->currentItem()->data(0, Qt::UserRole)
                 .toString(), QStringLiteral("profiles"));
    QVERIFY2(page->toPlainText().contains(
                 QStringLiteral("Agent profiles")),
             "the profiles page is what is rendered");

    // A cross-reference link carries the reader to the target page and
    // the selection follows.
    page->setSource(HelpTopics::TopicUrl(QStringLiteral("usm")));
    QCOMPARE(contents->currentItem()->data(0, Qt::UserRole)
                 .toString(), QStringLiteral("usm"));
    QVERIFY2(page->toPlainText().contains(
                 QStringLiteral("USM")), "the usm page is what is rendered");
}

void TestManual::stylesheetAdaptsToThePalette()
{
    // ISO 9241-12: presentation adapts to the user's display settings. The
    // browser's page style therefore carries no fixed colour — every rule
    // is filled from the running palette at ApplyStyles time — and the
    // selectors the topics rely on all exist: the lede, the key-cap code
    // spans (text colour on a faint tint, never a role one theme renders
    // invisible), and underlined links.
    ManualBrowser browser;
    auto *page = browser.findChild<QTextBrowser *>(
        QStringLiteral("ManualPage"));
    QVERIFY(page);
    const QString css = page->document()->defaultStyleSheet();

    QVERIFY2(css.contains(QStringLiteral("p.purpose")), "lede rule");
    QVERIFY2(css.contains(QStringLiteral("font-style: italic")),
             "lede is italic, not colour-coded");
    QVERIFY2(css.contains(QStringLiteral("code")), "code rule");
    QVERIFY2(css.contains(QStringLiteral("background-color")),
             "key caps carry a tint so they read on both themes");
    QVERIFY2(css.contains(QStringLiteral("font-family")), "monospace keys");
    QVERIFY2(css.contains(QStringLiteral("font-size")), "keys step under body");
    QVERIFY2(css.contains(QStringLiteral("a {")), "link rule");
    QVERIFY2(css.contains(QStringLiteral("text-decoration: underline")),
             "link affordance does not depend on colour alone");
}

void TestManual::noTopicHardCodesColours()
{
    // A colour literal in a topic would freeze it to one theme (the defect
    // this suite exists to keep out): every colour decision belongs to the
    // browser's palette-derived stylesheet, never to the pages.
    static const QRegularExpression offender(
        QStringLiteral("<font\\b|\\bstyle=|\\bbgcolor=|\\bcolor="));
    for (const QString &id : TopicIds())
    {
        const QString html = ReadTopic(id);
        QVERIFY2(!offender.match(html).hasMatch(),
                 qPrintable(QStringLiteral("hard-coded colour on: %1")
                            .arg(id)));
    }
}

QTEST_MAIN(TestManual)
#include "tst_manual.moc"
