// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "vbview.h"

#include "syntaxnames.h"
#include <QByteArray>
#include <QObject>

// The rendered form of a varbind's value. Moved verbatim from Agent::
// GetValueView; the only change is the free-function
// form and the translation context (QObject instead of Agent).
ValueFormatting::View VbValueView(const MibNodeInfo *node,
                                  const SnmpB::EngineVb &vb)
{
    const MibTypeInfo *type = node ? node->Type() : nullptr;

    if (type && type->IsImplicit() &&
        (type->BaseType() != MibBaseType::Enum) &&
        (type->BaseType() != MibBaseType::Bits))
    {
        // Anonymous OCTET STRING has no named parent on the net-snmp
        // backend; keep the node's own type instead of dropping it.
        if (const MibTypeInfo *parent = Mib()->ParentType(type))
            type = parent;
    }
    // IpAddress arrives as four raw octets. Render the dotted quad from the
    // bytes rather than the adapter's printable form, which is hex.
    if (vb.syntax == SyntaxTags::IpAddress && !vb.bytes.isEmpty())
        return ValueFormatting::Address(vb.bytes);

    if (type)
    {
        MibValue value;
        value.type = type->BaseType();
        const MibBackend *mib = Mib();

        switch (value.type)
        {
        case MibBaseType::Unsigned32:
        {
            value.unsignedValue = vb.unsignedValue;

            // A TIMETICKS object is declared Unsigned32 in some MIBs, but the
            // tag on the wire is what it is: a duration in hundredths of a
            // second, not a count. Rendering it as a number would be wrong by
            // two orders of magnitude to anyone reading "123456789".
            if (vb.syntax == SyntaxTags::TimeTicks)
                return ValueFormatting::Ticks(vb.unsignedValue);

            return mib->RenderValue(value, type);
        }
        case MibBaseType::Integer32:
        case MibBaseType::Enum:
        {
            value.signedValue = vb.signedValue;
            return mib->RenderValue(value, type);
        }
        case MibBaseType::ObjectIdentifier:
        {
            value.oid = vb.oidValue;

            // An empty OID list is not an OID value; an empty cell is more
            // honest than ".0".
            if (value.oid.isEmpty())
                return ValueFormatting::View();

            return mib->RenderValue(value, type);
        }
        case MibBaseType::OctetString:
        case MibBaseType::Bits: /* Always OCTETS case in the switch below */
        {
            switch (vb.syntax)
            {
            case SyntaxTags::Octets:
            {
                // The 5000-byte ceiling lives in the conversion
                // (snmpengine_snmpplusplus_conv.cpp), pinned by
                // tst_snmpengine and tst_vbview: a varbind larger than it
                // renders truncated rather than growing an unbounded
                // buffer.
                value.bytes = vb.bytes;
                return mib->RenderValue(value, type);
            }
            case SyntaxTags::Opaque:
            {
                const QString printable = vb.printable;

                ValueFormatting::View view;
                view.kind = ValueFormatting::Kind::Text;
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
            // Only a varbind that arrived as a Counter64 renders
            // numerically here (the original's get_value(Counter64&)
            // fails for anything else and falls to the printable
            // fallback).
            if (vb.syntax == SyntaxTags::Counter64)
            {
                value.unsignedValue = vb.unsignedValue;
                return mib->RenderValue(value, type);
            }
            break;
        }
        case MibBaseType::Unknown:
        default:
            break;
        }
    }

    // The MIB has nothing to say about this varbind: show what the wire said,
    // and mark it as text so no caller treats it as a number. The fields
    // render when no printable came along (a hand-built varbind, or an
    // adapter that left the form to the reader).
    QString text = vb.printable;
    if (text.isEmpty())
    {
        switch (vb.syntax)
        {
        case SyntaxTags::Int32:
            text = QString::number(vb.signedValue);
            break;
        case SyntaxTags::Counter32:
        case SyntaxTags::Gauge32:
        case SyntaxTags::TimeTicks:
        case SyntaxTags::Counter64:
            text = QString::number(vb.unsignedValue);
            break;
        case SyntaxTags::Octets:
        case SyntaxTags::Opaque:
        case SyntaxTags::IpAddress:
            text = QString::fromUtf8(vb.bytes);
            break;
        case SyntaxTags::Oid:
        {
            for (quint32 arc : vb.oidValue)
            {
                if (!text.isEmpty())
                    text += QLatin1Char('.');
                text += QString::number(arc);
            }
            break;
        }
        default:
            break;
        }
    }
    ValueFormatting::View view;
    view.kind = ValueFormatting::Kind::Text;
    view.pretty = text;
    view.full = text;
    view.raw = text;
    return view;
}


const MibNodeInfo *VbNodeFromOid(const QString &oid)
{
    // The numeric form only (the seam's OIDs are dotted everywhere);
    // empty or malformed answers null.
    QVector<quint32> subids;
    for (const QString &arc : oid.split(QLatin1Char('.'),
                                        Qt::SkipEmptyParts))
    {
        bool ok = false;
        const quint32 value = arc.toUInt(&ok);
        if (!ok)
            return nullptr;
        subids.append(value);
    }
    return Mib()->NodeByOid(subids);
}



QString VbReportReason(const SnmpB::EnginePdu &pdu)
{
    if (pdu.vbs.empty())
        return QObject::tr("The agent rejected the request");

    // The REPORT's single varbind names the counter that failed. The two
    // counters a request can actually trip are the USM ones; snmp++'s
    // error table spelled them (uxsnmp.cpp) and those sentences are what
    // the log tabs matched against - keep them.
    static const struct
    {
        const char *oid;
        const char *text;
    } kReportCounters[] = {
        { "1.3.6.1.6.3.15.1.1.1.0", "SNMPv3: USM: Unsupported "
                                    "SecurityLevel" },
        { "1.3.6.1.6.3.15.1.1.2.0", "SNMPv3: USM: Message not in "
                                    "TimeWindow" },
        { "1.3.6.1.6.3.15.1.1.3.0", "SNMPv3: USM: Unknown "
                                    "SecurityName" },
        { "1.3.6.1.6.3.15.1.1.4.0", "SNMPv3: USM: Unknown "
                                    "EngineID" },
        { "1.3.6.1.6.3.15.1.1.5.0", "SNMPv3: USM: Authentication "
                                    "failure" },
        { "1.3.6.1.6.3.15.1.1.6.0", "SNMPv3: USM: Decryption error" },
        { "1.3.6.1.6.3.11.2.1.1.0", "SNMPv3: Unsupported Security "
                                    "Model" },
        { "1.3.6.1.6.3.11.2.1.2.0", "SNMPv3: Invalid Message" },
        { "1.3.6.1.6.3.11.2.1.3.0", "SNMPv3: Unknown pdu handlers" },
        { "1.3.6.1.6.3.12.1.1.0", "SNMPv3: Unavailable Context" },
        { "1.3.6.1.6.3.12.1.2.0", "SNMPv3: Unknown Context" },
    };
    const QString &oid = pdu.vbs[0].oid;
    for (const auto &counter : kReportCounters)
        if (oid == QLatin1String(counter.oid))
            return QObject::tr("The agent rejected the request: %1")
                       .arg(QString::fromLatin1(counter.text));

    // An unmapped counter still names itself.
    return QObject::tr("The agent rejected the request: %1")
               .arg(pdu.vbs[0].oid);
}
