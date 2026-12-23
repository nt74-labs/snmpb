// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "valueparser.h"

#include <QCoreApplication>
#include <QRegularExpression>
#include <QStringList>
#include <QVector>

namespace SnmpBValueParser
{

namespace
{

using Form = Result::Form;

// The number forms accept the digit grouping the inspector shows
// ("4 294 967 295"); a thin or narrow space is still a separator. An octet
// string may legitimately contain a space, so grouping is stripped only for
// the number syntaxes.
QString StripGrouping(const QString &text)
{
    QString out = text;
    out.remove(QLatin1Char(' '));
    out.remove(QChar(0x00A0));   // no-break space
    out.remove(QChar(0x202F));   // narrow no-break space (Qt's grouping)
    return out;
}

// `0x…`, optionally grouped, case-insensitive digits, even length. Returns
// the bytes, or an empty byte array when the text is not a hex blob. A lone
// "0x" with no digits is not a form -- it names nothing.
bool TryHex(const QString &text, QByteArray *out)
{
    QString body = StripGrouping(text);

    if (!body.startsWith(QLatin1String("0x")) &&
        !body.startsWith(QLatin1String("0X")))
        return false;

    body.remove(0, 2);
    if (body.isEmpty() || (body.size() % 2) != 0)
        return false;

    for (const QChar c : body)
    {
        if (!c.isLetterOrNumber() ||
            (!c.isDigit() &&
             c.toLower() > QLatin1Char('f')))
            return false;
    }

    *out = QByteArray::fromHex(body.toLatin1());
    return true;
}

bool TryUnsigned(const QString &text, qulonglong *out)
{
    QString body = StripGrouping(text);
    if (body.isEmpty() || !body.at(0).isDigit())
        return false;

    bool ok = false;
    const qulonglong value = body.toULongLong(&ok);
    if (!ok)
        return false;

    *out = value;
    return true;
}

bool TrySigned(const QString &text, qlonglong *out)
{
    QString body = StripGrouping(text);
    if (body.isEmpty())
        return false;

    bool ok = false;
    const qlonglong value = body.toLongLong(&ok);
    if (!ok)
        return false;

    *out = value;
    return true;
}

// The error sentences name what was typed, what went wrong, and the forms
// that would work -- the same cause-then-remedy shape every error in the
// application uses.
QString RangeError(const QString &text, const QVector<MibRange> &ranges,
                   const QString &typeName)
{
    QStringList parts;
    for (const MibRange &range : ranges)
        parts << QStringLiteral("%1..%2").arg(range.min).arg(range.max);

    return QCoreApplication::translate("SnmpBValueParser", "%1 is outside the range this type allows (%2)."
                          " Type a value between them, or a named value."
                          "%3")
        .arg(StripGrouping(text), parts.join(QStringLiteral(", ")),
             typeName.isEmpty() ? QString()
                                : QCoreApplication::translate("SnmpBValueParser", " The type is %1.")
                                      .arg(typeName));
}

// The wire type itself bounds a value, whether or not the MIB narrowed
// the range further: an Integer32 above 2^31-1 encodes as a five-byte
// INTEGER on LP64 and truncates where long is 32 bits, and a counter or
// gauge beyond 2^32-1 is reduced modulo 2^32 by the encoder. The MIB's
// ranges can narrow this, never widen it. Returns empty when the value
// fits the wire; an error sentence when it does not.
QString WireBoundError(const QString &text, const QString &wireName,
                       qint64 value, bool isCounter)
{
    const qint64 floor = isCounter ? 0 : -2147483648LL;
    const qint64 ceiling = isCounter ? 4294967295LL : 2147483647LL;
    if (value >= floor && value <= ceiling)
        return QString();

    const QVector<MibRange> wire = {MibRange{floor, ceiling}};
    return RangeError(text, wire, wireName);
}

// TimeTicks is a 32-bit count of hundredths of a second: a duration a
// user can reasonably type ("500d") but no agent can carry.
QString TimeTicksOverflowError(const QString &text)
{
    return QCoreApplication::translate("SnmpBValueParser", "%1 is longer than TimeTicks can carry. The"
                          " counter holds hundredths of a second, 0 to"
                          " 4294967295 -- about 497 days -- so a longer"
                          " duration cannot be set.")
        .arg(text.trimmed());
}

QString HexError()
{
    return QCoreApplication::translate("SnmpBValueParser", "Hex must be even-length digits after 0x,"
                          " for example 0x00a1ff. Plain text is also"
                          " accepted and is sent as its UTF-8 bytes.");
}
// A DISPLAY-HINT whose format codes turn bytes into numbers or hex (x, d,
// o) renders text that is not the byte string itself. Sending that text as
// UTF-8 would set the wrong value, so the parser only accepts the raw hex.
// String hints (a, t) are already the bytes and stay allowed as plain text.
bool HintNeedsBinary(const QString &hint)
{
    for (const QChar c : hint)
    {
        if (c.isDigit() || c == QLatin1Char('*'))
            continue;
        if (c == QLatin1Char('a') || c == QLatin1Char('t'))
            continue;
        if (c == QLatin1Char('x') || c == QLatin1Char('d') ||
            c == QLatin1Char('o'))
            return true;
    }
    return false;
}

QString HintedTextError(const QString &text, const QString &hint)
{
    return QCoreApplication::translate("SnmpBValueParser", "%1 is the display text of this type's"
                          " DISPLAY-HINT (%2), not the octets to"
                          " send. Type the value as hex with a 0x prefix"
                          " (for example 0x00a1ff).")
        .arg(text.trimmed(), hint.trimmed());
}

// The fractional part. The formatter always prints two digits (hundredths);
// a single digit typed by hand reads as tenths, the way a person means it:
// "7.8" is 7.8 seconds, not 7.08.
qint64 Hundredths(const QString &digits)
{
    const qint64 value = digits.toLongLong();
    return (digits.size() == 1) ? value * 10 : value;
}

// `14d 06:56:07.89`, `6:56:07.89`, `56:07.89`, `7.89` -- the forms Ticks()
// renders, back into centiseconds. Returns -1 when the text is not one.
qint64 TryTicksPretty(const QString &text)
{
    static const QRegularExpression full(
        QStringLiteral("^(?:(\\d+)d\\s+)?(\\d+):(\\d{1,2}):(\\d{1,2})\\.(\\d{1,2})$"));
    static const QRegularExpression minutes(
        QStringLiteral("^(\\d+):(\\d{1,2})\\.(\\d{1,2})$"));
    static const QRegularExpression seconds(
        QStringLiteral("^(\\d+)\\.(\\d{1,2})$"));

    auto centiseconds = [](const QRegularExpressionMatch &m, int s, int min,
                           int h, int d) -> qint64 {
        return d * 86400LL * 100 + h * 3600LL * 100 + min * 60LL * 100 +
               s * 100 + Hundredths(m.captured(5));
    };

    const auto mFull = full.match(text);
    if (mFull.hasMatch())
        return centiseconds(mFull, mFull.captured(4).toInt(),
                            mFull.captured(3).toInt(),
                            mFull.captured(2).toInt(),
                            mFull.captured(1).toInt());

    const auto mMin = minutes.match(text);
    if (mMin.hasMatch())
        return mMin.captured(1).toLongLong() * 60LL * 100 +
               mMin.captured(2).toInt() * 100 +
               Hundredths(mMin.captured(3));

    const auto mSec = seconds.match(text);
    if (mSec.hasMatch())
        return mSec.captured(1).toLongLong() * 100 +
               Hundredths(mSec.captured(2));

    return -1;
}

// An enum label typed with or without its number ("up (1)", "up"), or a bare
// number. The "label (n)" form is what this application renders, so both
// halves must agree when both are given.
Result ParseInteger(const QString &text, const MibTypeInfo *type,
                    bool isCounter, const QString &wireName)
{
    Result result;

    const QString body = StripGrouping(text);
    const QVector<MibNamedNumber> named =
        type ? type->NamedNumbers() : QVector<MibNamedNumber>();

    // "label (n)": both halves are required to agree -- a typo in one of them
    // is exactly the mistake a user wants to hear about, not silently fixed.
    // A negative named value renders "down (-1)", so the minus is part of it.
    static const QRegularExpression labelled(
        QStringLiteral("^(\\S+) \\((-?\\d+)\\)$"));
    const auto m = labelled.match(text.trimmed());
    if (m.hasMatch())
    {
        bool found = false;
        for (const MibNamedNumber &entry : named)
        {
            if (entry.name == m.captured(1))
            {
                found = true;
                if (entry.value == m.captured(2).toLongLong())
                {
                    // A named value rides the same wire bound: a broken
                    // MIB module can name any number it likes.
                    const QString wireError = WireBoundError(
                        text, wireName, entry.value, isCounter);
                    if (!wireError.isEmpty())
                    {
                        result.error = wireError;
                        return result;
                    }
                    result.form = Form::Integer;
                    result.integer = entry.value;
                    return result;
                }
            }
        }

        if (!found)
        {
            QStringList labels;
            for (const MibNamedNumber &entry : named)
                labels << QStringLiteral("%1 (%2)")
                              .arg(entry.name)
                              .arg(entry.value);
            result.error =
                QCoreApplication::translate("SnmpBValueParser", "%1 is not a named value of this type."
                               " The named values are: %2.")
                    .arg(m.captured(1), labels.join(QStringLiteral(", ")));
        }
        else
        {
            result.error =
                QCoreApplication::translate("SnmpBValueParser", "%1 and %2 name different values."
                               " Type the label alone, the number alone,"
                               " or fix the number in brackets.")
                    .arg(m.captured(1),
                         m.captured(2));
        }
        return result;
    }

    // A bare label.
    if (!body.at(0).isDigit() && body.at(0) != QLatin1Char('-'))
    {
        for (const MibNamedNumber &entry : named)
        {
            if (entry.name == body)
            {
                const QString wireError = WireBoundError(
                    text, wireName, entry.value, isCounter);
                if (!wireError.isEmpty())
                {
                    result.error = wireError;
                    return result;
                }
                result.form = Form::Integer;
                result.integer = entry.value;
                return result;
            }
        }

        QStringList labels;
        for (const MibNamedNumber &entry : named)
            labels << QStringLiteral("%1 (%2)").arg(entry.name)
                          .arg(entry.value);
        result.error =
            QCoreApplication::translate("SnmpBValueParser", "%1 is not a named value of this type."
                           " The named values are: %2. A plain number is"
                           " also accepted.")
                .arg(body, labels.join(QStringLiteral(", ")));
        return result;
    }

    // A bare number.
    if (isCounter)
    {
        qulonglong value = 0;
        if (!TryUnsigned(text, &value))
        {
            result.error =
                QCoreApplication::translate("SnmpBValueParser", "%1 is not a non-negative number."
                               " Counters count up: type a value from 0"
                               " to 4294967295.").arg(body);
            return result;
        }
        result.form = Form::Unsigned;
        result.unsigned_ = value;
    }
    else
    {
        qlonglong value = 0;
        if (!TrySigned(text, &value))
        {
            result.error =
                QCoreApplication::translate("SnmpBValueParser", "%1 is not a whole number."
                               " Type a number, or a named value in the"
                               " form \"label (number)\".").arg(body);
            return result;
        }
        result.form = Form::Integer;
        result.integer = value;
    }


    // The wire bound first; the MIB's narrower ranges follow below and
    // can never widen past it.
    {
        const qint64 value =
            isCounter ? static_cast<qint64>(result.unsigned_)
                      : result.integer;
        const QString wireError =
            WireBoundError(text, wireName, value, isCounter);
        if (!wireError.isEmpty())
        {
            result.error = wireError;
            return result;
        }
    }
    if (type)
    {
        const QVector<MibRange> ranges = type->Ranges();
        if (!ranges.isEmpty())
        {
            const qint64 value =
                isCounter ? static_cast<qint64>(result.unsigned_)
                          : result.integer;
            bool inside = false;
            for (const MibRange &range : ranges)
            {
                if (value >= range.min && value <= range.max)
                    inside = true;
            }
            if (!inside)
                result.error = RangeError(text, ranges, type->Name());
        }
    }

    return result;
}

}  // namespace

Result Parse(Wire syntax, const QString &text, const MibTypeInfo *type)
{
    Result result;

    if (text.trimmed().isEmpty())
    {
        // An empty field is an honest answer: the type's zero value.
        result.form = Form::Empty;
        return result;
    }

    switch (syntax)
    {
    case Wire::Integer32:
        return ParseInteger(text, type, false,
                            QCoreApplication::translate("SnmpBValueParser", "Integer32"));
    case Wire::Counter32:
        return ParseInteger(text, type, true,
                            QCoreApplication::translate("SnmpBValueParser", "Counter32"));
    case Wire::Gauge32:
        return ParseInteger(text, type, true,
                            QCoreApplication::translate("SnmpBValueParser", "Gauge32"));

    case Wire::Counter64:
    {
        qulonglong value = 0;
        if (!TryUnsigned(text, &value))
        {
            result.error =
                QCoreApplication::translate("SnmpBValueParser", "%1 is not a 64-bit counter value."
                               " Type a number from 0 to"
                               " 18446744073709551615.")
                    .arg(StripGrouping(text));
            return result;
        }
        result.form = Form::Unsigned;
        result.unsigned_ = value;
        return result;
    }

    case Wire::TimeTicks:
    {
        // A duration typed as it is displayed, or the raw centiseconds.
        const qint64 pretty = TryTicksPretty(text.trimmed());
        if (pretty >= 0)
        {
            result.form = Form::Unsigned;
            result.unsigned_ = static_cast<qulonglong>(pretty);
            if (pretty > 4294967295LL)
            {
                result.error = TimeTicksOverflowError(text);
                return result;
            }
            return result;
        }

        qulonglong value = 0;
        if (TryUnsigned(text, &value))
        {
            result.form = Form::Unsigned;
            result.unsigned_ = value;
            if (value > 4294967295ULL)
            {
                result.error = TimeTicksOverflowError(text);
                return result;
            }
            return result;
        }

        result.error =
            QCoreApplication::translate("SnmpBValueParser", "%1 is not a duration. Type the form this"
                           " application shows (for example"
                           " \"14d 06:56:07.89\" or \"7.89\") or the raw"
                           " hundredths of a second.").arg(text.trimmed());
        return result;
    }

    case Wire::Octets:
    case Wire::Opaque:
    case Wire::Bits:
    {
        // A "0x" prefix that does not parse as hex was meant as hex: silently
        // sending the text would be the opposite of what was asked.
        const QString stripped = StripGrouping(text.trimmed());
        const bool hexIntended =
            stripped.startsWith(QLatin1String("0x")) ||
            stripped.startsWith(QLatin1String("0X"));

        QByteArray hex;
        if (TryHex(text, &hex))
        {
            result.form = Form::Bytes;
            result.bytes = hex;
            return result;
        }
        if (hexIntended && syntax != Wire::Bits)
        {
            result.error = HexError();
            return result;
        }
        if (syntax != Wire::Bits && type &&
            HintNeedsBinary(type->Format()))
        {
            result.error = HintedTextError(text, type->Format());
            return result;
        }

        // BITS also accepts the names this application renders,
        // comma- or space-separated: labels, "bitN", or plain numbers,
        // optionally wrapped in braces ({1, 3, 8}).
        if (syntax == Wire::Bits)
        {
            QString bitText = text.trimmed();
            const bool braced = bitText.startsWith(QLatin1Char('{')) &&
                                bitText.endsWith(QLatin1Char('}'));
            if (braced)
                bitText = bitText.mid(1, bitText.size() - 2).trimmed();
            const QStringList parts =
                bitText.split(QRegularExpression(QStringLiteral("[,\\s]+")),
                              Qt::SkipEmptyParts);

            if (!parts.isEmpty())
            {
                const QVector<MibNamedNumber> named =
                    type ? type->NamedNumbers() : QVector<MibNamedNumber>();
                int size = 0;
                QVector<qint64> bits;
                bool ok = true;
                QString bad;
                bool tooHigh = false;

                for (const QString &part : parts)
                {
                    qint64 bit = -1;

                    if (part.compare(QLatin1String("(no bits set)")) == 0)
                        continue;

                    for (const MibNamedNumber &entry : named)
                    {
                        if (entry.name == part)
                        {
                            bit = entry.value;
                            break;
                        }
                    }

                    static const QRegularExpression bitN(
                        QStringLiteral("^bit(\\d+)$"));
                    const auto m = bitN.match(part);
                    if (bit < 0 && m.hasMatch())
                        bit = m.captured(1).toLongLong();
                    if (bit < 0)
                    {
                        bool numeric = false;
                        bit = part.toLongLong(&numeric);
                        if (!numeric)
                            bit = -1;
                    }

                    if (bit < 0)
                    {
                        ok = false;
                        bad = part;
                        break;
                    }

                    // A huge bit number sizes the value to match --
                    // "bit8000000000" is a gigabyte -- and past 2^34
                    // bits overflows the int that sizes it. No MIB
                    // names bits beyond a few dozen, so the form stops
                    // here rather than allocate.
                    if (bit > 1023LL)
                    {
                        ok = false;
                        tooHigh = true;
                        bad = part;
                        break;
                    }

                    bits << bit;
                    size = qMax(size, static_cast<int>(bit / 8) + 1);
                }

                if (!ok)
                {
                    if (tooHigh)
                    {
                        result.error =
                            QCoreApplication::translate("SnmpBValueParser", "%1 is too high. This form"
                                           " accepts bit numbers up to 1023,"
                                           " and no MIB names bits beyond a"
                                           " few dozen; a longer value goes"
                                           " in as hex (for example"
                                           " 0x00a1ff).").arg(bad);
                        return result;
                    }

                    QStringList labels;
                    for (const MibNamedNumber &entry : named)
                        labels << entry.name;
                    result.error =
                        QCoreApplication::translate("SnmpBValueParser", "%1 is not a bit name of this type."
                                       " The named bits are: %2. Bit"
                                       " numbers and 0x hex are also"
                                       " accepted.")
                            .arg(bad, labels.join(QStringLiteral(", ")));
                    return result;
                }

                QByteArray bytes(size, '\0');
                for (const qint64 bit : bits)
                    bytes[bit / 8] = static_cast<char>(
                        static_cast<quint8>(bytes[bit / 8]) |
                        (0x80 >> (bit % 8)));

                result.form = Form::Bytes;
                result.bytes = bytes;
                return result;
            }
            if (braced)
            {
                result.form = Form::Bytes;
                result.bytes = QByteArray();
                return result;
            }
        }

        // Plain text: the bytes are the text's UTF-8, which is what the
        // formatter does in reverse.
        result.form = Form::Bytes;
        result.bytes = text.toUtf8();
        return result;
    }

    case Wire::Oid:
    {
        static const QRegularExpression dotted(
            QStringLiteral("^\\d+(\\.\\d+)+$"));
        if (dotted.match(text.trimmed()).hasMatch())
        {
            result.form = Form::Text;
            result.text = text.trimmed();
            return result;
        }

        result.error =
            QCoreApplication::translate("SnmpBValueParser", "%1 is not an OBJECT IDENTIFIER value."
                           " Type it dotted and numeric"
                           " (for example 1.3.6.1.2.1.1.5.0); the raw"
                           " column of a result row is exactly this"
                           " form.").arg(text.trimmed());
        return result;
    }

    case Wire::IpAddress:
    {
        static const QRegularExpression quad(
            QStringLiteral("^(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})$"));
        const auto m = quad.match(text.trimmed());
        if (m.hasMatch())
        {
            bool valid = true;
            for (int i = 1; i <= 4; ++i)
            {
                if (m.captured(i).toInt() > 255)
                    valid = false;
            }
            if (valid)
            {
                result.form = Form::Text;
                result.text = text.trimmed();
                return result;
            }
        }

        QByteArray hex;
        if (TryHex(text, &hex))
        {
            // A non-quad byte string is what Address() renders as hex -- but
            // only four bytes can go back on the wire as an IPv4 address.
            if (hex.size() != 4)
            {
                result.error =
                    QCoreApplication::translate("SnmpBValueParser", "%1 does not have four bytes."
                                   " An IPv4 address is four bytes:"
                                   " type it dotted (192.0.2.10), or"
                                   " give exactly four hex bytes"
                                   " (0x0a171713).").arg(text.trimmed());
                return result;
            }
            result.form = Form::Bytes;
            result.bytes = hex;
            return result;
        }

        result.error =
            QCoreApplication::translate("SnmpBValueParser", "%1 is not an IPv4 address."
                           " Type it dotted (for example 192.0.2.10).").arg(
                text.trimmed());
        return result;
    }
    }

    result.error = QCoreApplication::translate("SnmpBValueParser", "This syntax cannot be set.");
    return result;
}

// See valueparser.h. The per-arc regex also rejects signs, whitespace and
// any non-ASCII digit form toULongLong might otherwise accept.
QString ValidateOid(const QString &text)
{
    static const QRegularExpression arc(QStringLiteral("^\\d+$"));

    const QString trimmed = text.trimmed();
    if (trimmed.isEmpty())
        return QCoreApplication::translate("SnmpBValueParser", "The OID is empty. Type it dotted and"
                              " numeric (for example 1.3.6.1.2.1.1.5.0).");

    const QStringList arcs = trimmed.split(QLatin1Char('.'));
    if (arcs.size() < 2 || arcs.size() > 128)
        return QCoreApplication::translate("SnmpBValueParser", "%1 is not an OBJECT IDENTIFIER value."
                              " Type it dotted and numeric (for example"
                              " 1.3.6.1.2.1.1.5.0), with at most 128"
                              " arcs.").arg(trimmed);

    qulonglong first = 0;
    for (int i = 0; i < arcs.size(); ++i)
    {
        const QString &part = arcs.at(i);
        if (!arc.match(part).hasMatch())
            return QCoreApplication::translate("SnmpBValueParser", "%1 is not an OBJECT IDENTIFIER value:"
                                  " arc %2 is not a number. Type it"
                                  " dotted and numeric (for example"
                                  " 1.3.6.1.2.1.1.5.0).")
                .arg(trimmed, QString::number(i + 1));

        bool ok = false;
        const qulonglong value = part.toULongLong(&ok);
        if (!ok)
            return QCoreApplication::translate("SnmpBValueParser", "%1 is not an OBJECT IDENTIFIER value:"
                                  " arc %2 does not fit an unsigned"
                                  " subidentifier.")
                .arg(trimmed, QString::number(i + 1));

        if (i == 0)
            first = value;
        if (i == 1 && first < 2 && value > 39)
            return QCoreApplication::translate("SnmpBValueParser", "%1 is not an OBJECT IDENTIFIER value:"
                                  " under %2 the second arc is at most 39"
                                  " (RFC 2578 section 3.5).")
                .arg(trimmed, QString::number(first));
    }
    if (first > 2)
        return QCoreApplication::translate("SnmpBValueParser", "%1 is not an OBJECT IDENTIFIER value: the"
                              " first arc is at most 2 (RFC 2578"
                              " section 3.5).").arg(trimmed);
    return QString();
}

}  // namespace SnmpBValueParser
