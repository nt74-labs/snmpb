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
//  - v3 probe: the static no-user bytes (a reportable empty GET); the
//    agent's answer - a REPORT naming its engine identity - is itself
//    the discovery signal, and the parse path records the identity and
//    its boots/time in the library's LCD for the v3 requests that may
//    follow.
//  - v3 real: a USM GET with the remembered engine identity of that
//    address; the profile store's users are seeded against the remote
//    identity for the build (forgotten again at scan end - see
//    ForgetSeededUsers).

#ifndef DISCOVERYWIRE_H
#define DISCOVERYWIRE_H

#include "snmpengine.h"

#include <QByteArray>
#include <QString>
#include <QVector>

namespace DiscoveryWire
{

/* What one pass probes with. version is the discovery pass's protocol
 * (1, 2, 3); the profile fields copy what the old scanner read. */
struct Probe
{
    int version = 1;
    QString community;               // v1/v2c
    QString secName;                 // v3
    int secLevel = 0;                // v3: 0 noAuth, 1 authNoPriv, 2 authPriv
    QString contextName;             // v3
    QString contextEngineIdText;     // v3: the profile's context field
    QByteArray engineId;             // remembered identity; empty = unknown
    bool probeOnly = false;          // v3: the static probe packet
    QVector<SnmpB::EngineUsmUser> users;
};

/* One probe message. reqid is the caller's per-pass request id. */
bool BuildMessage(const Probe &probe, qint32 reqid, QByteArray *out);

/* What one reply carries. A parse that fails USM (the probe's expected
 * answer) still reports the sender's identity: report = true with the
 * varbinds empty is the "agent found, no info" shape the rows know. */
struct Reply
{
    int version = 0;                 // the wire version that answered
    bool report = false;
    QByteArray engineId;             // the sender's identity, when carried
    QVector<SnmpB::EngineVb> vbs;
};

bool ParseReply(const QByteArray &datagram, Reply *out);

/* Removes the per-identity users BuildMessage seeded (call at scan end;
 * only the discovery worker seeds remote-identity users, so the list is
 * this unit's to clean). */
void ForgetSeededUsers();

}  // namespace DiscoveryWire

#endif  // DISCOVERYWIRE_H
