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
    {
        // The 5000-byte ceiling is deliberate and pinned by tst_vbview:
        // a varbind larger than it renders truncated rather than growing
        // an unbounded buffer.
        unsigned char buf[5000];
        unsigned long len = 0;
        vb.get_value(buf, len, sizeof(buf));
        out->bytes = QByteArray(reinterpret_cast<const char *>(buf),
                                static_cast<int>(len));
        break;
    }
    default:
        // OPAQUE, IPADDR, BITS-as-octets and the exception codes carry
        // only the printable form; the rendering path decides.
        break;
    }

    out->printable = QString::fromLatin1(vb.get_printable_value());
}

}  // namespace SnmpB
