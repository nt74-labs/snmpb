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


EnginePdu ToEnginePdu(const Pdu &pdu)
{
    EnginePdu out;

    switch (pdu.get_type())
    {
    case sNMP_PDU_GET:        out.type = EnginePduType::Get;      break;
    case sNMP_PDU_GETNEXT:    out.type = EnginePduType::GetNext;  break;
    case sNMP_PDU_GETBULK:    out.type = EnginePduType::GetBulk;  break;
    case sNMP_PDU_SET:        out.type = EnginePduType::Set;      break;
    case sNMP_PDU_RESPONSE:   out.type = EnginePduType::Response; break;
    case sNMP_PDU_TRAP:
    case sNMP_PDU_V1TRAP:     out.type = EnginePduType::Trap;     break;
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
