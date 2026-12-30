// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The query result models decide what a user sees after a walk, and they are
// the only part of that path that can be tested without an agent. What is
// worth pinning down: OID normalisation, duplicate collapse, the exact cell
// contents, and that the filter proxy filters on every column rather than just
// the first one (which is what QSortFilterProxyModel does by default).

#include <QtTest>

#include "querymodels.h"

class TestQueryModels : public QObject
{
    Q_OBJECT

private slots:
    void normalizeOid_data();
    void normalizeOid();

    void appendAddsRowPerBinding();
    void duplicateOidKeepsOneRow();
    void duplicateOidKeepsNewestValue();
    void agentColumnSeparatesGroupRows();
    void emptyOidIsNeverMerged();
    void beginRunClearsPreviousResult();

    void cellsCarryTheExpectedColumns();
    void errorEntriesAreMarked();
    void monospaceAppliesToOidAndValue();

    void proxyMatchesEveryColumn();
    void proxyIsCaseInsensitive();
    void proxyHidesErrors();
    void proxyFiltersRowsAddedAfterTheFilter();
    void proxySortsIndexNumerically();
    void valueTooltipCarriesTheRawScalar();
    void tooltipEscapesMarkup();
    void valueSortsNumerically();

    void tableModelStartsEmpty();
    void tableModelExposesColumnsAndInstances();
    void tableModelFillsMissingCells();
    void resultModelCarriesFullAndRawValues();
    void tableModelCarriesRawPerCell();
    void tableModelRotates();
    void tableModelCarriesCellMetadata();
    void tableModelPatchesCellByOid();

    void statusIsEmittedOnce();
};

static QueryResultEntry entry(const QString &oid, const QString &name,
                              const QString &type, const QString &value,
                              const QString &status = QString())
{
    QueryResultEntry e;
    e.oid = oid;
    e.name = name;
    e.type = type;
    e.value = value;
    e.status = status;
    return e;
}

void TestQueryModels::normalizeOid_data()
{
    QTest::addColumn<QString>("input");
    QTest::addColumn<QString>("expected");

    QTest::newRow("leading dot") << ".1.3.6.1.2.1.1.5.0" << "1.3.6.1.2.1.1.5.0";
    QTest::newRow("already bare") << "1.3.6.1.2.1.1.5.0" << "1.3.6.1.2.1.1.5.0";
    QTest::newRow("empty") << "" << "";
    QTest::newRow("dot only") << "." << "";
}

void TestQueryModels::normalizeOid()
{
    QFETCH(QString, input);
    QFETCH(QString, expected);

    QCOMPARE(QueryResultModel::normalizeOid(input), expected);
}

void TestQueryModels::appendAddsRowPerBinding()
{
    QueryResultModel model;

    QCOMPARE(model.appendEntry(
                 entry(".1.3.6.1.2.1.1.1.0", "sysDescr.0", "DisplayString", "x")),
             0);
    QCOMPARE(model.appendEntry(
                 entry(".1.3.6.1.2.1.1.3.0", "sysUpTime.0", "TimeTicks", "12")),
             1);

    QCOMPARE(model.rowCount(), 2);
    QCOMPARE(model.duplicateCount(), 0);
}

void TestQueryModels::duplicateOidKeepsOneRow()
{
    QueryResultModel model;

    model.appendEntry(entry(".1.3.6.1.2.1.2.2.1.1.1", "ifIndex.1", "InterfaceIndex", "1"));
    const int second =
        model.appendEntry(entry("1.3.6.1.2.1.2.2.1.1.1", "ifIndex.1", "InterfaceIndex", "1"));

    // The second call names the same OID without the leading dot; normalisation
    // has to make the two identical or every walk grows by its own overlap.
    QCOMPARE(second, 0);
    QCOMPARE(model.rowCount(), 1);
    QCOMPARE(model.duplicateCount(), 1);
}

void TestQueryModels::duplicateOidKeepsNewestValue()
{
    QueryResultModel model;

    model.appendEntry(entry("1.3.6.1.2.1.2.2.1.10.1", "ifInOctets.1", "Counter32", "10"));
    model.appendEntry(entry("1.3.6.1.2.1.2.2.1.10.1", "ifInOctets.1", "Counter32", "2147483648"));

    QCOMPARE(model.rowCount(), 1);
    QCOMPARE(model.data(model.index(0, QueryResultModel::ValueColumn)).toString(),
             QStringLiteral("2147483648"));
}

void TestQueryModels::agentColumnSeparatesGroupRows()
{
    QueryResultModel model;
    QueryResultEntry first = entry("1.3.6.1.2.1.1.5.0", "sysName.0",
                                   "DisplayString", "a");
    first.agent = QStringLiteral("192.0.2.10/161");
    QueryResultEntry second = first;
    second.agent = QStringLiteral("192.0.2.11/161");
    second.value = QStringLiteral("b");
    model.appendEntry(first);
    model.appendEntry(second);
    QCOMPARE(model.rowCount(), 2);
    QCOMPARE(model.duplicateCount(), 0);
    QCOMPARE(model.data(model.index(0, QueryResultModel::AgentColumn)).toString(),
             QStringLiteral("192.0.2.10/161"));
    QCOMPARE(model.data(model.index(1, QueryResultModel::AgentColumn)).toString(),
             QStringLiteral("192.0.2.11/161"));
    QCOMPARE(model.headerData(QueryResultModel::AgentColumn,
                              Qt::Horizontal).toString(),
             QStringLiteral("Agent"));
    model.appendEntry(first);
    QCOMPARE(model.rowCount(), 2);
    QCOMPARE(model.duplicateCount(), 1);
}

void TestQueryModels::emptyOidIsNeverMerged()
{
    QueryResultModel model;

    model.appendEntry(entry(QString(), QString(), QString(), "first"));
    model.appendEntry(entry(QString(), QString(), QString(), "second"));

    // Two unresolved rows are two rows: merging them would silently drop data.
    QCOMPARE(model.rowCount(), 2);
    QCOMPARE(model.duplicateCount(), 0);
}

void TestQueryModels::beginRunClearsPreviousResult()
{
    QueryResultModel model;

    model.appendEntry(entry("1.3.6.1.2.1.1.1.0", "sysDescr.0", "DisplayString", "x"));
    model.appendEntry(entry("1.3.6.1.2.1.1.1.0", "sysDescr.0", "DisplayString", "y"));
    QCOMPARE(model.duplicateCount(), 1);

    model.beginRun(QStringLiteral("Query started"));

    QCOMPARE(model.rowCount(), 0);
    QCOMPARE(model.duplicateCount(), 0);
    QCOMPARE(model.status(), QStringLiteral("Query started"));
}

void TestQueryModels::cellsCarryTheExpectedColumns()
{
    QueryResultModel model;
    model.appendEntry(entry(".1.3.6.1.2.1.1.5.0", "sysName.0", "DisplayString",
                            "lab-agent"));
    model.appendEntry(entry(".1.3.6.1.2.1.1.6.0", "sysLocation.0", "DisplayString",
                            "rack 1"));

    QCOMPARE(model.columnCount(), int(QueryResultModel::ColumnCount));
    QCOMPARE(model.headerData(QueryResultModel::ObjectColumn, Qt::Horizontal).toString(),
             QStringLiteral("Object"));
    QCOMPARE(model.headerData(QueryResultModel::ValueColumn, Qt::Horizontal).toString(),
             QStringLiteral("Value"));

    // Row numbers are 1-based and do not come from the model's row index, which
    // changes when the view sorts.
    QCOMPARE(model.data(model.index(1, QueryResultModel::IndexColumn)).toString(),
             QStringLiteral("2"));

    QCOMPARE(model.data(model.index(0, QueryResultModel::ObjectColumn)).toString(),
             QStringLiteral("sysName.0"));
    QCOMPARE(model.data(model.index(0, QueryResultModel::OidColumn)).toString(),
             QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QCOMPARE(model.data(model.index(0, QueryResultModel::TypeColumn)).toString(),
             QStringLiteral("DisplayString"));
    QCOMPARE(model.data(model.index(0, QueryResultModel::ValueColumn)).toString(),
             QStringLiteral("lab-agent"));
    QCOMPARE(model.data(model.index(0, QueryResultModel::StatusColumn)).toString(),
             QString());
}

void TestQueryModels::errorEntriesAreMarked()
{
    QueryResultModel model;
    model.appendEntry(entry("1.3.6.1.2.1.1.1.0", "sysDescr.0", "DisplayString", "x"));
    model.appendEntry(entry("1.3.6.1.2.1.99.1.0", QString(), QString(), QString(),
                            "No Such Object"));

    QCOMPARE(model.data(model.index(0, 0), QueryModelBase::ErrorRole).toBool(), false);
    QCOMPARE(model.data(model.index(1, 0), QueryModelBase::ErrorRole).toBool(), true);
    QCOMPARE(model.data(model.index(1, QueryResultModel::StatusColumn)).toString(),
             QStringLiteral("No Such Object"));
}

void TestQueryModels::monospaceAppliesToOidAndValue()
{
    QueryResultModel model;
    model.appendEntry(entry("1.3.6.1.2.1.1.5.0", "sysName.0", "DisplayString", "x"));

    QCOMPARE(model.data(model.index(0, QueryResultModel::OidColumn),
                        QueryModelBase::MonospaceRole).toBool(), true);
    QCOMPARE(model.data(model.index(0, QueryResultModel::ValueColumn),
                        QueryModelBase::MonospaceRole).toBool(), true);
    QCOMPARE(model.data(model.index(0, QueryResultModel::ObjectColumn),
                        QueryModelBase::MonospaceRole).toBool(), false);
}

void TestQueryModels::proxyMatchesEveryColumn()
{
    QueryResultModel model;
    QueryFilterProxy proxy;
    proxy.setSourceModel(&model);

    model.appendEntry(entry("1.3.6.1.2.1.1.5.0", "sysName.0", "DisplayString",
                            "lab-agent"));
    model.appendEntry(entry("1.3.6.1.2.1.2.1.0", "ifNumber.0", "Integer32", "2"));
    model.appendEntry(entry("1.3.6.1.2.1.31.1.1.1.1.7", "ifName.7", "DisplayString",
                            "GigabitEthernet0/7"));

    // One row matches in the value column, one in the name column and one in
    // the OID column: filtering must look at all of them.
    proxy.setFilterText(QStringLiteral("lab-agent"));
    QCOMPARE(proxy.rowCount(), 1);

    proxy.setFilterText(QStringLiteral("ifNumber"));
    QCOMPARE(proxy.rowCount(), 1);

    proxy.setFilterText(QStringLiteral("1.3.6.1.2.1.31.1.1.1.1"));
    QCOMPARE(proxy.rowCount(), 1);

    proxy.setFilterText(QStringLiteral("GigabitEthernet"));
    QCOMPARE(proxy.rowCount(), 1);

    proxy.setFilterText(QString());
    QCOMPARE(proxy.rowCount(), 3);
}

void TestQueryModels::proxyIsCaseInsensitive()
{
    QueryResultModel model;
    QueryFilterProxy proxy;
    proxy.setSourceModel(&model);

    model.appendEntry(entry("1.3.6.1.2.1.1.5.0", "sysName.0", "DisplayString",
                            "Snmp-Agent-01"));

    proxy.setFilterText(QStringLiteral("SNMP-AGENT"));
    QCOMPARE(proxy.rowCount(), 1);
}

void TestQueryModels::proxyHidesErrors()
{
    QueryResultModel model;
    QueryFilterProxy proxy;
    proxy.setSourceModel(&model);

    model.appendEntry(entry("1.3.6.1.2.1.1.5.0", "sysName.0", "DisplayString", "x"));
    model.appendEntry(entry("1.3.6.1.2.1.99.1.0", QString(), QString(), QString(),
                            "No Such Object"));

    QCOMPARE(proxy.rowCount(), 2);

    proxy.setHideErrors(true);
    QCOMPARE(proxy.rowCount(), 1);
    QCOMPARE(proxy.index(0, QueryResultModel::ObjectColumn).data().toString(),
             QStringLiteral("sysName.0"));

    proxy.setHideErrors(false);
    QCOMPARE(proxy.rowCount(), 2);
}

void TestQueryModels::proxyFiltersRowsAddedAfterTheFilter()
{
    QueryResultModel model;
    QueryFilterProxy proxy;
    proxy.setSourceModel(&model);

    // A user types in the filter and then starts a walk: every row arrives
    // after the filter is in place.
    proxy.setFilterText(QStringLiteral("ifName"));
    QCOMPARE(proxy.rowCount(), 0);

    model.appendEntry(entry("1.3.6.1.2.1.31.1.1.1.1.1", "ifName.1",
                            "DisplayString", "eth0"));
    model.appendEntry(entry("1.3.6.1.2.1.1.5.0", "sysName.0",
                            "DisplayString", "lab-agent"));

    QCOMPARE(proxy.rowCount(), 1);
    QCOMPARE(proxy.index(0, QueryResultModel::ObjectColumn).data().toString(),
             QStringLiteral("ifName.1"));
}

void TestQueryModels::proxySortsIndexNumerically()
{
    QueryResultModel model;
    QueryFilterProxy proxy;
    proxy.setSourceModel(&model);
    proxy.setSortRole(Qt::UserRole);

    // Twelve rows: as text, "10" would sort before "2" and the # column would
    // look shuffled after the tenth result.
    for (int i = 1; i <= 12; i++)
        model.appendEntry(entry(QStringLiteral("1.3.6.1.2.1.2.2.1.1.%1").arg(i),
                                QStringLiteral("ifIndex.%1").arg(i),
                                QStringLiteral("InterfaceIndex"),
                                QString::number(i)));

    proxy.sort(QueryResultModel::IndexColumn, Qt::AscendingOrder);

    for (int row = 0; row < proxy.rowCount(); row++)
    {
        QCOMPARE(proxy.index(row, QueryResultModel::IndexColumn).data().toString(),
                 QString::number(row + 1));
    }
}

void TestQueryModels::valueTooltipCarriesTheRawScalar()
{
    QueryResultModel model;

    QueryResultEntry e = entry(QStringLiteral("1.3.6.1.2.1.2.2.1.5.2"),
                               QStringLiteral("ifSpeed.2"),
                               QStringLiteral("Gauge32"),
                               QStringLiteral("10000000 bits/s"));
    e.valueFull = QStringLiteral("10000000 bits/s");
    e.valueRaw = QStringLiteral("10000000");
    e.unit = QStringLiteral("bits/s");
    e.valueKind = 4;  // ValueFormatting::Kind::Gauge
    model.appendEntry(e);

    const QModelIndex cell = model.index(0, QueryResultModel::ValueColumn);

    // The cell keeps the unit, the tooltip adds the exact scalar: "what did
    // the agent actually send" is answered without another query.
    QCOMPARE(cell.data().toString(), QStringLiteral("10000000 bits/s"));
    QVERIFY(cell.data(Qt::ToolTipRole).toString().contains(
        QStringLiteral("raw: 10000000")));
}

void TestQueryModels::tooltipEscapesMarkup()
{
    QueryResultModel model;
    QueryResultEntry e = entry(QStringLiteral("1.3.6.1.2.1.1.1.0"),
                               QStringLiteral("sysDescr.0"),
                               QStringLiteral("DisplayString"),
                               QStringLiteral("<img src=\"file:///etc/passwd\">"));
    e.valueFull = e.value;
    model.appendEntry(e);

    const QModelIndex cell = model.index(0, QueryResultModel::ValueColumn);
    const QString tip = cell.data(Qt::ToolTipRole).toString();
    QVERIFY2(!tip.contains(QStringLiteral("<img")),
             "agent text must not reach QToolTip as HTML");
    QVERIFY(tip.contains(QStringLiteral("&lt;img")));
}

void TestQueryModels::valueSortsNumerically()
{
    QueryResultModel model;
    QueryFilterProxy proxy;
    proxy.setSourceModel(&model);
    proxy.setSortRole(Qt::UserRole);

    const QVector<quint64> counters{9, 10, 100, 1001};

    for (const quint64 counter : counters)
    {
        QueryResultEntry e = entry(
            QStringLiteral("1.3.6.1.2.1.2.2.1.10.%1").arg(counter),
            QStringLiteral("ifInOctets.%1").arg(counter),
            QStringLiteral("Counter32"), QString::number(counter));
        e.valueFull = QString::number(counter);
        e.valueRaw = QString::number(counter);
        e.valueKind = 2;  // ValueFormatting::Kind::Counter
        model.appendEntry(e);
    }

    proxy.sort(QueryResultModel::ValueColumn, Qt::AscendingOrder);

    // As text, 1001 and 100 would sort before 10.
    QCOMPARE(proxy.rowCount(), 4);
    QCOMPARE(proxy.index(0, QueryResultModel::ValueColumn).data().toString(),
             QStringLiteral("9"));
    QCOMPARE(proxy.index(1, QueryResultModel::ValueColumn).data().toString(),
             QStringLiteral("10"));
    QCOMPARE(proxy.index(2, QueryResultModel::ValueColumn).data().toString(),
             QStringLiteral("100"));
    QCOMPARE(proxy.index(3, QueryResultModel::ValueColumn).data().toString(),
             QStringLiteral("1001"));
}

void TestQueryModels::tableModelStartsEmpty()
{
    QueryTableModel model;

    QCOMPARE(model.rowCount(), 0);
    QCOMPARE(model.columnCount(), 1);   // just the instance column
}

void TestQueryModels::tableModelExposesColumnsAndInstances()
{
    QueryTableModel model;
    model.beginTable(QStringLiteral("Instance"),
                     QStringList() << "ifIndex" << "ifDescr" << "ifType");

    QCOMPARE(model.columnCount(), 4);
    QCOMPARE(model.headerData(0, Qt::Horizontal).toString(),
             QStringLiteral("Instance"));
    QCOMPARE(model.headerData(2, Qt::Horizontal).toString(),
             QStringLiteral("ifDescr"));

    model.appendRow(QStringLiteral("7"),
                    QStringList() << "7" << "GigabitEthernet0/7" << "6");

    QCOMPARE(model.rowCount(), 1);
    QCOMPARE(model.data(model.index(0, 0)).toString(), QStringLiteral("7"));
    QCOMPARE(model.data(model.index(0, 2)).toString(),
             QStringLiteral("GigabitEthernet0/7"));
}

void TestQueryModels::tableModelFillsMissingCells()
{
    QueryTableModel model;
    model.beginTable(QStringLiteral("Instance"),
                     QStringList() << "ifIndex" << "ifAlias");

    // Sparse rows are normal: an agent answers notAvailable for the cells it
    // does not implement, so a short cell list must not shift the columns.
    model.appendRow(QStringLiteral("3"), QStringList() << "3");

    QCOMPARE(model.data(model.index(0, 1)).toString(), QStringLiteral("3"));
    QCOMPARE(model.data(model.index(0, 2)).toString(),
             QStringLiteral("not available"));
}

void TestQueryModels::resultModelCarriesFullAndRawValues()
{
    QueryResultModel model;

    // A long value: the cell clips it, the FullRole must not.
    QueryResultEntry e = entry(QStringLiteral("1.3.6.1.2.1.1.5.0"),
                               QStringLiteral("sysName.0"),
                               QStringLiteral("DisplayString"),
                               QStringLiteral("lab-snmpd"));
    e.valueFull = QStringLiteral("lab-snmpd.example.lan (pre-elided long form)");
    e.valueRaw = QStringLiteral("6c 61 62 2d 73 6e 6d 70 64");
    model.appendEntry(e);

    const QModelIndex value =
        model.index(0, QueryResultModel::ValueColumn);
    QCOMPARE(value.data(QueryModelBase::FullRole).toString(),
             QStringLiteral("lab-snmpd.example.lan (pre-elided long form)"));
    QCOMPARE(value.data(QueryModelBase::RawRole).toString(),
             QStringLiteral("6c 61 62 2d 73 6e 6d 70 64"));

    // Non-value columns have no raw form; their full form is the display text
    // so a CSV writer can ask one role and never repeat a value twice.
    const QModelIndex type = model.index(0, QueryResultModel::TypeColumn);
    QCOMPARE(type.data(QueryModelBase::FullRole).toString(),
             QStringLiteral("DisplayString"));
    QVERIFY(type.data(QueryModelBase::RawRole).toString().isEmpty());
}

void TestQueryModels::tableModelCarriesRawPerCell()
{
    QueryTableModel model;
    model.beginTable(QStringLiteral("Instance"),
                     QStringList() << "ifIndex" << "ifSpeed");

    model.appendRow(QStringLiteral("7"),
                    QStringList() << "7" << "1 Gb/s",
                    QStringList() << "7" << "1000000000");

    QCOMPARE(model.index(0, 1).data(QueryModelBase::RawRole).toString(),
             QStringLiteral("7"));
    QCOMPARE(model.index(0, 2).data(QueryModelBase::RawRole).toString(),
             QStringLiteral("1000000000"));
    // The instance column already IS the raw index: no twin for it.
    QVERIFY(model.index(0, 0).data(QueryModelBase::RawRole).toString().isEmpty());

    // A row without raws (older caller, or all "not available") answers empty.
    model.appendRow(QStringLiteral("8"), QStringList() << "8");
    QVERIFY(model.index(1, 1).data(QueryModelBase::RawRole).toString().isEmpty());
    // And the short-row padding still applies to the raw list.
    QCOMPARE(model.index(1, 1).data().toString(), QStringLiteral("8"));
    QCOMPARE(model.index(1, 2).data().toString(), QStringLiteral("not available"));
}

void TestQueryModels::tableModelRotates()
{
    QueryTableModel model;
    model.setTableOid(QStringLiteral("1.3.6.1.2.1.2.2"));
    model.beginTable(QStringLiteral("Instance"),
                     QStringList() << "ifIndex" << "ifDescr" << "ifType");
    model.appendRow(QStringLiteral("7"),
                    QStringList() << "7" << "GigabitEthernet0/7" << "6",
                    QStringList() << "7" << "GigabitEthernet0/7" << "6");
    model.appendRow(QStringLiteral("8"),
                    QStringList() << "8" << "eth0" << "6",
                    QStringList() << "8" << "eth0" << "6");

    model.setRotated(true);
    QVERIFY(model.isRotated());
    QCOMPARE(model.rowCount(), 3);
    QCOMPARE(model.columnCount(), 2);
    QCOMPARE(model.headerData(0, Qt::Horizontal).toString(), QStringLiteral("7"));
    QCOMPARE(model.headerData(1, Qt::Horizontal).toString(), QStringLiteral("8"));
    QCOMPARE(model.headerData(0, Qt::Vertical).toString(), QStringLiteral("ifIndex"));
    QCOMPARE(model.headerData(1, Qt::Vertical).toString(), QStringLiteral("ifDescr"));
    QCOMPARE(model.data(model.index(1, 0)).toString(),
             QStringLiteral("GigabitEthernet0/7"));
    QCOMPARE(model.data(model.index(1, 1)).toString(), QStringLiteral("eth0"));
    QCOMPARE(model.data(model.index(1, 0), QueryModelBase::RawRole).toString(),
             QStringLiteral("GigabitEthernet0/7"));
    QCOMPARE(model.tableOid(), QStringLiteral("1.3.6.1.2.1.2.2"));

    // A row arriving while the table is rotated adds an instance column.
    model.appendRow(QStringLiteral("9"),
                    QStringList() << "9" << "eth1" << "6");
    QCOMPARE(model.columnCount(), 3);
    QCOMPARE(model.data(model.index(1, 2)).toString(), QStringLiteral("eth1"));

    model.setRotated(false);
    QVERIFY(!model.isRotated());
    QCOMPARE(model.rowCount(), 3);
    QCOMPARE(model.columnCount(), 4);
}

void TestQueryModels::tableModelCarriesCellMetadata()
{
    QueryTableModel model;
    model.beginTable(QStringLiteral("Instance"),
                     QStringList() << "ifIndex" << "ifDescr" << "ifType");
    model.appendRow(
        QStringLiteral("7"),
        QStringList() << "7" << "GigabitEthernet0/7" << "6",
        QStringList() << "7" << "GigabitEthernet0/7" << "6",
        QStringList() << "1.3.6.1.2.1.2.2.1.1.7"
                      << "1.3.6.1.2.1.2.2.1.2.7"
                      << "1.3.6.1.2.1.2.2.1.3.7",
        QVector<int>() << 2 << 4 << 2,
        QVector<QByteArray>() << QByteArray("7")
                              << QByteArray("GigabitEthernet0/7")
                              << QByteArray("6"));

    QVERIFY(model.cellOid(0, 0).isEmpty());
    QCOMPARE(model.cellOid(0, 2), QStringLiteral("1.3.6.1.2.1.2.2.1.2.7"));
    QCOMPARE(model.cellSyntax(0, 2), 4);
    QCOMPARE(model.cellRaw(0, 2), QByteArray("GigabitEthernet0/7"));

    model.setRotated(true);
    QCOMPARE(model.cellOid(1, 0), QStringLiteral("1.3.6.1.2.1.2.2.1.2.7"));
    QCOMPARE(model.cellSyntax(1, 0), 4);
    QCOMPARE(model.cellRaw(1, 0), QByteArray("GigabitEthernet0/7"));
}

void TestQueryModels::tableModelPatchesCellByOid()
{
    QueryTableModel model;
    model.beginTable(QStringLiteral("Instance"),
                     QStringList() << "ifIndex" << "ifDescr");
    model.appendRow(
        QStringLiteral("7"),
        QStringList() << "7" << "GigabitEthernet0/7",
        QStringList() << "7" << "GigabitEthernet0/7",
        QStringList() << "1.3.6.1.2.1.2.2.1.1.7"
                      << "1.3.6.1.2.1.2.2.1.2.7",
        QVector<int>() << 2 << 4,
        QVector<QByteArray>() << QByteArray("7")
                              << QByteArray("GigabitEthernet0/7"));

    // An OID the table does not hold: refused, nothing changes.
    QueryResultEntry miss;
    miss.oid = QStringLiteral("1.3.6.1.2.1.2.2.1.2.99");
    miss.value = QStringLiteral("nowhere");
    QVERIFY(!model.patchCellByOid(miss));
    QCOMPARE(model.data(model.index(0, 2)).toString(),
             QStringLiteral("GigabitEthernet0/7"));

    // A refresh answer rewrites the cell that holds the OID.
    QueryResultEntry patch;
    patch.oid = QStringLiteral("1.3.6.1.2.1.2.2.1.2.7");
    patch.value = QStringLiteral("Uplink 7");
    patch.valueRaw = QStringLiteral("Uplink 7 (raw)");
    patch.raw = QByteArray("Uplink 7");
    QVERIFY(model.patchCellByOid(patch));
    QCOMPARE(model.data(model.index(0, 2)).toString(),
             QStringLiteral("Uplink 7"));
    QCOMPARE(model.data(model.index(0, 2), QueryModelBase::RawRole).toString(),
             QStringLiteral("Uplink 7 (raw)"));
    QCOMPARE(model.cellRaw(0, 2), QByteArray("Uplink 7"));

    // An error answer reaches the caller but leaves the shown value.
    QueryResultEntry failure = patch;
    failure.status = QStringLiteral("Timeout");
    QVERIFY(model.patchCellByOid(failure));
    QCOMPARE(model.data(model.index(0, 2)).toString(),
             QStringLiteral("Uplink 7"));

    // Rotated: the same cell, named in the other orientation.
    model.setRotated(true);
    patch.value = QStringLiteral("Rotated 7");
    QVERIFY(model.patchCellByOid(patch));
    QCOMPARE(model.data(model.index(1, 0)).toString(),
             QStringLiteral("Rotated 7"));
}

void TestQueryModels::statusIsEmittedOnce()
{
    QueryResultModel model;
    QSignalSpy spy(&model, &QueryModelBase::statusChanged);

    model.setStatus(QStringLiteral("Query started"));
    model.setStatus(QStringLiteral("Query started"));

    QCOMPARE(spy.count(), 1);

    model.setStatus(QStringLiteral("Timeout"), true);
    QCOMPARE(spy.count(), 2);
    QCOMPARE(spy.last().at(1).toBool(), true);
    QVERIFY(model.statusIsError());
}

QTEST_GUILESS_MAIN(TestQueryModels)

#include "tst_querymodels.moc"
