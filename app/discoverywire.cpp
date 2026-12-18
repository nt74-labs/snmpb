// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The discovery scanner's wire half: implementation. See discoverywire.h.

#include "discoverywire.h"

#include "snmpengine_netsnmp_conv.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/tools.h>
#include <net-snmp/library/snmpusm.h>


namespace DiscoveryWire
{

namespace {
// SNMP_MAX_PACKET_LEN is 0x7fffffff: allocating that per probe asks the
// allocator for 2 GiB. A SNMP message is at most 65535 octets; 64 KiB is
// enough and safe under strict overcommit.
constexpr size_t kPacketBufferSize = 64 * 1024;

/* The v3 discovery probe, verbatim: a reportable no-user v3 GET. The
 * old scanner's byte array, kept as bytes on purpose - it is a fixed
 * wire artifact, not something to rebuild through a library whose USM
 * would want a session, a user and an LCD record first. The request id
 * is stamped at the marked offsets. */
static const unsigned char kV3ProbeMessage[] =
{
    0x30, 0x3a,
    0x02, 0x01, 0x03,             // Version: 3
    0x30, 0x0f,                   // global header length 15
    0x02, 0x03, 0x01, 0x00, 0x00, // message id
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
 * what ForgetSeededUsers removes. Only the discovery worker seeds
 * remote-identity users, so a single-threaded list is honest.
 * ponytail: the list is not locked against the GUI thread; a v3 scan
 * racing a seeded user edit in the profile dialog shares the library's
 * user-list exposure snmp++ had. */
QStringList g_seeded;

int WireVersion(int passVersion)
{
    return passVersion == 1 ? int(SNMP_VERSION_1)
         : passVersion == 2 ? int(SNMP_VERSION_2c)
                            : int(SNMP_VERSION_3);
}

}  // namespace

bool BuildMessage(const Probe &probe, qint32 reqid, QByteArray *out)
{
    if (probe.version == 3 && probe.probeOnly)
    {
        // The byte array carries the id at a fixed spot (see above).
        *out = QByteArray(reinterpret_cast<const char *>(kV3ProbeMessage),
                          int(sizeof(kV3ProbeMessage)));
        out->data()[50] = char(reqid >> 8);
        out->data()[51] = char(reqid & 0xFF);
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
    config.version = WireVersion(probe.version);
    if (probe.version == 3)
    {
        config.securityModel = SNMP_SEC_MODEL_USM;
        const QByteArray name = probe.secName.toUtf8();
        config.securityName = reinterpret_cast<char *>(
            netsnmp_memdup_nt(name.constData(), size_t(name.size()),
                              nullptr));
        config.securityNameLen = int(name.size());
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
            for (const SnmpB::EngineUsmUser &user : probe.users)
                if (SnmpB::SeedUsmUserFor(user, probe.engineId, 0, 0))
                {
                    const QString seededKey = probe.engineId.toHex() +
                        QLatin1Char(':') + user.name;
                    if (!g_seeded.contains(seededKey))
                        g_seeded.append(seededKey);
                }
        }
        request.contextEngineId = probe.contextEngineIdText.toUtf8();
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
    // The parse is session-independent (the responder wire's measured
    // rule): a default-version session accepts every wire version, and
    // the USM paths read what they need from the message itself.
    netsnmp_session parse_session;
    snmp_sess_init(&parse_session);
    parse_session.version = SNMP_DEFAULT_VERSION;
    netsnmp_pdu *pdu = snmp_pdu_create(0);
    const int parsed = snmp_parse(
        nullptr, &parse_session, pdu,
        reinterpret_cast<u_char *>(const_cast<char *>(datagram.constData())),
        size_t(datagram.size()));
    if (parsed != SNMPERR_SUCCESS)
    {
        // A v3 message the USM refused still names its sender: the
        // header parse fills the identity before USM says no, and that
        // identity is the whole discovery answer for a probe.
        if (pdu->version == SNMP_VERSION_3 && pdu->securityEngineID &&
            pdu->securityEngineIDLen > 0)
        {
            out->version = 3;
            out->report = true;
            out->engineId = QByteArray(
                reinterpret_cast<const char *>(pdu->securityEngineID),
                int(pdu->securityEngineIDLen));
            snmp_free_pdu(pdu);
            return true;
        }
        snmp_free_pdu(pdu);
        return false;
    }

    out->version = pdu->version == SNMP_VERSION_1 ? 1
                 : pdu->version == SNMP_VERSION_2c ? 2 : 3;
    out->report = pdu->command == SNMP_MSG_REPORT;
    if (pdu->securityEngineID && pdu->securityEngineIDLen > 0)
        out->engineId = QByteArray(
            reinterpret_cast<const char *>(pdu->securityEngineID),
            int(pdu->securityEngineIDLen));
    if (!out->report)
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
            usm_remove_user(user);
    }
    g_seeded.clear();
}

}  // namespace DiscoveryWire
