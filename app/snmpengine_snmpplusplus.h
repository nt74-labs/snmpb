// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_SNMPPLUSPLUS_H
#define SNMPENGINE_SNMPPLUSPLUS_H

#include "snmpengine.h"
#include "snmpsession.h"
#include "tlssupport.h"

#include <QMap>

#include <memory>

namespace SnmpB {

/* Adapter #1: the snmp++ wire layer behind the SnmpEngine contract
 * (ADR 0010 stage 1). The engine owns the SnmpSession - the session
 * ladder, the event pump's wake-ups, the v3 processor and the trap
 * receiver - and forwards the contract to it. The request, trap, TLS
 * and USM surfaces move here in slices 1b-1d; until then the existing
 * call sites reach those pieces through the transitional accessors,
 * which retire as each surface moves. */
class SnmpPlusPlusEngine : public QObject, public SnmpEngine
{
public:
    explicit SnmpPlusPlusEngine(QObject *parent = nullptr);
    ~SnmpPlusPlusEngine() override;

    /* SnmpEngine: the pump and lifecycle (this slice's surface). */
    void Pump() override;
    void RearmPump() override;
    void SuspendDeadline() override;
    bool ShuttingDown() const override;

    /* Transitional accessors: the instance picker's synchronous column
     * walk and the USM profile dialog still work on the concrete
     * pieces (stage 5 gives them their own net-snmp shape). The
     * request, trap, TLS and USM surfaces moved behind the interface
     * in slices 1b-1d. */
    SnmpSession *Session() { return &session_; }
    TrapReceiver *Traps() { return session_.Traps(); }
    SnmpbSession *Sess() { return session_.Sess(); }
    USM *GetUSMObj() { return session_.GetUSMObj(); }
    bool Create(bool &v4, bool &v6, QString *err)
    {
        return session_.Create(v4, v6, err);
    }

    /* SnmpEngine: the single-GET surface (stage 1b-ii-1). */
    bool Open(const EngineTarget &target, QString *error) override;
    void Close() override;
    EngineStatus SendBlocking(const EnginePdu &request,
                              EnginePdu *response,
                              QString *statusText) override;
    bool SendAsync(const EnginePdu &request, ResponseFn callback,
                   void *cbdata, QString *error) override;
    QString TargetLabel() const override;

    /* Notification reception (stage 1c): the app-owned TrapReceiver
     * behind the contract. */
    bool Listen(const QStringList &specs,
                const QVector<EngineUsmUser> &users, TrapFn callback,
                void *cbdata, QString *error) override;
    void Unlisten() override;
    bool IsListening() const override;
    QString ListenerDescribe() const override;
    bool ReplyInform(const EnginePdu &reply, const QString &address,
                     unsigned short port, QString *error) override;

    /* The installation's v3 identity and the USM user seeding (stage
     * 1d): the v3 processor, the boot counter file and the stored user
     * file are the engine's pieces; the app owns the identity policy. */
    bool LocalEngineId(const QByteArray &engineId, unsigned int boots,
                       QString *error) override;
    unsigned int BootCounterLoad(const QString &path,
                                 const QByteArray &engineId,
                                 QString *error) override;
    bool BootCounterSave(const QString &path, const QByteArray &engineId,
                         unsigned int boots, QString *error) override;
    bool SeedUsers(const QString &path, QString *error) override;

    /* snmp++'s reason codes mapped onto the neutral delivery events;
     * public for the legacy send paths until stage 1b-ii-3 retires
     * them. */
    static EngineEvent EventFromReason(int reason);
    /* The TLS mapping install. Open() drives it from the bound
     * target's material; Agent::ConfigureTls also calls it directly for
     * the instance picker's synchronous walk, whose requests are built
     * outside the seam. */
    bool EnsureTlsMappings(const TlsSettings &settings, int timeout,
                           QString *error);
    void ResetTlsMappings();

private:
    static QString BootCounterProblem(int status);
    QString TlsLastError();
    bool DiscoverEngineId(const EngineTarget &target, QByteArray *engineId,
                          QString *error);
    /* The request PDU built from the neutral form: the shared body of
     * SendBlocking and SendAsync. SET's value mapping rides on the exact
     * snmp++ type (FromEngineVb keeps the wire encoding). */
    bool BuildRequestPdu(const EnginePdu &request, Pdu *pdu, QString *error);


    /* The TrapReceiver trampolines (stage 1c): the context is this
     * adapter. */
    static void TrapArrived(void *context, SnmpSocket fd, Pdu &pdu,
                            SnmpTarget &target);
    static void TrapRejected(void *context, int status,
                             const UdpAddress &from);

    /* The snmp++ C trampoline for queued requests: converts the reply
     * and hands it to the stored callback with the caller's context
     * (one delivery per queued request). */
    static void AdapterCallback(int reason, Snmp *snmp, Pdu &pdu,
                                SnmpTarget &target, void *cd);

    /* The bound target's snmp++ pieces (stage 1b-ii-1: the single-GET
     * path; later slices move the rest behind the interface). */
    std::unique_ptr<SnmpTarget> target_;
    EngineTarget bound_;        // the target Open last bound
    bool has_target_ = false;

    /* The TLS state Agent::ConfigureTls used to own; moved here so the
     * install lives with the mappings it drives. */
    TlsSettings tls_settings_;
    bool tls_configured_ = false;
    TlsSecurityCallback tls_callback_;
    QMap<QString, QByteArray> tls_engine_ids_;   // per "host/port"

    /* The trap receiver (stage 1c): the app-owned listener wrapper,
     * held by the engine; the reply parameters per source address. */
    struct ReplyTarget
    {
        std::unique_ptr<SnmpTarget> target;
        quintptr fd = 0;
    };
    std::unique_ptr<TrapReceiver> traps_;
    TrapFn trap_fn_;
    void *trap_cbdata_ = nullptr;
    std::map<QString, ReplyTarget> reply_targets_;

private:
    SnmpSession session_;   // owned: the snmp++ wire layer
};

}  // namespace SnmpB

#endif /* SNMPENGINE_SNMPPLUSPLUS_H */
