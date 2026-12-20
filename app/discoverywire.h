// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The discovery scanner's wire half (ADR 0010 stage 6b): builds the probe
// datagrams and parses the replies on net-snmp's API. Own translation
// unit because net-snmp headers must not reach the app's TUs (the two
// stacks' headers collide; the responder wire follows the same rule).
//
// The probe forms:
//  - v1/v2c: a plain GET of the five identity OIDs (system group) with
//    the profile's community.
//  - v3 probe: the RFC 3414 section 4 discovery probe (reportable
//    noAuthNoPriv GetRequest with empty engine ID, empty user name and an
//    empty variable-bind list); the agent's Report naming its engine
//    identity is itself the discovery signal, and the parse path records
//    the identity and boots/time.
//  - v3 real: an authenticated USM GET with the learned engine identity
//    and the profile's users seeded against it (forgotten again at scan
//    end - see ForgetSeededUsers).

#ifndef DISCOVERYWIRE_H
#define DISCOVERYWIRE_H

#include "snmpengine.h"

#include <QByteArray>
#include <QString>
#include <QVector>

namespace DiscoveryWire
{


/* The v3 msgID used for a request id: unique per probe and correlated with
 * the request id (RFC 3412 section 6.2). */
inline quint32 V3MessageIdForRequest(qint32 reqid)
{
    return 0x010000u | (quint32(reqid) & 0xffffu);
}
/* What one pass probes with. version is the discovery pass's protocol
 * (1, 2, 3); the profile fields copy what the old scanner read. */
struct Probe
{
    int version = 1;
    QString community;               // v1/v2c
    QString secName;                 // v3
    int secLevel = 0;                // v3: 0 noAuth, 1 authNoPriv, 2 authPriv
    QString contextName;             // v3
    QString contextEngineIdText;     // v3: profile's context field, hex text
    QByteArray engineId;             // learned identity; empty = unknown
    quint32 engineBoots = 0;         // learned authoritative engine state
    quint32 engineTime = 0;
    bool probeOnly = false;          // v3: the RFC 3414 discovery probe
    QVector<SnmpB::EngineUsmUser> users;
};

/* One probe message. reqid is the caller's per-pass request id. */
bool BuildMessage(const Probe &probe, qint32 reqid, QByteArray *out);

/* What one reply carries. A v3 Report is parsed even when the USM layer
 * rejects it (that refusal is the discovery answer): report is true, the
 * engine identity and boots/time come from the USM security parameters,
 * and reportOid names the counter in the first varbind. */
struct Reply
{
    int version = 0;                 // the wire version that answered
    bool report = false;
    QByteArray engineId;             // the sender's identity, when carried
    quint32 engineBoots = 0;
    quint32 engineTime = 0;
    qint32 requestId = 0;            // request-id echoed by the PDU
    quint32 messageId = 0;           // v3 msgID echoed by the header
    qint64 errorStatus = 0;          // Response-PDU error-status
    QString reportOid;               // Report-PDU first varbind OID
    QVector<SnmpB::EngineVb> vbs;
};

bool ParseReply(const QByteArray &datagram, Reply *out);

/* Removes the per-identity users BuildMessage seeded (call at scan end;
 * only the discovery worker seeds remote-identity users, so the list is
 * this unit's to clean). */
void ForgetSeededUsers();

}  // namespace DiscoveryWire

#endif  // DISCOVERYWIRE_H
