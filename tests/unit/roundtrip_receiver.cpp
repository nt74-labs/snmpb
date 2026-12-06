// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "roundtrip_receiver.h"


#include <snmp_pp/snmp_pp.h>

#ifdef SNMP_PP_NAMESPACE
using namespace Snmp_pp;
#endif

#include "trapreceiver.h"

namespace
{

void TrapArrived(void *context, SnmpSocket, Pdu &pdu, SnmpTarget &)
{
    auto *self = static_cast<RoundTripReceiver *>(context);
    if (!self)
        return;
    Oid id;
    pdu.get_notify_id(id);
    self->Deliver(QString::fromLatin1(id.get_printable()));
}

void TrapRejected(void *context, int status, const UdpAddress &)
{
    if (auto *self = static_cast<RoundTripReceiver *>(context))
        self->Reject(status);
}

}  // namespace

RoundTripReceiver::~RoundTripReceiver()
{
    Stop();
}

bool RoundTripReceiver::Start(QString *error)
{
    Snmp::socket_startup();
    int status = SNMP_CLASS_SUCCESS;
    auto *snmp = new Snmp(status, UdpAddress("127.0.0.1"));
    if (status != SNMP_CLASS_SUCCESS)
    {
        *error = QString::fromLatin1(Snmp::error_msg(status));
        delete snmp;
        return false;
    }
    session_ = snmp;

    auto *receiver = new TrapReceiver(snmp);
    receiver->SetCallbacks(&TrapArrived, &TrapRejected, this);
    if (!receiver->Start({ UdpAddress("127.0.0.1") }, error))
    {
        if (error->isEmpty())
            *error = QStringLiteral("the trap receiver refused to start");
        delete receiver;
        delete snmp;
        session_ = nullptr;
        return false;
    }
    receiver_ = receiver;

    // The bound port reads back out of the receiver's own description
    // (the same pattern tst_trapreceiver uses for its ephemeral binds).
    const QString where = receiver->Describe();
    port_ = where.startsWith(QStringLiteral("udp:"))
        ? where.mid(where.indexOf(QLatin1Char(':')) + 1).toInt()
        : 0;
    if (port_ <= 0)
    {
        *error = where.isEmpty()
            ? QStringLiteral("the trap receiver did not report its bind")
            : where;
        Stop();
        return false;
    }
    return true;
}

void RoundTripReceiver::Stop()
{
    if (receiver_)
    {
        static_cast<TrapReceiver *>(receiver_)->Stop();
        delete static_cast<TrapReceiver *>(receiver_);
        receiver_ = nullptr;
    }
    if (session_)
    {
        delete static_cast<Snmp *>(session_);
        session_ = nullptr;
        Snmp::socket_cleanup();
    }
    port_ = 0;
}
