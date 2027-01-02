// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_H
#define SNMPENGINE_H

#include <QByteArray>
#include "tlssettings.h"
#include <QString>
#include <QVector>

#include <functional>
#include <vector>

/*
 * The engine-neutral wire contract (ADR 0010). One implementation
 * exists: the net-snmp adapter (stage 5 built it beside the old snmp++
 * adapter; stage 6b deleted that one, and Agent calls this interface
 * instead of the library). The seam predates the excise and stays: it
 * keeps the library's C headers out of the app's translation units and
 * pins the behaviour the tests hold in place.
 */

namespace SnmpB {

/* The SNMP version, neutral. The values are the wire's own numbering
 * (net-snmp's SNMP_VERSION_*; the old snmp++ enum used the same
 * numbers, which is why the migration brought no renumbering). */
enum class EngineVersion
{
    V1 = 0,
    V2c = 1,
    V3 = 3
};

/* Everything a profile carries that the wire needs (ADR 0010, stage
 * 1b). The struct is engine-agnostic config data: the engine maps it
 * to its netsnmp_session (the deleted snmp++ adapter mapped it to
 * CTarget/UTarget - the struct's shape is the migration contract).
 * securityLevel is the profile's 0/1/2 index (noAuthNoPriv /
 * authNoPriv / authPriv); the engine maps it to the library's
 * constants, exactly where ConfigPduFromSettings did. */
struct EngineTarget
{
    QString addressText;             // "host/port" as the profile carries it
    EngineVersion version = EngineVersion::V1;

    QString readCommunity;           // v1/v2c
    QString writeCommunity;

    /* v3 */
    QString securityName;
    int securityLevel = 2;           // the profile's index, see above
    QString contextName;
    QByteArray contextEngineId;      // decoded octets; empty = discover
    quint32 engineBoots = 0;         // the target's cached engine state;
    quint32 engineTime = 0;          // zero lets the discovery probe and
                                     // the report dance fill the LCD

    int timeout = 1;                 // seconds
    int retries = 0;

    enum class Transport
    {
        Udp,
        Tcp,
        Tls
    } transport = Transport::Udp;

    TlsSettings tls;                 // the profile's TLS material (ADR 0008)
};

/* The send's outcome, neutral. Answered means a response PDU is in
 * `response` - including an agent refusal (a non-zero error status or
 * a noSuchObject exception), which the caller classifies from the PDU
 * itself. statusText names any failure in the engine's own wording. */
enum class EngineStatus
{
    Answered,
    Timeout,
    TransportFailure,                // cannot open / peer closed (stream)
    TransportUnsupported,
    TransportInUse,
    TransportAccessDenied,
    Failure                          // anything else; statusText has the words
};

/* One varbind, engine-neutral (ADR 0010, stage 1b). The syntax is the
 * RFC 2578 ASN.1 tag: both stacks' enums carry the same values (snmp++'s
 * sNMP_SYNTAX_* and net-snmp's ASN_*), so the tag passes through
 * unchanged and each adapter maps at its own boundary. The payload
 * fields mirror the MIB backend's MibValue so the rendering path reads
 * one shape regardless of engine; the field that applies is set by the
 * syntax. `printable` is the engine's own printable form - the fallback
 * and text-kind rendering, kept engine-specific on purpose so each
 * adapter renders the way its library always did. */
struct EngineVb
{
    QString oid;                    // dotted-numeric, printable form
    int syntax = 0;                 // RFC 2578 tag (0 = no value)
    qint64 signedValue = 0;
    quint64 unsignedValue = 0;
    QByteArray bytes;
    QVector<quint32> oidValue;
    QString printable;
};

/* One PDU's content, engine-neutral (ADR 0010, stage 1b). The command
 * is the neutral type below; each adapter maps it to its own constants
 * at its boundary. */
enum class EnginePduType
{
    Get, GetNext, GetBulk, Set,
    Response, Trap, V1Trap, Inform, Report
};


struct EnginePdu
{
    EnginePduType type = EnginePduType::Get;
    std::vector<EngineVb> vbs;
    int nonrepeaters = 0;           // GetBulk
    int maxrepetitions = 10;        // GetBulk
    int errorStatus = 0;
    int errorIndex = 0;
    QByteArray contextEngineId;
    QString contextName;
    int requestId = 0;              // a reply echoes the request's
    int messageId = 0;              // v3 msgID
    QString notifyId;               // the trap OID (snmpTrapOID.0, or the
                                    // v1 enterprise+generic derivation)
    quint64 timestamp = 0;          // a notification's TimeTicks
    QString v1Enterprise;           // a v1 trap's enterprise OID
    QString v1AgentAddress;         // a v1 trap's agent; wins over the UDP
                                    // source when it carries one
};

/* One decoded notification (or rejection) as delivered to the trap
 * panel. `source` is the effective agent address: a v1 trap's embedded
 * agent when it carries one, the UDP source otherwise - the delivery
 * rule lives in the adapter, next to the fields it reads. */
struct EngineNotification
{
    EnginePdu pdu;
    EngineVersion version = EngineVersion::V1;
    QString community;              // v1/v2c
    int securityLevel = 0;          // v3: 1 noAuthNoPriv, 2 authNoPriv, 3 authPriv
    QString sourceAddress;          // the bare IP the notification came from
    unsigned short sourcePort = 0;  // its UDP source port
    QString detail;                 // the reject reason, for failures
};

/* One USM user as the receiver seeds it (stage 3b): the profile
 * store's protocol ints (auth 0 none, 1 MD5, 2 SHA1, 3 SHA-224,
 * 4 SHA-256, 5 SHA-384, 6 SHA-512; priv 0 none, 1 DES, 2 3DES,
 * 3 IDEA, 4 AES-128, 5 AES-192, 6 AES-256), the passphrases in UTF-8.
 * The engine localizes the keys against its own identity (RFC 3414). */
struct EngineUsmUser
{
    QString name;
    int authProto = 0;
    QString authPass;
    int privProto = 0;
    QString privPass;
    /* The sender's engine ID an unconfirmed v3 trap authenticates
     * against (RFC 3411 s3.2 localizes USM keys against an engine
     * identity; RFC 3412 s6 makes the SENDER authoritative for
     * unconfirmed notifications). Empty means the user accepts only
     * receiver-authoritative traffic: requests and informs. With it
     * set, the trap receiver also seeds a clone localized against
     * this identity, so v3 traps from that sender pass USM. */
    QByteArray trapEngineId;
};

/* The trap delivery callback. Failures arrive with an empty pdu and
 * the reason in `detail`. */
using TrapFn = std::function<void(const EngineNotification &note,
                                  void *cbdata)>;
/* The delivery events a response callback receives, neutral. The
 * adapter maps its library's reason codes onto these; the callback's
 * `detail` carries the engine's own wording for the failure events. */
enum class EngineEvent
{
    Response,           // an answer PDU arrived; `pdu` carries it
    Timeout,            // the request timed out; `pdu` is empty
    TransportFailure,   // the transport died delivering (stream)
    TransportUnsupported,
    TransportInUse,
    TransportAccessDenied,
    Failure,            // anything else; `detail` has the engine's words
    Notification,       // a trap/inform arrived (stage 1c routes these)
    SessionDestroyed    // the engine is going away; handlers must not
                        // touch freed UI
};

/* The response callback. `cbdata` is the caller's operation context,
 * handed back untouched - the adapter never looks inside it. */
using ResponseFn = std::function<void(EngineEvent event,
                                      const EnginePdu &pdu,
                                      const QString &detail,
                                      void *cbdata)>;
class SnmpEngine;

/* The construction point (stage 6a): the app's TU cannot name the
 * engine adapter's header (the library's C headers stay behind the
 * seam), so the adapter defines this factory in its own translation
 * unit and the app holds the seam type. The engine is net-snmp
 * (ADR 0010 stage 6). */
SnmpEngine *CreateNetSnmpEngine(QObject *parent);

class SnmpEngine
{
public:
    virtual ~SnmpEngine() = default;

    /* The event pump. Qt owns the loop for both engines (ADR 0004's
     * rule; S1 measured the same contract on net-snmp). Pump services
     * readable session sockets and expired requests; RearmPump
     * reschedules after a synchronous detour; SuspendDeadline pauses
     * the retry timer while a modal dialog is up. */
    virtual void Pump() = 0;
    virtual void RearmPump() = 0;
    virtual void SuspendDeadline() = 0;

    /* Set while the engine is being destroyed, before the session goes
     * away: an outstanding request's SESSION_DESTROYED callback would
     * otherwise touch freed UI. */
    virtual bool ShuttingDown() const = 0;

    /* Bind the engine to one target (ADR 0010's session-per-target
     * model): the address selection, the TLS transport configuration
     * and the RFC 5343 engine-ID discovery all bind here. Re-Open
     * with changed material rebinds. */
    virtual bool Open(const EngineTarget &target, QString *error) = 0;
    virtual void Close() = 0;

    /* One blocking request-response round trip (the single-GET path;
     * TLS/TSM stays blocking per ADR 0008 section 6). On Answered the
     * reply is in `response`. */
    virtual EngineStatus SendBlocking(const EnginePdu &request,
                                      EnginePdu *response,
                                      QString *statusText) = 0;

    /* Queue one asynchronous request; the reply arrives through the
     * pump-delivered callback. False means the engine refused the
     * message before queuing - no callback will ever fire - and `error`
     * says why. */
    virtual bool SendAsync(const EnginePdu &request, ResponseFn callback,
                           void *cbdata, QString *error) = 0;

    /* The printable form of the bound target ("udp:127.0.0.1/161"),
     * for the timeout wording. "the agent" when nothing is bound. */
    virtual QString TargetLabel() const = 0;

    /* Notification reception (stage 1c). The engine owns the listener
     * sockets; each decoded notification (and each rejected message,
     * with `note.pdu` empty and `detail` naming the reason) arrives
     * through `callback`. The specs are "udp:162", "udp6:162", ... -
     * the same wording the trap panel's status line shows. */
    virtual bool Listen(const QStringList &specs,
                        const QVector<EngineUsmUser> &users, TrapFn callback,
                        void *cbdata, QString *error) = 0;
    virtual void Unlisten() = 0;
    virtual bool IsListening() const = 0;
    virtual QString ListenerDescribe() const = 0;

    /* The TLS material's pre-open handling. The net-snmp engine reads
     * the settings at Open (stage 5c); these two are the seam's
     * no-op shape, kept for the trap-restart path they used to serve
     * (the deleted snmp++ adapter installed its transport mappings
     * here). */
    virtual bool EnsureTlsMappings(const TlsSettings &settings,
                                   int timeout, QString *error) = 0;
    virtual void ResetTlsMappings() = 0;

    /* Answer a confirmed notification (INFORM) on the socket it arrived
     * on. The reply carries the inform's varbinds and request id; the
     * engine remembers the message parameters the notification arrived
     * with. */
    virtual bool ReplyInform(const EnginePdu &reply, const QString &address,
                             unsigned short port, QString *error) = 0;

    /* The installation's SNMPv3 identity (RFC 3411: an engine retains
     * its engine ID across restarts, and agents key their boots/time
     * windows to it). The engine builds its v3 processor around the id
     * and the boot count; the caller owns the identity policy (where
     * the id comes from, when the counter increments). False fills
     * `error` with the engine's reason. */
    virtual bool LocalEngineId(const QByteArray &engineId,
                               unsigned int boots, QString *error) = 0;

    /* The boot counter file. The format and the I/O are the engine's
     * (it has to read back what it wrote); the increment policy is the
     * caller's. Load returns the counter and fills `error` when the
     * read failed - a file without an entry for this installation is
     * not a failure (first start: the counter begins at zero). */
    virtual unsigned int BootCounterLoad(const QString &path,
                                         const QByteArray &engineId,
                                         QString *error) = 0;
    virtual bool BootCounterSave(const QString &path,
                                 const QByteArray &engineId,
                                 unsigned int boots, QString *error) = 0;

    /* Seed the v3 user table from the stored user file. The file
     * format is the engine's to parse (the app only materializes its
     * credential store around it); users arrive with passphrases and
     * are localized inside the engine, the way the profile dialog
     * adds them. False fills `error` with the reason. */
    virtual bool SeedUsers(const QString &path, QString *error) = 0;
};

}  // namespace SnmpB

#endif /* SNMPENGINE_H */
