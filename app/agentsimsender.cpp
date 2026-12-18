// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The sender model's net-snmp side. The field-by-field recipe is the
// one spike S4 measured (see the S3/S4 harness): a v1 trap is the PDU's
// own generic/specific/time fields, a v2c/v3 notification is the
// sysUpTime.0 + snmpTrapOID.0 pair, and a v3 sender carries the
// application's own engine identity and a USM user derived from the
// passphrase the same way the receiver seeds its table.

#include "agentsimsender.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/snmp.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/transform_oids.h>
#include <net-snmp/library/snmpusm.h>
#include <net-snmp/library/keytools.h>
#include <net-snmp/library/tools.h>

#include <QObject>

namespace AgentSim {

namespace {

// The mandatory varbind pair of a v2-style notification (RFC 3416 s4.2),
// in the order receivers expect.
const oid kSysUpTimeOid[] = { 1, 3, 6, 1, 2, 1, 1, 3, 0 };
const oid kSnmpTrapOid[] = { 1, 3, 6, 1, 6, 3, 1, 1, 4, 1, 0 };

char *CopyString(const QByteArray &text)
{
    return static_cast<char *>(netsnmp_memdup(text.constData(),
                                              text.size() + 1));
}

// "udp6:[::1]:162" for v6 literals, "127.0.0.1:162" otherwise: the
// bracketed form is what net-snmp's peername parser documents for IPv6.
QString PeerName(const NotificationSpec &spec)
{
    if (spec.host.contains(QLatin1Char(':')))
        return QStringLiteral("[%1]:%2").arg(spec.host).arg(spec.port);
    return QStringLiteral("%1:%2").arg(spec.host).arg(spec.port);
}

// A dotted OID string as packed sub-identifiers; false when the text is
// not all-numeric dotted form.
bool ParseOid(const QString &text, QVector<unsigned long> *out)
{
    const QStringList parts = text.split('.', Qt::SkipEmptyParts);
    if (parts.isEmpty())
        return false;
    for (const QString &part : parts)
    {
        bool ok = false;
        const unsigned long value = part.toULong(&ok);
        if (!ok)
            return false;
        out->append(static_cast<unsigned int>(value));
    }
    return true;
}

// One payload varbind. The model insists on numeric OIDs so the
// behaviour cannot depend on what the process happens to have loaded;
// the dialog resolves names before the spec is built.
bool AddVar(snmp_pdu *pdu, const Varbind &vb)
{
    QVector<unsigned long> parsed;
    if (!ParseOid(vb.oid, &parsed))
        return false;
    return snmp_add_var(pdu, parsed.constData(), parsed.size(), vb.type,
                        vb.value.toUtf8().constData()) == 0;
}

}  // namespace

PresetFields PresetFieldsFor(Preset preset, const QString &customOid,
                             int specific)
{
    // The standard trap numbers are shared: RFC 2578 s8's generic
    // values are also the last component of the snmpTrapOID values
    // 1.3.6.1.6.3.1.1.5.N. "Custom" is generic 6 (enterprise-specific)
    // on v1, with the specific code the user typed.
    static const struct
    {
        Preset preset;
        int generic;
        const char *oidSuffix;
    } table[] = {
        { Preset::ColdStart,             0, "1" },
        { Preset::WarmStart,             1, "2" },
        { Preset::LinkDown,              2, "3" },
        { Preset::LinkUp,                3, "4" },
        { Preset::AuthenticationFailure, 4, "5" },
        { Preset::EgpNeighborLoss,       5, "6" },
    };
    for (const auto &row : table)
        if (row.preset == preset)
            return { row.generic, 0,
                     QStringLiteral("1.3.6.1.6.3.1.1.5.") + row.oidSuffix };
    return { 6, specific, customOid };
}

bool ShouldSend(int seq, int dropEveryNth)
{
    return !(dropEveryNth > 0 && (seq % dropEveryNth) == 0);
}

void FillSession(const NotificationSpec &spec, struct snmp_session *session)
{
    snmp_sess_init(session);   // the library's defaults, then ours

    session->peername = CopyString(PeerName(spec).toLatin1());
    switch (spec.version)
    {
    case NotificationVersion::V1:  session->version = SNMP_VERSION_1;  break;
    case NotificationVersion::V2c: session->version = SNMP_VERSION_2c; break;
    case NotificationVersion::V3:  session->version = SNMP_VERSION_3;  break;
    }

    if (spec.version == NotificationVersion::V3)
    {
        const QByteArray name = spec.securityName.toUtf8();
        session->securityName = CopyString(name);
        session->securityNameLen = static_cast<int>(name.size());
        switch (spec.securityLevel)
        {
        case 1:  session->securityLevel = SNMP_SEC_LEVEL_NOAUTH;       break;
        case 2:  session->securityLevel = SNMP_SEC_LEVEL_AUTHNOPRIV;   break;
        default: session->securityLevel = SNMP_SEC_LEVEL_AUTHPRIV;     break;
        }
        session->securityModel = SNMP_SEC_MODEL_USM;
        if (!spec.engineId.isEmpty())
        {
            // The sender is authoritative for its own engine identity
            // (RFC 3411); the boots/time record must exist before the
            // first send, which is SeedUsmUser's and the app's
            // engine-id bookkeeping's job.
            session->securityEngineID =
                reinterpret_cast<u_char *>(netsnmp_memdup(spec.engineId.constData(),
                                                  spec.engineId.size()));
            session->securityEngineIDLen = spec.engineId.size();
            session->engineBoots = spec.boots;
            session->engineTime = spec.seconds;
        }
        // The neutral protocol enums as net-snmp's arrays (the
        // transform_oids.h set). An auth protocol is required for the
        // session to authenticate; priv rides only with authPriv.
        const oid *auth = nullptr;
        size_t authLen = 0;
        switch (spec.authProto)
        {
        case AuthProto::Md5:
            auth = usmHMACMD5AuthProtocol;  authLen = 10; break;
        case AuthProto::Sha1:
            auth = usmHMACSHA1AuthProtocol; authLen = 10; break;
        case AuthProto::Sha224:
            auth = usmHMAC128SHA224AuthProtocol; authLen = 10; break;
        case AuthProto::Sha256:
            auth = usmHMAC192SHA256AuthProtocol; authLen = 10; break;
        case AuthProto::Sha384:
            auth = usmHMAC256SHA384AuthProtocol; authLen = 10; break;
        case AuthProto::Sha512:
            auth = usmHMAC384SHA512AuthProtocol; authLen = 10; break;
        case AuthProto::None:
            break;
        }
        const oid *priv = nullptr;
        size_t privLen = 0;
        switch (spec.privProto)
        {
        case PrivProto::Des:
            priv = usmDESPrivProtocol;  privLen = 10; break;
        case PrivProto::Aes128:
            priv = usmAESPrivProtocol;  privLen = 10; break;
        // The draft AES-192/256 OIDs exist only in builds that declare
        // them (distribution builds; see snmpengine_netsnmp_conv.cpp).
        // Where they are absent, an Aes192/256 notification spec lands
        // as no privacy - the same degradation the engine's user seed
        // applies, and the sender's spec comes from the same profile
        // store. The cases stay in the switch either way so no compiler
        // warns about an unhandled enumerator.
        case PrivProto::Aes192:
            privLen = 9;
#ifdef NETSNMP_DRAFT_BLUMENTHAL_AES_04
            priv = usmAES192PrivProtocol;
#endif
            break;
        case PrivProto::Aes256:
            privLen = 9;
#ifdef NETSNMP_DRAFT_BLUMENTHAL_AES_04
            priv = usmAES256PrivProtocol;
#endif
            break;
        case PrivProto::None:
            break;
        }
        if (auth)
        {
            session->securityAuthProto =
                static_cast<oid *>(netsnmp_memdup(auth, authLen *
                                                  sizeof(oid)));
            session->securityAuthProtoLen = authLen;
            const QByteArray pass = spec.authPassphrase.toUtf8();
            session->securityAuthKeyLen = USM_AUTH_KU_LEN;
            // The derived Ku rides the session as the USER key, and
            // the library localizes it against the session's engine
            // identity (usm_extend_user_kul) - the same derivation any
            // receiving side performs, so sender and receiver keys agree
            // by construction. Handing the raw Ku over as
            // securityAuthLocalKey ("already localized", the spike-S4
            // shortcut) only worked while both sides accidentally read
            // the same bootstrapped row; the upstream library's
            // strictness exposed it (the Windows round trip failed its
            // digest check).
            generate_Ku(session->securityAuthProto,
                        static_cast<u_int>(session->securityAuthProtoLen),
                        reinterpret_cast<const u_char *>(pass.constData()),
                        static_cast<u_int>(pass.size()),
                        session->securityAuthKey,
                        &session->securityAuthKeyLen);
        }
        if (priv)
        {
            session->securityPrivProto =
                static_cast<oid *>(netsnmp_memdup(priv, privLen *
                                                  sizeof(oid)));
            session->securityPrivProtoLen = privLen;
            const QByteArray pass = spec.privPassphrase.toUtf8();
            session->securityPrivKeyLen = USM_PRIV_KU_LEN;
            // The privacy key's Ku is derived with the AUTH protocol's
            // hash, not the privacy protocol's (RFC 3414 A.2; spike S6
            // measured the wrong-key encryption end to end).
            // The privacy Ku rides the session the same way; the
            // library localizes it against the engine identity at user
            // creation (see the auth block above).
            generate_Ku(session->securityAuthProto,
                        static_cast<u_int>(session->securityAuthProtoLen),
                        reinterpret_cast<const u_char *>(pass.constData()),
                        static_cast<u_int>(pass.size()),
                        session->securityPrivKey,
                        &session->securityPrivKeyLen);
        }
    }
    else
    {
        const QByteArray community = spec.community.toUtf8();
        session->community =
            reinterpret_cast<u_char *>(netsnmp_memdup(community.constData(),
                                              community.size()));
        session->community_len = community.size();
    }

    // The inform knobs: the response wait and the retransmissions.
    session->timeout = static_cast<long>(spec.timeoutSecs) * 1000L * 1000L;
    session->retries = spec.retries;
}

int SeedUsmUser(struct snmp_session *session)
{
    return usm_create_user_from_session(session);
}

snmp_pdu *BuildPdu(const NotificationSpec &spec, QString *error)
{
    if (spec.version == NotificationVersion::V1 && spec.inform)
    {
        *error = QObject::tr("SNMPv1 has no confirmed notifications; an "
                             "inform needs v2c or v3.");
        return nullptr;
    }

    snmp_pdu *pdu = snmp_pdu_create(
        spec.version == NotificationVersion::V1
            ? SNMP_MSG_TRAP
            : (spec.inform ? SNMP_MSG_INFORM : SNMP_MSG_TRAP2));

    if (spec.version == NotificationVersion::V1)
    {
        // A v1 trap carries the trap in the PDU's own fields (RFC 1157
        // s4.1): the generic number, the specific code under it, and
        // the time since the agent booted. The enterprise names the
        // subtree the trap is defined under; empty keeps the library's
        // default (spike S4's measured behaviour).
        pdu->trap_type = spec.generic;
        pdu->specific_type = spec.specific;
        pdu->time = spec.uptimeCs;
        if (!spec.enterprise.isEmpty())
        {
            QVector<unsigned long> parsed;
            if (!ParseOid(spec.enterprise, &parsed))
            {
                *error = QObject::tr("The enterprise OID %1 is not numeric "
                                     "dotted form.").arg(spec.enterprise);
                snmp_free_pdu(pdu);
                return nullptr;
            }
            pdu->enterprise = static_cast<oid *>(
                netsnmp_memdup(parsed.constData(), size_t(parsed.size()) *
                                               sizeof(oid)));
            pdu->enterprise_length = parsed.size();
        }
    }
    else
    {
        // A v2-style notification is the varbind pair first (the
        // uptime, the trap OID), then the payload (RFC 3416 s4.2). A
        // v3 notification the engine originates also carries its own
        // contextEngineID; the library does not fill it in (spike S4
        // scenario 4).
        if (snmp_add_var(pdu, kSysUpTimeOid, OID_LENGTH(kSysUpTimeOid), 't',
                         QString::number(spec.uptimeCs)
                             .toLatin1().constData()) != 0 ||
            snmp_add_var(pdu, kSnmpTrapOid, OID_LENGTH(kSnmpTrapOid), 'o',
                         spec.notifyOid.toLatin1().constData()) != 0)
        {
            *error = QObject::tr("The notification's mandatory varbinds "
                                 "could not be encoded.");
            snmp_free_pdu(pdu);
            return nullptr;
        }
        if (spec.version == NotificationVersion::V3 &&
            !spec.engineId.isEmpty())
        {
            pdu->contextEngineID =
                reinterpret_cast<u_char *>(netsnmp_memdup(spec.engineId.constData(),
                                                  spec.engineId.size()));
            pdu->contextEngineIDLen = spec.engineId.size();
        }
    }

    for (const Varbind &vb : spec.payload)
    {
        if (!AddVar(pdu, vb))
        {
            *error = QObject::tr("The varbind %1 = %2 cannot be encoded.")
                         .arg(vb.oid, vb.value);
            snmp_free_pdu(pdu);
            return nullptr;
        }
    }
    return pdu;
}

}  // namespace AgentSim
