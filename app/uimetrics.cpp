// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "uimetrics.h"

#include <QApplication>
#include <QDialog>
#include <QEvent>
#include <QFont>
#include <QFontMetrics>
#include <QLayout>
#include <QMessageBox>
#include <QObject>
#include <QProxyStyle>
#include <QPushButton>
#include <QStyle>
#include <QStyleOption>

namespace
{

// WCAG 2.2 SC 2.5.8: a pointer target is at least 24x24 CSS px. 28 is the
// macOS control height and the lowest common desktop value, so it is the floor.
constexpr int kMinimumControlHeight = 28;
constexpr int kDialogMargin = 12;
constexpr int kDialogSpacing = 8;

int g_control_height = kMinimumControlHeight;

// A style that refuses to draw an interactive control shorter than the metrics
// allow. Everything else is the platform style's business, which is why this is
// a proxy rather than a replacement.
class MetricsStyle : public QProxyStyle
{
public:
    explicit MetricsStyle(const QString &key) : QProxyStyle(key) {}

    QSize sizeFromContents(ContentsType type, const QStyleOption *option,
                           const QSize &content, const QWidget *widget) const override
    {
        QSize size = QProxyStyle::sizeFromContents(type, option, content, widget);

        switch (type)
        {
        case CT_PushButton:
        case CT_ComboBox:
        case CT_LineEdit:
        case CT_SpinBox:
        case CT_ToolButton:
            size.setHeight(qMax(size.height(), g_control_height));
            break;

        // Menu rows are read, not pointed at, so they sit one hair under the
        // control height rather than matching it exactly.
        case CT_MenuItem:
            size.setHeight(qMax(size.height(), g_control_height - 2));
            break;

        default:
            break;
        }

        return size;
    }
};

// Applies the dialogue metrics the first time a dialogue is shown, so every
// dialogue gets them without each class having to remember to ask.
class DialogTuner : public QObject
{
public:
    explicit DialogTuner(QApplication &app) : QObject(&app) {}

protected:
    bool eventFilter(QObject *watched, QEvent *event) override
    {
        if (event->type() == QEvent::Show)
        {
            if (auto *dialog = qobject_cast<QDialog *>(watched))
                UiMetrics::TuneDialog(dialog);
        }

        return QObject::eventFilter(watched, event);
    }
};

} // namespace

namespace UiMetrics
{

int ControlHeightFor(const QFont &font)
{
    // Room for the glyphs, the focus ring and the border, never below the
    // WCAG/HIG floor.
    return qMax(kMinimumControlHeight, QFontMetrics(font).height() + 12);
}

int ControlHeight(void)
{
    return g_control_height;
}

int DialogMargin(void)
{
    return kDialogMargin;
}

int DialogSpacing(void)
{
    return kDialogSpacing;
}

void Install(QApplication &app)
{
    g_control_height = ControlHeightFor(app.font());

    // The platform style is kept as the base; only the minimum heights change.
    const QString base = app.style() ? app.style()->objectName() : QString();
    app.setStyle(new MetricsStyle(base));

    new DialogTuner(app);
}

void TuneDialog(QDialog *dialog)
{
    if (!dialog || dialog->property("snmpbDialogMetrics").toBool())
        return;

    dialog->setProperty("snmpbDialogMetrics", true);

    // QMessageBox draws the platform's own message panel and looks wrong with
    // foreign margins.
    if (qobject_cast<QMessageBox *>(dialog))
        return;

    if (QLayout *layout = dialog->layout())
    {
        layout->setContentsMargins(kDialogMargin, kDialogMargin,
                                   kDialogMargin, kDialogMargin);
        layout->setSpacing(kDialogSpacing);
    }

    // A dialogue narrower than this cannot show a form row without clipping
    // either its label or its field.
    dialog->setMinimumWidth(qMax(dialog->minimumWidth(), 320));

    for (QPushButton *button : dialog->findChildren<QPushButton *>())
        button->setMinimumHeight(qMax(button->minimumHeight(), g_control_height));
}

} // namespace UiMetrics
