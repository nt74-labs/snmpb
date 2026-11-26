// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MANUALHELP_H
#define MANUALHELP_H

#include <QDialog>
#include <QHash>
#include <QUrl>
#include <QVector>

class QEvent;
class QString;
class QTextBrowser;
class QTreeWidget;
class QWidget;

// The built-in manual (ADR 0009). Topics are semantic HTML under
// :/manual/, ordered per ISO/IEC/IEEE 26514 (getting started, how to,
// reference, troubleshooting, terminology), one topic per task.
namespace HelpTopics
{
    // The id every shipped topic, in reading order within its section of
    // the contents. "index" is the contents page itself and lives outside
    // the registry. Keeping the order here means the browser contents tree
    // and the topic set cannot drift apart — tst_manual cross-checks
    // registry, files and the links on the contents page.
    struct TopicSpec
    {
        const char *id;
        const char *group;
    };
    const QVector<TopicSpec> &Registry();

    // The F1 map: widget objectName (dialog top-level, tab page, or an
    // inner panel) -> topic id. Resolution walks the focus path leaf-first,
    // so an inner panel outranks its tab. Unlisted widgets open the
    // contents page.
    const QHash<QString, QString> &FocusMap();

    // URL of a topic inside the resource system.
    QUrl TopicUrl(const QString &topicId);

    // Topic for the widget the user is on: walks the focus path from the
    // leaf up and returns the id of the first named widget in the map.
    // Empty means "no specific topic" -> the contents page.
    QString TopicForWidget(QWidget *widget);

    // Shows (or raises) the manual window at @p topicId. The browser is a
    // single non-modal instance parented to the active window.
    void ShowManual(const QString &topicId);
}

// Application-level F1 interception (ADR 0009): resolves the focused
// widget to its topic and opens the manual there. Installed on qApp.
class HelpBroker : public QObject
{
    Q_OBJECT

public:
    explicit HelpBroker(QObject *parent = nullptr) : QObject(parent) {}

    static void Install();

protected:
    bool eventFilter(QObject *watched, QEvent *event) override;
};

// The manual window: contents tree on the left, the rendered topic on the
// right, with back/forward through the link history.
class ManualBrowser : public QDialog
{
    Q_OBJECT

public:
    explicit ManualBrowser(QWidget *parent = nullptr);

    // Navigates to a topic id and selects it in the contents.
    void OpenTopic(const QString &topicId);

protected:
    void changeEvent(QEvent *event) override;

private:
    void BuildContents();
    void ApplyStyles();

    QTreeWidget *contents_;
    QTextBrowser *page_;
};

#endif // MANUALHELP_H
