// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The trap receiver's net-snmp implementation (ADR 0010 stage 3): the
// listeners are net-snmp sessions, every decoded notification (and every
// rejected message, with an empty pdu and the reason in `detail`) arrives
// through the seam's TrapFn, and INFORM replies go back on the session the
// notification arrived on. Widget-free and unit-tested like the sender.
//
// The receive side is net-snmp on purpose (ADR 0010): this is the same
// ground apps/snmptrapd.c stands on. The mechanics were measured in spike
// S5 before any of this was written; the ones that are not obvious from
// the API carry the measurement in their comment.

#ifndef NETSNMPTRAPRECEIVE_H
#define NETSNMPTRAPRECEIVE_H

#include <QHash>
#include <QTimer>
#include <QVector>

#include "snmpengine.h"

struct snmp_session;   // net-snmp: typedef'd to netsnmp_session
struct snmp_pdu;       // net-snmp: typedef'd to netsnmp_pdu

namespace SnmpB
{

class NetSnmpTrapReceiver : public QObject
{
    Q_OBJECT

public:
    explicit NetSnmpTrapReceiver(QObject *parent = nullptr);
    ~NetSnmpTrapReceiver() override;

    /* Bind one listener per spec ("udp:162", "udp6:162",
     * "udp:ADDR:162", "udp6:[ADDR]:162", ...; the same
     * wording the trap panel's status line shows) and route every decoded
     * notification - and every rejected message - through `callback`.
     * The USM users are seeded into the engine's user table bound to this
     * installation's identity (engine users bind per engine in net-snmp,
     * spike S6; a trap from an engine we hold no user for is rejected by
     * the library and never reaches `callback`). False with *error filled
     * when a spec cannot be bound; a user that cannot be seeded only
     * warns.
     * `prebound` carries UDP descriptors already bound by the privileged
     * helper (Linux AppImage), keyed by spec.  Listen takes ownership of
     * every descriptor in the map: the one for a spec becomes that
     * listener's socket, leftovers are closed even on failure. */
    bool Listen(const QStringList &specs, const QVector<EngineUsmUser> &users,
                TrapFn callback, void *cbdata, QString *error,
                const QHash<QString, int> &prebound = QHash<QString, int>());
    void Stop();
    bool IsRunning() const;
    // Turns net-snmp's USM reject counters into rejected trap rows;
    // called by the usm_watch_ timer while listening.
    void WatchUsmStats();
    /* The bound listeners, comma-joined ("udp:162, udp6:162"). */
    QString Describe() const;
    /* The ports actually bound, in spec order (an ephemeral "udp:0"
     * reports the port the kernel picked). */
    QVector<unsigned short> BoundPorts() const;

    /* Answer a confirmed notification (INFORM) on the listener it arrived
     * on. The reply echoes the remembered message: its varbinds, request
     * id, version, security material and source address. False when no
     * inform is remembered for that source. */
    bool ReplyInform(const EnginePdu &reply, const QString &address,
                     unsigned short port, QString *error);

private:
    static int ReceiveCallback(int op, struct snmp_session *session,
                               int reqid, struct snmp_pdu *pdu, void *magic);

    void Deliver(const EngineNotification &note);
    void DeliverReject(const QString &detail, const QString &address,
                       unsigned short port);

    struct Listener
    {
        struct snmp_session *session = nullptr;
        QString where;
    };

    /* The remembered material of the last confirmed notification per
     * listener: the raw pieces an echo reply needs, cloned at delivery
     * time (the library frees the received pdu after the callback). */
    struct RememberedInform
    {
        struct snmp_pdu *response = nullptr;   // built, unsent
        QString address;
        unsigned short port = 0;
        int reqid = 0;
    };

    QVector<Listener> listeners_;
    TrapFn trap_fn_;
    void *trap_cbdata_ = nullptr;
    RememberedInform remembered_;
    QTimer *pump_;
    // v3 USM rejects happen inside net-snmp's decode, before any
    // callback: only the library's own counters see them. A slow
    // timer reads those counters and turns a delta into a rejected
    // row, so an operator sees that notifications are being dropped
    // and why (unknown engine, unknown user, wrong digest) instead
    // of silence.
    QTimer *usm_watch_ = nullptr;
    quint32 usm_unknown_engine_ = 0;
    quint32 usm_unknown_user_ = 0;
    quint32 usm_wrong_digest_ = 0;
};

}  // namespace SnmpB

#endif  // NETSNMPTRAPRECEIVE_H
