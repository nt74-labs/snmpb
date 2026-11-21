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

QPalette LightPalette(void)
{
    QPalette palette;
    palette.setColor(QPalette::Active, QPalette::Base, Qt::white);
    palette.setColor(QPalette::Active, QPalette::Text, Qt::black);
    palette.setColor(QPalette::Active, QPalette::Highlight,
                     QColor(0x30, 0x8c, 0xc6));
    return palette;
}

QPalette DarkPalette(void)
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
    // A private-MIB subtree used to render as bare text: the eye could not
    // tell "objects below" from "the label of a leaf". Namespace nodes and
    // module identities draw now -- the module tree is navigated through
    // them, so they are wayfinding, not decoration.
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
    // invisible in the other.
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
    // One vocabulary question: fill + accent says "writable", hollow neutral
    // says "read-only". The pair must differ in ink colour (accent vs neutral)
    // and in fill.
    const QPalette palette = LightPalette();

    const QPixmap readOnly = MibIcons::ForNode(
        MibKind::Scalar, MibAccess::ReadOnly, palette).pixmap(16, 16);
    const QPixmap writable = MibIcons::ForNode(
        MibKind::Scalar, MibAccess::ReadWrite, palette).pixmap(16, 16);

    // The writable glyph is the filled disc, the read-only one the outline;
    // either way it must paint more, and its ink must be the accent.
    QVERIFY(OpaquePixels(writable) > OpaquePixels(readOnly));
    QVERIFY2(InkLuminance(writable) > 0.45,
             qPrintable(QStringLiteral("accent ink %1")
                            .arg(InkLuminance(writable))));
}

QTEST_MAIN(TestMibIcons)
#include "tst_mibicons.moc"
