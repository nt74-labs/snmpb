// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "valueformatter.h"

#include <QStringConverter>
#include <QStringDecoder>

#include <algorithm>

namespace ValueFormatting
{

namespace
{

// How many octets of a binary value a cell shows before it stops. Enough to
// recognise a header (an engine ID, a MAC plus a couple of bytes), short
// enough that the elision is honest rather than a truncated wall of hex.
constexpr int kInlineOctets = 24;

constexpr int kDumpOctetsPerLine = 16;

bool IsAllowedInText(QChar c)
{
    if (c == QLatin1Char('\t') || c == QLatin1Char('\n') || c == QLatin1Char('\r'))
        return true;

    // A validated UTF-8 decode can legitimately contain surrogate pairs, and
    // each half fails isPrint() on its own.
    if (c.isHighSurrogate() || c.isLowSurrogate())
        return true;

    return c.isPrint();
}

// Decides whether an OCTET STRING is text. Deliberately conservative: a
// wrong "text" verdict shows mojibake, a wrong "hex" verdict only shows
// bytes, so the doubtful cases fall to hex.
bool DecodeText(const QByteArray &bytes, QString *text)
{
    QStringDecoder decoder(QStringDecoder::Utf8,
                           QStringConverter::Flag::Stateless);
    const QString decoded = decoder.decode(bytes);

    // Invalid UTF-8 includes overlong forms and encoded surrogates, which is
    // exactly what we want rejected: those are the classic mojibake sources.
    if (decoder.hasError())
        return false;

    bool hasLetterOrDigit = false;
    bool allAscii = true;

    for (const QChar c : decoded)
    {
        if (!IsAllowedInText(c))
            return false;

        if (c.isLetterOrNumber())
            hasLetterOrDigit = true;

        if (c.unicode() > 0x7e)
            allAscii = false;
    }

    // Valid UTF-8 of printable exotic characters with no letter or digit in it
    // is far more likely to be a binary payload that happened to decode than a
    // string somebody meant to store. Pure-ASCII punctuation ("-----") is not.
    if (!allAscii && !hasLetterOrDigit)
        return false;

    *text = decoded;
    return true;
}

QString EscapeForSingleLine(const QString &text)
{
    QString escaped;
    escaped.reserve(text.size());

    for (const QChar c : text)
    {
        switch (c.unicode())
        {
        case '\n': escaped += QLatin1String("\\n"); break;
        case '\t': escaped += QLatin1String("\\t"); break;
        case '\r': escaped += QLatin1String("\\r"); break;
        default: escaped += c; break;
        }
    }

    return escaped;
}

QString HexOf(const QByteArray &bytes)
{
    QByteArray hex = bytes.toHex();
    return QString::fromLatin1(hex);
}

QString SpacedHex(const QByteArray &bytes, int limit)
{
    QString out;
    const int count = limit < 0 ? static_cast<int>(bytes.size())
                               : std::min(static_cast<int>(bytes.size()), limit);

    for (int i = 0; i < count; ++i)
    {
        if (i)
            out += QLatin1Char(' ');
        out += QStringLiteral("%1").arg(
            static_cast<quint8>(bytes.at(i)), 2, 16, QLatin1Char('0'));
    }

    return out;
}

bool IsMacLike(const QString &hint, const QByteArray &bytes)
{
    return bytes.size() == 6 && hint.trimmed() == QLatin1String("1x:");
}

QString PaddedMac(const QByteArray &bytes)
{
    QString mac;
    for (int i = 0; i < bytes.size(); ++i)
    {
        if (i)
            mac += QLatin1Char(':');
        mac += QStringLiteral("%1").arg(static_cast<quint8>(bytes.at(i)), 2, 16,
                                        QLatin1Char('0'));
    }
    return mac;
}

QString EnumList(const QVector<MibNamedNumber> &names)
{
    QStringList parts;
    parts.reserve(names.size());

    for (const MibNamedNumber &entry : names)
        parts << QStringLiteral("%1(%2)").arg(entry.name).arg(entry.value);

    return parts.join(QStringLiteral(", "));
}

}  // namespace

QString Elide(const QString &text, int limit)
{
    if (limit <= 0 || text.size() <= limit)
        return text;

    // One character for the ellipsis, so the result is exactly `limit` long
    // and a column does not shift between elided and unelided rows.
    return text.left(limit - 1) + QChar(0x2026);
}

QString GroupDigits(quint64 value)
{
    const QString digits = QString::number(value);
    QString grouped;
    grouped.reserve(digits.size() + digits.size() / 3);

    const int lead = digits.size() % 3 == 0 ? 3 : digits.size() % 3;

    for (int i = 0; i < digits.size(); ++i)
    {
        if (i && (i - lead) % 3 == 0)
            grouped += QChar(0x202F);  // narrow no-break space: not copyable as data
        grouped += digits.at(i);
    }

    return grouped;
}

HexDumpLayout HexDumpLayoutOf(const QByteArray &bytes)
{
    HexDumpLayout layout;

    if (bytes.isEmpty())
    {
        // "(no octets)" is prose, not a grid; nothing to paint over it.
        layout.text = QStringLiteral("(no octets)");
        return layout;
    }

    // Positions are document offsets; QString::length() is qsizetype in Qt 6.
    const auto here = [&layout]() { return layout.text.length(); };
    const auto AppendRun = [&layout, &here](HexDumpRole role, int length)
    {
        layout.spans.append({static_cast<int>(here()), length, role});
    };

    for (int offset = 0; offset < bytes.size(); offset += kDumpOctetsPerLine)
    {
        const int lineLength = std::min(
            kDumpOctetsPerLine, static_cast<int>(bytes.size()) - offset);

        // The whole left gutter is alignment: the offset digits and the space
        // that separates them from the hex column recede together.
        const QString gutter =
            QStringLiteral("%1  ").arg(offset, 4, 16, QLatin1Char('0'));
        AppendRun(HexDumpRole::Offset, static_cast<int>(gutter.length()));
        layout.text += gutter;

        // The hex column: sixteen padded slots plus the classic gap between
        // the two groups of eight, so the ASCII gutter starts at the same
        // column on every line -- including a short final one.
        AppendRun(HexDumpRole::Bytes, kDumpOctetsPerLine * 3 + 1);
        for (int i = 0; i < kDumpOctetsPerLine; ++i)
        {
            if (i < lineLength)
            {
                const auto byte = static_cast<unsigned char>(bytes.at(offset + i));
                layout.text += QStringLiteral("%1 ").arg(byte, 2, 16, QLatin1Char('0'));
            }
            else
            {
                layout.text += QStringLiteral("   ");
            }

            if (i == 7)
                layout.text += QLatin1Char(' ');
        }

        // Two spaces carry the eye from the hex column to the ASCII gutter.
        // They are alignment and carry no ink; byte panes use spacing, not
        // pipe characters, to separate the columns.
        layout.text += QStringLiteral("  ");

        // The ASCII gutter. Runs of one role share a span, so a line of
        // printable text is a single span rather than one per character.
        for (int i = 0; i < lineLength; ++i)
        {
            const auto byte = static_cast<unsigned char>(bytes.at(offset + i));
            const bool printable = byte >= 0x20 && byte < 0x7f;
            const HexDumpRole role =
                printable ? HexDumpRole::Ascii : HexDumpRole::Dot;

            if (!layout.spans.isEmpty() &&
                layout.spans.last().role == role &&
                layout.spans.last().position + layout.spans.last().length ==
                    here())
            {
                ++layout.spans.last().length;
            }
            else
            {
                AppendRun(role, 1);
            }

            layout.text += printable ? QLatin1Char(static_cast<char>(byte))
                                     : QLatin1Char('.');
        }

        if (offset + kDumpOctetsPerLine < bytes.size())
            layout.text += QLatin1Char('\n');
    }

    return layout;
}

QString HexDump(const QByteArray &bytes)
{
    return HexDumpLayoutOf(bytes).text;
}

bool HasSuspiciousChars(const QString &text)
{
    for (int i = 0; i < text.size(); ++i)
    {
        const QChar c = text.at(i);

        if (c == QChar(0xfffd))
            return true;

        if (c.unicode() < 0x20 && c != QLatin1Char('\t') &&
            c != QLatin1Char('\n') && c != QLatin1Char('\r'))
            return true;

        if (c.isHighSurrogate())
        {
            if (i + 1 >= text.size() || !text.at(i + 1).isLowSurrogate())
                return true;
            ++i;
        }
        else if (c.isLowSurrogate())
        {
            return true;
        }
    }

    return false;
}

View Octets(const QByteArray &bytes, const QString &displayHint,
            const QString &hintedText, const Options &opts)
{
    View view;
    view.raw = HexOf(bytes);
    view.unit = QString();

    // Emptiness is answered before the hint: an empty value has no rendering
    // under any DISPLAY-HINT, and a blank cell looks like a failed row.
    if (bytes.isEmpty())
    {
        view.kind = Kind::Empty;
        view.full = QStringLiteral("\"\" (0 octets)");
        view.pretty = view.full;
        view.detail = QStringLiteral("zero-length OCTET STRING");
        return view;
    }

    // A DISPLAY-HINT is a contract: the bytes have exactly one right
    // rendering, and the compiler already implements RFC 2579.
    if (!displayHint.isEmpty())
    {
        view.kind = Kind::Text;
        view.full = hintedText.isEmpty() ? view.raw : hintedText;

        // net-snmp suppresses leading zeros under "1x:", so a MAC comes out as
        // "2:19:23:23:1:61". A six-octet hardware address is the one case
        // where that is unambiguously wrong: every other tool, and every label
        // printed on the hardware, pads to two digits.
        if (IsMacLike(displayHint, bytes))
            view.full = PaddedMac(bytes);

        view.pretty = Elide(view.full, opts.maxPretty);
        view.detail = HexDump(bytes) + QLatin1String("\nDISPLAY-HINT: ") +
                      displayHint;
        return view;
    }

    QString text;
    if (DecodeText(bytes, &text))
    {
        view.kind = Kind::Text;
        const QString escaped = EscapeForSingleLine(text);
        view.full = opts.quoteText ? QLatin1Char('"') + escaped + QLatin1Char('"')
                                   : escaped;
        view.pretty = Elide(view.full, opts.maxPretty);
        view.detail = HexDump(bytes);
        view.suspicious = HasSuspiciousChars(text);
        return view;
    }

    // Not text. Say so, with the shape of the value and the size, so that a
    // cell is recognisable at a glance and the viewer knows to look closer.
    view.kind = Kind::Hex;
    view.suspicious = true;

    const QString head = SpacedHex(bytes, kInlineOctets);
    if (bytes.size() > kInlineOctets)
    {
        view.full = QStringLiteral("0x%1 %2 (%3 octets)")
                        .arg(head)
                        .arg(QChar(0x2026))
                        .arg(bytes.size());
    }
    else
    {
        view.full = QStringLiteral("0x%1 (%2 octets)").arg(head).arg(bytes.size());
    }

    view.pretty = Elide(view.full, opts.maxPretty);
    view.detail = HexDump(bytes);
    return view;
}

View Integer(qint64 value, const MibTypeInfo *type, const Options &opts)
{
    View view;
    view.raw = QString::number(value);
    view.unit = type ? type->Units() : QString();

    const QVector<MibNamedNumber> names =
        type ? type->NamedNumbers() : QVector<MibNamedNumber>();

    for (const MibNamedNumber &entry : names)
    {
        if (entry.value == value)
        {
            view.kind = Kind::Enumerated;
            view.full = QStringLiteral("%1 (%2)").arg(entry.name).arg(value);
            view.pretty = Elide(view.full, opts.maxPretty);
            view.detail = QStringLiteral("%1 { %2 }")
                              .arg(type && !type->Name().isEmpty()
                                       ? type->Name()
                                       : QStringLiteral("INTEGER"))
                              .arg(EnumList(names));
            return view;
        }
    }

    view.kind = Kind::Number;
    view.full = opts.groupDigits ? GroupDigits(static_cast<quint64>(value))
                                 : QString::number(value);
    if (!view.unit.isEmpty())
        view.full += QLatin1Char(' ') + view.unit;
    view.pretty = Elide(view.full, opts.maxPretty);

    if (!names.isEmpty())
        view.detail = QStringLiteral("INTEGER { %1 }").arg(EnumList(names));

    return view;
}

View Number(quint64 value, Kind kind, const QString &unit, const Options &opts)
{
    View view;
    view.kind = kind;
    view.raw = QString::number(value);
    view.unit = unit;

    view.full = opts.groupDigits ? GroupDigits(value) : QString::number(value);
    if (!unit.isEmpty())
        view.full += QLatin1Char(' ') + unit;

    view.pretty = Elide(view.full, opts.maxPretty);
    return view;
}

View Ticks(quint64 centiseconds, const Options &opts)
{
    View view;
    view.kind = Kind::Ticks;
    view.raw = QString::number(centiseconds);

    const quint64 totalSeconds = centiseconds / 100;
    const quint64 hundredths = centiseconds % 100;
    const quint64 days = totalSeconds / 86400;
    const quint64 hours = (totalSeconds % 86400) / 3600;
    const quint64 minutes = (totalSeconds % 3600) / 60;
    const quint64 seconds = totalSeconds % 60;

    // Same information at three scales: a column is narrow, so the form grows
    // only as the value needs it.
    if (days > 0)
    {
        view.full = QStringLiteral("%1d %2:%3:%4.%5")
                        .arg(days)
                        .arg(hours, 2, 10, QLatin1Char('0'))
                        .arg(minutes, 2, 10, QLatin1Char('0'))
                        .arg(seconds, 2, 10, QLatin1Char('0'))
                        .arg(hundredths, 2, 10, QLatin1Char('0'));
    }
    else if (totalSeconds >= 3600)
    {
        view.full = QStringLiteral("%1:%2:%3.%4")
                        .arg(hours)
                        .arg(minutes, 2, 10, QLatin1Char('0'))
                        .arg(seconds, 2, 10, QLatin1Char('0'))
                        .arg(hundredths, 2, 10, QLatin1Char('0'));
    }
    else if (totalSeconds >= 60)
    {
        view.full = QStringLiteral("%1:%2.%3")
                        .arg(minutes)
                        .arg(seconds, 2, 10, QLatin1Char('0'))
                        .arg(hundredths, 2, 10, QLatin1Char('0'));
    }
    else
    {
        view.full = QStringLiteral("%1.%2 s")
                        .arg(seconds)
                        .arg(hundredths, 2, 10, QLatin1Char('0'));
    }

    view.pretty = Elide(view.full, opts.maxPretty);

    QString verbose;
    if (days > 0)
        verbose = QStringLiteral("%1 days ").arg(days);
    verbose += QStringLiteral("%1 hours %2 minutes %3.%4 seconds")
                   .arg(days * 24 + hours)
                   .arg(minutes)
                   .arg(seconds, 2, 10, QLatin1Char('0'))
                   .arg(hundredths, 2, 10, QLatin1Char('0'));

    view.detail = QStringLiteral("%1 centiseconds (%2)").arg(centiseconds).arg(verbose);
    return view;
}

View Oid(const QVector<quint32> &subids, const QString &symbolic,
         const Options &opts)
{
    View view;
    view.kind = Kind::Oid;

    QString numeric;
    if (subids.isEmpty())
    {
        // "0.0" is a valid OID value and a meaningful one (zeroDotZero); an
        // empty list is not an OID, so say nothing rather than ".0".
        view.full = QString();
        view.pretty = QString();
        return view;
    }

    for (const quint32 sub : subids)
        numeric += QLatin1Char('.') + QString::number(sub);

    view.raw = numeric;

    if (!symbolic.isEmpty() && symbolic != numeric)
        view.full = QStringLiteral("%1 (%2)").arg(symbolic, numeric);
    else if (subids.size() == 2 && subids.at(0) == 0 && subids.at(1) == 0)
        view.full = QStringLiteral("0.0 (zeroDotZero)");
    else
        view.full = symbolic.isEmpty() ? numeric : symbolic;

    view.pretty = Elide(view.full, opts.maxPretty);
    view.detail = numeric;
    return view;
}

View Address(const QByteArray &bytes, const Options &opts)
{
    if (bytes.size() != 4)
    {
        View view = Octets(bytes, QString(), QString(), opts);
        view.kind = Kind::Address;
        return view;
    }

    View view;
    view.kind = Kind::Address;

    QString dotted;
    for (int i = 0; i < 4; ++i)
    {
        if (i)
            dotted += QLatin1Char('.');
        dotted += QString::number(static_cast<quint8>(bytes.at(i)));
    }

    view.raw = dotted;
    view.full = dotted;
    view.pretty = dotted;
    return view;
}

namespace
{

QString Ipv6Text(const QByteArray &bytes)
{
    quint16 groups[8] = {};
    for (int i = 0; i < 8; ++i)
    {
        groups[i] = static_cast<quint16>((static_cast<quint8>(bytes.at(i * 2)) << 8) |
                                         static_cast<quint8>(bytes.at(i * 2 + 1)));
    }

    // RFC 5952 section 4.2: the IPv4-mapped prefix uses a dotted-quad tail.
    if (groups[0] == 0 && groups[1] == 0 && groups[2] == 0 &&
        groups[3] == 0 && groups[4] == 0 && groups[5] == 0xffff)
    {
        return QStringLiteral("::ffff:%1.%2.%3.%4")
            .arg(static_cast<quint8>(bytes.at(12)))
            .arg(static_cast<quint8>(bytes.at(13)))
            .arg(static_cast<quint8>(bytes.at(14)))
            .arg(static_cast<quint8>(bytes.at(15)));
    }

    // Longest run of zero groups, first on a tie, compressed only when it is
    // at least two groups long (RFC 5952 section 4.2.2).
    int bestStart = -1;
    int bestLen = 0;
    for (int i = 0; i < 8;)
    {
        if (groups[i] != 0)
        {
            ++i;
            continue;
        }
        int end = i;
        while (end < 8 && groups[end] == 0)
            ++end;
        if (end - i > bestLen)
        {
            bestStart = i;
            bestLen = end - i;
        }
        i = end;
    }
    if (bestLen < 2)
        bestStart = -1;

    QString out;
    for (int i = 0; i < 8;)
    {
        if (i == bestStart)
        {
            out += QLatin1String("::");
            i += bestLen;
            continue;
        }
        if (!out.isEmpty() && !out.endsWith(QLatin1String("::")))
            out += QLatin1Char(':');
        out += QString::number(groups[i], 16);
        ++i;
    }
    return out;
}

QString ZoneSuffix(const QByteArray &bytes, int offset)
{
    const quint32 zone =
        (static_cast<quint32>(static_cast<quint8>(bytes.at(offset))) << 24) |
        (static_cast<quint32>(static_cast<quint8>(bytes.at(offset + 1))) << 16) |
        (static_cast<quint32>(static_cast<quint8>(bytes.at(offset + 2))) << 8) |
        static_cast<quint8>(bytes.at(offset + 3));
    return QLatin1Char('%') + QString::number(zone);
}

View Ipv6View(const QByteArray &addressBytes, const QByteArray &allBytes,
              int zoneOffset, const Options &opts)
{
    View view;
    view.kind = Kind::Address;
    view.raw = HexOf(allBytes);

    QString text = Ipv6Text(addressBytes);
    if (zoneOffset >= 0)
        text += ZoneSuffix(allBytes, zoneOffset);

    view.full = text;
    view.pretty = Elide(text, opts.maxPretty);
    view.detail = HexDump(allBytes);
    return view;
}

View Ipv4zView(const QByteArray &bytes, const Options &opts)
{
    View view;
    view.kind = Kind::Address;
    view.raw = HexOf(bytes);

    QString text;
    for (int i = 0; i < 4; ++i)
    {
        if (i)
            text += QLatin1Char('.');
        text += QString::number(static_cast<quint8>(bytes.at(i)));
    }
    text += ZoneSuffix(bytes, 4);
    view.full = text;
    view.pretty = Elide(text, opts.maxPretty);
    view.detail = HexDump(bytes);
    return view;
}

QByteArray PaddedTo(const QByteArray &bytes, int size, bool rightAlign)
{
    QByteArray out(size, '\0');
    if (rightAlign)
        out.replace(size - bytes.size(), bytes.size(), bytes);
    else
        out.replace(0, bytes.size(), bytes);
    return out;
}

}  // namespace

View AddressForType(const QByteArray &bytes, const QString &typeName,
                    const Options &opts)
{
    if (typeName == QLatin1String("InetAddressIPv6") ||
        typeName == QLatin1String("Ipv6Address"))
    {
        if (bytes.size() != 16)
            return View();
        return Ipv6View(bytes, bytes, -1, opts);
    }

    if (typeName == QLatin1String("InetAddressIPv6z"))
    {
        if (bytes.size() != 20)
            return View();
        return Ipv6View(bytes.left(16), bytes, 16, opts);
    }

    if (typeName == QLatin1String("InetAddressIPv4"))
    {
        if (bytes.size() != 4)
            return View();
        return Address(bytes, opts);
    }

    if (typeName == QLatin1String("InetAddressIPv4z"))
    {
        if (bytes.size() != 8)
            return View();
        return Ipv4zView(bytes, opts);
    }

    if (typeName == QLatin1String("InetAddress"))
    {
        switch (bytes.size())
        {
        case 4:  return Address(bytes, opts);
        case 8:  return Ipv4zView(bytes, opts);
        case 16: return Ipv6View(bytes, bytes, -1, opts);
        case 20: return Ipv6View(bytes.left(16), bytes, 16, opts);
        default: return View();
        }
    }

    if (typeName == QLatin1String("Ipv6AddressPrefix"))
    {
        if (bytes.isEmpty() || bytes.size() > 16)
            return View();
        const QByteArray padded = PaddedTo(bytes, 16, false);
        return Ipv6View(padded, bytes, -1, opts);
    }

    if (typeName == QLatin1String("Ipv6AddressIfIdentifier") ||
        typeName == QLatin1String("Ipv6AddressIfIdentifierTC"))
    {
        if (bytes.isEmpty() || bytes.size() > 8)
            return View();
        const QByteArray padded = PaddedTo(bytes, 16, true);
        return Ipv6View(padded, bytes, -1, opts);
    }

    return View();
}
View Bits(const QByteArray &bytes, const MibTypeInfo *type, const Options &opts)
{
    View view;
    view.kind = Kind::Bits;
    view.raw = HexOf(bytes);
    view.unit = type ? type->Units() : QString();
    view.detail = HexDump(bytes);

    const QVector<MibNamedNumber> names =
        type ? type->NamedNumbers() : QVector<MibNamedNumber>();

    // RFC 2578: bit 0 is the most significant bit of the first octet.
    QStringList set;
    QStringList numbers;

    for (int bit = 0; bit < bytes.size() * 8; ++bit)
    {
        const auto byte = static_cast<quint8>(bytes.at(bit / 8));
        if (!(byte & (0x80 >> (bit % 8))))
            continue;

        QString label;
        for (const MibNamedNumber &entry : names)
        {
            if (entry.value == bit)
            {
                label = entry.name;
                break;
            }
        }

        set << (label.isEmpty() ? QStringLiteral("bit%1").arg(bit) : label);
        numbers << QString::number(bit);
    }

    if (set.isEmpty())
        view.full = bytes.isEmpty() ? QStringLiteral("(no bits set)")
                                    : QStringLiteral("(no bits set) 0x%1")
                                          .arg(SpacedHex(bytes, kInlineOctets));
    else
        view.full = set.join(QStringLiteral(", "));

    view.pretty = Elide(view.full, opts.maxPretty);

    if (!numbers.isEmpty())
        view.detail += QStringLiteral("\nbits: %1").arg(numbers.join(QLatin1Char(' ')));

    return view;
}

View Error(const QString &reason, const QString &remedy)
{
    View view;
    view.kind = Kind::Error;
    view.pretty = reason;
    view.full = reason;
    view.detail = remedy;
    return view;
}

}  // namespace ValueFormatting
