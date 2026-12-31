// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The first-run MIB skeleton.
//
// The MIB tree ships with every artifact -- the install rules copy the
// whole mibs/ collection into the MSI, the AppImage and the macOS bundle
// -- but files do not browse: nothing loaded the standard modules until
// the user found the library and pressed Load, and a fresh install that
// prints raw numbers for ifDescr.1 or memTotalReal is exactly the moment
// a new user opens it to fix.
//
// ReadMibPreloads() therefore seeds the preload list on the first run
// with the modules below. The set mirrors mibs/CORE.list -- the root set
// the closure test guarantees present and parseable on every platform --
// minus two exclusions: the modules the net-snmp backend already carries
// compiled into its binary (SNMPv2-SMI/TC/CONF/MIB, RFC1155/1213 and the
// SNMPv3 framework core; see the builtins table in miblint.cpp for that
// list), and any module reclassified Historic (RFC 8096 moved the
// IPv6-specific modules there -- bundled for legacy agents, never a
// new user's default).
//
// The seed applies only while no preload array has ever been saved: a
// stored list is the user's choice, trimmed or not, and stays made.
// The logic lives here, free of the application object, so the unit
// suite can pin it on every platform CI builds.

#ifndef MIBPRELOADS_H
#define MIBPRELOADS_H

#include <QSettings>
#include <QString>
#include <QStringList>

namespace SnmpBMibPreloads
{

inline QStringList Skeleton()
{
    return {
        // Interfaces and the IP/TCP/UDP stack
        QStringLiteral("IF-MIB"),
        QStringLiteral("IANAifType-MIB"),
        QStringLiteral("IP-MIB"),
        QStringLiteral("IP-FORWARD-MIB"),
        QStringLiteral("TCP-MIB"),
        QStringLiteral("UDP-MIB"),
        // IPV6-MIB is deliberately absent: RFC 8096 reclassified the
        // IPv6-specific modules Historic; the modern IP/TCP/UDP tables
        // carry IPv6 through InetAddressType. The file stays bundled
        // for legacy v6-only agents.
        QStringLiteral("INET-ADDRESS-MIB"),
        QStringLiteral("IANA-ADDRESS-FAMILY-NUMBERS-MIB"),
        QStringLiteral("BRIDGE-MIB"),
        // Host, hardware inventory and sensors
        QStringLiteral("HOST-RESOURCES-MIB"),
        QStringLiteral("HOST-RESOURCES-TYPES"),
        QStringLiteral("ENTITY-MIB"),
        QStringLiteral("ENTITY-SENSOR-MIB"),
        QStringLiteral("ENTITY-STATE-MIB"),
        // The v3 modules the backend does not carry
        QStringLiteral("SNMP-PROXY-MIB"),
        QStringLiteral("SNMP-COMMUNITY-MIB"),
        // Notifications and scheduled operations
        QStringLiteral("NOTIFICATION-LOG-MIB"),
        QStringLiteral("DISMAN-EVENT-MIB"),
        QStringLiteral("DISMAN-SCHEDULE-MIB"),
        QStringLiteral("RMON-MIB"),
    };
}

// The pre-skeleton default the old build wrote on every start: the original
// application's 10-module list (preferences.cpp's default_mib_config,
// inherited from SnmpB 2004-2011), which Preferences::Init re-wrote before
// the skeleton's first-run seed could ever fire. A stored list equal to
// this is not a curated choice -- it is an upgrade fingerprint -- and it
// must not mask the skeleton.
inline QStringList LegacyDefault()
{
    return {
        QStringLiteral("BRIDGE-MIB"),
        QStringLiteral("HOST-RESOURCES-MIB"),
        QStringLiteral("IF-MIB"),
        QStringLiteral("RFC1213-MIB"),
        QStringLiteral("SNMP-FRAMEWORK-MIB"),
        QStringLiteral("SNMP-NOTIFICATION-MIB"),
        QStringLiteral("SNMP-USER-BASED-SM-MIB"),
        QStringLiteral("SNMP-VIEW-BASED-ACM-MIB"),
        QStringLiteral("SNMPv2-MIB"),
        QStringLiteral("SNMPv2-TM"),
    };
}

inline bool IsLegacyDefault(const QStringList &stored)
{
    return stored == LegacyDefault();
}

// Returns the preload list to use: @p resolved (already translated from
// whatever the settings stored) unchanged when the user has ever saved
// an array, seeded with the skeleton when they have not.
inline QStringList ApplyFirstRunSeed(const QSettings &settings,
                                     QStringList resolved)
{
    if (!settings.contains(QStringLiteral("mibpreloads/size")))
    {
        for (const QString &module : Skeleton())
            if (!resolved.contains(module))
                resolved << module;
        return resolved;
    }

    // An upgrade from a build that wrote the pre-skeleton default on every
    // start -- the original application did, and so did 2.0 before the
    // skeleton existed. Such a list is not a user choice, and keeping it
    // would hide the skeleton forever. Replace it once; from the next save
    // on, the stored list is whatever the user makes of the skeleton.
    if (IsLegacyDefault(resolved))
        return Skeleton();

    return resolved;
}

}  // namespace SnmpBMibPreloads

#endif  // MIBPRELOADS_H
