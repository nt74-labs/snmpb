// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Value presentation.
//
// Every value SnmpB shows -- a result cell, a trap binding, a table row, a CSV
// field -- goes through this module, so that "what the agent sent" and "what a
// human reads" are two separate, both-preserved answers.
//
// Why this exists at all: the MIB compiler already knows how a value *should*
// look (enum labels, DISPLAY-HINTs, UNITS). What it cannot decide is whether a
// given OCTET STRING is text or bytes, because the MIB often does not say. Its
// fallback is hexadecimal, which is right for a MAC and wrong for "München":
//
//   .1.3.6.1.4.1.99999.1.2 = Hex-STRING: 4D C3 BC 6E 63 68 65 6E ...
//
// snmpget at least prefixes Hex-STRING: so a reader knows what they are looking
// at. A table cell has no room for a label, so the bytes would arrive looking
// like a garbled value rather than a hex encoding of a good one. Here the
// decision is made once, from the bytes, and the raw scalar is kept beside the
// pretty one.
//
// Design constraints:
//
//  * No SNMP or MIB-compiler dependency. The input is bytes and numbers plus
//    the type's declared metadata; the tests drive it with no agent, no MIB
//    tree and no GUI.
//
//  * Nothing is guessed twice. A DISPLAY-HINT is applied by the compiler (it
//    implements RFC 2579 correctly and has for twenty years) and arrives here
//    as text; only the hint-less case is decided here.
//
//  * `raw` is never lossy. It is what a SET would have to send back, and what
//    a spreadsheet needs in order to sum a counter.

#ifndef VALUEFORMATTER_H
#define VALUEFORMATTER_H

#include <QByteArray>
#include <QColor>
#include <QString>
#include <QVector>

#include "mibbackend.h"

namespace ValueFormatting
{

// What `pretty` is, so a caller can align or colour a cell, choose the right
// copy action, and decide whether "sort numerically" is possible, without
// re-parsing the text it just asked for.
enum class Kind
{
    Text,
    Number,
    Counter,
    Gauge,
    Ticks,
    Address,
    Oid,
    Bits,
    Enumerated,
    Empty,
    Hex,
    Error
};

struct Options
{
    // A cell is one line. Longer text is elided for `pretty` and kept whole in
    // `full`, which is what the tooltip and the inspector show.
    int maxPretty = 200;

    // Grouped digits read better (4 294 967 295) but break copy/paste into a
    // spreadsheet and change the text users compare against snmpget, so cells
    // stay plain and GroupDigits() is for tooltips and the inspector.
    bool groupDigits = false;

    // Wrap text in quotes: the inspector shows a string the way a source file
    // would, a table cell does not.
    bool quoteText = false;
};

struct View
{
    Kind kind = Kind::Text;

    QString pretty;  // one line, what a cell shows
    QString full;    // pretty before elision
    QString raw;     // exact scalar: digits, lowercase hex, or a dotted OID
    QString unit;    // MIB UNITS, empty when the object has none
    QString detail;  // several lines: hex dump, decoded index, enum list

    // True when `pretty` is a hex rendering because the bytes are not text.
    // Callers use it for the one status-bar notice per session; it is not an
    // error.
    bool suspicious = false;
};

// OCTET STRING, the only case whose presentation is genuinely ambiguous.
//
//   displayHint  the type's DISPLAY-HINT, empty when there is none
//   hintedText   the compiler's hint-formatted rendering, used only when a
//                hint exists; ignored otherwise
View Octets(const QByteArray &bytes, const QString &displayHint,
            const QString &hintedText, const Options &opts = Options());

// INTEGER, including enumerations: `up (1)` when the type names the value.
View Integer(qint64 value, const MibTypeInfo *type,
             const Options &opts = Options());

// Counter32/64, Gauge32/Unsigned32: digits plus UNITS when the MIB has them.
// `kind` distinguishes Counter from Gauge for the caller; it does not change
// the text.
View Number(quint64 value, Kind kind, const QString &unit,
            const Options &opts = Options());

// TimeTicks, in centiseconds. Compact by design: a table column has room for
// `14d 06:56:07.89`, not for "14 days, 6:56:07.89".
View Ticks(quint64 centiseconds, const Options &opts = Options());

// OBJECT IDENTIFIER value (not the OID of the object being read).
//   symbolic  resolved name such as "sysName.0", empty when unresolvable
View Oid(const QVector<quint32> &subids, const QString &symbolic,
         const Options &opts = Options());

// IpAddress: dotted quad, or hex when the length is not four.
View Address(const QByteArray &bytes, const Options &opts = Options());
// INET-ADDRESS-MIB and IPV6-TC address conventions. Returns an empty View
// when the type is not one of those conventions or its byte length does not
// fit, so the caller can fall back to Octets().
View AddressForType(const QByteArray &bytes, const QString &typeName,
                    const Options &opts = Options());

// BITS: named bits in declaration order, plus the octets behind them.
View Bits(const QByteArray &bytes, const MibTypeInfo *type,
          const Options &opts = Options());

// The "not here" answers and transport failures. `remedy` becomes `detail`, so
// every error the UI shows can carry a next step.
View Error(const QString &reason, const QString &remedy = QString());

// --- helpers, shared so that a tooltip and a cell never disagree ------------

QString GroupDigits(quint64 value);

QString HexDump(const QByteArray &bytes);

// Structural spans over HexDump()'s text: which character ranges are the
// offset gutter, the hex column, printable ASCII, and the '.' shorthand for
// a non-printable byte. A view paints these; the dump itself stays plain
// text, so copy and find behave as usual.
enum class HexDumpRole
{
    Offset,
    Bytes,
    Ascii,
    Dot
};

struct HexDumpSpan
{
    int position;
    int length;
    HexDumpRole role;
};

struct HexDumpLayout
{
    QString text;
    QVector<HexDumpSpan> spans;
};

HexDumpLayout HexDumpLayoutOf(const QByteArray &bytes);

// U+FFFD, C0 controls other than \t \n \r, or a lone surrogate.
bool HasSuspiciousChars(const QString &text);

QString Elide(const QString &text, int limit);

}  // namespace ValueFormatting

#endif  // VALUEFORMATTER_H
