// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QDir>
#include <QFile>
#include <QTemporaryDir>
#include <QtTest>

#include "mibbackend.h"
#include "mibencoding.h"

namespace
{

QByteArray Utf16(const QString &text, bool little)
{
    QByteArray bytes;
    bytes.append(char(little ? 0xFF : 0xFE));
    bytes.append(char(little ? 0xFE : 0xFF));
    for (const QChar ch : text)
    {
        const ushort unit = ch.unicode();
        if (little)
        {
            bytes.append(char(unit & 0xFF));
            bytes.append(char((unit >> 8) & 0xFF));
        }
        else
        {
            bytes.append(char((unit >> 8) & 0xFF));
            bytes.append(char(unit & 0xFF));
        }
    }
    return bytes;
}

QString MibText(const QString &module, const QString &description)
{
    const QString stem = module.left(module.size() - 4).remove(QLatin1Char('-')).toLower();
    return QStringLiteral(
               "%1 DEFINITIONS ::= BEGIN\n"
               "\n"
               "IMPORTS\n"
               "    MODULE-IDENTITY, OBJECT-TYPE, enterprises FROM SNMPv2-SMI;\n"
               "\n"
               "%2 MODULE-IDENTITY\n"
               "    LAST-UPDATED \"202601010000Z\"\n"
               "    ORGANIZATION \"Test Org\"\n"
               "    CONTACT-INFO \"test\"\n"
               "    DESCRIPTION \"%3\"\n"
               "    ::= { enterprises 99999 }\n"
               "\n"
               "%4 OBJECT-TYPE\n"
               "    SYNTAX OCTET STRING\n"
               "    MAX-ACCESS read-only\n"
               "    STATUS current\n"
               "    DESCRIPTION \"value\"\n"
               "    ::= { %2 1 }\n"
               "\n"
               "END\n")
        .arg(module, stem, description, stem + QStringLiteral("Name"));
}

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

}  // namespace

class TestMibEncoding : public QObject
{
    Q_OBJECT

private slots:
    void decodesKnownEncodings();
    void backendLoadsEncodedFiles();
};

void TestMibEncoding::decodesKnownEncodings()
{
    const QString expected = QStringLiteral("caf\u00e9 \u2014 na\u00efve");
    const QByteArray utf8 = expected.toUtf8();
    QCOMPARE(MibEncoding::DecodeText(utf8), expected);
    QCOMPARE(MibEncoding::DecodeText(QByteArray("\xEF\xBB\xBF") + utf8), expected);
    QCOMPARE(MibEncoding::DecodeText(Utf16(expected, true)), expected);
    QCOMPARE(MibEncoding::DecodeText(Utf16(expected, false)), expected);
    const QString latin1 = QStringLiteral("caf\u00e9 na\u00efve");
    QCOMPARE(MibEncoding::DecodeText(latin1.toLatin1()), latin1);
}

void TestMibEncoding::backendLoadsEncodedFiles()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());

    const QString description = QStringLiteral("caf\u00e9 \u2014 na\u00efve");
    const QString latin1Description = QStringLiteral("caf\u00e9 na\u00efve");
    struct Case
    {
        const char *module;
        QByteArray bytes;
        QString description;
    };
    const QList<Case> cases = {
        {"ENC-U8-MIB", MibText(QStringLiteral("ENC-U8-MIB"), description).toUtf8(), description},
        {"ENC-U16-MIB", Utf16(MibText(QStringLiteral("ENC-U16-MIB"), description), true), description},
        {"ENC-BE-MIB", Utf16(MibText(QStringLiteral("ENC-BE-MIB"), description), false), description},
        {"ENC-L1-MIB", MibText(QStringLiteral("ENC-L1-MIB"), latin1Description).toLatin1(), latin1Description}
    };

    MibBackend *mib = Mib();
    QVERIFY(mib);
    QStringList paths = MibSearchPaths();
    paths << dir.path();
    QVERIFY(mib->Init(paths));

    for (const Case &item : cases)
    {
        const QString path = dir.filePath(QStringLiteral("%1.mib")
                                              .arg(QLatin1String(item.module)));
        QFile file(path);
        QVERIFY(file.open(QIODevice::WriteOnly));
        QCOMPARE(file.write(item.bytes), item.bytes.size());
        file.close();

        const QString loaded = mib->LoadModule(path);
        QCOMPARE(loaded, QString::fromLatin1(item.module));
        const MibModuleInfo *module =
            mib->ModuleByName(QString::fromLatin1(item.module));
        QVERIFY(module);
        QCOMPARE(module->Description(), item.description);
        QCOMPARE(module->Organization(), QStringLiteral("Test Org"));
    }
}

QTEST_MAIN(TestMibEncoding)
#include "tst_mibencoding.moc"
