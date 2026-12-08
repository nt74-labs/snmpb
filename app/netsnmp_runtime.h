// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// One-shot net-snmp runtime setup for the application's wire uses of
// net-snmp: the agent simulator's sender today (ADR 0010 stage 2), the
// stage-3 trap receiver and the stage-5 manager adapter after it.
//
// The MIB backend deliberately does not call init_snmp()
// (netsnmp_backend.cpp): MIB parsing needs no runtime, and init_snmp
// would read config files and pre-load MIBs behind the application's
// back. The wire side is different: sessions need the transport layer,
// the USM and the alarm machinery, so the first wire user initializes
// them once, with the configuration knobs set so the application obeys
// its own profiles and its own MIB set.

#ifndef NETSNMP_RUNTIME_H
#define NETSNMP_RUNTIME_H

#include <QStringList>
#include <QVector>

namespace NetSnmpRuntime {

// Idempotent; the first call owns Winsock startup on Windows (the S1
// spike's finding), the library knobs and init_snmp(). @p mibDirs, when
// given, becomes the net-snmp side's MIB search path, so its registry
// carries the standard skeleton the same way a stock MIB tool's does.
void Init(const QStringList &mibDirs = QStringList());

/* The library's own version string, for the about box. */
QString LibraryVersion();

/* The log-level knobs the Log tab drives: enabled gates the library's
 * stderr log, verbose turns on its per-token debug output (what the
 * snmp++ DefaultLog levels used to feed the tab). */
void SetLogging(bool enabled);
void SetDebugLogging(bool verbose);

/* Unloads what Init loaded (the OpenSSL 3 legacy provider, for the DES
 * privacy protocol) - from the app's teardown path, after the last
 * cipher use, so a leak check sees the provider released. */
void Shutdown();

// The installation's SNMPv3 engine identity (RFC 3411 snmpEngineID),
// from engineid.h's LoadOrCreate. Sets it verbatim (5.9's
// set_exact_engineID) and seeds the engine-time LCD with our own
// record: the INFORM echo and the sender's outgoing messages stamp the
// authoritative engine's boots/time from that table (spike S6), and an
// empty entry made every v3 response carry (0,0) - rejected by the
// peer's time-window check. Idempotent per identity; must run after
// Init() and before the USM users are seeded (the keys localize
// against this identity).
void SetEngineIdentity(const QByteArray &engineId);

// A dotted-numeric OID as its numeric components; empty when the text
// is not numeric dotted form. The mirror of DottedOid for the request
// side.
QVector<quint32> ParseOid(const QString &dotted);

// An OID as the seam's dotted-numeric string. snprint_objid resolves
// through the MIB name space and prints "iso.3.6..." when no module
// names the first arc; every seam OID is numeric dotted (spike S5/S6).
QString DottedOid(const unsigned long *values, size_t length);

// One non-blocking pump pass over net-snmp's socket set: readable
// sockets are drained, expired timeouts fire, alarms run. The
// simulator's timer ticks this while a burst runs (informs
// retransmit through the alarms and are answered through the reads);
// the round-trip test loops it until a reply arrives. With
// @p suspendDeadlines the retry timers and alarms hold still (a modal
// dialog is up, the seam's SuspendDeadline); the reads drain as usual.
void Pump(bool suspendDeadlines = false);

}  // namespace NetSnmpRuntime

#endif  // NETSNMP_RUNTIME_H
