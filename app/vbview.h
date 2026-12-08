// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// Widget-free varbind rendering: the shared value/name layer between the
// SNMP engine and every view of it (results table, trap log, MIB selection
// dialog, watch and poll panels). Nothing here touches a widget or the
// Snmpb service locator; the process-wide MIB backend (mibbackend.h) is the
// only collaborator. Extracted from Agent (roadmap 12.4 step 1) so the
// rendering can be unit-tested against hand-built varbinds.

#ifndef SNMPB_VBVIEW_H
#define SNMPB_VBVIEW_H

#include <QString>

#include "mibbackend.h"
#include "snmpengine.h"
#include "valueformatter.h"
#include <snmp_pp/snmp_pp.h>

// The rendered form of a varbind's value, resolved against the node's MIB
// type when a module defining it is loaded; what the wire said otherwise.
// The EngineVb form is the seam's front door (stage 1b); the Vb* overload
// converts and delegates, and retires when the walk and table paths move
// behind the interface.
ValueFormatting::View VbValueView(const MibNodeInfo *node, Vb *vb);
ValueFormatting::View VbValueView(const MibNodeInfo *node,
                                  const SnmpB::EngineVb &vb);
// The pretty half of VbValueView, for callers that only format text.
QString VbPrintableValue(const MibNodeInfo *node, Vb *vb);

// The MIB node an OID resolves to, or nullptr when no loaded module
// defines it.
const MibNodeInfo *VbNodeFromOid(Oid &oid);
const MibNodeInfo *VbNodeFromOid(const QString &oid);

// The sentence a REPORT PDU turns into: the rejected counter's name is the
// whole diagnostic value. Translates under the QObject context.
QString VbReportReason(Pdu &pdu);
// The neutral form, for replies that arrived through the engine seam.
QString VbReportReason(const SnmpB::EnginePdu &pdu);

#endif // SNMPB_VBVIEW_H
