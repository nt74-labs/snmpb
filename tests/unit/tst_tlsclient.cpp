// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The TLS client preparation path against a real local TLS server: the
// profile's certificate/key/passphrase are loaded and staged, the
// SHA-256 pin and minimum protocol version are enforced, and a failed
// Stage leaves no staged material behind. Uses the openssl command-line
// tool to generate throwaway certificates and run s_server; on a machine
// without that tool the test skips.

#include <QtTest>
#include <QCryptographicHash>
#include <QFile>
#include <QElapsedTimer>
#include <QProcess>
#include <QScopeGuard>
#include <QStandardPaths>
#include <QTcpServer>
#include <QTemporaryDir>

#include "netsnmp_runtime.h"
#include "tlsclient.h"
#include "tlssettings.h"

using namespace SnmpB;

class TestTlsClient : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void stageVerifiesProfilePolicy();
};

void TestTlsClient::initTestCase()
{
    NetSnmpRuntime::Init();
}

static bool RunOpenSsl(const QString &dir, const QStringList &arguments,
                       QByteArray *output = nullptr)
{
    QProcess process;
    process.setWorkingDirectory(dir);
    process.start(QStringLiteral("openssl"), arguments);
    if (!process.waitForStarted(3000) ||
        !process.waitForFinished(20000) ||
        process.exitStatus() != QProcess::NormalExit ||
        process.exitCode() != 0)
        return false;
    if (output)
        *output = process.readAllStandardOutput();
    return true;
}

void TestTlsClient::stageVerifiesProfilePolicy()
{
    if (QStandardPaths::findExecutable(QStringLiteral("openssl")).isEmpty())
    {
        QTest::qSkip("openssl CLI not available", __FILE__, __LINE__);
        return;
    }

    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString serverCert = dir.filePath(QStringLiteral("server.crt"));
    const QString serverKey = dir.filePath(QStringLiteral("server.key"));
    const QString clientCert = dir.filePath(QStringLiteral("client.crt"));
    const QString clientKey = dir.filePath(QStringLiteral("client.key"));

    QVERIFY2(RunOpenSsl(dir.path(),
                        {QStringLiteral("req"), QStringLiteral("-x509"),
                         QStringLiteral("-newkey"), QStringLiteral("rsa:2048"),
                         QStringLiteral("-nodes"),
                         QStringLiteral("-keyout"), serverKey,
                         QStringLiteral("-out"), serverCert,
                         QStringLiteral("-days"), QStringLiteral("3650"),
                         QStringLiteral("-subj"), QStringLiteral("/CN=localhost"),
                         QStringLiteral("-addext"),
                         QStringLiteral("subjectAltName=DNS:localhost,IP:127.0.0.1")}),
             "cannot create the test server certificate");
    QVERIFY2(RunOpenSsl(dir.path(),
                        {QStringLiteral("req"), QStringLiteral("-x509"),
                         QStringLiteral("-newkey"), QStringLiteral("rsa:2048"),
                         QStringLiteral("-passout"),
                         QStringLiteral("pass:testpass123"),
                         QStringLiteral("-keyout"), clientKey,
                         QStringLiteral("-out"), clientCert,
                         QStringLiteral("-days"), QStringLiteral("3650"),
                         QStringLiteral("-subj"),
                         QStringLiteral("/CN=snmpb-client")}),
             "cannot create the test client certificate");

    QByteArray der;
    QVERIFY2(RunOpenSsl(dir.path(),
                        {QStringLiteral("x509"), QStringLiteral("-in"),
                         serverCert, QStringLiteral("-outform"),
                         QStringLiteral("DER")},
                        &der),
             "cannot read the test server certificate");
    const QString pin = QString::fromLatin1(
        QCryptographicHash::hash(der, QCryptographicHash::Sha256)
            .toHex()
            .toUpper());

    QTcpServer probe;
    QVERIFY(probe.listen(QHostAddress::LocalHost, 0));
    const quint16 port = probe.serverPort();
    probe.close();

    QProcess server;
    server.setWorkingDirectory(dir.path());
    // -www keeps s_server out of its stdin command loop: on Windows the
    // loop blocks on a redirected stdin pipe before serving the first
    // connection. The test only needs the TLS handshake. Discard the
    // server's console output so its pipes cannot fill up either.
    server.setStandardOutputFile(QProcess::nullDevice());
    server.setStandardErrorFile(QProcess::nullDevice());
    server.start(QStringLiteral("openssl"),
                 {QStringLiteral("s_server"),
                  QStringLiteral("-accept"), QString::number(port),
                  QStringLiteral("-cert"), serverCert,
                  QStringLiteral("-key"), serverKey,
                  QStringLiteral("-tls1_2"), QStringLiteral("-quiet"),
                  QStringLiteral("-www")});
    QVERIFY(server.waitForStarted(3000));
    auto stopServer = qScopeGuard([&server]() {
        server.kill();
        server.waitForFinished(2000);
    });

    TlsSettings base;
    base.certFile = clientCert;
    base.keyFile = clientKey;
    base.passphrase = QStringLiteral("testpass123");
    base.caFile = serverCert;
    base.securityName = QStringLiteral("tlsuser");
    base.identity = QStringLiteral("localhost");
    base.minVersion = 12;
    base.verifyIdentity = true;
    base.pin = pin;

    // Wait for s_server to accept connections, then stage the profile.
    TlsClient::Staged staged;
    QString error;
    bool ok = false;
    for (int attempt = 0; attempt < 30; ++attempt)
    {
        ok = TlsClient::Stage(base, QStringLiteral("127.0.0.1"), port,
                              &staged, &error);
        if (ok || !error.contains(QStringLiteral("cannot connect")))
            break;
        QTest::qWait(100);
    }
    QVERIFY2(ok, qPrintable(error));
    QVERIFY(!staged.localCert.isEmpty());
    QVERIFY(!staged.peerCert.isEmpty());
    QVERIFY(!staged.trustCert.isEmpty());
    QVERIFY(!staged.files.isEmpty());
    for (const QString &path : staged.files)
    {
        QVERIFY2(QFile::exists(path), qPrintable(path));
        QFile::setPermissions(path, QFile::ReadOwner | QFile::WriteOwner);
    }
    TlsClient::Cleanup(staged);
    for (const QString &path : staged.files)
        QVERIFY2(!QFile::exists(path), qPrintable(path));

    // The SHA-256 pin is enforced with the documented wording.
    TlsSettings wrongPin = base;
    wrongPin.pin = QStringLiteral(
        "0000000000000000000000000000000000000000000000000000000000000000");
    TlsClient::Staged discarded;
    error.clear();
    QVERIFY2(!TlsClient::Stage(wrongPin, QStringLiteral("127.0.0.1"), port,
                               &discarded, &error),
             "a wrong pin must be rejected");
    QVERIFY2(error.contains(QStringLiteral("pinned SHA-256 fingerprint")),
             qPrintable(error));
    QVERIFY(discarded.files.isEmpty());

    // The profile's minimum protocol version rejects a TLS 1.2 server.
    TlsSettings min13 = base;
    min13.minVersion = 13;
    error.clear();
    QVERIFY2(!TlsClient::Stage(min13, QStringLiteral("127.0.0.1"), port,
                               &discarded, &error),
             "a TLS 1.2 server must fail a TLS 1.3 minimum profile");
    QVERIFY(!error.isEmpty());
    QVERIFY(discarded.files.isEmpty());

    // A wrong key passphrase fails before any connection is made.
    TlsSettings wrongPass = base;
    wrongPass.passphrase = QStringLiteral("wrongpass");
    error.clear();
    QVERIFY2(!TlsClient::Stage(wrongPass, QStringLiteral("127.0.0.1"), port,
                               &discarded, &error),
             "a wrong key passphrase must be rejected");
    QVERIFY(!error.isEmpty());
    QVERIFY(discarded.files.isEmpty());

    // A server that accepts TCP but never starts the TLS handshake must not
    // block Stage past its timeout.
    QTcpServer silent;
    QVERIFY(silent.listen(QHostAddress::LocalHost, 0));
    QElapsedTimer timeoutTimer;
    timeoutTimer.start();
    TlsSettings silentSettings = base;
    error.clear();
    QVERIFY2(!TlsClient::Stage(silentSettings, QStringLiteral("127.0.0.1"),
                               silent.serverPort(), &discarded, &error, 250),
             "a silent peer must fail the handshake");
    QVERIFY2(error.contains(QStringLiteral("timed out")), qPrintable(error));
    QVERIFY(timeoutTimer.elapsed() < 3000);
    QVERIFY(discarded.files.isEmpty());
}

QTEST_MAIN(TestTlsClient)
#include "tst_tlsclient.moc"
