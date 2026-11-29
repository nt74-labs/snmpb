// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The varbind parser must refuse malformed integer values instead of
// keeping uninitialized heap as the value: patch 0009 checks the asn1
// parser results in snmp_parse_vb. The blobs below are hand-built BER --
// the integers that a long cannot hold -- sent straight into the
// function, the same call the message decoder makes.

#include <QtTest>

#include <snmp_pp/asn1.h>
#include <snmp_pp/snmperrs.h>

#include <cstring>

namespace {

void freeVariableList(struct snmp_pdu &pdu)
{
    struct variable_list *vp = pdu.variables;
    while (vp)
    {
        struct variable_list *next = vp->next_variable;
        free(vp->name);
        // One union: whichever member was filled, this is its address.
        free(vp->val.string);
        free(vp);
        vp = next;
    }
    pdu.variables = nullptr;
}

int parseBlob(const QByteArray &blob, struct snmp_pdu &pdu)
{
    memset(&pdu, 0, sizeof(pdu));
    unsigned char *data =
        reinterpret_cast<unsigned char *>(const_cast<char *>(blob.data()));
    int dataLen = blob.size();
    return snmp_parse_vb(&pdu, data, dataLen);
}

// A varbind list holding one varbind: oid 1.3.6.1.4.1.0 and a value the
// caller supplies (tag + length + payload bytes).
QByteArray singleVarbind(char tag, const QByteArray &payload)
{
    QByteArray oid = QByteArray::fromHex("06062b0601040100");
    QByteArray value;
    value.append(tag);
    value.append(char(payload.size()));
    value.append(payload);

    QByteArray varbind;
    varbind.append(char(0x30));
    varbind.append(char(oid.size() + value.size()));
    varbind.append(oid);
    varbind.append(value);

    QByteArray list;
    list.append(char(0x30));
    list.append(char(varbind.size()));
    list.append(varbind);
    return list;
}

} // namespace

class TestVbParse : public QObject
{
    Q_OBJECT

private slots:
    void wellFormedIntegerParses()
    {
        struct snmp_pdu pdu;
        const QByteArray blob = singleVarbind(0x02, QByteArray(1, char(0x05)));
        QCOMPARE(parseBlob(blob, pdu), SNMP_CLASS_SUCCESS);
        QVERIFY(pdu.variables != nullptr);
        QCOMPARE(*pdu.variables->val.integer, 5L);
        freeVariableList(pdu);
    }

    void oversizedIntegerIsRejected()
    {
        struct snmp_pdu pdu;
        // INTEGER with a nine-byte value: more than a long can hold.
        const QByteArray blob =
            singleVarbind(0x02, QByteArray(9, char(0x01)));
        QCOMPARE(parseBlob(blob, pdu), SNMP_CLASS_ASN1ERROR);
        QVERIFY(pdu.variables != nullptr);
        // The name parsed; the value was released, not kept as garbage.
        QVERIFY(pdu.variables->name != nullptr);
        QCOMPARE(pdu.variables->val.string,
                 static_cast<unsigned char *>(nullptr));
        freeVariableList(pdu);
    }

    void oversizedTimeTicksIsRejected()
    {
        struct snmp_pdu pdu;
        const QByteArray blob =
            singleVarbind(0x43, QByteArray(9, char(0x00)));
        QCOMPARE(parseBlob(blob, pdu), SNMP_CLASS_ASN1ERROR);
        freeVariableList(pdu);
    }

    void nonZeroTopByteCounter64IsRejected()
    {
        struct snmp_pdu pdu;
        // Counter64 may carry nine bytes only when the first is zero.
        QByteArray payload(9, char(0x00));
        payload[0] = char(0x80);
        const QByteArray blob = singleVarbind(0x46, payload);
        QCOMPARE(parseBlob(blob, pdu), SNMP_CLASS_ASN1ERROR);
        freeVariableList(pdu);
    }
};

QTEST_MAIN(TestVbParse)
#include "tst_vbparse.moc"
