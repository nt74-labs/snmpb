// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "snmpsession.h"

#include <QSet>
#include <QSocketNotifier>

#include <snmp_pp/snmp_pp.h>

SnmpSession::SnmpSession(QObject *parent)
    : QObject(parent)
{
}

bool SnmpSession::Create(bool &v4, bool &v6, QString *err)
{
    int status, status2;

    // Create our SNMP session object (the ladder the Agent constructor
    // used to run; each fallback disables a stack for the current run).
    if (v4 && v6)
    {
        snmp = new SnmpbSession(status, UdpAddress("0.0.0.0"), UdpAddress("::"));
        if (status != SNMP_CLASS_SUCCESS)
        {
            status2 = status;
            // Try dropping IPv6. A construction that reported failure has
            // still allocated its object; reassigning the pointer without
            // deleting it would leak it.
            delete snmp;
            snmp = new SnmpbSession(status, UdpAddress("0.0.0.0"));
            if (status != SNMP_CLASS_SUCCESS)
            {
                *err = QObject::tr("Could not create IPv4 session.\n%1")
                                    .arg(Snmp::error_msg(status));
                // Disable IPv4, for the current run only
                v4 = false;
                // Try dropping IPv4
                delete snmp;
                snmp = new SnmpbSession(status, UdpAddress("::"));
                if (status != SNMP_CLASS_SUCCESS)
                {
                    *err = QObject::tr("Could not create IPv4 and IPv6 sessions.\n%1\nAborting.")
                                        .arg(Snmp::error_msg(status));
                    return false;
                }
            }
            else
            {
                *err = QObject::tr("Could not create IPv6 session.\n%1")
                                    .arg(Snmp::error_msg(status2));
                // Disable IPv6, for the current run only
                v6 = false;
            }
        }
    }
    else if (v4)
    {
        snmp = new SnmpbSession(status, UdpAddress("0.0.0.0"));
        if (status != SNMP_CLASS_SUCCESS)
        {
            *err = QObject::tr("Could not create IPv4 session.\n%1\nAborting.")
                                .arg(Snmp::error_msg(status));
            return false;
        }
    }
    else if (v6)
    {
        snmp = new SnmpbSession(status, UdpAddress("::"));
        if (status != SNMP_CLASS_SUCCESS)
        {
            *err = QObject::tr("Could not create IPv6 session.\n%1\nAborting.")
                                .arg(Snmp::error_msg(status));
            return false;
        }
    }
    else
    {
        *err = QObject::tr("No transport protocol enabled. Aborting.");
        return false;
    }

    // Notification reception runs on sockets we own -- see the comment at the
    // top of app/trapreceiver.h for why Snmp::notify_register() cannot be used
    // with snmp++ 4.0.x. A failure here is not fatal: the browser works
    // without traps, and the reason is kept for the trap panel (by the
    // caller, which starts the receiver).
    traps = new TrapReceiver(snmp, this);

    connect(&deadline_timer, &QTimer::timeout, this, &SnmpSession::Pump);

    return true;
}

SnmpSession::~SnmpSession()
{
    // The notification sockets first (they use the session), then the
    // session -- the snmp++ graph behind it (transport mappings, which close
    // their sockets, the event list, the notify queues) goes with it -- then
    // the v3 message processor, which owns the USM and the security models.
    //
    // Before the session dies: ~Snmp answers every still-outstanding
    // request with a SESSION_DESTROYED callback, and the callbacks touch
    // the query view -- already freed, because the main window is gone by
    // the time ~Snmpb runs. Responses have no reader left; drop them.
    shutting_down = true;
    delete traps;
    delete snmp;
    delete v3mp;
}

void SnmpSession::Pump()
{
    // snmp++ holds pevents_mutex across the whole pump, so a nested call
    // would deadlock inside the library rather than merely re-enter here:
    // a modal dialog's event loop can run while a callback is on the
    // stack, and the old poll timer happily fired inside it.
    if (pumping)
        return;
    pumping = true;
    snmp->get_eventListHolder()->SNMPProcessPendingEvents();
    pumping = false;

    // The message queue just changed (responses consumed, retries
    // re-armed, possibly a walk's next request sent from a callback):
    // re-derive both wake-up sources from snmp++'s state.
    RearmPump();
}

void SnmpSession::RearmPump()
{
    // A callback that runs from inside the pump (async result, set result,
    // table-walk step, trap, and the retry/timeout path through
    // CSNMPMessage::ResendMessage) still executes with snmp++ holding
    // pevents_mutex. SyncNotifiers()'s SNMPGetFdSets() and ArmDeadline()'s
    // SNMPGetNextTimeout() both take that mutex, so re-arming here
    // deadlocks on the calling thread itself: observed on macOS as a
    // permanent GUI freeze the moment a query timed out (spindump:
    // "deadlocked ... com.apple.main-thread", all samples inside
    // RearmPump -> GetFdSets -> psynch_mutexwait).
    // The pump tail re-arms after SNMPProcessPendingEvents() has returned
    // and the mutex is released, which is the re-arm the queue needs;
    // skipping it here costs nothing.
    if (pumping)
        return;
    SyncNotifiers();
    ArmDeadline();
}

void SnmpSession::SyncNotifiers()
{
    fd_set readfds, writefds, exceptfds;
    int maxfds = 0;
    FD_ZERO(&readfds);
    FD_ZERO(&writefds);
    FD_ZERO(&exceptfds);
    snmp->get_eventListHolder()->SNMPGetFdSets(maxfds, readfds, writefds,
                                              exceptfds);

    // snmp++'s message queue fills readfds only (its write/except sets are
    // ignored), and lists a socket only while messages for it are
    // outstanding -- so with an empty queue the app has no snmp wake-ups
    // at all. The numeric iteration mirrors snmp++'s own HandleEvents(),
    // which walks the same range.
    QSet<int> wanted;
    for (int fd = 0; fd < maxfds; ++fd)
        if (FD_ISSET(fd, &readfds))
            wanted.insert(fd);

    for (int fd : wanted)
    {
        if (read_notifiers.contains(fd))
            continue;
        QSocketNotifier *notifier =
            new QSocketNotifier(fd, QSocketNotifier::Read, this);
        connect(notifier, &QSocketNotifier::activated,
                this, &SnmpSession::Pump);
        read_notifiers.insert(fd, notifier);
    }

    for (auto it = read_notifiers.begin(); it != read_notifiers.end();)
    {
        if (!wanted.contains(it.key()))
        {
            // deleteLater, not delete: a sync can run from the tail of a
            // pump that an activation of the very notifier being removed
            // started.
            it.value()->setEnabled(false);
            it.value()->deleteLater();
            it = read_notifiers.erase(it);
        }
        else
        {
            ++it;
        }
    }
}

void SnmpSession::ArmDeadline()
{
    // snmp++ answers in hundredths of seconds (an old units accident: the
    // target-class timeouts are centiseconds), with UINT_MAX for "nothing
    // pending" and 0 for "already due". The pump processes everything due
    // right before this runs, so 0 can only be a rounding artifact; one
    // more tick is the cheapest safe answer.
    const unsigned long centisecs =
        snmp->get_eventListHolder()->SNMPGetNextTimeout();
    if (centisecs == UINT_MAX)
    {
        deadline_timer.stop();
        return;
    }

    qint64 msecs = static_cast<qint64>(centisecs) * 10;
    if (msecs < 1)
        msecs = 1;
    deadline_timer.start(static_cast<int>(qMin<qint64>(msecs, INT_MAX)));
}
