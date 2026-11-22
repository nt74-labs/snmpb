// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "viewdelegate.h"

#include <QApplication>
#include <QFontDatabase>
#include <QPainter>

#include "detailstyle.h"
#include "querymodels.h"

SnmpBItemDelegate::SnmpBItemDelegate(QObject *parent)
    : QStyledItemDelegate(parent)
{
    m_fixed = QFontDatabase::systemFont(QFontDatabase::FixedFont);
    const qreal size = QApplication::font().pointSizeF();
    if (size > 0)
        m_fixed.setPointSizeF(size);
}

void SnmpBItemDelegate::paint(QPainter *painter,
                              const QStyleOptionViewItem &option,
                              const QModelIndex &index) const
{
    QStyleOptionViewItem opt(option);
    initStyleOption(&opt, index);

    if (index.data(QueryModelBase::MonospaceRole).toBool())
        opt.font = m_fixed;

    if (index.data(QueryModelBase::ErrorRole).toBool() &&
        !(opt.state & QStyle::State_Selected))
        opt.palette.setColor(QPalette::Text, DetailStyle::Error(opt.palette));

    // The row tint is painted by the application style (appstyle.h), which
    // keeps the normal text colour; without this the platform would draw
    // the text in HighlightedText on top of a translucent wash.
    if (opt.state & QStyle::State_Selected)
        opt.palette.setColor(
            QPalette::HighlightedText,
            DetailStyle::SelectionText(
                opt.palette,
                DetailStyle::SelectionFill(
                    opt.palette,
                    opt.state & QStyle::State_HasFocus)));

    QStyledItemDelegate::paint(painter, opt, index);

    // One hairline between rows instead of a full grid: a walk is read
    // across a row, and a box around every cell competes with the values.
    if (!(opt.state & QStyle::State_Selected))
    {
        QColor line = DetailStyle::Text(opt.palette);
        line = DetailStyle::Blend(line,
                                  opt.palette.color(QPalette::Base), 0.90);

        painter->save();
        painter->setPen(line);
        painter->drawLine(opt.rect.bottomLeft(), opt.rect.bottomRight());
        painter->restore();
    }
}
