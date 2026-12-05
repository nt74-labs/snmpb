// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_H
#define SNMPENGINE_H

/*
 * The engine-neutral wire contract (ADR 0010, stage 1). Adapter #1
 * wraps the snmp++ wire layer; adapter #2 (stage 5) implements the same
 * contract on net-snmp, and Agent calls the interface instead of either
 * library. The surface grows one extraction slice at a time and every
 * slice keeps behaviour and the tests identical.
 *
 * This slice routes the event pump and the lifecycle flag - the two
 * things every request path already consults. The request, trap, TLS
 * and USM surfaces follow in slices 1b-1d as they are moved behind
 * this interface.
 */

namespace SnmpB {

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
};

}  // namespace SnmpB

#endif /* SNMPENGINE_H */
