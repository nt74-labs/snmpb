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
#include <QtGui>
#include <QScrollBar>
#include <QTextBlock>
#include <QTextEdit>
#include <qpainter.h>
#include "markerwidget.h"
#include "detailstyle.h"

namespace
{
// The lint bars are 3 px of pure signal, so each colour has to clear the 3:1
// non-text contrast the WCAG asks for against the editor's own base -- on a
// dark Adwaita base the original fixed palette measured below that, so all
// three now come from DetailStyle and follow the theme.
QColor SeverityColor(const QPalette &palette, int severity)
{
    switch (severity)
    {
    case 0: return DetailStyle::Error(palette);
    case 1: return DetailStyle::Warning(palette);
    default: return DetailStyle::FocusLine(palette);
    }
}
} // namespace

MarkerWidget::MarkerWidget(QWidget* parent ):QWidget( parent )
{
    setAttribute(Qt::WA_StaticContents);

    m_editor = 0;
    m_pixmap = QPixmap(":/icon/line-marker");

    setFixedWidth(48);
}

MarkerWidget::~MarkerWidget()
{
}

void MarkerWidget::setTextEditor(QTextEdit* editor)
{
    m_editor = editor;

    connect( m_editor->verticalScrollBar(), SIGNAL( valueChanged( int ) ),
             this, SLOT( doRepaint() ) );
    connect( m_editor, SIGNAL( textChanged() ),
             this, SLOT( doRepaint() ) );
    connect( m_editor, SIGNAL( cursorPositionChanged() ),
             this, SLOT( doRepaint() ) );
    connect( m_editor->document(), SIGNAL( blockCountChanged( int ) ),
             this, SLOT( updateWidth() ) );

    updateWidth();
    doRepaint();
}

void MarkerWidget::updateWidth(void)
{
    if (!m_editor)
        return;

    const QFont font = m_editor->document()->defaultFont();
    const QFontMetrics metrics(font);

    // Room for the widest line number plus the diagnostic bar.
    const int digits = QString::number(
        qMax(1, m_editor->document()->blockCount())).size();

    setFixedWidth(metrics.horizontalAdvance(QLatin1Char('0')) * digits + 20);
}

void MarkerWidget::setDiagnostics(const QHash<int, int> &lines)
{
    if (m_diagnostics == lines)
        return;

    m_diagnostics = lines;
    doRepaint();
}

void MarkerWidget::clearDiagnostics(void)
{
    if (m_diagnostics.isEmpty())
        return;

    m_diagnostics.clear();
    doRepaint();
}

int MarkerWidget::LineAt(int y) const
{
    if (!m_editor)
        return 0;

    const int scroll = m_editor->verticalScrollBar()->value();
    int number = 1;

    for (QTextBlock block = m_editor->document()->begin(); block.isValid();
         block = block.next(), ++number)
    {
        const int top = static_cast<int>(block.layout()->position().y()) - scroll;
        const int height = static_cast<int>(block.layout()->boundingRect().height());

        if (y >= top && y < top + height)
            return number;
    }

    return 0;
}

void MarkerWidget::mousePressEvent(QMouseEvent *event)
{
    if (event->button() == Qt::LeftButton)
    {
        const int line = LineAt(event->pos().y());

        if (line > 0)
        {
            QTextBlock block = m_editor->document()->findBlockByNumber(line - 1);
            if (block.isValid())
            {
                QTextCursor cursor(block);
                m_editor->setTextCursor(cursor);
                m_editor->setFocus(Qt::MouseFocusReason);
                return;
            }
        }
    }

    QWidget::mousePressEvent(event);
}

void MarkerWidget::paintEvent( QPaintEvent* /*e*/ )
{
    if (!m_editor)
        return;

    QPainter painter(this);

    painter.fillRect(rect(), palette().color(QPalette::AlternateBase));

    QFont font = m_editor->document()->defaultFont();
    if (font.pointSize() > 6)
        font.setPointSize(font.pointSize() - 1);
    painter.setFont(font);

    const QFontMetrics metrics(font);
    const int scroll = m_editor->verticalScrollBar()->value();
    const int viewportHeight = height();
    const int textRight = width() - 10;
    const int currentLine = m_editor->textCursor().blockNumber();

    int number = 1;
    for (QTextBlock block = m_editor->document()->begin(); block.isValid();
         block = block.next(), ++number)
    {
        const int y = static_cast<int>(block.layout()->position().y()) - scroll;
        const int lineHeight =
            static_cast<int>(block.layout()->boundingRect().height());

        if (y + lineHeight < 0 || y > viewportHeight)
            continue;

        const bool current = (number - 1 == currentLine);

        QFont lineFont = font;
        lineFont.setBold(current);
        painter.setFont(lineFont);

        QColor color = palette().color(QPalette::Text);
        if (!current)
        {
            color.setAlpha(140);
            painter.setPen(color);
        }
        else
            painter.setPen(palette().color(QPalette::Text));

        painter.drawText(QRect(0, y, textRight, lineHeight),
                         Qt::AlignRight | Qt::AlignVCenter,
                         QString::number(number));

        // The verification marker keeps its own glyph; the lint dots are drawn
        // as a slim bar because there can be dozens of them on screen.
        if (block.userState() == 0xFF && !m_pixmap.isNull())
        {
            const int offset = (lineHeight - m_pixmap.height()) / 2;
            painter.drawPixmap(0, y + offset, m_pixmap);
        }

        const auto diagnostic = m_diagnostics.constFind(number);
        if (diagnostic != m_diagnostics.constEnd())
        {
            const int barHeight = qMax(4, lineHeight - 4);
            painter.fillRect(QRect(width() - 5, y + 2, 3, barHeight),
                             SeverityColor(palette(), diagnostic.value()));
        }
    }

    painter.end();
}

void MarkerWidget::setMarker( int line )
{
    QTextBlock currentBlock = m_editor->document()->begin();
    QTextBlock foundBlock;
    int l = 1;
    int changed = 0, found = 0;

    // Loop through the blocks
    while(currentBlock.isValid())
    {
        if (l == line)
        {
            if (currentBlock.userState() != 0xFF)
            {
                changed = 1;
                currentBlock.setUserState(0xFF);
            }

            found = 1;
            foundBlock = currentBlock;
        }
        else
        {
            // Clear all other lines
            if (currentBlock.userState() == 0xFF)
            {
                changed = 1;
                currentBlock.setUserState(0x00);
            }
        }

        currentBlock = currentBlock.next();
        l++;
    };

    if (found)
    {
        // Change scrollbar to put the marker visible in the middle of the editor
        int halfViewPortHeight = m_editor->maximumViewportSize().height()/2;
        int yCoord = (int)foundBlock.layout()->position().y();
        int yAdjust = (yCoord < halfViewPortHeight)?yCoord : halfViewPortHeight;
        int halfLineHeight = (int)foundBlock.layout()->boundingRect().height()/2;

        m_editor->verticalScrollBar()->setValue(yCoord - yAdjust);

        // Set the cursor position to the marker line
        QPoint cursorPos(0, yAdjust+halfLineHeight);
        QTextCursor tc = m_editor->cursorForPosition(cursorPos);

        m_editor->setTextCursor(tc);

        // Finally, set the focus to the editor
        m_editor->setFocus(Qt::OtherFocusReason);
    }

    if (changed)
        doRepaint();
}
