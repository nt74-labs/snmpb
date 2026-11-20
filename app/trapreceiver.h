// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
/*
    This file is part of the SnmpB project.

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 2 of the License, or
    (at your option) any later version.
*/
#ifndef TRAPRECEIVER_H
#define TRAPRECEIVER_H

#include <QObject>
#include <QString>
#include <QVector>

#include <snmp_pp/snmp_pp.h>

class Snmp;
class QSocketNotifier;
class UdpListener;

/*
 * Notification reception on sockets this application owns.
 *
 * Why not Snmp::notify_register(): in snmp++ 4.0.x the notify socket is a raw
 * socket created inside CNotifyEventQueue, but the only function that reads it,
 * receive_snmp_notification() in uxsnmp.cpp, first looks the descriptor up in
 * the session's transport mappings and returns SNMP_CLASS_TL_FAILED when there
 * is none. The notification socket is never one of them, so the datagram is
 * never read, the socket stays readable, and
 * EventListHolder::SNMPProcessPendingEvents() spins in `while (nfound > 0)`
 * until the process is at 100 % CPU and the GUI is frozen. Measured against
 * snmp++ 4.0.2 on 2026-11-20: one v2c trap leaves Recv-Q at 960 bytes forever
 * and the callback reports -22 "Transport operation failed" on every tick.
 *
 * So the application binds its own sockets and drains them itself, while
 * everything that must not be reimplemented -- BER, USM authentication and
 * privacy, v3 message processing -- stays in snmp++ through SnmpMessage and
 * the session's v3MP.
 *
 * This is also the shape the TCP/TLS phases need: a list of listeners, each
 * with its own descriptor, instead of one queue that owns one socket.
 */
class TrapReceiver : public QObject
{
    Q_OBJECT

public:
    // A notification was decoded. The listener's descriptor is passed along so
    // an INFORM can be answered on the socket it arrived on. Neither pdu nor
    // target outlive the call.
    typedef void (*NotifyCallback)(void *context, SnmpSocket fd,
                                   Pdu &pdu, SnmpTarget &target);

    // A message arrived but could not be turned into a notification (unknown
    // USM user, bad digest, undecodable packet). Dropping it silently is how
    // "traps do not work" becomes a mystery, so the caller gets to show it.
    typedef void (*RejectCallback)(void *context, int status,
                                  const UdpAddress &from);

    explicit TrapReceiver(Snmp *session, QObject *parent = nullptr);
    ~TrapReceiver() override;

    void SetCallbacks(NotifyCallback notify, RejectCallback reject,
                      void *context);

    // Opens one UDP listener per address. All or nothing: on failure every
    // listener opened so far is closed and error explains which address was
    // rejected and why.
    bool Start(const QVector<UdpAddress> &addresses, QString *error);
    void Stop();

    bool IsRunning() const { return !listeners_.isEmpty(); }

    // Answers a confirmed notification (INFORM) on the socket it arrived on.
    // Snmp::response() cannot be used: in 4.0.x its fd argument is unused and
    // the message leaves from the session's own socket, so the originator sees
    // a reply from a port it never talked to and drops it. Returns an SNMP
    // error code.
    int Reply(SnmpSocket fd, Pdu &pdu, SnmpTarget &target);

    // "udp:162", or "udp:162, udp6:162" -- for the trap panel label.
    QString Describe() const;

private:
    void Drain(UdpListener *listener);

    Snmp *session_;
    QVector<UdpListener *> listeners_;
    QVector<QSocketNotifier *> notifiers_;
    NotifyCallback notify_;
    RejectCallback reject_;
    void *context_;
};

#endif // TRAPRECEIVER_H
