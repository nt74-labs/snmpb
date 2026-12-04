// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// A byte pane the way packet analysers and hex editors draw one, with the
// working manners of a spreadsheet.
//
// The pane is a small grid widget: a pinned column ruler (the octet index
// 0..F, like a spreadsheet's column headers), an offset gutter on its own
// band (the row headers), sixteen octets per row over a faint cell grid,
// and the ASCII gutter on the right -- the one column layout every hex
// editor shares. The octets are always hexadecimal: that is the form the
// rest of the application shows too (the plain hex dump of a value), so
// the pane and the text agree by construction.
//
// Selection works like a sheet: click to select an octet, drag or
// shift-click to take a range, and the range fills with the application's
// selection ink across both of its columns. Copy hands over exactly the
// selected bytes. Hovering still links the hex cell with its ASCII
// character -- the one thing Wireshark's bytes pane got right that a sheet
// does not do.
//
// The pane is custom-painted rather than a text widget for the same
// reason Wireshark's is: the hit-testing for hover and selection must be
// exact, the columns must never reflow, and the colours must come from
// the palette without dragging a stylesheet's text layout along.

#ifndef HEXVIEW_H
#define HEXVIEW_H

#include <QAbstractScrollArea>
#include <QByteArray>

class QKeyEvent;
class QMouseEvent;
class QPaintEvent;
class QResizeEvent;

class HexView : public QAbstractScrollArea
{
    Q_OBJECT

public:
    explicit HexView(QWidget *parent = nullptr);

    void SetBytes(const QByteArray &bytes);

    // The whole payload rendered as the hex grid: what Copy offers when
    // nothing is selected. Rows are padded to the full grid, so the copied
    // text is the aligned table the pane shows.
    QString Text() const;

    // The selected octets rendered as hex -- space-separated values. The
    // whole payload when nothing is selected.
    QString SelectedText() const;

    // The selection, as first octet and count; both -1 when empty.
    void SetSelection(int first, int count);
    int SelectionFirst() const;
    int SelectionCount() const;

    // One row, padded to the full grid. Public because it is the format
    // the unit tests pin: the grid must stay the classic one.
    QString RowText(int rowOffset) const;

signals:
    // Emitted whenever the selection changes (including clearing it).
    void selectionChanged(int first, int count);

protected:
    void paintEvent(QPaintEvent *event) override;
    void mouseMoveEvent(QMouseEvent *event) override;
    void mousePressEvent(QMouseEvent *event) override;
    void mouseReleaseEvent(QMouseEvent *event) override;
    void leaveEvent(QEvent *event) override;
    void resizeEvent(QResizeEvent *event) override;
    void keyPressEvent(QKeyEvent *event) override;

private:
    int BytesPerRow() const { return 16; }
    int Rows() const;
    int RowBytes(int row) const;

    // Grid metrics, in characters. The gutter is the offset digits and the
    // spacing that follows them; a cell is the two hex digits that stand
    // for an octet.
    int CellPitch() const;
    int CellWidth() const;
    int GutterCols() const;

    // The pinned ruler above the grid. It scrolls horizontally with the
    // columns and stays put vertically, like a spreadsheet's headers.
    qreal RulerHeight() const;

    // The octet under a viewport position, or -1. The grid is fixed, so
    // this is arithmetic on the row and character column.
    int ByteAt(const QPoint &position) const;

    // The viewport rectangle of one octet's cell: the hot region a hover
    // outlines, in the octet's own column.
    QRectF HexCellRect(int row, int index) const;
    QRectF AsciiCellRect(int row, int index) const;

    void UpdateScrollbars();
    void PaintRuler(QPainter *painter, const QFontMetricsF &fm);
    void PaintRow(QPainter *painter, int row, qreal y, const QFontMetricsF &fm);
    void PaintGridLines(QPainter *painter, int firstRow, const QFontMetricsF &fm);
    void EmitSelection();

    QByteArray bytes_;
    int hovered_ = -1;      // the octet under the mouse, -1 when none
    int selAnchor_ = -1;    // where a selection started, -1 when none
    int selHead_ = -1;      // where it currently ends
    bool selecting_ = false;
};

#endif /* HEXVIEW_H */
