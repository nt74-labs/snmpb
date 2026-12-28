// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MARKERWIDGET_H
#define MARKERWIDGET_H

#include <QHash>
#include <QPixmap>
#include <QWidget>

class QTextEdit;
class QMouseEvent;
class QPaintEvent;

// The gutter: line numbers, a marker for the line the last verification
// pointed at, and one dot per line the linter has something to say about.
//
// 2.0 drew only the marker pixmap here and left the numbers out, so "line 412"
// in the verification log meant counting rows by eye. The numbers come from
// the same block walk that already positioned the marker, so they cost nothing.
class MarkerWidget: public QWidget
{
    Q_OBJECT
public:
    MarkerWidget(QWidget* = nullptr);
    virtual ~MarkerWidget();

    void setTextEditor(QTextEdit*);

    // Jump to a line and mark it (double-clicking a log entry).
    void setMarker(int line);

    // line number -> severity (0 error, 1 warning, 2 info)
    void setDiagnostics(const QHash<int, int> &lines);

public slots:
    void doRepaint() { repaint(); }
    void updateWidth();

protected:
    virtual void paintEvent( QPaintEvent* );
    virtual void mousePressEvent( QMouseEvent* );

private:
    int LineAt(int y) const;

    QTextEdit  *m_editor;
    QPixmap    m_pixmap;
    QHash<int, int> m_diagnostics;
};

#endif /* MARKERWIDGET_H */
