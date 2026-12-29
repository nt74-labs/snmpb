// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "uimetrics.h"

#include <QApplication>
#include <QAbstractItemModel>
#include <QDialog>
#include <QEvent>
#include <QFont>
#include <QFontMetrics>
#include <QHeaderView>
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
constexpr int kPageMargin = 12;
constexpr int kPageSpacing = 8;
constexpr int kControlSpacing = 6;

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

int ColumnWidth(const QHeaderView *header, int section, const QString &sample)
{
    if (!header || !header->model() || (section < 0) ||
        (section >= header->count()))
        return 0;

    const QString label =
        header->model()->headerData(section, header->orientation()).toString();

    const QFontMetrics metrics(header->font());
    const int text = qMax(metrics.horizontalAdvance(label),
                          metrics.horizontalAdvance(sample));

    // A text cell has 4 px of frame margin on each side; the sort indicator
    // needs its own gutter, and a sorted column without it clips its header.
    return text + 24;
}

void SizeColumns(QHeaderView *header, const QStringList &samples,
                 int elasticSection, int minimum)
{
    if (!header || (header->count() == 0))
        return;

    header->setMinimumSectionSize(minimum);
    // The elastic section is the one that absorbs spare width. Leaving the last
    // section stretching as well would fight it for the same pixels.
    header->setStretchLastSection(false);

    for (int section = 0; section < header->count(); ++section)
    {
        if (section == elasticSection)
        {
            header->setSectionResizeMode(section, QHeaderView::Stretch);
            continue;
        }

        header->setSectionResizeMode(section, QHeaderView::Interactive);
        header->resizeSection(
            section, qMax(minimum,
                          ColumnWidth(header, section,
                                      section < samples.size()
                                          ? samples.at(section)
                                          : QString())));
    }
}

int ControlHeight()
{
    return g_control_height;
}

int DialogMargin()
{
    return kDialogMargin;
}

int DialogSpacing()
{
    return kDialogSpacing;
}

int PageMargin()
{
    return kPageMargin;
}

int PageSpacing()
{
    return kPageSpacing;
}

int ControlSpacing()
{
    return kControlSpacing;
}

void ApplyPageLayout(QLayout *layout)
{
    if (!layout)
        return;
    layout->setContentsMargins(kPageMargin, kPageMargin,
                               kPageMargin, kPageMargin);
    layout->setSpacing(kPageSpacing);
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
