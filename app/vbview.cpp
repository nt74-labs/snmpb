// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "vbview.h"

#include "snmpcompat.h"

#include <QByteArray>
#include <QObject>

// The rendered form of a varbind's value. Moved verbatim from Agent::
// GetValueView (roadmap 12.4 step 1); the only change is the free-function
// form and the translation context (QObject instead of Agent).
ValueFormatting::View VbValueView(const MibNodeInfo *node, Vb *vb)
{
    const MibTypeInfo *type = node ? node->Type() : nullptr;

    if (type && type->IsImplicit() &&
        (type->BaseType() != MibBaseType::Enum) &&
        (type->BaseType() != MibBaseType::Bits))
        type = Mib()->ParentType(type);

    if (type)
    {
        MibValue value;
        value.type = type->BaseType();
        const MibBackend *mib = Mib();

        switch (value.type)
        {
        case MibBaseType::Unsigned32:
        {
            unsigned long raw = 0;
            vb->get_value(raw);
            value.unsignedValue = raw;

            // A TIMETICKS object is declared Unsigned32 in some MIBs, but the
            // tag on the wire is what it is: a duration in hundredths of a
            // second, not a count. Rendering it as a number would be wrong by
            // two orders of magnitude to anyone reading "123456789".
            if (vb->get_syntax() == sNMP_SYNTAX_TIMETICKS)
                return ValueFormatting::Ticks(raw);

            return mib->RenderValue(value, type);
        }
        case MibBaseType::Integer32:
        case MibBaseType::Enum:
        {
            long raw = 0;
            vb->get_value(raw);
            value.signedValue = raw;
            return mib->RenderValue(value, type);
        }
        case MibBaseType::ObjectIdentifier:
        {
            Oid val;
            vb->get_value(val);

            for (unsigned int i = 0; i < val.len(); i++)
                value.oid.append(val[i]);

            // An empty OID list is not an OID value; an empty cell is more
            // honest than ".0".
            if (value.oid.isEmpty())
                return ValueFormatting::View();

            return mib->RenderValue(value, type);
        }
        case MibBaseType::OctetString:
        case MibBaseType::Bits: /* Always OCTETS case in the switch below */
        {
            switch(vb->get_syntax())
            {
            case sNMP_SYNTAX_OCTETS:
            {
                // The 5000-byte ceiling is deliberate and pinned by
                // tst_vbview: a varbind larger than it renders truncated
                // rather than growing an unbounded buffer in the engine.
                static unsigned char buf[5000];
                unsigned long len = 0;
                vb->get_value(buf, len, sizeof(buf));
                value.bytes = QByteArray(reinterpret_cast<const char *>(buf),
                                         static_cast<int>(len));
                return mib->RenderValue(value, type);
            }
            case sNMP_SYNTAX_OPAQUE:
            case sNMP_SYNTAX_IPADDR:
            {
                // Both print as text in snmp++; an IpAddress deserves the
                // address kind so a caller can treat it as one.
                const QString printable =
                    QString::fromLatin1(vb->get_printable_value());

                ValueFormatting::View view;
                view.kind = (vb->get_syntax() == sNMP_SYNTAX_IPADDR)
                                ? ValueFormatting::Kind::Address
                                : ValueFormatting::Kind::Text;
                view.pretty = printable;
                view.full = printable;
                view.raw = printable;
                return view;
            }
            default:
                break;
            }
            // A BITS/OCTETS object whose varbind did not arrive as octets
            // (an agent that answered with a counter, a proxy that rewrote the
            // syntax) still deserves the numeric attempt below rather than a
            // bare printable string. This is the historical fall-through
            // chain, now written down for the compiler.
            [[fallthrough]];
        }
        case MibBaseType::Unsigned64:
        {
            Counter64 cntr64;
            if (vb->get_value(cntr64) == SNMP_CLASS_SUCCESS)
            {
                value.unsignedValue = snmpb::Counter64ToULL(cntr64);
                return mib->RenderValue(value, type);
            }
        }
        case MibBaseType::Unknown:
        default:
            break;
        }
    }

    // The MIB has nothing to say about this varbind: show what the wire said,
    // and mark it as text so no caller treats it as a number.
    ValueFormatting::View view;
    view.kind = ValueFormatting::Kind::Text;
    view.pretty = QString::fromLatin1(vb->get_printable_value());
    view.full = view.pretty;
    view.raw = view.pretty;
    return view;
}

QString VbPrintableValue(const MibNodeInfo *node, Vb *vb)
{
    return VbValueView(node, vb).pretty;
}

const MibNodeInfo *VbNodeFromOid(Oid &oid)
{
    const int oidlen = oid.len();

    if (oidlen <= 0)
        return nullptr;

    QVector<quint32> subids;
    subids.reserve(oidlen);

    for (int idx = 0; idx < oidlen; idx++)
        subids.append(oid[idx]);

    return Mib()->NodeByOid(subids);
}

QString VbReportReason(Pdu &pdu)
{
    // The REPORT's single varbind is the counter that failed (usmStats
    // WrongDigests, NotInTimeWindows, UnsupportedSecLevels, ...), and snmp++
    // can name it -- that name is the whole diagnostic value here.
    if (pdu.get_vb_count() == 0)
        return QObject::tr("The agent rejected the request");

    Vb report_vb;
    pdu.get_vb(report_vb, 0);
    return QObject::tr("The agent rejected the request: %1")
               .arg(Snmp::error_msg(report_vb.get_oid()));
}
