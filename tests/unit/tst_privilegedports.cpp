// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The privileged trap-port path's parsing and helper contract: the specs
// below 1024 are the ones that go through the helper, malformed specs
// never reach it, and the helper refuses arguments outside its grammar
// before it touches a socket.

#include <QtTest>
#include <QFileInfo>
#include <QProcess>

#include "privilegedports.h"

using namespace SnmpB;

class TestPrivilegedPorts : public QObject
{
    Q_OBJECT

private slots:
    void parseAcceptsListenerSpecs();
    void parseRejectsMalformedSpecs();
    void privilegedRangeIsBelow1024();
    void nonPrivilegedSpecsNeedNoHelper();
    void helperRejectsInvalidArguments();
    void helperRejectsAnUnidentifiedInvokingUser();
    void helperAcceptsSudoUid();
};

void TestPrivilegedPorts::parseAcceptsListenerSpecs()
{
    bool ipv6 = true;
    unsigned short port = 0;
    QVERIFY(PrivilegedPorts::ParseSpec(QStringLiteral("udp:162"), &ipv6,
                                       &port));
    QCOMPARE(ipv6, false);
    QCOMPARE(port, static_cast<unsigned short>(162));

    ipv6 = false;
    port = 0;
    QVERIFY(PrivilegedPorts::ParseSpec(QStringLiteral("udp6:10162"), &ipv6,
                                       &port));
    QCOMPARE(ipv6, true);
    QCOMPARE(port, static_cast<unsigned short>(10162));

    port = 0;
    QVERIFY(PrivilegedPorts::ParseSpec(QStringLiteral("udp:65535"), nullptr,
                                       &port));
    QCOMPARE(port, static_cast<unsigned short>(65535));

    ipv6 = true;
    port = 0;
    QVERIFY(PrivilegedPorts::ParseSpec(
        QStringLiteral("udp:127.0.0.1:162"), &ipv6, &port));
    QCOMPARE(ipv6, false);
    QCOMPARE(port, static_cast<unsigned short>(162));

    ipv6 = false;
    port = 0;
    QVERIFY(PrivilegedPorts::ParseSpec(
        QStringLiteral("udp6:[::1]:1023"), &ipv6, &port));
    QCOMPARE(ipv6, true);
    QCOMPARE(port, static_cast<unsigned short>(1023));
}

void TestPrivilegedPorts::parseRejectsMalformedSpecs()
{
    QVERIFY(!PrivilegedPorts::ParseSpec(QStringLiteral("tcp:162"), nullptr,
                                        nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(QStringLiteral("udp:"), nullptr,
                                        nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(QStringLiteral("udp:0"), nullptr,
                                        nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(QStringLiteral("udp:65536"), nullptr,
                                        nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(QStringLiteral("udp:16x"), nullptr,
                                        nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(QStringLiteral("udp: 162"), nullptr,
                                        nullptr));

    QVERIFY(!PrivilegedPorts::ParseSpec(
        QStringLiteral("udp:127.0.0.1:0"), nullptr, nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(
        QStringLiteral("udp:127.0.0.1"), nullptr, nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(
        QStringLiteral("udp6:[]:162"), nullptr, nullptr));
    QVERIFY(!PrivilegedPorts::ParseSpec(
        QStringLiteral("udp6:::1:162"), nullptr, nullptr));
}

void TestPrivilegedPorts::privilegedRangeIsBelow1024()
{
    QVERIFY(PrivilegedPorts::SpecIsPrivileged(QStringLiteral("udp:1")));
    QVERIFY(PrivilegedPorts::SpecIsPrivileged(QStringLiteral("udp6:1023")));
    QVERIFY(!PrivilegedPorts::SpecIsPrivileged(QStringLiteral("udp:1024")));
    QVERIFY(!PrivilegedPorts::SpecIsPrivileged(QStringLiteral("udp6:10162")));
    QVERIFY(!PrivilegedPorts::SpecIsPrivileged(QStringLiteral("bogus")));

    QVERIFY(PrivilegedPorts::SpecIsPrivileged(
        QStringLiteral("udp:127.0.0.1:162")));
    QVERIFY(PrivilegedPorts::SpecIsPrivileged(
        QStringLiteral("udp6:[::1]:1023")));
}

void TestPrivilegedPorts::nonPrivilegedSpecsNeedNoHelper()
{
    QString error = QStringLiteral("unset");
    QVERIFY(PrivilegedPorts::Acquire(
        QStringList() << QStringLiteral("udp:10162")
                      << QStringLiteral("udp6:10162"),
        &error));
    QVERIFY(PrivilegedPorts::TakeAll().isEmpty());
    QVERIFY(PrivilegedPorts::TakeAll().isEmpty());
    PrivilegedPorts::CloseAll();
}

void TestPrivilegedPorts::helperRejectsInvalidArguments()
{
#ifdef SNMPB_PORTHELPER_PATH
    const QString helper = QStringLiteral(SNMPB_PORTHELPER_PATH);
    QVERIFY2(QFileInfo(helper).isExecutable(), qPrintable(helper));

    QProcess no_args;
    no_args.setProgram(helper);
    no_args.start();
    QVERIFY(no_args.waitForFinished(5000));
    QCOMPARE(no_args.exitCode(), 2);

    QProcess bad_spec;
    bad_spec.setProgram(helper);
    bad_spec.setArguments(QStringList() << QStringLiteral("/tmp/missing")
                                        << QStringLiteral("udp:2000"));
    bad_spec.start();
    QVERIFY(bad_spec.waitForFinished(5000));
    QCOMPARE(bad_spec.exitCode(), 2);

    QProcess bad_proto;
    bad_proto.setProgram(helper);
    bad_proto.setArguments(QStringList() << QStringLiteral("/tmp/missing")
                                         << QStringLiteral("tcp:162"));
    bad_proto.start();
    QVERIFY(bad_proto.waitForFinished(5000));
    QCOMPARE(bad_proto.exitCode(), 2);
#else
    QSKIP("the privileged-port helper is a Linux AppImage component", );
#endif
}

void TestPrivilegedPorts::helperRejectsAnUnidentifiedInvokingUser()
{
#ifdef SNMPB_PORTHELPER_PATH
    // Neither pkexec nor sudo exports its UID env when the helper is run
    // bare; the helper must refuse before it touches any socket (exit 2),
    // not fall back to trusting nobody in particular.
    const QString helper = QStringLiteral(SNMPB_PORTHELPER_PATH);
    QProcess process;
    process.setProgram(helper);
    process.setProcessEnvironment(QProcessEnvironment());
    process.setArguments(QStringList() << QStringLiteral("/tmp/missing")
                                       << QStringLiteral("udp:162"));
    process.start();
    QVERIFY(process.waitForFinished(5000));
    QCOMPARE(process.exitCode(), 2);
#else
    QSKIP("the privileged-port helper is a Linux AppImage component", );
#endif
}

void TestPrivilegedPorts::helperAcceptsSudoUid()
{
#ifdef SNMPB_PORTHELPER_PATH
    // The GUI's sudo fallback runs the helper under sudo, which exports
    // SUDO_UID instead of PKEXEC_UID.  The socket-ownership proof must be
    // identical, so an argument the caller cannot own is refused the same
    // way (exit 3, the socket stage) instead of the env stage (exit 2) --
    // this is the regression that made a correctly typed sudo password
    // never able to bind the port.
    const QString helper = QStringLiteral(SNMPB_PORTHELPER_PATH);
    QProcess process;
    process.setProgram(helper);
    QProcessEnvironment env;
    env.insert(QStringLiteral("SUDO_UID"), QStringLiteral("1000"));
    process.setProcessEnvironment(env);
    process.setArguments(QStringList() << QStringLiteral("/tmp/missing")
                                       << QStringLiteral("udp:162"));
    process.start();
    QVERIFY(process.waitForFinished(5000));
    QCOMPARE(process.exitCode(), 3);
#else
    QSKIP("the privileged-port helper is a Linux AppImage component", );
#endif
}

QTEST_MAIN(TestPrivilegedPorts)
#include "tst_privilegedports.moc"