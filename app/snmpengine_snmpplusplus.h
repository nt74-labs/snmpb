// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_SNMPPLUSPLUS_H
#define SNMPENGINE_SNMPPLUSPLUS_H

#include "snmpengine.h"
#include "snmpsession.h"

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


private:
    SnmpSession session_;   // owned: the snmp++ wire layer
};

}  // namespace SnmpB

#endif /* SNMPENGINE_SNMPPLUSPLUS_H */
