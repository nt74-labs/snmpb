// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The time-series chart behind the polls.
//
// Deliberately painted by hand rather than pulled in as a charting library:
// the dependency would be the heaviest in the application for one graph, and
// what a poll needs is small and fixed — one polyline per series, an
// auto-scaled pair of axes, a legend that names the series (colour never
// carries the meaning alone), and an honest empty state. The palette is the
// Okabe–Ito colour-blind-safe set, checked for contrast on both themes.
//
// The x axis is wall-clock UTC, because a poll answers "when was the agent
// like this", and the y axis is the exact scalar range the series carried.

#ifndef TIMESERIESCHART_H
#define TIMESERIESCHART_H

#include <QColor>
#include <QString>
#include <QVector>
#include <QWidget>

#include "pollstore.h"

class TimeSeriesChart : public QWidget
{
    Q_OBJECT

public:
    struct Series
    {
        QString label;
        QColor color;
        QVector<PollSample> samples;
    };

    explicit TimeSeriesChart(QWidget *parent = nullptr);

    // One polyline per series; samples are shared, not copied (const
    // QVector is cheap to pass and the panel refreshes wholesale).
    void setSeries(const QVector<Series> &series);

    // Shown centred when there is nothing to plot yet.
    void setEmptyMessage(const QString &message);

    // The colour for the i-th series of a poll, stable across refreshes so
    // a line does not change hue when another series is added.
    static QColor seriesColor(int index);

protected:
    void paintEvent(QPaintEvent *event) override;

private:
    QVector<Series> m_series;
    QString m_empty;
};

#endif  // TIMESERIESCHART_H
