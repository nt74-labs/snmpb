// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder: implementation. See agentsimresponder.h.
// The RFC anchors: RFC 3416 s3 (PDU processing: GET exact match, GETNEXT
// successor, GETBULK repetition) and RFC 3411 s4.2.2 (a v2c agent drops
// a wrong community silently -- the transport half enforces that).
//
// Stage 4 (ADR 0010): the semantics run on the seam's neutral varbinds
// (snmpengine.h). The syntax tags are the RFC 2578 tags both engines'
// constants share (0x02 int, 0x04 octets, 0x05 null, 0x06 oid,
// 0x43 timeticks, 0x46 counter64, 0x81 noSuchInstance, 0x82
// endOfMibView) - the wire half maps them 1:1 onto net-snmp's.

#include "agentsimresponder.h"

#include <algorithm>

namespace AgentSim
{

QVector<quint32> ParseOid(const QString &dotted)
{
    QVector<quint32> key;
    const QStringList parts = dotted.split(QLatin1Char('.'));
    key.reserve(parts.size());
    for (const QString &part : parts)
    {
        bool ok = false;
        const quint32 arc = part.toULong(&ok);
        if (!ok)
            return {};
        key.append(arc);
    }
    return key;
}

namespace
{
// The test table's subtree: an enterprise arc that belongs to nobody, so
// the tool's table can never collide with a real MIB served elsewhere.
// Columns: 1 Integer, 2 DisplayString, 3 TimeTicks, 4 Counter64.
const char *const kTableBase = "1.3.6.1.4.1.4711.1";
const char *const kSysUpTime = "1.3.6.1.2.1.1.3.0";

// The RFC 2578 tags the responder answers with (both engines' constants
// carry the same values; see the file comment).
constexpr int kSyntaxInt = 0x02;
constexpr int kSyntaxOctets = 0x04;
constexpr int kSyntaxNull = 0x05;
constexpr int kSyntaxOid = 0x06;
constexpr int kSyntaxTimeTicks = 0x43;
constexpr int kSyntaxCounter64 = 0x46;
constexpr int kSyntaxNoSuchInstance = 0x81;
constexpr int kSyntaxEndOfMibView = 0x82;

// The RFC error statuses (SNMPv2/v1 PDU fields).
constexpr int kErrorNoSuchName = 2;
constexpr int kErrorNotWritable = 6;
constexpr int kErrorWrongType = 7;

// A view entry whose answer names `name` (GET names the requested OID,
// GETNEXT names the successor's own OID). sysUpTime.0 is substituted
// live so a watcher sees the agent running.
SnmpB::EngineVb AnswerVb(const ViewEntry &entry, const QString &name, quint64 now)
{
    SnmpB::EngineVb vb = entry.value;
    vb.oid = name;
    if (vb.syntax == kSyntaxTimeTicks && name == QLatin1String(kSysUpTime))
        vb.unsignedValue = now;
    return vb;
}
}  // namespace

void SortView(QVector<ViewEntry> &view)
{
    std::sort(view.begin(), view.end(),
              [](const ViewEntry &a, const ViewEntry &b)
              { return a.key < b.key; });
}

// First view index whose OID is strictly greater than `key`; view.size()
// when none. Lower bound over a sorted vector.
int Successor(const QVector<ViewEntry> &view, const QVector<quint32> &key)
{
    int lo = 0, hi = view.size();
    while (lo < hi)
    {
        const int mid = (lo + hi) / 2;
        if (view[mid].key <= key)
            lo = mid + 1;
        else
            hi = mid;
    }
    return lo;
}

int Exact(const QVector<ViewEntry> &view, const QVector<quint32> &key)
{
    const int i = Successor(view, key);
    // Successor returns the first strictly greater index; the exact match,
    // if any, sits directly before it.
    if (i > 0 && view[i - 1].key == key)
        return i - 1;
    return -1;
}

}  // namespace AgentSim

namespace AgentSim
{

QVector<ViewEntry> BuildView(int tableRows)
{
    QVector<ViewEntry> view;
    view.reserve(7 + 4 * tableRows);

    // The standard system group, so the tool answers what a profile's
    // first Get/Walk is likely to ask. sysUpTime.0 is answered live
    // (AnswerVb).
    auto octet = [&view](const char *oid, const char *s,
                         bool writable = false)
    {
        ViewEntry e;
        e.oid = oid;
        e.key = ParseOid(e.oid);
        e.value.oid = e.oid;
        e.value.syntax = kSyntaxOctets;
        e.value.bytes = s;
        e.writable = writable;
        view.append(e);
    };
    octet("1.3.6.1.2.1.1.1.0", "SnmpB agent simulator (v2c)");
    {
        // sysObjectID.0 is an OID, not a string.
        ViewEntry e;
        e.oid = "1.3.6.1.2.1.1.2.0";
        e.key = ParseOid(e.oid);
        e.value.oid = e.oid;
        e.value.syntax = kSyntaxOid;
        e.value.oidValue = {1, 3, 6, 1, 4, 1, 4711};
        e.value.printable = QStringLiteral("1.3.6.1.4.1.4711");
        view.append(e);
    }
    {
        ViewEntry e;
        e.oid = kSysUpTime;
        e.key = ParseOid(e.oid);
        e.value.oid = e.oid;
        e.value.syntax = kSyntaxTimeTicks;
        e.value.unsignedValue = 0;
        view.append(e);
    }
    octet("1.3.6.1.2.1.1.4.0", "snmpb-test@example.net", true);
    octet("1.3.6.1.2.1.1.5.0", "snmpb-test-agent");
    octet("1.3.6.1.2.1.1.6.0", "the lab", true);
    {
        ViewEntry e;
        e.oid = "1.3.6.1.2.1.1.7.0";
        e.key = ParseOid(e.oid);
        e.value.oid = e.oid;
        e.value.syntax = kSyntaxInt;
        e.value.signedValue = 72;      // layer 2 + 3, like a normal host
        view.append(e);
    }

    // The test table: rows numbered 1..tableRows, values derived from the
    // row index so a walk can verify order and completeness.
    for (int i = 1; i <= tableRows; i++)
    {
        auto cell = [&view, i](int column, SnmpB::EngineVb value,
                               bool writable = false)
        {
            ViewEntry e;
            e.oid = QStringLiteral("%1.%2.%3").arg(kTableBase).arg(column)
                        .arg(i);
            e.key = ParseOid(e.oid);
            value.oid = e.oid;
            e.value = value;
            e.writable = writable;
            view.append(e);
        };
        {
            SnmpB::EngineVb v;
            v.syntax = kSyntaxInt;
            v.signedValue = i;
            cell(1, v);
        }
        {
            SnmpB::EngineVb v;
            v.syntax = kSyntaxOctets;
            v.bytes = QStringLiteral("row %1 of table").arg(i).toLatin1();
            cell(2, v, true);
        }
        {
            SnmpB::EngineVb v;
            v.syntax = kSyntaxTimeTicks;
            v.unsignedValue = quint64(i) * 100;
            cell(3, v);
        }
        {
            SnmpB::EngineVb v;
            v.syntax = kSyntaxCounter64;
            v.unsignedValue = quint64(i) * 1000;
            cell(4, v);
        }
    }

    SortView(view);
    return view;
}

namespace
{

// The request's varbinds mirrored with null values: the shape a v1
// error response carries (RFC 1157 4.1.2).
SnmpB::EnginePdu NullEcho(const SnmpB::EnginePdu &request)
{
    SnmpB::EnginePdu echo;
    echo.type = SnmpB::EnginePduType::Response;
    echo.requestId = request.requestId;
    for (const SnmpB::EngineVb &req_vb : request.vbs)
    {
        SnmpB::EngineVb null_vb;
        null_vb.oid = req_vb.oid;
        null_vb.syntax = kSyntaxNull;
        echo.vbs.push_back(null_vb);
    }
    return echo;
}

}  // namespace

// The framing function survived stage 4 unchanged: pure Qt, no engine
// types. (One duplicated `*error =` line from the original stays out.)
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

SnmpB::EnginePdu RespondCore(const SnmpB::EnginePdu &request,
                             QVector<ViewEntry> &view,
                             quint64 now, int bulk_cap,
                             SnmpB::EngineVersion version,
                             HookEvent *hook)
{
    if (hook)
        *hook = HookEvent::None;
    const bool v1 = (version == SnmpB::EngineVersion::V1);

    SnmpB::EnginePdu response;
    const SnmpB::EnginePduType type = request.type;

    if (type == SnmpB::EnginePduType::Set)
    {
        response.type = SnmpB::EnginePduType::Response;
        response.requestId = request.requestId;

        // Validate every binding before changing any value: a SET that fails
        // on its second binding must leave the first one untouched.
        for (size_t z = 0; z < request.vbs.size(); z++)
        {
            const SnmpB::EngineVb &req_vb = request.vbs[z];
            const QVector<quint32> key = ParseOid(req_vb.oid);
            const int i = key.isEmpty() ? -1 : Exact(view, key);
            if (i < 0)
            {
                response.errorStatus = kErrorNoSuchName;
                response.errorIndex = int(z) + 1;
                return response;
            }
            if (!view[i].writable)
            {
                response.errorStatus = kErrorNotWritable;
                response.errorIndex = int(z) + 1;
                return response;
            }
            if (req_vb.syntax != view[i].value.syntax)
            {
                response.errorStatus = kErrorWrongType;
                response.errorIndex = int(z) + 1;
                return response;
            }
        }

        for (const SnmpB::EngineVb &req_vb : request.vbs)
        {
            const int i = Exact(view, ParseOid(req_vb.oid));
            SnmpB::EngineVb &stored = view[i].value;
            switch (req_vb.syntax)
            {
            case 0x02:
                stored.signedValue = req_vb.signedValue;
                stored.printable = QString::number(req_vb.signedValue);
                break;
            case 0x04:
                stored.bytes = req_vb.bytes;
                stored.printable = QString::fromLatin1(req_vb.bytes);
                break;
            case 0x06:
                stored.oidValue = req_vb.oidValue;
                stored.printable = req_vb.printable;
                break;
            default:
                stored.unsignedValue = req_vb.unsignedValue;
                stored.printable = QString::number(req_vb.unsignedValue);
                break;
            }
            response.vbs.push_back(AnswerVb(view[i], req_vb.oid, now));
        }
        if (hook && !request.vbs.empty())
            *hook = HookEvent::Set;
        return response;
    }

    // GETBULK is a v2c PDU (RFC 3416); a v1 request carrying it is a
    // protocol error and gets nothing.
    if (type != SnmpB::EnginePduType::Get && type != SnmpB::EnginePduType::GetNext &&
        (type != SnmpB::EnginePduType::GetBulk || v1))
        return response;    // caller sends nothing (type stays Get)

    response.type = SnmpB::EnginePduType::Response;
    response.requestId = request.requestId;

    const int non_repeaters =
        (type == SnmpB::EnginePduType::GetBulk) ? request.nonrepeaters : 0;
    int max_repetitions =
        (type == SnmpB::EnginePduType::GetBulk) ? request.maxrepetitions : 0;
    // The repetition clamp keeps the encoded answer well under the 64 KB
    // SNMP packet limit even with long OIDs.
    if (max_repetitions < 0 || max_repetitions > bulk_cap)
        max_repetitions = bulk_cap;

    // One entry per repeater varbind: where its walk stands (`cursor`),
    // the request OID an endOfMibView answer keeps as its name (`name`),
    // and whether the walk already ended.
    struct Repeater
    {
        QString name;
        QVector<quint32> cursor;
        bool exhausted = false;
    };
    std::vector<Repeater> repeaters;
    repeaters.reserve(request.vbs.size());
    for (size_t z = 0; z < request.vbs.size(); z++)
    {
        const SnmpB::EngineVb &req_vb = request.vbs[z];
        const QVector<quint32> req_oid = ParseOid(req_vb.oid);
        const int position = int(z) + 1;   // the 1-based error index

        if (type == SnmpB::EnginePduType::Get)
        {
            const int i = Exact(view, req_oid);
            if (i >= 0)
            {
                response.vbs.push_back(AnswerVb(view[i], req_vb.oid, now));
                continue;
            }
            if (!v1)
            {
                // RFC 3416 4.2.1: a v2c GET reports a missing object per
                // varbind and the PDU carries error-status 0.
                SnmpB::EngineVb missing;
                missing.oid = req_vb.oid;
                missing.syntax = kSyntaxNoSuchInstance;
                response.vbs.push_back(missing);
                continue;
            }
            // RFC 1157 4.1.2: a v1 GET answers noSuchName with the
            // 1-based index of the failing varbind and mirrors the
            // request's varbinds with null values.
            response = NullEcho(request);
            response.errorStatus = kErrorNoSuchName;
            response.errorIndex = position;
            return response;
        }

        if (type == SnmpB::EnginePduType::GetNext)
        {
            const int i = Successor(view, req_oid);
            if (i < view.size())
            {
                response.vbs.push_back(AnswerVb(view[i], view[i].oid, now));
                continue;
            }
            if (!v1)
            {
                // RFC 3416 4.2.2: no lexicographic successor is a normal
                // end of the walk.
                SnmpB::EngineVb end;
                end.oid = req_vb.oid;
                end.syntax = kSyntaxEndOfMibView;
                response.vbs.push_back(end);
                continue;
            }
            // RFC 1157: v1 has no endOfMibView; stepping past the view is
            // noSuchName at this varbind.
            response = NullEcho(request);
            response.errorStatus = kErrorNoSuchName;
            response.errorIndex = position;
            return response;
        }

        // GETBULK: the first non_repeaters varbinds answer like GETNEXT
        // (one successor each, RFC 3416 s3); the rest are repeaters,
        // answered in interleaved rounds after this loop.
        if (position <= non_repeaters)
        {
            const int i = Successor(view, req_oid);
            if (i < view.size())
                response.vbs.push_back(AnswerVb(view[i], view[i].oid, now));
            else
            {
                SnmpB::EngineVb end;
                end.oid = req_vb.oid;
                end.syntax = kSyntaxEndOfMibView;
                response.vbs.push_back(end);
            }
            continue;
        }

        repeaters.push_back({req_vb.oid, req_oid, false});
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
                SnmpB::EngineVb end;
                end.oid = r.name;
                end.syntax = kSyntaxEndOfMibView;
                response.vbs.push_back(end);
                r.exhausted = true;
            }
            else
            {
                response.vbs.push_back(AnswerVb(view[i], view[i].oid, now));
                r.cursor = view[i].key;
            }
            produced++;
        }
    }

    if (hook && type == SnmpB::EnginePduType::Get)
    {
        for (const SnmpB::EngineVb &vb : response.vbs)
            if (vb.syntax != kSyntaxNoSuchInstance)
            {
                *hook = HookEvent::Get;
                break;
            }
    }
    return response;
}

SnmpB::EnginePdu Respond(const SnmpB::EnginePdu &request,
                         const QVector<ViewEntry> &view,
                         quint64 now, int bulk_cap,
                         SnmpB::EngineVersion version)
{
    QVector<ViewEntry> copy = view;
    return RespondCore(request, copy, now, bulk_cap, version, nullptr);
}

SnmpB::EnginePdu RespondWritable(const SnmpB::EnginePdu &request,
                                 QVector<ViewEntry> &view,
                                 quint64 now, int bulk_cap,
                                 SnmpB::EngineVersion version,
                                 HookEvent *hook)
{
    return RespondCore(request, view, now, bulk_cap, version, hook);
}

}  // namespace AgentSim
