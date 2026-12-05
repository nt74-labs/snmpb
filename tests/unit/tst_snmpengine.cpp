// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The engine seam's neutral varbind (ADR 0010, stage 1b): the snmp++
// adapter's conversion is pinned before any rendering path consumes it.
// Every case mirrors a read the rendering layer makes today (vbview.cpp)
// - the payload fields, the 5000-byte octet ceiling and the printable
// fallback - so the seam cannot drift from the views it will feed.

#include <QtTest>

#include "snmpengine_snmpplusplus_conv.h"

#include <snmp_pp/snmp_pp.h>

using SnmpB::EngineVb;
using SnmpB::ToEngineVb;

namespace {

EngineVb Convert(const Vb &vb)
{
    EngineVb out;
    ToEngineVb(vb, &out);
    return out;
}

}  // namespace

class TestSnmpEngine final : public QObject
{
    Q_OBJECT

private slots:
    void integerVarbindCarriesSignedValue();
    void timeticksVarbindCarriesUnsigned();
    void octetVarbindCarriesBytes();
    void largeOctetTruncatesAtTheCeiling();
    void oidVarbindCarriesComponents();
    void counter64VarbindCarriesWideValue();
    void nullVarbindCarriesOnlyPrintable();
};

void TestSnmpEngine::integerVarbindCarriesSignedValue()
{
    Vb vb(Oid("1.3.6.1.2.1.1.5.0"));
    vb.set_value(SnmpInt32(-42));

    const EngineVb out = Convert(vb);

    QCOMPARE(out.oid, QStringLiteral("1.3.6.1.2.1.1.5.0"));
    QCOMPARE(out.syntax, sNMP_SYNTAX_INT32);
    QCOMPARE(out.signedValue, qint64(-42));
    QCOMPARE(out.printable, QStringLiteral("-42"));
}

void TestSnmpEngine::timeticksVarbindCarriesUnsigned()
{
    Vb vb(Oid("1.3.6.1.2.1.1.3.0"));
    vb.set_value(TimeTicks(12345));

    const EngineVb out = Convert(vb);

    QCOMPARE(out.syntax, sNMP_SYNTAX_TIMETICKS);
    QCOMPARE(out.unsignedValue, quint64(12345));
}

void TestSnmpEngine::octetVarbindCarriesBytes()
{
    Vb vb(Oid("1.3.6.1.2.1.1.6.0"));
    vb.set_value(OctetStr("hello"));

    const EngineVb out = Convert(vb);

    QCOMPARE(out.syntax, sNMP_SYNTAX_OCTETS);
    QCOMPARE(out.bytes, QByteArray("hello"));
}

void TestSnmpEngine::largeOctetTruncatesAtTheCeiling()
{
    // 6000 bytes in; the ceiling holds at 5000 (pinned by tst_vbview for
    // the rendering path, mirrored here for the conversion).
    const QByteArray payload(6000, 'x');
    Vb vb(Oid("1.3.6.1.2.1.99.1.0"));
    vb.set_value(OctetStr(reinterpret_cast<const unsigned char *>(
                               payload.constData()),
                           payload.size()));

    const EngineVb out = Convert(vb);

    QCOMPARE(out.bytes.size(), 5000);
}

void TestSnmpEngine::oidVarbindCarriesComponents()
{
    Vb vb(Oid("1.3.6.1.2.1.1.1.0"));
    vb.set_value(Oid("1.3.6.1.4.1.8072.3.2.10"));

    const EngineVb out = Convert(vb);

    QCOMPARE(out.syntax, sNMP_SYNTAX_OID);
    QCOMPARE(out.oidValue.size(), 10);
    QCOMPARE(out.oidValue.at(0), quint32(1));
    QCOMPARE(out.oidValue.at(9), quint32(10));
}

void TestSnmpEngine::counter64VarbindCarriesWideValue()
{
    // Past 32 bits: the split-halves path through Counter64ToULL.
    const quint64 wide = Q_UINT64_C(5000000000);
    Vb vb(Oid("1.3.6.1.2.1.2.2.1.10.1"));
    vb.set_value(Counter64(wide));

    const EngineVb out = Convert(vb);

    QCOMPARE(out.syntax, sNMP_SYNTAX_CNTR64);
    QCOMPARE(out.unsignedValue, wide);
}

void TestSnmpEngine::nullVarbindCarriesOnlyPrintable()
{
    // A default varbind (syntax NULL, no value): the payload stays
    // zeroed and only the printable form is populated.
    Vb vb(Oid("1.3.6.1.2.1.1.1.0"));

    const EngineVb out = Convert(vb);

    QCOMPARE(out.syntax, sNMP_SYNTAX_NULL);
    QCOMPARE(out.signedValue, qint64(0));
    QCOMPARE(out.unsignedValue, quint64(0));
    QVERIFY(out.bytes.isEmpty());
}

QTEST_MAIN(TestSnmpEngine)
#include "tst_snmpengine.moc"
