// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The agent simulator's notification sender: the pure model behind the
// tool's "Sends traps" section (ADR 0010 stage 2). A spec decides
// everything the wire needs; FillSession and BuildPdu turn it into the
// net-snmp pieces the dialog opens and sends. Widget-free and
// unit-tested like the responder.
//
// The wire side is net-snmp on purpose (ADR 0010): this is the same
// ground apps/snmptrap.c stands on, and the first wire code in the
// application that is not engine-neutral. The v1/v2c/v3 shapes, the engine
// identity rules and the inform retransmission behaviour were measured
// in spike S4 before any of this was written.

#ifndef AGENTSIMSENDER_H
#define AGENTSIMSENDER_H

#include <QByteArray>
#include <QString>
#include <QVector>

struct snmp_session;   // net-snmp: typedef'd to netsnmp_session
struct snmp_pdu;       // net-snmp: typedef'd to netsnmp_pdu

namespace AgentSim {

enum class NotificationVersion { V1, V2c, V3 };

// The USM protocols, engine-neutral: the dialog maps the app's USM
// table's constants onto these, and each engine maps them onto its own
// arrays (here: net-snmp's).
enum class AuthProto { None, Md5, Sha1, Sha224, Sha256, Sha384, Sha512 };
enum class PrivProto { None, Des, Aes128, Aes192, Aes256 };

// The presets the section offers, mapped onto the wire fields: v1
// carries the trap as generic/specific (RFC 1157 s4.1, RFC 2578 s8),
// v2c/v3 carry it as the snmpTrapOID.0 value (1.3.6.1.6.3.1.1.5.N for
// the standard traps). "Custom" is generic 6 (enterprise-specific) on
// v1 and any OID on v2c/v3.
enum class Preset { ColdStart, WarmStart, LinkDown, LinkUp,
                    AuthenticationFailure, EgpNeighborLoss, Custom };

struct PresetFields
{
    int generic = 0;         // the v1 trap_type; 6 = enterprise-specific
    int specific = 0;        // v1; meaningful when generic is 6
    QString notifyOid;       // the v2c/v3 snmpTrapOID.0 value
};

PresetFields PresetFieldsFor(Preset preset, const QString &customOid,
                             int specific);

// One payload varbind. The OID is numeric dotted form (the dialog
// resolves names through the loaded MIBs first); the type is one of
// snmp_add_var's value letters: i (integer), u (unsigned), s (string),
// x (hex), d (decimal hex), o (object id), t (timeticks), a (address),
// b (bits), U (counter64).
struct Varbind
{
    QString oid;
    char type = 's';
    QString value;
};

struct NotificationSpec
{
    NotificationVersion version = NotificationVersion::V2c;
    bool inform = false;           // v2c/v3 only: a confirmed notification
    QString host = QStringLiteral("127.0.0.1");
    unsigned short port = 162;

    QString community;             // v1/v2c

    // v3: the USM material. The engine identity is the application's
    // own (engineid.h): the sender is authoritative for its engine,
    // and its boots/time record must exist before the first send.
    QString securityName;
    int securityLevel = 3;         // 1 noAuthNoPriv, 2 authNoPriv, 3 authPriv
    QByteArray engineId;           // the app's engine ID octets
    unsigned int boots = 1;
    unsigned int seconds = 0;      // engine time: seconds since boots
    AuthProto authProto = AuthProto::None;   // none = noAuth
    QString authPassphrase;
    PrivProto privProto = PrivProto::None;   // none = noPriv
    QString privPassphrase;

    // v1 trap fields. An empty enterprise leaves the library's default
    // in place (the same behaviour spike S4 measured).
    QString enterprise;
    int generic = 6;
    int specific = 0;

    // v2c/v3: the snmpTrapOID.0 value (numeric dotted form).
    QString notifyOid = QStringLiteral("1.3.6.1.6.3.1.1.5.1");

    QVector<Varbind> payload;      // after the mandatory fields
    unsigned long uptimeCs = 0;    // sysUpTime.0 / the v1 time field

    // Fault knobs, the responder's semantics and wording.
    int dropEveryNth = 0;          // 0 = never; (seq % n) == 0 drops
    int timeoutSecs = 5;           // informs: the response wait
    int retries = 2;               // informs: retransmissions

    // Session-relevant equality: the dialog reopens its session when
    // anything here changes.
    bool operator==(const NotificationSpec &other) const
    {
        return version == other.version && inform == other.inform &&
               host == other.host && port == other.port &&
               community == other.community &&
               securityName == other.securityName &&
               securityLevel == other.securityLevel &&
               engineId == other.engineId && boots == other.boots &&
               seconds == other.seconds && authProto == other.authProto &&
               authPassphrase == other.authPassphrase &&
               privProto == other.privProto &&
               privPassphrase == other.privPassphrase &&
               timeoutSecs == other.timeoutSecs &&
               retries == other.retries;
    }
};

// The drop rule, the responder's modulo semantics verbatim: seq counts
// sends from 1, and every Nth (seq % n == 0) is dropped on purpose.
bool ShouldSend(int seq, int dropEveryNth);

// The session parameters for one destination. The caller opens the
// session and owns it; for v3 it must also seed the USM user from the
// same session (SeedUsmUser) before opening.
void FillSession(const NotificationSpec &spec, struct snmp_session *session);

// Seeds the USM user the v3 session sends as (the sender signs with
// its own user record; without it the send fails with an unknown
// security name). Returns a net-snmp SNMPERR_* code, 0 on success.
int SeedUsmUser(struct snmp_session *session);

// The notification PDU: TRAP for v1, TRAP2 or INFORM for v2c/v3. The
// mandatory fields come first (sysUpTime.0 then snmpTrapOID.0, RFC
// 3416), the payload after them. Null with *error filled when the spec
// cannot go on the wire.
struct snmp_pdu *BuildPdu(const NotificationSpec &spec, QString *error);

}  // namespace AgentSim

#endif  // AGENTSIMSENDER_H
