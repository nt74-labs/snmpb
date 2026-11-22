// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The one item delegate every result-shaped table uses.
//
// The model decides *what* a cell is (MonospaceRole, ErrorRole), the delegate
// decides how it looks. Keeping it in one place means the result pane, the
// watch panel and any future grid cannot drift into two monospace fonts, two
// error reds and two ways of drawing the row hairline.

#ifndef VIEWDELEGATE_H
#define VIEWDELEGATE_H

#include <QStyledItemDelegate>

class SnmpBItemDelegate : public QStyledItemDelegate
{
    Q_OBJECT

public:
    explicit SnmpBItemDelegate(QObject *parent = nullptr);

    void paint(QPainter *painter, const QStyleOptionViewItem &option,
               const QModelIndex &index) const override;

private:
    QFont m_fixed;
};

#endif  // VIEWDELEGATE_H
