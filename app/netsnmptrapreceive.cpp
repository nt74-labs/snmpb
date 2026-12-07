// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "netsnmptrapreceive.h"

#include <QTimer>
#include <cerrno>
#include <cstring>

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmpusm.h>
#include <net-snmp/library/snmpv3.h>
#include <net-snmp/library/keytools.h>
#include <net-snmp/library/transform_oids.h>
#include <net-snmp/library/callback.h>
#include <net-snmp/library/snmp_alarm.h>
#include <net-snmp/library/snmp_transport.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/tools.h>
#include <net-snmp/library/default_store.h>

#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>

#include "netsnmp_runtime.h"

namespace SnmpB
{
namespace
{

/* The dotted-numeric form of an OID, always: snprint_objid resolves
 * through the MIB name space and prints "iso.3.6..." when no module
 * names the first arc, and the seam's OIDs are numeric dotted strings
 * everywhere else (the snmp++ conv prints them the same way). */
QString DottedOid(const oid *values, size_t length)
{
    QString out;
    for (size_t i = 0; i < length; i++)
    {
        if (i)
            out += QLatin1Char('.');
        out += QString::number(static_cast<quint32>(values[i]));
    }
    return out;
}

/* One net-snmp varbind as the seam's neutral varbind. The neutral
 * syntax space is the RFC 2578 tag, which is numerically identical to
 * net-snmp's ASN_* constants, so the type passes through unchanged -
 * the same trick the snmp++ conv file relies on. */
void ToEngineVb(const netsnmp_variable_list *var, EngineVb *out)
{
    out->oid = DottedOid(var->name, var->name_length);
    out->syntax = var->type;

    switch (var->type)
    {
    case ASN_INTEGER:
        out->signedValue = *var->val.integer;
        break;
    case ASN_UINTEGER:
    case ASN_COUNTER:
    case ASN_GAUGE:
    case ASN_TIMETICKS:
        // The library stores the 32-bit application types in the same
        // integer slot.
        out->unsignedValue =
            static_cast<quint64>(static_cast<unsigned long>(*var->val.integer));
        break;
    case ASN_COUNTER64:
        out->unsignedValue =
            (static_cast<quint64>(var->val.counter64->high) << 32) |
            var->val.counter64->low;
        break;
    case ASN_OCTET_STR:
    case ASN_OPAQUE:
    case ASN_IPADDRESS:
        // The 5000-byte ceiling is deliberate and pinned by tst_vbview:
        // a varbind larger than it renders truncated rather than growing
        // an unbounded buffer. IPADDR carries its raw octets too: the row
        // inspector's hex dump reads the same field.
        out->bytes = QByteArray(reinterpret_cast<const char *>(var->val.string),
                                static_cast<int>(qMin< size_t >(var->val_len,
                                                               5000)));
        break;
    case ASN_OBJECT_ID:
        for (size_t i = 0; i < var->val_len / sizeof(oid); i++)
            out->oidValue.append(static_cast<quint32>(var->val.objid[i]));
        out->printable = DottedOid(var->val.objid, var->val_len / sizeof(oid));
        return;   // the printable below would resolve names
    default:
        // BITS-as-octets and the exception codes carry only the
        // printable form; the rendering path decides.
        break;
    }

    char buf[1024];
    snprint_value(buf, sizeof(buf), var->name, var->name_length, var);
    out->printable = QString::fromLatin1(buf);
}

/* The effective source of a notification: the sockaddr the datagram came
 * from, read out of the received pdu's transport_data (spike S5: the
 * listener transport's own data stays empty). */
void SourceFromPdu(const snmp_pdu &pdu, QString *address,
                   unsigned short *port)
{
    if (!pdu.transport_data ||
        static_cast<size_t>(pdu.transport_data_length) <
            sizeof(struct sockaddr_in))
        return;
    const struct sockaddr *sa =
        reinterpret_cast<const struct sockaddr *>(pdu.transport_data);
    char buf[INET6_ADDRSTRLEN] = {0};
    if (sa->sa_family == AF_INET6)
    {
        const auto *in6 = reinterpret_cast<const struct sockaddr_in6 *>(sa);
        inet_ntop(AF_INET6, &in6->sin6_addr, buf, sizeof(buf));
        *port = ntohs(in6->sin6_port);
    }
    else
    {
        const auto *in4 = reinterpret_cast<const struct sockaddr_in *>(sa);
        inet_ntop(AF_INET, &in4->sin_addr, buf, sizeof(buf));
        *port = ntohs(in4->sin_port);
    }
    *address = QString::fromLatin1(buf);
}

/* The v1 trap's snmpTrapOID derivation (RFC 2578 section 8): the six
 * generic traps are 1.3.6.1.6.3.1.1.5.N, an enterprise-specific one is
 * enterprise.0.specific. The sender's PresetFieldsFor is the same
 * mapping in the other direction. */
QString V1NotifyOid(long generic, long specific, const QString &enterprise)
{
    if (generic >= 0 && generic <= 5)
        return QStringLiteral("1.3.6.1.6.3.1.1.5.%1").arg(generic + 1);
    return QStringLiteral("%1.0.%2").arg(enterprise).arg(specific);
}


/* The USM profile store's protocol ints as net-snmp's protocol OIDs
 * (transform_oids.h). usmAES128PrivProtocol is a pointer in the header
 * ("backwards compat") - OID_LENGTH of it is 2, not 10, and the
 * priv-protocol lookup fails on the shortened OID (spike S6), so AES-128
 * reads through usmAESPrivProtocol. IDEA has no net-snmp algorithm and
 * yields nullptr: the seed skips such a user with a warning. */
const oid *AuthProtoOid(int proto, size_t *len)
{
    switch (proto)
    {
    case 1:  *len = OID_LENGTH(usmHMACMD5AuthProtocol);
             return usmHMACMD5AuthProtocol;
    case 2:  *len = OID_LENGTH(usmHMACSHA1AuthProtocol);
             return usmHMACSHA1AuthProtocol;
    case 3:  *len = OID_LENGTH(usmHMAC128SHA224AuthProtocol);
             return usmHMAC128SHA224AuthProtocol;
    case 4:  *len = OID_LENGTH(usmHMAC192SHA256AuthProtocol);
             return usmHMAC192SHA256AuthProtocol;
    case 5:  *len = OID_LENGTH(usmHMAC256SHA384AuthProtocol);
             return usmHMAC256SHA384AuthProtocol;
    case 6:  *len = OID_LENGTH(usmHMAC384SHA512AuthProtocol);
             return usmHMAC384SHA512AuthProtocol;
    default: *len = 0; return nullptr;
    }
}

const oid *PrivProtoOid(int proto, size_t *len)
{
    switch (proto)
    {
    case 1:  *len = OID_LENGTH(usmDESPrivProtocol);
             return usmDESPrivProtocol;
    // 3DES: removed from net-snmp (absent from transform_oids.h); the
    // seed skips such a profile with a warning, like IDEA.
    case 4:  *len = OID_LENGTH(usmAESPrivProtocol);
             return usmAESPrivProtocol;
    case 5:  *len = OID_LENGTH(usmAES192PrivProtocol);
             return usmAES192PrivProtocol;
    case 6:  *len = OID_LENGTH(usmAES256PrivProtocol);
             return usmAES256PrivProtocol;
    default: *len = 0; return nullptr;
    }
}

/* One profile as a USM user, bound to this installation's engine
 * identity (a NULL session engineID makes the library bind the local
 * one, spike S6). The keys localize against that identity; the privacy
 * key's Ku is derived with the AUTH protocol's hash (RFC 3414 A.2) -
 * the same recipe the sender's FillSession follows. False when the
 * profile cannot be honored (IDEA, or privacy without authentication):
 * the caller warns and carries the rest. */
bool SeedUsmUser(const EngineUsmUser &user)
{
    size_t auth_len = 0;
    size_t priv_len = 0;
    const oid *auth = AuthProtoOid(user.authProto, &auth_len);
    const oid *priv = PrivProtoOid(user.privProto, &priv_len);
    if (user.name.trimmed().isEmpty())
        return false;
    if (user.privProto != 0 && (user.authProto == 0 || !auth || !priv))
        return false;   // RFC 3414: privacy rides on authentication
    if (user.authProto != 0 && !auth)
        return false;
    if (user.privProto != 0 && !priv)
        return false;

    // The user binds to THIS installation's engine identity: the
    // library's create-from-session refuses a session with no engine ID
    // (a silent no-op, spike S6), and net-snmp has no name-only wildcard
    // - engine users bind per engine.
    u_char localId[USM_MAX_ID_LENGTH];
    const size_t localLen =
        snmpv3_get_engineID(localId, sizeof(localId));
    if (localLen == 0)
        return false;

    snmp_session seed;
    snmp_sess_init(&seed);
    seed.version = SNMP_VERSION_3;
    seed.securityEngineID = reinterpret_cast<u_char *>(
        netsnmp_memdup_nt(localId, localLen, nullptr));
    seed.securityEngineIDLen = static_cast<int>(localLen);
    const QByteArray name = user.name.toUtf8();
    seed.securityName = reinterpret_cast<char *>(
        netsnmp_memdup_nt(name.constData(),
                          static_cast<size_t>(name.size()), nullptr));
    seed.securityNameLen = static_cast<int>(name.size());
    seed.securityModel = SNMP_SEC_MODEL_USM;
    seed.securityLevel = user.privProto != 0 ? SNMP_SEC_LEVEL_AUTHPRIV
                         : user.authProto != 0 ? SNMP_SEC_LEVEL_AUTHNOPRIV
                                               : SNMP_SEC_LEVEL_NOAUTH;
    if (auth)
    {
        seed.securityAuthProto = static_cast<oid *>(
            netsnmp_memdup_nt(auth, auth_len * sizeof(oid), nullptr));
        seed.securityAuthProtoLen = static_cast<int>(auth_len);
        const QByteArray pass = user.authPass.toUtf8();
        seed.securityAuthKeyLen = USM_AUTH_KU_LEN;
        if (generate_Ku(seed.securityAuthProto, seed.securityAuthProtoLen,
                        reinterpret_cast<const u_char *>(pass.constData()),
                        static_cast<size_t>(pass.size()),
                        seed.securityAuthKey,
                        &seed.securityAuthKeyLen) != SNMPERR_SUCCESS)
        {
            free(seed.securityEngineID);
            free(seed.securityName);
            free(seed.securityAuthProto);
            return false;
        }
    }
    if (priv)
    {
        seed.securityPrivProto = static_cast<oid *>(
            netsnmp_memdup_nt(priv, priv_len * sizeof(oid), nullptr));
        seed.securityPrivProtoLen = static_cast<int>(priv_len);
        const QByteArray pass = user.privPass.toUtf8();
        seed.securityPrivKeyLen = USM_PRIV_KU_LEN;
        // The AUTH protocol's hash derives the privacy key (RFC 3414
        // A.2, spike S6's measured recipe).
        if (generate_Ku(seed.securityAuthProto, seed.securityAuthProtoLen,
                        reinterpret_cast<const u_char *>(pass.constData()),
                        static_cast<size_t>(pass.size()),
                        seed.securityPrivKey,
                        &seed.securityPrivKeyLen) != SNMPERR_SUCCESS)
        {
            free(seed.securityEngineID);
            free(seed.securityName);
            free(seed.securityAuthProto);
            free(seed.securityPrivProto);
            return false;
        }
    }
    const int rc = usm_create_user_from_session(&seed);
    free(seed.securityEngineID);
    free(seed.securityName);
    free(seed.securityAuthProto);
    free(seed.securityPrivProto);
    return rc == SNMPERR_SUCCESS;
}

}  // namespace

NetSnmpTrapReceiver::NetSnmpTrapReceiver(QObject *parent)
    : QObject(parent)
{
    pump_ = new QTimer(this);
    pump_->setInterval(50);
    connect(pump_, &QTimer::timeout, this, [] { NetSnmpRuntime::Pump(); });
}

NetSnmpTrapReceiver::~NetSnmpTrapReceiver()
{
    Stop();
}

bool NetSnmpTrapReceiver::Listen(const QStringList &specs,
                                 const QVector<EngineUsmUser> &users,
                                 TrapFn callback, void *cbdata, QString *error)
{
    NetSnmpRuntime::Init();

    trap_fn_ = std::move(callback);
    trap_cbdata_ = cbdata;

    // The users before the listeners open: a v3 notification arriving in
    // the first pump pass authenticates against them.
    for (const EngineUsmUser &user : users)
    {
        if (!SeedUsmUser(user))
            qWarning("SnmpB: the USM user %s cannot be used by the trap "
                     "receiver; notifications for it are rejected by the "
                     "engine",
                     user.name.toUtf8().constData());
    }

    for (const QString &spec : specs)
    {
        // "udp:162" binds all IPv4 interfaces, "udp6:162" all IPv6 - the
        // same all-interface rule the snmp++ receiver applied.
        // Spike S5: snmp_open ignores localname/local_port and binds an
        // empty-host peername to a random port; the listener idiom is
        // snmptrapd's - open the transport explicitly, then snmp_add it.
        netsnmp_transport *transport =
            netsnmp_transport_open_server("snmptrap", spec.toLatin1());
        if (!transport)
        {
            *error = QObject::tr("The trap listener %1 could not be bound: "
                                 "%2")
                         .arg(spec, QString::fromLatin1(strerror(errno)));
            Stop();
            return false;
        }

        snmp_session session;
        snmp_sess_init(&session);
        // The default version accepts v1 and v2c on one listener: the
        // receive filter passes every message whose version matches the
        // session's OR the session's is the default (snmp_api.c).
        session.version = SNMP_DEFAULT_VERSION;
        session.callback = &NetSnmpTrapReceiver::ReceiveCallback;
        session.callback_magic = this;

        snmp_session *opened = snmp_add(&session, transport, nullptr, nullptr);
        if (!opened)
        {
            // The library's failure branches free the transport
            // themselves in some paths and leak it in others; the
            // caller must not free (a rare non-bind failure).
            *error = QObject::tr("The trap listener %1 could not be opened: "
                                 "%2")
                         .arg(spec, QString::fromLatin1(snmp_api_errstring(0)));
            Stop();
            return false;
        }

        listeners_.append({opened, spec});
    }

    pump_->start();
    return true;
}

void NetSnmpTrapReceiver::Stop()
{
    pump_->stop();
    for (const Listener &listener : listeners_)
    {
        snmp_close(listener.session);
    }
    listeners_.clear();
    if (remembered_.response)
    {
        snmp_free_pdu(remembered_.response);
        remembered_.response = nullptr;
    }
    remembered_.address.clear();
    remembered_.port = 0;
    remembered_.reqid = 0;
    trap_fn_ = nullptr;
    trap_cbdata_ = nullptr;
}

bool NetSnmpTrapReceiver::IsRunning() const
{
    return !listeners_.isEmpty();
}

QString NetSnmpTrapReceiver::Describe() const
{
    QStringList parts;
    for (const Listener &listener : listeners_)
        parts << listener.where;
    return parts.join(QStringLiteral(", "));
}

QVector<unsigned short> NetSnmpTrapReceiver::BoundPorts() const
{
    QVector<unsigned short> ports;
    for (const Listener &listener : listeners_)
    {
        struct sockaddr_storage bound;
        socklen_t len = sizeof(bound);
        auto *transport =
            snmp_sess_transport(snmp_sess_pointer(listener.session));
        if (!transport ||
            getsockname(transport->sock, reinterpret_cast<struct sockaddr *>(
                                             &bound),
                        &len) != 0)
            continue;
        if (bound.ss_family == AF_INET6)
            ports.append(ntohs(reinterpret_cast<struct sockaddr_in6 *>(&bound)
                                   ->sin6_port));
        else
            ports.append(ntohs(reinterpret_cast<struct sockaddr_in *>(&bound)
                                   ->sin_port));
    }
    return ports;
}

bool NetSnmpTrapReceiver::ReplyInform(const EnginePdu &reply,
                                      const QString &address,
                                      unsigned short port, QString *error)
{
    (void) reply;   // the echo is the remembered message, not a rebuild
    if (!remembered_.response || remembered_.address != address ||
        remembered_.port != port)
    {
        *error = QObject::tr("No acknowledged-pending notification from %1 "
                             "to answer.").arg(address);
        return false;
    }

    // The listener session the inform arrived on: the response rides it.
    for (const Listener &listener : listeners_)
    {
        if (snmp_send(listener.session, remembered_.response) != 0)
        {
            // Ownership passed to the library: forget the reply.
            remembered_.response = nullptr;
            remembered_.address.clear();
            remembered_.port = 0;
            remembered_.reqid = 0;
            return true;
        }
    }
    *error = QString::fromLatin1(snmp_api_errstring(0));
    snmp_free_pdu(remembered_.response);
    remembered_.response = nullptr;
    return false;
}

void NetSnmpTrapReceiver::Deliver(const EngineNotification &note)
{
    if (trap_fn_)
        trap_fn_(note, trap_cbdata_);
}

void NetSnmpTrapReceiver::DeliverReject(const QString &detail,
                                        const QString &address,
                                        unsigned short port)
{
    EngineNotification note;
    note.detail = detail;
    note.sourceAddress = address;
    note.sourcePort = port;
    Deliver(note);
}

int NetSnmpTrapReceiver::ReceiveCallback(int op, snmp_session *session,
                                         int reqid, snmp_pdu *pdu, void *magic)
{
    (void) reqid;
    auto *self = static_cast<NetSnmpTrapReceiver *>(magic);
    if (!self)
        return 1;

    if (op != NETSNMP_CALLBACK_OP_RECEIVED_MESSAGE)
        return 1;

    // Spike S5: the library calls the callback with a NULL pdu when the
    // message failed to decode (measured for v3 in stage 3b; a classic
    // parse failure never reaches the callback at all - the library
    // drops it, so "arrives and is rejected" is a v3-only surface here).
    if (!pdu)
    {
        self->DeliverReject(QString::fromLatin1(
                                snmp_api_errstring(session->s_snmp_errno)),
                            QString(), 0);
        return 1;
    }

    EngineNotification note;
    note.pdu.type = EnginePduType::Response;
    switch (pdu->command)
    {
    case SNMP_MSG_TRAP:    note.pdu.type = EnginePduType::V1Trap; break;
    case SNMP_MSG_TRAP2:   note.pdu.type = EnginePduType::Trap;   break;
    case SNMP_MSG_INFORM:  note.pdu.type = EnginePduType::Inform; break;
    case SNMP_MSG_RESPONSE: note.pdu.type = EnginePduType::Response; break;
    case SNMP_MSG_REPORT:  note.pdu.type = EnginePduType::Report; break;
    default: break;
    }

    switch (pdu->version)
    {
    case SNMP_VERSION_1:  note.version = EngineVersion::V1;  break;
    case SNMP_VERSION_2c: note.version = EngineVersion::V2c; break;
    case SNMP_VERSION_3:  note.version = EngineVersion::V3;  break;
    default: break;
    }
    // For v3 the library puts the securityName in the community field;
    // the seam leaves it empty there (the snmp++ adapter's shape - the
    // parity target) and carries the level instead.
    if (pdu->community && pdu->version != SNMP_VERSION_3)
        note.community = QString::fromLatin1(
            reinterpret_cast<const char *>(pdu->community),
            static_cast<int>(pdu->community_len));
    note.securityLevel = pdu->securityLevel;
    note.pdu.requestId = pdu->reqid;
    note.pdu.messageId = pdu->msgid;
    if (pdu->contextEngineID)
        note.pdu.contextEngineId = QByteArray(
            reinterpret_cast<const char *>(pdu->contextEngineID),
            static_cast<int>(pdu->contextEngineIDLen));
    if (pdu->contextName)
        note.pdu.contextName = QString::fromLatin1(
            reinterpret_cast<const char *>(pdu->contextName),
            static_cast<int>(pdu->contextNameLen));

    unsigned short port = 0;
    QString source;
    SourceFromPdu(*pdu, &source, &port);

    if (pdu->command == SNMP_MSG_TRAP)
    {
        // The v1 header fields are PDU fields, not varbinds, and a v1
        // trap may carry no varbinds at all (spike S5).
        note.pdu.timestamp = static_cast<quint64>(pdu->time);
        if (pdu->enterprise)
        {
            note.pdu.v1Enterprise =
                DottedOid(pdu->enterprise, pdu->enterprise_length);
            note.pdu.notifyId = V1NotifyOid(pdu->trap_type, pdu->specific_type,
                                            note.pdu.v1Enterprise);
        }
        if (pdu->agent_addr[0] || pdu->agent_addr[1] ||
            pdu->agent_addr[2] || pdu->agent_addr[3])
        {
            note.pdu.v1AgentAddress = QStringLiteral("%1.%2.%3.%4")
                                          .arg(pdu->agent_addr[0])
                                          .arg(pdu->agent_addr[1])
                                          .arg(pdu->agent_addr[2])
                                          .arg(pdu->agent_addr[3]);
        }
    }
    else
    {
        // v2c/v3: the notification identity rides as varbinds. The
        // mandatory pair comes first (RFC 3416): sysUpTime.0 then
        // snmpTrapOID.0; both are optional on the wire in practice, so
        // each is picked out by name rather than assumed by position.
        for (netsnmp_variable_list *var = pdu->variables; var;
             var = var->next_variable)
        {
            if (var->type != ASN_OBJECT_ID && var->type != ASN_TIMETICKS)
                continue;
            const QString name = DottedOid(var->name, var->name_length);
            if (var->type == ASN_TIMETICKS)
            {
                if (name == QStringLiteral("1.3.6.1.2.1.1.3.0"))
                    note.pdu.timestamp =
                        static_cast<quint64>(*var->val.integer);
                continue;
            }
            if (name != QStringLiteral("1.3.6.1.6.3.1.1.4.1.0"))
                continue;
            note.pdu.notifyId =
                DottedOid(var->val.objid, var->val_len / sizeof(oid));
        }
    }

    // The varbinds, after the notification fields above have been read.
    for (netsnmp_variable_list *var = pdu->variables; var;
         var = var->next_variable)
    {
        EngineVb evb;
        ToEngineVb(var, &evb);
        note.pdu.vbs.push_back(std::move(evb));
    }

    // The delivery rule the seam documents: a v1 trap's embedded agent
    // wins over the UDP source (a forwarder or a NAT shows itself there,
    // not the agent); the UDP source port still names the arrival socket.
    note.sourceAddress = source;
    note.sourcePort = port;
    if (!note.pdu.v1AgentAddress.isEmpty())
        note.sourceAddress = note.pdu.v1AgentAddress;

    // A confirmed notification is remembered raw: the echo reply is
    // built now, while the received pdu (its varbinds, its security
    // material, its source) is still alive - the library frees it when
    // the callback returns (spike S5).
    if (pdu->command == SNMP_MSG_INFORM)
    {
        snmp_pdu *response = snmp_pdu_create(SNMP_MSG_RESPONSE);
        if (response)
        {
            response->variables = snmp_clone_varbind(pdu->variables);
            response->reqid = pdu->reqid;
            response->errstat = SNMP_ERR_NOERROR;
            response->errindex = 0;
            // The listener session's version is the default (-1): the
            // reply must carry the version the notification arrived
            // with, or the build refuses it. The security model and
            // level join it because the sender's pending-request match
            // compares them.
            response->version = pdu->version;
            response->securityModel = pdu->securityModel;
            response->securityLevel = pdu->securityLevel;
            response->msgid = pdu->msgid;
            // The sender's pending-request verification compares the
            // security name and the context fields against the original
            // request (snmpv3_verify_msg), and the response build reads
            // its security material from the received message's state
            // reference - not the listener session's, which carries
            // none (spike S6). Ownership moves: the received pdu is
            // freed when the callback returns.
            response->securityStateRef = pdu->securityStateRef;
            pdu->securityStateRef = nullptr;
            response->securityName = reinterpret_cast<char *>(
                netsnmp_memdup_nt(pdu->securityName,
                                  static_cast<size_t>(pdu->securityNameLen),
                                  nullptr));
            response->securityNameLen = pdu->securityNameLen;
            response->contextEngineID = reinterpret_cast<u_char *>(
                netsnmp_memdup_nt(pdu->contextEngineID,
                                  static_cast<size_t>(pdu->contextEngineIDLen),
                                  nullptr));
            response->contextEngineIDLen = pdu->contextEngineIDLen;
            response->contextName = static_cast<char *>(
                netsnmp_memdup_nt(pdu->contextName,
                                  static_cast<size_t>(pdu->contextNameLen),
                                  nullptr));
            response->contextNameLen = pdu->contextNameLen;
            // The destination: without the received datagram's
            // transport_data the send has no target (spike S5).
            if (pdu->transport_data)
            {
                size_t len = (size_t) pdu->transport_data_length;
                response->transport_data = netsnmp_memdup_nt(
                    pdu->transport_data, len, &len);
                response->transport_data_length = (int) len;
            }
            if (self->remembered_.response)
                snmp_free_pdu(self->remembered_.response);
            self->remembered_.response = response;
            self->remembered_.address = source;
            self->remembered_.port = port;
            self->remembered_.reqid = pdu->reqid;
        }
    }

    self->Deliver(note);
    return 1;   // a handled message completes the pending request
}

}  // namespace SnmpB
