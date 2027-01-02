// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "snmpengine_netsnmp.h"
#include "snmpengine_netsnmp_conv.h"
#include "netsnmp_runtime.h"
#include "tlsclient.h"
#include "privilegedports.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmp_client.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/callback.h>
#include <net-snmp/library/snmp_alarm.h>
#include <net-snmp/library/large_fd_set.h>
#include <net-snmp/library/lcd_time.h>
#include <QFileInfo>

#include <net-snmp/library/container.h>
#include <net-snmp/library/snmp_transport.h>
#include <net-snmp/library/tools.h>
#include <net-snmp/library/snmpv3.h>
#include <net-snmp/library/snmpusm.h>

#include <QFile>
#include <QTextStream>

namespace SnmpB {

namespace {

void FreeTransportConfigEntry(void *data, void *)
{
    auto *entry = static_cast<netsnmp_transport_config *>(data);
    if (!entry)
        return;
    free(entry->key);
    free(entry->value);
    free(entry);
}

} // namespace
NetSnmpEngine::NetSnmpEngine(QObject *parent)
    : QObject(parent)
{
    // The engine's own wake-up (the timer comment lives in the header):
    // the app drives nothing per-engine, so the timer pumps this
    // session's socket and runs the request deadlines.
    pump_.setInterval(20);
    connect(&pump_, &QTimer::timeout, this, &NetSnmpEngine::Pump);
    pump_.start();
}

NetSnmpEngine::~NetSnmpEngine()
{
    // Before the session goes away: an outstanding request's
    // SESSION_DESTROYED callback would otherwise touch freed UI.
    shutting_down_ = true;
    CloseSession();
}

void NetSnmpEngine::Pump()
{
    // The sess-opened sessions do not register in the library's global
    // select set (the trap receiver's snmp_add sessions do), so this
    // engine pumps its own session: readable sockets drained, expired
    // timers fired. While the deadlines are suspended (a modal dialog
    // is up) the retry timers and alarms hold still; the reads drain
    // as usual.
    if (connection_lost_)
    {
        // The stream peer closed on an earlier read and net-snmp set the
        // transport fd to -1. Close the session ourselves before the next
        // select_info (which frees a socket-marked session behind our
        // pointer) and fail every request still waiting on it.
        CloseSession(EngineEvent::TransportFailure);
        return;
    }
    if (!session_)
    {
        NetSnmpRuntime::Pump(deadlines_suspended_);
        return;
    }
    // The plain fd_set variant of sess_select_info fills nothing in
    // this library version (the test's timeout caught it): the large
    // set is the real one, and its storage is the lfs_setptr member
    // the select and the read both take.
    netsnmp_large_fd_set fds;

    netsnmp_large_fd_set_init(&fds, FD_SETSIZE);
    NETSNMP_LARGE_FD_ZERO(&fds);
    int numfds = 0;
    int block = 0;
    struct timeval tv = { 0, 0 };
    snmp_sess_select_info2_flags(session_, &numfds, &fds, &tv, &block, 0);
    tv.tv_sec = 0;
    tv.tv_usec = 0;
    if (numfds > 0 && select(numfds, fds.lfs_setptr, nullptr, nullptr,
                             &tv) > 0)
        snmp_sess_read(session_, fds.lfs_setptr);
    netsnmp_large_fd_set_cleanup(&fds);
    if (connection_lost_)
    {
        CloseSession(EngineEvent::TransportFailure);
        return;
    }
    if (!deadlines_suspended_)
    {
        // The sess_opened session is not in the library's global
        // Sessions list, so the global snmp_timeout() walk never sees
        // its requests: the deadline is the per-session call. (The
        // dead-port measurement on 5.9.5.2 AND 5.9.4: "Query started"
        // forever, zero resends - snmp_timeout() walked past this
        // session every tick.) run_alarms stays: the library schedules
        // timers of its own on the alarm queue.
        snmp_sess_timeout(session_);
        run_alarms();
    }
}

void NetSnmpEngine::RearmPump()
{
    // The timer in the constructor owns the wake-ups; clearing the
    // suspension re-arms the deadline side of it (StopTimer suspended it
    // while a modal dialog was up; without this the request deadlines
    // never run again for the rest of the session).
    deadlines_suspended_ = false;
}

bool NetSnmpEngine::EnsureTlsMappings(const TlsSettings &settings,
                                      int timeout, QString *error)
{
    // The settings ride the Open (stage 5c); nothing to install here.
    Q_UNUSED(settings)
    Q_UNUSED(timeout)
    Q_UNUSED(error)
    return true;
}

void NetSnmpEngine::ResetTlsMappings()
{
    // A failed TLS session is closed; the next Open rebuilds it.
}

SnmpEngine *CreateNetSnmpEngine(QObject *parent)
{
    return new NetSnmpEngine(parent);
}

void NetSnmpEngine::SuspendDeadline()
{
    deadlines_suspended_ = true;
}

bool NetSnmpEngine::ShuttingDown() const
{
    return shutting_down_;
}

namespace {

/* The peername for a target: "host/port" as the profile carries it,
 * prefixed with the transport ("udp:host/port"; net-snmp's form uses a
 * colon for the port, so the slash becomes one). An IPv6 literal
 * contains a colon, so it rides the udp6/tcp6 domain bracketed
 * ("udp6:[::1]:161"): the plain udp/tcp domains are IPv4 and would
 * read "::1" as a host:port pair. TLS has no IPv6 domain in net-snmp
 * 5.9. */
QString PeerName(const EngineTarget &target)
{
    QString host = target.addressText.section('/', 0, 0).trimmed();
    if (host.size() >= 2 && host.startsWith(QLatin1Char('[')) &&
        host.endsWith(QLatin1Char(']')))
        host = host.mid(1, host.size() - 2);
    const QString port = target.addressText.section('/', 1).trimmed();
    const bool ipv6 = host.contains(QLatin1Char(':'));
    const QString prefix =
        target.transport == EngineTarget::Transport::Tcp
            ? (ipv6 ? QStringLiteral("tcp6:") : QStringLiteral("tcp:"))
        : target.transport == EngineTarget::Transport::Tls
            ? QStringLiteral("tlstcp:")
            : (ipv6 ? QStringLiteral("udp6:") : QStringLiteral("udp:"));
    const QString node =
        (ipv6 && target.transport != EngineTarget::Transport::Tls)
            ? QLatin1Char('[') + host + QLatin1Char(']') : host;
    return prefix + node + QLatin1Char(':') + port;
}

/* A v1/v2c SET carries the write community: net-snmp copies the
 * session's community into the PDU only when the PDU has none, and a
 * retry re-encodes the stored PDU, so stamping the write community on
 * the PDU itself keeps it for the whole exchange without swapping the
 * bound session's read community. */
void ApplyWriteCommunity(const EngineTarget &bound, const EnginePdu &request,
                         netsnmp_pdu *pdu)
{
    if (request.type != EnginePduType::Set ||
        bound.version == EngineVersion::V3)
        return;
    const QByteArray community = bound.writeCommunity.toUtf8();
    free(pdu->community);
    pdu->community = reinterpret_cast<u_char *>(
        netsnmp_memdup_nt(community.constData(), size_t(community.size()),
                          nullptr));
    pdu->community_len = size_t(community.size());
}
/* Whether an Open() is for the target already bound. A poll tick or a
 * watch refresh calls Open with the profile it already has; reusing the
 * live session keeps an in-flight walk or table view alive. */
bool SameTarget(const EngineTarget &a, const EngineTarget &b)
{
    return a.addressText == b.addressText &&
           a.version == b.version &&
           a.readCommunity == b.readCommunity &&
           a.writeCommunity == b.writeCommunity &&
           a.securityName == b.securityName &&
           a.securityLevel == b.securityLevel &&
           a.contextName == b.contextName &&
           a.contextEngineId == b.contextEngineId &&
           a.engineBoots == b.engineBoots &&
           a.engineTime == b.engineTime &&
           a.timeout == b.timeout &&
           a.retries == b.retries &&
           a.transport == b.transport &&
           a.tls.certFile == b.tls.certFile &&
           a.tls.keyFile == b.tls.keyFile &&
           a.tls.passphrase == b.tls.passphrase &&
           a.tls.caFile == b.tls.caFile &&
           a.tls.securityName == b.tls.securityName &&
           a.tls.identity == b.tls.identity &&
           a.tls.pin == b.tls.pin &&
           a.tls.verifyIdentity == b.tls.verifyIdentity &&
           a.tls.minVersion == b.tls.minVersion;
}

/* The bound profile's context fields ride every request: the PDU level
 * carries them over the wire, not the session (RFC 3413 scoped PDUs). */
void ApplyBoundContext(const EngineTarget &bound, netsnmp_pdu *pdu)
{
    if (!pdu->contextName && !bound.contextName.isEmpty())
    {
        const QByteArray name = bound.contextName.toUtf8();
        pdu->contextName = static_cast<char *>(
            netsnmp_memdup_nt(name.constData(), size_t(name.size()),
                              nullptr));
        pdu->contextNameLen = size_t(name.size());
    }
    if (!pdu->contextEngineID && !bound.contextEngineId.isEmpty())
    {
        pdu->contextEngineID = reinterpret_cast<u_char *>(
            netsnmp_memdup_nt(bound.contextEngineId.constData(),
                              size_t(bound.contextEngineId.size()),
                              nullptr));
        pdu->contextEngineIDLen = size_t(bound.contextEngineId.size());
    }
}

}  // namespace

bool NetSnmpEngine::Open(const EngineTarget &target, QString *error)
{
    NetSnmpRuntime::Init();
    if (session_ && has_target_ && !connection_lost_ &&
        SameTarget(bound_, target))
        return true;

    netsnmp_session config;
    snmp_sess_init(&config);
    // PeerName prefixes the scheme ("udp:", "tcp:", "tlstcp:"), and
    // the library's tdomain dispatch picks the transport from it.
    QString peer = PeerName(target);
    TlsClient::Staged staged_tls;
    struct StagedGuard
    {
        TlsClient::Staged *staged;
        bool active = false;
        ~StagedGuard()
        {
            if (active)
                TlsClient::Cleanup(*staged);
        }
    } staged_guard{ &staged_tls };
    struct TransportConfigGuard
    {
        netsnmp_container **slot;
        ~TransportConfigGuard()
        {
            if (!slot || !*slot)
                return;
            CONTAINER_CLEAR(*slot, FreeTransportConfigEntry, nullptr);
            CONTAINER_FREE(*slot);
            *slot = nullptr;
        }
    } transport_guard{ &config.transport_configuration };
    if (target.transport == EngineTarget::Transport::Tls)
    {
        // RFC 5591/6353: TLS speaks SNMPv3 with TSM - the certificate
        // is the identity, the security name rides as the
        // tmSecurityName, and the session's transport configuration
        // carries the certificate material (the container the library
        // reads at open; the same tokens the python binding pins).
        if (target.version != EngineVersion::V3)
        {
            *error = QObject::tr("The TLS transport requires SNMPv3");
            return false;
        }
        // The deep PEM/key validation runs in the profile dialog
        // (tlssettings/tlssupport own the OpenSSL helpers); here the
        // gate is the material's existence, which is what a wrong
        // profile trips first.
        if (!QFileInfo::exists(target.tls.certFile) ||
            !QFileInfo::exists(target.tls.caFile))
        {
            *error = QObject::tr("The TLS certificate material does not "
                                 "exist (cert: %1, trust: %2)")
                         .arg(target.tls.certFile, target.tls.caFile);
            return false;
        }
        const QString tmName = target.tls.securityName.isEmpty()
            ? target.securityName
            : target.tls.securityName;
        if (tmName.isEmpty())
        {
            *error = QObject::tr("The TLS transport needs a security "
                                 "name");
            return false;
        }
        const QString tlsHost =
            target.addressText.section(QLatin1Char('/'), 0, 0);
        bool tlsPortOk = false;
        const quint16 tlsPort =
            target.addressText.section(QLatin1Char('/'), 1).toUShort(&tlsPortOk);
        if (!TlsClient::Stage(target.tls, tlsHost,
                              tlsPortOk ? tlsPort : quint16(10161),
                              &staged_tls, error,
                              qMax(1, target.timeout) * 1000))
            return false;
        staged_guard.active = true;
        netsnmp_container_init_list();
        config.transport_configuration =
            netsnmp_container_find("transport_configuration:fifo");
        if (!config.transport_configuration)
        {
            *error = QObject::tr("The TLS transport configuration could "
                                 "not be prepared");
            return false;
        }
        config.transport_configuration->compare =
            (netsnmp_container_compare *)
            netsnmp_transport_config_compare;
        const QByteArray localCert = staged_tls.localCert.toLocal8Bit();
        CONTAINER_INSERT(config.transport_configuration,
                         netsnmp_transport_create_config(
                             "localCert", localCert.constData()));
        const QByteArray trustCert = staged_tls.trustCert.toLocal8Bit();
        CONTAINER_INSERT(config.transport_configuration,
                         netsnmp_transport_create_config(
                             "trust_cert", trustCert.constData()));
        const QByteArray peerCert = staged_tls.peerCert.toLocal8Bit();
        CONTAINER_INSERT(config.transport_configuration,
                         netsnmp_transport_create_config(
                             "peerCert", peerCert.constData()));
        const QString hostname = target.tls.identity.isEmpty()
            ? target.addressText.section('/', 0, 0)
            : target.tls.identity;
        {
            const QByteArray host = hostname.toLocal8Bit();
            CONTAINER_INSERT(config.transport_configuration,
                             netsnmp_transport_create_config(
                                 "their_hostname", host.constData()));
        }
        config.securityModel = SNMP_SEC_MODEL_TSM;
        const QByteArray tm = tmName.toUtf8();
        config.securityName = reinterpret_cast<char *>(
            netsnmp_memdup_nt(tm.constData(), size_t(tm.size()), nullptr));
        config.securityNameLen = int(tm.size());
        // TLS provides authentication and privacy; asking for less would
        // make the agent's TSM reject the message (RFC 5591 s4.2.1), so
        // the profile's level does not lower it (the snmp++ adapter
        // forced AUTH_PRIV here too).
        config.securityLevel = SNMP_SEC_LEVEL_AUTHPRIV;
    }
    switch (target.version)
    {
    case EngineVersion::V1:  config.version = SNMP_VERSION_1;  break;
    case EngineVersion::V2c: config.version = SNMP_VERSION_2c; break;
    case EngineVersion::V3:  config.version = SNMP_VERSION_3;  break;
    }
    config.timeout = qMax(1, target.timeout) * 1000000L;
    config.retries = target.retries;

    if (target.transport == EngineTarget::Transport::Tls)
    {
        // The TSM fields above are all the session needs; the USM
        // branch below is for the USM-speaking versions only.
    }
    else if (target.version == EngineVersion::V3)
    {
        // v3 speaks USM; the profile's protocol OIDs and Ku's ride the
        // session and the library's post-probe hook creates the user
        // against the target's engine identity. An empty context
        // engine ID starts the library's RFC 5343 discovery on the
        // first exchange (the agent's report carries it); a known one
        // skips the probe, and the profile's cached boots/time land in
        // the engine LCD so the outgoing requests stamp a window the
        // agent accepts.
        const EngineUsmUser *user = nullptr;
        for (const EngineUsmUser &row : users_)
            if (row.name == target.securityName)
            {
                user = &row;
                break;
            }
        if (!user)
        {
            *error = QObject::tr("No v3 user named %1 is seeded")
                         .arg(target.securityName);
            return false;
        }
        if (!SnmpB::FillSessionUsmKeys(&config, *user))
        {
            *error = QObject::tr("The v3 profile for %1 cannot be "
                                 "honored by this engine")
                         .arg(target.securityName);
            return false;
        }
        const QByteArray name = target.securityName.toUtf8();
        config.securityName = reinterpret_cast<char *>(
            netsnmp_memdup_nt(name.constData(), size_t(name.size()),
                              nullptr));
        config.securityNameLen = int(name.size());
        // The profile stores the level as its combo index: 0
        // noAuthNoPriv, 1 authNoPriv, 2 authPriv (see EngineTarget).
        // net-snmp's constants are 1/2/3, one higher.
        config.securityLevel =
            target.securityLevel >= 2 ? SNMP_SEC_LEVEL_AUTHPRIV
            : target.securityLevel == 1 ? SNMP_SEC_LEVEL_AUTHNOPRIV
                                        : SNMP_SEC_LEVEL_NOAUTH;
        config.securityModel = SNMP_SEC_MODEL_USM;
        if (!target.contextEngineId.isEmpty())
        {
            config.securityEngineID = reinterpret_cast<u_char *>(
                netsnmp_memdup_nt(target.contextEngineId.constData(),
                                  size_t(target.contextEngineId.size()),
                                  nullptr));
            config.securityEngineIDLen = int(target.contextEngineId.size());
            // The engine identity is known: the open-time probe would
            // only block the caller waiting for a report the session
            // does not need (the LCD record below answers the build).
            config.flags |= SNMP_FLAGS_DONT_PROBE;
            if (target.engineBoots || target.engineTime)
                set_enginetime(
                    config.securityEngineID, static_cast<u_int>(config.securityEngineIDLen),
                    target.engineBoots, target.engineTime, TRUE);
        }
    }
    else
    {
        // Communities go on the wire as UTF-8 bytes (RFC 3411's
        // SnmpAdminString); byte-exactness is the profile's contract.
        const QByteArray community = target.readCommunity.toUtf8();
        config.community = reinterpret_cast<u_char *>(
            netsnmp_memdup_nt(community.constData(), size_t(community.size()),
                              nullptr));
        config.community_len = size_t(community.size());
    }
    // The callback rides the session: the async replies arrive through
    // the pump.
    config.callback = &NetSnmpEngine::SessionCallback;
    config.callback_magic = this;
    config.peername = netsnmp_strdup(peer.toLatin1().constData());

    CloseSession();
    // The sess API: snmp_open's legacy overload in snmp_client.h
    // shadows the session_list form.
    session_ = snmp_sess_open(&config);
    free(config.peername);
    free(config.securityName);
    free(config.securityEngineID);
    free(config.securityAuthProto);
    free(config.securityPrivProto);
    free(config.community);
    if (!session_)
    {
        *error = QObject::tr("The session to %1 could not be opened: %2")
                     .arg(target.addressText.section('/', 0, 0),
                          QString::fromLatin1(snmp_api_errstring(0)));
        return false;
    }
    // The session copy keeps the configuration pointer; clear it before the
    // guard frees the container so the session never holds a dangling one.
    if (netsnmp_session *s = snmp_sess_session(session_))
        s->transport_configuration = nullptr;
    if (target.transport == EngineTarget::Transport::Tls)
    {
        netsnmp_transport *transport = snmp_sess_transport(session_);
        void *ssl = TlsClient::SessionSsl(transport);
        QString tls_error;
        if (!ssl || !TlsClient::VerifyHandshake(ssl, target.tls, &tls_error))
        {
            *error = ssl
                         ? tls_error
                         : QObject::tr("The TLS session was not established.");
            Close();
            return false;
        }
    }
    bound_ = target;
    has_target_ = true;
    connection_lost_ = false;
    return true;
}

void NetSnmpEngine::Close()
{
    CloseSession();
    has_target_ = false;
}

void NetSnmpEngine::CloseSession(EngineEvent pending_event)
{
    // Take the pending table before closing: net-snmp's close frees its
    // own request list without calling this engine's callback, so leaving
    // the entries there would drop every in-flight operation without a
    // word. The callbacks are delivered after the session is gone, and
    // only when the engine is still alive (the destructor's close must not
    // reach UI being torn down).
    const QMap<int, Pending> pending = pending_;
    pending_.clear();

    if (session_)
    {
        snmp_sess_close(session_);
        session_ = nullptr;
    }
    connection_lost_ = false;

    if (!shutting_down_)
    {
        const QString detail =
            tr("The session was closed before the request completed");
        for (auto it = pending.cbegin(); it != pending.cend(); ++it)
            if (it.value().fn)
                it.value().fn(pending_event, EnginePdu(), detail,
                              it.value().cbdata);
    }
}

EngineStatus NetSnmpEngine::SendBlocking(const EnginePdu &request,
                                         EnginePdu *response,
                                         QString *statusText)
{
    if (!has_target_ || !session_)
    {
        *statusText = QObject::tr("The engine is not bound to a target");
        return EngineStatus::Failure;
    }

    netsnmp_pdu *pdu = BuildRequestPdu(request);
    if (!pdu)
    {
        *statusText = QObject::tr("The request is not a command the "
                                  "engine can send");
        return EngineStatus::Failure;
    }
    for (const EngineVb &vb : request.vbs)
    {
        QString vb_error;
        if (!AddEngineVb(pdu, vb, &vb_error))
        {
            *statusText = vb_error;
            snmp_free_pdu(pdu);
            return EngineStatus::Failure;
        }
    }

    ApplyWriteCommunity(bound_, request, pdu);
    ApplyBoundContext(bound_, pdu);

    netsnmp_pdu *reply = nullptr;
    const int status = snmp_sess_synch_response(session_, pdu, &reply);

    if (status == STAT_SUCCESS && reply &&
        reply->command == SNMP_MSG_RESPONSE)
    {
        ToEnginePdu(*reply, response);
        snmp_free_pdu(reply);
        return EngineStatus::Answered;
    }
    // A report PDU answers a v3 failure (an unknown engine, a time
    // window, an unknown user): the caller gets the PDU and names the
    // counter from its varbind.
    if (status == STAT_SUCCESS && reply && reply->command == SNMP_MSG_REPORT)
    {
        // A REPORT carries the failure in its varbind, not in error-status
        // (which is zero by RFC 3416 s4.1). Hand the PDU back as an answer so
        // the caller can name the counter through VbReportReason().
        ToEnginePdu(*reply, response);
        snmp_free_pdu(reply);
        return EngineStatus::Answered;
    }

    if (status == STAT_TIMEOUT)
    {
        *statusText = QObject::tr("Timeout: No Response from %1")
                          .arg(TargetLabel());
        snmp_free_pdu(reply);
        return EngineStatus::Timeout;
    }
    *statusText = QString::fromLatin1(snmp_api_errstring(
        snmp_sess_session(session_)->s_snmp_errno));
    snmp_free_pdu(reply);
    return EngineStatus::Failure;
}

int NetSnmpEngine::SessionCallback(int op, struct snmp_session *session,
                                   int reqid, struct snmp_pdu *pdu,
                                   void *magic)
{
    auto *self = static_cast<NetSnmpEngine *>(magic);
    if (!self)
        return 1;
    if (op == NETSNMP_CALLBACK_OP_DISCONNECT)
    {
        // The stream transport closed (reqid 0): mark it and let Pump
        // close the session and fail the pending requests outside
        // net-snmp's read call, where this callback is running.
        self->connection_lost_ = true;
        return 1;
    }

    const auto it = self->pending_.constFind(reqid);
    if (it == self->pending_.constEnd())
        return 1;   // not ours (or already delivered)
    const Pending pending = it.value();
    self->pending_.erase(it);

    if (self->shutting_down_)
    {
        // The engine is going away: the handlers must not touch freed
        // UI (the seam's rule).
        return 1;
    }

    EngineEvent event;
    switch (op)
    {
    case NETSNMP_CALLBACK_OP_RECEIVED_MESSAGE:
        event = EngineEvent::Response;
        break;
    case NETSNMP_CALLBACK_OP_TIMED_OUT:
        event = EngineEvent::Timeout;
        break;
    case NETSNMP_CALLBACK_OP_SEND_FAILED:
        event = EngineEvent::Failure;
        break;
    case NETSNMP_CALLBACK_OP_SEC_ERROR:
        event = EngineEvent::Failure;
        break;
    default:
        event = EngineEvent::Failure;
        break;
    }

    EnginePdu response;
    QString detail;
    if (event == EngineEvent::Response && pdu)
        ToEnginePdu(*reinterpret_cast<netsnmp_pdu *>(pdu), &response);
    if (event == EngineEvent::Failure)
        detail = QString::fromLatin1(snmp_api_errstring(
            session ? session->s_snmp_errno : 0));

    pending.fn(event, response, detail, pending.cbdata);
    return 1;   // a handled message completes the pending request
}

bool NetSnmpEngine::SendAsync(const EnginePdu &request, ResponseFn callback,
                              void *cbdata, QString *error)
{
    if (!has_target_ || !session_)
    {
        *error = QObject::tr("The engine is not bound to a target");
        return false;
    }

    netsnmp_pdu *pdu = BuildRequestPdu(request);
    if (!pdu)
    {
        *error = QObject::tr("The request is not a command the engine "
                             "can send");
        return false;
    }
    for (const EngineVb &vb : request.vbs)
    {
        QString vb_error;
        if (!AddEngineVb(pdu, vb, &vb_error))
        {
            *error = vb_error;
            snmp_free_pdu(pdu);
            return false;
        }
    }
    ApplyWriteCommunity(bound_, request, pdu);
    ApplyBoundContext(bound_, pdu);

    // The library stamps the request id; the pending map keys on it.
    const int reqid = snmp_sess_send(session_, pdu);
    if (reqid == 0)
    {
        *error = QString::fromLatin1(snmp_api_errstring(
            snmp_sess_session(session_)->s_snmp_errno));
        snmp_free_pdu(pdu);
        return false;
    }
    pending_.insert(reqid, Pending{std::move(callback), cbdata});
    return true;
}

QString NetSnmpEngine::TargetLabel() const
{
    if (!has_target_)
        return QStringLiteral("the agent");
    const QString prefix =
        bound_.transport == EngineTarget::Transport::Tcp
            ? QStringLiteral("tcp")
        : bound_.transport == EngineTarget::Transport::Tls
            ? QStringLiteral("tlstcp") : QStringLiteral("udp");
    return prefix + QLatin1Char(':') +
           bound_.addressText.section('/', 0, 0) + QLatin1Char('/') +
           bound_.addressText.section('/', 1);
}

bool NetSnmpEngine::Listen(const QStringList &specs,
                           const QVector<EngineUsmUser> &users,
                           TrapFn callback, void *cbdata, QString *error)
{
    // A re-listen replaces the previous sockets: the receiver is
    // recreated so the old listeners close BEFORE the new ones bind
    // (the startup restarts the receiver once the USM users land, and
    // Windows fails a second bind of a port the old sockets still
    // hold - the failure path then stopped the WORKING first set,
    // leaving the panel "listening" with no sockets behind it; Linux
    // tolerated the double bind, which is why only the Windows rig
    // caught it).
    receiver_ = std::make_unique<NetSnmpTrapReceiver>();
    const QHash<QString, int> prebound = PrivilegedPorts::TakeAll();
    return receiver_->Listen(specs, users, std::move(callback), cbdata,
                             error, prebound);
}

void NetSnmpEngine::Unlisten()
{
    if (receiver_)
        receiver_->Stop();
}

bool NetSnmpEngine::IsListening() const
{
    return receiver_ && receiver_->IsRunning();
}

QString NetSnmpEngine::ListenerDescribe() const
{
    return receiver_ ? receiver_->Describe() : QString();
}

bool NetSnmpEngine::ReplyInform(const EnginePdu &reply, const QString &address,
                                unsigned short port, QString *error)
{
    if (!receiver_)
    {
        *error = QObject::tr("The trap receiver is not running");
        return false;
    }
    return receiver_->ReplyInform(reply, address, port, error);
}

bool NetSnmpEngine::LocalEngineId(const QByteArray &engineId,
                                  unsigned int boots, QString *error)
{
    // The boots parameter is the caller's policy record; the library
    // keeps its own boot count (the distro build does not export the
    // setter, spike S6), and the LCD record seeds from it.
    Q_UNUSED(boots)
    Q_UNUSED(error)
    NetSnmpRuntime::SetEngineIdentity(engineId);
    return true;
}

namespace {

/* The boot-counter file's lines: "<hex engine id> <counter>", '#'
 * comments (the snmp++ v3.cpp format both engines read and write, so
 * the counters survive the stage-6 flip). */
QString HexEncode(const QByteArray &bytes)
{
    return QString::fromLatin1(bytes.toHex());
}

QByteArray HexDecode(const QString &hex)
{
    return QByteArray::fromHex(hex.toLatin1());
}

}  // namespace

unsigned int NetSnmpEngine::BootCounterLoad(const QString &path,
                                            const QByteArray &engineId,
                                            QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly | QIODevice::Text))
        return 0;   // a first start: the counter begins at zero
    const QString wanted = HexEncode(engineId);
    QTextStream stream(&file);
    while (!stream.atEnd())
    {
        const QString line = stream.readLine().trimmed();
        if (line.isEmpty() || line.startsWith(QLatin1Char('#')))
            continue;
        const QStringList fields = line.split(QLatin1Char(' '));
        if (fields.size() != 2 || fields.first() != wanted)
            continue;
        bool ok = false;
        const unsigned int boots = fields.last().toUInt(&ok);
        if (!ok)
        {
            *error = QObject::tr("the boot counter entry is not a number");
            return 0;
        }
        return boots;
    }
    return 0;   // no entry for this installation: a first start
}

bool NetSnmpEngine::BootCounterSave(const QString &path,
                                    const QByteArray &engineId,
                                    unsigned int boots, QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadWrite | QIODevice::Text))
    {
        *error = QObject::tr("the file could not be opened");
        return false;
    }
    const QString wanted = HexEncode(engineId);

    QStringList lines;
    bool found = false;
    QTextStream stream(&file);
    while (!stream.atEnd())
    {
        const QString line = stream.readLine();
        const QString trimmed = line.trimmed();
        if (trimmed.isEmpty() || trimmed.startsWith(QLatin1Char('#')))
        {
            lines.append(line);
            continue;
        }
        const QStringList fields = trimmed.split(QLatin1Char(' '));
        if (fields.size() == 2 && fields.first() == wanted)
        {
            lines.append(wanted + QLatin1Char(' ') + QString::number(boots));
            found = true;
        }
        else
        {
            lines.append(line);
        }
    }
    if (!found)
        lines.append(wanted + QLatin1Char(' ') + QString::number(boots));

    file.resize(0);
    QTextStream out(&file);
    for (const QString &line : lines)
        out << line << Qt::endl;
    return true;
}


/* The optional seventh store line a user record may carry: the
 * trap-sender engine binding. "-" is none; "0x" plus hex bytes is
 * the sender's engine ID. Bare-hex name lines never match either
 * shape, so seven-line and six-line records coexist without a
 * version marker. */
static bool IsUserBindingLine(const QString &line)
{
    const QString t = line.trimmed();
    return t == QLatin1String("-") || t.startsWith(QLatin1String("0x"));
}
bool NetSnmpEngine::SeedUsers(const QString &path, QString *error)
{
    /* The stored user file is the snmp++ USM name table's format (the
     * stage-1 adapter wrote it): one user is six lines - the user name,
     * the security name, the auth password, the priv password (each
     * hex), then the auth and priv protocol id strings ("HMAC-SHA",
     * "AES128", ... or "none"). The passphrases localize against this
     * installation's identity here, the way the profile dialog adds
     * them. */
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly | QIODevice::Text))
    {
        *error = QObject::tr("the user file could not be opened");
        return false;
    }

    const QStringList id_strings{
        QStringLiteral("none"),
        QStringLiteral("HMAC-MD5"),          QStringLiteral("HMAC-SHA"),
        QStringLiteral("HMAC-128-SHA-224"),  QStringLiteral("HMAC-192-SHA-256"),
        QStringLiteral("HMAC-256-SHA-384"),  QStringLiteral("HMAC-384-SHA-512"),
    };
    const QStringList priv_strings{
        QStringLiteral("none"),   QStringLiteral("DES"),
        QStringLiteral("IDEA"),   QStringLiteral("3DESEDE"),
        QStringLiteral("AES128"), QStringLiteral("AES192"),
        QStringLiteral("AES256"),
    };

    QStringList lines;
    QTextStream stream(&file);
    while (!stream.atEnd())
        lines.append(stream.readLine());

    QVector<EngineUsmUser> parsed;
    int failures = 0;
    for (int i = 0; i + 5 < lines.size(); i += 6)
    {
        const QByteArray name = HexDecode(lines.at(i));
        const QByteArray secName = HexDecode(lines.at(i + 1));
        const QByteArray authPass = HexDecode(lines.at(i + 2));
        const QByteArray privPass = HexDecode(lines.at(i + 3));
        const int authProto = id_strings.indexOf(lines.at(i + 4).trimmed());
        const int privProto = priv_strings.indexOf(lines.at(i + 5).trimmed());
        if (authProto < 0 || privProto < 0)
        {
            failures++;
            // Skip this record's optional binding line too, if the
            // writer that produced it was this version.
            i += (i + 6 < lines.size() && IsUserBindingLine(lines.at(i + 6)))
                ? 1 : 0;
            continue;
        }
        EngineUsmUser user;
        user.name = QString::fromUtf8(name);
        user.authProto = authProto;
        user.authPass = QString::fromUtf8(authPass);
        user.privProto = privProto;
        user.privPass = QString::fromUtf8(privPass);
        // The optional seventh line mirrors the profile store's
        // format: "-" (no trap-sender binding) or "0x<hex>" (the
        // sender's engine ID an unconfirmed v3 trap authenticates
        // against). Six-line records from older writers parse
        // unchanged: name lines are bare hex and never match.
        if (i + 6 < lines.size() && IsUserBindingLine(lines.at(i + 6)))
        {
            const QString binding = lines.at(i + 6).trimmed();
            if (binding != QLatin1String("-"))
                user.trapEngineId =
                    QByteArray::fromHex(binding.mid(2).toLatin1());
            i += 1;
        }
        parsed.append(user);
    }

    // Replace the previous local-engine users. net-snmp's
    // usm_create_user_from_session only fills empty key slots, so a
    // changed passphrase would otherwise never reach the library (and a
    // removed user would stay usable by the trap receiver). Remove only
    // the names this engine seeded: a simulated agent's peer users live
    // in the same process-wide USM table and must survive.
    u_char localId[USM_MAX_ID_LENGTH];
    const size_t localLen = snmpv3_get_engineID(localId, sizeof(localId));
    for (const EngineUsmUser &old : users_)
    {
        if (localLen == 0)
            break;
        const QByteArray oldName = old.name.toUtf8();
        struct usmUser *row =
            usm_get_user(localId, localLen, oldName.constData());
        if (row)
        {
            usm_remove_user(row);
            usm_free_user(row);
        }
    }
    users_ = parsed;
    // A session bound to the old credentials must not be reused with
    // the new table: the profile name may be unchanged while the
    // passphrase or protocol changed.
    CloseSession();
    for (const EngineUsmUser &user : users_)
    {
        if (!SeedUsmUser(user))
            failures++;
    }
    if (failures)
        *error = QObject::tr("%1 user record(s) could not be seeded")
                     .arg(failures);
    return failures == 0;
}

}  // namespace SnmpB
