// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Serialisation helpers shared by every export in the application.
//
// Deliberately free of SNMP and MIB dependencies: callers hand over plain
// columns and rows, so the same writers serve the trap log today and any
// structured result view later.
//
// Formats are the two that consumers actually read:
//   CSV  -- RFC 4180, for spreadsheets and awk
//   JSON -- RFC 8259, for scripts, log pipelines and jq
// XML is intentionally absent: no tooling in this space imports an SNMP
// result dialect, and it can be added on top of the row model if one appears.

#ifndef EXPORT_H
#define EXPORT_H

#include <QByteArray>
#include <QList>
#include <QString>
#include <QStringList>

namespace SnmpBExport
{

// RFC 4180 field encoding.
//
// `guardFormulas` defuses CSV formula injection (OWASP): a device-controlled
// string beginning with '=', '@', TAB or CR is executed as a formula by
// Excel/LibreOffice when the file is opened. '-' and '+' are only dangerous
// when the field is not a number, so plain negatives stay numeric.
QString csvEscape(const QString &cell, bool guardFormulas = true);

// The formula half of csvEscape, without the field quoting: for
// tab-separated clipboard text, where quoting is not used but a pasted
// cell beginning with a formula trigger is still executed by the
// spreadsheet.
QString guardFormula(const QString &cell);

// A complete RFC 4180 document: header, rows, CRLF line endings.
// `withBom` emits a UTF-8 BOM, which is what makes Excel honour UTF-8 on
// Windows. Short rows are padded with empty fields.
QByteArray toCsv(const QStringList &header,
                 const QList<QStringList> &rows,
                 bool withBom = true);

// Lowercase hex with a 0x prefix, e.g. 0x00a1ff. Empty input gives an empty
// string (so "no raw form" is expressed as an empty field, not "0x").
QString hexBytes(const QByteArray &raw);

// True when a byte string cannot be written as text: invalid UTF-8, or
// control characters that would corrupt a text format. Such values are
// exported as hex instead.
bool needsHex(const QByteArray &raw);

// A result grid as CSV, with the raw scalars.
//
// `cells` are the visible columns' display values; `raws` is the parallel
// list of exact scalars (digits, lowercase hex, dotted OID) or empty strings.
// Every column that has at least one non-empty raw value gets a twin column
// directly after it, named "<header> (raw)", so a spreadsheet can sort or
// chart the number the agent answered with while the first column keeps the
// rendering a human asked for. A "not available" cell has no raw form and
// stays empty in its twin.
QByteArray toCsvWithRaw(const QStringList &header,
                        const QList<QStringList> &cells,
                        const QList<QStringList> &raws,
                        bool withBom = true);

} // namespace SnmpBExport

#endif // EXPORT_H
