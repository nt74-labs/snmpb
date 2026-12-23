// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibreparer.h"

#include <QCoreApplication>
#include <QChar>
#include <QStringList>

namespace MibRepair
{

Result RepairText(const QString &input)
{
    Result result;
    QStringList output;
    const QStringList lines = input.split(QLatin1Char('\n'));
    bool inString = false;

    for (int lineIndex = 0; lineIndex < lines.size(); lineIndex++)
    {
        const QString line = lines.at(lineIndex);
        QString code;
        QString comment;
        bool hasComment = false;
        bool codeChanged = false;
        int commentStart = -1;

        for (int i = 0; i < line.size(); i++)
        {
            const QChar ch = line.at(i);
            if (!inString && ch == QLatin1Char('-') &&
                i + 1 < line.size() && line.at(i + 1) == QLatin1Char('-'))
            {
                commentStart = i;
                hasComment = true;
                break;
            }
            if (ch == QLatin1Char('"'))
            {
                if (inString && i + 1 < line.size() &&
                    line.at(i + 1) == QLatin1Char('"'))
                {
                    code += QStringLiteral("\"\"");
                    i++;
                    continue;
                }
                inString = !inString;
                code += ch;
                continue;
            }
            if (!inString && ch == QLatin1Char('_'))
            {
                code += QLatin1Char('-');
                codeChanged = true;
                continue;
            }
            code += ch;
        }

        if (hasComment)
            comment = line.mid(commentStart);

        bool commentChanged = false;
        bool nestedCommentChanged = false;
        if (hasComment)
        {
            // A nested opener such as "-- -- text" is a line comment to
            // net-snmp only until the second "--"; flatten that second opener
            // so the rest of the line stays a comment.
            int pos = 0;
            while (pos < comment.size() &&
                   (comment.at(pos) == QLatin1Char(' ') ||
                    comment.at(pos) == QLatin1Char('\t')))
                ++pos;
            if (comment.mid(pos, 2) == QLatin1String("--"))
            {
                int next = pos + 2;
                while (next < comment.size() &&
                       (comment.at(next) == QLatin1Char(' ') ||
                        comment.at(next) == QLatin1Char('\t')))
                    ++next;
                if (comment.mid(next, 2) == QLatin1String("--"))
                {
                    comment.replace(next, 2, QStringLiteral("- -"));
                    nestedCommentChanged = true;
                    commentChanged = true;
                }
            }
            QString repairedComment;
            for (int i = 0; i < comment.size();)
            {
                if (comment.at(i) != QLatin1Char('-'))
                {
                    repairedComment += comment.at(i);
                    i++;
                    continue;
                }
                int end = i;
                while (end < comment.size() &&
                       comment.at(end) == QLatin1Char('-'))
                    end++;
                const int run = end - i;
                repairedComment += comment.mid(i, run);
                if (run >= 3 && (run % 2) == 1)
                {
                    repairedComment += QLatin1Char('-');
                    commentChanged = true;
                }
                i = end;
            }
            comment = repairedComment;
        }

        output << code + comment;

        if (codeChanged)
            result.changes << QCoreApplication::translate(
                "MibRepair",
                "Line %1: underscores in identifiers replaced with hyphens")
                .arg(lineIndex + 1);
        if (nestedCommentChanged)
            result.changes << QCoreApplication::translate(
                "MibRepair",
                "Line %1: nested comment opener flattened")
                .arg(lineIndex + 1);
        if (commentChanged && !nestedCommentChanged)
            result.changes << QCoreApplication::translate(
                "MibRepair",
                "Line %1: odd comment dash run made even")
                .arg(lineIndex + 1);
    }

    result.text = output.join(QLatin1Char('\n'));
    return result;
}

} // namespace MibRepair
