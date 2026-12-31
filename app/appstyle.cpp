// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "appstyle.h"

#include "detailstyle.h"

#include <QAbstractItemView>
#include <QApplication>
#include <QEvent>
#include <QFont>
#include <QHeaderView>
#include <QLabel>
#include <QPainter>
#include <QPainterPath>
#include <QPalette>
#include <QProxyStyle>
#include <QStyleOption>
#include <QTreeView>

#include <cstdio>

namespace AppStyle
{

namespace
{

// ---------------------------------------------------------------------------
// The proxy style: chevron branch indicators and soft item-view selection.
//
// These live in a style rather than a stylesheet because Qt stylesheets cannot
// express them (branch indicators are a primitive, and a ::item rule would
// fight the custom delegates that already paint selection in the MIB tree and
// the result grid). Putting them here means every tree and table in the
// application gets the same treatment -- including the ones that never asked
// for custom painting: the USM and agent profile trees, the varbind list, the
// trap log, the discovery output.
// ---------------------------------------------------------------------------
class SnmpBStyle : public QProxyStyle
{
public:
    using QProxyStyle::QProxyStyle;

    void drawPrimitive(PrimitiveElement element, const QStyleOption *option,
                       QPainter *painter, const QWidget *widget) const override
    {
        if (element == PE_IndicatorBranch)
        {
            DrawBranch(option, painter);
            return;
        }

        if (element == PE_IndicatorCheckBox)
        {
            // Windows dark mode: Fusion fills unchecked checkboxes with
            // the system accent color, making them look checked. Paint
            // the unchecked box with the base (window) color instead;
            // the checkmark stays the only "on" indicator.
            QStyleOptionButton adjusted(
                *qstyleoption_cast<const QStyleOptionButton *>(option));
            if (adjusted.state & QStyle::State_Enabled &&
                !(adjusted.state & QStyle::State_On) &&
                adjusted.palette.color(QPalette::Window).lightnessF() < 0.5)
            {
                adjusted.palette.setColor(
                    QPalette::Button,
                    adjusted.palette.color(QPalette::Base));
            }
            QProxyStyle::drawPrimitive(element, &adjusted, painter, widget);
            return;
        }

        if (element == PE_IndicatorSpinUp || element == PE_IndicatorSpinDown)
        {
            DrawSpinArrow(element == PE_IndicatorSpinUp, option, painter);
            return;
        }

        if (element == PE_PanelItemViewItem || element == PE_PanelItemViewRow)
        {
            DrawSelection(option, painter, widget);
            return;
        }

        QProxyStyle::drawPrimitive(element, option, painter, widget);
    }

    void drawControl(ControlElement element, const QStyleOption *option,
                     QPainter *painter, const QWidget *widget) const override
    {
        if (element == CE_ItemViewItem)
        {
            // QCommonStyle draws the text of a selected row in
            // HighlightedText, which assumes the platform's opaque highlight
            // bar below us. Our tint is its own colour, so the text colour
            // has to be chosen for contrast against the fill -- dark text on
            // a light theme, light text on a dark one.
            QStyleOptionViewItem item(*qstyleoption_cast<const QStyleOptionViewItem *>(option));
            if (item.state & QStyle::State_Selected)
            {
                item.palette.setColor(
                    QPalette::HighlightedText,
                    DetailStyle::SelectionText(
                        item.palette,
                        DetailStyle::SelectionFill(
                            item.palette,
                            item.state & QStyle::State_HasFocus)));
            }
            QProxyStyle::drawControl(element, &item, painter, widget);
            return;
        }

        QProxyStyle::drawControl(element, option, painter, widget);
    }

private:
    static void DrawSelection(const QStyleOption *option, QPainter *painter,
                              const QWidget *widget)
    {
        if (!(option->state & QStyle::State_Selected))
            return;

        // Rounded where one item is the whole row (every tree view); square
        // where a row is painted cell by cell (tables), because rounded
        // neighbours leave a notch at each join.
        const bool tree =
            qobject_cast<const QTreeView *>(widget ? widget->parentWidget()
                                                   : nullptr) != nullptr;

        // The fill is opaque, and this primitive arrives twice per selected
        // row (once for the row, once per cell), so painting the same colour
        // twice is harmless by construction.
        const QColor fill = DetailStyle::SelectionFill(
            option->palette, option->state & QStyle::State_HasFocus);

        painter->save();
        painter->setRenderHint(QPainter::Antialiasing, true);
        painter->setPen(Qt::NoPen);
        painter->setBrush(fill);
        if (tree)
            painter->drawRoundedRect(
                option->rect.adjusted(1, 1, -1, -1), 4.0, 4.0);
        else
            painter->drawRect(option->rect);
        painter->restore();
    }

    static void DrawBranch(const QStyleOption *option, QPainter *painter)
    {
        if (!(option->state & QStyle::State_Children))
            return;

        // The expander has to answer "is there a subtree under this row?"
        // before the row is expanded -- that was the +/- of the classic
        // trees, and a bare chevron is too quiet to carry that meaning. So
        // the chevron sits in a small circular badge: the shape says
        // "disclosure control", the direction says what activating it does
        // (closed points right, open points down), and the badge fills with
        // the hover tint so it reads as a button.
        const bool open = option->state & QStyle::State_Open;
        const bool hover = option->state & QStyle::State_MouseOver;

        const QColor base = option->palette.color(QPalette::Text);

        QColor ring = base;
        ring.setAlpha(hover ? 70 : 45);

        QColor ink = base;
        ink.setAlpha(hover ? 230 : 150);

        QColor fill = base;
        fill.setAlpha(hover ? 26 : 0);

        const QRect rect = option->rect;
        const QPointF center(rect.center());
        const qreal radius = 4.6;

        painter->save();
        painter->setRenderHint(QPainter::Antialiasing, true);

        painter->setPen(QPen(ring, 1.0));
        painter->setBrush(fill);
        painter->drawEllipse(center, radius, radius);

        const qreal half = 2.1;
        const qreal reach = 1.3;

        QPainterPath path;
        if (open)
        {
            path.moveTo(center.x() - half, center.y() - reach * 0.6);
            path.lineTo(center.x(), center.y() + reach * 0.8);
            path.lineTo(center.x() + half, center.y() - reach * 0.6);
        }
        else
        {
            path.moveTo(center.x() - reach * 0.6, center.y() - half);
            path.lineTo(center.x() + reach * 0.8, center.y());
            path.lineTo(center.x() - reach * 0.6, center.y() + half);
        }

        painter->setPen(QPen(ink, 1.4, Qt::SolidLine, Qt::RoundCap,
                             Qt::RoundJoin));
        painter->setBrush(Qt::NoBrush);
        painter->drawPath(path);
        painter->restore();
    }

    // The spin steppers (Retries, Timeout, poll intervals, ...): once the
    // stylesheet styles the spin box frame, the up/down arrows otherwise end
    // up in a colour with no contrast against the field fill -- invisible in
    // dark mode, on the control whose whole affordance is the arrow. Paint
    // them here like the branch chevrons above: ink from QPalette::Text, so
    // the contrast is derived from whichever theme is live (and rebuilt on
    // the dark/light auto switch, since the stylesheet shares that palette).
    static void DrawSpinArrow(bool up, const QStyleOption *option,
                              QPainter *painter)
    {
        const bool hover = option->state & QStyle::State_MouseOver;

        const QColor base = option->palette.color(QPalette::Text);

        QColor ink = base;
        ink.setAlpha(hover ? 230 : 150);

        const QRect rect = option->rect;
        const QPointF center(rect.center());
        const qreal half = 2.6;  // horizontal reach
        const qreal rise = 1.6;  // vertical rise

        QPainterPath path;
        if (up)
        {
            path.moveTo(center.x() - half, center.y() + rise * 0.7);
            path.lineTo(center.x(), center.y() - rise * 0.9);
            path.lineTo(center.x() + half, center.y() + rise * 0.7);
        }
        else
        {
            path.moveTo(center.x() - half, center.y() - rise * 0.7);
            path.lineTo(center.x(), center.y() + rise * 0.9);
            path.lineTo(center.x() + half, center.y() - rise * 0.7);
        }

        painter->save();
        painter->setRenderHint(QPainter::Antialiasing, true);
        painter->setPen(QPen(ink, 1.4, Qt::SolidLine, Qt::RoundCap,
                             Qt::RoundJoin));
        painter->setBrush(Qt::NoBrush);
        painter->drawPath(path);
        painter->restore();
    }
};

// ---------------------------------------------------------------------------
// The stylesheet. Derived from the live palette, so light and dark themes
// both come out right and no colour in it is a constant.
// ---------------------------------------------------------------------------

QString Hairline(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::Line(palette));
}

QString HoverFill(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::Blend(
        palette.color(QPalette::Active, QPalette::Base),
        palette.color(QPalette::Active, QPalette::Text), 0.06));
}

QString PressedFill(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::Blend(
        palette.color(QPalette::Active, QPalette::Base),
        palette.color(QPalette::Active, QPalette::Text), 0.11));
}

QString MenuSelectedFill(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::SelectionFill(palette, true));
}

QString MutedSheet(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::Muted(palette));
}

QString AccentSheet(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::Accent(palette));
}

QString FocusSheet(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::FocusLine(palette));
}

QString AccentTextSheet(const QPalette &palette)
{
    return DetailStyle::Rgba(DetailStyle::SelectionText(
        palette, DetailStyle::SelectionFill(palette, true)));
}

QString BuildStyleSheet(const QPalette &palette)
{
    const QString line = Hairline(palette);
    const QString muted = MutedSheet(palette);
    const QString accent = AccentSheet(palette);
    const QString accentText = AccentTextSheet(palette);
    const QString hover = HoverFill(palette);
    const QString pressed = PressedFill(palette);
    const QString menuSelected = MenuSelectedFill(palette);

    QString css;
    css += QStringLiteral(
        // Slim, quiet scrollbars: a thumb only, no groove, no arrows.
        "QScrollBar:vertical { background: transparent; width: 11px; margin: 2px; }"
        "QScrollBar::handle:vertical { background: %LINE%; border-radius: 3px; min-height: 28px; margin: 1px 3px; }"
        "QScrollBar::handle:vertical:hover { background: %MUTED%; }"
        "QScrollBar::add-line:vertical, QScrollBar::sub-line:vertical { height: 0; }"
        "QScrollBar::add-page:vertical, QScrollBar::sub-page:vertical { background: transparent; }"
        "QScrollBar:horizontal { background: transparent; height: 11px; margin: 2px; }"
        "QScrollBar::handle:horizontal { background: %LINE%; border-radius: 3px; min-width: 28px; margin: 3px 1px; }"
        "QScrollBar::handle:horizontal:hover { background: %MUTED%; }"
        "QScrollBar::add-line:horizontal, QScrollBar::sub-line:horizontal { width: 0; }"
        "QScrollBar::add-page:horizontal, QScrollBar::sub-page:horizontal { background: transparent; }"

        // Document-mode tabs: text and a thin accent underline, no card. The
        // underline colour is the theme-checked FocusLine, not the raw
        // accent: on a dark GTK base the accent is below 3:1.
        "QTabWidget::pane { border: none; border-top: 1px solid %LINE%; top: -1px; }"
        "QTabBar { qproperty-drawBase: 0; }"
        "QTabBar::tab { background: transparent; color: %MUTED%; padding: 5px 12px 4px; margin-right: 2px; border: none; border-bottom: 2px solid transparent; }"
        "QTabBar::tab:hover { color: %ACCENT_TEXT%; }"
        "QTabBar::tab:selected { color: %TEXT%; border-bottom: 2px solid %FOCUS%; }"

        // Group boxes and data surfaces share one card frame: hairline,
        // rounded 6 px, transparent window colour for groups and the pane's
        // own base for reading surfaces. A page therefore has one frame
        // vocabulary, whether the group holds controls or records.
        "QGroupBox { border: 1px solid %LINE%; border-radius: 6px; margin-top: 8px; padding: 10px 6px 4px 6px; background: transparent; font-weight: 600; }"
        "QGroupBox::title { subcontrol-origin: margin; subcontrol-position: top left; left: 8px; padding: 0 4px; color: %MUTED%; background: transparent; }"
        "ObjectDetails { border: 1px solid %LINE%; border-radius: 6px; background: %BASE%; }"
        "QTableView, QTreeView, QListView, QTextBrowser, QPlainTextEdit, QTextEdit { border: 1px solid %LINE%; border-radius: 6px; background: %BASE%; }"
        "QComboBox QAbstractItemView { border: none; border-radius: 0; background: %BASE%; }"

        // Inputs: hairline, rounded, focus ring that clears 3:1 on both
        // themes (FocusLine, not the raw accent).
        "QLineEdit, QSpinBox, QDoubleSpinBox, QComboBox { border: 1px solid %LINE%; border-radius: 4px; padding: 2px 6px; background: %BASE%; selection-background-color: %ACCENT%; selection-color: %ACCENT_TEXT%; }"
        "QPlainTextEdit, QTextEdit { padding: 4px 6px; selection-background-color: %ACCENT%; selection-color: %ACCENT_TEXT%; }"
        "QLineEdit:focus, QPlainTextEdit:focus, QTextEdit:focus, QSpinBox:focus, QDoubleSpinBox:focus, QComboBox:focus { border-color: %FOCUS%; }"

        // No QSpinBox::up-button/down-button rules here on purpose: styling
        // that subcontrol without redeclaring its position/size resets the
        // stepper geometry and the buttons vanish. The arrows themselves are
        // painted by the proxy style (ink from the palette), which also
        // brightens them on hover, so a QSS hover fill would add nothing.

        // Buttons: quiet rectangles; the default button gets the accent.
        "QPushButton { background: %BUTTON%; border: 1px solid %LINE%; border-radius: 4px; padding: 3px 12px; }"
        "QPushButton:hover { background: %HOVER%; }"
        "QPushButton:pressed { background: %PRESSED%; }"
        "QPushButton:default { border-color: %ACCENT%; color: %ACCENT_TEXT%; font-weight: 600; }"
        "QPushButton:disabled { color: %MUTED%; }"
        "QToolButton { background: transparent; border: none; border-radius: 4px; padding: 3px; }"
        "QToolButton:hover { background: %HOVER%; }"
        "QToolButton:pressed { background: %PRESSED%; }"

        // Menus: padding and a soft selection instead of the platform bar.
        "QMenu { border: 1px solid %LINE%; padding: 4px; background: %BASE%; }"
        "QMenu::item { padding: 4px 20px 4px 8px; border-radius: 4px; background: transparent; }"
        "QMenu::item:selected { background: %MENU_SELECT%; color: %ACCENT_TEXT%; }"
        "QMenu::separator { height: 1px; background: %LINE%; margin: 4px 6px; }"
        "QMenuBar { background: transparent; }"
        "QMenuBar::item { padding: 3px 8px; background: transparent; border-radius: 4px; }"
        "QMenuBar::item:selected { background: %HOVER%; }"

        // Headers of plain tables (query view styles its own).
        "QHeaderView::section { background: transparent; color: %MUTED%; border: none; border-bottom: 1px solid %LINE%; padding: 3px 6px; }"

        // Chrome.
        "QStatusBar { border-top: 1px solid %LINE%; }"
        "QStatusBar::item { border: none; }"
        "QDockWidget::title { padding: 4px 6px; color: %TEXT%; background: transparent; }"
        "QToolTip { background: %BASE%; color: %TEXT%; border: 1px solid %LINE%; padding: 3px 6px; }"
        "QSplitter::handle { background: transparent; }"
        // No QTreeView::branch rule here: a branch rule without an image
        // makes Qt's stylesheet style drop PE_IndicatorBranch altogether and
        // the expander badges disappear (the chevron is drawn by the style).
        "QListView { background: %BASE%; }"
    )
        .replace(QStringLiteral("%LINE%"), line)
        .replace(QStringLiteral("%MUTED%"), muted)
        .replace(QStringLiteral("%ACCENT%"), accent)
        .replace(QStringLiteral("%FOCUS%"), FocusSheet(palette))
        .replace(QStringLiteral("%ACCENT_TEXT%"), accentText)
        .replace(QStringLiteral("%TEXT%"),
                 DetailStyle::Rgba(palette.color(QPalette::Active, QPalette::Text)))
        .replace(QStringLiteral("%BASE%"),
                 DetailStyle::Rgba(palette.color(QPalette::Active, QPalette::Base)))
        .replace(QStringLiteral("%BUTTON%"),
                 DetailStyle::Rgba(DetailStyle::Blend(
                     palette.color(QPalette::Active, QPalette::Base),
                     palette.color(QPalette::Active, QPalette::Text), 0.03)))
        .replace(QStringLiteral("%HOVER%"), hover)
        .replace(QStringLiteral("%PRESSED%"), pressed)
        .replace(QStringLiteral("%MENU_SELECT%"), menuSelected);

    return css;
}

// Rebuilds the stylesheet whenever the application palette changes (macOS
// dark-mode auto switch), so the derived colours follow the theme instead of
// freezing at whatever was active at startup.
//
// setStyleSheet() itself emits ApplicationPaletteChange while it repolishes
// every widget. Reacting to those events unconditionally reapplies the same
// stylesheet several times during the first show, and each pass costs a
// re-polish of the whole window. Track what was last applied and skip events
// that carry the same palette.
bool g_applyingStyleSheet = false;
QPalette g_lastAppliedPalette;
bool g_haveAppliedPalette = false;

void ApplyStyleSheet()
{
    if (g_applyingStyleSheet)
        return;

    g_applyingStyleSheet = true;
    const QPalette palette = qApp->palette();
    g_lastAppliedPalette = palette;
    g_haveAppliedPalette = true;
    qApp->setStyleSheet(BuildStyleSheet(palette));
    g_applyingStyleSheet = false;
}

class PaletteWatcher : public QObject
{
public:
    using QObject::QObject;

    bool eventFilter(QObject *watched, QEvent *event) override
    {
        if (event->type() == QEvent::ApplicationPaletteChange
            && !g_applyingStyleSheet)
        {
            const QPalette palette = qApp->palette();
            if (!g_haveAppliedPalette || palette != g_lastAppliedPalette)
                ApplyStyleSheet();
        }
        return QObject::eventFilter(watched, event);
    }

    static void Apply()
    {
        ApplyStyleSheet();
    }
};

}  // namespace

void StyleSectionHeader(QLabel *label)
{
    if (!label)
        return;
    QFont font = label->font();
    if (font.pointSizeF() > 0)
        font.setPointSizeF(qMax(7.5, font.pointSizeF() - 0.5));
    font.setWeight(QFont::DemiBold);
    label->setFont(font);
    label->setStyleSheet(
        QStringLiteral("color: %1;")
            .arg(DetailStyle::Rgba(DetailStyle::Muted(label->palette()))));
}

void Install(QApplication &app)
{
    // Fusion, then our proxy over it. Fusion is the one style that renders
    // identically everywhere, which is what makes the custom painting
    // predictable and the screenshots comparable across platforms.
    app.setStyle(new SnmpBStyle(QStringLiteral("Fusion")));

    PaletteWatcher::Apply();
    app.installEventFilter(new PaletteWatcher);
}

}  // namespace AppStyle
