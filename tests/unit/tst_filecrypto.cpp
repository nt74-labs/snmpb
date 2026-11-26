// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The envelope contract: a round trip restores the plaintext, and
// everything that must fail does -- the wrong key, the wrong purpose, a
// tampered byte, a truncated file, a file that is not an envelope. Pure
// crypto on a fixed key; no OS store involved.

#include <QtTest>

#include <QByteArray>

#include "filecrypto.h"

class TestFileCrypto : public QObject
{
    Q_OBJECT

private slots:
    void roundTripsPlaintext();
    void producesADifferentEnvelopeEveryTime();
    void rejectsTheWrongKey();
    void rejectsTheWrongPurpose();
    void rejectsATamperedEnvelope();
    void rejectsTruncatedAndForeignData();
    void keysAreUniqueAndSized();
};

// A purpose like the callers use, and a distinct key per case so no case
// depends on state another left behind.
static const QByteArray Purpose = QByteArrayLiteral("snmpb/test");

void TestFileCrypto::roundTripsPlaintext()
{
    const QByteArray key = FileCrypto::NewKey();
    QVERIFY(!key.isEmpty());

    // Empty, one byte, a block, larger than any credential file gets.
    for (const QByteArray &plain : {QByteArray(),
                                    QByteArray("x"),
                                    QByteArray(64, '\0'),
                                    QByteArray(5000, 'p')})
    {
        QByteArray envelope;
        QVERIFY(FileCrypto::Encrypt(key, Purpose, plain, &envelope));
        QVERIFY(FileCrypto::IsEnvelope(envelope));
        QByteArray out;
        QVERIFY(FileCrypto::Decrypt(key, Purpose, envelope, &out));
        QCOMPARE(out, plain);
    }
}

void TestFileCrypto::producesADifferentEnvelopeEveryTime()
{
    // The nonce is fresh per encryption; two envelopes of the same
    // plaintext under the same key must not be equal, or the format has
    // lost the property that makes GCM nonce reuse a real hazard to price.
    const QByteArray key = FileCrypto::NewKey();
    QByteArray first, second;
    QVERIFY(FileCrypto::Encrypt(key, Purpose, QByteArrayLiteral("data"),
                                &first));
    QVERIFY(FileCrypto::Encrypt(key, Purpose, QByteArrayLiteral("data"),
                                &second));
    QVERIFY(first != second);
}

void TestFileCrypto::rejectsTheWrongKey()
{
    QByteArray envelope;
    QVERIFY(FileCrypto::Encrypt(FileCrypto::NewKey(), Purpose,
                                QByteArrayLiteral("secret"), &envelope));
    QByteArray out;
    QVERIFY(!FileCrypto::Decrypt(FileCrypto::NewKey(), Purpose, envelope,
                                 &out));
}

void TestFileCrypto::rejectsTheWrongPurpose()
{
    // A blob moved between files must not decrypt into plausible garbage:
    // the purpose is authenticated data.
    const QByteArray key = FileCrypto::NewKey();
    QByteArray envelope;
    QVERIFY(FileCrypto::Encrypt(key, Purpose, QByteArrayLiteral("secret"),
                                &envelope));
    QByteArray out;
    QVERIFY(!FileCrypto::Decrypt(key, QByteArrayLiteral("snmpb/other"),
                                 envelope, &out));
}

void TestFileCrypto::rejectsATamperedEnvelope()
{
    const QByteArray key = FileCrypto::NewKey();
    QByteArray envelope;
    QVERIFY(FileCrypto::Encrypt(key, Purpose, QByteArrayLiteral("secret"),
                                &envelope));

    for (const qsizetype offset : {qsizetype(9), qsizetype(25),
                                        envelope.size() - 1})
    {
        QByteArray broken = envelope;
        broken[offset] = static_cast<char>(broken[offset] ^ 0x01);
        QByteArray out;
        QVERIFY2(!FileCrypto::Decrypt(key, Purpose, broken, &out),
                 qPrintable(QStringLiteral("offset %1").arg(offset)));
    }
}

void TestFileCrypto::rejectsTruncatedAndForeignData()
{
    const QByteArray key = FileCrypto::NewKey();
    QByteArray envelope;
    QVERIFY(FileCrypto::Encrypt(key, Purpose, QByteArrayLiteral("secret"),
                                &envelope));

    // Header-only, header+nonce, missing tag: all shorter than the minimum.
    for (const qsizetype size : {qsizetype(8), qsizetype(9),
                                      qsizetype(21), envelope.size() - 1})
    {
        QByteArray out;
        QVERIFY2(!FileCrypto::Decrypt(key, Purpose, envelope.left(size),
                                      &out),
                 qPrintable(QStringLiteral("size %1").arg(size)));
    }

    // Not an envelope at all: the plaintext INI of an older build.
    QVERIFY(!FileCrypto::IsEnvelope(QByteArrayLiteral("[agents]\n")));
    QByteArray out;
    QVERIFY(!FileCrypto::Decrypt(key, Purpose,
                                 QByteArrayLiteral("[agents]\n"), &out));

    // A header with nothing behind it, and an unknown format version:
    // both refuse the envelope class as a whole, before any crypto runs.
    QVERIFY(!FileCrypto::IsEnvelope(envelope.left(9)));
    QByteArray mangledVersion = envelope;
    mangledVersion[8] = static_cast<char>(mangledVersion[8] + 1);
    QVERIFY(!FileCrypto::IsEnvelope(mangledVersion));
    QByteArray brokenMagic = envelope;
    brokenMagic[0] = 'X';
    QVERIFY(!FileCrypto::IsEnvelope(brokenMagic));
}

void TestFileCrypto::keysAreUniqueAndSized()
{
    // Two calls must not hand out the same key, and the size is the AES
    // key size the envelope was designed around.
    const QByteArray a = FileCrypto::NewKey();
    const QByteArray b = FileCrypto::NewKey();
    QCOMPARE(a.size(), 32);
    QCOMPARE(b.size(), 32);
    QVERIFY(a != b);
}

QTEST_GUILESS_MAIN(TestFileCrypto)
#include "tst_filecrypto.moc"
