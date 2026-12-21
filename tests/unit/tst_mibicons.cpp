// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The tree glyph vocabulary: every kind renders, in both palettes.
//
// The icons follow the palette, so a dark-theme regression is invisible in a
// code review and obvious in a screenshot. These cases pin the two things
// that can break quietly: a glyph that renders blank, and ink that keeps a
// light theme's darkness on a dark background (an invisible icon).

#include <QtTest>

#include <QPalette>
#include <QPixmap>

#include "mibicons.h"

namespace
{

QPalette LightPalette()
{
    QPalette palette;
    palette.setColor(QPalette::Active, QPalette::Base, Qt::white);
    palette.setColor(QPalette::Active, QPalette::Text, Qt::black);
    palette.setColor(QPalette::Active, QPalette::Highlight,
                     QColor(0x30, 0x8c, 0xc6));
    return palette;
}

QPalette DarkPalette()
{
    QPalette palette;
    palette.setColor(QPalette::Active, QPalette::Base, QColor(0x1e, 0x1e, 0x1e));
    palette.setColor(QPalette::Active, QPalette::Text, QColor(0xf0, 0xf0, 0xf0));
    palette.setColor(QPalette::Active, QPalette::Highlight,
                     QColor(0x30, 0x8c, 0xc6));
    return palette;
}

int OpaquePixels(const QPixmap &pixmap)
{
    QImage image = pixmap.toImage().convertToFormat(QImage::Format_ARGB32);
    int count = 0;
    for (int y = 0; y < image.height(); ++y)
        for (int x = 0; x < image.width(); ++x)
            if (qAlpha(image.pixel(x, y)) > 40)
                ++count;
    return count;
}

int SolidPixels(const QPixmap &pixmap)
{
    // Pixels the glyph paints at full strength: the solid body of a
    // writable glyph, versus the thin outline of a read-only one.
    QImage image = pixmap.toImage().convertToFormat(QImage::Format_ARGB32);
    int count = 0;
    for (int y = 0; y < image.height(); ++y)
        for (int x = 0; x < image.width(); ++x)
            if (qAlpha(image.pixel(x, y)) > 200)
                ++count;
    return count;
}

// Mean luminance of the opaque pixels, 0..1: the ink the glyph actually
// draws with.
qreal InkLuminance(const QPixmap &pixmap)
{
    QImage image = pixmap.toImage().convertToFormat(QImage::Format_ARGB32);
    qreal sum = 0.0;
    int count = 0;
    for (int y = 0; y < image.height(); ++y)
        for (int x = 0; x < image.width(); ++x)
        {
            const QColor pixel = image.pixelColor(x, y);
            if (pixel.alpha() <= 40)
                continue;
            sum += pixel.lightnessF();
            ++count;
        }

    return count ? sum / count : 0.0;
}

}  // namespace

class TestMibIcons : public QObject
{
    Q_OBJECT

private slots:
    void everyKindRenders();
    void namespaceNodesHaveAFolderGlyph();
    void inkFollowsThePalette();
    void writableIsFilledInTheAccentColour();
    void writableAccessBadgesDiffer();
};

void TestMibIcons::everyKindRenders()
{
    const QPalette palette = LightPalette();

    const MibKind kinds[] = {
        MibKind::Node,       MibKind::Scalar,       MibKind::Table,
        MibKind::Row,        MibKind::Column,       MibKind::Notification,
        MibKind::Group,      MibKind::NotificationGroup,
        MibKind::Compliance, MibKind::Capabilities, MibKind::ModuleIdentity,
        MibKind::Unknown
    };

    for (const MibKind kind : kinds)
    {
        const QIcon icon = MibIcons::ForNode(kind, MibAccess::ReadOnly,
                                             palette);
        const QPixmap pixmap = icon.pixmap(16, 16);
        QVERIFY2(OpaquePixels(pixmap) > 10,
                 qPrintable(QStringLiteral("kind %1 renders blank")
                                .arg(static_cast<int>(kind))));
    }
}

void TestMibIcons::namespaceNodesHaveAFolderGlyph()
{
    // Namespace nodes and module identities draw a glyph: the module tree is
    // navigated through them, so they are wayfinding, not decoration. The eye
    // could not otherwise tell "objects below" from "the label of a leaf".
    const QPalette palette = LightPalette();
    const QIcon folder = MibIcons::ForNode(MibKind::Node, MibAccess::ReadOnly,
                                           palette);
    QVERIFY(!folder.isNull());
    QVERIFY(OpaquePixels(folder.pixmap(16, 16)) > 10);

    const QIcon tag = MibIcons::ForNode(MibKind::ModuleIdentity,
                                        MibAccess::ReadOnly, palette);
    QVERIFY(!tag.isNull());
    QVERIFY(OpaquePixels(tag.pixmap(16, 16)) > 10);
}

void TestMibIcons::inkFollowsThePalette()
{
    // The same read-only scalar drawn in both palettes: the ink must go dark
    // on light, light on dark. A glyph that kept one theme's colour would be
    // invisible in the other. The hues are mid-luminance on purpose, so both
    // bounds have room.
    const QPixmap light = MibIcons::ForNode(MibKind::Scalar, MibAccess::ReadOnly,
                                            LightPalette()).pixmap(16, 16);
    const QPixmap dark = MibIcons::ForNode(MibKind::Scalar, MibAccess::ReadOnly,
                                           DarkPalette()).pixmap(16, 16);

    QVERIFY2(InkLuminance(light) < 0.6,
             qPrintable(QStringLiteral("light ink %1")
                            .arg(InkLuminance(light))));
    QVERIFY2(InkLuminance(dark) > 0.4,
             qPrintable(QStringLiteral("dark ink %1")
                            .arg(InkLuminance(dark))));
}

void TestMibIcons::writableIsFilledInTheAccentColour()
{
    // One vocabulary question: a solid fill in the family's hue says
    // "writable", the light two-tone wash says "read-only". The pair must
    // differ in how much they paint, and the writable body must actually
    // carry the family hue -- a grey-scale glyph would break the colour
    // index the tree is built on.
    const QPalette palette = LightPalette();

    const QPixmap readOnly = MibIcons::ForNode(
        MibKind::Scalar, MibAccess::ReadOnly, palette).pixmap(16, 16);
    const QPixmap writable = MibIcons::ForNode(
        MibKind::Scalar, MibAccess::ReadWrite, palette).pixmap(16, 16);

    // The writable glyph's body is solid; the read-only one paints its
    // outline and a light wash, so far fewer pixels at full strength.
    QVERIFY(SolidPixels(writable) > SolidPixels(readOnly));

    // The writable body is the scalar family's teal: green and blue carry
    // the hue, red stays behind.
    QImage image = writable.toImage().convertToFormat(QImage::Format_ARGB32);
    int teal = 0;
    for (int y = 0; y < image.height(); ++y)
        for (int x = 0; x < image.width(); ++x)
        {
            const QColor pixel = image.pixelColor(x, y);
            if (pixel.alpha() > 200 && pixel.green() > 120 &&
                pixel.blue() > 120 && pixel.red() < 120)
                ++teal;
        }

    QVERIFY2(teal > 20, qPrintable(QStringLiteral("teal body pixels %1")
                                       .arg(teal)));
}

void TestMibIcons::writableAccessBadgesDiffer()
{
    // Read-write and read-create are both solid, but the badge says which:
    // pencil for read-write, plus for read-create.
    const QPalette palette = LightPalette();
    const QImage readWrite = MibIcons::ForNode(
        MibKind::Scalar, MibAccess::ReadWrite, palette).pixmap(16, 16).toImage();
    const QImage readCreate = MibIcons::ForNode(
        MibKind::Scalar, MibAccess::ReadCreate, palette).pixmap(16, 16).toImage();

    QVERIFY(readWrite != readCreate);
}

QTEST_MAIN(TestMibIcons)
#include "tst_mibicons.moc"
