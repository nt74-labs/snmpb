// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The poll store: named polls as data.
//
// A poll is a named monitor: an interval, a set of agent profiles and a set
// of object OIDs. At runtime the cross product (agent, OID) is what is
// queried — "this counter on those two agents" is four series, and every
// series keeps its own time series of samples.
//
// Widget-free on purpose, like the watch and bookmark stores, so the rules
// live somewhere a unit test can reach: duplicate polls are refused with a
// reason, samples are capped (a monitor running for days must not eat the
// memory), the statistics are computed from the exact values the agent sent
// (the raw scalars, not the renderings), and the definitions round-trip
// through QSettings. Samples are deliberately NOT persisted: they belong to
// the session that measured them, and a settings file that grows with every
// poll tick is not a configuration file any more.
//
// The timers, the chart and the dialogs live in pollpanel.h / polls.h.

#ifndef POLLSTORE_H
#define POLLSTORE_H

#include <QString>
#include <QVector>

class QSettings;

// One measurement: when, and the exact scalar the agent sent.
struct PollSample
{
    qint64 msec = 0;   // epoch milliseconds (UTC)
    double value = 0;
};

// One (agent, OID) pair and its session's samples.
struct PollSeries
{
    QString profile;   // the agent profile the series queries
    QString oid;       // the address a GET can read, instance included

    QVector<PollSample> samples;  // capped, ordered by time
    QString lastError;            // empty = the last refresh answered
};

// One named poll: interval, agents, variables, and the stored series.
struct Poll
{
    QString name;
    int intervalSec = 10;      // 1..3600
    bool running = false;      // persisted: a monitor resumes after a restart
    QVector<PollSeries> series;

    // The series that answer for (agent, oid), in poll order.
    int indexOfSeries(const QString &profile, const QString &oid) const;
};

// How a graph turns the stored samples into plotted points.
// Delta is the change since the previous sample; RatePerSecond divides that
// change by the elapsed time. A decrease is skipped for both because a
// counter reset would otherwise draw a huge negative spike.
enum class PollTransform
{
    Values,
    Delta,
    RatePerSecond
};

// Per-series statistics over the samples of one session. `total` is the sum
// of this series' samples — meaningful for gauges, and reported anyway so
// the table never hides a column the reference browsers show.
struct PollSeriesStats
{
    double current = 0;
    double min = 0;
    double max = 0;
    double average = 0;
    double total = 0;
    int count = 0;             // samples used; 0 = nothing to report
};

class PollStore
{
public:
    // A monitor at 1 s that runs for a day is 86 400 samples; ten series is
    // still under a megabyte. The cap keeps a forgotten poll from growing
    // without bound and drops the oldest samples first.
    static constexpr int kMaxSamples = 20000;

    const QVector<Poll> &polls() const { return m_polls; }
    QVector<Poll> &polls() { return m_polls; }

    // The poll with this name, or nullptr. Names are unique — validate()
    // refuses duplicates — so a poll is addressed by name wherever the
    // schedule needs to find it.
    Poll *pollByName(const QString &name);
    const Poll *pollByName(const QString &name) const;

    // Adds a poll. Returns empty on success, otherwise a cause-first
    // sentence: an empty name, a name another poll already carries, no
    // agent, no variable, or a duplicate (agent, OID) pair are all refused
    // rather than stored as something that cannot run.
    static QString validate(const Poll &poll, const QVector<Poll> &existing);

    // Store mutations. The panel publishes dialog edits through these.
    void add(const Poll &poll) { m_polls.append(poll); }
    void remove(int row);
    void replace(int row, const Poll &poll);

    // Appends one sample, dropping the oldest beyond the cap.
    static void appendSample(PollSeries *series, const PollSample &sample);

    // Statistics over `samples`; false when there is nothing to report.
    static bool statsFor(const QVector<PollSample> &samples,
                         PollSeriesStats *out);

    // The exact scalar is what the agent sent, so the chart and the stats
    // read it, not the rendering: "1d 22:01:00.29" is ticks, and a Counter64
    // never becomes a float by accident. False for values that have no raw
    // form (hex, OID, text) or whose raw is not a number.
    static bool numericValue(const QString &raw, double *out);

    // Converts samples for the selected graph mode. Values returns a copy;
    // Delta and RatePerSecond produce one point per interval after the first
    // and skip a decrease (counter reset). The first sample has no predecessor.
    static QVector<PollSample> transformSamples(const QVector<PollSample> &samples,
                                                PollTransform mode);

    // QSettings arrays: polls (name/interval/running) with a nested series
    // array (profile/oid). Samples are not written.
    void load(QSettings &settings);
    void save(QSettings &settings);

private:
    QVector<Poll> m_polls;
};

#endif  // POLLSTORE_H
