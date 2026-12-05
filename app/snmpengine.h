// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_H
#define SNMPENGINE_H

#include <QByteArray>
#include <QString>
#include <QVector>

#include <vector>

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
    Response, Trap, Inform, Report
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
};

}  // namespace SnmpB

#endif /* SNMPENGINE_H */
