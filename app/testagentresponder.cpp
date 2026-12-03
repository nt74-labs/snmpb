// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The test agent's responder: implementation. See testagentresponder.h.
// The RFC anchors: RFC 3416 s3 (PDU processing: GET exact match, GETNEXT
// successor, GETBULK repetition) and RFC 3411 s4.2.2 (a v2c agent drops
// a wrong community silently -- the transport half enforces that).
//
// Values are set through the typed snmp++ value objects (Int32, TimeTicks,
// Counter64, Oid, OctetStr), never through set_value(const char*): that
// overload always resets the syntax to OCTETS.

#include "testagentresponder.h"

#include <algorithm>

// The test table's subtree: an enterprise arc that belongs to nobody, so
// the tool's table can never collide with a real MIB served elsewhere.
// Columns: 1 Integer, 2 DisplayString, 3 TimeTicks, 4 Counter64.
namespace { const char *kTableBase = "1.3.6.1.4.1.4711.1"; }
namespace { const char *kSysUpTime = "1.3.6.1.2.1.1.3.0"; }

namespace SnmpBTestAgent
{

// The view must be sorted for GETNEXT/GETBULK; Oid::operator< is subid-wise
// (oid.h: nCompare), which is the RFC 3411 lexicographic order.
void SortView(QVector<ViewEntry> &view)
{
    std::sort(view.begin(), view.end(),
              [](const ViewEntry &a, const ViewEntry &b)
              { return a.oid < b.oid; });
}

// First view index whose OID is strictly greater than `key`; view.size()
// when none. Lower bound over a sorted vector.
int Successor(const QVector<ViewEntry> &view, const Oid &key)
{
    int lo = 0, hi = view.size();
    while (lo < hi)
    {
        const int mid = (lo + hi) / 2;
        if (view[mid].oid < key || view[mid].oid == key)
            lo = mid + 1;
        else
            hi = mid;
    }
    return lo;
}

int Exact(const QVector<ViewEntry> &view, const Oid &key)
{
    const int i = Successor(view, key);
    // Successor returns the first strictly greater index; the exact match,
    // if any, sits directly before it.
    if (i > 0 && view[i - 1].oid == key)
        return i - 1;
    return -1;
}

}  // namespace SnmpBTestAgent

// The answer varbind for view index `i`, named `name` (GET names the
// requested OID, GETNEXT names the successor's own OID). sysUpTime.0 is
// substituted live so a watcher sees the agent running.
static Vb AnswerVb(const SnmpBTestAgent::ViewEntry &entry, const Oid &name, long now)
{
    Vb vb = entry.value;
    vb.set_oid(name);
    if (vb.get_syntax() == sNMP_SYNTAX_TIMETICKS &&
        name == Oid(kSysUpTime))
        vb.set_value(TimeTicks(now));
    return vb;
}

namespace SnmpBTestAgent
{

QVector<ViewEntry> BuildView(int tableRows)
{
    QVector<ViewEntry> view;
    view.reserve(7 + 4 * tableRows);

    // The standard system group, so the tool answers what a profile's
    // first Get/Walk is likely to ask. sysUpTime.0 is answered live
    // (AnswerVb).
    auto octet = [&view](const char *oid, const char *s)
    {
        ViewEntry e;
        e.oid = Oid(oid);
        e.value.set_oid(e.oid);
        e.value.set_value(s);
        view.append(e);
    };
    octet("1.3.6.1.2.1.1.1.0", "SnmpB test agent (read-only, v2c)");
    {
        // sysObjectID.0 is an OID, not a string.
        ViewEntry e;
        e.oid = Oid("1.3.6.1.2.1.1.2.0");
        e.value.set_oid(e.oid);
        e.value.set_value(Oid("1.3.6.1.4.1.4711"));
        view.append(e);
    }
    {
        ViewEntry e;
        e.oid = Oid(kSysUpTime);
        e.value.set_oid(e.oid);
        e.value.set_value(TimeTicks(0));
        view.append(e);
    }
    octet("1.3.6.1.2.1.1.4.0", "snmpb-test@example.net");
    octet("1.3.6.1.2.1.1.5.0", "snmpb-test-agent");
    octet("1.3.6.1.2.1.1.6.0", "the lab");
    {
        ViewEntry e;
        e.oid = Oid("1.3.6.1.2.1.1.7.0");
        e.value.set_oid(e.oid);
        e.value.set_value(SnmpInt32(72));      // layer 2 + 3, like a normal host
        view.append(e);
    }

    // The test table: rows numbered 1..tableRows, values derived from the
    // row index so a walk can verify order and completeness.
    const Oid base(kTableBase);
    for (int i = 1; i <= tableRows; i++)
    {
        auto cell = [&view, &base, i](int column,
                                      const Vb &value)
        {
            ViewEntry e;
            e.oid = base;
            e.oid += column;
            e.oid += i;
            e.value = value;
            e.value.set_oid(e.oid);
            view.append(e);
        };
        {
            Vb v;
            v.set_value(SnmpInt32(i));
            cell(1, v);
        }
        {
            Vb v;
            v.set_value(QStringLiteral("row %1 of table").arg(i)
                            .toLatin1().constData());
            cell(2, v);
        }
        {
            Vb v;
            v.set_value(TimeTicks(i * 100));
            cell(3, v);
        }
        {
            Vb v;
            v.set_value(Counter64(i * 1000));
            cell(4, v);
        }
    }

    SortView(view);
    return view;
}

// The request's varbinds mirrored with null values: the shape a v1
// error response carries (RFC 1157 4.1.2).
static Pdu NullEcho(const Pdu &request)
{
    Pdu echo;
    echo.set_type(sNMP_PDU_RESPONSE);
    echo.set_request_id(request.get_request_id());
    for (int z = 0; z < request.get_vb_count(); z++)
    {
        Vb req_vb;
        request.get_vb(req_vb, z);
        Oid oid;
        req_vb.get_oid(oid);
        Vb null_vb;
        null_vb.set_oid(oid);
        null_vb.set_syntax(sNMP_SYNTAX_NULL);
        echo += null_vb;
    }
    return echo;
}


Frame NextTcpMessage(QByteArray &buf, QByteArray *message,
                     FrameError *error, int *bad_tag, quint64 *bad_length)
{
    // The peer is untrusted. A header that cannot open a real SNMP
    // message (wrong tag, indefinite length, more than four length
    // octets) or a declared length over 65535 -- more than a UDP
    // datagram could even carry -- is fatal: the previous in-dialog code
    // waited forever on a malformed header and reinterpreted a 2 GiB
    // length as a negative int. The same bound keeps the partial-message
    // buffer from growing without limit.
    while (buf.size() >= 2)
    {
        const int tag = static_cast<unsigned char>(buf[0]);
        const unsigned char first = static_cast<unsigned char>(buf[1]);
        quint64 length = 0;
        int header = 2;
        if (first & 0x80)
        {
            const int count = first & 0x7f;
            if (count == 0 || count > 4)
            {
                if (error) *error = FrameError::BadHeader;
                return Frame::Fatal;
            }
            if (buf.size() < 2 + count)
                return Frame::NeedMore;     // length octets not here yet
            for (int i = 0; i < count; i++)
                length = (length << 8) +
                         static_cast<unsigned char>(buf[2 + i]);
            header = 2 + count;
        }
        else
        {
            length = first;
        }
        if (tag != 0x30 || length > 65535)
        {
            if (error) *error = FrameError::NotSnmp;
            if (error) *error = FrameError::NotSnmp;
            if (bad_tag) *bad_tag = tag;
            if (bad_length) *bad_length = length;
            return Frame::Fatal;
        }
        if (buf.size() < header + int(length))
            return Frame::NeedMore;         // rest of the message pending

        if (message)
            *message = buf.left(header + int(length));
        buf.remove(0, header + int(length));
        return Frame::Message;
    }
    return Frame::NeedMore;
}

Pdu Respond(const Pdu &request, const QVector<ViewEntry> &view, long now,
            int bulk_cap, int version)
{
    const bool v1 = (version == version1);

    Pdu response;
    const int type = request.get_type();

    // GETBULK's non-repeaters and max-repetitions ride in the request
    // PDU's error-status and error-index fields (RFC 3416 s2); snmp++
    // decodes them there for every PDU type.
    const int non_repeaters =
        (type == sNMP_PDU_GETBULK) ? request.get_error_status() : 0;
    int max_repetitions =
        (type == sNMP_PDU_GETBULK) ? request.get_error_index() : 0;
    // The repetition clamp keeps the encoded answer well under the 64 KB
    // SNMP packet limit even with long OIDs.
    if (max_repetitions < 0 || max_repetitions > bulk_cap)
        max_repetitions = bulk_cap;

    if (type == sNMP_PDU_SET)
    {
        // A read-only agent answers SET with notWritable (RFC 3416 s3;
        // net-snmp's read_only helper does the same): a drop would leave
        // the client timing out on what is a normal, answerable refusal.
        response.set_type(sNMP_PDU_RESPONSE);
        response.set_request_id(request.get_request_id());
        response.set_error_status(SNMP_ERROR_NOT_WRITEABLE);
        response.set_error_index(request.get_vb_count() > 0 ? 1 : 0);
        return response;
    }

    // GETBULK is a v2c PDU (RFC 3416); a v1 request carrying it is a
    // protocol error and gets nothing.
    if (type != sNMP_PDU_GET && type != sNMP_PDU_GETNEXT &&
        (type != sNMP_PDU_GETBULK || v1))
        return response;    // caller sends nothing

    response.set_type(sNMP_PDU_RESPONSE);
    response.set_request_id(request.get_request_id());

    const int vb_count = request.get_vb_count();
    // One entry per repeater varbind: where its walk stands (`cursor`),
    // the request OID an endOfMibView answer keeps as its name (`name`),
    // and whether the walk already ended.
    struct Repeater
    {
        Oid name;
        Oid cursor;
        bool exhausted = false;
    };
    QVector<Repeater> repeaters;
    repeaters.reserve(vb_count);
    for (int z = 0; z < vb_count; z++)
    {
        Vb req_vb;
        request.get_vb(req_vb, z);
        Oid req_oid;
        req_vb.get_oid(req_oid);

        if (type == sNMP_PDU_GET)
        {
            const int i = Exact(view, req_oid);
            if (i >= 0)
            {
                response += AnswerVb(view[i], req_oid, now);
                continue;
            }
            if (!v1)
            {
                // RFC 3416 4.2.1: a v2c GET reports a missing object per
                // varbind and the PDU carries error-status 0.
                Vb missing;
                missing.set_oid(req_oid);
                missing.set_syntax(sNMP_SYNTAX_NOSUCHINSTANCE);
                response += missing;
                continue;
            }
            // RFC 1157 4.1.2: a v1 GET answers noSuchName with the
            // 1-based index of the failing varbind and mirrors the
            // request's varbinds with null values.
            response = NullEcho(request);
            response.set_error_status(SNMP_ERROR_NO_SUCH_NAME);
            response.set_error_index(z + 1);
            return response;
        }

        if (type == sNMP_PDU_GETNEXT)
        {
            const int i = Successor(view, req_oid);
            if (i < view.size())
            {
                response += AnswerVb(view[i], view[i].oid, now);
                continue;
            }
            if (!v1)
            {
                // RFC 3416 4.2.2: no lexicographic successor is a normal
                // end of the walk.
                Vb end;
                end.set_oid(req_oid);
                end.set_syntax(sNMP_SYNTAX_ENDOFMIBVIEW);
                response += end;
                continue;
            }
            // RFC 1157: v1 has no endOfMibView; stepping past the view is
            // noSuchName at this varbind.
            response = NullEcho(request);
            response.set_error_status(SNMP_ERROR_NO_SUCH_NAME);
            response.set_error_index(z + 1);
            return response;
        }

        // GETBULK: the first non_repeaters varbinds answer like GETNEXT
        // (one successor each, RFC 3416 s3); the rest are repeaters,
        // answered in interleaved rounds after this loop.
        if (z < non_repeaters)
        {
            const int i = Successor(view, req_oid);
            if (i < view.size())
                response += AnswerVb(view[i], view[i].oid, now);
            else
            {
                Vb end;
                end.set_oid(req_oid);
                end.set_syntax(sNMP_SYNTAX_ENDOFMIBVIEW);
                response += end;
            }
            continue;
        }

        repeaters.append({req_oid, req_oid, false});
    }

    // The repeaters answer interleaved by iteration (RFC 3416 4.2.3):
    // every round gives each live repeater one successor, so a client
    // walking several columns sees them advance in lockstep instead of
    // [all of column 1][all of column 2]. bulk_cap bounds the response's
    // total varbinds, not each repeater's share -- the same total
    // reading as net-snmp's maxGetbulkResponses.
    int produced = 0;
    for (int round = 0;
         round < max_repetitions && produced < bulk_cap; round++)
    {
        for (Repeater &r : repeaters)
        {
            if (r.exhausted || produced >= bulk_cap)
                continue;
            const int i = Successor(view, r.cursor);
            if (i >= view.size())
            {
                // RFC 3416 4.2.3: the endOfMibView varbind keeps the
                // request's OID as its name; a repeater whose walk ended
                // does not consume later rounds with filler.
                Vb end;
                end.set_oid(r.name);
                end.set_syntax(sNMP_SYNTAX_ENDOFMIBVIEW);
                response += end;
                r.exhausted = true;
            }
            else
            {
                response += AnswerVb(view[i], view[i].oid, now);
                r.cursor = view[i].oid;
            }
            produced++;
        }
    }

    return response;
}

}  // namespace SnmpBTestAgent
