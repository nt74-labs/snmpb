// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder wire half: implementation. See
// agentsimresponderwire.h. The RFC anchors: RFC 3417 s3 (the transport),
// RFC 3411 s4.2.2 (the silent community drop), RFC 1157 4.1 / RFC 3416
// (the versions the semantics serve).

#include "agentsimresponderwire.h"

#include "netsnmp_runtime.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/snmp_client.h>
#include <net-snmp/library/tools.h>

#include <QTimer>

namespace AgentSimResponderWire
{

void HandleRequest(const QByteArray &datagram,
                   const QVector<AgentSim::ViewEntry> &view,
                   quint64 now, int bulk_cap, const QString &community,
                   int dropEvery, bool truncate, int requestNumber,
                   QByteArray *answer, QString *log, bool *answered)
{
    *answer = QByteArray();
    *log = QString();
    *answered = false;

    // net-snmp decode. The parse is session-independent for v1/v2c (the
    // library never dereferences the session list on this path), and a
    // default-version session accepts both. The community rides the
    // parsed pdu.
    netsnmp_session parse_session;
    snmp_sess_init(&parse_session);
    parse_session.version = SNMP_DEFAULT_VERSION;
    netsnmp_pdu *request = snmp_pdu_create(0);
    if (snmp_parse(nullptr, &parse_session, request,
                   reinterpret_cast<u_char *>(const_cast<char *>(
                       datagram.constData())),
                   static_cast<size_t>(datagram.size())) != SNMPERR_SUCCESS)
    {
        *log = QObject::tr("Request %1: undecodable datagram, dropped")
                   .arg(requestNumber);
        snmp_free_pdu(request);
        return;
    }

    // A v2c agent drops a wrong community silently (RFC 3411 s4.2.2):
    // the protocol cannot distinguish it from a dead agent, which is the
    // client behaviour the error catalogue already documents. Both v1
    // and v2c are served (a real agent answers several versions);
    // version3 is not. Same UTF-8 convention the client uses (see
    // Agent::SetupForProfile).
    const QByteArray wanted = community.toUtf8();
    if (request->version == SNMP_VERSION_3 ||
        request->community_len != static_cast<size_t>(wanted.size()) ||
        memcmp(request->community, wanted.constData(), wanted.size()) != 0)
    {
        *log = QObject::tr("Request %1: refused (%2), dropped")
                   .arg(requestNumber)
                   .arg(request->version == SNMP_VERSION_3
                            ? QObject::tr("v3 is not served")
                            : QObject::tr("wrong community"));
        snmp_free_pdu(request);
        return;
    }

    // The neutral request: the four served PDU types; anything else is
    // refused with the same wording as before.
    SnmpB::EnginePduType type;
    switch (request->command)
    {
    case SNMP_MSG_GET:      type = SnmpB::EnginePduType::Get;      break;
    case SNMP_MSG_GETNEXT:  type = SnmpB::EnginePduType::GetNext;  break;
    case SNMP_MSG_GETBULK:  type = SnmpB::EnginePduType::GetBulk;  break;
    case SNMP_MSG_SET:      type = SnmpB::EnginePduType::Set;      break;
    default:
        *log = QObject::tr("Request %1: unsupported PDU type %2, dropped")
                   .arg(requestNumber).arg(request->command);
        snmp_free_pdu(request);
        return;
    }

    SnmpB::EnginePdu neutral;
    neutral.type = type;
    neutral.requestId = request->reqid;
    // GETBULK's non-repeaters and max-repetitions ride in the request
    // PDU's error-status and error-index fields (RFC 3416 s2).
    neutral.nonrepeaters = int(request->errstat);
    neutral.maxrepetitions = int(request->errindex);
    for (netsnmp_variable_list *vp = request->variables; vp;
         vp = vp->next_variable)
    {
        SnmpB::EngineVb vb;
        vb.oid = NetSnmpRuntime::DottedOid(vp->name, vp->name_length);
        neutral.vbs.push_back(std::move(vb));
    }

    const SnmpB::EngineVersion version =
        request->version == SNMP_VERSION_1 ? SnmpB::EngineVersion::V1
                                           : SnmpB::EngineVersion::V2c;
    const SnmpB::EnginePdu answerPdu =
        AgentSim::Respond(neutral, view, now, bulk_cap, version);

    // The net-snmp answer: the response PDU carries the request's id,
    // error fields and varbinds, and encodes with the arriving message's
    // community and version.
    netsnmp_pdu *response = snmp_pdu_create(SNMP_MSG_RESPONSE);
    // The direct build reads the PDU's own version field (the send
    // path stamps it from the session; this path must set it). The
    // request id echoes the wire request's: the caller's neutral value
    // may be a zero default the library stamped over.
    response->version = request->version;
    response->reqid = request->reqid;
    response->errstat = answerPdu.errorStatus;
    response->errindex = answerPdu.errorIndex;
    for (const SnmpB::EngineVb &vb : answerPdu.vbs)
    {
        const auto key = AgentSim::ParseOid(vb.oid);
        const QVector<unsigned long> arcs(key.cbegin(), key.cend());
        // The real types go through snmp_add_var's string forms (the
        // measured path); the exceptions and Null are empty varbinds of
        // their own tag.
        switch (vb.syntax)
        {
        case 0x02:   // Integer
        case 0x43:   // TimeTicks
        case 0x46:   // Counter64
        case 0x06:   // Object Identifier
        case 0x04:   // Octet String
        {
            const char kind = vb.syntax == 0x02 ? 'i'
                              : vb.syntax == 0x43 ? 't'
                              : vb.syntax == 0x46 ? 'C'
                              : vb.syntax == 0x06 ? 'o' : 's';
            const QByteArray text = vb.syntax == 0x04
                ? vb.bytes
                : (vb.syntax == 0x02
                       ? QByteArray::number(qint64(vb.signedValue))
                       : vb.syntax == 0x06
                           ? vb.printable.toLatin1()
                           : QByteArray::number(
                                 quint64(vb.unsignedValue)));
            snmp_add_var(response, arcs.constData(), size_t(arcs.size()),
                         kind, text.constData());
            break;
        }
        default:     // 0x05 Null, 0x81 noSuchInstance, 0x83 endOfMibView
            snmp_varlist_add_variable(&response->variables,
                                      arcs.constData(), size_t(arcs.size()),
                                      u_char(vb.syntax), nullptr, 0);
            break;
        }
    }

    netsnmp_session build_session;
    snmp_sess_init(&build_session);
    build_session.version = request->version;
    build_session.community = reinterpret_cast<u_char *>(
        netsnmp_memdup_nt(request->community, request->community_len,
                          nullptr));
    build_session.community_len = request->community_len;

    // The build writes into the caller's buffer with the library's
    // default reverse encoding: the message lands at the buffer's end,
    // *offset carries its length, *pkt_len the start distance. The
    // reader takes the tail - the same form snmptrapd's send uses.
    u_char *packet = static_cast<u_char *>(calloc(1, SNMP_MAX_PACKET_LEN));
    size_t packet_len = SNMP_MAX_PACKET_LEN;
    size_t offset = 0;
    if (!packet || snmp_build(&packet, &packet_len, &offset,
                              &build_session, response) != SNMPERR_SUCCESS)
    {
        *log = QObject::tr("Request %1: could not encode the answer")
                   .arg(requestNumber);
        free(build_session.community);
        snmp_free_pdu(response);
        snmp_free_pdu(request);
        return;
    }

    // The fault knobs. Drop uses the request counter: a dropped request
    // is not answered, so answers_ must not tick for it (the counter row
    // reads dropped = requests - answered). A truncated answer is
    // exactly what the client's TCP partial-read path should survive.
    if (dropEvery > 0 && (requestNumber % dropEvery) == 0)
    {
        *log = QObject::tr("Request %1: dropped on purpose")
                   .arg(requestNumber);
        free(packet);
        free(build_session.community);
        snmp_free_pdu(response);
        snmp_free_pdu(request);
        return;
    }

    *log = QObject::tr("Request %1: %2 answered (%3 varbinds)")
               .arg(requestNumber)
               .arg(neutral.type == SnmpB::EnginePduType::Get ? "GET" :
                    neutral.type == SnmpB::EnginePduType::GetNext ? "GETNEXT" :
                    neutral.type == SnmpB::EnginePduType::Set ? "SET" :
                    "GETBULK")
               .arg(int(answerPdu.vbs.size()));
    *answered = true;

    QByteArray wire(reinterpret_cast<const char *>(packet) +
                        (SNMP_MAX_PACKET_LEN - offset),
                    int(offset));
    free(packet);
    free(build_session.community);
    snmp_free_pdu(response);
    snmp_free_pdu(request);

    if (truncate && wire.size() > 2)
        wire.truncate(wire.size() / 2);
    *answer = wire;
}

}  // namespace AgentSimResponderWire
