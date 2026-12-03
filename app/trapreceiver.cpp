// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "trapreceiver.h"

#include <QSocketNotifier>
#include <QStringList>

#include <snmp_pp/snmpmsg.h>

#include <cstring>

#ifndef _WIN32
#include <cerrno>
#include <fcntl.h>
#include <unistd.h>
#endif

#ifdef SNMP_PP_NAMESPACE
using namespace Snmp_pp;
#endif

namespace
{

// ---------------------------------------------------------------------------
// Socket helpers. Small, because the only thing that must be portable here is
// "open a UDP socket, bind it, read it without blocking".
// ---------------------------------------------------------------------------

#ifdef _WIN32
int SocketError() { return WSAGetLastError(); }
void CloseSocket(SnmpSocket fd) { closesocket(fd); }
void SetCloseOnExec(SnmpSocket) {}
void SetNonBlocking(SnmpSocket fd)
{
    u_long mode = 1;
    ioctlsocket(fd, FIONBIO, &mode);
}
#else
int SocketError() { return errno; }
void CloseSocket(SnmpSocket fd) { ::close(fd); }
void SetCloseOnExec(SnmpSocket fd) { fcntl(fd, F_SETFD, FD_CLOEXEC); }
void SetNonBlocking(SnmpSocket fd)
{
    const int flags = fcntl(fd, F_GETFL, 0);
    if (flags >= 0)
        fcntl(fd, F_SETFL, flags | O_NONBLOCK);
}
#endif

// "Nothing to read right now", as opposed to a socket that is broken. Only the
// first kind ends a drain loop; the second disables the listener, because a
// permanently readable-but-unreadable socket is exactly the spin that made
// snmp++'s notify queue unusable.
bool WouldBlock(int error)
{
#ifdef _WIN32
    return (error == WSAEWOULDBLOCK) || (error == WSAECONNRESET) ||
           (error == WSAENETRESET);
#else
    return (error == EAGAIN) || (error == EWOULDBLOCK) || (error == EINTR);
#endif
}

// A bind failure is the one error a user can actually fix (another process has
// the port, or the port is below 1024 and the process is not privileged), so it
// gets a sentence rather than "Transport operation failed".
QString BindErrorText(int error)
{
#ifdef _WIN32
    switch (error) {
    case WSAEADDRINUSE:      return QObject::tr("the port is already in use by another process");
    case WSAEACCES:          return QObject::tr("the port needs a privilege this user does not have");
    case WSAEADDRNOTAVAIL:   return QObject::tr("the address is not an address of this host");
    default: break;
    }
#else
    switch (error) {
    case EADDRINUSE:      return QObject::tr("the port is already in use by another process");
    case EACCES:          return QObject::tr("the port needs a privilege this user does not have "
                                             "(ports below 1024)");
    case EADDRNOTAVAIL:   return QObject::tr("the address is not an address of this host");
    default: break;
    }
#endif
#ifdef _WIN32
    // strerror() does not know Winsock codes.
    return QObject::tr("socket error %1").arg(error);
#else
    return QString::fromLatin1(std::strerror(error));
#endif
}

} // namespace

// ---------------------------------------------------------------------------
// UdpListener -- one bound UDP socket, exposed as a snmp++ TransportMapping so
// a future TCP/TLS listener can be added without touching the receiver.
// ---------------------------------------------------------------------------

class UdpListener : public TransportMapping
{
public:
    explicit UdpListener(const UdpAddress &address)
        : address_(address), fd_(INVALID_SOCKET), error_(0), fatal_(false) {}
    ~UdpListener() override { close(); }

    bool Open();
    int ErrorCode() const { return error_; }
    // The socket failed in a way that will not fix itself; polling it again
    // would only burn CPU.
    bool Fatal() const { return fatal_; }
    QString ErrorText() const { return BindErrorText(error_); }

    SnmpSocket fd() const { return fd_; }

    // "udp:162" / "udp6:162", the way net-snmp writes it.
    QString Where() const
    {
        const bool v6 = address_.get_ip_version() == Address::version_ipv6;
        return QStringLiteral("%1:%2")
            .arg(v6 ? QStringLiteral("udp6") : QStringLiteral("udp"))
            .arg(address_.get_port());
    }

    const Address &get_address() const override { return address_; }

    int send(const Address &address, const unsigned char *message,
             const unsigned int length) override
    {
        if (fd_ == INVALID_SOCKET)
            return SNMP_CLASS_TL_FAILED;

        SocketAddrType socket_address;
        SocketLengthType socket_address_len = sizeof(socket_address);
        if (!address.get_socket_address(
                reinterpret_cast<struct sockaddr *>(&socket_address),
                &socket_address_len))
            return SNMP_CLASS_TL_FAILED;

        if (::sendto(fd_, reinterpret_cast<const char *>(message),
                     static_cast<int>(length), 0,
                     reinterpret_cast<struct sockaddr *>(&socket_address),
                     socket_address_len) < 0)
            return SNMP_CLASS_TL_FAILED;

        return SNMP_CLASS_SUCCESS;
    }

    int recv(Address &address, unsigned char *message, unsigned int &length,
             const unsigned int max_length) override
    {
        if (fd_ == INVALID_SOCKET)
            return SNMP_CLASS_TL_FAILED;

        SocketAddrType from;
        SocketLengthType from_len = sizeof(from);
        const int received = ::recvfrom(fd_,
                                        reinterpret_cast<char *>(message),
                                        static_cast<int>(max_length), 0,
                                        reinterpret_cast<struct sockaddr *>(
                                            &from),
                                        &from_len);
        if (received < 0) {
            if (!WouldBlock(SocketError()))
                fatal_ = true;             // a read error the loop cannot fix
            return SNMP_CLASS_TL_FAILED;   // nothing to hand out either way
        }

        length = (unsigned int)received;

        if (from.ss_family == AF_INET) {
            const struct sockaddr_in *in = (const struct sockaddr_in *)&from;
            UdpAddress peer(inet_ntoa(in->sin_addr));
            peer.set_port(ntohs(in->sin_port));
            address = peer;
        }
#ifdef SNMP_PP_IPv6
        else if (from.ss_family == AF_INET6) {
            const struct sockaddr_in6 *in6 = (const struct sockaddr_in6 *)&from;
            char text[INET6_ADDRSTRLEN + 1];
            if (!inet_ntop(AF_INET6, &in6->sin6_addr, text, sizeof(text)))
                return SNMP_CLASS_ERROR;   // datagram consumed: report, do not hide
            UdpAddress peer(text);
            peer.set_port(ntohs(in6->sin6_port));
            if (in6->sin6_scope_id != 0)
                peer.set_scope(in6->sin6_scope_id);
            address = peer;
        }
#endif
        else {
            return SNMP_CLASS_ERROR;       // consumed, and not an address we know
        }

        return SNMP_CLASS_SUCCESS;
    }

    int close() override
    {
        if (fd_ != INVALID_SOCKET) {
            CloseSocket(fd_);
            fd_ = INVALID_SOCKET;
        }
        return SNMP_CLASS_SUCCESS;
    }

    Address::addr_type get_addr_type() const override { return Address::type_udp; }

    // Listeners are never cloned: the receiver owns exactly one per address.
    TransportMapping *clone() const override { return nullptr; }

private:
    UdpAddress address_;
    SnmpSocket fd_;
    int error_;
    bool fatal_ = false;
};

bool UdpListener::Open()
{
    SocketAddrType socket_address;
    SocketLengthType socket_address_len = sizeof(socket_address);
    if (!address_.get_socket_address((struct sockaddr *)&socket_address,
                                     &socket_address_len)) {
        // Only reachable for an address that failed to parse; keep the message
        // honest instead of reporting strerror(0) ("Success").
        error_ = EINVAL;
        return false;
    }

    fd_ = ::socket(socket_address.ss_family, SOCK_DGRAM, 0);
    if (fd_ == INVALID_SOCKET) {
        error_ = SocketError();
        return false;
    }
    SetCloseOnExec(fd_);

#ifndef _WIN32
    // Windows treats SO_REUSEADDR as "let anyone steal the port", so it is
    // POSIX-only here. On POSIX it makes an immediate restart possible.
    int on = 1;
    setsockopt(fd_, SOL_SOCKET, SO_REUSEADDR, &on, sizeof(on));
#endif

    // "0.0.0.0:162" and "[::]:162" can coexist only when the IPv6 socket is
    // IPv6-only; otherwise the second bind fails with EADDRINUSE on Linux.
#ifdef IPV6_V6ONLY
    int v6only = 1;
    if (socket_address.ss_family == AF_INET6)
        setsockopt(fd_, IPPROTO_IPV6, IPV6_V6ONLY, (const char *)&v6only,
                   sizeof(v6only));
#endif

    if (::bind(fd_, (struct sockaddr *)&socket_address, socket_address_len) < 0) {
        error_ = SocketError();
        close();
        return false;
    }

    // An ephemeral bind (port 0) is only useful if the caller can learn
    // the port the OS chose: read it back into the address, so Where()
    // and Describe() report the port that is actually open.
    SocketAddrType actual;
    SocketLengthType actual_len = sizeof(actual);
    if (::getsockname(fd_, reinterpret_cast<struct sockaddr *>(&actual),
                      &actual_len) == 0)
    {
        if (actual.ss_family == AF_INET)
            address_.set_port(ntohs(reinterpret_cast<struct sockaddr_in *>(
                &actual)->sin_port));
        else if (actual.ss_family == AF_INET6)
            address_.set_port(ntohs(
                reinterpret_cast<struct sockaddr_in6 *>(&actual)->sin6_port));
    }

    SetNonBlocking(fd_);
    return true;
}

// ---------------------------------------------------------------------------
// TrapReceiver
// ---------------------------------------------------------------------------

namespace
{

// Turns one datagram into a notification. Everything security-related stays in
// the library: unloadv3() runs the message through the session's v3MP, so USM
// authentication, privacy and the time window are checked exactly as they are
// for a request.
int ReadOne(Snmp *session, UdpListener *listener, Pdu &pdu, SnmpTarget *&target,
            UdpAddress &from)
{
    unsigned char buffer[MAX_SNMP_PACKET + 1];
    unsigned int length = 0;

    int status = listener->recv(from, buffer, length, MAX_SNMP_PACKET + 1);
    if (status != SNMP_CLASS_SUCCESS)
        return status;                       // socket drained, or unreadable

    if (length == 0)
        return SNMP_CLASS_ERROR;             // an empty datagram is not a message

    SnmpMessage message;
    if (message.load(buffer, length) != SNMP_CLASS_SUCCESS)
        return SNMP_CLASS_ERROR;

    snmp_version version;
    OctetStr community;
    OctetStr engine_id;
    OctetStr security_name;
    long security_model = 0;

    if (message.is_v3_message()) {
        // Reception is started before Agent::Init() creates the v3MP; a trap in
        // that window must be rejected, not dereferenced.
        if (session->get_mpv3() == nullptr)
            return SNMPv3_MP_NOT_INITIALIZED;

        status = message.unloadv3(pdu, version, engine_id, security_name,
                                  security_model, from, *session, nullptr);
        if (status != SNMP_CLASS_SUCCESS)
            return status;

        UTarget *utarget = new UTarget();
        utarget->set_address(from);
        utarget->set_version(version);
        utarget->set_engine_id(engine_id);
        utarget->set_security_name(security_name);
        utarget->set_security_model(security_model);
        target = utarget;
    } else {
        status = message.unload(pdu, community, version);
        if (status != SNMP_CLASS_SUCCESS)
            return status;

        CTarget *ctarget = new CTarget();
        ctarget->set_version(version);
        ctarget->set_address(from);
        ctarget->set_readcommunity(community);
        ctarget->set_writecommunity(community);
        target = ctarget;
    }

    return SNMP_CLASS_SUCCESS;
}

} // namespace

TrapReceiver::TrapReceiver(Snmp *session, QObject *parent)
    : QObject(parent), session_(session), notify_(nullptr), reject_(nullptr),
      context_(nullptr)
{
}

TrapReceiver::~TrapReceiver()
{
    Stop();
}

void TrapReceiver::SetCallbacks(NotifyCallback notify, RejectCallback reject,
                                void *context)
{
    notify_ = notify;
    reject_ = reject;
    context_ = context;
}

bool TrapReceiver::Start(const QVector<UdpAddress> &addresses, QString *error)
{
    Stop();

    for (const UdpAddress &address : addresses) {
        UdpListener *listener = new UdpListener(address);
        if (!listener->Open()) {
            if (error) {
                *error = tr("Cannot listen on %1: %2")
                             .arg(listener->Where(), listener->ErrorText());
            }
            delete listener;
            Stop();                 // all or nothing
            return false;
        }

        listeners_.append(listener);

        QSocketNotifier *notifier =
            new QSocketNotifier((qintptr)listener->fd(), QSocketNotifier::Read, this);
        connect(notifier, &QSocketNotifier::activated, this,
                [this, listener] { Drain(listener); });
        notifiers_.append(notifier);
    }

    return !listeners_.isEmpty();
}

void TrapReceiver::Stop()
{
    for (QSocketNotifier *notifier : notifiers_) {
        notifier->setEnabled(false);
        delete notifier;
    }
    notifiers_.clear();

    for (UdpListener *listener : listeners_) {
        listener->close();
        delete listener;
    }
    listeners_.clear();
}

QString TrapReceiver::Describe() const
{
    QStringList parts;
    for (UdpListener *listener : listeners_)
        parts << listener->Where();
    return parts.join(QStringLiteral(", "));
}

int TrapReceiver::Reply(SnmpSocket fd, Pdu &pdu, SnmpTarget &target)
{
    UdpListener *listener = nullptr;
    for (UdpListener *candidate : listeners_) {
        if (candidate->fd() == fd) {
            listener = candidate;
            break;
        }
    }
    if (!listener)
        return SNMP_CLASS_TL_FAILED;

    // The peer address travels in the target: it is where the INFORM came from.
    GenAddress peer;
    target.get_address(peer);
    if (!peer.valid())
        return SNMP_CLASS_INVALID_ADDRESS;

    pdu.set_type(sNMP_PDU_RESPONSE);

    SnmpMessage message;
    if (target.get_version() == version3) {
        // Only reachable if the originator already knows our engine id: this
        // receiver does not answer discovery probes, see the note in
        // docs/architecture.md.
        if (session_->get_mpv3() == nullptr)
            return SNMPv3_MP_NOT_INITIALIZED;

        OctetStr engine_id;
        session_->get_mpv3()->get_local_engine_id(engine_id);

        OctetStr security_name;
        long security_model = SNMP_SECURITY_MODEL_USM;
        if (target.get_type() == SnmpTarget::type_utarget) {
            UTarget &utarget = static_cast<UTarget &>(target);
            utarget.get_security_name(security_name);
            security_model = utarget.get_security_model();
        }

        if (message.loadv3(session_->get_mpv3(), pdu, engine_id, security_name,
                           static_cast<int>(security_model),
                           version3) != SNMP_CLASS_SUCCESS)
            return SNMP_CLASS_ERROR;
    } else {
        OctetStr community;
        if (target.get_type() == SnmpTarget::type_ctarget)
            community = ((CTarget &)target).get_readcommunity();

        if (message.load(pdu, community, target.get_version()) != SNMP_CLASS_SUCCESS)
            return SNMP_CLASS_ERROR;
    }

    return listener->send(peer, message.data(), (unsigned int)message.len());
}

void TrapReceiver::Drain(UdpListener *listener)
{
    // Bounded: a flood must not starve the UI thread. The notifier fires again
    // for whatever is left, because the socket stays readable.
    for (int i = 0; i < 64; ++i) {
        Pdu pdu;
        SnmpTarget *target = nullptr;
        UdpAddress from;

        const int status = ReadOne(session_, listener, pdu, target, from);

        if (status == SNMP_CLASS_TL_FAILED) {
            if (listener->Fatal()) {
                // A broken socket stays readable forever. Stop polling it and
                // report once, instead of reproducing the 100 % CPU loop this
                // receiver exists to avoid. Drop it from the running set so
                // IsRunning()/Describe() stop claiming reception is live.
                const int index = listeners_.indexOf(listener);
                if (index >= 0)
                {
                    notifiers_[index]->setEnabled(false);
                    notifiers_[index]->deleteLater();
                    notifiers_.remove(index);
                    listeners_.remove(index);
                }
                const QString where = listener->Where();
                delete listener;
                emit ListenerDied(where);
                if (reject_)
                    reject_(context_, SNMP_CLASS_TL_FAILED, from);
            }
            break;              // non-blocking socket is empty
        }

        if (status != SNMP_CLASS_SUCCESS) {
            // The datagram was consumed; only the decoding failed. Say so
            // instead of dropping it, or a v3 trap with an unknown user looks
            // exactly like a network problem.
            if (reject_)
                reject_(context_, status, from);
            continue;
        }

        if (notify_)
            notify_(context_, listener->fd(), pdu, *target);

        delete target;          // created by ReadOne, owned here
    }
}
