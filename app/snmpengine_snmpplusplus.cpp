// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "snmpengine_snmpplusplus.h"
#include "snmpengine_snmpplusplus_conv.h"
#include "snmpcompat.h"

#include <snmp_pp/tcp_transport_mapping.h>
#include <snmp_pp/tls_transport_mapping.h>

namespace SnmpB {

SnmpPlusPlusEngine::SnmpPlusPlusEngine(QObject *parent)
    : QObject(parent), session_(this)
{
}

SnmpPlusPlusEngine::~SnmpPlusPlusEngine() = default;

void SnmpPlusPlusEngine::Pump()
{
    session_.Pump();
}

void SnmpPlusPlusEngine::RearmPump()
{
    session_.RearmPump();
}

void SnmpPlusPlusEngine::SuspendDeadline()
{
    session_.SuspendDeadline();
}

bool SnmpPlusPlusEngine::ShuttingDown() const
{
    return session_.ShuttingDown();
}

namespace {

/* The snmp++ trampoline's delivery wrapper: the engine, the callback
 * and the caller's context. One delivery per queued request -
 * response, timeout, or the shutdown storm - and the wrapper dies
 * there. */
struct SendWrapper
{
    SnmpPlusPlusEngine *engine;
    SnmpB::ResponseFn fn;
    void *user;
};



/* Snmp::error_msg plus the TLS transport's own reason, the wording the
 * legacy Agent::ErrorText produces (mirrored so the seam's failures
 * read the same; the separator matches the original byte for byte). */
QString StatusText(int status, bool tls_configured,
                   const QString &tls_detail)
{
    QString text = Snmp::error_msg(status);
    if ((status == SNMP_CLASS_TL_FAILED) ||
        (status == SNMP_CLASS_TL_UNSUPPORTED) ||
        (status == SNMP_CLASS_TIMEOUT && tls_configured))
    {
        if (!tls_detail.isEmpty() && !text.contains(tls_detail))
            text += QStringLiteral(" \xe2\x80\x94 ") + tls_detail;
    }
    return text;
}

}  // namespace

bool SnmpPlusPlusEngine::Open(const EngineTarget &target, QString *error)
{
    const QByteArray address_bytes = target.addressText.toLatin1();

    /* The address type selects the transport mapping: UdpAddress the
     * datagram mapping, TcpAddress the RFC 3430 client (ADR 0006),
     * TlsAddress TLSTM (ADR 0008). */
    UdpAddress udp_address;
    TcpAddress tcp_address;
    TlsAddress tls_address;
    Address *address = nullptr;
    switch (target.transport)
    {
    case EngineTarget::Transport::Tls:
        tls_address = TlsAddress(address_bytes.constData());
        address = &tls_address;
        break;
    case EngineTarget::Transport::Tcp:
        tcp_address = TcpAddress(address_bytes.constData());
        address = &tcp_address;
        break;
    case EngineTarget::Transport::Udp:
        udp_address = UdpAddress(address_bytes.constData());
        address = &udp_address;
        break;
    }

    if (!address->valid())
    {
        *error = QObject::tr("Invalid address or DNS name: %1")
                     .arg(target.addressText.section('/', 0, 0));
        return false;
    }

    if (target.transport == EngineTarget::Transport::Tls &&
        !EnsureTlsMappings(target.tls, target.timeout, error))
        return false;

    /* The stream connect bound (the ConfigureTransport body): no longer
     * than the profile's timeout, so a filtered port fails inside the
     * user's own budget instead of the kernel's SYN timeout. */
    if (target.transport != EngineTarget::Transport::Udp)
    {
        const unsigned int milliseconds =
            static_cast<unsigned int>(qMax(1, target.timeout)) * 1000u;
        const Address::addr_type type =
            (target.transport == EngineTarget::Transport::Tls)
                ? Address::type_tls
                : Address::type_tcp;

        const std::vector<TransportMapping *> &mappings =
            Sess()->get_transport_mappings();
        for (TransportMapping *mapping : mappings)
        {
            if (mapping && (mapping->get_addr_type() == type) &&
                (mapping->get_address().get_ip_version() ==
                 address->get_ip_version()))
            {
                if (TcpTransportMapping *tcp =
                        dynamic_cast<TcpTransportMapping *>(mapping))
                {
                    snmpb::SetConnectTimeout(tcp, milliseconds);
                    snmpb::SetReceiveTimeout(tcp, milliseconds);
                }
                else if (TLSTM *tls = dynamic_cast<TLSTM *>(mapping))
                    tls->set_connect_timeout(milliseconds);
            }
        }
    }

    /* The target, version by version (the ConfigTargetFromSettings
     * fields): v3 speaks USM - or TSM over TLS - to a UTarget, v1/v2c
     * community to a CTarget. */
    if (target.version == EngineVersion::V3)
    {
        auto *utarget = new UTarget(*address);
        if (target.transport == EngineTarget::Transport::Tls)
        {
            // RFC 5591: the certificate, not a USM user, is the identity.
            utarget->set_security_model(SNMP_SECURITY_MODEL_TSM);
            utarget->set_security_name(
                target.tls.securityName.toUtf8().constData());
        }
        else
        {
            utarget->set_security_model(SNMP_SECURITY_MODEL_USM);
            utarget->set_security_name(
                target.securityName.toUtf8().constData());
        }
        target_.reset(utarget);
    }
    else
    {
        auto *ctarget = new CTarget(*address);
        // Communities go on the wire as UTF-8 bytes (RFC 3411's
        // SnmpAdminString); byte-exactness is the profile's contract.
        ctarget->set_readcommunity(
            target.readCommunity.toUtf8().constData());
        ctarget->set_writecommunity(
            target.writeCommunity.toUtf8().constData());
        target_.reset(ctarget);
    }

    switch (target.version)
    {
    case EngineVersion::V1:  target_->set_version(version1);  break;
    case EngineVersion::V2c: target_->set_version(version2c); break;
    case EngineVersion::V3:  target_->set_version(version3);  break;
    }
    target_->set_retry(target.retries);
    target_->set_timeout(100 * target.timeout);
    has_target_ = true;

    /* The RFC 5343 discovery for TLS without an explicit engine ID
     * (the EnsureTlsContext cache, per address:port). */
    if (target.version == EngineVersion::V3 &&
        target.transport == EngineTarget::Transport::Tls &&
        target.contextEngineId.isEmpty())
    {
        QByteArray engineId = tls_engine_ids_.value(target.addressText);
        if (engineId.isEmpty() &&
            !DiscoverEngineId(target, &engineId, error))
            return false;
        tls_engine_ids_.insert(target.addressText, engineId);
    }

    bound_ = target;
    return true;
}

void SnmpPlusPlusEngine::Close()
{
    target_.reset();
    has_target_ = false;
}

EngineStatus SnmpPlusPlusEngine::SendBlocking(const EnginePdu &request,
                                              EnginePdu *response,
                                              QString *statusText)
{
    if (!has_target_)
    {
        *statusText = QObject::tr("The engine is not bound to a target");
        return EngineStatus::Failure;
    }

    Pdu pdu;
    if (!BuildRequestPdu(request, &pdu, statusText))
        return EngineStatus::Failure;
    /* One wire call per command (the legacy blocking body's switch,
     * now the only one): GetBulk carries the page budget from the
     * request, the rest are single-varbind forms. */
    int status;
    switch (request.type)
    {
    case EnginePduType::Get:
        status = Sess()->get(pdu, *target_);
        break;
    case EnginePduType::GetNext:
        status = Sess()->get_next(pdu, *target_);
        break;
    case EnginePduType::GetBulk:
        status = Sess()->get_bulk(pdu, *target_, request.nonrepeaters,
                                  request.maxrepetitions);
        break;
    case EnginePduType::Set:
        status = Sess()->set(pdu, *target_);
        break;
    default:
        *statusText = QObject::tr("The request is not a command the "
                                  "engine can send");
        return EngineStatus::Failure;
    }

    /* snmp++'s blocking convention (uxsnmp.cpp): 0..18 is an answered
     * PDU - 0 success, 1..18 the response's error status. Anything
     * below is a class code (timeout, transport, MP/USM). */
    if (status >= SNMP_CLASS_SUCCESS && status <= 18)
    {
        *response = ToEnginePdu(pdu);
        return EngineStatus::Answered;
    }

    *statusText = StatusText(status, tls_configured_, TlsLastError());

    if (status == SNMP_CLASS_TIMEOUT)
        return EngineStatus::Timeout;
    if (status == SNMP_CLASS_TL_FAILED)
        return EngineStatus::TransportFailure;
    if (status == SNMP_CLASS_TL_UNSUPPORTED)
        return EngineStatus::TransportUnsupported;
    if (status == SNMP_CLASS_TL_IN_USE)
        return EngineStatus::TransportInUse;
    if (status == SNMP_CLASS_TL_ACCESS_DENIED)
        return EngineStatus::TransportAccessDenied;
    return EngineStatus::Failure;
}

bool SnmpPlusPlusEngine::EnsureTlsMappings(const TlsSettings &wanted,
                                           int timeout, QString *error)
{
    if (tls_configured_ && wanted == tls_settings_)
        return true;

    if (!wanted.Validate(error))
        return false;

    const QByteArray cert = wanted.certFile.toLocal8Bit();
    const QByteArray key =
        (wanted.keyFile.isEmpty() ? wanted.certFile : wanted.keyFile)
            .toLocal8Bit();
    const QByteArray ca = wanted.caFile.toLocal8Bit();
    const QByteArray passphrase = wanted.passphrase.toLocal8Bit();
    const QByteArray identity = wanted.identity.toLocal8Bit();

    tls_callback_.SetPin(wanted.pin.toLatin1());

    // One mapping per address family: the session selects a mapping by
    // address type and IP version, and TLSTM is a client and a server
    // in one object. Port 0 means "never listen"; bind addresses are
    // selectors only.
    const char *families[] = { "0.0.0.0", "::" };
    std::vector<TransportMapping *> mappings;
    for (const char *family : families)
    {
        TLSTM *tls = new TLSTM(TcpAddress(family), cert.constData(),
                               key.constData(), ca.constData(),
                               &tls_callback_);
        tls->set_key_passphrase(passphrase.constData());
        tls->set_min_tls_version(wanted.minVersion == 13 ? "TLSv1.3"
                                                         : "TLSv1.2");
        if (!identity.isEmpty())
            tls->set_server_identity(identity.constData());
        tls->set_verify_server_identity(wanted.verifyIdentity);
        tls->set_connect_timeout(
            static_cast<unsigned int>(qMax(1, timeout)) * 1000u);
        mappings.push_back(tls);
    }

    Sess()->ReplaceTlsMappings(mappings);
    // The new connection's socket joins the session's fd set; the next
    // send would arm it anyway, but a TLS reconfiguration without an
    // immediate send is possible and the old fd must not linger.
    RearmPump();
    tls_settings_ = wanted;
    tls_configured_ = true;
    return true;
}

void SnmpPlusPlusEngine::ResetTlsMappings()
{
    // A dead TLS socket is watched by a notifier; drop it now (this is
    // a failure path - no send follows that would re-derive the fd
    // set), so the next request rebuilds the mappings and reconnects.
    Sess()->RemoveTlsMappings();
    RearmPump();
    tls_configured_ = false;
    tls_engine_ids_.clear();
}

QString SnmpPlusPlusEngine::TlsLastError()
{
    for (TransportMapping *mapping : Sess()->get_transport_mappings())
    {
        if (!mapping || mapping->get_addr_type() != Address::type_tls)
            continue;
        if (TLSTM *tls = dynamic_cast<TLSTM *>(mapping))
        {
            const std::string &reason = tls->get_last_error();
            if (!reason.empty())
                return QString::fromStdString(reason);
        }
    }
    return QString();
}

bool SnmpPlusPlusEngine::DiscoverEngineId(const EngineTarget &target,
                                          QByteArray *engineId,
                                          QString *error)
{
    // RFC 5591 has no authoritative engine ID and no discovery of its
    // own. RFC 5343 is the interoperable way to learn it: send a GET of
    // snmpEngineID.0 with the well-known localEngineID as
    // contextEngineID. snmp++ fills that value when the PDU's
    // contextEngineID is empty.
    Pdu discovery;
    Vb vb;
    vb.set_oid("1.3.6.1.6.3.10.2.1.1.0");
    discovery += vb;
    discovery.set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);

    const QByteArray address_bytes = target.addressText.toLatin1();
    TlsAddress tls_address(address_bytes.constData());
    UTarget probe(tls_address);
    probe.set_version(version3);
    probe.set_retry(0);
    // Discovery is one small round trip; never hold the window for the
    // full profile timeout when the agent does not answer it.
    probe.set_timeout(qMin(qMax(1, target.timeout), 2) * 100);
    probe.set_security_model(SNMP_SECURITY_MODEL_TSM);
    probe.set_security_name(target.tls.securityName.toUtf8().constData());

    const int status = Sess()->get(discovery, probe);
    if (status != SNMP_CLASS_SUCCESS)
    {
        // A generic timeout is ambiguous: the connection may never have
        // come up (wrong port, firewall, TLS alert swallowed) or it may
        // have come up and the agent simply does not answer
        // snmpEngineID.0. Both need an answer, and the manual override
        // fixes the second one, so the message names both possibilities
        // instead of guessing.
        if (status == SNMP_CLASS_TIMEOUT)
        {
            *error = QObject::tr("The agent at %1:%2 did not answer the "
                                 "RFC 5343 engine-ID request:\n%3\n\n"
                                 "Either the TLS connection never came up, "
                                 "or it did and the agent does not answer "
                                 "snmpEngineID.0. Check that the agent "
                                 "serves TLS on that port, and that it "
                                 "trusts this client certificate; if both "
                                 "hold, enter the agent's engine ID in the "
                                 "profile's SNMPv3 context field.")
                         .arg(target.addressText.section('/', 0, 0))
                         .arg(target.addressText.section('/', 1))
                         .arg(StatusText(status, tls_configured_,
                                         TlsLastError()));
            return false;
        }

        // Anything else is a transport verdict about the connection
        // itself.
        *error = QObject::tr("The TLS connection to %1:%2 failed before "
                             "the engine ID exchange:\n%3\n\nCheck that "
                             "the agent accepts TLS on that port, and "
                             "that it trusts this client certificate.")
                     .arg(target.addressText.section('/', 0, 0))
                     .arg(target.addressText.section('/', 1))
                     .arg(StatusText(status, tls_configured_,
                                     TlsLastError()));
        return false;
    }
    if (discovery.get_vb_count() < 1)
    {
        *error = QObject::tr("The agent's engine ID reply contained no "
                             "varbind.\n\nEnter the agent's engine ID in "
                             "the profile's SNMPv3 context field.");
        return false;
    }

    Vb reply;
    discovery.get_vb(reply, 0);
    Oid oid;
    reply.get_oid(oid);
    if (oid != Oid("1.3.6.1.6.3.10.2.1.1.0"))
    {
        *error = QObject::tr("The agent answered the engine ID request "
                             "with %1.\n\nEnter the agent's engine ID in "
                             "the profile's SNMPv3 context field.")
                     .arg(QString::fromLatin1(oid.get_printable()));
        return false;
    }

    OctetStr value;
    reply.get_value(value);
    if (value.len() == 0)
    {
        *error = QObject::tr("The agent returned an empty engine ID.\n\n"
                             "Enter the agent's engine ID in the "
                             "profile's SNMPv3 context field.");
        return false;
    }
    *engineId = QByteArray(reinterpret_cast<const char *>(value.data()),
                           static_cast<int>(value.len()));
    return true;
}

bool SnmpPlusPlusEngine::BuildRequestPdu(const EnginePdu &request, Pdu *pdu,
                                         QString *error)
{
    /* The varbinds, values rebuilt from the neutral payload (the
     * round trip is exact for every type the varbind editor builds).
     * The GET family sends valueless varbinds; SET carries the editor's
     * typed values. */
    for (const EngineVb &evb : request.vbs)
    {
        Vb vb(Oid(evb.oid.toLatin1().constData()));
        FromEngineVb(evb, &vb);
        *pdu += vb;
    }

    if (bound_.version == EngineVersion::V3)
    {
        if (bound_.transport == EngineTarget::Transport::Tls)
        {
            // TLS provides authentication and privacy; asking for less
            // would make the agent's TSM reject the message (RFC 5591
            // section 4.2.1).
            pdu->set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);
        }
        else if (bound_.securityLevel == 0 /*"noAuthNoPriv"*/)
            pdu->set_security_level(SNMP_SECURITY_LEVEL_NOAUTH_NOPRIV);
        else if (bound_.securityLevel == 1 /*"authNoPriv"*/)
            pdu->set_security_level(SNMP_SECURITY_LEVEL_AUTH_NOPRIV);
        else
            pdu->set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);

        pdu->set_context_name(bound_.contextName.toUtf8().constData());

        // The profile's context engine ID is decoded octets; an empty
        // one over TLS is the discovery result from Open.
        QByteArray ctx_engine_id = bound_.contextEngineId;
        if (ctx_engine_id.isEmpty() &&
            bound_.transport == EngineTarget::Transport::Tls)
            ctx_engine_id = tls_engine_ids_.value(bound_.addressText);
        if (!ctx_engine_id.isEmpty())
            pdu->set_context_engine_id(OctetStr(
                reinterpret_cast<const unsigned char *>(
                    ctx_engine_id.constData()),
                static_cast<unsigned long>(ctx_engine_id.size())));
    }

    return true;
}

void SnmpPlusPlusEngine::AdapterCallback(int reason, Snmp *, Pdu &pdu,
                                         SnmpTarget &, void *cd)
{
    auto *wrapper = static_cast<SendWrapper *>(cd);
    if (!wrapper)
        return;

    const EngineEvent event = EventFromReason(reason);
    QString detail;
    if (event != EngineEvent::Response &&
        event != EngineEvent::Notification)
        detail = StatusText(reason, wrapper->engine->tls_configured_,
                            wrapper->engine->TlsLastError());

    wrapper->fn(event, ToEnginePdu(pdu), detail, wrapper->user);
    delete wrapper;
}

bool SnmpPlusPlusEngine::SendAsync(const EnginePdu &request,
                                   ResponseFn callback, void *cbdata,
                                   QString *error)
{
    if (!has_target_)
    {
        *error = QObject::tr("The engine is not bound to a target");
        return false;
    }

    Pdu pdu;
    if (!BuildRequestPdu(request, &pdu, error))
        return false;

    auto *wrapper = new SendWrapper{this, std::move(callback), cbdata};
    int status = SNMP_CLASS_INTERNAL_ERROR;
    switch (request.type)
    {
    case EnginePduType::Get:
        status = Sess()->get(pdu, *target_, AdapterCallback, wrapper);
        break;
    case EnginePduType::GetNext:
        status = Sess()->get_next(pdu, *target_, AdapterCallback, wrapper);
        break;
    case EnginePduType::GetBulk:
        status = Sess()->get_bulk(pdu, *target_, request.nonrepeaters,
                                  request.maxrepetitions, AdapterCallback,
                                  wrapper);
        break;
    case EnginePduType::Set:
        status = Sess()->set(pdu, *target_, AdapterCallback, wrapper);
        break;
    default:
        delete wrapper;
        *error = QObject::tr("This operation is not routed through the "
                             "engine yet");
        return false;
    }
    if (status != SNMP_CLASS_SUCCESS)
    {
        // The message processor refused the message before it was
        // queued: no callback can ever fire (the wrapper dies here).
        delete wrapper;
        *error = StatusText(status, tls_configured_, TlsLastError());
        return false;
    }
    return true;
}

EngineEvent SnmpPlusPlusEngine::EventFromReason(int reason)
{
    switch (reason)
    {
    case SNMP_CLASS_ASYNC_RESPONSE:   return EngineEvent::Response;
    case SNMP_CLASS_NOTIFICATION:     return EngineEvent::Notification;
    case SNMP_CLASS_TIMEOUT:          return EngineEvent::Timeout;
    case SNMP_CLASS_TL_FAILED:        return EngineEvent::TransportFailure;
    case SNMP_CLASS_TL_UNSUPPORTED:   return EngineEvent::TransportUnsupported;
    case SNMP_CLASS_TL_IN_USE:        return EngineEvent::TransportInUse;
    case SNMP_CLASS_TL_ACCESS_DENIED: return EngineEvent::TransportAccessDenied;
    case SNMP_CLASS_SESSION_DESTROYED:return EngineEvent::SessionDestroyed;
    default:                          return EngineEvent::Failure;
    }
}

QString SnmpPlusPlusEngine::TargetLabel() const
{
    if (!has_target_)
        return QStringLiteral("the agent");
    GenAddress address;
    if (!target_->get_address(address) || !address.valid())
        return QStringLiteral("the agent");
    return QString::fromLatin1(address.get_printable());
}

bool SnmpPlusPlusEngine::Listen(const QStringList &specs,
                                const QVector<EngineUsmUser> &users,
                                TrapFn callback, void *cbdata, QString *error)
{
    // The users param is the net-snmp receiver's seeding contract; this
    // engine's USM users live in the session's own v3MP (loaded from
    // the profile store) and stage 5 reconciles the two. Unused here.
    Q_UNUSED(users)

    if (!traps_)
        traps_.reset(new TrapReceiver(Sess(), this));

    trap_fn_ = std::move(callback);
    trap_cbdata_ = cbdata;
    traps_->SetCallbacks(&SnmpPlusPlusEngine::TrapArrived,
                         &SnmpPlusPlusEngine::TrapRejected, this);

    QVector<UdpAddress> addresses;
    for (const QString &spec : specs)
    {
        // "udp:162" binds all IPv4 interfaces, "udp6:162" all IPv6 -
        // the same all-interface rule StartTrapReceiver applied.
        const QString transport = spec.section(':', 0, 0);
        bool port_ok = false;
        const int port = spec.section(':', 1).toInt(&port_ok);
        if (!port_ok || port <= 0 || port > 65535)
        {
            *error = QObject::tr("Invalid trap listener specification: %1")
                         .arg(spec);
            return false;
        }
        UdpAddress address(transport == QStringLiteral("udp6")
                               ? "::"
                               : "0.0.0.0");
        address.set_port(static_cast<unsigned short>(port));
        addresses.append(address);
    }

    if (!traps_->Start(addresses, error))
    {
        traps_->SetCallbacks(nullptr, nullptr, nullptr);
        return false;
    }
    return true;
}

void SnmpPlusPlusEngine::Unlisten()
{
    if (traps_)
        traps_->Stop();
}

bool SnmpPlusPlusEngine::IsListening() const
{
    return traps_ && traps_->IsRunning();
}

QString SnmpPlusPlusEngine::ListenerDescribe() const
{
    return traps_ ? traps_->Describe() : QString();
}

void SnmpPlusPlusEngine::TrapArrived(void *context, SnmpSocket fd, Pdu &pdu,
                                     SnmpTarget &target)
{
    auto *self = static_cast<SnmpPlusPlusEngine *>(context);
    if (!self || !self->trap_fn_)
        return;

    EngineNotification note;
    note.pdu = ToEnginePdu(pdu);

    // The effective source: a v1 trap's embedded agent wins over the
    // UDP source (a forwarder or a NAT shows itself there, not the
    // agent).
    QString from;
    GenAddress addr;
    target.get_address(addr);
    // The effective source: a v1 trap's embedded agent wins over the
    // UDP source (a forwarder or a NAT shows itself there, not the
    // agent).
    QString address;
    unsigned short port = 0;
    if (addr.valid())
    {
        address = QString::fromLatin1(
            IpAddress(addr).get_printable());
        port = static_cast<unsigned short>(addr.get_port());
    }
    if (!note.pdu.v1AgentAddress.isEmpty())
    {
        // The embedded agent carries no port of its own; the UDP source
        // port still names the arrival socket.
        address = note.pdu.v1AgentAddress;
    }
    note.sourceAddress = address;
    note.sourcePort = port;

    note.version = target.get_version() == version1
                       ? EngineVersion::V1
                   : target.get_version() == version2c ? EngineVersion::V2c
                                                       : EngineVersion::V3;
    if (target.get_type() == SnmpTarget::type_ctarget)
        note.community = QString::fromUtf8(
            static_cast<const CTarget &>(target).get_readcommunity());
    else
        note.securityLevel = pdu.get_security_level();

    // The reply parameters travel with the source: an INFORM is answered
    // on the socket it arrived on, with the message parameters it
    // arrived with.
    ReplyTarget reply;
    if (target.get_type() == SnmpTarget::type_ctarget)
        reply.target.reset(new CTarget(static_cast<const CTarget &>(target)));
    else
        reply.target.reset(new UTarget(static_cast<const UTarget &>(target)));
    reply.fd = fd;
    self->reply_targets_[note.sourceAddress + ':' +
                         QString::number(note.sourcePort)] = std::move(reply);

    self->trap_fn_(note, self->trap_cbdata_);
}

void SnmpPlusPlusEngine::TrapRejected(void *context, int status,
                                      const UdpAddress &from)
{
    auto *self = static_cast<SnmpPlusPlusEngine *>(context);
    if (!self || !self->trap_fn_)
        return;

    EngineNotification note;
    note.detail = StatusText(status, self->tls_configured_,
                             self->TlsLastError());
    note.sourceAddress = QString::fromLatin1(
        IpAddress(from).get_printable());
    note.sourcePort = static_cast<unsigned short>(from.get_port());
    self->trap_fn_(note, self->trap_cbdata_);
}

bool SnmpPlusPlusEngine::ReplyInform(const EnginePdu &reply,
                                     const QString &address,
                                     unsigned short port, QString *error)
{
    if (!traps_)
    {
        *error = QObject::tr("The trap receiver is not running");
        return false;
    }

    const auto it =
        reply_targets_.find(address + ':' + QString::number(port));
    {
        *error = QObject::tr("No notification arrived from %1")
                     .arg(address + ':' + QString::number(port));
        return false;
    }

    // The reply PDU: the inform's varbinds (the app has already added
    // the RFC 3417 sysUpTime.0 and snmpTrapOID.0) and its request id;
    // Reply stamps the RESPONSE type and encodes with the arriving
    // message's parameters.
    Pdu out;
    for (const EngineVb &evb : reply.vbs)
    {
        Vb vb(Oid(evb.oid.toLatin1().constData()));
        FromEngineVb(evb, &vb);
        out += vb;
    }
    out.set_request_id(reply.requestId);

    const int status =
        traps_->Reply(it->second.fd, out, *it->second.target);
    if (status != SNMP_CLASS_SUCCESS)
    {
        *error = StatusText(status, tls_configured_, TlsLastError());
        return false;
    }
    return true;
}

bool SnmpPlusPlusEngine::LocalEngineId(const QByteArray &engineId,
                                       unsigned int boots, QString *error)
{
    OctetStr id(reinterpret_cast<const unsigned char *>(
                    engineId.constData()),
                static_cast<unsigned long>(engineId.size()));
    int status = SNMPv3_MP_OK;
    v3MP *v3mp = new v3MP(id, boots, status);
    if (status != SNMPv3_MP_OK)
    {
        delete v3mp;
        *error = QString::fromLatin1(Snmp::error_msg(status));
        return false;
    }
    // Snmp was constructed before this identity existed, so it holds
    // no v3MP; without the adoption the first v3 request dereferences
    // a null engine (v3MP::get_security_model) and the process dies;
    // v2c never looks at the pointer, which is why it went unnoticed.
    session_.AdoptV3MP(v3mp);
    session_.Sess()->set_mpv3(v3mp);

    // Bound the engine-ID discovery cache explicitly instead of living
    // with the library default (50 000 entries): a GUI debugger talks
    // to a handful of agents, not a fleet. The USM time table holds
    // entries that *unauthenticated* received messages create during
    // engine discovery, and the limit is what stops an unauthenticated
    // peer from growing it without bound (the library's own header
    // cites CWE-770). Entries for engines that sent an authenticated
    // message are never evicted by the limit, so tightening it cannot
    // break an agent we actually talk to. The v3MP engine-ID table
    // (the other growth surface, for RESPONSE/REPORT engine IDs) has
    // the same kind of knob, but its member is private in this snmp++
    // version and only add_to_engine_id_table() is exposed, so its
    // default of 50 000 stands -- an upstream note, not app-fixable.
    if (USM *usm = session_.GetUSMObj())
        usm->set_max_discovered_engine_ids(1024);
    return true;
}

unsigned int SnmpPlusPlusEngine::BootCounterLoad(const QString &path,
                                                 const QByteArray &engineId,
                                                 QString *error)
{
    OctetStr id(reinterpret_cast<const unsigned char *>(
                    engineId.constData()),
                static_cast<unsigned long>(engineId.size()));
    unsigned int boots = 0;
    const int status =
        getBootCounter(path.toLocal8Bit().constData(), id, boots);
    if (status == SNMPv3_OK)
        return boots;
    // Beyond the file-open codes the library reports "no entry for
    // this installation" and similar: a first start, not a failure.
    // The counter simply begins at zero (the app-side policy this
    // replaces warned only on the codes below the file-open mark).
    if (status >= SNMPv3_FILEOPEN_ERROR)
        return boots;
    *error = BootCounterProblem(status);
    return 0;
}

bool SnmpPlusPlusEngine::BootCounterSave(const QString &path,
                                         const QByteArray &engineId,
                                         unsigned int boots, QString *error)
{
    OctetStr id(reinterpret_cast<const unsigned char *>(
                    engineId.constData()),
                static_cast<unsigned long>(engineId.size()));
    const int status =
        saveBootCounter(path.toLocal8Bit().constData(), id, boots);
    if (status == SNMPv3_OK)
        return true;
    *error = BootCounterProblem(status);
    return false;
}

QString SnmpPlusPlusEngine::BootCounterProblem(int status)
{
    switch (status) {
    case SNMPv3_NO_ENTRY_ERROR:
        return QObject::tr("the file has no entry for this installation");
    case SNMPv3_FILEOPEN_ERROR:
        return QObject::tr("the file could not be opened");
    case SNMPv3_TOO_LONG_ERROR:
        return QObject::tr("the stored engine ID is too long");
    case SNMPv3_FILE_ERROR:
        return QObject::tr("the file is damaged");
    case SNMPv3_FILECREATE_ERROR:
        return QObject::tr("the file could not be created (is the "
                           "directory writable?)");
    case SNMPv3_FILERENAME_ERROR:
        return QObject::tr("the new file could not be moved into place");
    default:
        return QObject::tr("status %1").arg(status);
    }
}

bool SnmpPlusPlusEngine::SeedUsers(const QString &path, QString *error)
{
    USM *usm = session_.GetUSMObj();
    if (!usm)
    {
        *error = QObject::tr("The engine has no SNMPv3 user model");
        return false;
    }
    const int loaded = usm->load_users(path.toLocal8Bit().constData());
    if (loaded == SNMPv3_USM_OK)
        return true;
    // The library reports these as bare numbers (the wording this
    // replaces showed the same number); keep them recognizable.
    *error = QString::number(loaded);
    return false;
}

}  // namespace SnmpB


