// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_NETSNMP_CONV_H
#define SNMPENGINE_NETSNMP_CONV_H

#include "snmpengine.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>

namespace SnmpB {

/* Adapter #2's mapping file (ADR 0010 stage 5), the mirror of
 * snmpengine_snmpplusplus_conv: the net-snmp varbind and PDU API
 * against the seam's neutral shapes. The syntax tags are the RFC 2578
 * values both stacks share, so they pass through unchanged; the
 * payloads convert field by field with the same forms (the 5000-byte
 * octet ceiling, the printable fallback) the snmp++ conversion and the
 * rendering paths pin. */

/* One net-snmp varbind as the neutral shape. The extraction mirrors
 * the rendering path's reads (vbview.cpp): the 5000-byte octet ceiling
 * and the printable fallback. */
void ToEngineVb(const netsnmp_variable_list *vp, EngineVb *out);

/* One neutral varbind appended to a net-snmp PDU (the request side:
 * SET carries values; the GET family carries the name alone). False
 * with *error filled when the value cannot be encoded. */
bool AddEngineVb(netsnmp_pdu *pdu, const EngineVb &vb, QString *error);

/* The neutral request as a net-snmp PDU: the command mapped, the
 * varbinds added, the GetBulk repeat counts in the error fields (RFC
 * 3416 s2). Null when the request is not a command the engine sends. */
netsnmp_pdu *BuildRequestPdu(const EnginePdu &request);

/* One reply PDU as the neutral shape: the command mapped, the varbinds
 * through ToEngineVb, the error fields and the v3 context carried. */
void ToEnginePdu(const netsnmp_pdu &pdu, EnginePdu *out);

/* One USM profile seeded into the engine's user table, bound to this
 * installation's engine identity (the receiver uses the same helper).
 * The privacy key's Ku derives with the AUTH protocol's hash (RFC 3414
 * A.2). False when the profile cannot be honored. */
bool SeedUsmUser(const EngineUsmUser &user);

/* The same seeding bound to a PEER's engine identity instead, with the
 * peer's boots/time put in the library's engine LCD (stage 5b: the
 * agent side of the test's round trips answers authenticated requests
 * against the manager's identity). False when the profile cannot be
 * honored. */
bool SeedUsmUserFor(const EngineUsmUser &user, const QByteArray &engineId,
                    quint32 boots, quint32 time);

/* The request side's session fields (stage 5b): the protocol OIDs and
 * the Ku's for the profile land on the session, whose post-probe hook
 * creates the user against the target's engine identity. False when
 * the profile cannot be honored. */
bool FillSessionUsmKeys(netsnmp_session *config, const EngineUsmUser &user);

}  // namespace SnmpB

#endif  // SNMPENGINE_NETSNMP_CONV_H
