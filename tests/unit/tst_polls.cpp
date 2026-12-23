// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The poll store: the data side of item 4.
//
// The panel needs an agent, a screen and a clock; the store does not, and
// it is where the rules live: a poll that cannot run is refused with a
// reason, samples are capped, statistics are computed from the exact
// scalars the agent sent, a series that survives an edit keeps its samples,
// and the definitions round-trip through QSettings while the samples stay
// out of the settings file.

#include <QtTest>

#include <QFile>
#include <QSettings>
#include <QTemporaryDir>

#include "pollstore.h"

class TestPolls : public QObject
{
    Q_OBJECT

private slots:
    void validPollIsAccepted();
    void invalidPollsAreRefusedWithReasons();
    void duplicateSeriesIsRefused();
    void samplesAreCapped();
    void statsOverSamples();
    void statsOfNothingIsNothing();
    void transformSamples();
    void numericValueIsTheRawScalar();
    void replaceKeepsSurvivingSamples();
    void roundTripsThroughSettings();
    void samplesStayOutOfSettings();

private:
    static Poll makePoll(const QString &name = QStringLiteral("lab load"),
                         const QString &profile = QStringLiteral("lab"),
                         const QString &oid = QStringLiteral("1.3.6.1.2.1.1.3.0"))
    {
        Poll poll;
        poll.name = name;
        poll.intervalSec = 10;
        poll.running = true;
        PollSeries series;
        series.profile = profile;
        series.oid = oid;
        poll.series.append(series);
        return poll;
    }
};

void TestPolls::validPollIsAccepted()
{
    const Poll poll = makePoll();

    QVERIFY(PollStore::validate(poll, {}).isEmpty());

    PollStore store;
    store.add(poll);
    QCOMPARE(store.polls().size(), 1);
    QCOMPARE(store.polls().at(0).series.size(), 1);
    QCOMPARE(store.polls().at(0).series.at(0).profile, QStringLiteral("lab"));
}

void TestPolls::invalidPollsAreRefusedWithReasons()
{
    // Every refusal is a sentence the user can act on, not a bare "no".
    Poll nameless = makePoll();
    nameless.name = QStringLiteral("   ");
    QVERIFY(!PollStore::validate(nameless, {}).isEmpty());

    Poll duplicate = makePoll();
    QVector<Poll> existing;
    existing.append(makePoll(QStringLiteral("other")));
    QVERIFY(PollStore::validate(duplicate, existing).isEmpty());

    existing[0].name = duplicate.name;
    QVERIFY(!PollStore::validate(duplicate, existing).isEmpty());

    Poll noagent = makePoll();
    noagent.series[0].profile = QString();
    QVERIFY(!PollStore::validate(noagent, {}).isEmpty());

    Poll novar = makePoll();
    novar.series[0].oid = QString();
    QVERIFY(!PollStore::validate(novar, {}).isEmpty());

    Poll outofrange = makePoll();
    outofrange.intervalSec = 0;
    QVERIFY(!PollStore::validate(outofrange, {}).isEmpty());
    outofrange.intervalSec = 3601;
    QVERIFY(!PollStore::validate(outofrange, {}).isEmpty());
}

void TestPolls::duplicateSeriesIsRefused()
{
    // The same (agent, OID) pair twice would chart one line over the other:
    // not a poll, a rendering bug waiting to happen.
    Poll poll = makePoll();
    PollSeries again;
    again.profile = poll.series.at(0).profile;
    again.oid = poll.series.at(0).oid;
    poll.series.append(again);

    QVERIFY(!PollStore::validate(poll, {}).isEmpty());

    // The same OID on a different agent is a different series and fine.
    PollSeries other_agent;
    other_agent.profile = QStringLiteral("gateway");
    other_agent.oid = poll.series.at(0).oid;
    poll.series[1] = other_agent;
    QVERIFY(PollStore::validate(poll, {}).isEmpty());
}

void TestPolls::samplesAreCapped()
{
    // A 1 s monitor left running for weeks must not eat the memory: the cap
    // drops the oldest samples, and it drops them in order.
    PollSeries series;
    for (int i = 0; i < PollStore::kMaxSamples + 500; i++)
    {
        PollSample sample;
        sample.msec = i;
        sample.value = i;
        PollStore::appendSample(&series, sample);
    }

    QCOMPARE(series.samples.size(), PollStore::kMaxSamples);
    QCOMPARE(series.samples.first().msec, qint64(500));
    QCOMPARE(series.samples.last().msec, qint64(PollStore::kMaxSamples + 499));
}

void TestPolls::statsOverSamples()
{
    QVector<PollSample> samples;
    const double values[] = { 4, 2, 8, 6 };
    for (int i = 0; i < 4; i++)
    {
        PollSample sample;
        sample.msec = 1000 * i;
        sample.value = values[i];
        samples.append(sample);
    }

    PollSeriesStats stats;
    QVERIFY(PollStore::statsFor(samples, &stats));
    QCOMPARE(stats.count, 4);
    QCOMPARE(stats.current, 6.0);
    QCOMPARE(stats.min, 2.0);
    QCOMPARE(stats.max, 8.0);
    QCOMPARE(stats.average, 5.0);
    QCOMPARE(stats.total, 20.0);
}

void TestPolls::statsOfNothingIsNothing()
{
    PollSeriesStats stats;
    QVERIFY(!PollStore::statsFor({}, &stats));
}

void TestPolls::transformSamples()
{
    const QVector<PollSample> samples{
        {1000, 10}, {2000, 14}, {3000, 20}, {4000, 20},
        {5000, 15}, {7000, 19}};

    QCOMPARE(PollStore::transformSamples(samples, PollTransform::Values).size(),
             samples.size());

    const QVector<PollSample> delta =
        PollStore::transformSamples(samples, PollTransform::Delta);
    QCOMPARE(delta.size(), 4);
    QCOMPARE(delta.at(0).value, 4.0);
    QCOMPARE(delta.at(1).value, 6.0);
    QCOMPARE(delta.at(2).value, 0.0);
    QCOMPARE(delta.at(3).value, 4.0);

    const QVector<PollSample> rate =
        PollStore::transformSamples(samples, PollTransform::RatePerSecond);
    QCOMPARE(rate.size(), 4);
    QCOMPARE(rate.at(0).value, 4.0);
    QCOMPARE(rate.at(1).value, 6.0);
    QCOMPARE(rate.at(2).value, 0.0);
    QCOMPARE(rate.at(3).value, 2.0);

    QVERIFY(PollStore::transformSamples({samples.first()},
                                        PollTransform::Delta).isEmpty());
    QVERIFY(PollStore::transformSamples({samples.first()},
                                        PollTransform::RatePerSecond).isEmpty());
}

void TestPolls::numericValueIsTheRawScalar()
{
    // The chart reads the exact scalar the agent sent, never the rendering:
    // a Counter64 stays an integer, and "0x1f" or a dotted OID refuse.
    double value = 0;
    QVERIFY(PollStore::numericValue(QStringLiteral("16566029"), &value));
    QCOMPARE(value, 16566029.0);

    QVERIFY(PollStore::numericValue(QStringLiteral("-3"), &value));
    QCOMPARE(value, -3.0);

    QVERIFY(PollStore::numericValue(QStringLiteral("18446744073709551615"),
                                    &value));
    QCOMPARE(value, 18446744073709551615.0);

    QVERIFY(!PollStore::numericValue(QStringLiteral("0x1f"), &value));
    QVERIFY(!PollStore::numericValue(
        QStringLiteral("1.3.6.1.2.1.1.3.0"), &value));
    QVERIFY(!PollStore::numericValue(QStringLiteral(""), &value));
    QVERIFY(!PollStore::numericValue(QStringLiteral("1d 22:01:00.29"), &value));
}

void TestPolls::replaceKeepsSurvivingSamples()
{
    // Editing the interval must not erase an hour of measurements, and
    // neither must adding a series: the samples follow the series that
    // survive the edit.
    PollStore store;
    store.add(makePoll());

    PollSample sample;
    sample.msec = 42;
    sample.value = 7;
    PollStore::appendSample(&store.polls()[0].series[0], sample);

    Poll edited = makePoll();
    edited.intervalSec = 30;
    PollSeries added;
    added.profile = QStringLiteral("gateway");
    added.oid = QStringLiteral("1.3.6.1.2.1.2.2.1.10.2");
    edited.series.append(added);
    store.replace(0, edited);

    QCOMPARE(store.polls().at(0).intervalSec, 30);
    QCOMPARE(store.polls().at(0).series.size(), 2);
    QCOMPARE(store.polls().at(0).series.at(0).samples.size(), 1);
    QCOMPARE(store.polls().at(0).series.at(0).samples.first().value, 7.0);
    QVERIFY(store.polls().at(0).series.at(1).samples.isEmpty());
}

void TestPolls::roundTripsThroughSettings()
{
    QTemporaryDir dir;
    const QString path = dir.path() + QStringLiteral("/polls.ini");

    {
        PollStore store;
        Poll poll = makePoll();
        poll.intervalSec = 5;
        poll.running = true;
        PollSeries second;
        second.profile = QStringLiteral("gateway");
        second.oid = QStringLiteral("1.3.6.1.2.1.2.2.1.10.2");
        poll.series.append(second);
        store.add(poll);

        QSettings output(path, QSettings::IniFormat);
        store.save(output);
        output.sync();
    }

    PollStore store;
    QSettings input(path, QSettings::IniFormat);
    store.load(input);

    QCOMPARE(store.polls().size(), 1);
    const Poll &poll = store.polls().at(0);
    QCOMPARE(poll.name, QStringLiteral("lab load"));
    QCOMPARE(poll.intervalSec, 5);
    QVERIFY(poll.running);
    QCOMPARE(poll.series.size(), 2);
    QCOMPARE(poll.series.at(1).profile, QStringLiteral("gateway"));
    QCOMPARE(poll.series.at(1).oid,
             QStringLiteral("1.3.6.1.2.1.2.2.1.10.2"));
    // Samples are session data, not configuration: none were written.
    QVERIFY(poll.series.at(0).samples.isEmpty());

    // A definition that cannot run is dropped on load, not stored as a
    // mystery that sits in the list forever.
    QSettings broken(path + QStringLiteral(".broken"), QSettings::IniFormat);
    broken.beginWriteArray(QStringLiteral("polls"), 1);
    broken.setArrayIndex(0);
    broken.setValue(QStringLiteral("name"), QStringLiteral("orphan"));
    broken.setValue(QStringLiteral("interval"), 10);
    broken.setValue(QStringLiteral("running"), false);
    broken.setValue(QStringLiteral("series/1/oid"),
                    QStringLiteral("1.3.6.1.2.1.1.3.0"));
    broken.endArray();

    PollStore store2;
    store2.load(broken);
    QCOMPARE(store2.polls().size(), 0);
}

void TestPolls::samplesStayOutOfSettings()
{
    QTemporaryDir dir;
    const QString path = dir.path() + QStringLiteral("/polls.ini");

    PollStore store;
    store.add(makePoll());
    for (int i = 0; i < 10; i++)
    {
        PollSample sample;
        sample.msec = 1000 + i;
        sample.value = i;
        PollStore::appendSample(&store.polls()[0].series[0], sample);
    }

    QSettings output(path, QSettings::IniFormat);
    store.save(output);
    output.sync();

    // The ini carries the definitions and nothing about the measurements.
    QFile ini(path);
    QVERIFY(ini.open(QIODevice::ReadOnly | QIODevice::Text));
    const QString text = QString::fromUtf8(ini.readAll());
    QVERIFY(!text.contains(QStringLiteral("samples")));
    QVERIFY(text.contains(QStringLiteral("oid=1.3.6.1.2.1.1.3.0")));
}

QTEST_MAIN(TestPolls)
#include "tst_polls.moc"
