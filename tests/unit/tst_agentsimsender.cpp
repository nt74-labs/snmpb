// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The agent simulator's notification sender, model level (ADR 0010
// stage 2): the preset mapping, the drop rule and the net-snmp shapes
// the dialog sends. No sockets here; the round-trip against the real
// receiver is the wiring slice's test.

#include <QtTest>

#include <QElapsedTimer>
#include <QThread>

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/asn1.h>
#include <net-snmp/library/snmp.h>
#include <net-snmp/library/default_store.h>
#include <net-snmp/library/keytools.h>
#include <net-snmp/library/transform_oids.h>
#include <net-snmp/library/system.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmpusm.h>
#include <net-snmp/library/keytools.h>
#include <net-snmp/library/tools.h>

#include "agentsimsender.h"
#include "agentsimsendwire.h"
#include "netsnmp_runtime.h"
#include "roundtrip_receiver.h"
using namespace AgentSim;

namespace
{

// The first varbind of a v2-style notification is always sysUpTime.0
// carrying a timeticks value; the second is snmpTrapOID.0 carrying the
// trap's OID (RFC 3416 s4.2).
const netsnmp_variable_list *VarbindAt(const netsnmp_pdu *pdu, int index)
{
    const netsnmp_variable_list *vb = pdu->variables;
    for (int i = 0; vb && i < index; i++)
        vb = vb->next_variable;
    return vb;
}

bool OidIs(const netsnmp_variable_list *vb, const QVector<unsigned long> &want)
{
    if (!vb || size_t(vb->name_length) != size_t(want.size()))
        return false;
    for (int i = 0; i < want.size(); i++)
        if (vb->name[i] != want[i])
            return false;
    return true;
}

}  // namespace



class TestAgentSimSender : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void presetsMapToWireFields();
    void dropRuleMatchesResponderSemantics();
    void v1TrapCarriesPduFields();
    void v1TrapEnterpriseOptional();
    void v2cTrapCarriesMandatoryVarbinds();
    void payloadVarbindsFollowMandatory();
    void informBuildsInformPdu();
    void v1InformRefused();
    void malformedPayloadRefused();
    void sessionFillsV1Fields();
    void sessionFillsV3Fields();
    void privacyKeyLocalizesWithTheAuthHash();
    // The wiring's proof: the net-snmp sender fires at the app's
    // snmp++ TrapReceiver (the manager side until stage 3) and the
    // notification comes out the other end with the right OID.
    void roundTripReachesSnmpPlusPlusReceiver();

private:
    static bool PumpUntil(std::function<bool()> done,
                          int milliseconds = 3000);
};

void TestAgentSimSender::initTestCase()
{
    // The wire model runs against the library's real types; the same
    // one-shot setup the application uses (the skeleton MIB set from
    // the library's defaults -- the container has no MIB files, so the
    // skeleton logs warnings and loads nothing, which is fine here).
    NetSnmpRuntime::Init();
}

void TestAgentSimSender::presetsMapToWireFields()
{
    // The standard trap numbers are shared between the v1 generic
    // values and the snmpTrapOID values 1.3.6.1.6.3.1.1.5.N.
    const struct { Preset preset; int generic; const char *suffix; } rows[] = {
        { Preset::ColdStart,             0, "1" },
        { Preset::WarmStart,             1, "2" },
        { Preset::LinkDown,              2, "3" },
        { Preset::LinkUp,                3, "4" },
        { Preset::AuthenticationFailure, 4, "5" },
        { Preset::EgpNeighborLoss,       5, "6" },
    };
    for (const auto &row : rows)
    {
        const PresetFields f = PresetFieldsFor(row.preset, QString(), 0);
        QCOMPARE(f.generic, row.generic);
        QCOMPARE(f.specific, 0);
        QCOMPARE(f.notifyOid,
                 QStringLiteral("1.3.6.1.6.3.1.1.5.") + row.suffix);
    }
    // Custom is enterprise-specific on v1 (generic 6) and takes the
    // caller's OID on v2c/v3.
    const PresetFields custom = PresetFieldsFor(
        Preset::Custom, QStringLiteral("1.3.6.1.4.1.99.0.7"), 7);
    QCOMPARE(custom.generic, 6);
    QCOMPARE(custom.specific, 7);
    QCOMPARE(custom.notifyOid, QStringLiteral("1.3.6.1.4.1.99.0.7"));
}

void TestAgentSimSender::dropRuleMatchesResponderSemantics()
{
    // The responder's modulo semantics verbatim: seq counts from 1,
    // 0 means never, and every Nth (seq % n == 0) is dropped.
    QVERIFY(ShouldSend(1, 0));
    QVERIFY(ShouldSend(2, 0));
    QVERIFY(ShouldSend(1, 3));
    QVERIFY(ShouldSend(2, 3));
    QVERIFY(!ShouldSend(3, 3));
    QVERIFY(!ShouldSend(6, 3));
}

void TestAgentSimSender::v1TrapCarriesPduFields()
{
    NotificationSpec spec;
    spec.version = NotificationVersion::V1;
    spec.generic = 3;                 // linkUp
    spec.specific = 0;
    spec.uptimeCs = 12345;
    spec.enterprise = QStringLiteral("1.3.6.1.4.1.99");
    spec.payload.append({ QStringLiteral("1.3.6.1.2.1.1.5.0"),
                          's', QStringLiteral("simulator") });

    QString error;
    netsnmp_pdu *pdu = BuildPdu(spec, &error);
    QVERIFY2(pdu, qPrintable(error));
    QCOMPARE(pdu->command, SNMP_MSG_TRAP);
    QCOMPARE(pdu->trap_type, 3);
    QCOMPARE(pdu->specific_type, 0);
    QCOMPARE(pdu->time, 12345UL);
    QVERIFY(pdu->enterprise != nullptr);
    QCOMPARE(pdu->enterprise_length, 7);
    // The payload rides after the PDU's own fields; v1 has no
    // sysUpTime/snmpTrapOID varbinds.
    const netsnmp_variable_list *vb = VarbindAt(pdu, 0);
    QVERIFY(vb != nullptr);
    QVERIFY(OidIs(vb, { 1, 3, 6, 1, 2, 1, 1, 5, 0 }));
    QCOMPARE(vb->type, ASN_OCTET_STR);
    snmp_free_pdu(pdu);
}

void TestAgentSimSender::v1TrapEnterpriseOptional()
{
    // An empty enterprise keeps the library's default: spike S4's v1
    // trap was sent with no enterprise set and was received.
    NotificationSpec spec;
    spec.version = NotificationVersion::V1;
    spec.generic = 0;
    QString error;
    netsnmp_pdu *pdu = BuildPdu(spec, &error);
    QVERIFY2(pdu, qPrintable(error));
    QCOMPARE(pdu->command, SNMP_MSG_TRAP);
    QCOMPARE(pdu->trap_type, 0);
    snmp_free_pdu(pdu);

    // A non-numeric enterprise is the caller's validation miss; the
    // model refuses rather than sending a truncated OID.
    spec.enterprise = QStringLiteral("net-snmp");
    pdu = BuildPdu(spec, &error);
    QVERIFY(pdu == nullptr);
    QVERIFY(!error.isEmpty());
}

void TestAgentSimSender::v2cTrapCarriesMandatoryVarbinds()
{
    NotificationSpec spec;
    spec.version = NotificationVersion::V2c;
    spec.community = QStringLiteral("public");
    spec.notifyOid = QStringLiteral("1.3.6.1.6.3.1.1.5.1");
    spec.uptimeCs = 987;

    QString error;
    netsnmp_pdu *pdu = BuildPdu(spec, &error);
    QVERIFY2(pdu, qPrintable(error));
    QCOMPARE(pdu->command, SNMP_MSG_TRAP2);

    const netsnmp_variable_list *uptime = VarbindAt(pdu, 0);
    QVERIFY(OidIs(uptime, { 1, 3, 6, 1, 2, 1, 1, 3, 0 }));
    QCOMPARE(uptime->type, ASN_TIMETICKS);
    QCOMPARE(*uptime->val.integer, 987);

    const netsnmp_variable_list *trapoid = VarbindAt(pdu, 1);
    QVERIFY(OidIs(trapoid, { 1, 3, 6, 1, 6, 3, 1, 1, 4, 1, 0 }));
    QCOMPARE(trapoid->type, ASN_OBJECT_ID);
    // The value is the coldStart OID itself: 10 components, the last
    // two naming the standard trap (1.3.6.1.6.3.1.1.5.1).
    QVERIFY(trapoid->val.objid != nullptr);
    QCOMPARE(trapoid->val_len, size_t(10) * sizeof(oid));
    QCOMPARE(int(trapoid->val.objid[8]), 5);
    QCOMPARE(int(trapoid->val.objid[9]), 1);
    snmp_free_pdu(pdu);
}

void TestAgentSimSender::payloadVarbindsFollowMandatory()
{
    NotificationSpec spec;
    spec.payload.append({ QStringLiteral("1.3.6.1.2.1.2.2.1.1.1"),
                          'i', QStringLiteral("7") });
    spec.payload.append({ QStringLiteral("1.3.6.1.2.1.1.5.0"),
                          's', QStringLiteral("edge-router") });

    QString error;
    netsnmp_pdu *pdu = BuildPdu(spec, &error);
    QVERIFY2(pdu, qPrintable(error));
    // 0, 1: the mandatory pair; 2, 3: the payload, in order.
    QVERIFY(OidIs(VarbindAt(pdu, 2), { 1, 3, 6, 1, 2, 1, 2, 2, 1, 1, 1 }));
    QCOMPARE(VarbindAt(pdu, 2)->type, ASN_INTEGER);
    QCOMPARE(*VarbindAt(pdu, 2)->val.integer, 7);
    QVERIFY(OidIs(VarbindAt(pdu, 3), { 1, 3, 6, 1, 2, 1, 1, 5, 0 }));
    QCOMPARE(VarbindAt(pdu, 3)->type, ASN_OCTET_STR);
    snmp_free_pdu(pdu);
}

void TestAgentSimSender::informBuildsInformPdu()
{
    NotificationSpec spec;
    spec.inform = true;
    spec.timeoutSecs = 2;
    spec.retries = 4;

    QString error;
    netsnmp_pdu *pdu = BuildPdu(spec, &error);
    QVERIFY2(pdu, qPrintable(error));
    QCOMPARE(pdu->command, SNMP_MSG_INFORM);
    snmp_free_pdu(pdu);

    netsnmp_session session;
    FillSession(spec, &session);
    QCOMPARE(session.version, SNMP_VERSION_2c);
    QCOMPARE(session.timeout, 2L * 1000L * 1000L);
    QCOMPARE(session.retries, 4);
}

void TestAgentSimSender::v1InformRefused()
{
    NotificationSpec spec;
    spec.version = NotificationVersion::V1;
    spec.inform = true;
    QString error;
    QVERIFY(BuildPdu(spec, &error) == nullptr);
    QVERIFY(!error.isEmpty());
}

void TestAgentSimSender::malformedPayloadRefused()
{
    NotificationSpec spec;
    spec.payload.append({ QStringLiteral("sysName.0"),   // not numeric
                          's', QStringLiteral("x") });
    QString error;
    QVERIFY(BuildPdu(spec, &error) == nullptr);
    QVERIFY(!error.isEmpty());
}

void TestAgentSimSender::sessionFillsV1Fields()
{
    NotificationSpec spec;
    spec.version = NotificationVersion::V1;
    spec.community = QStringLiteral("public");
    spec.host = QStringLiteral("127.0.0.1");
    spec.port = 16200;

    netsnmp_session session;
    FillSession(spec, &session);
    QCOMPARE(session.version, SNMP_VERSION_1);
    QVERIFY(session.peername != nullptr);
    QCOMPARE(QString::fromLatin1(session.peername),
             QStringLiteral("127.0.0.1:16200"));
    QCOMPARE(session.community_len, size_t(6));
    QCOMPARE(memcmp(session.community, "public", 6), 0);
}

void TestAgentSimSender::sessionFillsV3Fields()
{
    NotificationSpec spec;
    spec.version = NotificationVersion::V3;
    spec.securityName = QStringLiteral("sender");
    spec.securityLevel = 2;
    spec.engineId = QByteArrayLiteral("\x80\x00\x1f\x88\x04");
    spec.boots = 3;
    spec.seconds = 42;
    spec.authProto = AgentSim::AuthProto::Sha1;
    spec.authPassphrase = QStringLiteral("maplesyrup");
    spec.host = QStringLiteral("::1");
    spec.port = 162;

    netsnmp_session session;
    FillSession(spec, &session);
    QCOMPARE(session.version, SNMP_VERSION_3);
    // An IPv6 literal goes out bracketed, net-snmp's documented form.
    QCOMPARE(QString::fromLatin1(session.peername),
             QStringLiteral("[::1]:162"));
    QCOMPARE(QString::fromLatin1(session.securityName),
             QStringLiteral("sender"));
    QCOMPARE(session.securityNameLen, 6);
    QCOMPARE(session.securityLevel, SNMP_SEC_LEVEL_AUTHNOPRIV);
    QCOMPARE(session.securityModel, SNMP_SEC_MODEL_USM);
    QCOMPARE(session.securityEngineIDLen, size_t(5));
    QCOMPARE(memcmp(session.securityEngineID, "\x80\x00\x1f\x88\x04", 5), 0);
    QCOMPARE(session.engineBoots, 3U);
    QCOMPARE(session.engineTime, 42U);
    // The passphrase is derived (the spike S4 recipe: the Ku handed
    // over as the already-localized key), not carried raw.
    QVERIFY(session.securityAuthProtoLen > 0);
    // The local key is a heap copy of the derived key (the session
    // close frees it; an interior pointer into the key array is an
    // invalid free there, spike S6).
    QVERIFY(session.securityAuthLocalKey != session.securityAuthKey);
    QCOMPARE(session.securityAuthLocalKeyLen, session.securityAuthKeyLen);
    QCOMPARE(memcmp(session.securityAuthLocalKey, session.securityAuthKey,
                    session.securityAuthKeyLen), 0);
    QVERIFY(session.securityAuthKeyLen > 0);
    QVERIFY(session.securityAuthKeyLen <= USM_AUTH_KU_LEN);
    QCOMPARE(memcmp(session.securityAuthKey, "maplesyrup", 10) != 0, true);
}

void TestAgentSimSender::privacyKeyLocalizesWithTheAuthHash()
{
    // RFC 3414 A.2: the privacy key's Ku is derived with the AUTH
    // protocol's hash. Deriving it with the privacy protocol's produced
    // a key the peer could not decrypt - spike S6 measured the failure
    // end to end, and the fix here.
    NotificationSpec spec;
    spec.version = NotificationVersion::V3;
    spec.securityName = QStringLiteral("sender");
    spec.securityLevel = 3;
    spec.engineId = QByteArrayLiteral("\x80\x00\x1f\x88\x04");
    spec.authProto = AgentSim::AuthProto::Sha1;
    spec.authPassphrase = QStringLiteral("maplesyrup");
    spec.privProto = AgentSim::PrivProto::Aes128;
    spec.privPassphrase = QStringLiteral("honeypot123");
    spec.host = QStringLiteral("127.0.0.1");
    spec.port = 162;

    netsnmp_session session;
    FillSession(spec, &session);
    QVERIFY(session.securityAuthKeyLen > 0);
    u_char privKu[USM_PRIV_KU_LEN];
    size_t privKuLen = USM_PRIV_KU_LEN;
    QCOMPARE(generate_Ku(session.securityAuthProto,
                         session.securityAuthProtoLen,
                         reinterpret_cast<const u_char *>("honeypot123"),
                         11, privKu, &privKuLen), SNMPERR_SUCCESS);
    QCOMPARE(session.securityPrivKeyLen, privKuLen);
    QCOMPARE(memcmp(session.securityPrivKey, privKu, privKuLen), 0);
}


bool TestAgentSimSender::PumpUntil(std::function<bool()> done,
                                   int milliseconds)
{
    QElapsedTimer timer;
    timer.start();
    while (!done() && timer.elapsed() < milliseconds)
    {
        // Two pumps: Qt's event loop drives the snmp++ receiver's
        // notifier, net-snmp's pump drives the sender session.
        QCoreApplication::processEvents(QEventLoop::AllEvents, 20);
        NetSnmpRuntime::Pump();
        QThread::msleep(5);
    }
    return done();
}

// The wiring's proof (ADR 0010 stage 2's gate): a v2c coldStart built
// by the sender model and sent through a net-snmp session arrives at
// the application's snmp++ TrapReceiver with the right trap OID.
void TestAgentSimSender::roundTripReachesSnmpPlusPlusReceiver()
{
    RoundTripReceiver receiver;
    QString lastOid;
    receiver.OnNotify([&lastOid](const QString &notifyOid)
                      { lastOid = notifyOid; });

    QString error;
    QVERIFY2(receiver.Start(&error), qPrintable(error));
    const int port = receiver.Port();
    QVERIFY2(port > 0, "the receiver did not bind an ephemeral port");

    NotificationSpec spec;
    spec.version = NotificationVersion::V2c;
    spec.host = QStringLiteral("127.0.0.1");
    spec.port = static_cast<unsigned short>(port);
    spec.community = QStringLiteral("public");
    spec.notifyOid = QStringLiteral("1.3.6.1.6.3.1.1.5.1");   // coldStart
    spec.uptimeCs = 4242;

    netsnmp_session session;
    FillSession(spec, &session);
    netsnmp_session *opened = snmp_open(&session);
    QVERIFY2(opened != nullptr, "the sender session did not open");
    // The fill's scratch allocations are ours; snmp_open copied what
    // it needs (the wire unit frees them the same way).
    free(session.peername);
    free(session.community);

    QString pdu_error;
    snmp_pdu *pdu = BuildPdu(spec, &pdu_error);
    QVERIFY2(pdu, qPrintable(pdu_error));
    QVERIFY(snmp_send(opened, pdu) != 0);

    QVERIFY2(PumpUntil([&receiver] { return receiver.Notifications() > 0; }),
             qPrintable(QStringLiteral(
                            "the notification never arrived (rejections "
                            "%1, last reject status %2)")
                            .arg(receiver.Rejections())
                            .arg(receiver.LastRejectStatus())));

    QCOMPARE(receiver.Notifications(), 1);
    QCOMPARE(receiver.Rejections(), 0);
    QCOMPARE(lastOid, QStringLiteral("1.3.6.1.6.3.1.1.5.1"));

    AgentSimWire::CloseSendSession(opened);
    receiver.Stop();
}

QTEST_MAIN(TestAgentSimSender)
#include "tst_agentsimsender.moc"
