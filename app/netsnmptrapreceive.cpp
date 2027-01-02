// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "netsnmptrapreceive.h"

#include "snmpengine_netsnmp_conv.h"

#include <QTimer>
#include <cerrno>
#include <cstring>

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/callback.h>
#include <net-snmp/library/snmp_alarm.h>
#include <net-snmp/library/snmp_transport.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/tools.h>
#include <net-snmp/library/default_store.h>

#ifndef _WIN32
#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <unistd.h>
#endif

#include "netsnmp_runtime.h"
#include "privilegedports.h"

namespace SnmpB
{
namespace
{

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



#ifdef Q_OS_LINUX
/* A transport around a UDP socket the privileged helper already bound
 * (app/privilegedports.h).  net-snmp has no public constructor that takes
 * a descriptor, so an ephemeral local transport supplies the family's
 * domain and callbacks; its socket is replaced by the helper's.  The
 * local address copy keeps the requested port so the status line and
 * reply formatting still show "udp:162". */
netsnmp_transport *OpenAdoptedTransport(const QString &spec, int fd)
{
    bool ipv6 = false;
    unsigned short port = 0;
    if (!PrivilegedPorts::ParseSpec(spec, &ipv6, &port))
    {
        ::close(fd);
        return nullptr;
    }
    const int colon = spec.lastIndexOf(QLatin1Char(':'));
    if (colon < 0)
    {
        ::close(fd);
        return nullptr;
    }
    const QByteArray tmpl =
        (spec.left(colon + 1) + QStringLiteral("0")).toLatin1();
    netsnmp_transport *transport =
        netsnmp_transport_open_server("snmptrap", tmpl.constData());
    if (!transport)
    {
        ::close(fd);
        return nullptr;
    }
    ::close(transport->sock);
    transport->sock = fd;

    const int one = 1;
    if (ipv6)
    {
#ifdef IPV6_RECVPKTINFO
        ::setsockopt(fd, IPPROTO_IPV6, IPV6_RECVPKTINFO, &one, sizeof(one));
#endif
        if (transport->local &&
            transport->local_length >=
                static_cast<int>(sizeof(struct sockaddr_in6)))
            reinterpret_cast<struct sockaddr_in6 *>(transport->local)
                ->sin6_port = htons(port);
    }
    else
    {
#ifdef IP_PKTINFO
        ::setsockopt(fd, IPPROTO_IP, IP_PKTINFO, &one, sizeof(one));
#endif
        if (transport->local &&
            transport->local_length >=
                static_cast<int>(sizeof(struct sockaddr_in)))
            reinterpret_cast<struct sockaddr_in *>(transport->local)
                ->sin_port = htons(port);
    }
    return transport;
}
#endif

}  // namespace

NetSnmpTrapReceiver::NetSnmpTrapReceiver(QObject *parent)
    : QObject(parent)
{
    pump_ = new QTimer(this);
    pump_->setInterval(50);
    connect(pump_, &QTimer::timeout, this, [] { NetSnmpRuntime::Pump(); });

    usm_watch_ = new QTimer(this);
    usm_watch_->setInterval(5000);
    connect(usm_watch_, &QTimer::timeout,
            this, [this]() { WatchUsmStats(); });
}

NetSnmpTrapReceiver::~NetSnmpTrapReceiver()
{
    Stop();
}

bool NetSnmpTrapReceiver::Listen(const QStringList &specs,
                                 const QVector<EngineUsmUser> &users,
                                 TrapFn callback, void *cbdata, QString *error,
                                 const QHash<QString, int> &prebound)
{
    NetSnmpRuntime::Init();


    QHash<QString, int> leftover = prebound;
    auto closeLeftover = [&leftover]()
    {
#ifdef Q_OS_LINUX
        for (auto it = leftover.cbegin(); it != leftover.cend(); ++it)
            ::close(it.value());
#endif
        leftover.clear();
    };

    trap_fn_ = std::move(callback);
    trap_cbdata_ = cbdata;

    // The users before the listeners open: a v3 notification arriving in
    // the first pump pass authenticates against them.
    for (const EngineUsmUser &user : users)
    {
        if (!SnmpB::SeedUsmUser(user))
            qWarning("SnmpB: the USM user %s cannot be used by the trap "
                     "receiver; notifications for it are rejected by the "
                     "engine",
                     user.name.toUtf8().constData());
        // A trap-sender engine binding on the user is STORED here but
        // NOT seeded for the receiver in this release. Binding a
        // user to a sender's engine opens net-snmp's v3 trap decode
        // path, and measured on 5.9.5.2 that path delivers the
        // decoded trap to the callback even when the USM digest check
        // fails (gdb: the "Authentication failed" branch is taken, the
        // wrong-digests counter moves, and the pdu is delivered
        // anyway) -- a spoofable gap exactly where USM exists. The
        // digests of INFORMS are enforced (verified: a wrong
        // passphrase inform is rejected and the sender sees the
        // failure), so the supported v3 notification path stays
        // informs; v2c traps are unchanged. The USM reject counters
        // below still turn every failed or unknown v3 notification
        // into a visible rejected row. Re-enable this seeding only
        // with that delivery path understood and closed -- the store
        // format and the dialog field ship so configurations made now
        // start working the day the guard lands.
        (void)user.trapEngineId;
    }

    for (const QString &spec : specs)
    {
        // "udp:162" binds all IPv4 interfaces, "udp6:162" all IPv6 - the
        // same all-interface rule the snmp++ receiver applied.
        // Spike S5: snmp_open ignores localname/local_port and binds an
        // empty-host peername to a random port; the listener idiom is
        // snmptrapd's - open the transport explicitly, then snmp_add it.
#ifdef Q_OS_LINUX
        const int prebound_fd =
            leftover.contains(spec) ? leftover.take(spec) : -1;
        netsnmp_transport *transport =
            prebound_fd >= 0
                ? OpenAdoptedTransport(spec, prebound_fd)
                : netsnmp_transport_open_server("snmptrap",
                                                spec.toLatin1());
#else
        netsnmp_transport *transport =
            netsnmp_transport_open_server("snmptrap", spec.toLatin1());
#endif
        if (!transport)
        {
            // A privileged port (the RFC 3413 default 162 on Linux/macOS)
            // fails with EACCES/EPERM for a normal user; Windows has no
            // port privilege wall, so there the text is still honest.
            QString hint;
            if (errno == EACCES || errno == EPERM)
                hint = QObject::tr("; ports below 1024 need administrator "
                                   "privileges on Linux and macOS -- set "
                                   "another trap port in Preferences, for "
                                   "example 10162");
            *error = QObject::tr("The trap listener %1 could not be bound: "
                                 "%2%3")
                         .arg(spec, qt_error_string(errno),
                              hint);
            closeLeftover();
            Stop();
            return false;
        }

        snmp_session session;
        snmp_sess_init(&session);
        // The default version accepts v1 and v2c on one listener: the
        // receive filter passes every message whose version matches the
        // session's OR the session's is the default (snmp_api.c).
        session.version = SNMP_DEFAULT_VERSION;
        // snmptrapd opens its listeners with UNKNOWNAUTH
        // (apps/snmptrapd.c snmptrapd_add_session) so an RFC 5343
        // discovery probe with an unknown engine ID is answered
        // instead of sliding silently into the engine table. The
        // AUTHORITATIVE mode was tried here while hunting the
        // delivered-despite-reject quirk; snmptrapd's own source
        // settled the question -- it does not set it, and its
        // informs verify fine on the historical value.
        session.isAuthoritative = SNMP_SESS_UNKNOWNAUTH;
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
            closeLeftover();
            Stop();
            return false;
        }

        listeners_.append({opened, spec});
    }
    closeLeftover();
    pump_->start();
    // The USM reject watch is part of listening: baselines reset so
    // each listen period reports only its own rejects.
    usm_unknown_engine_ = snmp_get_statistic(STAT_USMSTATSUNKNOWNENGINEIDS);
    usm_unknown_user_ = snmp_get_statistic(STAT_USMSTATSUNKNOWNUSERNAMES);
    usm_wrong_digest_ = snmp_get_statistic(STAT_USMSTATSWRONGDIGESTS);
    usm_watch_->start();
    return true;
}

void NetSnmpTrapReceiver::WatchUsmStats()
{
    const quint32 engine =
        snmp_get_statistic(STAT_USMSTATSUNKNOWNENGINEIDS);
    const quint32 user =
        snmp_get_statistic(STAT_USMSTATSUNKNOWNUSERNAMES);
    const quint32 digest =
        snmp_get_statistic(STAT_USMSTATSWRONGDIGESTS);
    const quint32 d_engine = engine - usm_unknown_engine_;
    const quint32 d_user = user - usm_unknown_user_;
    const quint32 d_digest = digest - usm_wrong_digest_;
    usm_unknown_engine_ = engine;
    usm_unknown_user_ = user;
    usm_wrong_digest_ = digest;
    if (!d_engine && !d_user && !d_digest)
        return;

    // One row per watch period naming the cause. The digest case also
    // produces the library's own "Authentication failed for <user>"
    // line in the Log tab; this row puts the drop where the operator
    // is already watching notifications arrive.
    QString detail;
    if (d_engine || d_user)
        detail = QStringLiteral(
            "%1 v3 notification(s) rejected: the sender's engine ID "
            "is not registered for that user. Register the sender's "
            "engine ID on the USM user, or switch the device to "
            "informs.")
            .arg(d_engine + d_user);
    else
        detail = QStringLiteral(
            "%1 v3 notification(s) rejected: authentication failed "
            "(wrong digest for the registered user).")
            .arg(d_digest);
    DeliverReject(detail, QString(), 0);
}

void NetSnmpTrapReceiver::Stop()
{
    pump_->stop();
    usm_watch_->stop();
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
                NetSnmpRuntime::DottedOid(pdu->enterprise, pdu->enterprise_length);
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
            const QString name = NetSnmpRuntime::DottedOid(var->name, var->name_length);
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
                NetSnmpRuntime::DottedOid(var->val.objid, var->val_len / sizeof(oid));
        }
    }

    // The varbinds, after the notification fields above have been read.
    for (netsnmp_variable_list *var = pdu->variables; var;
         var = var->next_variable)
    {
        EngineVb evb;
        SnmpB::ToEngineVb(var, &evb);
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
