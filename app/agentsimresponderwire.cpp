// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder wire half: implementation. See
// agentsimresponderwire.h. The RFC anchors: RFC 3417 s3 (the transport),
// RFC 3411 s4.2.2 (the silent community drop), RFC 1157 4.1 / RFC 3416
// (the versions the semantics serve).

#include "agentsimresponderwire.h"

#include "netsnmp_runtime.h"
#include "snmpengine_netsnmp_conv.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/snmp_client.h>
#include <net-snmp/library/snmpusm.h>
#include <net-snmp/library/lcd_time.h>
#include <net-snmp/library/tools.h>

#include <QTimer>

namespace AgentSimResponderWire
{

namespace {
// SNMP_MAX_PACKET_LEN is 0x7fffffff: allocating that per answer asks the
// allocator for 2 GiB (only overcommitting systems say yes). A UDP/TCP
// SNMP message is at most 65535 octets; 64 KiB covers it.
constexpr size_t kPacketBufferSize = 64 * 1024;

/* One v3 answer (a report or a response) encoded and handed back. The
 * v3 build reads the PDU's own security material; the community-less
 * session carries the version. The reverse-encode tail read matches
 * the v1/v2c path below. */
bool BuildV3Answer(netsnmp_pdu *pdu, const QByteArray &agentId,
                   int requestNumber, QByteArray *answer, QString *log)
{
    netsnmp_session build_session;
    snmp_sess_init(&build_session);
    build_session.version = SNMP_VERSION_3;

    u_char *packet = static_cast<u_char *>(calloc(1, kPacketBufferSize));
    size_t packet_len = kPacketBufferSize;
    size_t offset = 0;
    if (!packet || snmp_build(&packet, &packet_len, &offset,
                              &build_session, pdu) != SNMPERR_SUCCESS)
    {
        *log = QObject::tr("Request %1: could not encode the v3 answer")
                   .arg(requestNumber);
        free(packet);
        return false;
    }
    // The reverse-encode convention: the message sits at the buffer's
    // end, *offset is its length (see the v1/v2c answer below).
    *answer = QByteArray(
        reinterpret_cast<const char *>(packet) +
            (kPacketBufferSize - offset),
        int(offset));
    free(packet);
    Q_UNUSED(agentId);
    return true;
}

/* The agent's identity stamped over a report the library generated:
 * snmpv3_make_report fills snmpv3_generate_engineID() - the process's
 * own identity, which in the test process is the MANAGER's - with the
 * simulator's declared one. */
void StampAgentIdentity(netsnmp_pdu *pdu, const V3Context &v3)
{
    free(pdu->securityEngineID);
    pdu->securityEngineID = reinterpret_cast<u_char *>(
        netsnmp_memdup_nt(v3.engineId.constData(),
                          size_t(v3.engineId.size()), nullptr));
    pdu->securityEngineIDLen = int(v3.engineId.size());
    free(pdu->contextEngineID);
    pdu->contextEngineID = reinterpret_cast<u_char *>(
        netsnmp_memdup_nt(v3.engineId.constData(),
                          size_t(v3.engineId.size()), nullptr));
    pdu->contextEngineIDLen = int(v3.engineId.size());
}

void SeedV3Users(const V3Context &v3)
{
    // The users seed against both identities every call: the create
    // call keeps an existing record (idempotent), and the LCD records
    // make the incoming time-window check pass.
    set_enginetime(reinterpret_cast<const u_char *>(v3.engineId.constData()),
                   static_cast<u_int>(v3.engineId.size()), v3.boots, v3.time, TRUE);
    if (!v3.peerEngineId.isEmpty())
        set_enginetime(
            reinterpret_cast<const u_char *>(v3.peerEngineId.constData()),
            static_cast<u_int>(v3.peerEngineId.size()), v3.peerBoots, v3.peerTime,
            TRUE);
    for (const SnmpB::EngineUsmUser &user : v3.users)
    {
        SnmpB::SeedUsmUserFor(user, v3.engineId, v3.boots, v3.time);
        if (!v3.peerEngineId.isEmpty())
            SnmpB::SeedUsmUserFor(user, v3.peerEngineId, v3.peerBoots,
                                  v3.peerTime);
    }
}

}  // namespace

void HandleRequest(const QByteArray &datagram,
                   QVector<AgentSim::ViewEntry> &view,
                   quint64 now, int bulk_cap, const QString &community,
                   int dropEvery, bool truncate, int requestNumber,
                   QByteArray *answer, QString *log, bool *answered,
                   const V3Context &v3, AgentSim::HookEvent *hook,
                   int faultErrorStatus, int faultErrorIndex)
{
    *answer = QByteArray();
    *log = QString();
    *answered = false;
    if (hook)
        *hook = AgentSim::HookEvent::None;
    // The users land in the library's table before ANY parse when the v3
    // surface is on: an authenticated request's USM check runs inside
    // snmp_parse, and a seeded-per-identity user is what it needs - the
    // two later calls stay (report and probe shapes) but this one is the
    // first-contact path. Idempotent: usm_create_user_from_session keeps
    // an existing record.
    if (!v3.engineId.isEmpty())
        SeedV3Users(v3);

    // net-snmp decode. The parse is session-independent for v1/v2c (the
    // library never dereferences the session list on this path), and a
    // default-version session accepts both. The community rides the
    // parsed pdu.
    netsnmp_session parse_session;
    snmp_sess_init(&parse_session);
    parse_session.version = SNMP_DEFAULT_VERSION;
    netsnmp_pdu *request = snmp_pdu_create(0);
    const int parsed = snmp_parse(
        nullptr, &parse_session, request,
        reinterpret_cast<u_char *>(const_cast<char *>(datagram.constData())),
        static_cast<size_t>(datagram.size()));
    if (parsed != SNMPERR_SUCCESS)
    {
        // A v3 message the USM rejected still parsed far enough to name
        // its version: the library's own agent answers such a request
        // with a report (snmp_api.c hands sessp sessions to the security
        // model's handle_report; the parse-and-answer form does it
        // here). Without the v3 surface it is the plain undecodable
        // drop.
        if (request->version == SNMP_VERSION_3 && !v3.engineId.isEmpty())
        {
            SeedV3Users(v3);
            snmpv3_make_report(request, parsed);
            StampAgentIdentity(request, v3);
            if (BuildV3Answer(request, v3.engineId, requestNumber, answer,
                              log))
                *answered = true;
        }
        else
        {
            *log = QObject::tr("Request %1: undecodable datagram, dropped")
                       .arg(requestNumber);
        }
        snmp_free_pdu(request);
        return;
    }

    // A v2c agent drops a wrong community silently (RFC 3411 s4.2.2):
    // the protocol cannot distinguish it from a dead agent, which is the
    // client behaviour the error catalogue already documents. Both v1
    // and v2c are served (a real agent answers several versions);
    // version3 is not. Same UTF-8 convention the client uses (see
    // Agent::SetupForProfile).
    if (request->version == SNMP_VERSION_3 && v3.engineId.isEmpty())
    {
        *log = QObject::tr("Request %1: refused (v3 is not served), dropped")
                   .arg(requestNumber);
        snmp_free_pdu(request);
        return;
    }

    const QByteArray wanted = community.toUtf8();
    if (request->version != SNMP_VERSION_3 &&
        (request->community_len != static_cast<size_t>(wanted.size()) ||
         memcmp(request->community, wanted.constData(), wanted.size()) != 0))
    {
        *log = QObject::tr("Request %1: refused (wrong community), dropped")
                   .arg(requestNumber);
        snmp_free_pdu(request);
        return;
    }

    if (request->version == SNMP_VERSION_3)
    {
        SeedV3Users(v3);

        // The RFC 5343 discovery probe: a noAuthNoPriv GET with an
        // empty security name and no varbinds. The expected answer is
        // the report carrying the agent's identity - the library's
        // probe counts a report response as its success.
        if (request->securityNameLen == 0 &&
            request->command == SNMP_MSG_GET && request->variables == nullptr)
        {
            snmpv3_make_report(request, SNMPERR_USM_UNKNOWNENGINEID);
            StampAgentIdentity(request, v3);
            if (BuildV3Answer(request, v3.engineId, requestNumber, answer,
                              log))
                *answered = true;
            snmp_free_pdu(request);
            return;
        }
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
        SnmpB::ToEngineVb(vp, &vb);
        neutral.vbs.push_back(std::move(vb));
    }

    const SnmpB::EngineVersion version =
        request->version == SNMP_VERSION_1 ? SnmpB::EngineVersion::V1
                                           : SnmpB::EngineVersion::V2c;
    AgentSim::HookEvent responderHook = AgentSim::HookEvent::None;
    const SnmpB::EnginePdu answerPdu =
        AgentSim::RespondWritable(neutral, view, now, bulk_cap, version,
                                  &responderHook);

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
    response->errstat = faultErrorStatus > 0 ? faultErrorStatus
                                             : answerPdu.errorStatus;
    response->errindex = faultErrorStatus > 0 ? faultErrorIndex
                                              : answerPdu.errorIndex;
    if (request->version == SNMP_VERSION_3)
    {
        // The v3 response carries the received message's security
        // material (spike S6's measured echo recipe): the reply builds
        // from the usmStateReference the parse left on the request, so
        // it authenticates and encrypts back to the manager with the
        // same user. Ownership of the reference moves.
        response->msgid = request->msgid;
        response->securityModel = request->securityModel;
        response->securityLevel = request->securityLevel;
        response->securityName = static_cast<char *>(
            netsnmp_memdup_nt(request->securityName,
                              size_t(request->securityNameLen), nullptr));
        response->securityNameLen = request->securityNameLen;
        response->contextEngineID = reinterpret_cast<u_char *>(
            netsnmp_memdup_nt(request->contextEngineID,
                              size_t(request->contextEngineIDLen), nullptr));
        response->contextEngineIDLen = request->contextEngineIDLen;
        response->contextName = reinterpret_cast<char *>(
            netsnmp_memdup_nt(request->contextName,
                              size_t(request->contextNameLen), nullptr));
        response->contextNameLen = request->contextNameLen;
        response->securityStateRef = request->securityStateRef;
        request->securityStateRef = nullptr;
    }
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
    u_char *packet = static_cast<u_char *>(calloc(1, kPacketBufferSize));
    size_t packet_len = kPacketBufferSize;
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
                        (kPacketBufferSize - offset),
                    int(offset));
    free(packet);
    free(build_session.community);
    snmp_free_pdu(response);
    snmp_free_pdu(request);

    if (truncate && wire.size() > 2)
        wire.truncate(wire.size() / 2);
    if (hook)
        *hook = responderHook;
    *answer = wire;
}

}  // namespace AgentSimResponderWire
