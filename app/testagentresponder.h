// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The test agent's responder, widget-free (see testagent.h for what the
// tool is for). Split out so the unit test links the semantics without
// QDialog, the same way snmpb_vbview separates the varbind rendering.

#ifndef TESTAGENTRESPONDER_H
#define TESTAGENTRESPONDER_H

#include <QVector>

#include <snmp_pp/snmp_pp.h>

namespace SnmpBTestAgent
{

// One served OID: its full instance OID and the value to answer with.
struct ViewEntry
{
    Oid oid;
    Vb value;      // OID and syntax set; the answer's payload
};

// The served view, sorted lexicographically by OID (the order GETNEXT and
// GETBULK walk in, RFC 3416 s3). Built once at startup.
QVector<ViewEntry> BuildView(int tableRows);


// TCP stream framing for SNMP-over-TCP (RFC 3417 s3: one BER message per
// segment, no framing bytes, a sender may split). Widget-free so the unit
// test can drive it without sockets.
enum class Frame
{
    Message,    // *message holds one complete message, peeled off the front
    NeedMore,   // the buffer holds a partial message; wait for more bytes
    Fatal       // the stream cannot be a real SNMP message; close
};
enum class FrameError
{
    None,
    BadHeader,  // indefinite length, or more than four length octets
    NotSnmp     // wrong tag, or a declared length over 65535
};
// On Message, *message is set and the consumed bytes are removed from the
// front of buf. On Fatal, *error names the cause and *detail the offending
// value (the tag for NotSnmp's first argument).
Frame NextTcpMessage(QByteArray &buf, QByteArray *message,
                     FrameError *error = nullptr,
                     int *bad_tag = nullptr, quint64 *bad_length = nullptr);
// Answers one request PDU. The community check is the caller's job: a v2c
// agent drops a bad community silently (RFC 3411 s4.2.2), which the
// transport half does before calling. `now` is the agent's uptime in
// hundredths of a second, substituted into sysUpTime.0 so the value is
// live. The response PDU carries the request's ID so the client can match
// it. For an unsupported PDU type the returned PDU has no varbinds and
// type 0; the caller sends nothing.
Pdu Respond(const Pdu &request,
            const QVector<ViewEntry> &view,
            long now,
            // GETBULK repetition clamp, mirroring net-snmp's
            // maxGetbulkResponses (default 100): a real agent may answer
            // far fewer varbinds than the client asked for, and a client
            // must tolerate that.
            int bulk_cap = 100,
            // v1 answers differ from v2c (RFC 1157 vs RFC 3416): a
            // missing object is a PDU-level noSuchName with an error
            // index, not a per-varbind exception, and there is no
            // endOfMibView.
            int version = version2c);

}  // namespace SnmpBTestAgent

#endif  // TESTAGENTRESPONDER_H
