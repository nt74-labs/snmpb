// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "pollpanel.h"

#include <QBrush>
#include <QCheckBox>
#include <QDateTime>
#include <QFileDialog>
#include <QFileInfo>
#include <QFormLayout>
#include <QHash>
#include <QHeaderView>
#include <QLabel>
#include <QListWidget>
#include <QMessageBox>
#include <QPixmap>
#include <QComboBox>
#include <QRegularExpression>
#include <QRegularExpressionValidator>
#include <QSettings>
#include <QShortcut>
#include <QShowEvent>
#include <QSpinBox>
#include <QSplitter>
#include <QTableWidget>
#include <QTimer>
#include <QTreeWidget>
#include <QVBoxLayout>

#include "agent.h"
#include "agentprofile.h"
#include "detailstyle.h"
#include "apppaths.h"
#include "mibbackend.h"
#include "export.h"
#include "snmpb.h"
#include "uimetrics.h"

// ---------------------------------------------------------------------------
// The Create / Edit Poll dialog
//
// One dialog serves both: a poll is small enough that "edit" is the same
// form with the values filled in. The form is the one the reference browser
// taught us to adopt: name, interval, agents, variables — plus a start
// check, because a monitor that is created but never enabled is a trap for
// the user who wonders why the chart stays empty.
//
// The dialog edits a copy; the panel publishes on accept only (dialogdraft
// rule, satisfied here by construction).
// ---------------------------------------------------------------------------

namespace
{

// The label a human reads for a series: the MIB name with instance when the
// loaded modules resolve the OID, the raw OID otherwise. Resolved when
// asked, so a series labelled while the MIBs were still loading gets its
// name as soon as the modules are in — the same rule the watch list
// follows.
QString SeriesLabel(const PollSeries &series)
{
    const QString object = MibLabelForOid(series.oid);
    return object.isEmpty() ? series.oid : object;
}

// Series label plus the agent when the poll spans more than one: a chart
// with two agents must not draw two identical legends.
QString SeriesLegend(const PollSeries &series, int series_count)
{
    QString label = SeriesLabel(series);
    if (series_count > 1 && !series.profile.isEmpty())
        label += QStringLiteral(" — ") + series.profile;
    return label;
}

bool NumericBaseType(MibBaseType type)
{
    switch (type) {
    case MibBaseType::Integer32:
    case MibBaseType::Enum:
    case MibBaseType::Unsigned32:
    case MibBaseType::Unsigned64:
        return true;
    default:
        return false;
    }
}

QString TypeLabel(const MibTypeInfo *type)
{
    if (!type)
        return QString();
    if (!type->Name().isEmpty())
        return type->Name();

    switch (type->BaseType()) {
    case MibBaseType::OctetString:
        return QStringLiteral("OCTET STRING");
    case MibBaseType::ObjectIdentifier:
        return QStringLiteral("OBJECT IDENTIFIER");
    case MibBaseType::Bits:
        return QStringLiteral("BITS");
    default:
        return QString();
    }
}

class PollDialog : public QDialog
{
public:
    // `currentOid` is the address bar's OID at the moment the dialog was
    // opened: the "Add Current" button takes it as its candidate.
    // `existingForValidation` is the poll list with the poll being edited
    // already removed, so a name check cannot count a poll as its own
    // duplicate.
    PollDialog(const Poll &initial, const QStringList &profiles,
               const QString &currentOid,
               const QVector<Poll> &existingForValidation,
               bool editMode, QWidget *parent)
        : QDialog(parent)
        , m_existing(existingForValidation)
    {
        // Named for the F1 focus map; a programmatic dialog has no .ui
        // objectName.
        setObjectName(QLatin1String("PollDialog"));
        setWindowTitle(editMode ? QObject::tr("Edit Poll")
                                : QObject::tr("Create Poll"));
        setModal(true);

        m_name = new QLineEdit(initial.name, this);
        m_name->setAccessibleName(QObject::tr("Poll name"));

        m_interval = new QSpinBox(this);
        m_interval->setRange(1, 3600);
        m_interval->setSuffix(QStringLiteral(" s"));
        m_interval->setValue(initial.intervalSec);
        m_interval->setAccessibleName(QObject::tr("Poll interval in seconds"));

        m_agents = new QListWidget(this);
        m_agents->setSelectionMode(QAbstractItemView::MultiSelection);
        m_agents->setAccessibleName(QObject::tr("Agents to poll"));
        m_agents->addItems(profiles);
        // The lists are the dialog's main content: without a floor the
        // layout minimum collapses to a sliver and the dialog opens
        // unusably narrow. The floor is in font
        // units so a raised system font widens the dialog with it.
        const QFontMetrics fm(font());
        const int list_min_w = fm.horizontalAdvance(
            QStringLiteral("agent-with-long-name-xx")) + 24;
        const int list_min_h = 8 * (fm.height() + 4);
        m_agents->setMinimumSize(list_min_w, list_min_h);
        for (const PollSeries &series : initial.series)
        {
            QListWidgetItem *item =
                m_agents->findItems(series.profile, Qt::MatchExactly).value(0);
            if (item)
                item->setSelected(true);
        }

        m_variables = new QListWidget(this);
        m_variables->setSelectionMode(QAbstractItemView::ExtendedSelection);
        m_variables->setAccessibleName(QObject::tr("Variables to poll"));
        m_variables->setMinimumSize(list_min_w, list_min_h);
        for (const PollSeries &series : initial.series)
        {
            if (m_variables->findItems(series.oid, Qt::MatchExactly).isEmpty())
                m_variables->addItem(series.oid);
        }

        m_oid = new QLineEdit(currentOid, this);
        m_oid->setPlaceholderText(QObject::tr("1.3.6.1.2.1.1.3.0"));
        m_oid->setAccessibleName(QObject::tr("Object identifier to add"));
        // Same dotted-numeric rule the request path enforces.
        m_oid->setValidator(new QRegularExpressionValidator(
            QRegularExpression(QStringLiteral("^\\d*(\\.\\d*)*$")), m_oid));
        // A dotted OID with room to read it, not one character per click.
        m_oid->setMinimumWidth(fm.horizontalAdvance(
            QStringLiteral("1.3.6.1.2.1.2.2.1.10.2")) + 24);

        m_add = new QPushButton(QObject::tr("&Add"), this);
        m_addCurrent = new QPushButton(QObject::tr("Add &Current"), this);
        m_addCurrent->setToolTip(QObject::tr(
            "Add the OID the address bar currently shows"));
        m_addCurrent->setEnabled(!currentOid.trimmed().isEmpty());
        m_removeVar = new QPushButton(QObject::tr("&Remove"), this);
        m_removeVar->setEnabled(false);

        m_start = new QCheckBox(QObject::tr("Start immediately"), this);
        m_start->setChecked(initial.running);

        m_status = new QLabel(this);
        m_status->setTextFormat(Qt::PlainText);
        m_status->setWordWrap(true);
        m_status->hide();

        auto *buttons = new QDialogButtonBox(
            QDialogButtonBox::Ok | QDialogButtonBox::Cancel, this);
        buttons->button(QDialogButtonBox::Ok)->setText(QObject::tr("Save"));
        connect(buttons, &QDialogButtonBox::accepted, this, &QDialog::accept);
        connect(buttons, &QDialogButtonBox::rejected, this, &QDialog::reject);

        auto *var_buttons = new QHBoxLayout;
        var_buttons->addWidget(m_oid, 1);
        var_buttons->addWidget(m_add);
        var_buttons->addWidget(m_addCurrent);
        var_buttons->addWidget(m_removeVar);

        auto *form = new QFormLayout;
        form->addRow(QObject::tr("&Name"), m_name);
        form->addRow(QObject::tr("Inter&val"), m_interval);
        form->addRow(QObject::tr("&Agents"), m_agents);
        form->addRow(QObject::tr("&Variables"), m_variables);
        form->addRow(QString(), var_buttons);
        form->addRow(QString(), m_start);

        auto *layout = new QVBoxLayout(this);
        layout->addLayout(form);
        layout->addWidget(m_status);
        layout->addWidget(buttons);

        UiMetrics::TuneDialog(this);

        connect(m_add, &QPushButton::clicked, this, [this] {
            addVariable(m_oid->text());
        });
        connect(m_addCurrent, &QPushButton::clicked, this, [this, currentOid] {
            addVariable(currentOid);
        });
        connect(m_removeVar, &QPushButton::clicked, this, [this] {
            const QList<QListWidgetItem *> selected =
                m_variables->selectedItems();
            for (QListWidgetItem *item : selected)
                delete item;
        });
        connect(m_variables, &QListWidget::itemSelectionChanged, this, [this] {
            m_removeVar->setEnabled(
                !m_variables->selectedItems().isEmpty());
        });
    }

    // The poll the form describes, with one series per (agent, variable)
    // cross product. Invalid forms are refused at accept() with the same
    // sentence the store would give, so nothing invalid is ever published.
    Poll poll() const
    {
        Poll out;
        out.name = m_name->text().trimmed();
        out.intervalSec = m_interval->value();
        out.running = m_start->isChecked();

        QStringList oids;
        for (int row = 0; row < m_variables->count(); row++)
            oids << m_variables->item(row)->text().trimmed();

        QStringList agents;
        for (QListWidgetItem *item : m_agents->selectedItems())
            agents << item->text();

        for (const QString &agent : agents)
        {
            for (const QString &oid : oids)
            {
                PollSeries series;
                series.profile = agent;
                series.oid = oid;
                out.series.append(series);
            }
        }

        return out;
    }

    bool startImmediately() const { return m_start->isChecked(); }

protected:
    void accept() override
    {
        const Poll candidate = poll();
        const QString error = PollStore::validate(candidate, m_existing);
        if (!error.isEmpty())
        {
            // Inline, in place: the user keeps typing, nothing is lost.
            m_status->setText(error);
            m_status->show();
            return;
        }

        // A MIB that is loaded tells us the syntax before the first tick;
        // unknown/unloaded OIDs still get the runtime message in refreshPoll().
        for (const PollSeries &series : candidate.series)
        {
            const MibNodeInfo *node = MibNodeForOid(series.oid);
            const MibTypeInfo *type = node ? node->Type() : nullptr;
            if (!type)
                continue;

            const MibBaseType base = type->BaseType();
            if (base == MibBaseType::Unknown || NumericBaseType(base))
                continue;

            const QString label = MibLabelForOid(series.oid);
            m_status->setText(QObject::tr(
                "%1 is not numeric (%2). Polls can chart counters, gauges, "
                "integers and time ticks.")
                .arg(label.isEmpty() ? series.oid : label, TypeLabel(type)));
            m_status->show();
            return;
        }

        QDialog::accept();
    }

private:
    void addVariable(const QString &text)
    {
        const QString oid = text.trimmed();
        if (oid.isEmpty())
        {
            m_status->setText(QObject::tr(
                "The OID field is empty. Type an OID or select an object "
                "in the MIB tree first."));
            m_status->show();
            return;
        }
        if (!m_variables->findItems(oid, Qt::MatchExactly).isEmpty())
        {
            m_status->setText(QObject::tr(
                "%1 is already in the variable list.").arg(oid));
            m_status->show();
            return;
        }
        m_variables->addItem(oid);
        m_oid->clear();
        m_status->hide();
    }

    QLineEdit *m_name;
    QSpinBox *m_interval;
    QListWidget *m_agents;
    QListWidget *m_variables;
    QLineEdit *m_oid;
    QPushButton *m_add;
    QPushButton *m_addCurrent;
    QPushButton *m_removeVar;
    QCheckBox *m_start;
    QLabel *m_status;
    QVector<Poll> m_existing;
};

} // namespace

// ---------------------------------------------------------------------------
// PollPanel
// ---------------------------------------------------------------------------

PollPanel::PollPanel(Snmpb *snmpb, QWidget *parent)
    : QWidget(parent)
    , s(snmpb)
{
    // Named for the F1 focus map; a programmatic pane has no .ui
    // objectName.
    setObjectName(QLatin1String("PollPanel"));
    m_new = new QPushButton(tr("&New…"), this);
    m_new->setToolTip(tr("Create a new poll"));
    m_edit = new QPushButton(tr("&Edit…"), this);
    m_edit->setToolTip(tr("Edit the selected poll"));
    m_startstop = new QPushButton(tr("&Start"), this);
    m_startstop->setToolTip(tr("Run or pause the selected poll"));
    m_remove = new QPushButton(tr("&Remove"), this);
    m_remove->setToolTip(tr("Delete the selected poll (Delete)"));
    m_export = new QPushButton(tr("&Export…"), this);
    m_export->setToolTip(tr("Write the selected poll's samples to a CSV "
                            "file"));
    m_export_graph = new QPushButton(tr("Export PNG…"), this);
    m_export_graph->setToolTip(tr("Write the selected poll's graph to a PNG "
                                  "image"));
    m_mode = new QComboBox(this);
    m_mode->addItem(tr("Values"), int(PollTransform::Values));
    m_mode->addItem(tr("Delta"), int(PollTransform::Delta));
    m_mode->addItem(tr("Rate / s"), int(PollTransform::RatePerSecond));
    m_mode->setToolTip(tr("How the chart converts samples"));
    m_mode->setAccessibleName(tr("Graph mode"));

    m_list = new QTreeWidget(this);
    m_list->setColumnCount(4);
    m_list->setHeaderLabels({tr("Name"), tr("Status"), tr("Interval"),
                             tr("Series")});
    m_list->setRootIsDecorated(false);
    m_list->setSelectionBehavior(QAbstractItemView::SelectRows);
    m_list->setSelectionMode(QAbstractItemView::SingleSelection);
    m_list->setAllColumnsShowFocus(true);
    m_list->setFrameShape(QFrame::NoFrame);
    m_list->setAccessibleName(tr("Polls"));
    m_list->header()->setStretchLastSection(false);
    m_list->header()->setSectionResizeMode(0, QHeaderView::Stretch);
    m_list->header()->setSectionResizeMode(1, QHeaderView::ResizeToContents);
    m_list->header()->setSectionResizeMode(2, QHeaderView::ResizeToContents);
    m_list->header()->setSectionResizeMode(3, QHeaderView::ResizeToContents);

    m_chart = new TimeSeriesChart(this);

    m_stats = new QTableWidget(this);
    m_stats->setColumnCount(5);
    m_stats->setHorizontalHeaderLabels({tr("Series"), tr("Current"),
                                        tr("Min"), tr("Average"), tr("Max")});
    m_stats->verticalHeader()->setVisible(false);
    m_stats->setSelectionBehavior(QAbstractItemView::SelectRows);
    m_stats->setEditTriggers(QAbstractItemView::NoEditTriggers);
    m_stats->setFrameShape(QFrame::NoFrame);
    m_stats->setShowGrid(false);
    m_stats->setAlternatingRowColors(true);
    QPalette banded = m_stats->palette();
    banded.setColor(QPalette::AlternateBase,
                    DetailStyle::Blend(
                        m_stats->palette().color(QPalette::Active, QPalette::Base),
                        DetailStyle::Text(m_stats->palette()), 0.05));
    m_stats->setPalette(banded);
    m_stats->setAccessibleName(tr("Poll statistics"));
    m_stats->horizontalHeader()->setStretchLastSection(false);
    m_stats->horizontalHeader()->setSectionResizeMode(0, QHeaderView::Stretch);
    for (int col = 1; col < 5; col++)
        m_stats->horizontalHeader()->setSectionResizeMode(
            col, QHeaderView::ResizeToContents);

    QFont small = font();
    if (small.pointSizeF() > 0)
        small.setPointSizeF(small.pointSizeF() * 0.9);

    m_status = new QLabel(this);
    m_status->setTextFormat(Qt::PlainText);
    m_status->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_status->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Fixed);
    m_status->setFont(small);

    auto *buttons = new QHBoxLayout;
    buttons->setContentsMargins(0, 0, 0, 0);
    buttons->setSpacing(UiMetrics::ControlSpacing());
    buttons->addWidget(m_new);
    buttons->addWidget(m_edit);
    buttons->addWidget(m_startstop);
    buttons->addWidget(m_remove);
    buttons->addWidget(m_export);
    buttons->addWidget(m_export_graph);
    buttons->addWidget(m_mode);
    buttons->addStretch(1);

    auto *detail = new QSplitter(Qt::Vertical, this);
    detail->addWidget(m_chart);
    detail->addWidget(m_stats);
    detail->setStretchFactor(0, 3);
    detail->setStretchFactor(1, 1);

    auto *side = new QVBoxLayout;
    side->setContentsMargins(0, 0, 0, 0);
    side->setSpacing(UiMetrics::ControlSpacing());
    side->addLayout(buttons);
    side->addWidget(m_list, 1);

    auto *list_page = new QWidget(this);
    list_page->setLayout(side);

    auto *split = new QSplitter(Qt::Horizontal, this);
    split->addWidget(list_page);
    split->addWidget(detail);
    split->setStretchFactor(0, 1);
    split->setStretchFactor(1, 3);

    auto *layout = new QVBoxLayout(this);
    UiMetrics::ApplyPageLayout(layout);
    layout->addWidget(split, 1);
    layout->addWidget(m_status);

    connect(m_new, &QPushButton::clicked, this, &PollPanel::createPoll);
    connect(m_edit, &QPushButton::clicked, this, &PollPanel::editSelected);
    connect(m_startstop, &QPushButton::clicked, this,
            &PollPanel::toggleRunning);
    connect(m_remove, &QPushButton::clicked, this, &PollPanel::removeSelected);
    connect(m_export, &QPushButton::clicked, this, &PollPanel::exportSelected);
    connect(m_export_graph, &QPushButton::clicked, this,
            &PollPanel::exportGraph);
    connect(m_mode, QOverload<int>::of(&QComboBox::currentIndexChanged),
            this, &PollPanel::updateDetails);

    connect(m_list, &QTreeWidget::itemSelectionChanged, this,
            &PollPanel::selectionChanged);

    // Delete removes the selected poll, scoped to this panel.
    auto *remove_shortcut = new QShortcut(QKeySequence(Qt::Key_Delete), this);
    remove_shortcut->setContext(Qt::WidgetWithChildrenShortcut);
    connect(remove_shortcut, &QShortcut::activated, this,
            &PollPanel::removeSelected);

    // One heartbeat, one place: every second the panel asks each running
    // poll whether its interval is due. This keeps a 1 s poll honest without
    // one QTimer per poll, and paused polls cost nothing.
    m_heartbeat = new QTimer(this);
    m_heartbeat->setInterval(1000);
    connect(m_heartbeat, &QTimer::timeout, this, &PollPanel::tick);

    setStatus(tr("No polls defined. Create one with New."));
    updateButtons();

    // Definitions persist and resume: a monitor that was running when the
    // application closed starts again.
    QSettings settings;
    m_store.load(settings);
    const qint64 now = QDateTime::currentMSecsSinceEpoch();
    for (const Poll &poll : m_store.polls())
    {
        if (poll.running)
            m_nextDue.insert(poll.name, now);
    }
    rebuildList();

    // The first poll is selected when the list is restored, so a monitor
    // that was running shows its chart immediately instead of an empty
    // state until the user clicks a row.
    if (m_list->topLevelItemCount() > 0)
        selectRow(0);

    if (!m_store.polls().isEmpty())
        setStatus(tr("%1 polls restored from the previous session.")
                      .arg(m_store.polls().size()));

    // One timer, always on: tick() only acts on polls whose interval is
    // due, so a stopped poll costs nothing and a started one needs no
    // re-arming.
    m_heartbeat->start();
}

void PollPanel::showEvent(QShowEvent *event)
{
    QWidget::showEvent(event);
    if (m_detailsDirty)
    {
        m_detailsDirty = false;
        updateDetails();
    }
}

int PollPanel::selectedRow() const
{
    const QList<QTreeWidgetItem *> selected = m_list->selectedItems();
    return selected.isEmpty() ? -1 : m_list->indexOfTopLevelItem(
                                         selected.first());
}

void PollPanel::selectionChanged()
{
    updateButtons();
    updateDetails();
}

void PollPanel::updateButtons()
{
    const bool selected = selectedRow() >= 0;
    m_edit->setEnabled(selected);
    m_startstop->setEnabled(selected);
    m_remove->setEnabled(selected);
    m_export->setEnabled(selected);
    m_export_graph->setEnabled(selected);

    if (selected)
    {
        const Poll poll = m_store.polls().at(selectedRow());
        m_startstop->setText(poll.running ? tr("Sto&p") : tr("&Start"));
    }
    else
    {
        m_startstop->setText(tr("&Start"));
    }
}

void PollPanel::rebuildList()
{
    const int keep = selectedRow();
    m_list->clear();

    const QVector<Poll> polls = m_store.polls();
    for (const Poll &poll : polls)
    {
        auto *item = new QTreeWidgetItem(m_list);
        item->setText(0, poll.name);
        item->setText(1, poll.running ? tr("running") : tr("stopped"));
        item->setText(2, tr("%1 s").arg(poll.intervalSec));
        item->setText(3, QString::number(poll.series.size()));
        item->setForeground(
            1, QBrush(poll.running ? DetailStyle::OkText(m_list->palette())
                                   : m_list->palette().color(QPalette::Text)));
    }

    if (keep >= 0 && keep < m_list->topLevelItemCount())
        selectRow(keep);
    updateButtons();
}

void PollPanel::selectRow(int row)
{
    if (row < 0 || row >= m_list->topLevelItemCount())
        return;
    m_list->setCurrentItem(m_list->topLevelItem(row));
}

void PollPanel::createPoll()
{
    QStringList profiles = s->APManagerObj()->GetAgentsList();
    if (profiles.isEmpty())
    {
        setStatus(tr("There is no agent profile yet. Create one under "
                     "Tools \u2192 Agent Profiles, then create the poll."),
                  true);
        return;
    }

    const QString currentOid = s->OperationBarOid();

    PollDialog dialog(Poll(), profiles, currentOid, m_store.polls(),
                      false /* editMode */, this);
    if (dialog.exec() != QDialog::Accepted)
        return;

    const Poll candidate = dialog.poll();

    m_store.add(candidate);
    save();
    rebuildList();

    if (dialog.startImmediately())
    {
        // Select and start: the row the user just created is the one on
        // screen, and the next due time is now.
        const int row = m_store.polls().size() - 1;
        selectRow(row);
        m_store.polls()[row].running = true;
        m_nextDue.insert(candidate.name,
                         QDateTime::currentMSecsSinceEpoch());
        m_heartbeat->start();
        save();
        rebuildList();
    }

    setStatus(tr("Created poll %1 with %2 series.")
                  .arg(candidate.name)
                  .arg(candidate.series.size()));
}

void PollPanel::editSelected()
{
    const int row = selectedRow();
    if (row < 0)
    {
        setStatus(tr("No poll selected. Select a poll, then edit it."),
                  true);
        return;
    }

    const Poll before = m_store.polls().at(row);

    // The validation list must not contain the poll being edited, or its
    // own name would count as a duplicate.
    QVector<Poll> others = m_store.polls();
    others.removeAt(row);

    PollDialog dialog(before, s->APManagerObj()->GetAgentsList(),
                      s->OperationBarOid(), others,
                      true /* editMode */, this);
    if (dialog.exec() != QDialog::Accepted)
        return;

    Poll candidate = dialog.poll();
    // The samples follow the surviving series (replace() keeps them); the
    // schedule restarts because the interval may have changed.
    candidate.running = dialog.startImmediately();
    m_store.replace(row, candidate);
    m_nextDue.remove(before.name);
    if (candidate.running)
        m_nextDue.insert(candidate.name,
                         QDateTime::currentMSecsSinceEpoch());

    // The edit may have (re)started the poll; make sure the heartbeat runs.
    if (!m_nextDue.isEmpty() && !m_heartbeat->isActive())
        m_heartbeat->start();

    save();
    rebuildList();
    updateDetails();
    setStatus(tr("Saved poll %1.").arg(candidate.name));
}

void PollPanel::toggleRunning()
{
    const int row = selectedRow();
    if (row < 0)
        return;

    Poll &poll = m_store.polls()[row];
    poll.running = !poll.running;

    if (poll.running)
    {
        m_nextDue.insert(poll.name, QDateTime::currentMSecsSinceEpoch());
        m_heartbeat->start();
        setStatus(tr("Poll %1 is running; the chart fills every %2 s.")
                      .arg(poll.name).arg(poll.intervalSec));
    }
    else
    {
        m_nextDue.remove(poll.name);
        setStatus(tr("Poll %1 is stopped. Its samples stay until the "
                     "application closes.").arg(poll.name));
    }

    save();
    rebuildList();
    updateDetails();
}

void PollPanel::removeSelected()
{
    const int row = selectedRow();
    if (row < 0)
    {
        setStatus(tr("No poll selected. Select a poll, then remove it."),
                  true);
        return;
    }

    const Poll poll = m_store.polls().at(row);
    m_nextDue.remove(poll.name);
    m_store.remove(row);
    save();
    rebuildList();
    updateDetails();
    setStatus(tr("Removed poll %1.").arg(poll.name));
}

void PollPanel::tick()
{
    const qint64 now = QDateTime::currentMSecsSinceEpoch();

    // The names are collected first: refreshPoll() must not read a hash
    // while it modifies it.
    QStringList due;
    for (auto it = m_nextDue.constBegin(); it != m_nextDue.constEnd(); ++it)
    {
        if (it.value() <= now)
            due << it.key();
    }

    for (const QString &name : due)
    {
        Poll *poll = m_store.pollByName(name);
        if (!poll)
        {
            m_nextDue.remove(name);
            continue;
        }

        refreshPoll(poll, now);
        m_nextDue.insert(name,
                         QDateTime::currentMSecsSinceEpoch() +
                             qint64(poll->intervalSec) * 1000);
        updateDetails();
    }

    // Nothing due any more (every running poll was removed): the heartbeat
    // stops instead of waking the event loop every second for an empty hash.
    // Starting a poll re-arms it.
    if (m_nextDue.isEmpty())
        m_heartbeat->stop();
}

void PollPanel::refreshPoll(Poll *poll, qint64)
{
    Agent *agent = s->AgentObj();
    if (!agent)
    {
        setStatus(tr("The SNMP session is not ready. Check the startup "
                     "message in the Log tab."), true);
        return;
    }
    // A poll tick is a fresh synchronous GET on the shared session; doing
    // that while a walk or table view is in flight would re-open the
    // session under it. Skip this tick instead.
    if (agent->HasActiveOperations())
        return;

    for (PollSeries &series : poll->series)
    {
        ValueFormatting::View view;
        QString error;
        const Agent::SingleResult result =
            agent->GetSingleValueForProfile(series.profile, series.oid,
                                            &view, &error);

        if (result == Agent::SingleResult::Answered)
        {
            double value = 0;
            if (PollStore::numericValue(view.raw, &value))
            {
                PollSample sample;
                sample.msec = QDateTime::currentMSecsSinceEpoch();
                sample.value = value;
                PollStore::appendSample(&series, sample);
                series.lastError.clear();
            }
            else
            {
                // The agent answered, with something a chart cannot plot:
                // an honest gap and the reason, not a fake zero.
                series.lastError =
                    tr("The agent answered with a value that is not a "
                       "number (%1). Only counters, gauges, integers and "
                       "time ticks can be charted.")
                        .arg(view.raw.isEmpty() ? view.pretty : view.raw);
            }
        }
        else
        {
            // A transient failure is expected over days of polling: the
            // cause is recorded, the chart shows the gap, and the next tick
            // tries again. No dialog — a monitor must not block the GUI.
            series.lastError = error;
        }
    }
}

void PollPanel::updateDetails()
{
    // An invisible page is not re-rendered: a poll that ticks every second
    // while the user reads the Query Results must not pay for a chart
    // repaint, a stats-table rebuild and a status relayout it cannot see.
    // The refresh is marked dirty and runs once when the page is shown
    // again; the polling engine itself keeps running either way.
    if (!isVisible())
    {
        m_detailsDirty = true;
        return;
    }

    const int row = selectedRow();
    if (row < 0)
    {
        m_chart->setSeries({});
        m_stats->setRowCount(0);
        return;
    }

    const Poll &poll = m_store.polls().at(row);
    const PollTransform mode = static_cast<PollTransform>(
        m_mode->currentData().toInt());
    QVector<QVector<PollSample>> transformed;
    transformed.reserve(poll.series.size());

    QVector<TimeSeriesChart::Series> chart_series;
    chart_series.reserve(poll.series.size());
    for (int i = 0; i < poll.series.size(); i++)
    {
        const PollSeries &series = poll.series.at(i);
        const QVector<PollSample> samples =
            PollStore::transformSamples(series.samples, mode);
        transformed.append(samples);
        TimeSeriesChart::Series cs;
        cs.label = SeriesLegend(series, poll.series.size());
        cs.color = TimeSeriesChart::seriesColor(i);
        cs.samples = samples;
        chart_series.append(cs);
    }
    m_chart->setSeries(chart_series);

    // The statistics: one row per series, then the total across the series'
    // current values — the number a traffic graph is actually read for.
    m_stats->setRowCount(0);
    double total_current = 0;
    bool any_total = false;
    bool any_error = false;

    for (int i = 0; i < poll.series.size(); i++)
    {
        const PollSeries &series = poll.series.at(i);
        const int row_idx = m_stats->rowCount();
        m_stats->insertRow(row_idx);

        auto *name = new QTableWidgetItem(
            SeriesLegend(series, poll.series.size()));
        m_stats->setItem(row_idx, 0, name);

        PollSeriesStats stats;
        if (PollStore::statsFor(transformed.at(i), &stats))
        {
            total_current += stats.current;
            any_total = true;
            for (int col = 0; col < 4; col++)
            {
                const double v = col == 0 ? stats.current
                               : col == 1 ? stats.min
                               : col == 2 ? stats.average
                                          : stats.max;
                m_stats->setItem(row_idx, col + 1,
                                 new QTableWidgetItem(
                                     QLocale::c().toString(v, 'g', 9)));
            }
        }
        else
        {
            for (int col = 1; col < 5; col++)
                m_stats->setItem(row_idx, col, new QTableWidgetItem());
        }

        if (!series.lastError.isEmpty())
        {
            any_error = true;
            name->setToolTip(series.lastError);
        }
    }

    if (any_total && poll.series.size() > 1)
    {
        const int row_idx = m_stats->rowCount();
        m_stats->insertRow(row_idx);
        auto *label = new QTableWidgetItem(tr("Total (all series)"));
        QFont bold = label->font();
        bold.setWeight(QFont::DemiBold);
        label->setFont(bold);
        m_stats->setItem(row_idx, 0, label);
        m_stats->setItem(row_idx, 1, new QTableWidgetItem(
            QLocale::c().toString(total_current, 'g', 9)));
        for (int col = 2; col < 5; col++)
            m_stats->setItem(row_idx, col, new QTableWidgetItem());
    }

    if (any_error)
    {
        // The status line carries the newest failure; every affected row's
        // tooltip carries its own. Colour never alone — the sentence says it.
        for (const PollSeries &series : poll.series)
        {
            if (!series.lastError.isEmpty())
            {
                setStatus(tr("%1: %2").arg(series.profile,
                                           series.lastError),
                          true);
                break;
            }
        }
    }
}

void PollPanel::exportSelected()
{
    const int row = selectedRow();
    if (row < 0)
        return;

    const Poll &poll = m_store.polls().at(row);

    // Long format, one row per sample: series' ticks never land on the same
    // millisecond, and pretending they do would invent correlations. Each
    // row names its agent and OID, so one file answers every series.
    QStringList header;
    header << tr("Time (UTC)") << tr("Poll") << tr("Agent") << tr("OID")
           << tr("Value");

    QList<QStringList> rows;
    for (const PollSeries &series : poll.series)
    {
        for (const PollSample &sample : series.samples)
        {
            QStringList cells;
            cells << QDateTime::fromMSecsSinceEpoch(sample.msec).toUTC()
                         .toString(QStringLiteral("yyyy-MM-dd HH:mm:ss.zzz"));
            cells << poll.name;
            cells << series.profile;
            cells << series.oid;
            cells << QLocale::c().toString(sample.value, 'g', 9);
            rows.append(cells);
        }
    }

    if (rows.isEmpty())
    {
        setStatus(tr("%1 has no samples yet. Start the poll and export "
                     "after it has run.").arg(poll.name), true);
        return;
    }

    const QString suggested =
        QStringLiteral("snmpb-poll-%1.csv").arg(poll.name.toLower()
            .replace(QRegularExpression(QStringLiteral("[^a-z0-9]+")),
                     QStringLiteral("-"))
            .remove(QRegularExpression(QStringLiteral("^-+|-+$"))));
    const QString path = QFileDialog::getSaveFileName(
        this, tr("Export poll samples"), AppPaths::ExportFilePath(suggested),
        tr("CSV files (*.csv);;All files (*)"));
    if (path.isEmpty())
        return;

    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate))
    {
        setStatus(tr("Could not open %1: %2").arg(path, file.errorString()),
                  true);
        return;
    }

    const QByteArray bytes = SnmpBExport::toCsv(header, rows);
    if (file.write(bytes) != bytes.size())
    {
        setStatus(tr("Could not write %1: %2").arg(path, file.errorString()),
                  true);
        return;
    }

    setStatus(tr("Exported %1 samples to %2.").arg(rows.size()).arg(path));
}

void PollPanel::exportGraph()
{
    const int row = selectedRow();
    if (row < 0)
        return;

    const Poll &poll = m_store.polls().at(row);
    bool any = false;
    for (const PollSeries &series : poll.series)
    {
        if (!series.samples.isEmpty())
        {
            any = true;
            break;
        }
    }
    if (!any)
    {
        setStatus(tr("%1 has no samples yet. Start the poll and export "
                     "after it has run.").arg(poll.name), true);
        return;
    }

    const QString suggested =
        QStringLiteral("snmpb-poll-%1.png").arg(poll.name.toLower()
            .replace(QRegularExpression(QStringLiteral("[^a-z0-9]+")),
                     QStringLiteral("-"))
            .remove(QRegularExpression(QStringLiteral("^-+|-+$"))));
    const QString path = QFileDialog::getSaveFileName(
        this, tr("Export poll graph"), AppPaths::ExportFilePath(suggested),
        tr("PNG images (*.png);;All files (*)"));
    if (path.isEmpty())
        return;

    QString target = path;
    if (QFileInfo(target).suffix().isEmpty())
        target += QStringLiteral(".png");

    const QPixmap pixmap = m_chart->grab();
    if (pixmap.isNull() || !pixmap.save(target, "PNG"))
    {
        setStatus(tr("Could not write %1.").arg(target), true);
        return;
    }
    setStatus(tr("Exported graph to %1.").arg(target));
}

void PollPanel::setStatus(const QString &text, bool error)
{
    m_status->setText(text);
    m_status->setStyleSheet(error
        ? QStringLiteral("color: %1;")
              .arg(DetailStyle::Rgba(DetailStyle::Error(m_status->palette())))
        : QString());
}

void PollPanel::save()
{
    QSettings settings;
    m_store.save(settings);
}
