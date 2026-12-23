// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder wire half (ADR 0010 stage 4): one
// datagram in, one answer out, on net-snmp's PDU API. Own translation
// unit because the library's C headers stay out of the dialog's TU
// (their variable_list/snmp_pdu/snmp_callback definitions collide with
// the app's own layers); the semantics behind the wire run on the
// seam's neutral types (agentsimresponder.h).

#ifndef AGENTSIMRESPONDERWIRE_H
#define AGENTSIMRESPONDERWIRE_H

#include <QByteArray>
#include <QString>

#include "agentsimresponder.h"

#include "snmpengine.h"

namespace AgentSimResponderWire
{

/* The agent's v3 identity and the USM rows the simulator serves
 * (stage 5b). engineId/boots/time stamp the agent's answers and
 * reports; peerEngineId/peerBoots/peerTime pre-seed the library's
 * engine LCD with the manager's state so its authenticated requests
 * pass the time-window check; the users seed twice, bound to both
 * identities (the incoming verification uses the peer's binding, the
 * outgoing reports and responses the agent's own). An empty engineId
 * keeps v3 refused, the pre-5b behavior. */
struct V3Context
{
    QByteArray engineId;
    quint32 boots = 1;
    quint32 time = 0;
    QByteArray peerEngineId;
    quint32 peerBoots = 1;
    quint32 peerTime = 0;
    QVector<SnmpB::EngineUsmUser> users;
};

// Decodes the request (v1/v2c; v3 is refused with the same wording as
// before), checks the community (a wrong one is dropped silently, RFC
// 3411 s4.2.2), runs the neutral Respond and encodes the answer with
// the arriving message's community and version. The fault knobs are
// applied here: dropEvery Nth is dropped on purpose, truncate cuts the
// answer in half. Empty *answer = nothing to send; *log carries the
// counter line (undecodable / refused / answered / dropped), %1 is the
// request number the caller passes; *answered ticks only when a real
// answer was produced (a dropped or refused request does not count).
// `hook` reports the answered GET or successful SET, for the simulator's
// notification hooks; None for every other outcome.
void HandleRequest(const QByteArray &datagram,
                   QVector<AgentSim::ViewEntry> &view,
                   quint64 now, int bulk_cap, const QString &community,
                   int dropEvery, bool truncate, int requestNumber,
                   QByteArray *answer, QString *log, bool *answered,
                   const V3Context &v3 = V3Context(),
                   AgentSim::HookEvent *hook = nullptr,
                   int faultErrorStatus = 0, int faultErrorIndex = 0);

}  // namespace AgentSimResponderWire

#endif  // AGENTSIMRESPONDERWIRE_H
