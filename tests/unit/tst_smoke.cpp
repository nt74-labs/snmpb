// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// First unit test.  Deliberately small: its job is to prove the harness works
// and to pin two invariants that have already been broken once in this tree.

#include <QtTest>
#include <QImageReader>
#include <QString>

#include "SnmpBVersion.h"

class TestSmoke : public QObject
{
    Q_OBJECT

private slots:
    void versionMatchesProject();
    void versionIsModern();
    void svgImageFormatAvailable();
};

// The version exists in three places historically (project(), snmpb.h and the
// About box).  Now it is generated from project(VERSION); assert the wiring.
void TestSmoke::versionMatchesProject()
{
    QCOMPARE(QStringLiteral(SNMPB_VERSION_STRING),
             QStringLiteral(SNMPB_EXPECTED_VERSION));
}

void TestSmoke::versionIsModern()
{
    static_assert(SNMPB_VERSION_MAJOR >= 2,
                  "The Qt6 / dependency-replacement release is 2.x");
    static_assert(SNMPB_VERSION == ((SNMPB_VERSION_MAJOR << 16) |
                                    (SNMPB_VERSION_MINOR << 8)  |
                                     SNMPB_VERSION_PATCH),
                  "SNMPB_VERSION encodes the major/minor/patch fields");
}

// The MIB tree icons are QIcon(":/icon/...") with no file extension, so they
// are decoded by the Qt SVG image-format plugin.  If that plugin is missing
// from an install or a bundle, every node icon vanishes with no error at all.
// Catch it here instead of in the field.
void TestSmoke::svgImageFormatAvailable()
{
    const QList<QByteArray> formats = QImageReader::supportedImageFormats();
    QVERIFY2(formats.contains(QByteArrayLiteral("svg")),
             "The Qt SVG image-format plugin is not available: "
             "MIB tree icons would be missing");
}

QTEST_MAIN(TestSmoke)
#include "tst_smoke.moc"
