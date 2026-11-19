// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
/*
    Copyright (C) 2004-2011 Martin Jolicoeur (snmpb1@gmail.com)

    This file is part of the SnmpB project
    (http://sourceforge.net/projects/snmpb)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/
#ifndef MARKERWIDGET_H
#define MARKERWIDGET_H

#include <qhash.h>
#include <qpixmap.h>
#include <qwidget.h>

class QTextEdit;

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
    MarkerWidget(QWidget* = 0);
    virtual ~MarkerWidget();

    void setTextEditor(QTextEdit*);

    // Jump to a line and mark it (double-clicking a log entry).
    void setMarker(int line);

    // line number -> severity (0 error, 1 warning, 2 info)
    void setDiagnostics(const QHash<int, int> &lines);
    void clearDiagnostics(void);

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
