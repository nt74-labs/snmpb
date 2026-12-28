// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include <QtTest>

#include <net-snmp/net-snmp-config.h>

#include <QCoreApplication>
#include <QDir>
#include <QFile>
#include <QProcess>
#include <QStandardPaths>
#include <QTemporaryDir>

// Startup contract with net-snmp's certificate machinery: the TLS staging
// tree under the cache directory is transient, so any certificate index
// net-snmp persisted for it describes files that are gone by design. The
// runtime must discard that index during initialisation; on Windows
// net-snmp has no staleness check for it and would log one
// "could  not stat" per remembered key on every CLI run.
class TestNetSnmpRuntime : public QObject
{
    Q_OBJECT

private slots:
    void staleStagingIndexIsRemovedAtStartup()
    {
        // The application's organization and application names select the
        // same cache location the spawned CLI process uses.
        QCoreApplication::setOrganizationName(QStringLiteral("SnmpB"));
        QCoreApplication::setApplicationName(QStringLiteral("SnmpB"));

        // net-snmp's persistent directory defaults to a compile-time system
        // location (/var/net-snmp and its platform equivalents), which an
        // unprivileged test runner cannot write. Both this process and the
        // spawned CLI resolve SNMP_PERSISTENT_DIR first, so the test steers
        // both to a directory it owns.
        QTemporaryDir persistence;
        QVERIFY(persistence.isValid());
        qputenv("SNMP_PERSISTENT_DIR", persistence.filePath(
                    QStringLiteral("persistence")).toLocal8Bit());
        // Mirrors TlsClient::StagingRoot (app/tlsclient.cpp); linking the
        // whole TLS client into this test would drag in OpenSSL set-up the
        // certificate-index contract does not need.
        QString base = QStandardPaths::writableLocation(
            QStandardPaths::CacheLocation);
        if (base.isEmpty())
            base = QDir::tempPath();
        const QString stagingRoot = QDir(base).filePath(
            QStringLiteral("snmpb-tlsconf"));

        // Mirrors the runtime's persistent-directory resolution (the
        // Windows net-snmp library does not export the function).
        QString persistent = qEnvironmentVariable("SNMP_PERSISTENT_DIR");
        if (persistent.isEmpty())
            persistent = QString::fromLatin1(NETSNMP_PERSISTENT_DIRECTORY);
        const QString indexes = persistent + QStringLiteral("/cert_indexes");
        QVERIFY(QDir().mkpath(indexes));

        // A ghost index: net-snmp remembered a key from an earlier TLS
        // session whose staged file is long gone. The large number keeps
        // clear of the indexes net-snmp would hand out itself.
        const QString indexFile = indexes + QStringLiteral("/9999");
        QFile::remove(indexFile);
        {
            QFile file(indexFile);
            QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Truncate));
            const QByteArray contents = "DIR "
                + stagingRoot.toLocal8Bit()
                + QByteArrayLiteral("/tls/private\n"
                                    "k id-0123456789abcdef0123456789abcdef.key\n");
            QCOMPARE(file.write(contents), qint64(contents.size()));
            file.close();
        }

        // A query command initialises the full runtime (verify-mib uses
        // only the MIB backend and never reaches it); the query itself may
        // fail for lack of an agent - only the start-up is under test.
        QProcess app;
        app.start(QStringLiteral(SNMPB_TEST_APPLICATION),
                  { QStringLiteral("--cli"), QStringLiteral("get"),
                    QStringLiteral("--host"), QStringLiteral("127.0.0.1"),
                    QStringLiteral("--oid"),
                    QStringLiteral("1.3.6.1.2.1.1.1.0") });
        QVERIFY(app.waitForFinished(60000));
        QCOMPARE(app.exitStatus(), QProcess::NormalExit);

        // The run removed the index that pointed into the staging tree.
        // Without the cleanup the file survives the run (and Windows logs
        // a "could  not stat" line per ghost entry meanwhile).
        const bool removed = !QFile::exists(indexFile);
        QFile::remove(indexFile);
        QVERIFY(removed);
    }
};

QTEST_MAIN(TestNetSnmpRuntime)
#include "tst_netsnmpruntime.moc"
