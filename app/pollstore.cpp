// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "pollstore.h"

#include <QLocale>
#include <QSettings>

// ---------------------------------------------------------------------------
// PollSeries
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Poll
// ---------------------------------------------------------------------------

int Poll::indexOfSeries(const QString &profile, const QString &oid) const
{
    for (int i = 0; i < series.size(); i++)
    {
        if ((series.at(i).profile == profile) && (series.at(i).oid == oid))
            return i;
    }
    return -1;
}

Poll *PollStore::pollByName(const QString &name)
{
    for (Poll &poll : m_polls)
    {
        if (poll.name == name)
            return &poll;
    }
    return nullptr;
}

const Poll *PollStore::pollByName(const QString &name) const
{
    for (const Poll &poll : m_polls)
    {
        if (poll.name == name)
            return &poll;
    }
    return nullptr;
}

// ---------------------------------------------------------------------------
// PollStore
// ---------------------------------------------------------------------------

QString PollStore::validate(const Poll &poll, const QVector<Poll> &existing)
{
    if (poll.name.trimmed().isEmpty())
        return QObject::tr("The poll name is empty. Give the poll a name "
                           "that says what it watches.");

    for (const Poll &other : existing)
    {
        if (other.name == poll.name.trimmed())
        {
            return QObject::tr("A poll named \"%1\" already exists. "
                               "Choose a different name.")
                .arg(poll.name.trimmed());
        }
    }

    if (poll.intervalSec < 1 || poll.intervalSec > 3600)
        return QObject::tr("The interval must be between 1 and 3600 "
                           "seconds.");

    // A poll needs at least one agent and one variable; without either it
    // would show an empty chart forever, which is not a monitor.
    bool has_agent = false;
    bool has_oid = false;
    for (const PollSeries &series : poll.series)
    {
        if (!series.profile.trimmed().isEmpty())
            has_agent = true;
        if (!series.oid.trimmed().isEmpty())
            has_oid = true;
    }
    if (!has_agent)
        return QObject::tr("The poll has no agent. Add at least one agent "
                           "profile to poll.");
    if (!has_oid)
        return QObject::tr("The poll has no variable. Add at least one OID "
                           "to poll.");

    // A duplicate (agent, OID) pair would chart the same line twice.
    for (int i = 0; i < poll.series.size(); i++)
    {
        for (int j = i + 1; j < poll.series.size(); j++)
        {
            if (poll.series.at(i).profile == poll.series.at(j).profile &&
                poll.series.at(i).oid == poll.series.at(j).oid)
            {
                return QObject::tr("%1 on %2 appears twice in the variable "
                                   "list. Remove the duplicate.")
                    .arg(poll.series.at(i).oid, poll.series.at(i).profile);
            }
        }
    }

    return QString();
}

void PollStore::remove(int row)
{
    if ((row < 0) || (row >= m_polls.size()))
        return;
    m_polls.removeAt(row);
}

void PollStore::replace(int row, const Poll &poll)
{
    if ((row < 0) || (row >= m_polls.size()))
        return;

    // Series that survive the edit keep their samples: changing the interval
    // must not erase an hour of measurements, and neither must adding a
    // series to the same poll.
    const QVector<PollSeries> before = m_polls.at(row).series;
    Poll updated = poll;
    for (PollSeries &series : updated.series)
    {
        for (const PollSeries &old : before)
        {
            if (old.profile == series.profile && old.oid == series.oid)
            {
                series.samples = old.samples;
                series.lastError = old.lastError;
                break;
            }
        }
    }

    m_polls[row] = updated;
}

void PollStore::appendSample(PollSeries *series, const PollSample &sample)
{
    series->samples.append(sample);
    if (series->samples.size() > kMaxSamples)
        series->samples.removeFirst();
}

bool PollStore::statsFor(const QVector<PollSample> &samples,
                         PollSeriesStats *out)
{
    if (samples.isEmpty())
        return false;

    double min = samples.first().value;
    double max = min;
    double sum = 0;

    for (const PollSample &sample : samples)
    {
        min = qMin(min, sample.value);
        max = qMax(max, sample.value);
        sum += sample.value;
    }

    out->current = samples.last().value;
    out->min = min;
    out->max = max;
    out->average = sum / samples.size();
    out->total = sum;
    out->count = samples.size();
    return true;
}

bool PollStore::numericValue(const QString &raw, double *out)
{
    // QLocale::c() accepts leading '-' and plain digits, and nothing else —
    // exactly the raw forms that carry a number. Grouping characters never
    // appear in a raw scalar.
    bool ok = false;
    const double value = QLocale::c().toDouble(raw, &ok);
    if (ok)
        *out = value;
    return ok;
}

QVector<PollSample> PollStore::transformSamples(const QVector<PollSample> &samples,
                                                PollTransform mode)
{
    if (mode == PollTransform::Values)
        return samples;

    QVector<PollSample> out;
    if (samples.size() < 2)
        return out;
    out.reserve(samples.size() - 1);
    for (int i = 1; i < samples.size(); i++)
    {
        const PollSample &prev = samples.at(i - 1);
        const PollSample &cur = samples.at(i);
        const double delta = cur.value - prev.value;
        if (delta < 0)
            continue;
        double value = delta;
        if (mode == PollTransform::RatePerSecond)
        {
            const double seconds = double(cur.msec - prev.msec) / 1000.0;
            if (seconds <= 0)
                continue;
            value = delta / seconds;
        }
        PollSample point;
        point.msec = cur.msec;
        point.value = value;
        out.append(point);
    }
    return out;
}

void PollStore::load(QSettings &settings)
{
    m_polls.clear();
    const int count = settings.beginReadArray(QStringLiteral("polls"));
    for (int i = 0; i < count; i++)
    {
        settings.setArrayIndex(i);
        Poll poll;
        poll.name = settings.value(QStringLiteral("name")).toString();
        poll.intervalSec =
            settings.value(QStringLiteral("interval"), 10).toInt();
        poll.running =
            settings.value(QStringLiteral("running"), false).toBool();
        const int series_count =
            settings.beginReadArray(QStringLiteral("series"));
        for (int j = 0; j < series_count; j++)
        {
            settings.setArrayIndex(j);
            PollSeries series;
            series.profile =
                settings.value(QStringLiteral("profile")).toString();
            series.oid = settings.value(QStringLiteral("oid")).toString();
            if (!series.profile.isEmpty() && !series.oid.isEmpty())
                poll.series.append(series);
        }
        settings.endArray();

        // A definition that cannot run is dropped, not stored as a mystery:
        // it would sit in the list forever and never answer.
        if (validate(poll, m_polls).isEmpty())
            m_polls.append(poll);
    }
    settings.endArray();
}

void PollStore::save(QSettings &settings)
{
    settings.remove(QStringLiteral("polls"));
    settings.beginWriteArray(QStringLiteral("polls"), m_polls.size());
    for (int i = 0; i < m_polls.size(); i++)
    {
        const Poll &poll = m_polls.at(i);
        settings.setArrayIndex(i);
        settings.setValue(QStringLiteral("name"), poll.name);
        settings.setValue(QStringLiteral("interval"), poll.intervalSec);
        settings.setValue(QStringLiteral("running"), poll.running);
        settings.beginWriteArray(QStringLiteral("series"), poll.series.size());
        for (int j = 0; j < poll.series.size(); j++)
        {
            settings.setArrayIndex(j);
            settings.setValue(QStringLiteral("profile"),
                              poll.series.at(j).profile);
            settings.setValue(QStringLiteral("oid"), poll.series.at(j).oid);
        }
        settings.endArray();
    }
    settings.endArray();
}
