// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPSESSION_H
#define SNMPSESSION_H

#include <QObject>
#include <QHash>
#include <QTimer>
#include <QString>

#include <snmp_pp/snmp_pp.h>

#include "tlssupport.h"
#include "trapreceiver.h"

class QSocketNotifier;

/*
 * The snmp++ session and everything that lives and dies with it: the
 * SnmpbSession itself, the v3 message processor, the notification
 * receiver and the event pump (roadmap 12.4 step 4b, behaviour-neutral).
 *
 * Create() runs the transport ladder exactly as the Agent constructor
 * did: try both stacks, fall back per stack, give up with an error when
 * nothing is left. The ladder flips its bool parameters instead of
 * writing the settings store, so this class stays free of preferences;
 * the caller writes the flags back.
 */
class SnmpSession : public QObject
{
    Q_OBJECT

public:
    explicit SnmpSession(QObject *parent = nullptr);
    // The session. Request paths call through it; ConfigureTransport
    // configures it in place.
    SnmpbSession *Sess() { return snmp; }

    // The notification receiver. Created with the session; its callbacks
    // stay with the trap panel's owner (Agent), which knows where the
    // decoded traps go.
    TrapReceiver *Traps() { return traps; }

    // The v3 processor is created outside (the engine identity and boot
    // counter live in the settings store), then adopted as session state.
    void AdoptV3MP(v3MP *mp) { v3mp = mp; }
    USM *GetUSMObj() { return v3mp ? v3mp->get_usm() : nullptr; }

    // Set while this object is being destroyed, before the session goes
    // away: at that point the main window is already destroyed (main
    // declares the window before Snmpb, so it dies first) and an
    // outstanding request's SESSION_DESTROYED callback would touch the
    // freed query view. Exposed as a real heap-use-after-free by quitting
    // with a request in flight.
    bool ShuttingDown() const { return shutting_down; }

    // The session ladder. Returns false only when no session could be
    // created at all (err then says why). A stack the ladder had to drop
    // is reported by clearing its flag; the caller persists that.
    bool Create(bool &v4, bool &v6, QString *err);

    // Event-driven wake-ups: the session sockets are watched with
    // QSocketNotifiers (one per fd snmp++ currently selects on), and
    // deadline_timer fires only when a request retry or timeout is
    // pending -- replacing the never-stopped 100 ms/5 ms poll timer that
    // burned 0.7-0.9 % CPU at idle and put a 5 ms floor under every
    // response. Pump guards against re-entrancy: snmp++ holds
    // pevents_mutex across a whole pump, so a nested pump (from a modal
    // dialog's event loop inside a callback) would deadlock in the
    // library rather than merely re-enter here.
    void Pump();
    void RearmPump();
    // Suspends the deadline timer while a modal dialog is up; the socket
    // notifiers stay enabled on purpose (see Agent::StopTimer).
    void SuspendDeadline() { deadline_timer.stop(); }

    ~SnmpSession() override;

private:
    void SyncNotifiers();
    void ArmDeadline();

    SnmpbSession *snmp = nullptr;
    v3MP *v3mp = nullptr;
    TrapReceiver *traps = nullptr;
    bool shutting_down = false;

    QHash<int, QSocketNotifier *> read_notifiers;
    QTimer deadline_timer;
    bool pumping = false;
};

#endif
