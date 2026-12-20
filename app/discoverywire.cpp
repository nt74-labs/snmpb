// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The discovery scanner's wire half: implementation. See discoverywire.h.

#include "discoverywire.h"

#include "snmpengine_netsnmp_conv.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/lcd_time.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/tools.h>
#include <net-snmp/library/snmpusm.h>

#include <cstdlib>

namespace DiscoveryWire
{

namespace {
// SNMP_MAX_PACKET_LEN is 0x7fffffff: allocating that per probe asks the
// allocator for 2 GiB. A SNMP message is at most 65535 octets; 64 KiB is
// enough and safe under strict overcommit.
constexpr size_t kPacketBufferSize = 64 * 1024;

// RFC 3416 request-id is a signed 32-bit INTEGER, but the fixed v3 discovery
// probe has a two-octet request-id field. The scan keeps its ids in the
// positive 15-bit range (a pass has at most 4096 addresses), so the encoded
// value is always a positive INTEGER. The msgID shares the low 16 bits with
// the request-id but keeps the original 0x01 high octet, giving every v3
// probe a unique msgID as RFC 3412 section 6.2 recommends.
constexpr qint32 kMaxProbeRequestId = 0x7fff;

/* The v3 discovery probe, verbatim: a reportable no-user v3 GET. The
 * old scanner's byte array, kept as bytes on purpose - it is a fixed
 * wire artifact, not something to rebuild through a library whose USM
 * would want a session, a user and an LCD record first. The request id
 * is stamped at the marked offsets; the msgID low bytes are stamped too
 * so concurrent probes have distinct msgIDs. */
static const unsigned char kV3ProbeMessage[] =
{
    0x30, 0x3a,
    0x02, 0x01, 0x03,             // Version: 3
    0x30, 0x0f,                   // global header length 15
    0x02, 0x03, 0x01, 0x00, 0x00, // message id (low 2 bytes stamped)
    0x02, 0x02, 0x10, 0x00,       // message max size
    0x04, 0x01, 0x04,             // flags (reportable set)
    0x02, 0x01, 0x03,             // security model USM
    0x04, 0x10,                   // security params follow
    0x30, 0x0e,
    0x04, 0x00,                   // no engine id
    0x02, 0x01, 0x00,             // boots 0
    0x02, 0x01, 0x00,             // time 0
    0x04, 0x00,                   // no user name
    0x04, 0x00,                   // no auth par
    0x04, 0x00,                   // no priv par
    0x30, 0x12,
    0x04, 0x00,                   // no context engine id
    0x04, 0x00,                   // no context name
    0xa0, 0x0c,                   // GET PDU
    0x02, 0x02, 0x34, 0x26,       // request id (offsets 50-51)
    0x02, 0x01, 0x00,             // error status no error
    0x02, 0x01, 0x00,             // error index 0
    0x30, 0x00                    // no data
};

/* The per-identity users BuildMessage seeded, keyed by identity text -
 * what ForgetSeededUsers removes. The discovery thread dispatches all v3
 * builds and reply parses to the GUI thread (discovery.cpp), so this list
 * and the library's USM state have one owner. */
QStringList g_seeded;

int WireVersion(int passVersion)
{
    return passVersion == 1 ? int(SNMP_VERSION_1)
         : passVersion == 2 ? int(SNMP_VERSION_2c)
                            : int(SNMP_VERSION_3);
}

/* Minimal BER reader for the v3 USM security parameters. net-snmp's
 * snmp_parse does not expose the authoritative boots/time in the PDU, and
 * its USM layer may reject a discovery Report before exposing them; the
 * fields are in plaintext in every SNMPv3 message's securityParameters. */
bool ReadBerLength(const u_char *&p, const u_char *end, size_t &len)
{
    if (p >= end)
        return false;
    const u_char first = *p++;
    if ((first & 0x80) == 0)
    {
        len = first;
        return len <= size_t(end - p);
    }
    const int count = first & 0x7f;
    if (count == 0 || count > 4 || p + count > end)
        return false;
    size_t value = 0;
    for (int i = 0; i < count; ++i)
        value = (value << 8) | *p++;
    len = value;
    return len <= size_t(end - p);
}

bool ReadBerTlv(const u_char *&p, const u_char *end, u_char &tag,
                const u_char *&value, size_t &len)
{
    if (p >= end)
        return false;
    tag = *p++;
    if (!ReadBerLength(p, end, len))
        return false;
    if (size_t(end - p) < len)
        return false;
    value = p;
    p += len;
    return true;
}

bool ReadBerInteger(const u_char *&p, const u_char *end, u_char expected,
                    quint64 &out)
{
    const u_char *value = nullptr;
    size_t len = 0;
    u_char tag = 0;
    if (!ReadBerTlv(p, end, tag, value, len) || tag != expected ||
        len == 0 || len > 4)
        return false;
    if (value[0] & 0x80)
        return false;     // boots/time are non-negative
    quint64 v = 0;
    for (size_t i = 0; i < len; ++i)
        v = (v << 8) | value[i];
    out = v;
    return true;
}

bool ParseV3Security(const QByteArray &datagram, QByteArray *engineId,
                     quint32 *boots, quint32 *time)
{
    const u_char *p = reinterpret_cast<const u_char *>(datagram.constData());
    const u_char *end = p + datagram.size();
    u_char tag = 0;
    const u_char *value = nullptr;
    size_t len = 0;

    if (!ReadBerTlv(p, end, tag, value, len) || tag != 0x30)
        return false;
    p = value;
    end = value + len;

    quint64 version = 0;
    if (!ReadBerInteger(p, end, 0x02, version) || version != 3)
        return false;

    // msgGlobalData
    if (!ReadBerTlv(p, end, tag, value, len) || tag != 0x30)
        return false;

    // msgSecurityParameters is an OCTET STRING containing the USM sequence
    if (!ReadBerTlv(p, end, tag, value, len) || tag != 0x04)
        return false;
    const u_char *sp = value;
    const u_char *spEnd = value + len;
    if (!ReadBerTlv(sp, spEnd, tag, value, len) || tag != 0x30)
        return false;
    const u_char *q = value;
    const u_char *qEnd = value + len;

    // msgAuthoritativeEngineID
    if (!ReadBerTlv(q, qEnd, tag, value, len) || tag != 0x04)
        return false;
    if (engineId)
        *engineId = QByteArray(reinterpret_cast<const char *>(value),
                               int(len));
    quint64 b = 0;
    quint64 t = 0;
    if (!ReadBerInteger(q, qEnd, 0x02, b))
        return false;
    if (!ReadBerInteger(q, qEnd, 0x02, t))
        return false;
    if (boots)
        *boots = quint32(b);
    if (time)
        *time = quint32(t);
    return true;
}

void FreeSessionFields(netsnmp_session *session)
{
    if (!session)
        return;
    std::free(session->community);
    session->community = nullptr;
    std::free(session->securityName);
    session->securityName = nullptr;
    std::free(session->securityEngineID);
    session->securityEngineID = nullptr;
    std::free(session->securityAuthProto);
    session->securityAuthProto = nullptr;
    std::free(session->securityPrivProto);
    session->securityPrivProto = nullptr;
    std::free(session->contextName);
    session->contextName = nullptr;
}

struct SessionFieldGuard
{
    netsnmp_session *session;
    ~SessionFieldGuard() { FreeSessionFields(session); }
};

QString FirstVarbindOid(const netsnmp_pdu *pdu)
{
    if (!pdu || !pdu->variables)
        return QString();
    SnmpB::EngineVb vb;
    SnmpB::ToEngineVb(pdu->variables, &vb);
    return vb.oid;
}


bool DecodeOidValue(const u_char *value, size_t len, QString *out)
{
    if (!value || len == 0 || !out)
        return false;
    const u_char *p = value;
    const u_char *end = value + len;
    auto readSub = [&](quint64 &v) {
        v = 0;
        int count = 0;
        while (p < end) {
            const u_char byte = *p++;
            if (++count > 5)
                return false;
            v = (v << 7) | quint64(byte & 0x7f);
            if ((byte & 0x80) == 0)
                return true;
        }
        return false;
    };
    quint64 first = 0;
    if (!readSub(first))
        return false;
    quint64 arc1 = 0;
    quint64 arc2 = 0;
    if (first < 40) {
        arc1 = 0;
        arc2 = first;
    } else if (first < 80) {
        arc1 = 1;
        arc2 = first - 40;
    } else {
        arc1 = 2;
        arc2 = first - 80;
    }
    QString oid = QString::number(arc1) + QLatin1Char('.') +
                  QString::number(arc2);
    while (p < end) {
        quint64 sub = 0;
        if (!readSub(sub))
            return false;
        oid += QLatin1Char('.') + QString::number(sub);
    }
    *out = oid;
    return true;
}

/* Raw v3 discovery/plaintext parse for messages the USM layer refuses:
 * net-snmp's snmp_parse refuses a noAuth discovery Report with an empty
 * user name before it parses the scoped PDU, leaving pdu->command zero.
 * The wire fields needed by discovery are plaintext in the v3 header and
 * scoped PDU, so read them directly. Encrypted authPriv responses are
 * not handled here; they require the seeded USM user through snmp_parse. */
bool ParseV3Raw(const QByteArray &datagram, Reply *out)
{
    const u_char *p = reinterpret_cast<const u_char *>(datagram.constData());
    const u_char *end = p + datagram.size();
    u_char tag = 0;
    const u_char *value = nullptr;
    size_t len = 0;

    if (!ReadBerTlv(p, end, tag, value, len) || tag != 0x30)
        return false;
    p = value;
    end = value + len;

    quint64 version = 0;
    if (!ReadBerInteger(p, end, 0x02, version) || version != 3)
        return false;

    // msgGlobalData: msgID, msgMaxSize, msgFlags, msgSecurityModel
    if (!ReadBerTlv(p, end, tag, value, len) || tag != 0x30)
        return false;
    {
        const u_char *g = value;
        const u_char *gEnd = value + len;
        quint64 msgid = 0;
        quint64 ignored = 0;
        if (!ReadBerInteger(g, gEnd, 0x02, msgid))
            return false;
        if (!ReadBerInteger(g, gEnd, 0x02, ignored))
            return false;
        if (!ReadBerTlv(g, gEnd, tag, value, len) || tag != 0x04)
            return false;
        if (!ReadBerInteger(g, gEnd, 0x02, ignored))
            return false;
        out->messageId = quint32(msgid);
    }

    // msgSecurityParameters: authoritative engine identity and time
    if (!ReadBerTlv(p, end, tag, value, len) || tag != 0x04)
        return false;
    {
        const u_char *sp = value;
        const u_char *spEnd = value + len;
        if (!ReadBerTlv(sp, spEnd, tag, value, len) || tag != 0x30)
            return false;
        const u_char *q = value;
        const u_char *qEnd = value + len;
        if (!ReadBerTlv(q, qEnd, tag, value, len) || tag != 0x04)
            return false;
        out->engineId = QByteArray(reinterpret_cast<const char *>(value),
                                   int(len));
        quint64 boots = 0;
        quint64 time = 0;
        if (!ReadBerInteger(q, qEnd, 0x02, boots) ||
            !ReadBerInteger(q, qEnd, 0x02, time))
            return false;
        out->engineBoots = quint32(boots);
        out->engineTime = quint32(time);
    }

    // scopedPduData: only plaintext scoped PDUs can be read raw
    if (!ReadBerTlv(p, end, tag, value, len) || tag != 0x30)
        return false;
    {
        const u_char *sc = value;
        const u_char *scEnd = value + len;
        if (!ReadBerTlv(sc, scEnd, tag, value, len) || tag != 0x04)
            return false;
        if (!ReadBerTlv(sc, scEnd, tag, value, len) || tag != 0x04)
            return false;
        if (!ReadBerTlv(sc, scEnd, tag, value, len))
            return false;
        if (tag != 0xa8 && tag != 0xa2)
            return false;
        out->report = (tag == 0xa8);
        const u_char *pdu = value;
        const u_char *pduEnd = value + len;
        quint64 reqid = 0;
        quint64 errstat = 0;
        quint64 errindex = 0;
        if (!ReadBerInteger(pdu, pduEnd, 0x02, reqid) ||
            !ReadBerInteger(pdu, pduEnd, 0x02, errstat) ||
            !ReadBerInteger(pdu, pduEnd, 0x02, errindex))
            return false;
        out->requestId = qint32(reqid);
        out->errorStatus = qint64(errstat);
        if (!ReadBerTlv(pdu, pduEnd, tag, value, len) || tag != 0x30)
            return false;
        const u_char *vl = value;
        const u_char *vlEnd = value + len;
        while (vl < vlEnd) {
            if (!ReadBerTlv(vl, vlEnd, tag, value, len) || tag != 0x30)
                break;
            const u_char *vb = value;
            const u_char *vbEnd = value + len;
            if (!ReadBerTlv(vb, vbEnd, tag, value, len) || tag != 0x06)
                break;
            SnmpB::EngineVb parsed;
            if (!DecodeOidValue(value, len, &parsed.oid))
                break;
            if (out->report && out->reportOid.isEmpty())
                out->reportOid = parsed.oid;
            if (!out->report) {
                if (!ReadBerTlv(vb, vbEnd, tag, value, len))
                    break;
                parsed.syntax = tag;
                if (tag == 0x04) {
                    parsed.bytes = QByteArray(
                        reinterpret_cast<const char *>(value), int(len));
                    parsed.printable = QString::fromUtf8(parsed.bytes);
                } else if (tag == 0x43) {
                    quint64 ticks = 0;
                    for (size_t i = 0; i < len && i < 5; ++i)
                        ticks = (ticks << 8) | value[i];
                    parsed.unsignedValue = ticks;
                    parsed.printable = QString::number(ticks);
                }
                out->vbs.push_back(std::move(parsed));
            }
            if (out->report)
                break;
        }
    }
    out->version = 3;
    return true;
}

}  // namespace

bool BuildMessage(const Probe &probe, qint32 reqid, QByteArray *out)
{
    if (!out || reqid <= 0 || reqid > kMaxProbeRequestId)
        return false;
    if (probe.version == 3 && !probe.probeOnly && probe.engineId.isEmpty())
        return false;

    if (probe.version == 3 && probe.probeOnly)
    {
        // The byte array carries the id at fixed spots (see above).
        *out = QByteArray(reinterpret_cast<const char *>(kV3ProbeMessage),
                          int(sizeof(kV3ProbeMessage)));
        const quint16 low = quint16(reqid);
        out->data()[10] = char((low >> 8) & 0xff);
        out->data()[11] = char(low & 0xff);
        out->data()[50] = char((low >> 8) & 0xff);
        out->data()[51] = char(low & 0xff);
        return true;
    }

    // Everything else builds through the seam's own conversion (the
    // request shapes the adapter sends are the ones the scanner wants).
    SnmpB::EnginePdu request;
    request.type = SnmpB::EnginePduType::Get;
    request.requestId = reqid;
    static const char *const kInfoOids[] =
    {
        "1.3.6.1.2.1.1.1.0",   // sysDescr
        "1.3.6.1.2.1.1.3.0",   // sysUpTime
        "1.3.6.1.2.1.1.4.0",   // sysContact
        "1.3.6.1.2.1.1.5.0",   // sysName
        "1.3.6.1.2.1.1.6.0"    // sysLocation
    };
    for (const char *oid : kInfoOids)
    {
        SnmpB::EngineVb vb;
        vb.oid = QString::fromLatin1(oid);
        request.vbs.push_back(std::move(vb));
    }

    netsnmp_session config;
    snmp_sess_init(&config);
    SessionFieldGuard guard{&config};
    config.version = WireVersion(probe.version);
    if (probe.version == 3)
    {
        config.securityModel = SNMP_SEC_MODEL_USM;
        const QByteArray name = probe.secName.toUtf8();
        config.securityName = reinterpret_cast<char *>(
            netsnmp_memdup_nt(name.constData(), size_t(name.size()),
                              nullptr));
        config.securityNameLen = int(name.size());
        const QByteArray contextName = probe.contextName.toUtf8();
        config.contextName = reinterpret_cast<char *>(
            netsnmp_memdup_nt(contextName.constData(),
                              size_t(contextName.size()), nullptr));
        config.contextNameLen = size_t(contextName.size());
        config.securityLevel =
            probe.secLevel >= 2 ? SNMP_SEC_LEVEL_AUTHPRIV
            : probe.secLevel == 1 ? SNMP_SEC_LEVEL_AUTHNOPRIV
                                  : SNMP_SEC_LEVEL_NOAUTH;
        if (!probe.engineId.isEmpty())
        {
            // The remembered identity rides the request, and the store's
            // users seed against it: the build localizes the keys for
            // exactly this agent (the same per-identity seeding the
            // stage-5b receiver path does).
            config.securityEngineID = reinterpret_cast<u_char *>(
                netsnmp_memdup_nt(probe.engineId.constData(),
                                  size_t(probe.engineId.size()), nullptr));
            config.securityEngineIDLen = int(probe.engineId.size());
            config.flags |= SNMP_FLAGS_DONT_PROBE;
            const SnmpB::EngineUsmUser *selected = nullptr;
            for (const SnmpB::EngineUsmUser &user : probe.users)
                if (user.name == probe.secName)
                {
                    selected = &user;
                    break;
                }
            if (probe.secLevel > 0 && !selected)
                return false;
            if (selected && !SnmpB::FillSessionUsmKeys(&config, *selected))
                return false;
            // FillSessionUsmKeys writes the user's auth/priv level; the
            // profile's security level still decides what the request asks.
            config.securityLevel =
                probe.secLevel >= 2 ? SNMP_SEC_LEVEL_AUTHPRIV
                : probe.secLevel == 1 ? SNMP_SEC_LEVEL_AUTHNOPRIV
                                      : SNMP_SEC_LEVEL_NOAUTH;
            for (const SnmpB::EngineUsmUser &user : probe.users)
                if (SnmpB::SeedUsmUserFor(user, probe.engineId,
                                          probe.engineBoots,
                                          probe.engineTime))
                {
                    const QString seededKey = probe.engineId.toHex() +
                        QLatin1Char(':') + user.name;
                    if (!g_seeded.contains(seededKey))
                        g_seeded.append(seededKey);
                }
            // RFC 3414 section 4: an authenticated request starts with the
            // learned authoritative engine time; the USM layer reads it
            // from the LCD via this id.
            set_enginetime(reinterpret_cast<const u_char *>(
                               probe.engineId.constData()),
                           u_int(probe.engineId.size()),
                           probe.engineBoots, probe.engineTime, TRUE);
        }
        // The profile field holds hex text (AgentProfile::SetContextEngineID);
        // decode it to the octets that go on the wire. Empty means the
        // default context of the discovered engine itself.
        QByteArray context =
            QByteArray::fromHex(probe.contextEngineIdText.trimmed().toLatin1());
        if (context.isEmpty() && !probe.engineId.isEmpty())
            context = probe.engineId;
        request.contextEngineId = context;
        request.contextName = probe.contextName;
    }
    else
    {
        const QByteArray community = probe.community.toUtf8();
        config.community = reinterpret_cast<u_char *>(
            netsnmp_memdup_nt(community.constData(),
                              size_t(community.size()), nullptr));
        config.community_len = size_t(community.size());
    }

    netsnmp_pdu *pdu = SnmpB::BuildRequestPdu(request);
    if (!pdu)
        return false;
    // The direct build reads the PDU's own version field (the adapter's
    // measured rule; snmp_pdu_create leaves it at -1).
    pdu->version = config.version;
    if (probe.version == 3)
        pdu->msgid = qint64(V3MessageIdForRequest(reqid));
    for (const SnmpB::EngineVb &vb : request.vbs)
    {
        QString error;
        if (!SnmpB::AddEngineVb(pdu, vb, &error))
        {
            snmp_free_pdu(pdu);
            return false;
        }
    }

    // The reverse-encode convention: the message lands at the buffer's
    // end, *offset carries its length (the responder wire's read).
    u_char *packet = static_cast<u_char *>(calloc(1, kPacketBufferSize));
    size_t packet_len = kPacketBufferSize;
    size_t offset = 0;
    if (!packet || snmp_build(&packet, &packet_len, &offset, &config,
                              pdu) != SNMPERR_SUCCESS)
    {
        free(packet);
        snmp_free_pdu(pdu);
        return false;
    }
    *out = QByteArray(
        reinterpret_cast<const char *>(packet) +
            (kPacketBufferSize - offset),
        int(offset));
    free(packet);
    snmp_free_pdu(pdu);
    return true;
}

bool ParseReply(const QByteArray &datagram, Reply *out)
{
    if (!out)
        return false;
    *out = Reply();
    if (datagram.isEmpty())
        return false;

    QByteArray rawEngineId;
    quint32 rawBoots = 0;
    quint32 rawTime = 0;
    const bool rawV3 = ParseV3Security(datagram, &rawEngineId, &rawBoots,
                                       &rawTime);

    // The parse is session-independent (the responder wire's measured
    // rule): a default-version session accepts every wire version, and
    // the USM paths read what they need from the message itself.
    netsnmp_session parse_session;
    snmp_sess_init(&parse_session);
    parse_session.version = SNMP_DEFAULT_VERSION;
    netsnmp_pdu *pdu = snmp_pdu_create(0);
    if (!pdu)
        return false;
    const int parsed = snmp_parse(
        nullptr, &parse_session, pdu,
        reinterpret_cast<u_char *>(const_cast<char *>(datagram.constData())),
        size_t(datagram.size()));

    if (parsed != SNMPERR_SUCCESS)
    {
        // net-snmp's USM refuses a noAuth discovery Report (empty user)
        // before parsing its scoped PDU; read the plaintext fields directly.
        if (ParseV3Raw(datagram, out)) {
            snmp_free_pdu(pdu);
            return true;
        }
        // A v3 message the USM refused still names its sender and may have
        // had its scoped Report PDU parsed (snmpv3_parse does that on the
        // error path). Only a Report is a discovery answer; never accept a
        // Request/Response from the error path.
        if (pdu->version == SNMP_VERSION_3 &&
            pdu->command == SNMP_MSG_REPORT && rawV3 &&
            !rawEngineId.isEmpty())
        {
            out->version = 3;
            out->report = true;
            out->engineId = rawEngineId;
            out->engineBoots = rawBoots;
            out->engineTime = rawTime;
            out->requestId = qint32(pdu->reqid);
            out->messageId = quint32(pdu->msgid);
            out->errorStatus = qint64(pdu->errstat);
            out->reportOid = FirstVarbindOid(pdu);
            snmp_free_pdu(pdu);
            return true;
        }
        snmp_free_pdu(pdu);
        return false;
    }

    int wireVersion = 0;
    if (pdu->version == SNMP_VERSION_1)
        wireVersion = 1;
    else if (pdu->version == SNMP_VERSION_2c)
        wireVersion = 2;
    else if (pdu->version == SNMP_VERSION_3)
        wireVersion = 3;
    if (wireVersion == 0)
    {
        snmp_free_pdu(pdu);
        return false;
    }

    out->version = wireVersion;
    out->requestId = qint32(pdu->reqid);
    out->messageId = quint32(pdu->msgid);
    out->errorStatus = qint64(pdu->errstat);

    if (wireVersion == 3)
    {
        if (pdu->command != SNMP_MSG_RESPONSE &&
            pdu->command != SNMP_MSG_REPORT)
        {
            snmp_free_pdu(pdu);
            return false;
        }
        out->report = (pdu->command == SNMP_MSG_REPORT);
        if (pdu->securityEngineID && pdu->securityEngineIDLen > 0)
            out->engineId = QByteArray(
                reinterpret_cast<const char *>(pdu->securityEngineID),
                int(pdu->securityEngineIDLen));
        if (out->engineId.isEmpty())
            out->engineId = rawEngineId;
        if (rawV3)
        {
            out->engineBoots = rawBoots;
            out->engineTime = rawTime;
        }
        if (out->report)
        {
            out->reportOid = FirstVarbindOid(pdu);
            snmp_free_pdu(pdu);
            return true;
        }
    }
    else if (pdu->command != SNMP_MSG_RESPONSE)
    {
        snmp_free_pdu(pdu);
        return false;
    }

    for (netsnmp_variable_list *vp = pdu->variables; vp;
         vp = vp->next_variable)
    {
        SnmpB::EngineVb vb;
        SnmpB::ToEngineVb(vp, &vb);
        out->vbs.push_back(std::move(vb));
    }
    snmp_free_pdu(pdu);
    return true;
}

void ForgetSeededUsers()
{
    // Remove the per-identity users by their remembered keys; the
    // library's list for OUR identity is not touched.
    for (const QString &key : g_seeded)
    {
        const int cut = key.indexOf(QLatin1Char(':'));
        const QByteArray id = QByteArray::fromHex(
            key.left(cut).toLatin1());
        const QString name = key.mid(cut + 1);
        struct usmUser *user =
            usm_get_user(reinterpret_cast<const u_char *>(id.constData()),
                         size_t(id.size()), name.toUtf8().constData());
        if (user)
        {
            usm_remove_user(user);
            usm_free_user(user);
        }
    }
    g_seeded.clear();
}

}  // namespace DiscoveryWire
