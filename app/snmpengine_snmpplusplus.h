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

    /* Transitional accessors (retire in slices 1b-1d): the request
     * paths, the trap panel wiring and the v3 setup still work on the
     * concrete pieces. */
    SnmpSession *Session() { return &session_; }
    TrapReceiver *Traps() { return session_.Traps(); }
    SnmpbSession *Sess() { return session_.Sess(); }
    USM *GetUSMObj() { return session_.GetUSMObj(); }
    void AdoptV3MP(v3MP *mp) { session_.AdoptV3MP(mp); }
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

    /* snmp++'s reason codes mapped onto the neutral delivery events;
     * public for the legacy send paths until stage 1b-ii-3 retires
     * them. */
    static EngineEvent EventFromReason(int reason);
    /* The TLS mapping install, shared with the legacy request paths
     * through Agent::ConfigureTls until 1b-ii-2 moves them behind the
     * interface too: one implementation so both callers stay in step. */
    bool EnsureTlsMappings(const TlsSettings &settings, int timeout,
                           QString *error);
    void ResetTlsMappings();

private:
    QString TlsLastError();
    bool DiscoverEngineId(const EngineTarget &target, QByteArray *engineId,
                          QString *error);
    /* The request PDU built from the neutral form: the shared body of
     * SendBlocking and SendAsync. Stage 1b-ii-2a serves OID-bearing
     * varbinds; SET's value mapping follows with the varbind editor's
     * types (the wire encoding of Counter32 vs Gauge32 rides on the
     * exact snmp++ type). */
    bool BuildRequestPdu(const EnginePdu &request, Pdu *pdu, QString *error);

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

private:
    SnmpSession session_;   // owned: the snmp++ wire layer
};

}  // namespace SnmpB

#endif /* SNMPENGINE_SNMPPLUSPLUS_H */
