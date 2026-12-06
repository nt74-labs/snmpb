// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "snmpengine_snmpplusplus_conv.h"

#include "snmpcompat.h"

namespace SnmpB {

void ToEngineVb(const Vb &vb, EngineVb *out)
{
    out->oid = QString::fromLatin1(vb.get_printable_oid());
    out->syntax = vb.get_syntax();

    switch (out->syntax)
    {
    case sNMP_SYNTAX_INT32:
    {
        long raw = 0;
        vb.get_value(raw);
        out->signedValue = raw;
        break;
    }
    case sNMP_SYNTAX_UINT32:
    case sNMP_SYNTAX_CNTR32:
    case sNMP_SYNTAX_TIMETICKS:
    {
        unsigned long raw = 0;
        vb.get_value(raw);
        out->unsignedValue = raw;
        break;
    }
    case sNMP_SYNTAX_CNTR64:
    {
        Counter64 cntr64;
        if (vb.get_value(cntr64) == SNMP_CLASS_SUCCESS)
            out->unsignedValue = snmpb::Counter64ToULL(cntr64);
        break;
    }
    case sNMP_SYNTAX_OID:
    {
        Oid val;
        vb.get_value(val);
        for (unsigned int i = 0; i < val.len(); i++)
            out->oidValue.append(static_cast<quint32>(val[i]));
        break;
    }
    case sNMP_SYNTAX_OCTETS:
    case sNMP_SYNTAX_OPAQUE:
    case sNMP_SYNTAX_IPADDR:
    {
        // The 5000-byte ceiling is deliberate and pinned by tst_vbview:
        // a varbind larger than it renders truncated rather than growing
        // an unbounded buffer. OPAQUE and IPADDR carry their raw octets
        // too: the row inspector's hex dump reads the same field.
        unsigned char buf[5000];
        unsigned long len = 0;
        vb.get_value(buf, len, sizeof(buf));
        out->bytes = QByteArray(reinterpret_cast<const char *>(buf),
                                static_cast<int>(len));
        break;
    }
    default:
        // BITS-as-octets and the exception codes carry only the
        // printable form; the rendering path decides.
        break;
    }

    out->printable = QString::fromLatin1(vb.get_printable_value());
}


void FromEngineVb(const EngineVb &in, Vb *out)
{
    out->set_oid(Oid(in.oid.toLatin1().constData()));

    switch (in.syntax)
    {
    case sNMP_SYNTAX_INT32:
        out->set_value(SnmpInt32(static_cast<long>(in.signedValue)));
        break;
    case sNMP_SYNTAX_CNTR32:
        out->set_value(Counter32(static_cast<unsigned long>(in.unsignedValue)));
        break;
    case sNMP_SYNTAX_UINT32: /* the GAUGE32 alias: same value, same wire encoding */
        out->set_value(Gauge32(static_cast<unsigned long>(in.unsignedValue)));
        break;
    case sNMP_SYNTAX_TIMETICKS:
        out->set_value(TimeTicks(static_cast<unsigned long>(in.unsignedValue)));
        break;
    case sNMP_SYNTAX_CNTR64:
        out->set_value(snmpb::ULLToCounter64<Counter64>(in.unsignedValue));
        break;
    case sNMP_SYNTAX_OCTETS:
        out->set_value(OctetStr(
            reinterpret_cast<const unsigned char *>(in.bytes.constData()),
            static_cast<unsigned int>(in.bytes.size())));
        break;
    case sNMP_SYNTAX_OPAQUE:
        out->set_value(OpaqueStr(
            reinterpret_cast<const unsigned char *>(in.bytes.constData()),
            static_cast<unsigned int>(in.bytes.size())));
        break;
    case sNMP_SYNTAX_IPADDR:
    {
        // The four octets rebuild the dotted quad the library parses
        // back; the parser guarantees the length on the way in.
        if (in.bytes.size() == 4)
        {
            const QString quad = QStringLiteral("%1.%2.%3.%4")
                .arg(static_cast<unsigned char>(in.bytes.at(0)))
                .arg(static_cast<unsigned char>(in.bytes.at(1)))
                .arg(static_cast<unsigned char>(in.bytes.at(2)))
                .arg(static_cast<unsigned char>(in.bytes.at(3)));
            out->set_value(IpAddress(quad.toLatin1().constData()));
        }
        break;
    }
    case sNMP_SYNTAX_OID:
    {
        Oid value;
        for (int i = 0; i < in.oidValue.size(); i++)
            value += static_cast<unsigned long>(in.oidValue.at(i));
        out->set_value(value);
        break;
    }
    default:
        // A valueless varbind (the GET family): the OID alone.
        break;
    }
}

EnginePdu ToEnginePdu(const Pdu &pdu)
{
    EnginePdu out;

    switch (pdu.get_type())
    {
    case sNMP_PDU_RESPONSE:   out.type = EnginePduType::Response; break;
    case sNMP_PDU_TRAP:       out.type = EnginePduType::Trap;     break;
    case sNMP_PDU_V1TRAP:     out.type = EnginePduType::V1Trap;   break;
    case sNMP_PDU_INFORM:     out.type = EnginePduType::Inform;   break;
    case sNMP_PDU_REPORT:     out.type = EnginePduType::Report;   break;
    default:                  break;
    }

    out.errorStatus = pdu.get_error_status();
    out.errorIndex = pdu.get_error_index();
    // The GetBulk repeat counts are per-call arguments in snmp++, not
    // PDU fields (net-snmp's pdu carries them; adapter #2 fills them
    // here when the seam's requests carry them).

    OctetStr ctx_id = pdu.get_context_engine_id();
    out.contextEngineId = QByteArray(
        reinterpret_cast<const char *>(ctx_id.data()),
        static_cast<int>(ctx_id.len()));
    out.contextName =
        QString::fromLatin1(pdu.get_context_name().get_printable());
    out.requestId = pdu.get_request_id();
    out.messageId = pdu.get_message_id();

    // The notification fields: the TimeTicks timestamp, the v2c/v3 trap
    // OID (get_notify_id abstracts snmpTrapOID.0), the v1 enterprise and
    // the v1 embedded agent address. The getters answer cleanly on
    // non-notification PDUs too.
    TimeTicks ts;
    pdu.get_notify_timestamp(ts);
    out.timestamp = ts;   // TimeTicks converts to unsigned long
    Oid notify_id;
    pdu.get_notify_id(notify_id);
    out.notifyId = QString::fromLatin1(notify_id.get_printable());
    GenAddress v1agent;
    Oid enterprise;
    if (pdu.get_type() == sNMP_PDU_V1TRAP)
    {
        if (pdu.get_v1_trap_address(v1agent))
            out.v1AgentAddress =
                QString::fromLatin1(v1agent.get_printable());
        if (pdu.get_notify_enterprise(enterprise))
            out.v1Enterprise =
                QString::fromLatin1(enterprise.get_printable());
    }

    out.vbs.reserve(pdu.get_vb_count());
    for (int i = 0; i < pdu.get_vb_count(); i++)
    {
        Vb vb;
        pdu.get_vb(vb, i);
        EngineVb evb;
        ToEngineVb(vb, &evb);
        out.vbs.push_back(std::move(evb));
    }

    return out;
}
}  // namespace SnmpB
