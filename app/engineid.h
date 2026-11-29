// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// This installation's SNMPv3 engine identity (RFC 3411 snmpEngineID).
//
// Upstream shipped the same identity in every copy of the application --
// the ASCII bytes of "SnmpB_engine" -- so every installation presented
// itself as one engine: boot counters were interchangeable between
// machines and an agent that had configured access for one copy could
// not tell it apart from another.
//
// An engine ID is 5..32 octets whose first four octets carry an IANA
// enterprise number in big-endian order. SnmpB has no registered number,
// so the prefix uses 0xFF780000 -- far past every number IANA has
// assigned, and therefore readable as synthetic rather than borrowed --
// and the remaining 28 octets are random, which makes a collision
// between two installations a practical impossibility.
//
// RFC 3411 wants an engine to retain its ID across restarts, so the
// value is generated once and kept in the application settings. A
// stored value of any valid length is honored as-is even when it was
// not written by this code: a user who pre-seeds the setting to match
// an agent's access list keeps that value.

#ifndef SNMPP_ENGINEID_H
#define SNMPP_ENGINEID_H

#include <QByteArray>
#include <QRandomGenerator>
#include <QSettings>

namespace SnmpBEngineId {

inline constexpr int TotalLength = 32;

inline QByteArray Generate()
{
    QByteArray id(TotalLength, 0);
    unsigned char *d = reinterpret_cast<unsigned char *>(id.data());
    d[0] = 0xFF;
    d[1] = 0x78;   // 0xFF780000 as a 4-octet prefix: past every assigned
    d[2] = 0x00;   // enterprise number, so it reads as synthetic
    d[3] = 0x00;
    for (int i = 4; i < TotalLength; ++i)
        d[i] = static_cast<unsigned char>(
            QRandomGenerator::system()->generate() & 0xFF);
    return id;
}

// Return the stored engine ID, or generate, persist and return a fresh
// one. The stored form is lowercase hex.
inline QByteArray LoadOrCreate(QSettings &settings)
{
    const QByteArray stored =
        QByteArray::fromHex(settings.value("engineid").toByteArray());
    if (stored.size() >= 5 && stored.size() <= 32)
        return stored;

    const QByteArray fresh = Generate();
    settings.setValue("engineid", QString::fromLatin1(fresh.toHex()));
    return fresh;
}

// The application-settings form of LoadOrCreate: the organisation and
// application names are set in main() before this is reachable.
inline QByteArray LoadOrCreate()
{
    QSettings settings;
    return LoadOrCreate(settings);
}

} // namespace SnmpBEngineId

#endif // SNMPP_ENGINEID_H
