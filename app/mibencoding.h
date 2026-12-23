// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// MIB source decoding: UTF-8, UTF-8 with BOM, UTF-16 LE/BE with BOM, and
// ISO-8859-1 fallback. Kept separate so the backend, the index and the
// editor all read a vendor MIB the same way.

#ifndef MIBENCODING_H
#define MIBENCODING_H

#include <QByteArray>
#include <QString>

namespace MibEncoding
{

QString DecodeText(const QByteArray &bytes);
QByteArray ToUtf8(const QByteArray &bytes);

}  // namespace MibEncoding

#endif  // MIBENCODING_H
