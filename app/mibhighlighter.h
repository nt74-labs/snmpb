// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MIBHIGHLIGHTER_H
#define MIBHIGHLIGHTER_H

#include <QSyntaxHighlighter>
#include <QTextCharFormat>
#include <QHash>
#include <QRegularExpression>

class QTextDocument;

class MibHighlighter : public QSyntaxHighlighter
{
    Q_OBJECT

public:
    MibHighlighter(QTextDocument *parent = nullptr);

protected:
    void highlightBlock(const QString &text);

private:
    struct MibHighlightingRule
    {
        QRegularExpression pattern;
        QTextCharFormat format;
    };

    QVector<MibHighlightingRule> rules;

    QString string_start;
    QString string_end;

    QTextCharFormat reserved_word;
    QTextCharFormat keyword;
    QTextCharFormat number;
    QTextCharFormat comment;
    QTextCharFormat string;
    QTextCharFormat character;
    QTextCharFormat enumeration;
};

#endif
