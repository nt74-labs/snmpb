// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The query results pane: a filterable table of variable bindings.
//
// It replaces the QTextEdit the application used until 2.0.0. The text log
// could not be sorted, filtered, or copied a column at a time, and a 2 000-row
// walk turned it into an unreadable wall of HTML. Here the agent writes rows
// into a model and this widget only displays them.

#ifndef QUERYVIEW_H
#define QUERYVIEW_H

#include <QByteArray>
#include <QWidget>

class QAbstractItemModel;
class QCheckBox;
class QLabel;
class QLineEdit;
class QModelIndex;
class QPoint;
class QProgressBar;
class QSpinBox;
class QPushButton;
class QStackedWidget;
class QTableView;
class QTimer;

class QueryFilterProxy;
class QueryResultModel;
class QueryTableModel;
class QueryDetailDialog;
struct QueryResultEntry;

class QueryView : public QWidget
{
    Q_OBJECT

public:
    explicit QueryView(QWidget *parent = nullptr);
    ~QueryView() override;

    // The flat result list the agent fills for GET/NEXT/BULK/WALK/SET.
    QueryResultModel *results() const { return m_results; }

    // The instance x column matrix filled by "Table View".
    QueryTableModel *table() const { return m_table; }

    // Presents an entry the agent rebuilt for a table-view cell
    // (present), or quietly rebinds the open window when the answer
    // belongs to the cell it is showing.
    void showCellEntry(const QueryResultEntry &entry, bool present);

public slots:
    void showResultsPage();
    void showTablePage();
    void refreshTable();
    void rotateTable();

    // Puts the keyboard in the filter field (Edit -> Find in Results).
    void focusFilter();

    // Puts the keyboard on the result rows, for the arrow keys and Ctrl+C.
    void focusResults();

    // Writes the visible rows to a CSV file chosen by the user.
    void exportCsv();

    // RFC 4180 document for the rows currently visible. Exposed so a caller
    // that wants a different destination (a session file, a test) can reuse
    // the same serialisation the Export action uses.
    QByteArray resultsAsCsv() const;

    // Announces an operational message on this pane's status line
    // (error = true draws it in the error colour). Public: callers
    // outside this pane -- the credential-store fallback notice, for
    // one -- must be able to reach the status line without owning the
    // pane's private plumbing.
    void showMessage(const QString &text, bool error = false);

signals:
    // A run started or the table view was requested: the window holding this
    // pane should raise it. The pane cannot do that itself, because whether it
    // is the current page of a tab widget is its parent's business.
    void resultsActivated();

    // Operations requested from a row's detail window or its context menu.
    // The OID bar has its own signals; both end in the same Agent slots.
    void getRequested(const QString &oid);
    // The scoped form: refresh one row without replacing the results.
    void refreshRequested(const QString &oid);
    // Inspect a table-view cell: the agent rebuilds the full entry from
    // the stored metadata and answers through showCellEntry.
    void cellDetailsRequested(const QString &oid, int syntax,
                              const QByteArray &raw, const QString &value,
                              bool present);
    void getNextRequested(const QString &oid);
    void getBulkRequested(const QString &oid);
    void walkRequested(const QString &oid);
    void setValueRequested(const QString &oid, int syntax,
                           const QString &value);
    void tableRequested(const QString &oid);
    void rowStatusRequested(const QString &oid, int value);
    void stopRequested();

    // The selected result row carries an OID. The operation bar follows it, so
    // acting on a row does not mean retyping an OID that is already on screen.
    void oidSelected(const QString &oid);

    // "Add to Watches" on a result row: the row's instance OID, not whatever
    // the address bar happens to hold when the menu opens.
    void watchRequested(const QString &oid);

    // "Find in MIB tree" on a row or a table cell: the object OID without
    // the instance (for rows), or the cell OID (the tree resolves to the
    // column node). The main window selects and expands that node.
    void findInTreeRequested(const QString &oid);

private slots:
    void filterChanged(const QString &text);
    void hideErrorsChanged(bool hide);
    void statusChanged(const QString &text, bool error);
    void showBusy();
    void updateCounts();
    void autoRefreshTick();

    void copySelection();
    void copyAll();
    void tableContextMenu(const QPoint &position);
    void resizeTableColumns();

    // Double-click on a result row: the one-row inspector.
    void showDetails(const QModelIndex &index);

    // Up/Down/Home/End arriving from the open detail window move the
    // current result row in visible order.
    void stepDetail(int delta);

    // Double-click on a table-view cell: the same inspector a result row
    // has, built from the cell metadata the walk stored.
    void showCellDetails(const QModelIndex &index, bool present);

private:
    QTableView *currentView() const;
    QueryFilterProxy *currentProxy() const;
    QAbstractItemModel *currentModel() const;

    // Tab-separated text of the given rows, header line optional. Rows come
    // from the proxy, so what is copied is what is on screen.
    QString rowsAsText(const QList<int> &rows, bool withHeader) const;

    void setupView(QTableView *view, QueryFilterProxy *proxy);
    void updateTableControls();
    void ensureDetailDialog();

    QueryResultModel *m_results;
    QueryTableModel *m_table;

    QueryFilterProxy *m_results_proxy;
    QueryFilterProxy *m_table_proxy;

    QLineEdit *m_filter;
    QCheckBox *m_hide_errors;
    QPushButton *m_copy;
    QPushButton *m_copy_all;
    QPushButton *m_export;
    QPushButton *m_refresh;
    QPushButton *m_rotate;
    QCheckBox *m_refresh_auto;
    QSpinBox *m_refresh_interval;
    QTimer *m_refresh_timer;
    QStackedWidget *m_stack;
    QTableView *m_results_view;
    QTableView *m_table_view;
    QTimer *m_resize;
    QProgressBar *m_busy;
    QTimer *m_busy_idle;
    QLabel *m_status;
    QLabel *m_counts;
    QueryDetailDialog *m_detail;

    // Which surface the open inspector is a lens onto: the result rows
    // or a table-view cell. Stepping and the in-place rebind follow the
    // binding; a Get typed elsewhere rebinds nothing.
    enum class DetailBound { Results, Table };
    DetailBound m_detail_bound = DetailBound::Results;
    QString m_detail_cell_oid;
};

#endif /* QUERYVIEW_H */
