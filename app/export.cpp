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

} // namespace SnmpBExport
