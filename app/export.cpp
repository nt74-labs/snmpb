// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "export.h"

#include <QChar>
#include <QStringList>

namespace SnmpBExport
{

namespace
{

// A field is "really" a number if the spreadsheet will treat it as one. Used
// only to avoid mangling negative values with the injection guard.
bool isNumeric(const QString &s)
{
    if (s.isEmpty())
        return false;

    bool ok = false;
    s.toDouble(&ok);
    return ok;
}

bool beginsWithFormulaTrigger(const QString &s)
{
    if (s.isEmpty())
        return false;

    const QChar c = s.at(0);

    if (c == '=' || c == '@' || c == '\t' || c == '\r')
        return true;

    if (c == '+' || c == '-')
        return !isNumeric(s);

    return false;
}


} // namespace

QString guardFormula(const QString &cell)
{
    if (beginsWithFormulaTrigger(cell))
    {
        QString out = cell;
        out.prepend(QLatin1Char('\''));
        return out;
    }
    return cell;
}

QString csvEscape(const QString &cell, bool guardFormulas)
{
    QString out = cell;

    if (guardFormulas && beginsWithFormulaTrigger(out))
        out.prepend(QLatin1Char('\''));

    const bool quote = out.contains(QLatin1Char('"'))
                    || out.contains(QLatin1Char(','))
                    || out.contains(QLatin1Char('\n'))
                    || out.contains(QLatin1Char('\r'))
                    || (!out.isEmpty() &&
                        (out.at(0).isSpace() || out.at(out.size() - 1).isSpace()));

    if (quote)
    {
        out.replace(QLatin1String("\""), QLatin1String("\"\""));
        out.prepend(QLatin1Char('"'));
        out.append(QLatin1Char('"'));
    }

    return out;
}

QByteArray toCsv(const QStringList &header,
                 const QList<QStringList> &rows,
                 bool withBom)
{
    QString out;

    const auto writeLine = [&out](const QStringList &cells, int columns)
    {
        QStringList escaped;
        escaped.reserve(columns);

        for (int i = 0; i < columns; i++)
            escaped << csvEscape(i < cells.size() ? cells.at(i) : QString());

        out += escaped.join(QLatin1Char(','));
        out += QLatin1String("\r\n");   // RFC 4180 line ending
    };

    writeLine(header, header.size());

    for (const QStringList &row : rows)
        writeLine(row, header.size());

    QByteArray data = out.toUtf8();

    if (withBom)
        data.prepend("\xEF\xBB\xBF");

    return data;
}

QString hexBytes(const QByteArray &raw)
{
    if (raw.isEmpty())
        return QString();

    return QLatin1String("0x") + QString::fromLatin1(raw.toHex());
}

bool needsHex(const QByteArray &raw)
{
    if (raw.isEmpty())
        return false;

    const QString text = QString::fromUtf8(raw);

    // Invalid UTF-8 round-trips to different bytes.
    if (text.toUtf8() != raw)
        return true;

    for (const QChar c : text)
        if (c.unicode() < 0x20 && c != QLatin1Char('\t'))
            return true;

    return false;
}

QByteArray toCsvWithRaw(const QStringList &header,
                        const QList<QStringList> &cells,
                        const QList<QStringList> &raws,
                        bool withBom)
{
    // Which columns carry raw data at all. A column whose raw cells are all
    // empty (status, type, "not available") gains nothing from a twin.
    const int columns = header.size();
    QVector<bool> hasRaw(columns, false);
    for (const QStringList &row : raws)
    {
        for (int i = 0; i < columns; i++)
        {
            if (i < row.size() && !row.at(i).isEmpty())
                hasRaw[i] = true;
        }
    }

    // The output layout: every raw-bearing column is followed by its twin.
    QStringList outHeader;
    for (int i = 0; i < columns; i++)
    {
        outHeader << header.at(i);
        if (hasRaw[i])
            outHeader << header.at(i) + QStringLiteral(" (raw)");
    }

    const bool *twin = hasRaw.constData();
    QList<QStringList> outRows;
    outRows.reserve(cells.size());
    for (int r = 0; r < cells.size(); r++)
    {
        const QStringList &row = cells.at(r);
        const QStringList &rowRaw =
            (r < raws.size()) ? raws.at(r) : QStringList();
        QStringList out;
        out.reserve(outHeader.size());

        for (int i = 0; i < columns; i++)
        {
            out << (i < row.size() ? row.at(i) : QString());
            if (twin[i])
                out << (i < rowRaw.size() ? rowRaw.at(i) : QString());
        }
        outRows << out;
    }

    return toCsv(outHeader, outRows, withBom);
}

} // namespace SnmpBExport
