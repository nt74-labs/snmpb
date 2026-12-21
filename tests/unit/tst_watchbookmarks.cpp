// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The watch model and the bookmark store: the state side of item 3.
//
// The widgets need a screen and the agent needs a wire; these two do not,
// and they are where the rules live: change detection compares the scalars
// the agent sent (not the renderings), a failed refresh keeps the last good
// value, a duplicate watch or bookmark is refused with a reason, and the
// stored list round-trips through QSettings.

#include <QtTest>

#include <QSettings>
#include <QTemporaryDir>

#include "bookmarkstore.h"
#include "valueformatter.h"
#include "watchmodel.h"

class TestWatchBookmarks : public QObject
{
    Q_OBJECT

private slots:
    // WatchModel
    void emptyModelHasNoRows();
    void duplicateOidIsRefused();
    void firstFetchIsNeverChanged();
    void changeIsDetectedOnTheScalar();
    void changedTooltipEscapesMarkup();
    void renderingFallbackWhenThereIsNoRaw();
    void failedRefreshKeepsTheLastValue();
    void rolesServeCopyAndDelegates();
    void removeWatchRemovesTheRightRow();

    // BookmarkStore
    void addAcceptsAndDefaultsTheName();
    void duplicateOidOnTheSameAgentIsRefused();
    void sameOidOnADifferentAgentIsFine();
    void renameAndRemove();
    void roundTripsThroughSettings();

private:
    static ValueFormatting::View view(const QString &pretty,
                                      const QString &raw)
    {
        ValueFormatting::View v;
        v.pretty = pretty;
        v.full = pretty;
        v.raw = raw;
        return v;
    }
};

// ---------------------------------------------------------------------------
// WatchModel
// ---------------------------------------------------------------------------

void TestWatchBookmarks::emptyModelHasNoRows()
{
    WatchModel model;

    QCOMPARE(model.rowCount(), 0);
    QCOMPARE(model.columnCount(), WatchModel::ColumnCount);
    QCOMPARE(model.headerData(WatchModel::ValueColumn, Qt::Horizontal)
                 .toString(),
             QStringLiteral("Value"));
}

void TestWatchBookmarks::duplicateOidIsRefused()
{
    WatchModel model;

    QVERIFY(model.addWatch(QStringLiteral("1.3.6.1.2.1.1.3.0")));
    QVERIFY(!model.addWatch(QStringLiteral(" 1.3.6.1.2.1.1.3.0 ")));
    QCOMPARE(model.rowCount(), 1);
}

void TestWatchBookmarks::firstFetchIsNeverChanged()
{
    WatchModel model;
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.3.0"));

    model.setWatchResult(0, view(QStringLiteral("1d 22:01:00.29"),
                                 QStringLiteral("16566029")),
                         QStringLiteral("sysUpTime.0"), QString(),
                         QString());
    QVERIFY(!model.entryAt(0).changed);
    QCOMPARE(model.index(0, WatchModel::ValueColumn).data().toString(),
             QStringLiteral("1d 22:01:00.29"));
}

void TestWatchBookmarks::changeIsDetectedOnTheScalar()
{
    WatchModel model;
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.3.0"));
    model.setWatchResult(0, view(QStringLiteral("1d 22:01:00.29"),
                                 QStringLiteral("16566029")),
                         QStringLiteral("sysUpTime.0"), QString(),
                         QString());

    // A render-only difference is not the question: the centiseconds the
    // agent sent decide.
    model.setWatchResult(0, view(QStringLiteral("1d 22:01:00.30"),
                                 QStringLiteral("16566030")),
                         QStringLiteral("sysUpTime.0"), QString(),
                         model.entryAt(0).comparable());
    QVERIFY(model.entryAt(0).changed);
    QCOMPARE(model.index(0, WatchModel::ChangedColumn).data().toString(),
             QStringLiteral("changed"));
    QCOMPARE(model.index(0, WatchModel::ValueColumn)
                 .data(Qt::ToolTipRole).toString(),
             QStringLiteral("16566030\nprevious: 16566029"));
}

void TestWatchBookmarks::changedTooltipEscapesMarkup()
{
    WatchModel model;
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.5.0"));
    model.setWatchResult(0, view(QStringLiteral("plain"), QString()),
                         QStringLiteral("sysName.0"), QString(), QString());
    model.setWatchResult(0, view(QStringLiteral("<i>old</i>"), QString()),
                         QStringLiteral("sysName.0"), QString(),
                         model.entryAt(0).comparable());
    QVERIFY(model.entryAt(0).changed);

    const QString tip = model.index(0, WatchModel::ValueColumn)
                            .data(Qt::ToolTipRole).toString();
    QVERIFY2(!tip.contains(QStringLiteral("<i>")),
             "agent text must not reach QToolTip as HTML");
    QVERIFY(tip.contains(QStringLiteral("&lt;i&gt;old&lt;/i&gt;")));
}

void TestWatchBookmarks::renderingFallbackWhenThereIsNoRaw()
{
    WatchModel model;
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.5.0"));

    // A text value with no raw form: the rendering is what there is to
    // compare, so the change detection uses it.
    model.setWatchResult(0, view(QStringLiteral("lab-a"), QString()),
                         QStringLiteral("sysName.0"), QString(), QString());
    model.setWatchResult(0, view(QStringLiteral("lab-b"), QString()),
                         QStringLiteral("sysName.0"), QString(),
                         model.entryAt(0).comparable());
    QVERIFY(model.entryAt(0).changed);

    // The same rendering again is not a change.
    model.setWatchResult(0, view(QStringLiteral("lab-b"), QString()),
                         QStringLiteral("sysName.0"), QString(),
                         model.entryAt(0).comparable());
    QVERIFY(!model.entryAt(0).changed);
}

void TestWatchBookmarks::failedRefreshKeepsTheLastValue()
{
    WatchModel model;
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.3.0"));
    model.setWatchResult(0, view(QStringLiteral("1d 22:01:00.29"),
                                 QStringLiteral("16566029")),
                         QStringLiteral("sysUpTime.0"), QString(), QString());

    // The agent stops answering: the row keeps the last good value, the
    // status names the cause, and the value cell is not marked changed.
    model.setWatchResult(0, ValueFormatting::View(),
                         QStringLiteral("sysUpTime.0"),
                         QStringLiteral("Timeout: no response"),
                         model.entryAt(0).comparable());

    QCOMPARE(model.entryAt(0).value, QStringLiteral("1d 22:01:00.29"));
    QCOMPARE(model.entryAt(0).status, QStringLiteral("Timeout: no response"));
    QVERIFY(!model.entryAt(0).changed);
    QVERIFY(model.index(0, WatchModel::StatusColumn)
                .data(QueryModelBase::ErrorRole).toBool());
    QVERIFY(!model.index(0, WatchModel::ValueColumn)
                 .data(QueryModelBase::ErrorRole).toBool());
}

void TestWatchBookmarks::rolesServeCopyAndDelegates()
{
    WatchModel model;
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.3.0"),
                   QStringLiteral("sysUpTime.0"));
    model.setWatchResult(0, view(QStringLiteral("1d 22:01:00.29"),
                                 QStringLiteral("16566029")),
                         QStringLiteral("sysUpTime.0"), QString(), QString());

    const QModelIndex value = model.index(0, WatchModel::ValueColumn);
    QCOMPARE(value.data(QueryModelBase::FullRole).toString(),
             QStringLiteral("1d 22:01:00.29"));
    QCOMPARE(value.data(QueryModelBase::RawRole).toString(),
             QStringLiteral("16566029"));
    QVERIFY(value.data(QueryModelBase::MonospaceRole).toBool());

    const QModelIndex oid = model.index(0, WatchModel::OidColumn);
    QVERIFY(oid.data(QueryModelBase::MonospaceRole).toBool());
    QCOMPARE(oid.data(QueryModelBase::RawRole).toString(), QString());

    const QModelIndex status = model.index(0, WatchModel::StatusColumn);
    QVERIFY(!status.data(QueryModelBase::ErrorRole).toBool());
}

void TestWatchBookmarks::removeWatchRemovesTheRightRow()
{
    WatchModel model;
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.3.0"));
    model.addWatch(QStringLiteral("1.3.6.1.2.1.1.5.0"));

    model.removeWatch(0);
    QCOMPARE(model.rowCount(), 1);
    QCOMPARE(model.entryAt(0).oid, QStringLiteral("1.3.6.1.2.1.1.5.0"));

    // Out of range: nothing happens, nothing crashes.
    model.removeWatch(5);
    QCOMPARE(model.rowCount(), 1);
}

// ---------------------------------------------------------------------------
// BookmarkStore
// ---------------------------------------------------------------------------

void TestWatchBookmarks::addAcceptsAndDefaultsTheName()
{
    BookmarkStore store;

    QVERIFY(store.add(QStringLiteral("lab uptime"),
                      QStringLiteral("1.3.6.1.2.1.1.3.0"),
                      QStringLiteral("lab")).isEmpty());
    QCOMPARE(store.entries().size(), 1);
    QCOMPARE(store.entries().at(0).name, QStringLiteral("lab uptime"));
    QCOMPARE(store.entries().at(0).oid,
             QStringLiteral("1.3.6.1.2.1.1.3.0"));
    QCOMPARE(store.entries().at(0).profile, QStringLiteral("lab"));

    // An empty name falls back to the OID: the bookmark still works.
    QVERIFY(store.add(QString(), QStringLiteral("1.3.6.1.2.1.1.5.0"),
                      QStringLiteral("lab")).isEmpty());
    QCOMPARE(store.entries().at(1).name,
             QStringLiteral("1.3.6.1.2.1.1.5.0"));

    // An empty OID is refused with a reason, not stored as a mystery.
    QVERIFY(!store.add(QStringLiteral("x"), QStringLiteral("   "),
                       QStringLiteral("lab")).isEmpty());
}

void TestWatchBookmarks::duplicateOidOnTheSameAgentIsRefused()
{
    BookmarkStore store;
    store.add(QStringLiteral("first"), QStringLiteral("1.3.6.1.2.1.1.3.0"),
              QStringLiteral("lab"));

    // A different name does not make it a different bookmark: restoring
    // would land on the same place twice.
    const QString error = store.add(QStringLiteral("second"),
                                    QStringLiteral("1.3.6.1.2.1.1.3.0"),
                                    QStringLiteral("lab"));
    QVERIFY(!error.isEmpty());
    QVERIFY(error.contains(QStringLiteral("first")));
    QCOMPARE(store.entries().size(), 1);
}

void TestWatchBookmarks::sameOidOnADifferentAgentIsFine()
{
    BookmarkStore store;
    store.add(QStringLiteral("uptime on lab"),
              QStringLiteral("1.3.6.1.2.1.1.3.0"), QStringLiteral("lab"));

    // A different agent is a different answer to the same question: the
    // bookmark's whole point is to remember which device it belonged to.
    QVERIFY(store.add(QStringLiteral("uptime on gw"),
                      QStringLiteral("1.3.6.1.2.1.1.3.0"),
                      QStringLiteral("gateway")).isEmpty());
    QCOMPARE(store.entries().size(), 2);
}

void TestWatchBookmarks::renameAndRemove()
{
    BookmarkStore store;
    store.add(QStringLiteral("old name"),
              QStringLiteral("1.3.6.1.2.1.1.3.0"), QStringLiteral("lab"));

    store.rename(0, QStringLiteral("  new name  "));
    QCOMPARE(store.entries().at(0).name, QStringLiteral("new name"));

    // An empty rename is not a way to erase a name.
    store.rename(0, QStringLiteral("   "));
    QCOMPARE(store.entries().at(0).name, QStringLiteral("new name"));

    store.remove(0);
    QCOMPARE(store.entries().size(), 0);

    // Out of range: nothing happens.
    store.remove(3);
    store.rename(3, QStringLiteral("x"));
}

void TestWatchBookmarks::roundTripsThroughSettings()
{
    QTemporaryDir dir;
    const QString path = dir.path() + QStringLiteral("/bookmarks.ini");

    QVector<Bookmark> written;
    {
        BookmarkStore store;
        store.add(QStringLiteral("uptime"),
                  QStringLiteral("1.3.6.1.2.1.1.3.0"), QStringLiteral("lab"));
        store.add(QStringLiteral("name"),
                  QStringLiteral("1.3.6.1.2.1.1.5.0"), QString());

        QSettings output(path, QSettings::IniFormat);
        store.save(output);
        output.sync();
        written = store.entries();
    }

    BookmarkStore store;
    QSettings input(path, QSettings::IniFormat);
    store.load(input);

    QCOMPARE(store.entries().size(), written.size());
    QCOMPARE(store.entries().at(0).name, QStringLiteral("uptime"));
    QCOMPARE(store.entries().at(0).oid,
             QStringLiteral("1.3.6.1.2.1.1.3.0"));
    QCOMPARE(store.entries().at(0).profile, QStringLiteral("lab"));
    QVERIFY(store.entries().at(1).profile.isEmpty());

    // An entry with an empty OID is dropped on load: it could never be
    // restored, and keeping it would make the menu lie.
    QSettings broken(path + QStringLiteral(".broken"), QSettings::IniFormat);
    broken.beginWriteArray(QStringLiteral("bookmarks"), 2);
    broken.setArrayIndex(0);
    broken.setValue(QStringLiteral("name"), QStringLiteral("gone"));
    broken.setValue(QStringLiteral("oid"), QString());
    broken.setArrayIndex(1);
    broken.setValue(QStringLiteral("name"), QStringLiteral("kept"));
    broken.setValue(QStringLiteral("oid"), QStringLiteral("1.3.6.1.2.1.1.1.0"));
    broken.endArray();

    BookmarkStore store2;
    store2.load(broken);
    QCOMPARE(store2.entries().size(), 1);
    QCOMPARE(store2.entries().at(0).name, QStringLiteral("kept"));
}

QTEST_MAIN(TestWatchBookmarks)
#include "tst_watchbookmarks.moc"
