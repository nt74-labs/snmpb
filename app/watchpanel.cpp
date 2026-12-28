// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "watchpanel.h"

#include <QHeaderView>
#include <QLabel>
#include <QSettings>
#include <QShortcut>
#include <QTableView>
#include <QVBoxLayout>

#include "agent.h"
#include "detailstyle.h"
#include "mibbackend.h"
#include "snmpb.h"
#include "uimetrics.h"
#include "viewdelegate.h"

// ---------------------------------------------------------------------------
// WatchPanel
//

WatchPanel::WatchPanel(Snmpb *snmpb, QWidget *parent)
    : QWidget(parent)
    , s(snmpb)
{
    // Named for the F1 focus map; a programmatic pane has no .ui
    // objectName.
    setObjectName(QLatin1String("WatchPanel"));
    m_add = new QPushButton(tr("Add Current"), this);
    m_add->setToolTip(tr("Pin the OID currently shown in the address bar"));
    m_add->setAccessibleName(tr("Add watch"));

    m_remove = new QPushButton(tr("Remove"), this);
    m_remove->setToolTip(tr("Remove the selected watch (Delete)"));
    m_remove->setAccessibleName(tr("Remove watch"));

    m_refresh = new QPushButton(tr("Refresh"), this);
    m_refresh->setToolTip(
        tr("Query every watch against the currently selected agent"));
    m_refresh->setAccessibleName(tr("Refresh watches"));

    m_view = new QTableView(this);
    m_view->setModel(&m_model);
    m_view->setItemDelegate(new SnmpBItemDelegate(m_view));
    m_view->setSelectionBehavior(QAbstractItemView::SelectRows);
    m_view->setSelectionMode(QAbstractItemView::SingleSelection);
    m_view->setEditTriggers(QAbstractItemView::NoEditTriggers);
    m_view->setMouseTracking(true);
    m_view->setShowGrid(false);
    // The banded look the result windows share (iReasoning-style row
    // tracking): every second row carries a tuned, palette-derived tint.
    m_view->setAlternatingRowColors(true);
    QPalette banded = m_view->palette();
    banded.setColor(QPalette::AlternateBase,
                    DetailStyle::Blend(
                        m_view->palette().color(QPalette::Active, QPalette::Base),
                        DetailStyle::Text(m_view->palette()), 0.05));
    m_view->setPalette(banded);
    m_view->setFrameShape(QFrame::NoFrame);
    m_view->setWordWrap(false);
    m_view->setSortingEnabled(false);
    m_view->setCornerButtonEnabled(false);
    m_view->setAccessibleName(tr("Watches"));

    QHeaderView *header = m_view->horizontalHeader();
    header->setHighlightSections(false);
    header->setDefaultAlignment(Qt::AlignLeft | Qt::AlignVCenter);
    header->setStretchLastSection(false);
    header->setSectionsMovable(true);

    // Column titles in the same voice as every other header in the window.
    QFont headerFont = m_view->font();
    if (headerFont.pointSizeF() > 0)
        headerFont.setPointSizeF(qMax(7.5, headerFont.pointSizeF() - 0.5));
    headerFont.setWeight(QFont::DemiBold);
    headerFont.setCapitalization(QFont::AllUppercase);
    header->setFont(headerFont);
    header->setFixedHeight(
        qMax(24, QFontMetrics(headerFont).height() + 8));
    header->setStyleSheet(
        QStringLiteral("QHeaderView::section { background: transparent;"
                       " border: none; border-bottom: 1px solid %1;"
                       " padding: 2px 6px; }")
            .arg(DetailStyle::Rgba(DetailStyle::Blend(
                DetailStyle::Text(m_view->palette()),
                m_view->palette().color(QPalette::Base), 0.80))));

    QHeaderView *vertical = m_view->verticalHeader();
    vertical->setVisible(false);
    vertical->setSectionResizeMode(QHeaderView::Fixed);
    vertical->setDefaultSectionSize(
        qMax(24, QFontMetrics(m_view->font()).height() + 10));

    // Column widths from the font and a representative value per column, one
    // elastic column, and a floor per section -- the same rule the result
    // pane uses, so the two tables read the same way.
    QStringList samples;
    samples << QStringLiteral("ipIfStatsHCInOctets.1")
            << QStringLiteral("1.3.6.1.2.1.31.1.1.1.6.1000")
            << QStringLiteral("18446744073709551615 bits/s")
            << QStringLiteral("No Such Instance")
            << QStringLiteral("changed");
    UiMetrics::SizeColumns(header, samples, WatchModel::ValueColumn);

    QFont small = font();
    if (small.pointSizeF() > 0)
        small.setPointSizeF(small.pointSizeF() * 0.9);

    m_status = new QLabel(this);
    m_status->setTextFormat(Qt::PlainText);
    m_status->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_status->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Fixed);
    m_status->setFont(small);

    auto *toolbar = new QHBoxLayout;
    toolbar->setContentsMargins(0, 0, 0, 0);
    toolbar->setSpacing(6);
    toolbar->addWidget(m_add);
    toolbar->addWidget(m_remove);
    toolbar->addWidget(m_refresh);
    toolbar->addStretch(1);

    auto *layout = new QVBoxLayout(this);
    layout->setContentsMargins(0, 0, 0, 0);
    layout->setSpacing(4);
    layout->addLayout(toolbar);
    layout->addWidget(m_view, 1);
    layout->addWidget(m_status);

    connect(m_add, &QPushButton::clicked,
            this, &WatchPanel::addFromOidRequested);
    connect(m_remove, &QPushButton::clicked,
            this, &WatchPanel::removeSelected);
    connect(m_refresh, &QPushButton::clicked,
            this, &WatchPanel::refreshAll);

    // The model drives the buttons' enablement: something must be selected
    // for Remove, and something must be pinned for Refresh.
    connect(&m_model, &QAbstractItemModel::modelReset,
            this, &WatchPanel::updateButtons);
    connect(&m_model, &QAbstractItemModel::rowsInserted,
            this, &WatchPanel::updateButtons);
    connect(&m_model, &QAbstractItemModel::rowsRemoved,
            this, &WatchPanel::updateButtons);
    connect(m_view->selectionModel(), &QItemSelectionModel::currentRowChanged,
            this, &WatchPanel::updateButtons);

    // Delete removes the selected watch, scoped to this panel so the key
    // never fires inside a text field somewhere else in the window.
    auto *remove_shortcut = new QShortcut(QKeySequence(Qt::Key_Delete), this);
    remove_shortcut->setContext(Qt::WidgetWithChildrenShortcut);
    connect(remove_shortcut, &QShortcut::activated,
            this, &WatchPanel::removeSelected);

    setStatus(tr("No watches pinned yet. Add one from the address bar."));
    updateButtons();

    // Restore the pinned list. Labels are deliberately NOT resolved here:
    // the MIB modules load asynchronously after startup, so a label asked
    // for now would come back as the "iso." root walk. resolveLabel() runs
    // on the first refresh instead, once the modules are in.
    QSettings settings;
    const int count = settings.beginReadArray(QStringLiteral("watches"));
    QVector<WatchEntry> entries;
    for (int i = 0; i < count; i++)
    {
        settings.setArrayIndex(i);
        WatchEntry entry;
        entry.oid = settings.value(QStringLiteral("oid")).toString();
        if (!entry.oid.isEmpty())
            entries.append(entry);
    }
    settings.endArray();
    if (!entries.isEmpty())
    {
        m_model.setEntries(entries);
        setStatus(tr("%1 watches restored from the previous session.")
                      .arg(entries.size()));
    }
}

void WatchPanel::addFromOid(const QString &oid)
{
    if (oid.trimmed().isEmpty())
    {
        setStatus(tr("The OID field is empty. Select an object in the MIB "
                     "tree or a result row, or type an OID, then add the "
                     "watch again."),
                  true);
        return;
    }

    WatchEntry probe;
    probe.oid = oid.trimmed();
    resolveLabel(&probe);

    if (!m_model.addWatch(oid, probe.label))
    {
        setStatus(tr("%1 is already pinned. A watch answers a question "
                     "once, not twice.").arg(oid.trimmed()));
        return;
    }

    save();
    setStatus(tr("Pinned %1. Press Refresh to query it.")
                  .arg(probe.label.isEmpty() ? oid.trimmed() : probe.label));
    updateButtons();
}

void WatchPanel::refreshAll()
{
    const QVector<WatchEntry> entries = m_model.entries();
    if (entries.isEmpty())
    {
        setStatus(tr("Nothing to refresh. Add a watch first."), true);
        return;
    }

    Agent *agent = s->AgentObj();
    if (!agent)
    {
        setStatus(tr("The SNMP session is not ready. Check the startup "
                     "message in the Log tab, then refresh again."), true);
        return;
    }
    // Refreshing re-opens the shared session; a running walk or table
    // view owns it right now. Leave the rows and say why nothing moved.
    if (agent->HasActiveOperations())
    {
        setStatus(tr("Another SNMP operation is in progress; the watch "
                     "refresh was skipped."));
        return;
    }

    int answered = 0;
    int failed = 0;
    int changed = 0;
    int skipped = 0;

    for (int row = 0; row < entries.size(); row++)
    {
        const WatchEntry &entry = entries.at(row);

        ValueFormatting::View view;
        QString error;
        const Agent::SingleResult result =
            agent->GetSingleValue(entry.oid, &view, &error);
        const QString previous = entry.comparable();

        // The label is resolved at refresh time, not at add time: the MIB
        // modules load asynchronously, and a watch restored at startup must
        // not keep the "iso." root walk as its label forever.
        QString label = MibLabelForOid(entry.oid);
        if (label.isEmpty())
            label = entry.label;

        m_model.setWatchResult(row, view, label,
                               result == Agent::SingleResult::Answered
                                   ? QString() : error,
                               previous);

        if (result == Agent::SingleResult::Answered)
            answered++;
        else
            failed++;

        if (m_model.entryAt(row).changed)
            changed++;

        // A request that never reached an answer — timeout, transport
        // failure, an unusable profile — fails for every remaining watch
        // the same way: the agent selection is shared. Stop and say so,
        // instead of one modal error per row.
        if (result == Agent::SingleResult::RequestFailed)
        {
            skipped = entries.size() - row - 1;
            break;
        }
    }

    // One line for the whole refresh, in the same voice as the result
    // pane's status: what ran, what answered, what changed.
    QStringList parts;
    parts << tr("%1 answered").arg(answered)
          << tr("%1 failed").arg(failed)
          << tr("%1 changed").arg(changed);
    if (skipped > 0)
        parts << tr("%1 not queried: the request failed and the remaining "
                    "watches go to the same agent.").arg(skipped);
    setStatus(tr("Refreshed %1 watches: %2.")
                  .arg(entries.size()).arg(parts.join(tr(", "))),
              failed > 0);
}

void WatchPanel::resolveLabels()
{
    const QVector<WatchEntry> entries = m_model.entries();
    QVector<QString> labels;
    labels.reserve(entries.size());
    for (const WatchEntry &entry : entries)
        labels.append(MibLabelForOid(entry.oid));
    m_model.setLabels(labels);
}

void WatchPanel::removeSelected()
{
    const QModelIndex index = m_view->currentIndex();
    if (!index.isValid())
    {
        setStatus(tr("No watch selected. Click or arrow onto a row, then "
                     "remove it."), true);
        return;
    }

    const WatchEntry entry = m_model.entryAt(index.row());
    m_model.removeWatch(index.row());
    save();
    updateButtons();
    setStatus(tr("Removed the watch for %1.")
                  .arg(entry.label.isEmpty() ? entry.oid : entry.label));
}

void WatchPanel::updateButtons()
{
    m_remove->setEnabled(m_view->currentIndex().isValid());
    m_refresh->setEnabled(m_model.rowCount() > 0);
}

void WatchPanel::setStatus(const QString &text, bool error)
{
    m_status->setText(text);
    // The status line is a label, not a pill: the failure is coloured with
    // the same theme-picked red every other failure in the application uses,
    // and the sentence itself carries the meaning so colour is never the
    // only signal.
    m_status->setStyleSheet(error
        ? QStringLiteral("color: %1;")
              .arg(DetailStyle::Rgba(
                  DetailStyle::Error(m_status->palette())))
        : QString());
}

void WatchPanel::resolveLabel(WatchEntry *entry) const
{
    entry->label = MibLabelForOid(entry->oid);
}

void WatchPanel::save() const
{
    QSettings settings;
    settings.remove(QStringLiteral("watches"));
    const QVector<WatchEntry> entries = m_model.entries();
    settings.beginWriteArray(QStringLiteral("watches"), entries.size());
    for (int i = 0; i < entries.size(); i++)
    {
        settings.setArrayIndex(i);
        settings.setValue(QStringLiteral("oid"), entries.at(i).oid);
    }
    settings.endArray();
}
