// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "queryview.h"
#include "querymodels.h"
#include "querydetail.h"
#include "detailstyle.h"
#include "apppaths.h"
#include "export.h"
#include "uimetrics.h"
#include "syntaxnames.h"
#include "viewdelegate.h"

#include <QApplication>
#include <QCheckBox>
#include <QClipboard>
#include <QDate>
#include <QFile>
#include <QFileDialog>
#include <QFontDatabase>
#include <QFontMetrics>
#include <QHBoxLayout>
#include <QHeaderView>
#include <QItemSelectionModel>
#include <QLabel>
#include <QLineEdit>
#include <QInputDialog>
#include <QMessageBox>
#include <QMenu>
#include <QPainter>
#include <QPushButton>
#include <QProgressBar>
#include <QSpinBox>
#include <QProxyStyle>
#include <QSet>
#include <QSettings>
#include <QShortcut>
#include <QStackedWidget>
#include <QStyledItemDelegate>
#include <QStyleOption>
#include <QStyleOptionViewItem>
#include <QTableView>
#include <QTimer>
#include <QVBoxLayout>

#include <algorithm>

namespace
{
bool ValidInstanceSuffix(const QString &text)
{
    if (text.isEmpty())
        return false;
    const QStringList parts = text.split(QLatin1Char('.'));
    for (const QString &part : parts)
    {
        bool ok = false;
        if (part.isEmpty())
            return false;
        part.toUInt(&ok, 10);
        if (!ok)
            return false;
    }
    return true;
}
}

// Painter-side formatting lives in viewdelegate.h, shared with the watch
// panel so the two grids cannot drift into two fonts, two error reds and two
// hairlines.

QueryView::~QueryView()
{
    QSettings().setValue("ui/queryresults/header-v1",
                         m_results_view->horizontalHeader()->saveState());
}

QueryView::QueryView(QWidget *parent)
    : QWidget(parent)
    , m_detail(nullptr)
{
    m_results = new QueryResultModel(this);
    m_table = new QueryTableModel(this);

    m_results_proxy = new QueryFilterProxy(this);
    m_results_proxy->setSourceModel(m_results);
    m_results_proxy->setSortRole(Qt::UserRole);
    m_results_proxy->setSortCaseSensitivity(Qt::CaseInsensitive);

    m_table_proxy = new QueryFilterProxy(this);
    m_table_proxy->setSourceModel(m_table);
    m_table_proxy->setSortCaseSensitivity(Qt::CaseInsensitive);

    m_results_view = new QTableView(this);
    setupView(m_results_view, m_results_proxy);

    QHeaderView *header = m_results_view->horizontalHeader();

    // Column widths come from the font and a representative value per column,
    // not from arbitrary pixel counts: a 150 px Status column that is empty for
    // every successful walk is 150 px the Value column does not get, and the
    // old fixed widths could overflow the pane and raise a scrollbar even when
    // the data would have fitted. ResizeToContents is still not used, because
    // it measures the rows again on every insert (see UiMetrics::SizeColumns);
    // every column stays draggable, and double-clicking a header handle fits
    // it to the real contents, which is Qt's AutoFit.
    QStringList samples;
    samples << QStringLiteral("#9999")
            << QStringLiteral("ipIfStatsHCInOctets.1")
            << QStringLiteral("1.3.6.1.2.1.31.1.1.1.6.1000")
            // The longest type label the column has to hold. A shorter sample
            // elided "OBJECT IDENTIFIER" to "ObjectIdenti...", which reads as
            // a missing answer rather than a long one.
            << QStringLiteral("OBJECT IDENTIFIER")
            << QStringLiteral("No Such Instance");
    UiMetrics::SizeColumns(header, samples, QueryResultModel::ValueColumn);

    // Widths are the user's after the first drag, so they survive a restart
    // the way a column layout does in Excel or Finder. saveState() keeps the
    // sizes and the order; the resize modes are not part of it, so the rule
    // above still decides which column is elastic.
    const QByteArray saved_header =
        QSettings().value("ui/queryresults/header-v1").toByteArray();
    if (!saved_header.isEmpty())
        header->restoreState(saved_header);

    // setSortingEnabled() sorts immediately, and the style's default indicator
    // order is descending on macOS: a walk would render bottom-up, with the
    // first result last. Sort by # ascending once, then leave the header to the
    // user.
    m_results_view->sortByColumn(QueryResultModel::IndexColumn,
                                 Qt::AscendingOrder);

    m_table_view = new QTableView(this);
    setupView(m_table_view, m_table_proxy);
    // A table instance is an OID suffix ("192.0.2.10", "1.3"), so column
    // sorting would order rows lexicographically. Rows stay in walk order,
    // which is the order the table defines.
    m_table_view->setSortingEnabled(false);
    // setupView() enabled sorting, which sorted this shared proxy by column 0.
    // sort(-1) restores the source order the table walk defined.
    m_table_proxy->sort(-1);
    m_table_view->horizontalHeader()->setMaximumSectionSize(320);

    m_stack = new QStackedWidget(this);
    m_stack->addWidget(m_results_view);
    m_stack->addWidget(m_table_view);

    m_filter = new QLineEdit(this);
    m_filter->setPlaceholderText(tr("Filter results by OID, name or value"));
    m_filter->setClearButtonEnabled(true);
    m_filter->setAccessibleName(tr("Filter results"));

    m_hide_errors = new QCheckBox(tr("Hide errors"), this);
    m_hide_errors->setToolTip(tr("Hide rows whose status reports an exception "
                                 "(No Such Object, No Such Instance)"));

    m_copy = new QPushButton(tr("Copy"), this);
    m_copy->setToolTip(tr("Copy the selected rows as tab-separated text (Ctrl+C)"));

    m_copy_all = new QPushButton(tr("Copy all"), this);
    m_copy_all->setToolTip(tr("Copy every visible row, with a header line"));

    m_export = new QPushButton(tr("Export CSV"), this);
    m_export->setToolTip(tr("Write the visible rows to a CSV file (RFC 4180)"));

    m_refresh = new QPushButton(tr("Refresh"), this);
    m_refresh->setToolTip(tr("Refresh the current table"));
    m_refresh->hide();

    m_rotate = new QPushButton(tr("Rotate"), this);
    m_rotate->setToolTip(tr("Rotate the table by 90 degrees"));
    m_rotate->hide();

    m_refresh_auto = new QCheckBox(tr("Auto-refresh"), this);
    m_refresh_auto->setToolTip(tr("Refresh the table automatically while the Table View is open"));
    m_refresh_auto->setChecked(QSettings().value("table/autoRefresh", false).toBool());
    m_refresh_auto->hide();

    m_refresh_interval = new QSpinBox(this);
    m_refresh_interval->setRange(1, 3600);
    m_refresh_interval->setValue(qBound(1, QSettings().value("table/autoRefreshSeconds", 5).toInt(), 3600));
    m_refresh_interval->setSuffix(tr(" s"));
    m_refresh_interval->setAccessibleName(tr("Refresh interval"));
    m_refresh_interval->setToolTip(tr("Seconds between automatic table refreshes"));
    m_refresh_interval->hide();

    m_refresh_timer = new QTimer(this);

    // The status line repeats what the text log said, minus the markup.
    QFont small = font();
    if (small.pointSizeF() > 0)
        small.setPointSizeF(small.pointSizeF() * 0.9);

    m_status = new QLabel(this);
    m_status->setTextFormat(Qt::PlainText);
    m_status->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_status->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Fixed);
    m_status->setFont(small);

    m_counts = new QLabel(this);
    m_counts->setAlignment(Qt::AlignRight | Qt::AlignVCenter);
    m_counts->setFont(small);

    auto *toolbar = new QHBoxLayout;
    toolbar->setContentsMargins(0, 0, 0, 0);
    toolbar->setSpacing(UiMetrics::ControlSpacing());
    toolbar->addWidget(m_filter, 1);
    toolbar->addWidget(m_hide_errors);
    toolbar->addWidget(m_copy);
    toolbar->addWidget(m_copy_all);
    toolbar->addWidget(m_export);
    toolbar->addWidget(m_refresh);
    toolbar->addWidget(m_rotate);
    toolbar->addWidget(m_refresh_auto);
    toolbar->addWidget(m_refresh_interval);

    /* Busy indicator for a running walk or table walk. Range 0..0 animates a
     * bar with no end: an agent never says how large a subtree is, so a
     * percentage would be a guess dressed up as a measurement. The count, the
     * rate and the elapsed time live in the status label beside it. */
    m_busy = new QProgressBar(this);
    m_busy->setRange(0, 0);
    m_busy->setTextVisible(false);
    m_busy->setFixedWidth(90);
    m_busy->setMaximumHeight(qMax(8, fontMetrics().height() / 2));
    m_busy->hide();
    /* Hides itself a moment after the last progress update, whatever ended
     * the operation -- a walk that finishes, fails, stalls or is stopped all
     * stop pulsing. */
    m_busy_idle = new QTimer(this);
    m_busy_idle->setSingleShot(true);
    m_busy_idle->setInterval(1500);
    connect(m_busy_idle, &QTimer::timeout, m_busy, &QWidget::hide);

    auto *footer = new QHBoxLayout;
    footer->setContentsMargins(0, 0, 0, 0);
    footer->setSpacing(UiMetrics::ControlSpacing());
    footer->addWidget(m_busy);
    footer->addWidget(m_status, 1);
    footer->addWidget(m_counts);

    auto *layout = new QVBoxLayout(this);
    layout->setContentsMargins(0, 0, 0, 0);
    layout->setSpacing(UiMetrics::PageSpacing());
    layout->addLayout(toolbar);
    layout->addWidget(m_stack, 1);
    layout->addLayout(footer);

    connect(m_filter, &QLineEdit::textChanged,
            this, &QueryView::filterChanged);
    connect(m_hide_errors, &QCheckBox::toggled,
            this, &QueryView::hideErrorsChanged);
    connect(m_copy, &QPushButton::clicked,
            this, &QueryView::copySelection);
    connect(m_copy_all, &QPushButton::clicked,
            this, &QueryView::copyAll);
    connect(m_export, &QPushButton::clicked,
            this, &QueryView::exportCsv);
    connect(m_refresh, &QPushButton::clicked,
            this, &QueryView::refreshTable);
    connect(m_rotate, &QPushButton::clicked,
            this, &QueryView::rotateTable);
    connect(m_refresh_auto, &QCheckBox::toggled, this, [this](bool on) {
        QSettings().setValue("table/autoRefresh", on);
        updateTableControls();
    });
    connect(m_refresh_interval, qOverload<int>(&QSpinBox::valueChanged),
            this, [this](int seconds) {
        QSettings().setValue("table/autoRefreshSeconds", seconds);
        updateTableControls();
    });
    connect(m_refresh_timer, &QTimer::timeout,
            this, &QueryView::autoRefreshTick);

    // A double click inspects the row; it does not edit it in place, because a
    // walk can contain an exception or a 4 kB octet string and neither fits in
    // a cell.
    connect(m_results_view, &QTableView::doubleClicked,
            this, &QueryView::showDetails);

    // The same inspector, on a table-view cell: double-click examines the
    // binding the walk stored for that cell.
    connect(m_table_view, &QTableView::doubleClicked,
            this, [this](const QModelIndex &index) {
                showCellDetails(index, true);
            });

    // iReasoning updates the OID field from the selected result row. Without
    // it, acting on a row means retyping an OID that is already on screen.
    connect(m_results_view->selectionModel(),
            &QItemSelectionModel::currentRowChanged,
            this, [this](const QModelIndex &current, const QModelIndex &) {
                if (!current.isValid())
                    return;
                const QModelIndex source = m_results_proxy->mapToSource(current);
                if (!source.isValid())
                    return;
                emit oidSelected(m_results->entryAt(source.row()).oid);
                // A plain click while the detail window is open moves it
                // in place, without raising it away from the table. Only
                // when the window is a lens onto these rows: one bound to
                // a table cell keeps showing that cell.
                if (m_detail && m_detail->isVisible() &&
                    m_detail_bound == DetailBound::Results)
                    m_detail->showEntry(m_results->entryAt(source.row()), false);
            });

    // The table page's twin: while the window is bound to a cell, moving
    // the current cell rebinds it quietly, like scanning result rows.
    connect(m_table_view->selectionModel(),
            &QItemSelectionModel::currentChanged,
            this, [this](const QModelIndex &current, const QModelIndex &) {
                if (!current.isValid() || !m_detail ||
                    !m_detail->isVisible() ||
                    m_detail_bound != DetailBound::Table)
                    return;
                showCellDetails(current, false);
            });


    // A scoped refresh rewrites rows in place (QueryResultModel keeps one
    // row per OID): the detail window follows the new value without
    // leaving the walk, exactly like a plain click rebinds it.
    connect(m_results, &QAbstractItemModel::dataChanged,
            this, [this](const QModelIndex &topLeft,
                         const QModelIndex &bottomRight) {
        if (!m_detail || !m_detail->isVisible() ||
            m_detail_bound != DetailBound::Results)
            return;
        const QModelIndex current = m_results_view->currentIndex();
        if (!current.isValid())
            return;
        const int row = m_results_proxy->mapToSource(current).row();
        if ((row < topLeft.row()) || (row > bottomRight.row()))
            return;
        m_detail->showEntry(m_results->entryAt(row), false);
    });
    connect(m_results, &QueryModelBase::statusChanged,
            this, &QueryView::statusChanged);
    // A fresh result set invalidates the rows, not a table cell the
    // window may be bound to; each surface hides the inspector only
    // when the window is its lens.
    connect(m_results, &QAbstractItemModel::modelReset,
            this, [this]() {
                if (m_detail && m_detail_bound == DetailBound::Results)
                    m_detail->hide();
            });
    connect(m_table, &QAbstractItemModel::modelReset,
            this, [this]() {
                if (m_detail && m_detail_bound == DetailBound::Table)
                    m_detail->hide();
            });
    connect(m_table, &QueryModelBase::statusChanged,
            this, &QueryView::statusChanged);
    connect(m_results, &QueryModelBase::progressChanged,
            this, &QueryView::showBusy);
    connect(m_table, &QueryModelBase::progressChanged,
            this, &QueryView::showBusy);
    connect(m_results, &QueryResultModel::runStarted,
            this, &QueryView::showResultsPage);
    connect(m_table, &QueryTableModel::tableStarted,
            this, &QueryView::showTablePage);
    connect(m_table, &QueryTableModel::tableStarted,
            this, &QueryView::updateTableControls);
    connect(m_stack, &QStackedWidget::currentChanged,
            this, [this](int) { updateTableControls(); });

    for (QueryFilterProxy *proxy : {m_results_proxy, m_table_proxy})
    {
        connect(proxy, &QAbstractItemModel::modelReset,
                this, &QueryView::updateCounts);
        connect(proxy, &QAbstractItemModel::rowsInserted,
                this, &QueryView::updateCounts);
        connect(proxy, &QAbstractItemModel::rowsRemoved,
                this, &QueryView::updateCounts);
        connect(proxy, &QAbstractItemModel::layoutChanged,
                this, &QueryView::updateCounts);
    }

    auto *copy_shortcut = new QShortcut(QKeySequence::Copy, this);
    copy_shortcut->setContext(Qt::WidgetWithChildrenShortcut);
    connect(copy_shortcut, &QShortcut::activated,
            this, &QueryView::copySelection);

    // The table page's columns are measured once the rows stop arriving:
    // measuring per inserted row is quadratic, and a table walk inserts one row
    // per instance.
    m_resize = new QTimer(this);
    m_resize->setSingleShot(true);
    m_resize->setInterval(150);
    connect(m_resize, &QTimer::timeout, this, &QueryView::resizeTableColumns);
    connect(m_table, &QAbstractItemModel::rowsInserted,
            m_resize, qOverload<>(&QTimer::start));
    connect(m_table, &QAbstractItemModel::modelReset,
            m_resize, qOverload<>(&QTimer::start));

    m_stack->setCurrentWidget(m_results_view);
    // The "Query Results" label next to the pane has Query as its buddy; point
    // that focus at the filter field rather than at a container.
    setFocusProxy(m_filter);
    m_results_view->setAccessibleName(tr("Query results"));
    m_table_view->setAccessibleName(tr("Table view result"));

    m_results->setStatus(tr("No query has been run yet"));
    updateCounts();
    updateTableControls();
}

void QueryView::setupView(QTableView *view, QueryFilterProxy *proxy)
{
    view->setModel(proxy);
    view->setItemDelegate(new SnmpBItemDelegate(view));
    view->setSelectionBehavior(QAbstractItemView::SelectRows);
    view->setSelectionMode(QAbstractItemView::ExtendedSelection);
    view->setEditTriggers(QAbstractItemView::NoEditTriggers);
    // Hover tracking: the delegate's row wash follows the pointer.
    view->setMouseTracking(true);

    // A walk is a grid you scan by row, not a list you read top-down, so
    // every other row carries a band: the eye keeps its place across the
    // wide OID and value columns the way iReasoning's result windows and a
    // spreadsheet both make row-tracking free. The band is tuned here
    // rather than taken from QPalette::AlternateBase, so it stays subtle
    // and cannot fight the selection the style paints over it.
    view->setShowGrid(false);
    view->setAlternatingRowColors(true);
    QPalette banded = view->palette();
    banded.setColor(QPalette::AlternateBase,
                    DetailStyle::Blend(
                        view->palette().color(QPalette::Active, QPalette::Base),
                        DetailStyle::Text(view->palette()), 0.05));
    view->setPalette(banded);
    view->setFrameShape(QFrame::NoFrame);
    view->setWordWrap(false);
    view->setSortingEnabled(true);
    view->setCornerButtonEnabled(false);
    view->setContextMenuPolicy(Qt::CustomContextMenu);

    // Selection, like the tree's, is painted by the application style; the
    // delegate above chooses the text colour against the tint.

    connect(view, &QTableView::customContextMenuRequested,
            this, &QueryView::tableContextMenu);

    QHeaderView *header = view->horizontalHeader();
    header->setHighlightSections(false);
    header->setDefaultAlignment(Qt::AlignLeft | Qt::AlignVCenter);
    header->setStretchLastSection(false);
    header->setSectionsMovable(true);

    // Column titles in the same voice as every other label in the window:
    // small, demi-bold, uppercase, muted. The sort indicator still comes from
    // the style, so ordering stays visible.
    QFont headerFont = view->font();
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
                DetailStyle::Text(view->palette()),
                view->palette().color(QPalette::Base), 0.80))));

    QHeaderView *vertical = view->verticalHeader();
    vertical->setVisible(false);
    vertical->setSectionResizeMode(QHeaderView::Fixed);
    vertical->setDefaultSectionSize(
        qMax(24, QFontMetrics(view->font()).height() + 10));
}

QTableView *QueryView::currentView() const
{
    return (m_stack->currentWidget() == m_table_view) ? m_table_view
                                                      : m_results_view;
}

QueryFilterProxy *QueryView::currentProxy() const
{
    return (currentView() == m_table_view) ? m_table_proxy : m_results_proxy;
}

QAbstractItemModel *QueryView::currentModel() const
{
    return currentView()->model();
}

void QueryView::showResultsPage()
{
    // A new run starts unfiltered: the previous query's filter applied to a
    // different OID subtree silently hides every row.
    m_filter->clear();
    m_stack->setCurrentWidget(m_results_view);
    updateCounts();
    emit resultsActivated();
}

void QueryView::showTablePage()
{
    m_filter->clear();
    m_stack->setCurrentWidget(m_table_view);
    updateCounts();
    emit resultsActivated();
}

void QueryView::refreshTable()
{
    if (m_table->tableOid().isEmpty())
        return;
    emit tableRequested(m_table->tableOid());
}

void QueryView::rotateTable()
{
    m_table->setRotated(!m_table->isRotated());
    updateTableControls();
}

void QueryView::autoRefreshTick()
{
    if (m_stack->currentWidget() != m_table_view ||
        m_table->tableOid().isEmpty() || m_busy->isVisible())
        return;
    refreshTable();
}

void QueryView::updateTableControls()
{
    const bool tablePage = m_stack->currentWidget() == m_table_view;
    m_refresh->setVisible(tablePage);
    m_rotate->setVisible(tablePage);
    m_refresh_auto->setVisible(tablePage);
    m_refresh_interval->setVisible(tablePage);
    const bool canTable = tablePage && !m_table->tableOid().isEmpty();
    m_refresh->setEnabled(canTable);
    m_refresh_auto->setEnabled(canTable);
    m_refresh_interval->setEnabled(canTable && m_refresh_auto->isChecked());
    m_rotate->setEnabled(tablePage &&
                         (m_table->rowCount() > 0 ||
                          m_table->columnCount() > 1));
    m_table_view->verticalHeader()->setVisible(tablePage &&
                                               m_table->isRotated());
    if (canTable && m_refresh_auto->isChecked())
    {
        const int intervalMs = m_refresh_interval->value() * 1000;
        if (!m_refresh_timer->isActive() ||
            m_refresh_timer->interval() != intervalMs)
            m_refresh_timer->start(intervalMs);
    }
    else if (m_refresh_timer->isActive())
        m_refresh_timer->stop();
}

void QueryView::focusResults()
{
    // The page that is showing, not always the flat list: "Table View" raises
    // the pane and expects the table to be what the user sees and can steer.
    QTableView *view = currentView();

    view->setFocus(Qt::OtherFocusReason);

    if ((view == m_results_view) && view->model() &&
        (view->model()->rowCount() > 0) && !view->currentIndex().isValid())
        view->setCurrentIndex(view->model()->index(0, 0));
}

void QueryView::ensureDetailDialog()
{
    if (m_detail)
        return;

    m_detail = new QueryDetailDialog(this);

    connect(m_detail, &QueryDetailDialog::refreshRequested,
            this, &QueryView::refreshRequested);
    connect(m_detail, &QueryDetailDialog::getRequested,
            this, &QueryView::getRequested);
    connect(m_detail, &QueryDetailDialog::getNextRequested,
            this, &QueryView::getNextRequested);
    connect(m_detail, &QueryDetailDialog::walkRequested,
            this, &QueryView::walkRequested);
    connect(m_detail, &QueryDetailDialog::tableRequested,
            this, &QueryView::tableRequested);
    connect(m_detail, &QueryDetailDialog::setValueRequested,
            this, &QueryView::setValueRequested);
    connect(m_detail, &QueryDetailDialog::stepRequested,
            this, &QueryView::stepDetail);
    // The inspector's context-menu conveniences ride the same signals
    // the row and cell menus use, so every surface ends in the same
    // slots.
    connect(m_detail, &QueryDetailDialog::watchRequested,
            this, &QueryView::watchRequested);
    connect(m_detail, &QueryDetailDialog::findInTreeRequested,
            this, &QueryView::findInTreeRequested);
}

void QueryView::showDetails(const QModelIndex &index)
{
    if (!index.isValid())
        return;

    const QModelIndex source = m_results_proxy->mapToSource(index);
    if (!source.isValid() || (source.row() >= m_results->rowCount()))
        return;

    ensureDetailDialog();
    m_detail_bound = DetailBound::Results;
    m_detail->showEntry(m_results->entryAt(source.row()));
}

void QueryView::showCellDetails(const QModelIndex &index, bool present)
{
    if (!index.isValid())
        return;

    const QModelIndex source = m_table_proxy->mapToSource(index);
    if (!source.isValid())
        return;

    const QString oid = m_table->cellOid(source.row(), source.column());
    const int syntax = m_table->cellSyntax(source.row(), source.column());
    if (oid.isEmpty() || syntax == 0)
        return;

    // Remember what the window is about to show, so the refresh answer
    // arriving from the agent rebinds only the cell it belongs to.
    m_detail_cell_oid = QueryResultModel::normalizeOid(oid);
    emit cellDetailsRequested(oid, syntax,
                              m_table->cellRaw(source.row(), source.column()),
                              source.data(Qt::DisplayRole).toString(),
                              present);
}

void QueryView::showCellEntry(const QueryResultEntry &entry, bool present)
{
    if (present)
    {
        ensureDetailDialog();
        m_detail_bound = DetailBound::Table;
    }
    else
    {
        // The answer to a scoped refresh: it belongs to the cell the
        // window shows or it arrived after the operator moved on.
        if (!m_detail || !m_detail->isVisible() ||
            m_detail_bound != DetailBound::Table ||
            entry.oid != m_detail_cell_oid)
            return;
    }
    m_detail->showEntry(entry, present);
}

void QueryView::stepDetail(int delta)
{
    // The detail window is a lens onto a surface: stepping moves that
    // surface's current cell, and the currentChanged hook rebinds the
    // window through the same path as a mouse click. Focus stays in the
    // detail window.
    if (!m_detail || !m_detail->isVisible())
        return;

    if (m_detail_bound == DetailBound::Table)
    {
        // Instances are rows in the table's normal orientation and
        // columns after a rotation; stepping walks the instance axis.
        const QModelIndex current = m_table_view->currentIndex();
        if (!current.isValid())
            return;
        const int instances = m_table->isRotated()
                                  ? m_table_proxy->columnCount()
                                  : m_table_proxy->rowCount();
        if (instances <= 0)
            return;
        const int at = m_table->isRotated() ? current.column()
                                            : current.row();
        const int target =
            (delta == QueryDetailDialog::StepFirst) ? 0
            : (delta == QueryDetailDialog::StepLast) ? (instances - 1)
            : qBound(0, at + delta, instances - 1);
        if (target == at)
            return;
        const QModelIndex index = m_table->isRotated()
            ? m_table_proxy->index(current.row(), target)
            : m_table_proxy->index(target, current.column());
        if (!index.isValid())
            return;
        m_table_view->selectionModel()->setCurrentIndex(
            index, QItemSelectionModel::ClearAndSelect);
        m_table_view->scrollTo(index, QAbstractItemView::PositionAtCenter);
        return;
    }

    const int rows = m_results_proxy->rowCount();
    if (rows <= 0)
        return;
    const QModelIndex current = m_results_view->currentIndex();
    const int target =
        (delta == QueryDetailDialog::StepFirst) ? 0
        : (delta == QueryDetailDialog::StepLast) ? (rows - 1)
        : qBound(0, current.row() + delta, rows - 1);
    if (target == current.row() && current.isValid())
        return;
    const QModelIndex index = m_results_proxy->index(target, 0);
    m_results_view->selectionModel()->setCurrentIndex(
        index, QItemSelectionModel::ClearAndSelect | QItemSelectionModel::Rows);
    m_results_view->scrollTo(index, QAbstractItemView::PositionAtCenter);
}

void QueryView::resizeTableColumns()
{
    // A very large table is left at the default widths: measuring thousands of
    // rows to save the user one drag is not a trade worth making.
    if (m_table_view->model() && (m_table_view->model()->rowCount() > 2000))
        return;

    m_table_view->resizeColumnsToContents();
}

void QueryView::filterChanged(const QString &text)
{
    m_results_proxy->setFilterText(text);
    m_table_proxy->setFilterText(text);
    updateCounts();
}

void QueryView::hideErrorsChanged(bool hide)
{
    m_results_proxy->setHideErrors(hide);
    m_table_proxy->setHideErrors(hide);
    updateCounts();
}

void QueryView::statusChanged(const QString &text, bool error)
{
    showMessage(text, error);
}

void QueryView::showBusy()
{
    m_busy->show();
    /* Restart, do not accumulate: the last pulse plus the interval is when the
     * bar goes away. */
    m_busy_idle->start();
}

void QueryView::showMessage(const QString &text, bool error)
{
    m_status->setText(text);

    QColor colour = palette().color(QPalette::WindowText);
    if (error)
    {
        colour = (palette().color(QPalette::Base).lightness() < 128)
                     ? QColor(0xff, 0x8a, 0x80)
                     : QColor(0xa4, 0x00, 0x22);
    }

    m_status->setStyleSheet(QStringLiteral("color: %1").arg(colour.name()));
}

void QueryView::updateCounts()
{
    QueryFilterProxy *proxy = currentProxy();
    const QAbstractItemModel *source = proxy->sourceModel();
    const int total = source ? source->rowCount() : 0;
    const int visible = proxy->rowCount();

    m_counts->setText(tr("%1 of %2 rows").arg(visible).arg(total));

    m_copy->setEnabled(visible > 0);
    m_copy_all->setEnabled(visible > 0);
    m_export->setEnabled(visible > 0);

    // A successful walk has no status to report, and a column that is empty
    // for every row is noise: it takes width from Value and teaches the user
    // to ignore the header. Show it only when a row actually carries an
    // exception or a PDU error. The inspector and the CSV keep the text either
    // way, so nothing becomes unreachable.
    const bool anyError = m_results->hasErrorEntries();

    m_results_view->setColumnHidden(QueryResultModel::StatusColumn, !anyError);
}

QString QueryView::rowsAsText(const QList<int> &rows, bool withHeader) const
{
    QAbstractItemModel *model = currentModel();
    if (!model)
        return QString();

    const QTableView *view = currentView();
    const int columns = model->columnCount();

    QStringList lines;

    if (withHeader)
    {
        QStringList header;
        for (int column = 0; column < columns; column++)
        {
            if (!view->isColumnHidden(column))
                header << model->headerData(column, Qt::Horizontal).toString();
        }
        lines << header.join(QLatin1Char('\t'));
    }

    for (int row : rows)
    {
        QStringList cells;
        for (int column = 0; column < columns; column++)
        {
            if (view->isColumnHidden(column))
                continue;

            // A value may be a multi-line octet string; a spreadsheet cell
            // cannot be, and an embedded tab would shift the columns. The
            // full (unelided) text is what a copy is for -- FullRole answers
            // the display text where the model has no better form.
            const QVariant full =
                model->index(row, column).data(QueryModelBase::FullRole);
            QString text = (full.isValid() && !full.toString().isEmpty())
                               ? full.toString()
                               : model->index(row, column)
                                     .data(Qt::DisplayRole)
                                     .toString();
            text.replace(QLatin1Char('\t'), QLatin1Char(' '));
            text.replace(QLatin1Char('\r'), QLatin1Char(' '));
            text.replace(QLatin1Char('\n'), QLatin1Char(' '));
            // The same formula guard the CSV export uses: clipboard
            // text pastes into spreadsheets too.
            cells << SnmpBExport::guardFormula(text);
        }
        lines << cells.join(QLatin1Char('\t'));
    }

    return lines.join(QLatin1Char('\n'));
}

void QueryView::copySelection()
{
    QTableView *view = currentView();
    if (!view || !view->model())
        return;

    QSet<int> selected;
    const QModelIndexList indexes = view->selectionModel()->selectedIndexes();
    for (const QModelIndex &index : indexes)
        selected.insert(index.row());

    if (selected.isEmpty())
    {
        const QModelIndex current = view->currentIndex();
        if (!current.isValid())
            return;
        selected.insert(current.row());
    }

    QList<int> rows = selected.values();
    std::sort(rows.begin(), rows.end());

    QGuiApplication::clipboard()->setText(rowsAsText(rows, false));
}

void QueryView::copyAll()
{
    QAbstractItemModel *model = currentModel();
    if (!model || (model->rowCount() == 0))
        return;

    QList<int> rows;
    rows.reserve(model->rowCount());
    for (int row = 0; row < model->rowCount(); row++)
        rows << row;

    QGuiApplication::clipboard()->setText(rowsAsText(rows, true));
}

void QueryView::focusFilter()
{
    m_filter->setFocus(Qt::ShortcutFocusReason);
    m_filter->selectAll();
}

QByteArray QueryView::resultsAsCsv() const
{
    QAbstractItemModel *model = currentModel();
    if (!model)
        return QByteArray();

    const QTableView *view = currentView();
    const int columns = model->columnCount();

    QStringList header;
    QList<QStringList> cells;
    QList<QStringList> raws;
    for (int column = 0; column < columns; column++)
    {
        if (!view->isColumnHidden(column))
            header << model->headerData(column, Qt::Horizontal).toString();
    }

    for (int row = 0; row < model->rowCount(); row++)
    {
        QStringList rowCells;
        QStringList rowRaws;
        for (int column = 0; column < columns; column++)
        {
            if (view->isColumnHidden(column))
                continue;

            const QModelIndex index = model->index(row, column);
            // The full value, not the elided line the cell shows: a clipped
            // value in a file is data loss. Models without a full form answer
            // the display text here, so nothing is repeated twice.
            const QVariant full = index.data(QueryModelBase::FullRole);
            rowCells << (full.isValid() && !full.toString().isEmpty()
                             ? full.toString()
                             : index.data(Qt::DisplayRole).toString());
            const QVariant raw = index.data(QueryModelBase::RawRole);
            rowRaws << (raw.isValid() ? raw.toString() : QString());
        }
        cells << rowCells;
        raws << rowRaws;
    }

    // toCsvWithRaw() escapes quoting, guards against formula injection and
    // emits CRLF plus a UTF-8 BOM, which is what makes Excel read it
    // correctly. Columns the model carries raw scalars for get a "(raw)"
    // twin, so a spreadsheet can chart the exact numbers.
    return SnmpBExport::toCsvWithRaw(header, cells, raws);
}

void QueryView::exportCsv()
{
    QAbstractItemModel *model = currentModel();
    if (!model || (model->rowCount() == 0))
        return;

    const QString start = AppPaths::ExportFilePath(
        QStringLiteral("snmpb-results-%1.csv")
            .arg(QDate::currentDate().toString(Qt::ISODate)));
    const QString path = QFileDialog::getSaveFileName(
        this, tr("Export Query Results"), start, tr("CSV files (*.csv)"));

    if (path.isEmpty())
        return;

    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate))
    {
        showMessage(tr("Could not write %1: %2").arg(path, file.errorString()),
                    true);
        return;
    }

    const QByteArray bytes = resultsAsCsv();
    if (file.write(bytes) != bytes.size())
    {
        showMessage(tr("Could not write %1: %2").arg(path, file.errorString()),
                    true);
        return;
    }

    showMessage(tr("Exported %1 rows to %2").arg(model->rowCount()).arg(path));
}

void QueryView::tableContextMenu(const QPoint &position)
{
    QTableView *view = qobject_cast<QTableView *>(sender());
    if (!view)
        return;

    const QModelIndex index = view->indexAt(position);
    if (!index.isValid())
        return;

    view->setCurrentIndex(index);

    // A result row carries an OID; a table-view cell gets its OID and syntax
    // from the table model, which keeps the per-cell metadata from the walk.
    QueryResultEntry entry;
    bool has_entry = false;

    if (view == m_results_view)
    {
        const QModelIndex source = m_results_proxy->mapToSource(index);
        if (source.isValid() && (source.row() < m_results->rowCount()))
        {
            entry = m_results->entryAt(source.row());
            has_entry = true;
        }
    }

    QString cell_oid;
    int cell_syntax = 0;
    QByteArray cell_raw;
    QString cell_value;
    QString cell_instance;
    if (view == m_table_view)
    {
        const QModelIndex source = m_table_proxy->mapToSource(index);
        if (source.isValid())
        {
            cell_oid = m_table->cellOid(source.row(), source.column());
            cell_syntax = m_table->cellSyntax(source.row(), source.column());
            cell_raw = m_table->cellRaw(source.row(), source.column());
            cell_value = source.data(Qt::DisplayRole).toString();
            cell_instance = m_table->rowInstance(source.row(),
                                                 source.column());
        }
    }
    const bool has_table_cell = !cell_oid.isEmpty() && cell_syntax != 0;

    const bool operational = has_entry && !entry.oid.isEmpty();
    if (operational)
        emit oidSelected(entry.oid);

    QMenu menu(this);

    QAction *details = nullptr;
    QAction *get_oid = nullptr;
    QAction *get_next_oid = nullptr;
    QAction *walk_oid = nullptr;
    QAction *table_oid = nullptr;
    QAction *set_oid = nullptr;
    QAction *watch_oid = nullptr;
    QAction *find_oid = nullptr;
    QAction *table_set = nullptr;
    QAction *cell_watch = nullptr;
    QAction *cell_find = nullptr;
    QAction *cell_details = nullptr;
    QAction *create_row = nullptr;
    QAction *delete_row = nullptr;

    if (operational)
    {
        details = menu.addAction(tr("Show Details…"));
        menu.addSeparator();
        get_oid = menu.addAction(tr("Get"));
        get_next_oid = menu.addAction(tr("Get Next"));
        walk_oid = menu.addAction(tr("Walk Subtree"));
        table_oid = menu.addAction(tr("Table View"));
        table_oid->setEnabled(!entry.tableOid.isEmpty());
        set_oid = menu.addAction(tr("Set…"));
        watch_oid = menu.addAction(tr("Add to Watches"));
        find_oid = menu.addAction(tr("Find in MIB tree"));
        menu.addSeparator();
    }
    else if (has_table_cell)
    {
        cell_details = menu.addAction(tr("Show Details…"));
        table_set = menu.addAction(tr("Set…"));
        cell_watch = menu.addAction(tr("Add to Watches"));
        cell_find = menu.addAction(tr("Find in MIB tree"));
        menu.addSeparator();
    }
    if (view == m_table_view && !m_table->rowStatusOid().isEmpty())
    {
        create_row = menu.addAction(tr("Create Row…"));
        delete_row = menu.addAction(tr("Delete Row…"));
        delete_row->setEnabled(!cell_instance.isEmpty());
        menu.addSeparator();
    }

    QAction *copy_cell = menu.addAction(tr("Copy Cell"));
    QAction *copy_row = menu.addAction(tr("Copy Row"));
    menu.addSeparator();
    QAction *copy_all = menu.addAction(tr("Copy All Rows"));

    QAction *chosen = menu.exec(view->viewport()->mapToGlobal(position));
    if (!chosen)
        return;

    if (chosen == details)
    {
        ensureDetailDialog();
        m_detail_bound = DetailBound::Results;
        m_detail->showEntry(entry);
    }
    else if (chosen == cell_details)
        showCellDetails(index, true);
    else if (chosen == get_oid)
        emit getRequested(entry.oid);
    else if (chosen == get_next_oid)
        emit getNextRequested(entry.oid);
    else if (chosen == walk_oid)
        emit walkRequested(entry.objectOid.isEmpty() ? entry.oid
                                                     : entry.objectOid);
    else if (chosen == table_oid)
        emit tableRequested(entry.tableOid);
    else if (chosen == set_oid)
    {
        const bool rawBytes =
            (entry.syntax == SyntaxTags::Octets ||
             entry.syntax == SyntaxTags::Opaque) &&
            !entry.raw.isEmpty() && entry.raw != entry.value.toUtf8();
        const QString initial =
            rawBytes ? QStringLiteral("0x") +
                           QString::fromLatin1(entry.raw.toHex())
                     : entry.value;
        emit setValueRequested(entry.oid, entry.syntax, initial);
    }
    else if (chosen == table_set)
    {
        const bool rawBytes =
            (cell_syntax == SyntaxTags::Octets ||
             cell_syntax == SyntaxTags::Opaque) &&
            !cell_raw.isEmpty() && cell_raw != cell_value.toUtf8();
        const QString initial =
            rawBytes ? QStringLiteral("0x") +
                           QString::fromLatin1(cell_raw.toHex())
                     : cell_value;
        emit setValueRequested(cell_oid, cell_syntax, initial);
    }
    else if (chosen == create_row)
    {
        bool ok = false;
        const QString suffix = QInputDialog::getText(
            this, tr("Create Row"),
            tr("Row index instance (dotted numeric):"),
            QLineEdit::Normal, QString(), &ok).trimmed();
        if (!ok)
            return;
        if (!ValidInstanceSuffix(suffix))
        {
            QMessageBox::warning(
                this, tr("Create Row"),
                tr("Invalid row index instance. Use dotted numeric arcs "
                   "such as 7 or 1.2."));
            return;
        }
        if (QMessageBox::question(
                this, tr("Create Row"),
                tr("Set %1 to createAndGo(4) for instance %2?")
                    .arg(m_table->rowStatusOid(), suffix)) == QMessageBox::Yes)
            emit rowStatusRequested(
                m_table->rowStatusOid() + QLatin1Char('.') + suffix, 4);
    }
    else if (chosen == delete_row)
    {
        if (cell_instance.isEmpty())
            return;
        if (QMessageBox::question(
                this, tr("Delete Row"),
                tr("Set %1 to destroy(6) for instance %2?")
                    .arg(m_table->rowStatusOid(), cell_instance)) == QMessageBox::Yes)
            emit rowStatusRequested(
                m_table->rowStatusOid() + QLatin1Char('.') + cell_instance, 6);
    }
    else if (chosen == watch_oid)
        emit watchRequested(entry.oid);
    else if (chosen == find_oid)
        emit findInTreeRequested(entry.objectOid.isEmpty()
                                     ? entry.oid : entry.objectOid);
    else if (chosen == cell_watch)
        emit watchRequested(cell_oid);
    else if (chosen == cell_find)
        // The tree's best-prefix match lands on the column node; the
        // instance suffix is simply not a tree node.
        emit findInTreeRequested(cell_oid);
    else if (chosen == copy_cell)
    {
        QString text = index.data(Qt::DisplayRole).toString();
        text.replace(QLatin1Char('\r'), QLatin1Char(' '));
        text.replace(QLatin1Char('\n'), QLatin1Char(' '));
        QGuiApplication::clipboard()->setText(
            SnmpBExport::guardFormula(text));
    }
    else if (chosen == copy_row)
    {
        QGuiApplication::clipboard()->setText(
            rowsAsText(QList<int>() << index.row(), false));
    }
    else if (chosen == copy_all)
    {
        copyAll();
    }
}
