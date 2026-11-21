// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "objectdetails.h"

#include <QClipboard>
#include <QFontDatabase>
#include <QFrame>
#include <QHBoxLayout>
#include <QGridLayout>
#include <QGuiApplication>
#include <QLabel>
#include <QScrollArea>
#include <QTimer>
#include <QToolButton>
#include <QVBoxLayout>

namespace
{

// Blend two colours; `t` is how much of `b` ends up in the result.
QColor Mix(const QColor &a, const QColor &b, qreal t)
{
    return QColor(qRound(a.red() + (b.red() - a.red()) * t),
                  qRound(a.green() + (b.green() - a.green()) * t),
                  qRound(a.blue() + (b.blue() - a.blue()) * t));
}

QString Rgba(const QColor &color)
{
    return QStringLiteral("rgba(%1,%2,%3,%4)")
        .arg(color.red())
        .arg(color.green())
        .arg(color.blue())
        .arg(QString::number(color.alphaF(), 'f', 3));
}

// A field label: small, muted, with a little tracking. The tracking is what
// makes an uppercase label read as a label rather than as shouting.
QFont LabelFont(const QFont &base)
{
    QFont font = base;
    if (font.pointSizeF() > 0)
        font.setPointSizeF(qMax(7.5, font.pointSizeF() - 1.0));
    font.setWeight(QFont::DemiBold);
    font.setLetterSpacing(QFont::AbsoluteSpacing, 0.4);
    return font;
}

const QString kEmDash = QString::fromUtf8("—");

}  // namespace

ObjectDetails::ObjectDetails(QWidget *parent)
    : QWidget(parent)
{
    const QColor text = palette().color(QPalette::Active, QPalette::Text);
    const QColor base = palette().color(QPalette::Active, QPalette::Base);
    const QColor accent = palette().color(QPalette::Active, QPalette::Highlight);
    const QColor muted = Mix(text, base, 0.45);

    setObjectName(QStringLiteral("ObjectDetails"));
    setAutoFillBackground(false);

    auto *root = new QVBoxLayout(this);
    root->setContentsMargins(10, 8, 10, 8);
    root->setSpacing(6);

    // --- header -----------------------------------------------------------

    m_name = new QLabel(this);
    m_name->setTextFormat(Qt::PlainText);
    m_name->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_name->setWordWrap(true);

    QFont nameFont = font();
    if (nameFont.pointSizeF() > 0)
        nameFont.setPointSizeF(nameFont.pointSizeF() + 1.5);
    nameFont.setWeight(QFont::DemiBold);
    m_name->setFont(nameFont);

    m_copyOid = new QToolButton(this);
    m_copyOid->setText(tr("Copy OID"));
    m_copyOid->setToolTip(tr("Copy the numeric object identifier to the clipboard"));
    m_copyOid->setAutoRaise(true);
    m_copyOid->setCursor(Qt::PointingHandCursor);
    m_copyOid->setFocusPolicy(Qt::StrongFocus);
    connect(m_copyOid, &QToolButton::clicked, this, [this]()
    {
        if (!m_details.valid)
            return;

        QGuiApplication::clipboard()->setText(m_details.oid);
        m_copyOid->setText(tr("Copied"));
        QTimer::singleShot(1200, m_copyOid, [this]()
        {
            m_copyOid->setText(tr("Copy OID"));
        });
    });

    auto *header = new QHBoxLayout;
    header->setContentsMargins(0, 0, 0, 0);
    header->setSpacing(6);
    header->addWidget(m_name, 1);
    header->addWidget(m_copyOid, 0, Qt::AlignTop);
    root->addLayout(header);

    m_kind = new QLabel(this);
    m_kind->setTextFormat(Qt::PlainText);

    m_accessPill = new QLabel(this);
    m_statusPill = new QLabel(this);
    for (QLabel *pill : {m_accessPill, m_statusPill})
    {
        pill->setTextFormat(Qt::PlainText);
        pill->setVisible(false);
    }

    auto *meta = new QHBoxLayout;
    meta->setContentsMargins(0, 0, 0, 0);
    meta->setSpacing(6);
    meta->addWidget(m_kind);
    meta->addWidget(m_accessPill);
    meta->addWidget(m_statusPill);
    meta->addStretch(1);
    root->addLayout(meta);

    auto *rule = new QFrame(this);
    rule->setFrameShape(QFrame::HLine);
    rule->setFrameShadow(QFrame::Plain);
    rule->setStyleSheet(QStringLiteral("color: %1;").arg(Rgba(Mix(text, base, 0.75))));
    root->addWidget(rule);

    // --- the definition list ---------------------------------------------

    m_scroll = new QScrollArea(this);
    m_scroll->setFrameShape(QFrame::NoFrame);
    m_scroll->setWidgetResizable(true);
    m_scroll->setHorizontalScrollBarPolicy(Qt::ScrollBarAlwaysOff);

    m_content = new QWidget(m_scroll);
    auto *contentLayout = new QVBoxLayout(m_content);
    contentLayout->setContentsMargins(0, 2, 0, 2);
    contentLayout->setSpacing(6);

    auto *grid = new QGridLayout;
    grid->setContentsMargins(0, 0, 0, 0);
    grid->setHorizontalSpacing(10);
    grid->setVerticalSpacing(2);
    grid->setColumnStretch(1, 1);
    contentLayout->addLayout(grid);

    int row = 0;
    m_oid = AddRow(grid, row++, tr("OID"), /*monospace=*/true);
    m_module = AddRow(grid, row++, tr("MIB"));
    m_syntax = AddRow(grid, row++, tr("Syntax"));
    m_units = AddRow(grid, row++, tr("Units"));
    m_access = AddRow(grid, row++, tr("Access"));
    m_status = AddRow(grid, row++, tr("Status"));
    m_defVal = AddRow(grid, row++, tr("DefVal"), /*monospace=*/true);
    m_indexes = AddRow(grid, row++, tr("Indexes"));
    m_values = AddRow(grid, row++, tr("Values"));

    // The prose gets its own heading and the full width: it is the part people
    // actually read, and it used to be the part squeezed into a table cell.
    m_descriptionLabel = new QLabel(this);
    m_descriptionLabel->setText(tr("Description"));
    m_descriptionLabel->setFont(LabelFont(font()));
    m_descriptionLabel->setStyleSheet(QStringLiteral("color: %1;").arg(Rgba(muted)));

    m_description = new QLabel(m_content);
    m_description->setTextFormat(Qt::PlainText);
    m_description->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_description->setWordWrap(true);
    m_description->setAlignment(Qt::AlignTop | Qt::AlignLeft);

    // A REFERENCE is a pointer into an RFC, so it is prose too, just shorter.
    m_reference = AddRow(grid, row++, tr("Reference"));

    // The prose sits below the definition list rather than in its second
    // column: a grid cell sized by its neighbours wraps a paragraph to the
    // width of a label, which is how the 2.0 pane managed to make a 500-pixel
    // window show a ten-line description.
    contentLayout->addWidget(m_descriptionLabel);
    contentLayout->addWidget(m_description);
    contentLayout->addStretch(1);

    m_scroll->setWidget(m_content);
    root->addWidget(m_scroll, 1);

    // --- empty state ------------------------------------------------------

    m_empty = new QLabel(this);
    m_empty->setText(tr("Select an object in the MIB tree."));
    m_empty->setWordWrap(true);
    m_empty->setAlignment(Qt::AlignCenter);
    m_empty->setStyleSheet(QStringLiteral("color: %1;").arg(Rgba(muted)));
    root->addWidget(m_empty, 1);

    // Two facts drive the pills' colour, so they are computed once per update
    // rather than on every keystroke of a selection.
    m_accent = accent;
    m_muted = muted;
    m_warning = QColor(0xc0, 0x4a, 0x2b);

    Clear();
}

ObjectDetails::Row ObjectDetails::AddRow(QGridLayout *grid, int row,
                                         const QString &title, bool monospace)
{
    Row entry;

    entry.label = new QLabel(m_content);
    entry.label->setText(title.toUpper());
    entry.label->setFont(LabelFont(font()));
    entry.label->setStyleSheet(QStringLiteral("color: %1;").arg(Rgba(m_muted)));
    entry.label->setAlignment(Qt::AlignLeft | Qt::AlignTop);

    entry.value = new QLabel(m_content);
    entry.value->setTextFormat(Qt::PlainText);
    entry.value->setTextInteractionFlags(Qt::TextSelectableByMouse);
    entry.value->setWordWrap(true);

    if (monospace)
    {
        QFont fixed = QFontDatabase::systemFont(QFontDatabase::FixedFont);
        if (fixed.pointSizeF() > 0 && font().pointSizeF() > 0)
            fixed.setPointSizeF(qMax(8.0, font().pointSizeF() - 0.5));
        entry.value->setFont(fixed);
    }

    grid->addWidget(entry.label, row, 0, Qt::AlignTop | Qt::AlignLeft);
    grid->addWidget(entry.value, row, 1);

    // The label column is as narrow as its widest word; the value column takes
    // whatever is left.
    entry.label->setMinimumWidth(entry.label->fontMetrics().horizontalAdvance(
                                    QStringLiteral("Description")) + 2);

    return entry;
}

void ObjectDetails::SetRow(const Row &row, const QString &text)
{
    const QString shown = text.isEmpty() ? kEmDash : text;
    row.value->setText(shown);

    if (text.isEmpty())
        row.value->setStyleSheet(QStringLiteral("color: %1;").arg(Rgba(m_muted)));
    else
        row.value->setStyleSheet(QString());
}

void ObjectDetails::SetRowVisible(const Row &row, bool visible)
{
    row.label->setVisible(visible);
    row.value->setVisible(visible);
}

void ObjectDetails::UpdatePills()
{
    const QColor text = palette().color(QPalette::Active, QPalette::Text);
    const QColor base = palette().color(QPalette::Active, QPalette::Base);

    const QColor accentText = Mix(m_accent, text, 0.35);
    const QColor accentFill = m_accent;
    QColor fill = accentFill;
    fill.setAlpha(38);

    const QString pillStyle =
        QStringLiteral("QLabel { color: %1; background: %2; border-radius: 9px;"
                       " padding: 1px 8px; }")
            .arg(Rgba(accentText), Rgba(fill));

    const QString plainStyle =
        QStringLiteral("QLabel { color: %1; background: %2; border-radius: 9px;"
                       " padding: 1px 8px; }")
            .arg(Rgba(m_muted), Rgba(Mix(base, text, 0.06)));

    // Access: the word from the MIB, highlighted only when it means "writable",
    // because that is the only value that changes what the user may do next.
    if (m_details.access.isEmpty())
    {
        m_accessPill->setVisible(false);
    }
    else
    {
        m_accessPill->setVisible(true);
        m_accessPill->setText(m_details.access);
        m_accessPill->setStyleSheet(m_details.writable ? pillStyle : plainStyle);
    }

    if (m_details.deprecated || m_details.obsolete)
    {
        QColor warningFill = m_warning;
        warningFill.setAlpha(30);

        m_statusPill->setVisible(true);
        m_statusPill->setText(m_details.status);
        m_statusPill->setStyleSheet(
            QStringLiteral("QLabel { color: %1; background: %2; border-radius: 9px;"
                           " padding: 1px 8px; }")
                .arg(Rgba(m_warning), Rgba(warningFill)));
    }
    else
    {
        m_statusPill->setVisible(false);
    }
}

void ObjectDetails::SetDetails(const MibObjectDetails &details)
{
    m_details = details;

    if (!details.valid)
    {
        Clear();
        return;
    }

    m_empty->setVisible(false);
    m_scroll->setVisible(true);
    m_name->setVisible(true);
    m_kind->setVisible(true);
    m_copyOid->setVisible(true);

    m_name->setText(details.name.isEmpty() ? tr("(unnamed node)") : details.name);

    QString kind = details.kind;
    if (!details.smiType.isEmpty())
        kind = kind.isEmpty() ? details.smiType
                              : QStringLiteral("%1 · %2").arg(kind, details.smiType);

    m_kind->setText(kind);
    m_kind->setStyleSheet(QStringLiteral("color: %1;").arg(Rgba(m_muted)));

    SetRow(m_oid, details.oid);
    SetRow(m_module, details.module);
    SetRow(m_syntax, details.syntax);
    SetRow(m_units, details.units);
    SetRow(m_access, details.access);
    SetRow(m_status, details.status);
    SetRow(m_defVal, details.defVal);
    SetRow(m_indexes, details.indexes);
    SetRow(m_values, details.values);
    SetRow(m_reference, details.reference);

    // A namespace node ("products", "enterprises") has no OBJECT-TYPE clauses
    // at all: five em dashes would say "missing data" when the honest answer is
    // "this node is not a variable". Rows that belong to an OBJECT-TYPE are
    // always shown, dash included, so the shape of an object does not change
    // from one selection to the next.
    const bool objectType = details.smiType == QLatin1String("OBJECT-TYPE");

    SetRowVisible(m_syntax, objectType);
    SetRowVisible(m_access, objectType);
    SetRowVisible(m_status, objectType);

    // DEFVAL only when the compiler actually reports one. net-snmp 5.9 parses
    // the clause but keeps it on the syntax node, not on the tree node this
    // app can see (upstream copies it over only since master). Showing a dash
    // for every writable object would say "the MIB defines no default" when
    // the truth is "this compiler cannot tell us".
    SetRowVisible(m_defVal, objectType && !details.defVal.isEmpty());
    SetRowVisible(m_indexes, objectType && (details.indexes.size() > 0 ||
                                            details.kind == QLatin1String("Row")));
    SetRowVisible(m_units, !details.units.isEmpty());
    SetRowVisible(m_values, !details.values.isEmpty());
    SetRowVisible(m_reference, !details.reference.isEmpty());

    if (details.description.isEmpty())
    {
        m_descriptionLabel->setVisible(false);
        m_description->setVisible(false);
    }
    else
    {
        m_descriptionLabel->setVisible(true);
        m_description->setVisible(true);
        m_description->setText(details.description);
    }

    UpdatePills();
}

void ObjectDetails::Clear()
{
    m_details = MibObjectDetails();

    m_name->setVisible(false);
    m_kind->setVisible(false);
    m_copyOid->setVisible(false);
    m_accessPill->setVisible(false);
    m_statusPill->setVisible(false);
    m_scroll->setVisible(false);
    m_empty->setVisible(true);
}
