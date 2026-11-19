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
class QPushButton;
class QStackedWidget;
class QTableView;
class QTimer;

class QueryFilterProxy;
class QueryResultModel;
class QueryTableModel;

class QueryView : public QWidget
{
    Q_OBJECT

public:
    explicit QueryView(QWidget *parent = nullptr);

    // The flat result list the agent fills for GET/NEXT/BULK/WALK/SET.
    QueryResultModel *results() const { return m_results; }

    // The instance x column matrix filled by "Table View".
    QueryTableModel *table() const { return m_table; }

public slots:
    void showResultsPage();
    void showTablePage();

    // Puts the keyboard in the filter field (Edit -> Find in Results).
    void focusFilter();

    // Writes the visible rows to a CSV file chosen by the user.
    void exportCsv();

    // RFC 4180 document for the rows currently visible. Exposed so a caller
    // that wants a different destination (a session file, a test) can reuse
    // the same serialisation the Export action uses.
    QByteArray resultsAsCsv() const;

private slots:
    void filterChanged(const QString &text);
    void hideErrorsChanged(bool hide);
    void statusChanged(const QString &text, bool error);
    void updateCounts();

    void copySelection();
    void copyAll();
    void tableContextMenu(const QPoint &position);
    void resizeTableColumns();

private:
    QTableView *currentView() const;
    QueryFilterProxy *currentProxy() const;
    QAbstractItemModel *currentModel() const;

    // Tab-separated text of the given rows, header line optional. Rows come
    // from the proxy, so what is copied is what is on screen.
    QString rowsAsText(const QList<int> &rows, bool withHeader) const;

    void setupView(QTableView *view, QueryFilterProxy *proxy);
    void showMessage(const QString &text, bool error = false);

    QueryResultModel *m_results;
    QueryTableModel *m_table;

    QueryFilterProxy *m_results_proxy;
    QueryFilterProxy *m_table_proxy;

    QLineEdit *m_filter;
    QCheckBox *m_hide_errors;
    QPushButton *m_copy;
    QPushButton *m_copy_all;
    QPushButton *m_export;
    QStackedWidget *m_stack;
    QTableView *m_results_view;
    QTableView *m_table_view;
    QTimer *m_resize;
    QLabel *m_status;
    QLabel *m_counts;
};

#endif /* QUERYVIEW_H */
