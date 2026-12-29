// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "timeserieschart.h"

#include "detailstyle.h"

#include <QFontMetrics>
#include <QLocale>
#include <QGuiApplication>
#include <QPainter>
#include <QPainterPath>
#include <QtMath>
#include <QDateTime>

namespace
{
// The Okabe–Ito colour-blind-safe palette, minus black. Two sets, because
// the same values cannot pass the WCAG 3:1 non-text minimum on both a
// white and a dark background. On light, orange/sky/yellow need darker
// values (the dark-theme values measured 1.32-2.31:1 against white);
// the other five hues already clear the bar on both bases.
const QColor kPaletteLight[8] = {
    QColor(0xA0, 0x6B, 0x00),  // orange, darkened for light
    QColor(0x3A, 0x87, 0xC4),  // sky blue, darkened for light
    QColor(0x00, 0x9E, 0x73),  // bluish green
    QColor(0xD5, 0x5E, 0x00),  // vermilion
    QColor(0xCC, 0x79, 0xA7),  // reddish purple
    QColor(0xAA, 0x88, 0x00),  // yellow, darkened for light
    QColor(0x00, 0x72, 0xB2),  // blue
    QColor(0x8C, 0x8C, 0x8C),  // grey
};
const QColor kPaletteDark[8] = {
    QColor(0xE6, 0x9F, 0x00),  // orange
    QColor(0x56, 0xB4, 0xE9),  // sky blue
    QColor(0x00, 0x9E, 0x73),  // bluish green
    QColor(0xD5, 0x5E, 0x00),  // vermilion
    QColor(0xCC, 0x79, 0xA7),  // reddish purple
    QColor(0xF0, 0xE4, 0x42),  // yellow
    QColor(0x00, 0x72, 0xB2),  // blue
    QColor(0x8C, 0x8C, 0x8C),  // grey
};

QString axisTime(qint64 msec)
{
    return QDateTime::fromMSecsSinceEpoch(msec).toUTC().toString(
        QStringLiteral("HH:mm:ss"));
}
} // namespace

TimeSeriesChart::TimeSeriesChart(QWidget *parent)
    : QWidget(parent)
{
    setMinimumSize(QSize(240, 160));
    setAccessibleName(tr("Poll graph"));
    m_empty = tr("No samples yet. The chart fills as the poll runs.");
}

QColor TimeSeriesChart::seriesColor(int index)
{
    // qApp: seriesColor is a static member, so it cannot call the
    // instance's palette(); the application palette is the same palette.
    // Named intermediates keep GCC's -Wmaybe-uninitialized analyzer
    // happy under -fsanitize=undefined.
    const QPalette pal = QGuiApplication::palette();
    const QColor base = pal.color(QPalette::Active, QPalette::Base);
    const bool dark = base.lightnessF() < 0.5;
    const QColor *palette = dark ? kPaletteDark : kPaletteLight;
    return palette[qAbs(index) % 8];
}

void TimeSeriesChart::setSeries(const QVector<Series> &series)
{
    m_series = series;
    update();
}

void TimeSeriesChart::setEmptyMessage(const QString &message)
{
    m_empty = message;
    update();
}

void TimeSeriesChart::paintEvent(QPaintEvent *)
{
    QPainter painter(this);
    painter.setRenderHint(QPainter::Antialiasing);

    const QRect area = rect();
    const QPalette pal = palette();

    // One card surface, matching the group boxes and data views: clipped
    // panel background first, border last, so the plot never paints over
    // the frame and the empty state has the same bounds as a filled chart.
    auto finishCard = [this, &painter, &pal]() {
        painter.restore();
        painter.setClipping(false);
        painter.setPen(QPen(DetailStyle::Line(pal), 1));
        painter.setBrush(Qt::NoBrush);
        painter.drawRoundedRect(QRectF(rect()).adjusted(0.5, 0.5, -0.5, -0.5),
                                6, 6);
    };
    QPainterPath clip;
    clip.addRoundedRect(QRectF(rect()).adjusted(0.5, 0.5, -0.5, -0.5), 6, 6);
    painter.save();
    painter.setClipPath(clip);
    painter.fillRect(rect(), pal.color(QPalette::Base));

    // The data range across every series; a poll with one flat series still
    // gets a sensible window instead of a division by zero.
    double vmin = 0, vmax = 0;
    qint64 tmin = -1, tmax = -1;
    bool any = false;
    for (const Series &series : m_series)
    {
        for (const PollSample &sample : series.samples)
        {
            if (!any)
            {
                vmin = vmax = sample.value;
                tmin = tmax = sample.msec;
                any = true;
            }
            else
            {
                vmin = qMin(vmin, sample.value);
                vmax = qMax(vmax, sample.value);
                tmin = qMin(tmin, sample.msec);
                tmax = qMax(tmax, sample.msec);
            }
        }
    }

    if (!any)
    {
        painter.setPen(pal.color(QPalette::Text));
        painter.drawText(rect(), Qt::AlignCenter, m_empty);
        finishCard();
        return;
    }

    // Pad the value range so the polyline does not ride the frame; a range
    // that collapsed to a point gets a +/-1 window around it.
    if (vmax - vmin < 1e-12)
    {
        vmin -= 1;
        vmax += 1;
    }
    else
    {
        const double pad = (vmax - vmin) * 0.05;
        vmin -= pad;
        vmax += pad;
    }

    // A single sample would be a dot on the left edge; give it a window.
    if (tmax - tmin < 1000)
        tmax = tmin + 1000;

    // The axis labels are laid out first, because they decide the margins:
    // the y labels' widest rendering sets the left margin, and the x labels
    // are clock times of known width.
    QFontMetrics fm(font());
    QString y_labels[5];
    int y_width = 0;
    for (int i = 0; i <= 4; i++)
    {
        const double f = double(i) / 4;
        y_labels[i] = QLocale::c().toString(vmax - f * (vmax - vmin), 'g', 6);
        y_width = qMax(y_width, fm.horizontalAdvance(y_labels[i]));
    }
    const int left = 8 + y_width + 6;
    const int right = 12;
    QString x_labels[4];
    int x_width = 0;
    for (int i = 0; i <= 3; i++)
    {
        const double f = double(i) / 3;
        const qint64 t = tmin + qint64(f * double(tmax - tmin));
        x_labels[i] = axisTime(t);
        x_width = qMax(x_width, fm.horizontalAdvance(x_labels[i]));
    }
    const int top = 6 + ((m_series.size() + 1) / 2) * (fm.height() + 4);
    const int bottom = 6 + fm.height();

    const QRect plot(area.left() + left, area.top() + top,
                     qMax(10, area.width() - left - right),
                     qMax(10, area.height() - top - bottom));

    // Grid: four horizontal lines, three vertical, in a blend the theme
    // keeps quiet about.
    const QColor grid = QColor(
        (pal.color(QPalette::Text).red() + pal.color(QPalette::Base).red()) / 2,
        (pal.color(QPalette::Text).green() + pal.color(QPalette::Base).green()) / 2,
        (pal.color(QPalette::Text).blue() + pal.color(QPalette::Base).blue()) / 2);

    QPen grid_pen(grid);
    grid_pen.setWidthF(1);
    painter.setPen(grid_pen);
    for (int i = 0; i <= 4; i++)
    {
        const double f = double(i) / 4;
        // Top (f=0) carries vmax, bottom (f=1) vmin — the same orientation
        // the polylines use, so a label never sits at the wrong end.
        const int y = int(plot.top() + f * (plot.height() - 1));
        painter.drawLine(plot.left(), y, plot.right(), y);

        painter.setPen(pal.color(QPalette::Text));
        painter.drawText(QRect(0, y - fm.height() / 2, left - 6, fm.height()),
                         Qt::AlignRight | Qt::AlignVCenter, y_labels[i]);
        painter.setPen(grid_pen);
    }
    for (int i = 0; i <= 3; i++)
    {
        const double f = double(i) / 3;
        const int x = int(plot.left() + f * (plot.width() - 1));
        painter.drawLine(x, plot.top(), x, plot.bottom());

        // Clamped to the widget so the rightmost label cannot clip.
        painter.setPen(pal.color(QPalette::Text));
        const int lx = qBound(0, x - x_width / 2, area.width() - x_width);
        painter.drawText(QRect(lx, plot.bottom() + 4, x_width, fm.height()),
                         Qt::AlignHCenter | Qt::AlignTop, x_labels[i]);
        painter.setPen(grid_pen);
    }

    // The series polylines. A line is drawn even with a single sample (as a
    // 3px dot) so the first tick is visible immediately.
    for (const Series &series : m_series)
    {
        if (series.samples.isEmpty())
            continue;

        QPen pen(series.color);
        pen.setWidthF(1.6);
        pen.setCapStyle(Qt::RoundCap);
        painter.setPen(pen);
        painter.setBrush(series.color);

        if (series.samples.size() == 1)
        {
            const PollSample &s = series.samples.first();
            const double fx = double(s.msec - tmin) / double(tmax - tmin);
            const double fy = (vmax - s.value) / (vmax - vmin);
            painter.drawEllipse(QPointF(plot.left() + fx * (plot.width() - 1),
                                        plot.top() + fy * (plot.height() - 1)),
                                3, 3);
            continue;
        }

        QPolygonF polyline;
        polyline.reserve(series.samples.size());
        for (const PollSample &s : series.samples)
        {
            const double fx = double(s.msec - tmin) / double(tmax - tmin);
            const double fy = (vmax - s.value) / (vmax - vmin);
            polyline.append(
                QPointF(plot.left() + fx * (plot.width() - 1),
                        plot.top() + fy * (plot.height() - 1)));
        }
        painter.drawPolyline(polyline);
    }

    // The legend: swatch + series label, two per row under the top edge.
    painter.setPen(pal.color(QPalette::Text));
    const int row_h = fm.height() + 4;
    const int col_w = (area.width() - left) / 2;
    for (int i = 0; i < m_series.size(); i++)
    {
        const int row = i / 2;
        const int col = i % 2;
        const int x = plot.left() + col * col_w;
        const int y = area.top() + 2 + row * row_h;

        painter.setPen(m_series.at(i).color);
        painter.setBrush(m_series.at(i).color);
        painter.drawRect(QRect(x, y + fm.height() / 2 - 1, 14, 3));
        painter.setPen(pal.color(QPalette::Text));
        painter.drawText(QRect(x + 18, y, col_w - 22, fm.height()),
                         Qt::AlignLeft | Qt::AlignVCenter,
                         fm.elidedText(m_series.at(i).label, Qt::ElideMiddle,
                                       col_w - 22));
    }
    finishCard();
}
