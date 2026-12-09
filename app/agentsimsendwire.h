// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The notification sender's wire glue: the net-snmp calls behind the
// "Sends traps" section, in one translation unit of their own.
//
// The library's C headers stay isolated here: net-snmp's
// snmp_pdu/variable_list structs and its snmp_callback typedef do not
// belong in the dialog's TU. The dialog works on the model's forward
// declarations and this unit carries the only net-snmp includes in the
// sender's path -- the same rule the manager adapter lives by.

#ifndef AGENTSIMSENDWIRE_H
#define AGENTSIMSENDWIRE_H

#include <QString>

#include "agentsimsender.h"

struct snmp_session;   // net-snmp: typedef'd to netsnmp_session
struct snmp_pdu;       // net-snmp: typedef'd to netsnmp_pdu

namespace AgentSimWire {

// What the library reports about a sent inform (traps are
// fire-and-forget and produce no events).
enum class SendEvent { Acknowledged, TimedOut, SendFailed, Other };

// Opens the sender session for the spec (the USM user is seeded for
// v3). Delivery verdicts arrive through onEvent. Null with *error
// filled on failure.
struct snmp_session *OpenSendSession(
    const AgentSim::NotificationSpec &spec, void *magic,
    void (*onEvent)(void *magic, SendEvent event, int reqid),
    QString *error);

// One send (trap or inform). False with *error when the library
// refused the message; the PDU is freed either way.
bool SendPdu(struct snmp_session *session, struct snmp_pdu *pdu,
             QString *error);

void CloseSendSession(struct snmp_session *session);

}  // namespace AgentSimWire

#endif  // AGENTSIMSENDWIRE_H
