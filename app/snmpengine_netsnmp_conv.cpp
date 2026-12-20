// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "snmpengine_netsnmp_conv.h"

#include "netsnmp_runtime.h"

#include <QObject>

#include <net-snmp/library/snmpusm.h>
#include <net-snmp/library/keytools.h>
#include <net-snmp/library/transform_oids.h>
#include <net-snmp/library/snmpv3.h>
#include <net-snmp/library/lcd_time.h>
#include <net-snmp/library/tools.h>
#include <net-snmp/varbind_api.h>

namespace SnmpB {

namespace {

// The shared RFC 2578 tags (the seam's neutral values).
constexpr int kSyntaxInt = 0x02;
constexpr int kSyntaxOctets = 0x04;
constexpr int kSyntaxOid = 0x06;
constexpr int kSyntaxIpAddress = 0x40;
constexpr int kSyntaxCounter = 0x41;
constexpr int kSyntaxGauge = 0x42;
constexpr int kSyntaxTimeTicks = 0x43;
constexpr int kSyntaxCounter64 = 0x46;
constexpr int kSyntaxUinteger = 0x47;

// The wire command for each neutral request type.
int CommandFor(SnmpB::EnginePduType type)
{
    switch (type)
    {
    case SnmpB::EnginePduType::Get:      return SNMP_MSG_GET;
    case SnmpB::EnginePduType::GetNext:  return SNMP_MSG_GETNEXT;
    case SnmpB::EnginePduType::GetBulk:  return SNMP_MSG_GETBULK;
    case SnmpB::EnginePduType::Set:      return SNMP_MSG_SET;
    case SnmpB::EnginePduType::Response: return SNMP_MSG_RESPONSE;
    case SnmpB::EnginePduType::Trap:     return SNMP_MSG_TRAP2;
    case SnmpB::EnginePduType::V1Trap:   return SNMP_MSG_TRAP;
    case SnmpB::EnginePduType::Inform:   return SNMP_MSG_INFORM;
    case SnmpB::EnginePduType::Report:   return SNMP_MSG_REPORT;
    }
    return 0;
}

SnmpB::EnginePduType TypeFor(int command)
{
    switch (command)
    {
    case SNMP_MSG_GET:      return SnmpB::EnginePduType::Get;
    case SNMP_MSG_GETNEXT:  return SnmpB::EnginePduType::GetNext;
    case SNMP_MSG_GETBULK:  return SnmpB::EnginePduType::GetBulk;
    case SNMP_MSG_SET:      return SnmpB::EnginePduType::Set;
    case SNMP_MSG_RESPONSE: return SnmpB::EnginePduType::Response;
    case SNMP_MSG_TRAP:     return SnmpB::EnginePduType::V1Trap;
    case SNMP_MSG_TRAP2:    return SnmpB::EnginePduType::Trap;
    case SNMP_MSG_INFORM:   return SnmpB::EnginePduType::Inform;
    case SNMP_MSG_REPORT:   return SnmpB::EnginePduType::Report;
    }
    return SnmpB::EnginePduType::Get;
}

// The snmp++ conv's printable forms, mirrored: printable ASCII octets
// as-is, anything else as hex; numbers as numbers; OIDs dotted.
QString PrintableOctets(const u_char *data, size_t len)
{
    QByteArray bytes(reinterpret_cast<const char *>(data), int(len));
    for (unsigned char ch : bytes)
        if (ch < 0x20 || ch > 0x7e)
            return QString::fromLatin1(bytes.toHex());
    return QString::fromLatin1(bytes);
}

QString PrintableNumber(quint64 value)
{
    return QString::number(value);
}

}  // namespace

void ToEngineVb(const netsnmp_variable_list *vp, EngineVb *out)
{
    out->oid = NetSnmpRuntime::DottedOid(vp->name, vp->name_length);
    out->syntax = vp->type;

    switch (vp->type)
    {
    case ASN_INTEGER:
    {
        const long raw = *vp->val.integer;
        out->signedValue = raw;
        out->printable = QString::number(raw);
        break;
    }
    case ASN_COUNTER:
    case ASN_GAUGE:
    case ASN_TIMETICKS:
    case ASN_UINTEGER:
    {
        const unsigned long raw = *vp->val.integer;
        out->unsignedValue = raw;
        out->printable = PrintableNumber(raw);
        break;
    }
    case ASN_COUNTER64:
    {
        const quint64 raw =
            (quint64(vp->val.counter64->high) << 32) |
            quint64(vp->val.counter64->low);
        out->unsignedValue = raw;
        out->printable = PrintableNumber(raw);
        break;
    }
    case ASN_OCTET_STR:
    case ASN_OPAQUE:
    case ASN_IPADDRESS:
    case ASN_BIT_STR:
    {
        // The 5000-byte ceiling is deliberate and pinned by tst_vbview:
        // a varbind larger than it renders truncated rather than growing
        // an unbounded buffer. OPAQUE, IPADDRESS and BITS carry their
        // raw octets too: the row inspector's hex dump reads the same
        // field.
        const size_t len = qMin(vp->val_len, size_t(5000));
        out->bytes = QByteArray(
            reinterpret_cast<const char *>(vp->val.string), int(len));
        out->printable = PrintableOctets(vp->val.string, len);
        break;
    }
    case ASN_OBJECT_ID:
    {
        for (size_t i = 0; i < vp->val_len / sizeof(oid); i++)
            out->oidValue.append(quint32(vp->val.objid[i]));
        out->printable = NetSnmpRuntime::DottedOid(
            vp->val.objid, vp->val_len / sizeof(oid));
        break;
    }
    case ASN_NULL:
        break;   // a valueless varbind: the name alone
    case 0x80:   // noSuchObject
    case 0x81:   // noSuchInstance
    case 0x82:   // endOfMibView
        // noSuchInstance (0x81), noSuchObject (0x82), endOfMibView
        // (0x80..0x82): the rendering path decides; the printable
        // names it.
        out->printable =
            vp->type == 0x80 ? QStringLiteral("noSuchObject") :
            vp->type == 0x81 ? QStringLiteral("noSuchInstance") :
                               QStringLiteral("endOfMibView");
        break;
    default:
        // Anything unrecognized carries only the printable fallback.
        out->printable = QStringLiteral("(unknown syntax %1)").arg(vp->type);
        break;
    }
}

bool AddEngineVb(netsnmp_pdu *pdu, const EngineVb &vb, QString *error)
{
    const auto key = NetSnmpRuntime::ParseOid(vb.oid);
    if (key.isEmpty())
    {
        *error = QObject::tr("The varbind OID %1 is not numeric dotted "
                             "form.").arg(vb.oid);
        return false;
    }
    const QVector<unsigned long> arcs(key.cbegin(), key.cend());
    const size_t arc_count = size_t(arcs.size());

    // Explicit type and length through the varbind API: snmp_add_var
    // parses strings (stopping octets at NUL and running them through
    // DISPLAY-HINT and MIB ranges) and maps the unsigned syntaxes onto
    // the wrong tag.
    netsnmp_variable_list *added = nullptr;
    switch (vb.syntax)
    {
    case kSyntaxInt:
    {
        const long value = static_cast<long>(vb.signedValue);
        added = snmp_pdu_add_variable(pdu, arcs.constData(), arc_count,
                                      ASN_INTEGER, &value, sizeof(value));
        break;
    }
    case kSyntaxTimeTicks:
    case kSyntaxCounter:
    case kSyntaxGauge:
    case kSyntaxUinteger:
    {
        const u_char tag = vb.syntax == kSyntaxTimeTicks ? ASN_TIMETICKS
                         : vb.syntax == kSyntaxCounter ? ASN_COUNTER
                         : vb.syntax == kSyntaxGauge ? ASN_GAUGE
                                                     : ASN_UINTEGER;
        const quint32 value = quint32(vb.unsignedValue);
        added = snmp_pdu_add_variable(pdu, arcs.constData(), arc_count,
                                      tag, &value, sizeof(value));
        break;
    }
    case kSyntaxCounter64:
    {
        struct counter64 value;
        value.high = u_long(quint32(vb.unsignedValue >> 32));
        value.low = u_long(quint32(vb.unsignedValue & 0xffffffffULL));
        added = snmp_pdu_add_variable(pdu, arcs.constData(), arc_count,
                                      ASN_COUNTER64, &value,
                                      sizeof(value));
        break;
    }
    case kSyntaxOid:
    {
        QVector<oid> value;
        if (!vb.oidValue.isEmpty())
        {
            value.reserve(vb.oidValue.size());
            for (quint32 arc : vb.oidValue)
                value.append(oid(arc));
        }
        else
        {
            const auto parsed = NetSnmpRuntime::ParseOid(vb.printable);
            value.reserve(parsed.size());
            for (unsigned long arc : parsed)
                value.append(oid(arc));
        }
        if (value.isEmpty())
        {
            *error = QObject::tr("The varbind %1 does not carry a numeric "
                                 "OID value.").arg(vb.oid);
            return false;
        }
        added = snmp_pdu_add_variable(
            pdu, arcs.constData(), arc_count, ASN_OBJECT_ID,
            value.constData(), size_t(value.size()) * sizeof(oid));
        break;
    }
    case kSyntaxOctets:
        added = snmp_pdu_add_variable(pdu, arcs.constData(), arc_count,
                                      ASN_OCTET_STR, vb.bytes.constData(),
                                      size_t(vb.bytes.size()));
        break;
    case kSyntaxIpAddress:
        if (vb.bytes.size() != 4)
        {
            *error = QObject::tr("The IP address varbind %1 does not "
                                 "carry four octets.").arg(vb.oid);
            return false;
        }
        added = snmp_pdu_add_variable(pdu, arcs.constData(), arc_count,
                                      ASN_IPADDRESS, vb.bytes.constData(),
                                      4);
        break;
    default:
    {
        // The GET family's valueless varbinds ride the wire as Null;
        // 0x05 Null, 0x80 noSuchObject, 0x81 noSuchInstance and 0x82
        // endOfMibView are empty varbinds of their own tag.
        const u_char tag = vb.syntax == 0 ? ASN_NULL : u_char(vb.syntax);
        added = snmp_pdu_add_variable(pdu, arcs.constData(), arc_count,
                                      tag, nullptr, 0);
        break;
    }
    }
    if (!added)
    {
        *error = QObject::tr("The varbind %1 cannot be encoded.")
                     .arg(vb.oid);
        return false;
    }
    return true;
}

netsnmp_pdu *BuildRequestPdu(const EnginePdu &request)
{
    const int command = CommandFor(request.type);
    if (command == 0)
        return nullptr;
    netsnmp_pdu *pdu = snmp_pdu_create(command);
    if (!pdu)
        return nullptr;
    if (request.type == SnmpB::EnginePduType::GetBulk)
    {
        // The repeat counts ride in the error fields (RFC 3416 s2).
        pdu->errstat = request.nonrepeaters;
        pdu->errindex = request.maxrepetitions;
    }
    if (!request.contextEngineId.isEmpty())
    {
        pdu->contextEngineID = reinterpret_cast<u_char *>(
            netsnmp_memdup_nt(request.contextEngineId.constData(),
                              size_t(request.contextEngineId.size()),
                              nullptr));
        pdu->contextEngineIDLen = request.contextEngineId.size();
    }
    if (!request.contextName.isEmpty())
    {
        const QByteArray name = request.contextName.toUtf8();
        pdu->contextName = static_cast<char *>(
            netsnmp_memdup_nt(name.constData(), size_t(name.size()),
                              nullptr));
        pdu->contextNameLen = size_t(name.size());
    }
    // The library does not stamp request ids (only traps get a bogus
    // one): a caller's zero default must become a unique id here, or
    // the reply's echo never matches the pending request (the test
    // caught exactly that).
    pdu->reqid = request.requestId != 0
                     ? request.requestId
                     : snmp_get_next_reqid();
    return pdu;
}

void ToEnginePdu(const netsnmp_pdu &pdu, EnginePdu *out)
{
    out->type = TypeFor(pdu.command);
    out->errorStatus = int(pdu.errstat);
    out->errorIndex = int(pdu.errindex);
    if (pdu.command == SNMP_MSG_GETBULK)
    {
        out->nonrepeaters = int(pdu.errstat);
        out->maxrepetitions = int(pdu.errindex);
    }
    if (pdu.contextEngineID)
        out->contextEngineId = QByteArray(
            reinterpret_cast<const char *>(pdu.contextEngineID),
            int(pdu.contextEngineIDLen));
    if (pdu.contextName)
        out->contextName = QString::fromLatin1(
            pdu.contextName, int(pdu.contextNameLen));
    out->requestId = pdu.reqid;
    out->messageId = pdu.msgid;

    for (netsnmp_variable_list *vp = pdu.variables; vp;
         vp = vp->next_variable)
    {
        EngineVb vb;
        ToEngineVb(vp, &vb);
        out->vbs.push_back(std::move(vb));
    }
}

namespace {

/* The protocol ints mapped to net-snmp's protocol OIDs, the Ku's
 * derived (the privacy key with the AUTH protocol's hash, RFC 3414
 * A.2), the security level from the protocol pair, and the given
 * engine identity - everything usm_create_user_from_session reads.
 * False with the session cleaned up when the profile cannot be
 * honored. */
bool FillUsmSessionFields(const EngineUsmUser &user,
                          const u_char *engineId, size_t engineIdLen,
                          netsnmp_session *seed)
{
    // The profile's protocol ints as net-snmp's protocol OIDs
    // (transform_oids.h). usmAES128PrivProtocol is a pointer in the
    // header ("backwards compat") - OID_LENGTH of it is 2, not 10, and
    // the priv-protocol lookup fails on the shortened OID (spike S6),
    // so AES-128 reads through usmAESPrivProtocol. 3DES and IDEA have
    // no net-snmp algorithm and yield nullptr: the seed skips such a
    // user with a warning.
    const oid *auth = nullptr;
    size_t auth_len = 0;
    switch (user.authProto)
    {
    case 1:  auth = usmHMACMD5AuthProtocol;
             auth_len = OID_LENGTH(usmHMACMD5AuthProtocol); break;
    case 2:  auth = usmHMACSHA1AuthProtocol;
             auth_len = OID_LENGTH(usmHMACSHA1AuthProtocol); break;
    case 3:  auth = usmHMAC128SHA224AuthProtocol;
             auth_len = OID_LENGTH(usmHMAC128SHA224AuthProtocol); break;
    case 4:  auth = usmHMAC192SHA256AuthProtocol;
             auth_len = OID_LENGTH(usmHMAC192SHA256AuthProtocol); break;
    case 5:  auth = usmHMAC256SHA384AuthProtocol;
             auth_len = OID_LENGTH(usmHMAC256SHA384AuthProtocol); break;
    case 6:  auth = usmHMAC384SHA512AuthProtocol;
             auth_len = OID_LENGTH(usmHMAC384SHA512AuthProtocol); break;
    default: break;
    }
    const oid *priv = nullptr;
    size_t priv_len = 0;
    switch (user.privProto)
    {
    case 1:  priv = usmDESPrivProtocol;
             priv_len = OID_LENGTH(usmDESPrivProtocol); break;
    // 3DES: removed from net-snmp (absent from transform_oids.h); the
    // seed skips such a profile with a warning, like IDEA.
    case 4:  priv = usmAESPrivProtocol;
             priv_len = OID_LENGTH(usmAESPrivProtocol); break;
    // AES-192/256 ride the Blumenthal draft OIDs: distribution builds
    // declare them (net-snmp-config adds the define), the upstream
    // default build does not. Guarded with the library's own macro, the
    // profiles degrade to "cannot be honored" exactly where the library
    // beneath could not honor them either.
#ifdef NETSNMP_DRAFT_BLUMENTHAL_AES_04
    case 5:  priv = usmAES192PrivProtocol;
             priv_len = OID_LENGTH(usmAES192PrivProtocol); break;
    case 6:  priv = usmAES256PrivProtocol;
             priv_len = OID_LENGTH(usmAES256PrivProtocol); break;
#endif
    default: break;
    }

    if (user.name.trimmed().isEmpty())
        return false;
    if (user.privProto != 0 && (user.authProto == 0 || !auth || !priv))
        return false;   // RFC 3414: privacy rides on authentication
    if (user.authProto != 0 && !auth)
        return false;
    if (user.privProto != 0 && !priv)
        return false;

    // The user binds to the given engine identity: the library's
    // create-from-session refuses a session with no engine ID (a
    // silent no-op, spike S6), and net-snmp has no name-only wildcard -
    // engine users bind per engine.
    snmp_sess_init(seed);
    seed->version = SNMP_VERSION_3;
    seed->securityEngineID = reinterpret_cast<u_char *>(
        netsnmp_memdup_nt(engineId, engineIdLen, nullptr));
    seed->securityEngineIDLen = int(engineIdLen);
    const QByteArray name = user.name.toUtf8();
    seed->securityName = reinterpret_cast<char *>(
        netsnmp_memdup_nt(name.constData(), size_t(name.size()), nullptr));
    seed->securityNameLen = int(name.size());
    seed->securityModel = SNMP_SEC_MODEL_USM;
    seed->securityLevel = user.privProto != 0 ? SNMP_SEC_LEVEL_AUTHPRIV
                         : user.authProto != 0 ? SNMP_SEC_LEVEL_AUTHNOPRIV
                                               : SNMP_SEC_LEVEL_NOAUTH;
    if (auth)
    {
        seed->securityAuthProto = static_cast<oid *>(
            netsnmp_memdup_nt(auth, auth_len * sizeof(oid), nullptr));
        seed->securityAuthProtoLen = int(auth_len);
        const QByteArray pass = user.authPass.toUtf8();
        seed->securityAuthKeyLen = USM_AUTH_KU_LEN;
        if (generate_Ku(seed->securityAuthProto, static_cast<u_int>(seed->securityAuthProtoLen),
                        reinterpret_cast<const u_char *>(pass.constData()),
                        static_cast<u_int>(pass.size()), seed->securityAuthKey,
                        &seed->securityAuthKeyLen) != SNMPERR_SUCCESS)
        {
            free(seed->securityEngineID);
            free(seed->securityName);
            free(seed->securityAuthProto);
            return false;
        }
    }
    else
    {
        // usm_create_user_from_session() always copies the protocol OIDs
        // and extends the privacy key; a NULL auth OID would leave the
        // user without the library's canonical noAuth marker.
        seed->securityAuthProto = static_cast<oid *>(
            netsnmp_memdup_nt(usmNoAuthProtocol,
                              OID_LENGTH(usmNoAuthProtocol) * sizeof(oid),
                              nullptr));
        seed->securityAuthProtoLen = int(OID_LENGTH(usmNoAuthProtocol));
    }
    if (priv)
    {
        seed->securityPrivProto = static_cast<oid *>(
            netsnmp_memdup_nt(priv, priv_len * sizeof(oid), nullptr));
        seed->securityPrivProtoLen = int(priv_len);
        const QByteArray pass = user.privPass.toUtf8();
        seed->securityPrivKeyLen = USM_PRIV_KU_LEN;
        // The AUTH protocol's hash derives the privacy key (RFC 3414
        // A.2, spike S6's measured recipe).
        if (generate_Ku(seed->securityAuthProto, static_cast<u_int>(seed->securityAuthProtoLen),
                        reinterpret_cast<const u_char *>(pass.constData()),
                        static_cast<u_int>(pass.size()), seed->securityPrivKey,
                        &seed->securityPrivKeyLen) != SNMPERR_SUCCESS)
        {
            free(seed->securityEngineID);
            free(seed->securityName);
            free(seed->securityAuthProto);
            free(seed->securityPrivProto);
            return false;
        }
    }
    else
    {
        // usm_create_user_from_session() calls usm_extend_user_kul() even
        // with no privacy configured; its privacy-protocol lookup fails on
        // a NULL OID (AuthNoPriv profiles could not be seeded). The
        // canonical noPriv OID makes the extension a no-op (length 0).
        seed->securityPrivProto = static_cast<oid *>(
            netsnmp_memdup_nt(usmNoPrivProtocol,
                              OID_LENGTH(usmNoPrivProtocol) * sizeof(oid),
                              nullptr));
        seed->securityPrivProtoLen = int(OID_LENGTH(usmNoPrivProtocol));
    }
    return true;
}

/* The field fill plus the table create: the seed's scratch is freed
 * here, the created user owns copies. */
bool SeedUsmSession(const EngineUsmUser &user, const u_char *engineId,
                    size_t engineIdLen)
{
    netsnmp_session seed;
    if (!FillUsmSessionFields(user, engineId, engineIdLen, &seed))
        return false;
    const int rc = usm_create_user_from_session(&seed);
    free(seed.securityEngineID);
    free(seed.securityName);
    free(seed.securityAuthProto);
    free(seed.securityPrivProto);
    return rc == SNMPERR_SUCCESS;
}

}  // namespace

bool SeedUsmUser(const EngineUsmUser &user)
{
    // The receiver's contract: the users bind to THIS installation's
    // engine identity, which SetEngineIdentity installed.
    u_char localId[USM_MAX_ID_LENGTH];
    const size_t localLen = snmpv3_get_engineID(localId, sizeof(localId));
    if (localLen == 0)
        return false;
    return SeedUsmSession(user, localId, localLen);
}

bool SeedUsmUserFor(const EngineUsmUser &user, const QByteArray &engineId,
                    quint32 boots, quint32 time)
{
    // The agent-side contract (stage 5b): the users bind to the PEER's
    // engine identity, and the peer's boots/time land in the library's
    // LCD so the incoming time-window check has a record to compare.
    if (engineId.isEmpty() ||
        engineId.size() > USM_MAX_ID_LENGTH)
        return false;
    if (boots || time)
        set_enginetime(reinterpret_cast<const u_char *>(engineId.constData()),
                       static_cast<u_int>(engineId.size()), boots, time, TRUE);
    return SeedUsmSession(
        user, reinterpret_cast<const u_char *>(engineId.constData()),
        size_t(engineId.size()));
}

bool FillSessionUsmKeys(netsnmp_session *config, const EngineUsmUser &user)
{
    // The request side (stage 5b): the session carries the profile's
    // protocol OIDs and Ku's; the library's post-probe hook creates the
    // user from them against the target's engine identity. The filled
    // session's protocol allocations move to the caller's config; the
    // engine identity and name scratch dies here.
    u_char localId[USM_MAX_ID_LENGTH];
    const size_t localLen = snmpv3_get_engineID(localId, sizeof(localId));
    if (localLen == 0)
        return false;
    netsnmp_session seed;
    if (!FillUsmSessionFields(user, localId, localLen, &seed))
        return false;
    config->securityLevel = seed.securityLevel;
    config->securityAuthProto = seed.securityAuthProto;
    config->securityAuthProtoLen = seed.securityAuthProtoLen;
    memcpy(config->securityAuthKey, seed.securityAuthKey,
           seed.securityAuthKeyLen);
    config->securityAuthKeyLen = seed.securityAuthKeyLen;
    config->securityPrivProto = seed.securityPrivProto;
    config->securityPrivProtoLen = seed.securityPrivProtoLen;
    memcpy(config->securityPrivKey, seed.securityPrivKey,
           seed.securityPrivKeyLen);
    config->securityPrivKeyLen = seed.securityPrivKeyLen;
    free(seed.securityEngineID);
    free(seed.securityName);
    return true;
}

}  // namespace SnmpB
