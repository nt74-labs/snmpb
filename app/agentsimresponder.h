// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The agent simulator's responder, widget-free (see agentsimulator.h for what
// tool is for). Split out so the unit test links the semantics without
// QDialog, the same way snmpb_vbview separates the varbind rendering.
// Stage 4 (ADR 0010): the semantics run on the seam's neutral types -
// the wire half (agentsimulator.cpp) maps net-snmp's PDU API onto them,
// and stage 6's engine flip does not touch this file.

#ifndef AGENTSIMRESPONDER_H
#define AGENTSIMRESPONDER_H

#include <QVector>

#include "snmpengine.h"

namespace AgentSim
{

// One served OID: its full instance OID and the value to answer with.
// The key is the OID's numeric components; the lexicographic RFC 3411
// order is component-wise, which a dotted string is not ("...10" sorts
// before "...2" as text).
struct ViewEntry
{
    QString oid;
    QVector<quint32> key;
    SnmpB::EngineVb value;      // syntax and value set; the answer's payload
    bool writable = false;      // SET updates this entry when true
};

// The served view, sorted lexicographically by OID (the order GETNEXT and
// GETBULK walk in, RFC 3416 s3). Built once at startup.
QVector<ViewEntry> BuildView(int tableRows);

// A dotted-numeric OID as its numeric components: the view's sort key,
// and the wire half's parse for request OIDs. Empty when the text is
// not numeric dotted form.
QVector<quint32> ParseOid(const QString &dotted);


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
// live. The response carries the request's ID so the client can match it,
// and type Response. For an unsupported PDU type the returned PDU has no
// varbinds and its type stays Get (the caller sends nothing).
SnmpB::EnginePdu Respond(const SnmpB::EnginePdu &request,
                  const QVector<ViewEntry> &view,
                  quint64 now,
                  // GETBULK repetition clamp, mirroring net-snmp's
                  // maxGetbulkResponses (default 100): a real agent may answer
                  // far fewer varbinds than the client asked for, and a client
                  // must tolerate that.
                  int bulk_cap = 100,
                  // v1 answers differ from v2c (RFC 1157 vs RFC 3416): a
                  // missing object is a PDU-level noSuchName with an error
                  // index, not a per-varbind exception, and there is no
                  // endOfMibView.
                  SnmpB::EngineVersion version = SnmpB::EngineVersion::V2c);

// What the responder reports to the simulator's notification hooks:
// an answered GET or a successful SET, otherwise None.
enum class HookEvent { None, Get, Set };

// Same answers, but against the caller's live view: SET requests for the
// entries BuildView marks writable are type-checked, applied atomically and
// answered with the assigned values. The other entries still refuse with
// notWritable. When `hook` is non-null it receives the hook event for the
// answered request (None when the request was not an answered GET or a
// successful SET, including a SET refused by validation).
SnmpB::EnginePdu RespondWritable(const SnmpB::EnginePdu &request,
                                 QVector<ViewEntry> &view,
                                 quint64 now, int bulk_cap = 100,
                                 SnmpB::EngineVersion version = SnmpB::EngineVersion::V2c,
                                 HookEvent *hook = nullptr);

}  // namespace AgentSim

#endif  // AGENTSIMRESPONDER_H
