// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_SNMPPLUSPLUS_CONV_H
#define SNMPENGINE_SNMPPLUSPLUS_CONV_H

#include "snmpengine.h"
#include "tlssupport.h"

#include <snmp_pp/snmp_pp.h>

namespace SnmpB {

/* The snmp++ varbind converted into the engine-neutral shape. The
 * extraction mirrors the rendering path's reads (vbview.cpp): the same
 * get_value calls, the same 5000-byte octet ceiling, the same printable
 * fallback - so the conversion is parity by construction. Lives apart
 * from the adapter class so the mapping is testable without the
 * session's object tree; adapter #2 grows its mirror of this file. */
void ToEngineVb(const Vb &vb, EngineVb *out);

/* One PDU converted into the engine-neutral shape: the type mapped to
 * the neutral enum, the varbinds through ToEngineVb, the error fields
 * and the v3 context carried as-is. */
EnginePdu ToEnginePdu(const Pdu &pdu);
}  // namespace SnmpB

#endif /* SNMPENGINE_SNMPPLUSPLUS_CONV_H */
