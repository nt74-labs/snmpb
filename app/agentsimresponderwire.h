// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder wire half (ADR 0010 stage 4): one
// datagram in, one answer out, on net-snmp's PDU API. Own translation
// unit because the two stacks' headers cannot share one (their
// variable_list/snmp_pdu/snmp_callback collide); the dialog's TU
// includes agent.h, which drags snmp++ in. The semantics behind the
// wire run on the seam's neutral types (agentsimresponder.h).

#ifndef AGENTSIMRESPONDERWIRE_H
#define AGENTSIMRESPONDERWIRE_H

#include <QByteArray>
#include <QString>

#include "agentsimresponder.h"

namespace AgentSimResponderWire
{

// Decodes the request (v1/v2c; v3 is refused with the same wording as
// before), checks the community (a wrong one is dropped silently, RFC
// 3411 s4.2.2), runs the neutral Respond and encodes the answer with
// the arriving message's community and version. The fault knobs are
// applied here: dropEvery Nth is dropped on purpose, truncate cuts the
// answer in half. Empty *answer = nothing to send; *log carries the
// counter line (undecodable / refused / answered / dropped), %1 is the
// request number the caller passes; *answered ticks only when a real
// answer was produced (a dropped or refused request does not count).
void HandleRequest(const QByteArray &datagram,
                   const QVector<AgentSim::ViewEntry> &view,
                   quint64 now, int bulk_cap, const QString &community,
                   int dropEvery, bool truncate, int requestNumber,
                   QByteArray *answer, QString *log, bool *answered);

}  // namespace AgentSimResponderWire

#endif  // AGENTSIMRESPONDERWIRE_H
