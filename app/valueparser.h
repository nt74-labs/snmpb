// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The inverse of the value formatter: the text a user typed becomes the
// exact octets to put on the wire.
//
// A SET dialog cannot just hand the typed string to the encoder. The text a
// user sees is one of the forms this application itself renders -- an enum
// shown as `up (1)`, a TimeTicks shown as `14d 06:56:07.89`, a byte string
// shown as lowercase hex when it is not text -- and every one of those forms
// must be accepted back, or the user has to re-type machine syntax the
// application itself does not use. The rules live here, next to the
// formatter, so the two sides can never drift apart.
//
// Like the formatter, this stays free of agent and wire dependencies: the
// wire syntax arrives as the parser's own enum, the MIB type as the
// backend's abstract interface, and the answer is plain bytes or numbers.
// Mapping to and from the SNMP library's value objects is the caller's job.

#ifndef VALUEPARSER_H
#define VALUEPARSER_H

#include <QByteArray>
#include <QString>

#include "mibbackend.h"

namespace SnmpBValueParser
{

// The wire syntaxes a SET value can carry, passed as this enum so the
// header (and its tests) need no SNMP library.
enum class Wire
{
    Integer32,
    Counter32,
    Gauge32,
    Octets,
    Bits,
    Opaque,
    Oid,
    Counter64,
    TimeTicks,
    IpAddress
};

struct Result
{
    enum class Form
    {
        Empty,     // nothing typed: the caller sends the type's zero value
        Integer,   // `integer`
        Unsigned,  // `unsigned_`
        Bytes,     // `bytes`, the exact octets
        Text       // `text`: a dotted OID or a dotted quad
    };

    Form form = Form::Empty;
    qlonglong integer = 0;
    qulonglong unsigned_ = 0;
    QByteArray bytes;
    QString text;

    // Empty on success; otherwise a cause-first sentence that names the
    // accepted forms, so the dialog can show it as-is.
    QString error;
};

// `type` may be null: it supplies the named numbers (enum labels and BITS
// names) and the value ranges. Without it, only the numeric/hex forms parse.
Result Parse(Wire syntax, const QString &text, const MibTypeInfo *type);

// A request OID (the OID/address bar, poll variables, watch entries): dotted
// and numeric per RFC 2578 section 3.5. At most 128 sub-identifiers; the
// first arc is 0..2, and under 0 or 1 the second arc is 0..39 (the ITU-T
// and ISO registries). An empty return means valid; otherwise the message
// is a cause-first sentence the request path shows with its field named.
QString ValidateOid(const QString &text);

}  // namespace SnmpBValueParser

#endif  // VALUEPARSER_H
