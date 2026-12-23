// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "mibencoding.h"

namespace MibEncoding
{

namespace
{

QString DecodeUtf16(const QByteArray &bytes, bool little)
{
    QString text;
    text.reserve((bytes.size() - 2) / 2);
    for (int i = 2; i + 1 < bytes.size(); i += 2)
    {
        const uchar a = static_cast<uchar>(bytes.at(i));
        const uchar b = static_cast<uchar>(bytes.at(i + 1));
        const ushort unit = little
            ? static_cast<ushort>(a | (b << 8))
            : static_cast<ushort>((a << 8) | b);
        text.append(QChar(unit));
    }
    return text;
}

}  // namespace

QString DecodeText(const QByteArray &bytes)
{
    if (bytes.startsWith("\xEF\xBB\xBF"))
        return QString::fromUtf8(bytes.mid(3));
    if (bytes.startsWith("\xFF\xFE"))
        return DecodeUtf16(bytes, true);
    if (bytes.startsWith("\xFE\xFF"))
        return DecodeUtf16(bytes, false);

    QString text = QString::fromUtf8(bytes);
    if (text.contains(QChar::ReplacementCharacter))
        return QString::fromLatin1(bytes);
    return text;
}

QByteArray ToUtf8(const QByteArray &bytes)
{
    return DecodeText(bytes).toUtf8();
}

}  // namespace MibEncoding
