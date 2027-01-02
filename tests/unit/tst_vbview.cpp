// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The varbind rendering layer (vbview.cpp) is the
// engine's contract with every view: results table, trap log, MIB dialog.
// These tests drive it with hand-built varbinds against the shipped MIB
// tree -- the same modules the application loads -- and pin the behaviors
// the views depend on: instance resolution, typed rendering, the
// unknown-value fallback and the 5000-byte octet ceiling.

#include <QtTest>

#include "mibbackend.h"
#include "vbview.h"
#include "syntaxnames.h"
#include "snmpengine.h"

#include <QDir>
#include <QStringList>

#include <cstring>

namespace {

// The shipped tree, as Preferences configures it: one directory per MIB
// family, because that is how the files are laid out. Same helper as the
// mibbackend tests.
QStringList MibSearchPaths()
{
    QStringList paths;
    QDir root(QStringLiteral(SNMPB_TEST_MIB_DIR));

    const QStringList subdirs =
        root.entryList(QDir::Dirs | QDir::NoDotAndDotDot, QDir::Name);
    for (const QString &sub : subdirs)
        paths << root.filePath(sub);

    return paths;
}

} // namespace

class TestVbView : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void nodeFromOidResolvesLoadedModules();
    void nodeFromOidResolvesToAncestor();
    void instantiatedOidGuardsTheInstanceSuffix();
    void octetStringRendersThroughTheMibType();
    void ipAddressRendersAsDottedQuad();
    void timeTicksRendersAsADuration();
    void largeOctetStringStopsAtTheCeiling();
    void unknownNodeFallsBackToWireText();
    void reportReasonNamesTheCounter();
    void reportReasonHandlesAnEmptyReport();

private:
    MibBackend *mib = nullptr;
};

void TestVbView::initTestCase()
{
    mib = Mib();
    QVERIFY(mib);

    const QStringList paths = MibSearchPaths();
    QVERIFY2(!paths.isEmpty(), "MIBDIRS empty: check SNMPB_TEST_MIB_DIR");

    QVERIFY(mib->Init(paths));
    mib->SetErrorHandler([](const MibError &error)
    {
        qWarning("MIB %s:%d [%d] %s", qPrintable(error.path), error.line,
                 error.severity, qPrintable(error.message));
    });
    mib->SetErrorLevel(MibErrorLevel::All);

    QVERIFY2(!mib->LoadModule(QStringLiteral("SNMPv2-MIB")).isEmpty(),
             qPrintable(paths.join(QLatin1Char(':'))));
}

void TestVbView::nodeFromOidResolvesLoadedModules()
{
    const MibNodeInfo *node = VbNodeFromOid(QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QVERIFY2(node != nullptr, "sysName.0 must resolve once SNMPv2-MIB is loaded");
    QCOMPARE(node->Name(), QStringLiteral("sysName"));
}

void TestVbView::nodeFromOidResolvesToAncestor()
{
    // An OID no module defines still resolves: NodeByOid returns the
    // closest node that IS defined (the "object that defines it" rule in
    // mibbackend.h). The ancestor contract is visible in the instance
    // suffix: the returned node does not claim the whole OID.
    const MibNodeInfo *node =
        VbNodeFromOid(QStringLiteral("1.3.6.1.4.1.99999.1.1"));
    QVERIFY2(node != nullptr,
             "an OID under enterprises resolves to the enterprises node");
    QCOMPARE(node->Name(), QStringLiteral("enterprises"));
    QCOMPARE(MibInstanceSuffix(node, QStringLiteral("1.3.6.1.4.1.99999.1.1")),
             QStringLiteral(".99999.1.1"));
}

void TestVbView::instantiatedOidGuardsTheInstanceSuffix()
{
    // The scalar instance rule every request builder shares. A bare
    // scalar node gains ".0" (RFC 2578 s7.1.13). An instance seed --
    // what a Set taken from a result row carries -- must pass through
    // verbatim: the Set dialog used to append the instance
    // unconditionally and sent sysName.0.0, which agents reject with a
    // confusing notWritable (a device was reported answering exactly
    // that when its reset scalar was Set from a result table row).
    const MibNodeInfo *node =
        VbNodeFromOid(QStringLiteral("1.3.6.1.2.1.1.5"));
    QVERIFY2(node != nullptr, "sysName must resolve once SNMPv2-MIB is loaded");
    QCOMPARE(node->Kind(), MibKind::Scalar);

    // A bare node seed gains the instance.
    QCOMPARE(MibInstantiatedOid(node, QStringLiteral("1.3.6.1.2.1.1.5")),
             QStringLiteral("1.3.6.1.2.1.1.5.0"));

    // THE REGRESSION: an instance seed passes through verbatim instead
    // of gaining a second ".0".
    QCOMPARE(MibInstantiatedOid(node, QStringLiteral("1.3.6.1.2.1.1.5.0")),
             QStringLiteral("1.3.6.1.2.1.1.5.0"));

    // Non-scalars and unknown nodes pass through untouched.
    QCOMPARE(MibInstantiatedOid(nullptr, QStringLiteral("1.3.6.1.2.1.1.5")),
             QStringLiteral("1.3.6.1.2.1.1.5"));
    const MibNodeInfo *group = VbNodeFromOid(QStringLiteral("1.3.6.1.2.1.1"));
    QVERIFY(group);
    QCOMPARE(MibInstantiatedOid(group, QStringLiteral("1.3.6.1.2.1.1")),
             QStringLiteral("1.3.6.1.2.1.1"));
}

void TestVbView::octetStringRendersThroughTheMibType()
{
    const MibNodeInfo *node =
        VbNodeFromOid(QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QVERIFY(node);

    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
    vb.syntax = SyntaxTags::Octets;
    vb.bytes = "RECEIVER-RX-01";

    const ValueFormatting::View view = VbValueView(node, vb);
    QCOMPARE(view.pretty, QStringLiteral("RECEIVER-RX-01"));
}

void TestVbView::ipAddressRendersAsDottedQuad()
{
    QVERIFY2(!mib->LoadModule(QStringLiteral("IP-MIB")).isEmpty(),
             "IP-MIB must load");

    const MibNodeInfo *node =
        VbNodeFromOid(QStringLiteral("1.3.6.1.2.1.4.20.1.1.192.0.2.11"));
    QVERIFY(node);

    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.4.20.1.1.192.0.2.11");
    vb.syntax = SyntaxTags::IpAddress;
    vb.bytes = QByteArray::fromHex("c000020b");
    // The net-snmp adapter's printable form for ASN_IPADDRESS is hex; the
    // view must render the four bytes as a dotted quad instead of showing it.
    vb.printable = QStringLiteral("c000020b");

    const ValueFormatting::View view = VbValueView(node, vb);
    QCOMPARE(view.kind, ValueFormatting::Kind::Address);
    QCOMPARE(view.pretty, QStringLiteral("192.0.2.11"));
    QCOMPARE(view.raw, QStringLiteral("192.0.2.11"));

    // An unresolved OID still knows an IpAddress from the wire tag.
    const ValueFormatting::View unknown = VbValueView(nullptr, vb);
    QCOMPARE(unknown.pretty, QStringLiteral("192.0.2.11"));
}

void TestVbView::timeTicksRendersAsADuration()
{
    // sysUpTime.0 carries TimeTicks on the wire even though some MIBs
    // declare it Unsigned32: the wire tag decides the rendering, and the
    // value is a duration in hundredths of a second.
    const MibNodeInfo *node =
        VbNodeFromOid(QStringLiteral("1.3.6.1.2.1.1.3.0"));
    QVERIFY(node);

    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.3.0");
    vb.syntax = SyntaxTags::TimeTicks;
    vb.unsignedValue = 123456789;   // hundredths of a second
    const ValueFormatting::View view = VbValueView(node, vb);
    QCOMPARE(view.pretty, QStringLiteral("14d 06:56:07.89"));
}

void TestVbView::largeOctetStringStopsAtTheCeiling()
{
    // The engine renders an octet string through a 5000-byte static
    // buffer: a larger value arrives truncated, not unbounded. This pin
    // documents the ceiling; raising it is a deliberate change, not an
    // accident.
    const MibNodeInfo *node =
        VbNodeFromOid(QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QVERIFY(node);

    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.2.1.1.5.0");
    vb.syntax = SyntaxTags::Octets;
    vb.bytes = QByteArray(6000, 'x');

    const ValueFormatting::View view = VbValueView(node, vb);
    // The render clamps large octet strings (the 5000-byte ceil -- see
    // vbview.cpp): an agent cannot make the engine render unbounded
    // text. The exact number belongs to the compiler's hinted
    // rendering; the pin is the bound.
    QVERIFY2(view.full.size() < vb.bytes.size(),
             qPrintable(QStringLiteral("rendering is %1 chars for a %2-byte "
                                      "value")
                            .arg(view.full.size())
                            .arg(vb.bytes.size())));
    QVERIFY(!view.full.isEmpty());
}

void TestVbView::unknownNodeFallsBackToWireText()
{
    // The fallback path itself: VbValueView with no node at all -- an OID
    // the caller could not resolve -- renders the wire's own printable
    // text, marked as text so no view treats it as a number.
    SnmpB::EngineVb vb;
    vb.oid = QStringLiteral("1.3.6.1.4.1.99999.1.1");
    vb.syntax = SyntaxTags::Int32;
    vb.signedValue = 42;

    const ValueFormatting::View view = VbValueView(nullptr, vb);
    QCOMPARE(view.kind, ValueFormatting::Kind::Text);
    QCOMPARE(view.pretty, QStringLiteral("42"));
}

void TestVbView::reportReasonNamesTheCounter()
{
    SnmpB::EnginePdu pdu;
    SnmpB::EngineVb counter;
    counter.oid = QStringLiteral("1.3.6.1.6.3.15.1.1.5.0");   // usmStatsWrongDigests
    counter.syntax = SyntaxTags::Counter32;
    counter.unsignedValue = 1;
    pdu.vbs.push_back(counter);

    const QString reason = VbReportReason(pdu);
    QVERIFY2(reason.startsWith(QStringLiteral("The agent rejected the request:")),
             qPrintable(reason));
    QVERIFY(reason.size() > QStringLiteral("The agent rejected the request: ").size());
}

void TestVbView::reportReasonHandlesAnEmptyReport()
{
    SnmpB::EnginePdu pdu;
    QCOMPARE(VbReportReason(pdu),
             QStringLiteral("The agent rejected the request"));
}

QTEST_MAIN(TestVbView)
#include "tst_vbview.moc"
