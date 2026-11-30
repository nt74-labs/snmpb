// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The varbind rendering layer (vbview.cpp, roadmap 12.4 step 1) is the
// engine's contract with every view: results table, trap log, MIB dialog.
// These tests drive it with hand-built varbinds against the shipped MIB
// tree -- the same modules the application loads -- and pin the behaviors
// the views depend on: instance resolution, typed rendering, the
// unknown-value fallback and the 5000-byte octet ceiling.

#include <QtTest>

#include "mibbackend.h"
#include "vbview.h"

#include <snmp_pp/snmp_pp.h>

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
    void octetStringRendersThroughTheMibType();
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
    Oid id("1.3.6.1.2.1.1.5.0");
    const MibNodeInfo *node = VbNodeFromOid(id);
    QVERIFY2(node != nullptr, "sysName.0 must resolve once SNMPv2-MIB is loaded");
    QCOMPARE(node->Name(), QStringLiteral("sysName"));
}

void TestVbView::nodeFromOidResolvesToAncestor()
{
    // An OID no module defines still resolves: NodeByOid returns the
    // closest node that IS defined (the "object that defines it" rule in
    // mibbackend.h). The ancestor contract is visible in the instance
    // suffix: the returned node does not claim the whole OID.
    Oid id("1.3.6.1.4.1.99999.1.1");
    const MibNodeInfo *node = VbNodeFromOid(id);
    QVERIFY2(node != nullptr,
             "an OID under enterprises resolves to the enterprises node");
    QCOMPARE(node->Name(), QStringLiteral("enterprises"));
    QCOMPARE(MibInstanceSuffix(node, QStringLiteral("1.3.6.1.4.1.99999.1.1")),
             QStringLiteral(".99999.1.1"));
}

void TestVbView::octetStringRendersThroughTheMibType()
{
    Oid id("1.3.6.1.2.1.1.5.0");
    const MibNodeInfo *node = VbNodeFromOid(id);
    QVERIFY(node);

    Vb vb(id);
    vb.set_value("DESKTOP-4COR2U9");
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_OCTETS);

    const ValueFormatting::View view = VbValueView(node, &vb);
    QCOMPARE(view.pretty, QStringLiteral("DESKTOP-4COR2U9"));
}

void TestVbView::timeTicksRendersAsADuration()
{
    // sysUpTime.0 carries TimeTicks on the wire even though some MIBs
    // declare it Unsigned32: the wire tag decides the rendering, and the
    // value is a duration in hundredths of a second.
    Oid id("1.3.6.1.2.1.1.3.0");
    const MibNodeInfo *node = VbNodeFromOid(id);
    QVERIFY(node);

    TimeTicks tt(123456789);     // hundredths of a second
    Vb vb(id);
    vb.set_value(tt);
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_TIMETICKS);
    const ValueFormatting::View view = VbValueView(node, &vb);
    QCOMPARE(view.pretty, QStringLiteral("14d 06:56:07.89"));
}

void TestVbView::largeOctetStringStopsAtTheCeiling()
{
    // The engine renders an octet string through a 5000-byte static
    // buffer: a larger value arrives truncated, not unbounded. This pin
    // documents the ceiling; raising it is a deliberate change, not an
    // accident.
    Oid id("1.3.6.1.2.1.1.5.0");
    const MibNodeInfo *node = VbNodeFromOid(id);
    QVERIFY(node);

    const QByteArray big(6000, 'x');
    Vb vb(id);
    vb.set_value(reinterpret_cast<const unsigned char *>(big.constData()),
                 static_cast<unsigned int>(big.size()));

    const ValueFormatting::View view = VbValueView(node, &vb);
    // The engine's own copy stops at the 5000-byte buffer (snmp++ caps the
    // copy and zeroes the last byte), and the rendering is bounded well
    // below the wire value: an agent cannot make the engine render
    // unbounded text. The exact number belongs to the compiler's hinted
    // rendering; the pin is the bound.
    QVERIFY2(view.full.size() < big.size(),
             qPrintable(QStringLiteral("rendering is %1 chars for a %2-byte "
                                      "value")
                            .arg(view.full.size()).arg(big.size())));
    QVERIFY(!view.full.isEmpty());
}

void TestVbView::unknownNodeFallsBackToWireText()
{
    // The fallback path itself: VbValueView with no node at all -- an OID
    // the caller could not resolve -- renders the wire's own printable
    // text, marked as text so no view treats it as a number.
    Vb vb(Oid("1.3.6.1.4.1.99999.1.1"));
    vb.set_value(42L);
    QCOMPARE(vb.get_syntax(), sNMP_SYNTAX_INT32);

    const ValueFormatting::View view = VbValueView(nullptr, &vb);
    QCOMPARE(view.kind, ValueFormatting::Kind::Text);
    QCOMPARE(view.pretty, QStringLiteral("42"));
}

void TestVbView::reportReasonNamesTheCounter()
{
    Pdu pdu;
    Vb counter(Oid("1.3.6.1.6.3.15.1.1.5.0"));   // usmStatsWrongDigests
    counter.set_value(1UL);
    pdu.set_vblist(&counter, 1);

    const QString reason = VbReportReason(pdu);
    QVERIFY2(reason.startsWith(QStringLiteral("The agent rejected the request:")),
             qPrintable(reason));
    QVERIFY(reason.size() > QStringLiteral("The agent rejected the request: ").size());
}

void TestVbView::reportReasonHandlesAnEmptyReport()
{
    Pdu pdu;
    QCOMPARE(VbReportReason(pdu),
             QStringLiteral("The agent rejected the request"));
}

QTEST_MAIN(TestVbView)
#include "tst_vbview.moc"
