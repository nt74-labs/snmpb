// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The round-trip test's receiver side, in its own translation unit:
// snmp++ and net-snmp cannot share one (both define the classic
// snmp_pdu structs), so the app's snmp++ TrapReceiver hides behind
// this plain-types wrapper and the net-snmp sender test includes only
// this header.

#ifndef ROUNDTRIP_RECEIVER_H
#define ROUNDTRIP_RECEIVER_H

#include <QString>

#include <functional>

// Delivers one notification's trap OID (numeric dotted form).
using RoundTripSink = std::function<void(const QString &notifyOid)>;

class RoundTripReceiver
{
public:
    ~RoundTripReceiver();

    // Binds the app's TrapReceiver on an ephemeral loopback port.
    // False with *error filled.
    bool Start(QString *error);
    void Stop();

    int Port() const { return port_; }
    int Notifications() const { return notifications_; }
    int Rejections() const { return rejections_; }
    int LastRejectStatus() const { return lastRejectStatus_; }
    void OnNotify(RoundTripSink sink) { sink_ = std::move(sink); }
    // The snmp++ callbacks (roundtrip_receiver.cpp) land here.
    void Deliver(const QString &notifyOid)
    {
        ++notifications_;
        if (sink_)
            sink_(notifyOid);
    }
    void Reject(int status)
    {
        ++rejections_;
        lastRejectStatus_ = status;
    }
private:
    // The snmp++ pieces, hidden from this header's readers.
    void *session_ = nullptr;   // Snmp*
    void *receiver_ = nullptr;  // TrapReceiver*
    int port_ = 0;
    int notifications_ = 0;
    int rejections_ = 0;
    int lastRejectStatus_ = 0;
    RoundTripSink sink_;
};

#endif  // ROUNDTRIP_RECEIVER_H
