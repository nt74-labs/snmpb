// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "hexview.h"

#include "detailstyle.h"

#include <QApplication>
#include <QClipboard>
#include <QKeyEvent>
#include <QMouseEvent>
#include <QPainter>
#include <QScrollBar>

namespace
{

// Left margin of the grid, and the breathing room around a hot cell.
constexpr qreal kMargin = 4.0;
constexpr qreal kHotPad = 1.0;

// The group-of-eight gap is structural: one extra character after the
// eighth cell, in every mode.
constexpr int kGapAfter = 8;

QColor Hairline(const QPalette &palette)
{
    return DetailStyle::Blend(DetailStyle::Text(palette),
                              palette.color(QPalette::Active, QPalette::Base),
                              0.82);
}

}  // namespace

HexView::HexView(QWidget *parent)
    : QAbstractScrollArea(parent)
{
    setFocusPolicy(Qt::ClickFocus);
    viewport()->setMouseTracking(true);
    viewport()->setAutoFillBackground(false);

    setVerticalScrollBarPolicy(Qt::ScrollBarAsNeeded);
    setHorizontalScrollBarPolicy(Qt::ScrollBarAsNeeded);

    setAccessibleName(tr("Raw bytes"));
    setAccessibleDescription(
        tr("The bytes the agent sent, as a hex, decimal or ASCII grid"));
}

void HexView::SetBytes(const QByteArray &bytes)
{
    bytes_ = bytes;
    hovered_ = selAnchor_ = selHead_ = -1;
    selecting_ = false;
    UpdateScrollbars();
    viewport()->update();
    EmitSelection();
}

void HexView::SetMode(Mode mode)
{
    if (mode == mode_)
        return;

    mode_ = mode;
    UpdateScrollbars();
    viewport()->update();
}

int HexView::Rows() const
{
    return (bytes_.size() + BytesPerRow() - 1) / BytesPerRow();
}

int HexView::RowBytes(int row) const
{
    return qMin(BytesPerRow(), bytes_.size() - row * BytesPerRow());
}

int HexView::CellPitch() const
{
    switch (mode_)
    {
    case Hex:     return 3;
    case Decimal: return 4;
    case Ascii:   return 1;
    }
    return 3;
}

int HexView::CellWidth() const
{
    switch (mode_)
    {
    case Hex:     return 2;
    case Decimal: return 3;
    case Ascii:   return 1;
    }
    return 2;
}

int HexView::GutterCols() const
{
    return 6;  // four offset digits and two spaces
}

qreal HexView::RulerHeight() const
{
    if (mode_ == Ascii)
        return 0.0;

    return QFontMetricsF(font()).height() * 0.9;
}

QString HexView::RowText(int rowOffset) const
{
    const int count = qMin(BytesPerRow(), bytes_.size() - rowOffset);
    QString line = QStringLiteral("%1  ")
                       .arg(rowOffset, 4, 16, QLatin1Char('0'));

    switch (mode_)
    {
    case Hex:
    {
        for (int i = 0; i < BytesPerRow(); ++i)
        {
            line += (i < count)
                        ? QStringLiteral("%1 ").arg(
                              static_cast<unsigned char>(bytes_.at(rowOffset + i)),
                              2, 16, QLatin1Char('0'))
                        : QStringLiteral("   ");

            if (i == kGapAfter - 1)
                line += QLatin1Char(' ');
        }

        line += QStringLiteral("  ");

        for (int i = 0; i < count; ++i)
        {
            const auto byte = static_cast<unsigned char>(bytes_.at(rowOffset + i));
            line += (byte >= 0x20 && byte < 0x7f) ? QChar(byte)
                                                  : QLatin1Char('.');
        }
        break;
    }

    case Decimal:
    {
        for (int i = 0; i < BytesPerRow(); ++i)
        {
            line += (i < count)
                        ? QStringLiteral("%1 ").arg(
                              static_cast<unsigned char>(bytes_.at(rowOffset + i)),
                              3, 10, QLatin1Char(' '))
                        : QStringLiteral("    ");

            if (i == kGapAfter - 1)
                line += QLatin1Char(' ');
        }
        break;
    }

    case Ascii:
    {
        for (int i = 0; i < count; ++i)
        {
            const auto byte = static_cast<unsigned char>(bytes_.at(rowOffset + i));
            line += (byte >= 0x20 && byte < 0x7f) ? QChar(byte)
                                                  : QLatin1Char('.');
        }
        break;
    }
    }

    return line;
}

QString HexView::Text() const
{
    QStringList rows;
    for (int row = 0; row < Rows(); ++row)
        rows << RowText(row * BytesPerRow());
    return rows.join(QLatin1Char('\n'));
}

QString HexView::SelectedText() const
{
    if (selAnchor_ < 0 || selHead_ < 0)
        return Text();

    const int first = qMin(selAnchor_, selHead_);
    const int last = qMax(selAnchor_, selHead_);

    QStringList cells;
    for (int byte = first; byte <= last && byte < bytes_.size(); ++byte)
    {
        const auto value = static_cast<unsigned char>(bytes_.at(byte));

        switch (mode_)
        {
        case Hex:
            cells << QStringLiteral("%1").arg(value, 2, 16, QLatin1Char('0'));
            break;
        case Decimal:
            cells << QStringLiteral("%1").arg(value, 3, 10, QLatin1Char(' '));
            break;
        case Ascii:
            cells << ((value >= 0x20 && value < 0x7f) ? QString(QChar(value))
                                                      : QStringLiteral("."));
            break;
        }
    }

    return cells.join(mode_ == Ascii ? QString() : QLatin1String(" "));
}

void HexView::SetSelection(int first, int count)
{
    if (count <= 0 || first < 0 || first >= bytes_.size())
    {
        selAnchor_ = selHead_ = -1;
    }
    else
    {
        selAnchor_ = first;
        selHead_ = qMin(bytes_.size() - 1, first + count - 1);
    }
    selecting_ = false;
    viewport()->update();
    EmitSelection();
}

int HexView::SelectionFirst() const
{
    return (selAnchor_ < 0 || selHead_ < 0)
               ? -1
               : qMin(selAnchor_, selHead_);
}

int HexView::SelectionCount() const
{
    return (selAnchor_ < 0 || selHead_ < 0)
               ? 0
               : qAbs(selHead_ - selAnchor_) + 1;
}

void HexView::EmitSelection()
{
    emit selectionChanged(SelectionFirst(), SelectionCount());
}

void HexView::UpdateScrollbars()
{
    const QFontMetricsF fm(font());
    const qreal rowHeight = fm.height() + RulerHeight();
    const int visibleRows = qMax(1, static_cast<int>((viewport()->height() - RulerHeight()) / fm.height()));

    verticalScrollBar()->setRange(0, qMax(0, Rows() - visibleRows));
    verticalScrollBar()->setPageStep(visibleRows);
    verticalScrollBar()->setSingleStep(1);

    qreal widest = 0;
    for (int row = 0; row < Rows(); ++row)
        widest = qMax(widest, fm.horizontalAdvance(RowText(row * BytesPerRow())));
    widest += 2 * kMargin;

    const qreal viewportWidth = viewport()->width();
    horizontalScrollBar()->setRange(
        0, qMax(0, static_cast<int>(widest - viewportWidth)));
    horizontalScrollBar()->setPageStep(static_cast<int>(viewportWidth));
    horizontalScrollBar()->setSingleStep(static_cast<int>(fm.horizontalAdvance(QLatin1Char('0'))));

    verticalScrollBar()->setVisible(Rows() > visibleRows);
    horizontalScrollBar()->setVisible(horizontalScrollBar()->maximum() > 0);
}

void HexView::resizeEvent(QResizeEvent *event)
{
    QAbstractScrollArea::resizeEvent(event);
    UpdateScrollbars();
}

int HexView::ByteAt(const QPoint &position) const
{
    if (bytes_.isEmpty())
        return -1;

    const QFontMetricsF fm(font());
    const qreal rowHeight = fm.height();
    const qreal charWidth = fm.horizontalAdvance(QLatin1Char('0'));
    const qreal hOffset = horizontalScrollBar()->value();

    const int row = verticalScrollBar()->value() +
                    static_cast<int>((position.y() - RulerHeight()) / rowHeight);
    if (row < 0 || row >= Rows())
        return -1;

    const int column = static_cast<int>((position.x() - kMargin + hOffset) / charWidth);
    int rel = column - GutterCols();
    const int pitch = CellPitch();

    // The data column: every cell's characters plus the gap after the
    // eighth octet.
    const int cells = BytesPerRow() * pitch + (mode_ != Ascii ? 1 : 0);

    // Past the data column: in the hex mode the ASCII gutter is the only
    // thing there.
    if (mode_ == Hex && rel >= cells + 2)
    {
        const int index = rel - cells - 2;
        return index < RowBytes(row) ? row * BytesPerRow() + index : -1;
    }

    if (rel < 0 || rel >= cells)
        return -1;

    // The gap carries no octet.
    const int gap = kGapAfter * pitch;
    if (mode_ != Ascii)
    {
        if (rel == gap)
            return -1;
        if (rel > gap)
            --rel;
    }

    const int index = rel / pitch;
    return index < RowBytes(row) ? row * BytesPerRow() + index : -1;
}

QRectF HexView::HexCellRect(int row, int index) const
{
    const QFontMetricsF fm(font());
    const qreal charWidth = fm.horizontalAdvance(QLatin1Char('0'));
    const qreal rowHeight = fm.height();
    const qreal hOffset = horizontalScrollBar()->value();

    const qreal y = RulerHeight() +
                    static_cast<qreal>(row - verticalScrollBar()->value()) * rowHeight;
    const int column = GutterCols() + index * CellPitch() +
                       (index >= kGapAfter ? 1 : 0);

    return QRectF(kMargin + column * charWidth - hOffset - kHotPad,
                  y + kHotPad,
                  CellWidth() * charWidth + 2 * kHotPad,
                  rowHeight - 2 * kHotPad);
}

QRectF HexView::AsciiCellRect(int row, int index) const
{
    const QFontMetricsF fm(font());
    const qreal charWidth = fm.horizontalAdvance(QLatin1Char('0'));
    const qreal rowHeight = fm.height();
    const qreal hOffset = horizontalScrollBar()->value();

    const qreal y = RulerHeight() +
                    static_cast<qreal>(row - verticalScrollBar()->value()) * rowHeight;
    // The ASCII gutter lives past the data column: the cells, the gap and
    // the two separator spaces.
    const int column = GutterCols() + BytesPerRow() * CellPitch() + 3 + index;

    return QRectF(kMargin + column * charWidth - hOffset - kHotPad,
                  y + kHotPad,
                  charWidth + 2 * kHotPad,
                  rowHeight - 2 * kHotPad);
}

void HexView::PaintRuler(QPainter *painter, const QFontMetricsF &fm)
{
    const QPalette pal = palette();
    const qreal charWidth = fm.horizontalAdvance(QLatin1Char('0'));
    const qreal hOffset = horizontalScrollBar()->value();
    const qreal rulerH = RulerHeight();

    // The full-width header band: column headers on their own ink, the way
    // a sheet keeps its index row apart from the cells.
    painter->fillRect(QRectF(0, 0, viewport()->width(), rulerH),
                      DetailStyle::Blend(pal.color(QPalette::Active, QPalette::Base),
                                         DetailStyle::Text(pal), 0.045));

    painter->setPen(DetailStyle::Muted(pal));
    const qreal ascent = fm.ascent();

    for (int i = 0; i < BytesPerRow(); ++i)
    {
        const int column = GutterCols() + i * CellPitch() +
                           (i >= kGapAfter ? 1 : 0);
        // The two-digit index sits exactly over the two-digit hex cell the
        // way Hex Fiend's header does; in the wider decimal cells it is
        // centred.
        const QString label = QStringLiteral("%1").arg(i, 2, 16, QLatin1Char('0'));
        const qreal x = kMargin + column * charWidth - hOffset +
                        (CellWidth() - 2) * charWidth / 2.0;
        painter->drawText(QPointF(x, rulerH - fm.descent()), label);
    }

    // The ASCII gutter gets its name on the same index row.
    if (mode_ == Hex)
    {
        const int column = GutterCols() + BytesPerRow() * CellPitch() + 3;
        painter->drawText(QPointF(kMargin + column * charWidth - hOffset,
                                  rulerH - fm.descent()),
                          tr("ASCII"));
    }

    painter->setPen(Hairline(pal));
    painter->drawLine(QPointF(0, rulerH),
                      QPointF(viewport()->width(), rulerH));
}

void HexView::PaintRow(QPainter *painter, int row, qreal y,
                       const QFontMetricsF &fm)
{
    const qreal charWidth = fm.horizontalAdvance(QLatin1Char('0'));
    const qreal rowHeight = fm.height();
    const qreal ascent = fm.ascent();
    const qreal hOffset = horizontalScrollBar()->value();
    const int offset = row * BytesPerRow();
    const int count = RowBytes(row);
    const QPalette pal = palette();

    // The offset gutter sits on its own band, the way a sheet keeps its
    // row headers apart from the cells.
    const qreal bandWidth = kMargin + GutterCols() * charWidth + 2.0;
    painter->fillRect(QRectF(0, y, bandWidth, rowHeight),
                      DetailStyle::Blend(pal.color(QPalette::Active, QPalette::Base),
                                         DetailStyle::Text(pal), 0.045));
    painter->setPen(Hairline(pal));
    painter->drawLine(QPointF(bandWidth, y), QPointF(bandWidth, y + rowHeight));

    const int pitch = CellPitch();
    const QString line = RowText(offset);
    const auto At = [this, charWidth, ascent, y, hOffset]
                   (int column, const QString &text, const QColor &color,
                    QPainter *painter)
    {
        painter->setPen(color);
        painter->drawText(QPointF(kMargin + column * charWidth - hOffset,
                                  y + ascent),
                          text);
    };

    // The offset digits are the quietest ink on the row: they are an
    // address, not content.
    At(0, line.mid(0, 4), DetailStyle::Muted(pal), painter);

    switch (mode_)
    {
    case Hex:
    {
        for (int i = 0; i < count; ++i)
        {
            const int column = GutterCols() + i * pitch + (i >= kGapAfter ? 1 : 0);
            At(column, line.mid(column, CellWidth()),
               DetailStyle::Text(pal), painter);
        }

        const int asciiBase = GutterCols() + BytesPerRow() * pitch + 3;
        for (int i = 0; i < count; ++i)
        {
            const auto byte = static_cast<unsigned char>(bytes_.at(offset + i));
            const bool printable = byte >= 0x20 && byte < 0x7f;
            At(asciiBase + i, line.mid(asciiBase + i, 1),
               printable ? DetailStyle::Text(pal) : DetailStyle::Faint(pal),
               painter);
        }
        break;
    }

    case Decimal:
    {
        for (int i = 0; i < count; ++i)
        {
            const int column = GutterCols() + i * pitch + (i >= kGapAfter ? 1 : 0);
            At(column, line.mid(column, CellWidth()),
               DetailStyle::Text(pal), painter);
        }
        break;
    }

    case Ascii:
    {
        for (int i = 0; i < count; ++i)
        {
            const auto byte = static_cast<unsigned char>(bytes_.at(offset + i));
            const bool printable = byte >= 0x20 && byte < 0x7f;
            At(GutterCols() + i, line.mid(GutterCols() + i, 1),
               printable ? DetailStyle::Text(pal) : DetailStyle::Faint(pal),
               painter);
        }
        break;
    }
    }
}

void HexView::PaintGridLines(QPainter *painter, int firstRow,
                             const QFontMetricsF &fm)
{
    const QPalette pal = palette();
    const qreal charWidth = fm.horizontalAdvance(QLatin1Char('0'));
    const qreal rowHeight = fm.height();
    const qreal hOffset = horizontalScrollBar()->value();
    const qreal height = viewport()->height();

    // The sheet's grid: a faint vertical between every cell of the data
    // column, and a quieter horizontal between rows. Both stay below the
    // hairline strength so they read as structure, not as boxes.
    QColor vertical = Hairline(pal);
    vertical.setAlpha(38);
    QColor horizontal = Hairline(pal);
    horizontal.setAlpha(28);

    if (mode_ != Ascii)
    {
        painter->setPen(vertical);
        for (int i = 1; i <= BytesPerRow(); ++i)
        {
            const int column = GutterCols() + i * CellPitch() +
                               (i >= kGapAfter ? 1 : 0);
            const qreal x = kMargin + column * charWidth - hOffset;
            painter->drawLine(QPointF(x, RulerHeight()), QPointF(x, height));
        }
    }

    painter->setPen(horizontal);
    for (int row = firstRow + 1; row <= Rows(); ++row)
    {
        const qreal y = RulerHeight() +
                        static_cast<qreal>(row - firstRow) * rowHeight;
        if (y > height)
            break;
        painter->drawLine(QPointF(0, y), QPointF(viewport()->width(), y));
    }
}

void HexView::paintEvent(QPaintEvent *event)
{
    Q_UNUSED(event);

    QPainter painter(viewport());
    const QPalette pal = palette();

    // The canvas: the same recessed ink the value box uses, so the pane
    // reads as a surface rather than as text on the window.
    painter.fillRect(viewport()->rect(),
                     DetailStyle::Blend(pal.color(QPalette::Active, QPalette::Base),
                                        DetailStyle::Text(pal), 0.035));

    const QFontMetricsF fm(font());
    const qreal rowHeight = fm.height();

    if (bytes_.isEmpty())
    {
        painter.setRenderHint(QPainter::Antialiasing, true);
        painter.setPen(DetailStyle::Muted(pal));
        painter.drawText(viewport()->rect(), Qt::AlignCenter,
                         tr("(no octets)"));
        return;
    }

    PaintRuler(&painter, fm);

    const int first = verticalScrollBar()->value();
    qreal y = RulerHeight();
    for (int row = first; row < Rows() && y + rowHeight <= viewport()->height(); ++row)
    {
        PaintRow(&painter, row, y, fm);
        y += rowHeight;
    }

    PaintGridLines(&painter, first, fm);

    // The selection fills with the application's selection ink, a sheet
    // cell at a time, across both of the octet's columns.
    const int selFirst = SelectionFirst();
    const int selCount = SelectionCount();
    if (selCount > 0)
    {
        const QColor fill = DetailStyle::SelectionFill(pal, hasFocus());
        const QColor ink = DetailStyle::SelectionText(pal, fill);

        for (int byte = selFirst; byte < selFirst + selCount; ++byte)
        {
            const int row = byte / BytesPerRow();
            const int index = byte % BytesPerRow();
            if (row < first)
                continue;

            const QRectF hexRect = HexCellRect(row, index);
            painter.fillRect(hexRect, fill);
            if (mode_ == Hex)
                painter.fillRect(AsciiCellRect(row, index), fill);
            painter.setPen(ink);
            painter.drawText(hexRect.adjusted(kHotPad, 0, -kHotPad, 0),
                             Qt::AlignCenter, RowText(row * BytesPerRow())
                                 .mid(GutterCols() + index * CellPitch() +
                                          (index >= kGapAfter ? 1 : 0),
                                      CellWidth()));
        }
    }

    // The hot octet: an outline in both of its columns, the way the packet
    // analysers link hex and ASCII. Bytes already under the selection skip
    // the outline -- the fill carries them.
    if (hovered_ >= 0 && (hovered_ < selFirst || hovered_ >= selFirst + selCount))
    {
        const int row = hovered_ / BytesPerRow();
        const int index = hovered_ % BytesPerRow();
        if (row >= first)
        {
            painter.setRenderHint(QPainter::Antialiasing, true);
            QColor ink = DetailStyle::Text(pal);
            ink.setAlpha(89);
            QPen pen(ink);
            pen.setWidthF(1.0);
            painter.setPen(pen);
            painter.setBrush(Qt::NoBrush);

            painter.drawRoundedRect(HexCellRect(row, index), 2.0, 2.0);
            if (mode_ == Hex)
                painter.drawRoundedRect(AsciiCellRect(row, index), 2.0, 2.0);
            painter.setRenderHint(QPainter::Antialiasing, false);
        }
    }

    // The frame, matching the value box's hairline chrome.
    painter.setRenderHint(QPainter::Antialiasing, true);
    painter.setPen(Hairline(pal));
    painter.setBrush(Qt::NoBrush);
    painter.drawRoundedRect(QRectF(viewport()->rect()).adjusted(0.5, 0.5, -0.5, -0.5),
                            4.0, 4.0);
}

void HexView::mouseMoveEvent(QMouseEvent *event)
{
    const int byte = ByteAt(event->position().toPoint());

    if (selecting_)
    {
        if (byte != selHead_ && byte >= 0)
        {
            selHead_ = byte;
            viewport()->update();
            EmitSelection();
        }
        return;
    }

    if (byte != hovered_)
    {
        hovered_ = byte;
        viewport()->update();
    }
    QAbstractScrollArea::mouseMoveEvent(event);
}

void HexView::mousePressEvent(QMouseEvent *event)
{
    if (event->button() != Qt::LeftButton)
        return;

    const int byte = ByteAt(event->position().toPoint());

    // A sheet: click selects one octet, shift-click takes everything from
    // the current selection's head, dragging extends as it goes.
    if (byte < 0)
    {
        selAnchor_ = selHead_ = -1;
    }
    else if ((event->modifiers() & Qt::ShiftModifier) && selHead_ >= 0)
    {
        selHead_ = byte;
    }
    else
    {
        selAnchor_ = selHead_ = byte;
        selecting_ = true;
    }

    viewport()->update();
    EmitSelection();
    QAbstractScrollArea::mousePressEvent(event);
}

void HexView::mouseReleaseEvent(QMouseEvent *event)
{
    selecting_ = false;
    QAbstractScrollArea::mouseReleaseEvent(event);
}

void HexView::leaveEvent(QEvent *event)
{
    hovered_ = -1;
    viewport()->update();
    QAbstractScrollArea::leaveEvent(event);
}

void HexView::keyPressEvent(QKeyEvent *event)
{
    if (event->matches(QKeySequence::Copy))
    {
        QApplication::clipboard()->setText(SelectedText());
        return;
    }

    QAbstractScrollArea::keyPressEvent(event);
}
