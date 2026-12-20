// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QMessageBox>
#include <QContextMenuEvent>
#include <memory>

#include "discovery.h"
#include "discoverywire.h"
#include "discoverytargets.h"
#include "detailstyle.h"
#include "preferences.h"
#include "agent.h"
#include "uimetrics.h"
#include "usmprofile.h"

#include <QDeadlineTimer>
#include <QProgressBar>
#include <cerrno>
#include <QCoreApplication>
#include <QMetaObject>
#include <QMutex>
#include <QWaitCondition>
#include <QHostAddress>
#include <QSet>

#ifndef _WIN32
#include <arpa/inet.h>
#include <netinet/in.h>
#include <sys/socket.h>
#include <sys/select.h>
#include <sys/time.h>
#include <unistd.h>
#else
#include <winsock2.h>
#include <ws2tcpip.h>
#endif

#define DISC_SNMP_V1  "V1"
#define DISC_SNMP_V2C "V2c"
#define DISC_SNMP_V3  "V3"

namespace {

// The two socket worlds behind one vocabulary for the scan below. The
// net-snmp runtime's Init performs the Winsock startup (SOCK_STARTUP);
// Winsock returns UINT_PTR handles, POSIX small integers.
#ifdef _WIN32
typedef SOCKET NativeSocket;
#define SNMPB_BAD_SOCKET INVALID_SOCKET
static NativeSocket OpenDatagramSocket(int family)
{
    return socket(family, SOCK_DGRAM, IPPROTO_UDP);
}
static void CloseNativeSocket(NativeSocket s) { closesocket(s); }
static int SendDatagram(NativeSocket s, const char *data, int length,
                        const sockaddr *to, socklen_t toLen)
{
    return int(sendto(s, data, length, 0, to, int(toLen)));
}
static int ReceiveDatagram(NativeSocket s, char *buffer, int length,
                           sockaddr *from, socklen_t *fromLen)
{
    return int(recvfrom(s, buffer, length, 0, from, fromLen));
}
#else
typedef int NativeSocket;
#define SNMPB_BAD_SOCKET (-1)
static NativeSocket OpenDatagramSocket(int family)
{
    return socket(family, SOCK_DGRAM, 0);
}
static void CloseNativeSocket(NativeSocket s) { close(s); }
static int SendDatagram(NativeSocket s, const char *data, int length,
                        const sockaddr *to, socklen_t toLen)
{
    return int(sendto(s, data, size_t(length), 0, to, toLen));
}
static int ReceiveDatagram(NativeSocket s, char *buffer, int length,
                           sockaddr *from, socklen_t *fromLen)
{
    return int(recvfrom(s, buffer, size_t(length), 0, from, fromLen));
}
#endif

/* No send may hold the scan. macOS can block a send to an address of
 * the local subnet for an unbounded time while it resolves the address
 * (measured on macOS 27.3: one send stayed inside the kernel for more
 * than twenty minutes, the same address went through at once later), so
 * every scan socket gives up on a send after this time; the caller
 * tries such a send once more. */
constexpr int kSendTimeoutMs = 200;

static void SetSendTimeout(NativeSocket s)
{
#ifdef _WIN32
    const DWORD ms = DWORD(kSendTimeoutMs);
    setsockopt(s, SOL_SOCKET, SO_SNDTIMEO,
               reinterpret_cast<const char *>(&ms), sizeof(ms));
#else
    struct timeval limit;
    limit.tv_sec = kSendTimeoutMs / 1000;
    limit.tv_usec = suseconds_t((kSendTimeoutMs % 1000) * 1000);
    setsockopt(s, SOL_SOCKET, SO_SNDTIMEO,
               reinterpret_cast<const char *>(&limit), sizeof(limit));
#endif
}

/* "No device at this address" as the socket reports it: the address
 * request went unanswered, or there is no route to it. Expected for most
 * addresses of a sweep, so these are counted apart from failed sends. */
static bool IsUnreachableError(int error)
{
#ifdef _WIN32
    return error == WSAEADDRNOTAVAIL || error == WSAENETUNREACH ||
           error == WSAEHOSTDOWN || error == WSAEHOSTUNREACH;
#else
    return error == EADDRNOTAVAIL || error == ENETUNREACH ||
           error == EHOSTDOWN || error == EHOSTUNREACH;
#endif
}

static int LastSocketError()
{
#ifdef _WIN32
    return WSAGetLastError();
#else
    return errno;
#endif
}

static QString SocketErrorText(int error)
{
    return qt_error_string(error);
}

// The two v3 Reports that belong to RFC 3414 discovery and time sync.
static const char *const kUnknownEngineOid = "1.3.6.1.6.3.15.1.1.4.0";
static const char *const kNotInTimeWindowOid = "1.3.6.1.6.3.15.1.1.2.0";

struct EngineIdentity
{
    QByteArray engineId;
    quint32 engineBoots = 0;
    quint32 engineTime = 0;
};

struct ReceivedReply
{
    DiscoveryWire::Reply reply;
    QHostAddress from;
    int scopeId = 0;
};

struct PhaseResult
{
    quint64 sent = 0;
    quint64 failed = 0;
    quint64 unreachable = 0;
    QString firstError;
    QVector<ReceivedReply> replies;
    bool aborted = false;
};

static QString TargetKey(const QHostAddress &address, int scopeId)
{
    return address.toString() + QLatin1Char('/') + QString::number(scopeId);
}

static int ScopeFromSockaddr(const sockaddr_storage &from)
{
    if (from.ss_family == AF_INET6)
        return int(reinterpret_cast<const sockaddr_in6 *>(&from)->sin6_scope_id);
    return 0;
}

// A link-local address typed with a zone (%eth0 or %3) keeps it through
// QHostAddress; map that zone to the interface index the sockaddr needs.
static int ScopeIdFor(const QHostAddress &address, int defaultScope)
{
    const QString zone = address.scopeId();
    if (zone.isEmpty())
        return defaultScope;
    bool ok = false;
    const int numeric = zone.toInt(&ok);
    if (ok && numeric > 0)
        return numeric;
    return int(QNetworkInterface::interfaceIndexFromName(zone));
}

/* Both scan sockets: one per enabled family, existing only while a scan
 * is in flight. Plain POSIX datagram sockets - the wire stays in the
 * discovery wire unit; this file owns addresses, sending and the
 * select loop. */
struct ScanSockets
{
    NativeSocket v4 = SNMPB_BAD_SOCKET;
    NativeSocket v6 = SNMPB_BAD_SOCKET;

    bool open(bool ipv4, bool ipv6)
    {
        if (ipv4)
        {
            v4 = OpenDatagramSocket(AF_INET);
            if (v4 == SNMPB_BAD_SOCKET)
            {
                if (!ipv6)
                    return false;
            }
            else
            {
                SetSendTimeout(v4);
                // The 255.255.255.255 range scan needs the socket to allow
                // broadcast destinations.
                const int one = 1;
                setsockopt(v4, SOL_SOCKET, SO_BROADCAST,
                           reinterpret_cast<const char *>(&one),
                           sizeof(one));
            }
        }
        if (ipv6)
        {
            v6 = OpenDatagramSocket(AF_INET6);
            if (v6 == SNMPB_BAD_SOCKET && v4 == SNMPB_BAD_SOCKET)
                return false;
            if (v6 != SNMPB_BAD_SOCKET)
                SetSendTimeout(v6);
        }
        return v4 != SNMPB_BAD_SOCKET || v6 != SNMPB_BAD_SOCKET;
    }

    void close()
    {
        if (v4 != SNMPB_BAD_SOCKET)
            CloseNativeSocket(v4);
        if (v6 != SNMPB_BAD_SOCKET)
            CloseNativeSocket(v6);
        v4 = v6 = SNMPB_BAD_SOCKET;
    }
};

/* The uptime row text (TimeTicks are hundredths of a second). The old
 * panel rendered snmp++'s TimeTicks::get_printable(); the shape is kept
 * with the app's own words. */
QString UptimeText(quint64 ticks)
{
    const quint64 centis = ticks;
    const quint64 days = centis / 8640000;
    const quint64 rem = centis % 8640000;
    const quint64 hours = rem / 360000;
    const quint64 minutes = (rem % 360000) / 6000;
    const quint64 seconds = (rem % 6000) / 100;
    return QStringLiteral("%1 days, %2:%3:%4")
               .arg(days)
               .arg(hours, 2, 10, QLatin1Char('0'))
               .arg(minutes, 2, 10, QLatin1Char('0'))
               .arg(seconds, 2, 10, QLatin1Char('0'));
}

/* The varbind text the rows show: the pretty form the engine decoded,
 * the raw octets when there is none. */
QString InfoText(const SnmpB::EngineVb &vb)
{
    if (!vb.printable.isEmpty())
        return vb.printable;
    return QString::fromUtf8(vb.bytes);
}

/* One family's target as a sockaddr, from the scan address, the port and
 * (IPv6) the interface a link-local address belongs to.
 * False when the family does not match the address. */
bool FillSockaddr(QHostAddress address, quint16 port, int scope_id,
                  sockaddr_storage *out, socklen_t *outLen)
{
    if (address.protocol() == QAbstractSocket::IPv4Protocol)
    {
        auto *out4 = reinterpret_cast<sockaddr_in *>(out);
        memset(out4, 0, sizeof(*out4));
        out4->sin_family = AF_INET;
        out4->sin_port = htons(port);
        out4->sin_addr.s_addr = htonl(address.toIPv4Address());
        *outLen = sizeof(*out4);
        return true;
    }
    if (address.protocol() == QAbstractSocket::IPv6Protocol)
    {
        auto *out6 = reinterpret_cast<sockaddr_in6 *>(out);
        memset(out6, 0, sizeof(*out6));
        out6->sin6_family = AF_INET6;
        out6->sin6_port = htons(port);
        // in6_addr and Q_IPV6ADDR are both plain 16-byte arrays, but
        // neither converts to the other: copy the bytes.
        memcpy(&out6->sin6_addr, address.toIPv6Address().c, 16);
        out6->sin6_scope_id = uint32_t(scope_id);
        *outLen = sizeof(*out6);
        return true;
    }
    return false;
}

/* The address count increments along one family. v4 is one 32-bit
 * counter; v6 walks two 64-bit halves exactly the way the old scanner
 * did. */
struct AddressCursor
{
    QHostAddress start;
    QString scope;
    quint32 v4 = 0;
    quint64 hi = 0, lo = 0;

    void begin(const QHostAddress &from)
    {
        start = from;
        scope = from.scopeId();
        if (from.protocol() == QAbstractSocket::IPv4Protocol)
        {
            v4 = from.toIPv4Address();
        }
        else
        {
            const Q_IPV6ADDR a = from.toIPv6Address();
            hi = 0;
            lo = 0;
            for (int i = 0; i < 8; i++)
            {
                hi = (hi << 8) | a[i];
                lo = (lo << 8) | a[i + 8];
            }
        }
    }

    QHostAddress current() const
    {
        if (start.protocol() == QAbstractSocket::IPv4Protocol)
            return QHostAddress(v4);
        Q_IPV6ADDR a;
        for (int i = 0; i < 8; i++)
        {
            a[i] = quint8((hi >> ((7 - i) * 8)) & 0xFF);
            a[i + 8] = quint8((lo >> ((7 - i) * 8)) & 0xFF);
        }
        QHostAddress result(a);
        if (!scope.isEmpty())
            result.setScopeId(scope);
        return result;
    }

    void advance()
    {
        if (start.protocol() == QAbstractSocket::IPv4Protocol)
        {
            v4++;
        }
        else
        {
            if (lo == 0xFFFFFFFFFFFFFFFFULL)   // lo overflow
                hi++;
            lo++;
        }
    }
};

// net-snmp's USM user list, LCD and session globals are not locked. The
// discovery worker only touches sockets; its v3 build (which seeds and
// reads remote-identity USM users) and every reply parse run on the GUI
// thread through these short queued calls. A cancelled call is marked
// before the worker returns, and the queued functor only shares the
// state object, so a late event never reads a dead stack frame.
struct DiscoveryGuiCall
{
    QMutex mutex;
    QWaitCondition ready;
    bool done = false;
    bool cancelled = false;
    bool ok = false;
    QByteArray message;
    DiscoveryWire::Reply reply;
};

bool WaitForGuiCall(const std::shared_ptr<DiscoveryGuiCall> &call,
                    const std::atomic<bool> &aborting)
{
    QMutexLocker lock(&call->mutex);
    while (!call->done && !aborting.load())
        call->ready.wait(&call->mutex, 50);
    if (!call->done)
    {
        call->cancelled = true;
        return false;
    }
    return call->ok;
}

bool BuildOnGuiThread(const DiscoveryWire::Probe &probe, qint32 reqid,
                      QByteArray *out, const std::atomic<bool> &aborting)
{
    QObject *context = QCoreApplication::instance();
    if (!context)
        return false;
    auto call = std::make_shared<DiscoveryGuiCall>();
    const DiscoveryWire::Probe copy = probe;
    QMetaObject::invokeMethod(context, [call, copy, reqid]() {
        QMutexLocker lock(&call->mutex);
        if (call->cancelled)
            return;
        call->ok = DiscoveryWire::BuildMessage(copy, reqid, &call->message);
        call->done = true;
        call->ready.wakeAll();
    }, Qt::QueuedConnection);
    if (!WaitForGuiCall(call, aborting))
        return false;
    *out = call->message;
    return true;
}

bool ParseOnGuiThread(const QByteArray &datagram, DiscoveryWire::Reply *out,
                      const std::atomic<bool> &aborting)
{
    QObject *context = QCoreApplication::instance();
    if (!context)
        return false;
    auto call = std::make_shared<DiscoveryGuiCall>();
    const QByteArray copy = datagram;
    QMetaObject::invokeMethod(context, [call, copy]() {
        QMutexLocker lock(&call->mutex);
        if (call->cancelled)
            return;
        call->ok = DiscoveryWire::ParseReply(copy, &call->reply);
        call->done = true;
        call->ready.wakeAll();
    }, Qt::QueuedConnection);
    if (!WaitForGuiCall(call, aborting))
        return false;
    *out = call->reply;
    return true;
}

void ForgetSeededUsersOnGuiThread()
{
    QObject *context = QCoreApplication::instance();
    if (!context)
    {
        DiscoveryWire::ForgetSeededUsers();
        return;
    }
    QMetaObject::invokeMethod(context, []() {
        DiscoveryWire::ForgetSeededUsers();
    }, Qt::QueuedConnection);
}

}  // namespace


Discovery::Discovery(Snmpb *snmpb)
{
    s = snmpb;

    connect( s->MainUI()->DiscoveryButton,
             &QPushButton::clicked, this, &Discovery::Discover );
    connect( s->MainUI()->DiscoveryAbortButton,
             &QPushButton::clicked, this, &Discovery::Abort );
    connect( s->MainUI()->DiscoveryAgentSettings,
             &QPushButton::clicked, this, &Discovery::ShowAgentSettings );
    connect( s->APManagerObj(), &AgentProfileManager::AgentProfileListChanged,
             this, &Discovery::AgentProfileListChange );

    // Fill-in the list of agent profiles from profiles manager
    AgentProfileListChange();

    // Create the discovery thread (not started). Its emits come from the
    // worker while its slots run here, and the receiver lives on the GUI
    // thread, so the connections deliver queued: no GUI state is ever
    // touched from the worker.
    dt = new DiscoveryThread(this);

    connect( dt, &DiscoveryThread::SendAgent,
             this, &Discovery::DisplayAgent );
    connect( dt, &DiscoveryThread::SignalStartStop,
             this, &Discovery::StartStop );
    connect( dt, &DiscoveryThread::SignalProgress,
             this, &Discovery::DisplayProgress );
    connect( dt, &DiscoveryThread::SignalPhase,
             this, &Discovery::DisplayPhase );
    connect( dt, &DiscoveryThread::SignalLog,
             this, &Discovery::LogMessage );
    connect( dt, &DiscoveryThread::SignalFinished,
             this, &Discovery::ScanFinished );

    // Create context menu actions
    s->MainUI()->DiscoveryOutput->setContextMenuPolicy (Qt::CustomContextMenu);
    // The banded look the result windows share: the discovery output is
    // scanned row by row while it fills.
    s->MainUI()->DiscoveryOutput->setAlternatingRowColors(true);
    QPalette banded = s->MainUI()->DiscoveryOutput->palette();
    banded.setColor(QPalette::AlternateBase,
                    DetailStyle::Blend(
                        banded.color(QPalette::Active, QPalette::Base),
                        DetailStyle::Text(banded), 0.05));
    s->MainUI()->DiscoveryOutput->setPalette(banded);
    connect( s->MainUI()->DiscoveryOutput,
             &QWidget::customContextMenuRequested,
             this, &Discovery::ContextMenu );
    addAgentAct = new QAction(tr("&Add agent(s) to profile list"), this);
    connect( addAgentAct, &QAction::triggered, this, &Discovery::AddAgentToProfiles );

    // Same grid rule as the query and trap tables: measured short columns, the
    // system description elastic. A discovered name and address are useless
    // when the default 100 px clips them.
    QStringList discoveries;
    discoveries << QStringLiteral("core-switch-01")
                << QStringLiteral("255.255.255.255:65535")
                << QStringLiteral("SNMPv1/SNMPv2c/SNMPv3")
                << QStringLiteral("365 days, 23:59:59")
                << QStringLiteral("IT Operations")
                << QStringLiteral("Rack 12, Datacenter A")
                << QString();                    // System Description: elastic
    UiMetrics::SizeColumns(s->MainUI()->DiscoveryOutput->header(),
                           discoveries, 6);
}

void Discovery::ShowAgentSettings()
{
     s->APManagerObj()->SetSelectedAgent(s->MainUI()->DiscoveryAgentProfile->currentText()); 
     s->APManagerObj()->Execute();
}

void Discovery::AgentProfileListChange()
{
    QString cap = s->MainUI()->DiscoveryAgentProfile->currentText();
    s->MainUI()->DiscoveryAgentProfile->clear();
    s->MainUI()->DiscoveryAgentProfile->addItems(s->APManagerObj()->GetAgentsList());
    if (cap.isEmpty() == false)
    {
        int idx = s->MainUI()->DiscoveryAgentProfile->findText(cap);
        s->MainUI()->DiscoveryAgentProfile->setCurrentIndex(idx>0?idx:0);
    }
}

// The engine session is deliberately NOT built here. run() creates it on
// the thread that uses it and destroys it before returning, so no
// object ever crosses a thread boundary in either direction -- and the two
// UDP sockets exist only while a scan is in flight, not for the whole
// application lifetime.
DiscoveryThread::DiscoveryThread(QObject *parent):QThread(parent)
{
}

void DiscoveryThread::SendAgentInfo(const DiscoveryWire::Reply &reply,
                                    const QString &address, int passVersion,
                                    quint16 port)
{
    QStringList agent_info;
    QString name;
    QString uptime;
    QString contact;
    QString location;
    QString description;

    // Five identity varbinds answer the probe: sysDescr, sysUpTime,
    // sysContact, sysName, sysLocation. Match them by OID, not by position;
    // a probe's REPORT (or any answer with fewer) leaves the text empty and
    // the row still lands: the agent was found.
    if (reply.errorStatus == 0)
    {
        for (const SnmpB::EngineVb &vb : reply.vbs)
        {
            if (vb.oid == QLatin1String("1.3.6.1.2.1.1.1.0"))
                description = InfoText(vb);
            else if (vb.oid == QLatin1String("1.3.6.1.2.1.1.3.0"))
            {
                // RFC 2578 ASN.1 tag for TimeTicks; exception values (0x80
                // to 0x82) or another syntax must not become an uptime.
                if (vb.syntax == 0x43)
                    uptime = UptimeText(vb.unsignedValue);
            }
            else if (vb.oid == QLatin1String("1.3.6.1.2.1.1.4.0"))
                contact = InfoText(vb);
            else if (vb.oid == QLatin1String("1.3.6.1.2.1.1.5.0"))
                name = InfoText(vb);
            else if (vb.oid == QLatin1String("1.3.6.1.2.1.1.6.0"))
                location = InfoText(vb);
        }
    }

    const int version = reply.version ? reply.version : passVersion;
    const QString protocol =
        version == 3 ? DISC_SNMP_V3
        : version == 2 ? DISC_SNMP_V2C : DISC_SNMP_V1;
    const QString endpoint =
        address + QLatin1Char('/')
        + QString::number(port ? port : quint16(161));

    agent_info << name << endpoint << protocol << uptime
               << contact << location << description;

    emit SendAgent(agent_info);
}

void DiscoveryThread::Progress()
{
    emit SignalProgress(++current_progress);
}

// GUI thread only, while the scan runs. This is the one piece of state
// shared with the worker, and the atomic is what keeps the click race-free
// against run() polling it. The worker never clears it, so one click ends
// every remaining protocol and transport pass.
void DiscoveryThread::Abort()
{
    aborting = true;
}

// The scan itself. The sockets are opened on the thread that uses them
// and closed before it returns - they exist only while a scan is in
// flight, never for the whole application lifetime, and the wire stays
// in the discovery wire unit.
void DiscoveryThread::run()
{
    // Only the snapshot is touched here: the widgets and the profile
    // manager belong to the GUI thread, and reading them from the worker
    // is undefined behaviour under Qt's threading rules.
    const DiscoveryScan &sp = params;

    // What the scan did, for the Log tab and for the line under the bar.
    int passes_not_sent = 0;
    int passes_completed = 0;
    QStringList address_counts;   // per address family, for the last line
    quint64 requests_sent = 0;
    quint64 requests_failed = 0;
    quint64 requests_unreachable = 0;
    QStringList notes;       // one line per pass whose requests went nowhere

    const int num_proto =
        (sp.use_v1 ? 1 : 0) + (sp.use_v2c ? 1 : 0) + (sp.use_v3 ? 1 : 0);
    int passes_planned = num_proto *
        (sp.local_broadcast
             ? ((sp.ipv4_enabled ? 1 : 0) + (sp.ipv6_enabled ? 1 : 0))
             : 1);

    ScanSockets sockets;
    if (!sockets.open(sp.ipv4_enabled, sp.ipv6_enabled))
    {
        const int err = LastSocketError();
        sockets.close();
        emit SignalLog(tr("Discovery: no network socket could be opened (%1).")
                           .arg(SocketErrorText(err)));
        emit SignalFinished(0, 0, false,
                            tr("Discovery could not start: no network "
                               "socket could be opened."));
        emit SignalStartStop(0);
        return;
    }

    // Every way out of the scan, planned or not, ends here, so a scan can
    // no longer stop without saying what it did.
    const auto stop = [&](bool aborted) {
        sockets.close();
        ForgetSeededUsersOnGuiThread();
        for (const QString &note : notes)
            emit SignalLog(tr("Discovery: pass not sent: %1").arg(note));
        if (requests_failed > 0)
            emit SignalLog(tr("Discovery: %1 of %2 requests could not be sent.")
                               .arg(requests_failed)
                               .arg(requests_sent + requests_failed +
                                    requests_unreachable));
        if (requests_unreachable > 0)
            emit SignalLog(tr("Discovery: %1 requests went to addresses at "
                              "which no device answered the address "
                              "request.")
                               .arg(requests_unreachable));
        if (aborted)
            emit SignalLog(tr("Discovery aborted: %1 of %2 passes completed.")
                               .arg(passes_completed)
                               .arg(passes_planned));
        else
            emit SignalLog(tr("Discovery finished: %1 addresses per pass; "
                              "%2 of %3 passes sent.")
                               .arg(address_counts.join(QStringLiteral(", ")))
                               .arg(passes_planned - passes_not_sent)
                               .arg(passes_planned));
        emit SignalFinished(passes_planned, passes_not_sent, aborted,
                            QString());
        emit SignalStartStop(0);
    };

    emit SignalStartStop(1);
    current_progress = 0;
    // Request ids stay in the positive 15-bit range used by the fixed v3
    // discovery probe; the scan's worst case is 5 x 4096 probes.
    reqid_ = 0;

    quint16 port = 161;
    {
        bool port_ok = false;
        const quint16 parsed = sp.port.toUShort(&port_ok);
        if (port_ok && parsed != 0)
            port = parsed;
    }

    const int waitSeconds = qMax(1, sp.wait_time);
    auto wireVersionLabel = [](int version) {
        return QString::fromLatin1(version == 1 ? DISC_SNMP_V1
                                    : version == 2 ? DISC_SNMP_V2C
                                                   : DISC_SNMP_V3);
    };

    auto runPhase = [&](NativeSocket sender, int wireVersion,
                        const QVector<DiscoveryTargets::Target> &phaseTargets,
                        bool probeOnly,
                        const QHash<QString, EngineIdentity> &engineInfos,
                        bool requireReport, const QString &expectedReportOid,
                        bool advanceProgress) -> PhaseResult
    {
        PhaseResult result;
        QSet<qint32> pending;
        for (const DiscoveryTargets::Target &target : phaseTargets)
        {
            if (aborting.load())
            {
                result.aborted = true;
                return result;
            }
            DiscoveryWire::Probe probe;
            probe.version = wireVersion;
            probe.community = sp.read_comm;
            probe.secName = sp.sec_name;
            probe.secLevel = sp.sec_level;
            probe.contextName = sp.context_name;
            probe.contextEngineIdText = sp.context_engine_id;
            probe.probeOnly = (wireVersion == 3 && probeOnly);
            probe.users = sp.users;
            if (wireVersion == 3 && !probeOnly)
            {
                const EngineIdentity info =
                    engineInfos.value(TargetKey(target.address, target.scopeId));
                if (info.engineId.isEmpty())
                {
                    ++result.failed;
                    if (result.firstError.isEmpty())
                        result.firstError =
                            tr("the SNMPv3 engine identity is not known");
                    continue;
                }
                probe.engineId = info.engineId;
                probe.engineBoots = info.engineBoots;
                probe.engineTime = info.engineTime;
            }

            QByteArray message;
            const qint32 reqid = ++reqid_;
            const bool built =
                (wireVersion == 3 && !probeOnly)
                    ? BuildOnGuiThread(probe, reqid, &message, aborting)
                    : DiscoveryWire::BuildMessage(probe, reqid, &message);
            if (!built)
            {
                if (aborting.load())
                {
                    result.aborted = true;
                    return result;
                }
                ++result.failed;
                if (result.firstError.isEmpty())
                    result.firstError = tr("the request could not be built");
                continue;
            }

            sockaddr_storage sa;
            socklen_t sa_len = 0;
            if (!FillSockaddr(target.address, port, target.scopeId, &sa,
                              &sa_len))
            {
                ++result.failed;
                if (result.firstError.isEmpty())
                    result.firstError = tr("unsupported address");
                continue;
            }
            const auto sendOnce = [&]() {
                return SendDatagram(sender, message.constData(),
                                    int(message.size()),
                                    reinterpret_cast<sockaddr *>(&sa),
                                    sa_len);
            };
            int sendResult = sendOnce();
            if (sendResult >= 0)
            {
                ++result.sent;
                pending.insert(reqid);
            }
            else
            {
                sendResult = sendOnce();
                if (sendResult >= 0)
                {
                    ++result.sent;
                    pending.insert(reqid);
                }
                else
                {
                    const int err = LastSocketError();
                    if (IsUnreachableError(err))
                        ++result.unreachable;
                    else
                    {
                        ++result.failed;
                        if (result.firstError.isEmpty())
                            result.firstError = SocketErrorText(err);
                    }
                }
            }
            if (aborting.load())
            {
                result.aborted = true;
                return result;
            }
        }

        // Now wait for the responses, one-second slices with a progress tick
        // each (the old scanner's msec ladder). The slice is measured from
        // the tick before it, not from the last reply, so a stream of replies
        // cannot hold the pass open (and the bar) beyond its time.
        QDeadlineTimer slice(1000);
        for (int num_sec = 1;;)
        {
            if (aborting.load())
            {
                result.aborted = true;
                return result;
            }
            fd_set readfds;
            FD_ZERO(&readfds);
            FD_SET(sender, &readfds);

            struct timeval fd_timeout;
            if (!slice.hasExpired())
            {
                const qint64 remaining = slice.remainingTime();
                fd_timeout.tv_sec = time_t(remaining / 1000);
#ifdef _WIN32
                fd_timeout.tv_usec = long((remaining % 1000) * 1000);
#else
                fd_timeout.tv_usec =
                    suseconds_t((remaining % 1000) * 1000);
#endif
            }
            else
            {
                fd_timeout.tv_sec = 0;
                fd_timeout.tv_usec = 0;
            }

#ifdef _WIN32
            const int nfound = select(0, &readfds, nullptr, nullptr,
                                      &fd_timeout);
#else
            const int nfound = select(int(sender) + 1, &readfds, nullptr,
                                      nullptr, &fd_timeout);
#endif
            if (nfound < 0)
            {
                const int err = LastSocketError();
#ifdef _WIN32
                const bool interrupted = (err == WSAEINTR);
#else
                const bool interrupted = (err == EINTR);
#endif
                if (!interrupted)
                {
                    if (result.firstError.isEmpty())
                        result.firstError = SocketErrorText(err);
                    break;
                }
            }
            else if (nfound > 0 && FD_ISSET(sender, &readfds))
            {
                char buffer[65536];
                sockaddr_storage from;
                socklen_t from_len = sizeof(from);
                const int got = ReceiveDatagram(
                    sender, buffer, int(sizeof(buffer)),
                    reinterpret_cast<sockaddr *>(&from), &from_len);
                if (got > 0)
                {
                    const QHostAddress fromAddress(
                        reinterpret_cast<sockaddr *>(&from));
                    const int fromScope = ScopeFromSockaddr(from);
                    DiscoveryWire::Reply reply;
                    if (ParseOnGuiThread(QByteArray(buffer, int(got)),
                                         &reply, aborting))
                    {
                        // RFC 3412 section 7.2: a v3 reply is correlated by
                        // its unique msgID. A Report's PDU request-id is not
                        // required to echo (net-snmp sends 0 on
                        // usmStatsNotInTimeWindows). A non-Report v3 reply
                        // also echoes the request-id (RFC 3416 section 4.1).
                        bool accept = false;
                        if (reply.version == wireVersion)
                        {
                            if (wireVersion == 3)
                            {
                                const qint32 msgReq =
                                    qint32(reply.messageId & 0xffffu);
                                const bool msgOk =
                                    reply.messageId ==
                                        DiscoveryWire::V3MessageIdForRequest(
                                            msgReq) &&
                                    pending.contains(msgReq) &&
                                    (reply.report ||
                                     reply.requestId == msgReq);
                                if (msgOk && reply.report)
                                    accept = !expectedReportOid.isEmpty() &&
                                             reply.reportOid ==
                                                 expectedReportOid;
                                else if (msgOk && !requireReport)
                                    accept = true;
                            }
                            else if (pending.contains(reply.requestId) &&
                                     !reply.report && !requireReport)
                            {
                                accept = true;
                            }
                        }
                        if (accept)
                            result.replies.append(
                                ReceivedReply{reply, fromAddress, fromScope});
                    }
                }
            }

            if (aborting.load())
            {
                result.aborted = true;
                return result;
            }
            if (slice.hasExpired())
            {
                if (advanceProgress)
                    Progress();
                if (num_sec >= waitSeconds)
                    break;
                ++num_sec;
                slice.setDeadline(1000, Qt::CoarseTimer);
            }
        }
        return result;
    };

    auto aggregate = [&](const PhaseResult &r) {
        requests_sent += r.sent;
        requests_failed += r.failed;
        requests_unreachable += r.unreachable;
    };
    auto notePass = [&](const QString &pass_name, const PhaseResult &r,
                        const QString &error) {
        const QString reason =
            !error.isEmpty()
                ? error
                : (r.unreachable > 0
                       ? tr("no device answered the address request")
                       : tr("nothing to send"));
        ++passes_not_sent;
        notes << pass_name + QStringLiteral(": ") + reason;
    };
    auto logPartial = [&](const QString &pass_name, const PhaseResult &r,
                          const QString &error, int targetCount) {
        if (r.failed > 0)
            emit SignalLog(tr("Discovery: %1: %2 of %3 requests could "
                              "not be sent (%4).")
                               .arg(pass_name)
                               .arg(r.failed)
                               .arg(targetCount)
                               .arg(error));
    };

    for (int t = 0; t < 2; t++) // for all transports
    {
        QString address_str;
        if (sp.local_broadcast)
        {
            if ((t == 0) && (sp.ipv4_enabled == true))
                address_str = "255.255.255.255/";
            else if ((t == 1) && (sp.ipv6_enabled == true))
                address_str = "ff02::1/";
            else
                continue;
            address_str += sp.port;
        }
        else
        {
            address_str = sp.from_address + "/" + sp.port;
            const QHostAddress parsed(address_str.section('/', 0, 0));
            const bool ipv4 = parsed.protocol() == QAbstractSocket::IPv4Protocol;
            if (!(((t == 0) && ipv4 && (sp.ipv4_enabled == true)) ||
                  ((t == 1) && !ipv4 && (sp.ipv6_enabled == true))))
                continue;
        }

        const QHostAddress start_address(address_str.section('/', 0, 0));
        const bool is_v4 =
            start_address.protocol() == QAbstractSocket::IPv4Protocol;
        const NativeSocket sender = is_v4 ? sockets.v4 : sockets.v6;
        if (sender == SNMPB_BAD_SOCKET)
        {
            emit SignalLog(tr("Discovery: no %1 socket could be opened; "
                              "that address family is skipped.")
                               .arg(is_v4 ? tr("IPv4") : tr("IPv6")));
            passes_planned -= num_proto;
            continue;
        }

        // The addresses of this transport, the same for every protocol
        // pass. "Local subnet(s)": for IPv4 every host of the computer's
        // own IPv4 subnets (broadcast fallback when too large or none),
        // for IPv6 the all-nodes address of each eligible interface named
        // by interface. A typed-in range keeps its addresses.
        QVector<DiscoveryTargets::Target> targets;
        if (sp.local_broadcast)
        {
            DiscoveryTargets::FallbackReason fallback =
                DiscoveryTargets::FallbackReason::None;
            targets = DiscoveryTargets::LocalTargets(
                DiscoveryTargets::ReadLinks(), is_v4, &fallback);
            if (is_v4)
            {
                if (fallback == DiscoveryTargets::FallbackReason::TooLarge)
                    emit SignalLog(
                        tr("Discovery: the local IPv4 subnets hold more than "
                           "%1 host addresses; the local broadcast address is "
                           "used instead.")
                            .arg(DiscoveryTargets::kMaxAddresses));
                else if (fallback ==
                         DiscoveryTargets::FallbackReason::NoInterface)
                    emit SignalLog(
                        tr("Discovery: no eligible local IPv4 subnet was "
                           "found; the local broadcast address is used "
                           "instead."));
            }
            else if (fallback == DiscoveryTargets::FallbackReason::NoInterface)
                emit SignalLog(tr("Discovery: no eligible IPv6 interface was "
                                  "found; IPv6 is skipped."));
            if (targets.isEmpty())
            {
                passes_planned -= num_proto;
                continue;
            }
        }
        else
        {
            const int default_scope = DiscoveryTargets::DefaultInterface(
                DiscoveryTargets::ReadLinks());
            AddressCursor cursor;
            cursor.begin(start_address);
            for (unsigned long long j = 0; j < sp.num_addresses; j++)
            {
                const QHostAddress current = cursor.current();
                const int scope = DiscoveryTargets::IsLinkLocal(current)
                                      ? ScopeIdFor(current, default_scope) : 0;
                targets.append(DiscoveryTargets::Target{current, scope});
                cursor.advance();
            }
        }
        address_counts << (is_v4 ? tr("IPv4") : tr("IPv6")) +
                              QStringLiteral(": ") +
                              QString::number(targets.size());

        for (int i = 0; i < 3; i++) // For all SNMP protocols
        {
            int cur_version;
            switch (i)
            {
            case 0:
                if (sp.use_v1 == false)
                    continue;
                cur_version = 1;
                break;
            case 1:
                if (sp.use_v2c == false)
                    continue;
                cur_version = 2;
                break;
            case 2:
                if (sp.use_v3 == false)
                    continue;
                cur_version = 3;
                break;
            default:
                continue;
            }

            const QString pass_name =
                (is_v4 ? tr("IPv4") : tr("IPv6")) + QStringLiteral(", ") +
                wireVersionLabel(cur_version);
            emit SignalPhase(pass_name);

            if (cur_version == 3 && !sp.use_v3_probe)
            {
                // RFC 3414 section 4: learn the authoritative engine ID
                // with the noAuthNoPriv discovery probe, then send the
                // authenticated GET to the agents that answered.
                QHash<QString, EngineIdentity> engineInfos;
                const PhaseResult discovery = runPhase(
                    sender, 3, targets, true, {}, true,
                    QString::fromLatin1(kUnknownEngineOid), true);
                if (discovery.aborted)
                {
                    aggregate(discovery);
                    stop(true);
                    return;
                }
                aggregate(discovery);

                QVector<DiscoveryTargets::Target> realTargets;
                QSet<QString> seenTargets;
                for (const ReceivedReply &rec : discovery.replies)
                {
                    const QString key = TargetKey(rec.from, rec.scopeId);
                    if (rec.reply.engineId.isEmpty() ||
                        engineInfos.contains(key))
                        continue;
                    // RFC 3414 section 4: the authenticated follow-up
                    // starts with boots/time zero; the agent's
                    // notInTimeWindow Report supplies the current values
                    // for the retry below.
                    engineInfos.insert(
                        key, EngineIdentity{rec.reply.engineId, 0, 0});
                    if (!seenTargets.contains(key))
                    {
                        seenTargets.insert(key);
                        realTargets.append(DiscoveryTargets::Target{
                            rec.from, rec.scopeId});
                    }
                    SendAgentInfo(rec.reply, rec.from.toString(),
                                  rec.reply.version, port);
                }

                PhaseResult real;
                if (!realTargets.isEmpty())
                {
                    real = runPhase(
                        sender, 3, realTargets, false, engineInfos, false,
                        QString::fromLatin1(kNotInTimeWindowOid), true);
                    if (real.aborted)
                    {
                        aggregate(real);
                        stop(true);
                        return;
                    }
                    aggregate(real);

                    QVector<DiscoveryTargets::Target> syncTargets;
                    QSet<QString> seenSync;
                    for (const ReceivedReply &rec : real.replies)
                    {
                        if (rec.reply.report)
                        {
                            if (rec.reply.reportOid !=
                                QLatin1String(kNotInTimeWindowOid))
                                continue;
                            const QString key =
                                TargetKey(rec.from, rec.scopeId);
                            const auto it = engineInfos.find(key);
                            if (it == engineInfos.end())
                                continue;
                            it->engineBoots = rec.reply.engineBoots;
                            it->engineTime = rec.reply.engineTime;
                            if (!seenSync.contains(key))
                            {
                                seenSync.insert(key);
                                syncTargets.append(DiscoveryTargets::Target{
                                    rec.from, rec.scopeId});
                            }
                        }
                        else
                        {
                            SendAgentInfo(rec.reply, rec.from.toString(),
                                          rec.reply.version, port);
                        }
                    }
                    if (!syncTargets.isEmpty())
                    {
                        const PhaseResult retry = runPhase(
                            sender, 3, syncTargets, false, engineInfos, false,
                            QString::fromLatin1(kNotInTimeWindowOid), false);
                        if (retry.aborted)
                        {
                            aggregate(retry);
                            stop(true);
                            return;
                        }
                        aggregate(retry);
                        for (const ReceivedReply &rec : retry.replies)
                            if (!rec.reply.report)
                                SendAgentInfo(rec.reply, rec.from.toString(),
                                              rec.reply.version, port);
                    }
                }

                const PhaseResult combined{
                    discovery.sent + real.sent,
                    discovery.failed + real.failed,
                    discovery.unreachable + real.unreachable,
                    !discovery.firstError.isEmpty() ? discovery.firstError
                                                    : real.firstError,
                    {}, false};
                if (combined.sent == 0)
                    notePass(pass_name, combined, combined.firstError);
                else
                {
                    logPartial(pass_name, combined, combined.firstError,
                               targets.size());
                    if (realTargets.isEmpty())
                        emit SignalLog(tr("Discovery: %1: no SNMPv3 agent "
                                          "answered the discovery probe.")
                                           .arg(pass_name));
                }
                ++passes_completed;
                continue;
            }

            PhaseResult result;
            if (cur_version == 3)
                result = runPhase(
                    sender, 3, targets, true, {}, true,
                    QString::fromLatin1(kUnknownEngineOid), true);
            else
                result = runPhase(sender, cur_version, targets, false, {},
                                  false, QString(), true);
            if (result.aborted)
            {
                aggregate(result);
                stop(true);
                return;
            }
            aggregate(result);
            for (const ReceivedReply &rec : result.replies)
                SendAgentInfo(rec.reply, rec.from.toString(),
                              rec.reply.version, port);
            if (result.sent == 0)
                notePass(pass_name, result, result.firstError);
            else
                logPartial(pass_name, result, result.firstError,
                           targets.size());
            ++passes_completed;
        }
    }

    stop(false);
}
void Discovery::DisplayAgent(QStringList agent_info)
{
    // Check if the agent already exists in the list
    QList<QTreeWidgetItem *> laddr =
        s->MainUI()->DiscoveryOutput->findItems(agent_info[1],
                                                Qt::MatchExactly, 1);

    if (!laddr.isEmpty())
    {
        QTreeWidgetItem *row = laddr[0];
        // A later pass (or the authenticated follow-up after the v3
        // discovery Report) may know fields the first answer left empty.
        for (int column : {0, 3, 4, 5, 6})
            if (!agent_info[column].isEmpty())
                row->setText(column, agent_info[column]);

        const QStringList protocols = row->text(2).split(QLatin1Char('/'));
        if (!protocols.contains(agent_info[2]))
            row->setText(2, row->text(2) + QLatin1Char('/') + agent_info[2]);
    }
    else
    {
        // Else add the new agent to the list, as is.
        QTreeWidgetItem *val = new QTreeWidgetItem(s->MainUI()->DiscoveryOutput,
                                                   agent_info);
        s->MainUI()->DiscoveryOutput->addTopLevelItem(val);
    }
}

void Discovery::StartStop(int isstart)
{
    if (isstart)
    {
        s->MainUI()->DiscoveryButton->setEnabled(false);
        s->MainUI()->DiscoveryAbortButton->setEnabled(true);
    }
    else
    {
        s->MainUI()->DiscoveryButton->setEnabled(true);
        s->MainUI()->DiscoveryAbortButton->setEnabled(false);
    }
}

void Discovery::DisplayProgress(int value)
{
    s->MainUI()->DiscoveryProgress->setValue(value);
}

// The bar shows the pass it is counting, so a slow scan says what it is
// doing instead of only how far it is.
void Discovery::DisplayPhase(const QString &text)
{
    s->MainUI()->DiscoveryProgress->setFormat(
        QStringLiteral("%p%  ") + text);
}

void Discovery::LogMessage(const QString &text)
{
    s->MainUI()->LogOutput->appendPlainText(text);
}

// The end of every scan is stated under the bar: a scan that ends early
// used to leave the bar where it stopped and say nothing.
void Discovery::ScanFinished(int passes_total, int passes_not_sent,
                             bool aborted, const QString &error)
{
    QProgressBar *bar = s->MainUI()->DiscoveryProgress;
    QString text;

    if (!error.isEmpty())
        text = error;
    else
    {
        const int found =
            int(s->MainUI()->DiscoveryOutput->topLevelItemCount());
        text = aborted
            ? tr("Aborted: %n device(s) found", "", found)
            : tr("Finished: %n device(s) found", "", found);
        if (passes_not_sent > 0)
            text += tr("; %1 of %2 passes not sent (see Log)")
                        .arg(passes_not_sent)
                        .arg(passes_total);
    }
    bar->setFormat(text);
}

void Discovery::Abort()
{
    dt->Abort();
}

void Discovery::ContextMenu ( const QPoint &pos )
{    
    QMenu menu(tr("Actions"), s->MainUI()->DiscoveryOutput);

    menu.addAction(addAgentAct);

    menu.exec(s->MainUI()->DiscoveryOutput->mapToGlobal(pos));
}

void Discovery::AddAgentToProfiles()
{
    const QList<QTreeWidgetItem *> item_list =
                             s->MainUI()->DiscoveryOutput->selectedItems();

    for (int i = 0; i < item_list.size(); i++)
    {
        // Column 1 is "address/port", filled from what the agent answered.
        // One indexOf/mid pair keeps the exact semantics -- address before
        // the first slash, port everything after it -- with no fixed buffer
        // and no null arithmetic: the string is the agent's.
        const QString endpoint = item_list[i]->text(1);
        const int slash = endpoint.indexOf(QLatin1Char('/'));
        const QString address = (slash >= 0) ? endpoint.left(slash)
                                             : endpoint;
        const QString port = (slash >= 0) ? endpoint.mid(slash + 1)
                                          : QString();
        const QString protocols = item_list[i]->text(2);
        const QString rowPort =
            port.isEmpty() ? QStringLiteral("161") : port;

        s->APManagerObj()->Add(item_list[i]->text(0).isEmpty()?
                               address:item_list[i]->text(0),
                               address,
                               rowPort,
                               protocols.contains(QLatin1String(DISC_SNMP_V1)),
                               protocols.contains(QLatin1String(DISC_SNMP_V2C)),
                               protocols.contains(QLatin1String(DISC_SNMP_V3)),
                               s->MainUI()->DiscoveryAgentProfile->currentText());
    }
}


Discovery::~Discovery()
{
    // A scan in flight must be stopped and joined before its session object
    // is freed: deleting a running QThread is undefined, and the session
    // behind it is touched from run().
    if (dt->isRunning())
    {
        dt->Abort();
        dt->wait();
    }
    delete dt;
}

void Discovery::Discover()
{
    int num_transport = 0;

    // Everything the worker needs is read here, on the thread that owns the
    // widgets and the profile manager, and handed over as a value snapshot:
    // run() must not reach into either from the worker thread.
    DiscoveryScan scan;

    scan.use_v1  = s->MainUI()->DiscoveryV1->isChecked();
    scan.use_v2c = s->MainUI()->DiscoveryV2c->isChecked();
    scan.use_v3  = s->MainUI()->DiscoveryV3->isChecked();
    scan.use_v3_probe = s->MainUI()->DiscoverySNMPv3Probe->isChecked();
    scan.ipv4_enabled = s->PreferencesObj()->GetEnableIPv4();
    scan.ipv6_enabled = s->PreferencesObj()->GetEnableIPv6();
    scan.wait_time = s->MainUI()->DiscoveryWaitTime->value();
    scan.local_broadcast = s->MainUI()->DiscoveryLocal->isChecked();
    scan.from_address = s->MainUI()->DiscoveryFrom->text();

    if (!scan.use_v1 && !scan.use_v2c && !scan.use_v3)
        return;

    AgentProfile *ap = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->DiscoveryAgentProfile->currentText());

    if (!ap)
    {
        QMessageBox::critical(nullptr,
                              tr("Agent profile"),
                              tr("Select a valid agent profile before "
                                 "starting a discovery"),
                              QMessageBox::Ok);
        return;
    }

    scan.port = ap->GetPort();
    scan.read_comm = ap->GetReadComm();
    scan.sec_name = ap->GetSecName();
    scan.sec_level = ap->GetSecLevel();
    scan.context_name = ap->GetContextName();
    scan.context_engine_id = ap->GetContextEngineID();

    // The v3 real probes localize the profile store's users against the
    // answering agents' identities: the rows are copied here, on the
    // thread that owns the store, exactly like every other scan
    // parameter.
    for (const USMProfileState &state : s->UPManagerObj()->Users())
    {
        SnmpB::EngineUsmUser user;
        user.name = state.name;
        user.authProto = state.authproto;
        user.authPass = state.authpass;
        user.privProto = state.privproto;
        user.privPass = state.privpass;
        scan.users.append(user);
    }

    s->MainUI()->DiscoveryProgress->reset();
    s->MainUI()->DiscoveryProgress->setFormat(QStringLiteral("%p%"));
    s->MainUI()->DiscoveryOutput->clear();

    if (scan.local_broadcast)
    {
        if (scan.ipv4_enabled) num_transport++;
        if (scan.ipv6_enabled) num_transport++;
        scan.num_addresses = 1;
    }
    else
    {
        const QHostAddress addr_from(scan.from_address);
        const QHostAddress addr_to(s->MainUI()->DiscoveryTo->text());

        // From must be a valid, non-wildcard IP address
        if (addr_from.isNull() ||
            addr_from == QHostAddress::AnyIPv4 ||
            addr_from == QHostAddress::AnyIPv6)
        {
            QMessageBox::critical(nullptr,
                                  tr("\"From\" address"),
                                  tr("Invalid Address: %1")
                                    .arg(s->MainUI()->DiscoveryFrom->text()),
                                  QMessageBox::Ok);
            return;
        }

        // To must be a valid, non-wildcard IP address
        if (addr_to.isNull() ||
            addr_to == QHostAddress::AnyIPv4 ||
            addr_to == QHostAddress::AnyIPv6)
        {
            QMessageBox::critical(nullptr,
                                  tr("\"To\" address"),
                                  tr("Invalid Address: %1")
                                    .arg(s->MainUI()->DiscoveryTo->text()),
                                  QMessageBox::Ok);
            return;
        }

        const bool v4_from =
            addr_from.protocol() == QAbstractSocket::IPv4Protocol;

        // IP versions must match
        if (v4_from !=
            (addr_to.protocol() == QAbstractSocket::IPv4Protocol))
        {
            QMessageBox::critical(nullptr,
                                  tr("IP version mismatch"),
                                  tr("IP address version mismatch: %1 -> %2")
                                    .arg(v4_from?"IPv4":"IPv6")
                                    .arg(v4_from?"IPv6":"IPv4"),
                                  QMessageBox::Ok);
            return;
        }

        // Do checks based on IP version and compute the number of addresses
        if (v4_from)
        {
            if (scan.ipv4_enabled == false)
            {
                QMessageBox::critical(nullptr,
                                      tr("IP transport"),
                                      tr("IPv4 address specified but transport is "
                                         "unavailable (see Options menu->Preferences->Transport)"),
                                      QMessageBox::Ok);
                return;
            }

            const quint64 from = addr_from.toIPv4Address();
            const quint64 to = addr_to.toIPv4Address();

            if (from <= to)
                scan.num_addresses = to - from + 1;
            else
            {
                QMessageBox::critical(nullptr,
                                      tr("Invalid address range"),
                                      tr("'To address' must be greater than 'From address'"),
                                      QMessageBox::Ok);
                return;
            }
        }
        else
        {
            if (scan.ipv6_enabled == false)
            {
                QMessageBox::critical(nullptr,
                                      tr("IP transport"),
                                      tr("IPv6 address specified but transport is "
                                         "unavailable (see Options menu->Preferences->Transport)"),
                                      QMessageBox::Ok);
                return;
            }

            auto halves = [](const QHostAddress &a) {
                const Q_IPV6ADDR bytes = a.toIPv6Address();
                quint64 hi = 0, lo = 0;
                for (int i = 0; i < 8; i++)
                {
                    hi = (hi << 8) | bytes[i];
                    lo = (lo << 8) | bytes[i + 8];
                }
                return QPair<quint64, quint64>{hi, lo};
            };
            const auto [hifrom, lofrom] = halves(addr_from);
            const auto [hito, loto] = halves(addr_to);

            if (((hito - hifrom) == 0) && (lofrom <= loto))
                scan.num_addresses = loto - lofrom + 1;
            else if (((hito - hifrom) == 1) && (lofrom > loto))
                scan.num_addresses = ~lofrom + loto + 1;
            else
            {
                QMessageBox::critical(nullptr,
                                      tr("Invalid address range"),
                                      tr("'To address' must be greater than 'From"
                                         " address' with a range no larger than 2^64 addresses"),
                                      QMessageBox::Ok);
                return;
            }
        }

        num_transport = 1;
    }


    const quint64 kMaxDiscoveryAddresses = DiscoveryTargets::kMaxAddresses;
    if (scan.num_addresses > kMaxDiscoveryAddresses)
    {
        QMessageBox::critical(
            nullptr, tr("Discovery range too large"),
            tr("The selected range covers %1 addresses; the limit is %2. "
               "Narrow the range and try again.")
                .arg(QString::number(scan.num_addresses),
                     QString::number(kMaxDiscoveryAddresses)),
            QMessageBox::Ok);
        return;
    }
    // Progress ticks arrive once per second of the wait phase, for every
    // enabled protocol on every enabled transport: the range counts those
    // protocol passes, not the number of addresses probed. A "Local
    // subnet(s)" scan is one address from here; the worker takes its
    // addresses from DiscoveryTargets.
    const int v3_phases = (scan.use_v3 && !scan.use_v3_probe) ? 2 : 1;
    const int ticks_per_transport = scan.wait_time *
        ((scan.use_v1 ? 1 : 0) + (scan.use_v2c ? 1 : 0) +
         (scan.use_v3 ? v3_phases : 0));

    s->MainUI()->DiscoveryProgress->setRange(0,
        num_transport*ticks_per_transport);

    dt->SetScan(scan);
    dt->start();
}

