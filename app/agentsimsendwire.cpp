// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "agentsimsendwire.h"

#include "netsnmp_runtime.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmpusm.h>

#include <QObject>

namespace AgentSimWire {

namespace {

// The dialog's pointer and its event sink, carried in the session's
// callback magic for the session's lifetime.
struct CallbackData
{
    void *magic = nullptr;
    void (*onEvent)(void *magic, SendEvent event, int reqid) = nullptr;
};

int SessionCallback(int op, struct snmp_session *, int reqid,
                    struct snmp_pdu *pdu, void *magic)
{
    auto *data = static_cast<CallbackData *>(magic);
    if (!data || !data->onEvent)
        return 1;

    // The verdicts the sender's log words: an inform acknowledged by a
    // RESPONSE, the retransmission budget running out, the message
    // refused on the wire. Everything else stays unreported.
    SendEvent event = SendEvent::Other;
    switch (op)
    {
    case NETSNMP_CALLBACK_OP_RECEIVED_MESSAGE:
        if (!pdu || pdu->command != SNMP_MSG_RESPONSE)
            return 1;
        event = SendEvent::Acknowledged;
        break;
    case NETSNMP_CALLBACK_OP_TIMED_OUT:
        event = SendEvent::TimedOut;
        break;
    case NETSNMP_CALLBACK_OP_SEND_FAILED:
        event = SendEvent::SendFailed;
        break;
    default:
        return 1;
    }
    data->onEvent(data->magic, event, reqid);
    // Returning 1 completes the pending request; 0 keeps it queued, and
    // the library retransmits an acknowledged inform to its retry
    // budget and then reports a timeout (spike S5).
    return 1;
}

}  // namespace


// The fill allocated these on the scratch session; snmp_open copies
// them into the opened session, so our copies are released on every path.
void FreeSessionFields(struct snmp_session *session)
{
    if (!session)
        return;
    free(session->peername);
    free(session->community);
    free(session->securityName);
    free(session->securityEngineID);
    free(session->securityAuthProto);
    free(session->securityPrivProto);
}

struct snmp_session *OpenSendSession(
    const AgentSim::NotificationSpec &spec, void *magic,
    void (*onEvent)(void *magic, SendEvent event, int reqid),
    QString *error)
{
    NetSnmpRuntime::Init();

    auto *scratch = new struct snmp_session;
    AgentSim::FillSession(spec, scratch);
    if (spec.version == AgentSim::NotificationVersion::V3 &&
        !spec.engineId.isEmpty() &&
        AgentSim::SeedUsmUser(scratch) != SNMPERR_SUCCESS)
    {
        *error = QObject::tr("The USM user %1 could not be seeded into "
                             "the engine's user table.")
                     .arg(spec.securityName);
        FreeSessionFields(scratch);
        delete scratch;
        return nullptr;
    }

    auto *data = new CallbackData{magic, onEvent};
    scratch->callback = &SessionCallback;
    scratch->callback_magic = data;

    struct snmp_session *session = snmp_open(scratch);
    if (!session)
    {
        *error = QObject::tr("The sender session to %1 could not be "
                             "opened: %2")
                     .arg(spec.host)
                     .arg(QString::fromLatin1(
                         snmp_api_errstring(scratch->s_snmp_errno)));
        delete data;
        FreeSessionFields(scratch);
        delete scratch;
        return nullptr;
    }
    // snmp_open copies what it needs; the fill's own allocations are
    // ours and die with the scratch. The callback data rides in the
    // open session until CloseSendSession.
    FreeSessionFields(scratch);
    delete scratch;
    return session;
}

bool SendPdu(struct snmp_session *session, struct snmp_pdu *pdu,
             QString *error)
{
    if (snmp_send(session, pdu) != 0)
        return true;
    // snmp_send consumed the PDU only on success; on failure it is
    // still ours to free.
    snmp_free_pdu(pdu);
    *error = QObject::tr("the library refused the message: %1")
                 .arg(QString::fromLatin1(
                     snmp_api_errstring(snmp_errno)));
    return false;
}

void CloseSendSession(struct snmp_session *session)
{
    if (!session)
        return;
    delete static_cast<CallbackData *>(session->callback_magic);
    snmp_close(session);
}

}  // namespace AgentSimWire
