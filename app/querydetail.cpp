// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "querydetail.h"

#include "detailstyle.h"
#include "hexview.h"
#include "export.h"
#include "syntaxnames.h"
#include "valueformatter.h"
#include "windowpolicy.h"

#include <QApplication>
#include <QCheckBox>
#include <QClipboard>
#include <QFontDatabase>
#include <QFrame>
#include <QGridLayout>
#include <QGuiApplication>
#include <QKeyEvent>
#include <QHBoxLayout>
#include <QContextMenuEvent>
#include <QLabel>
#include <QMenu>
#include <QPushButton>
#include <QScrollArea>
#include <QStackedWidget>
#include <QTextEdit>
#include <QTimer>
#include <QToolButton>
#include <QVBoxLayout>

namespace
{

// "0", "1.2", "10" -- the part of the instance OID that is not the object.
// Empty when the row is the object itself (a notification, for instance).
QString InstanceSuffix(const QueryResultEntry &entry)
{
    if (entry.objectOid.isEmpty() || entry.oid.isEmpty())
        return QString();

    if (!entry.oid.startsWith(entry.objectOid))
        return QString();

    return entry.oid.mid(entry.objectOid.size());
}

}  // namespace

QueryDetailDialog::QueryDetailDialog(QWidget *parent)
    : QDialog(parent)
{
    // A tool window, not a document: it stays above its main window on
    // platforms that distinguish the two, and it never becomes the
    // application's last window.
    // Named for the F1 focus map; a programmatic dialog has no .ui
    // file to set it.
    setObjectName(QStringLiteral("QueryDetailDialog"));
    WindowPolicy::MakeTool(this);
    setSizeGripEnabled(true);
    // Application-level so the stepping keys are caught before whichever
    // child happens to hold keyboard focus; the filter checks that the
    // key is actually headed into this window.
    qApp->installEventFilter(this);
    resize(760, 620);


    const QColor muted = DetailStyle::Muted(palette());

    auto *root = new QVBoxLayout(this);
    root->setContentsMargins(12, 10, 12, 10);
    root->setSpacing(6);

    // --- header -----------------------------------------------------------

    m_name = new QLabel(this);
    m_name->setTextFormat(Qt::PlainText);
    m_name->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_name->setWordWrap(true);
    m_name->setFont(DetailStyle::TitleFont(font()));

    m_copyOid = new QToolButton(this);
    m_copyOid->setText(tr("Copy OID"));
    m_copyOid->setToolTip(tr("Copy the numeric instance OID to the clipboard"));
    m_copyOid->setAutoRaise(true);
    m_copyOid->setCursor(Qt::PointingHandCursor);
    connect(m_copyOid, &QToolButton::clicked, this, [this]() {
        if (m_entry.oid.isEmpty())
            return;

        QGuiApplication::clipboard()->setText(m_entry.oid);
        m_copyOid->setText(tr("Copied"));
        QTimer::singleShot(1200, m_copyOid,
                           [this]() { m_copyOid->setText(tr("Copy OID")); });
    });

    auto *header = new QHBoxLayout;
    header->setContentsMargins(0, 0, 0, 0);
    header->setSpacing(6);
    header->addWidget(m_name, 1);
    header->addWidget(m_copyOid, 0, Qt::AlignTop);
    root->addLayout(header);

    m_kind = new QLabel(this);
    m_kind->setTextFormat(Qt::PlainText);
    m_kind->setStyleSheet(DetailStyle::MutedSheet(palette()));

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
    rule->setStyleSheet(
        QStringLiteral("color: %1;")
            .arg(DetailStyle::Rgba(DetailStyle::Blend(
                DetailStyle::Text(palette()),
                palette().color(QPalette::Base), 0.75))));
    root->addWidget(rule);

    // --- the scrollable body ---------------------------------------------

    auto *scroll = new QScrollArea(this);
    scroll->setFrameShape(QFrame::NoFrame);
    scroll->setWidgetResizable(true);
    scroll->setHorizontalScrollBarPolicy(Qt::ScrollBarAsNeeded);

    auto *content = new QWidget(scroll);
    auto *body = new QVBoxLayout(content);
    body->setContentsMargins(0, 2, 0, 2);
    body->setSpacing(6);

    auto *grid = new QGridLayout;
    grid->setContentsMargins(0, 0, 0, 0);
    grid->setHorizontalSpacing(10);
    grid->setVerticalSpacing(2);
    grid->setColumnStretch(1, 1);
    body->addLayout(grid);

    int row = 0;
    m_oid = AddRow(grid, row++, tr("OID"), /*monospace=*/true);
    m_instance = AddRow(grid, row++, tr("Instance"), /*monospace=*/true);
    m_module = AddRow(grid, row++, tr("MIB"));
    m_otherModules = AddRow(grid, row++, tr("Also defined by"));
    m_syntax = AddRow(grid, row++, tr("Syntax"));
    m_baseType = AddRow(grid, row++, tr("Base type"));
    m_access = AddRow(grid, row++, tr("Access"));
    m_status = AddRow(grid, row++, tr("Status"));
    m_defVal = AddRow(grid, row++, tr("DefVal"), /*monospace=*/true);
    m_indexes = AddRow(grid, row++, tr("Indexes"));
    m_units = AddRow(grid, row++, tr("Units"));
    m_values = AddRow(grid, row++, tr("Values"));
    m_reference = AddRow(grid, row++, tr("Reference"));

    // A row with no MIB behind it is a real answer, not an error: the agent
    // returned an OID this machine cannot name. Say so once, where the MIB
    // clauses would have been.
    m_unresolved = new QLabel(
        tr("This OID is not defined by any loaded MIB module. Load the module "
           "that declares it to see its syntax, access and description."),
        content);
    m_unresolved->setWordWrap(true);
    m_unresolved->setStyleSheet(DetailStyle::MutedSheet(palette()));
    m_unresolved->setVisible(false);
    body->addWidget(m_unresolved);

    // --- value ------------------------------------------------------------

    auto *valueHeading = new QLabel(tr("Value").toUpper(), content);
    valueHeading->setFont(DetailStyle::LabelFont(font()));
    valueHeading->setStyleSheet(DetailStyle::MutedSheet(palette()));
    body->addWidget(valueHeading);

    m_valueMeta = new QLabel(content);
    m_valueMeta->setTextFormat(Qt::PlainText);
    m_valueMeta->setTextInteractionFlags(Qt::TextSelectableByMouse);

    m_hex = new QCheckBox(tr("Show hex"), content);
    m_hex->setToolTip(tr("Show the bytes the agent sent as a hex dump "
                         "instead of the rendered text"));
    m_hex->setEnabled(false);

    auto *valueMetaRow = new QHBoxLayout;
    valueMetaRow->setContentsMargins(0, 0, 0, 0);
    valueMetaRow->setSpacing(8);
    valueMetaRow->addWidget(m_valueMeta, 1);
    valueMetaRow->addWidget(m_hex);
    body->addLayout(valueMetaRow);

    // The value area is a stack: the rendered text on one page, the byte
    // pane on the other. The checkbox flips the page; the pane itself is
    // always the hexadecimal grid, matching the hex dump the text page
    // appends.
    m_valueStack = new QStackedWidget(content);
    m_valueStack->setContentsMargins(0, 0, 0, 0);

    m_value = new QTextEdit(content);
    m_value->setReadOnly(true);
    m_value->setFont(DetailStyle::FixedFont(font(), 0.0));
    m_value->setLineWrapMode(QTextEdit::WidgetWidth);
    m_value->setMinimumHeight(120);
    m_value->setAccessibleName(tr("Value"));
    m_value->setAccessibleDescription(
        tr("The value this agent returned, in the form its syntax defines"));
    m_value->setStyleSheet(
        QStringLiteral("QTextEdit { background: %1; border: 1px solid %2;"
                       " border-radius: 4px; padding: 6px; }")
            .arg(DetailStyle::Rgba(DetailStyle::Blend(
                     palette().color(QPalette::Base),
                     DetailStyle::Text(palette()), 0.035)),
                 DetailStyle::Rgba(DetailStyle::Blend(
                     DetailStyle::Text(palette()),
                     palette().color(QPalette::Base), 0.82))));

    m_hexView = new HexView(content);
    m_hexView->setFont(DetailStyle::FixedFont(font(), 0.0));
    m_hexView->setMinimumHeight(120);

    m_valueStack->addWidget(m_value);
    m_valueStack->addWidget(m_hexView);
    body->addWidget(m_valueStack, 1);

    m_wireType = AddRow(grid, row++, tr("Wire type"));

    // --- prose ------------------------------------------------------------

    m_descriptionLabel = new QLabel(tr("Description").toUpper(), content);
    m_descriptionLabel->setFont(DetailStyle::LabelFont(font()));
    m_descriptionLabel->setStyleSheet(DetailStyle::MutedSheet(palette()));

    m_description = new QLabel(content);
    m_description->setTextFormat(Qt::PlainText);
    m_description->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_description->setWordWrap(true);
    m_description->setAlignment(Qt::AlignTop | Qt::AlignLeft);

    body->addWidget(m_descriptionLabel);
    body->addWidget(m_description);
    body->addStretch(1);

    scroll->setWidget(content);
    root->addWidget(scroll, 1);

    // --- operations -------------------------------------------------------

    m_get = new QPushButton(tr("&Get"), this);
    m_get_next = new QPushButton(tr("Get &Next"), this);
    m_walk = new QPushButton(tr("&Walk Subtree"), this);
    m_table = new QPushButton(tr("&Table View"), this);
    m_set = new QPushButton(tr("S&et…"), this);

    m_get->setToolTip(tr("Read this exact instance again, refreshing its row without leaving the results"));
    m_get_next->setToolTip(tr("Read the next instance in the tree (GETNEXT)"));
    m_walk->setToolTip(tr("Walk every instance at or below this object"));
    m_table->setToolTip(tr("Open the MIB table this object belongs to"));
    m_set->setToolTip(tr("Open the type-aware value editor and send a SET"));

    auto *copy_value = new QPushButton(tr("Copy &Value"), this);
    auto *copy_row = new QPushButton(tr("Copy &Row"), this);
    auto *close = new QPushButton(tr("&Close"), this);
    close->setDefault(true);

    auto *operations = new QHBoxLayout;
    operations->setContentsMargins(0, 0, 0, 0);
    operations->setSpacing(6);
    operations->addWidget(m_get);
    operations->addWidget(m_get_next);
    operations->addWidget(m_walk);
    operations->addWidget(m_table);
    operations->addWidget(m_set);
    operations->addStretch(1);
    operations->addWidget(copy_value);
    operations->addWidget(copy_row);
    operations->addWidget(close);
    root->addLayout(operations);

    connect(m_hex, &QCheckBox::toggled, this, &QueryDetailDialog::hexToggled);
    connect(m_hexView, &HexView::selectionChanged, this,
            &QueryDetailDialog::hexSelectionChanged);
    connect(copy_value, &QPushButton::clicked, this,
            &QueryDetailDialog::copyValue);
    connect(copy_row, &QPushButton::clicked, this,
            &QueryDetailDialog::copyRow);
    connect(close, &QPushButton::clicked, this, &QDialog::close);

    // Get is the one scoped operation: it refreshes the row this window
    // shows, in place, without closing and without clearing the result
    // list (see Agent::RefreshOid). Every other operation below answers a
    // different question, so it closes the window and replaces the
    // results: SET also opens a modal value editor, and emitting it after
    // closing would be too late to matter.
    connect(m_get, &QPushButton::clicked, this, [this]() {
        emit refreshRequested(m_entry.oid);
    });
    connect(m_get_next, &QPushButton::clicked, this, [this]() {
        const QString oid = m_entry.oid;
        QDialog::close();
        emit getNextRequested(oid);
    });
    connect(m_walk, &QPushButton::clicked, this, [this]() {
        // The object, not the instance: walking "sysLocation.0" asks the agent
        // for what comes after it, which is nothing. Walking "sysLocation"
        // returns every instance of it, which is what the button means.
        const QString oid = m_entry.objectOid.isEmpty() ? m_entry.oid
                                                        : m_entry.objectOid;
        QDialog::close();
        emit walkRequested(oid);
    });
    connect(m_table, &QPushButton::clicked, this, [this]() {
        const QString oid = m_entry.tableOid.isEmpty() ? m_entry.oid
                                                       : m_entry.tableOid;
        QDialog::close();
        emit tableRequested(oid);
    });
    connect(m_set, &QPushButton::clicked, this, [this]() {
        const QString oid = m_entry.oid;
        const int syntax = m_entry.syntax;
        const QString value = m_entry.value;
        const bool rawBytes =
            (syntax == SyntaxTags::Octets || syntax == SyntaxTags::Opaque) &&
            !m_entry.raw.isEmpty() && m_entry.raw != value.toUtf8();
        const QString initial =
            rawBytes ? QStringLiteral("0x") +
                           QString::fromLatin1(m_entry.raw.toHex())
                     : value;
        QDialog::close();
        emit setValueRequested(oid, syntax, initial);
    });

    Q_UNUSED(muted);

    setTabOrder(m_copyOid, m_value);
    setTabOrder(m_value, m_hex);
    setTabOrder(m_hex, m_get);
    setTabOrder(m_get, m_get_next);
    setTabOrder(m_get_next, m_walk);
    setTabOrder(m_walk, m_table);
    setTabOrder(m_table, m_set);
    setTabOrder(m_set, copy_value);
    setTabOrder(copy_value, copy_row);
    setTabOrder(copy_row, close);
}

QueryDetailDialog::~QueryDetailDialog()
{
    qApp->removeEventFilter(this);
}

QueryDetailDialog::Row QueryDetailDialog::AddRow(QGridLayout *grid, int row,
                                                 const QString &title,
                                                 bool monospace)
{
    Row entry;

    entry.label = new QLabel(title.toUpper(), grid->parentWidget());
    entry.label->setFont(DetailStyle::LabelFont(font()));
    entry.label->setStyleSheet(DetailStyle::MutedSheet(palette()));
    entry.label->setAlignment(Qt::AlignLeft | Qt::AlignTop);

    entry.value = new QLabel(grid->parentWidget());
    entry.value->setTextFormat(Qt::PlainText);
    entry.value->setTextInteractionFlags(Qt::TextSelectableByMouse);
    entry.value->setWordWrap(true);

    if (monospace)
        entry.value->setFont(DetailStyle::FixedFont(font()));

    grid->addWidget(entry.label, row, 0, Qt::AlignTop | Qt::AlignLeft);
    grid->addWidget(entry.value, row, 1);

    entry.label->setMinimumWidth(entry.label->fontMetrics().horizontalAdvance(
                                    QStringLiteral("Description")) + 2);

    return entry;
}

void QueryDetailDialog::SetRow(const Row &row, const QString &text)
{
    const QString shown = text.isEmpty() ? DetailStyle::EmDash() : text;
    row.value->setText(shown);
    row.value->setStyleSheet(text.isEmpty() ? DetailStyle::FaintSheet(palette())
                                            : QString());
}

void QueryDetailDialog::SetRowVisible(const Row &row, bool visible)
{
    row.label->setVisible(visible);
    row.value->setVisible(visible);
}

void QueryDetailDialog::UpdatePills()
{
    const MibObjectDetails &object = m_entry.object;

    if (object.access.isEmpty())
    {
        m_accessPill->setVisible(false);
    }
    else
    {
        m_accessPill->setVisible(true);
        m_accessPill->setText(object.access);
        DetailStyle::StylePill(m_accessPill,
                               object.writable ? DetailStyle::Pill::Accent
                                               : DetailStyle::Pill::Quiet,
                               palette());
    }

    if (object.deprecated || object.obsolete)
    {
        m_statusPill->setVisible(true);
        m_statusPill->setText(object.status);
        DetailStyle::StylePill(m_statusPill, DetailStyle::Pill::Warning,
                               palette());
    }
    else
    {
        m_statusPill->setVisible(false);
    }
}

void QueryDetailDialog::showEntry(const QueryResultEntry &entry, bool present)
{
    m_entry = entry;
    m_hasRaw = !entry.raw.isEmpty();

    const bool resolved = entry.object.valid;

    m_name->setText(entry.name.isEmpty() ? tr("(no MIB name)")
                                         : entry.name);

    QString kind;
    if (resolved)
    {
        kind = entry.object.kind;
        if (!entry.object.smiType.isEmpty())
            kind = kind.isEmpty()
                       ? entry.object.smiType
                       : QStringLiteral("%1 · %2").arg(kind, entry.object.smiType);
    }
    else
    {
        kind = tr("Unresolved object");
    }
    m_kind->setText(kind);

    // Object half, in the RFC 2578 clause order. A field the MIB does not
    // define is dashed when every OBJECT-TYPE has it, hidden when only some
    // do -- the same rule the details pane follows.
    SetRow(m_oid, entry.oid);
    SetRow(m_instance, InstanceSuffix(entry));
    SetRow(m_module, resolved ? entry.object.ModuleLabel() : QString());
    SetRow(m_otherModules,
           resolved ? entry.object.otherModules.join(QStringLiteral(", "))
                    : QString());
    SetRow(m_syntax, resolved ? entry.object.syntax : QString());
    SetRow(m_baseType, resolved ? entry.object.baseType : QString());
    SetRow(m_access, resolved ? entry.object.access : QString());
    SetRow(m_status, resolved ? entry.object.status : QString());
    SetRow(m_defVal, resolved ? entry.object.defVal : QString());
    SetRow(m_indexes, resolved ? entry.object.indexes : QString());
    SetRow(m_units, resolved ? entry.object.units : QString());
    SetRow(m_values, resolved ? entry.object.values : QString());
    SetRow(m_reference, resolved ? entry.object.reference : QString());

    const bool objectType =
        resolved && entry.object.smiType == QLatin1String("OBJECT-TYPE");

    SetRowVisible(m_module, resolved);
    SetRowVisible(m_otherModules, !entry.object.otherModules.isEmpty());
    SetRowVisible(m_syntax, objectType);
    SetRowVisible(m_baseType, !entry.object.baseType.isEmpty());
    SetRowVisible(m_access, objectType);
    SetRowVisible(m_status, objectType);
    SetRowVisible(m_defVal, objectType && !entry.object.defVal.isEmpty());
    SetRowVisible(m_indexes, objectType && !entry.object.indexes.isEmpty());
    SetRowVisible(m_units, !entry.object.units.isEmpty());
    SetRowVisible(m_values, !entry.object.values.isEmpty());
    SetRowVisible(m_reference, !entry.object.reference.isEmpty());
    SetRowVisible(m_instance, !InstanceSuffix(entry).isEmpty());

    m_indexes.value->setToolTip(
        entry.object.indexesDerived
            ? tr("Derived from the INDEX clause of the row this column belongs to.")
            : QString());

    m_unresolved->setVisible(!resolved);

    // Value half. The wire type is what came off the network; the MIB type
    // above is what the module calls it. Both are useful, so both are shown.
    SetRow(m_wireType, entry.wireType);

    QString meta;
    if (!entry.wireType.isEmpty())
        meta = entry.wireType;

    if (m_hasRaw)
        meta += (meta.isEmpty() ? QString() : QStringLiteral(" · ")) +
                tr("%1 byte(s)").arg(entry.raw.size());
    else if (!entry.value.isEmpty())
        meta += (meta.isEmpty() ? QString() : QStringLiteral(" · ")) +
                tr("%1 character(s)").arg(entry.value.size());

    // The meta line doubles as the byte pane's status strip: what a sheet
    // shows in its name box is here the selection's offset and size.
    m_valueMetaBase = meta;
    m_valueMeta->setText(meta);
    m_valueMeta->setStyleSheet(DetailStyle::MutedSheet(palette()));

    // A new row starts in the rendered form. Remembering the hex toggle would
    // show the next row in a mode the user did not choose for it.
    m_hex->blockSignals(true);
    m_hex->setChecked(false);
    m_hex->blockSignals(false);
    m_hex->setEnabled(m_hasRaw);
    m_hex->setVisible(m_hasRaw);

    UpdateValueDisplay();

    if (resolved && !entry.object.description.isEmpty())
    {
        m_descriptionLabel->setVisible(true);
        m_description->setVisible(true);
        m_description->setText(entry.object.description);
    }
    else
    {
        m_descriptionLabel->setVisible(false);
        m_description->setVisible(false);
    }

    UpdatePills();

    const bool has_oid = !entry.oid.isEmpty();
    m_get->setEnabled(has_oid);
    m_get_next->setEnabled(has_oid);
    m_walk->setEnabled(has_oid);
    m_set->setEnabled(has_oid);

    // Table View is offered only where a table exists. A scalar has none, and
    // a button that always answers "not a table or row entry" is a button that
    // teaches the user not to trust the window.
    m_table->setEnabled(!entry.tableOid.isEmpty());
    m_table->setToolTip(entry.tableOid.isEmpty()
                            ? tr("This object is not part of a MIB table")
                            : tr("Open the table this object belongs to"));

    setWindowTitle(tr("%1 — Variable Binding")
                       .arg(entry.name.isEmpty() ? entry.oid : entry.name));

    // A double click presents the window; a plain row selection while it
    // is already open only refreshes the content, so scanning rows keeps
    // the focus where the user is clicking.
    if (present)
    {
        show();
        raise();
        activateWindow();
    }
}

void QueryDetailDialog::keyPressEvent(QKeyEvent *event)
{
    int delta = 0;
    switch (event->key())
    {
    case Qt::Key_Up:
        delta = -1;
        break;
    case Qt::Key_Down:
        delta = +1;
        break;
    case Qt::Key_Home:
        delta = StepFirst;
        break;
    case Qt::Key_End:
        delta = StepLast;
        break;
    default:
        break;
    }
    if (delta != 0)
    {
        emit stepRequested(delta);
        event->accept();
        return;
    }
    QDialog::keyPressEvent(event);
}


void QueryDetailDialog::contextMenuEvent(QContextMenuEvent *event)
{
    if (m_entry.oid.isEmpty())
    {
        QDialog::contextMenuEvent(event);
        return;
    }

    QMenu menu(this);
    QAction *watch = menu.addAction(tr("Add to Watches"));
    QAction *find = menu.addAction(tr("Find in MIB tree"));

    QAction *chosen = menu.exec(event->globalPos());
    if (chosen == watch)
        emit watchRequested(m_entry.oid);
    else if (chosen == find)
        emit findInTreeRequested(m_entry.objectOid.isEmpty()
                                     ? m_entry.oid : m_entry.objectOid);
}

bool QueryDetailDialog::eventFilter(QObject *watched, QEvent *event)
{
    // Steal only the list-stepping keys, and only while this window is
    // visible and the key is headed for a widget inside it. Everything
    // else passes through untouched.
    if ((event->type() != QEvent::KeyPress) || !isVisible())
        return QDialog::eventFilter(watched, event);
    const QWidget *target = qobject_cast<QWidget *>(watched);
    if (!target || ((target != this) && !isAncestorOf(target)))
        return QDialog::eventFilter(watched, event);
    int delta = 0;
    switch (static_cast<QKeyEvent *>(event)->key())
    {
    case Qt::Key_Up:
        delta = -1;
        break;
    case Qt::Key_Down:
        delta = +1;
        break;
    case Qt::Key_Home:
        delta = StepFirst;
        break;
    case Qt::Key_End:
        delta = StepLast;
        break;
    default:
        return QDialog::eventFilter(watched, event);
    }
    emit stepRequested(delta);
    return true;
}
void QueryDetailDialog::UpdateValueDisplay()
{
    const bool raw = m_hex->isChecked() && m_hasRaw;

    // A byte pane has fixed columns and never reflows; the rendered text
    // keeps the wrap it always had.
    m_value->setLineWrapMode(raw ? QTextEdit::NoWrap : QTextEdit::WidgetWidth);

    if (raw)
    {
        m_hexView->SetBytes(m_entry.raw);
        m_valueStack->setCurrentWidget(m_hexView);
    }
    else
    {
        m_valueMeta->setText(m_valueMetaBase);
        m_value->setPlainText(m_entry.value);
        m_valueStack->setCurrentWidget(m_value);
    }
}

void QueryDetailDialog::hexToggled(bool)
{
    UpdateValueDisplay();
}

void QueryDetailDialog::hexSelectionChanged(int first, int count)
{
    if (count <= 0)
    {
        m_valueMeta->setText(m_valueMetaBase);
        return;
    }

    // A sheet's name box: where the selection starts and how wide it is.
    m_valueMeta->setText(m_valueMetaBase +
                         QStringLiteral(" · ") +
                         tr("%1 byte(s) selected from 0x%2")
                             .arg(count)
                             .arg(first, 4, 16, QLatin1Char('0')));
}

void QueryDetailDialog::copyValue()
{
    // Copy whatever is on screen: the rendered text, or the byte pane's
    // selection in its current mode (hex, ASCII or decimal) -- the whole
    // pane when nothing is selected.
    QGuiApplication::clipboard()->setText(
        m_valueStack->currentWidget() == m_hexView ? m_hexView->SelectedText()
                                                   : m_value->toPlainText());
}

void QueryDetailDialog::copyRow()
{
    // Same tab-separated shape the results table copies, so a paste into a
    // spreadsheet lands in the same columns.
    QStringList cells;
    cells << m_entry.name << m_entry.oid << m_entry.type << m_entry.value
          << m_entry.status;
    for (QString &cell : cells)
        cell = SnmpBExport::guardFormula(cell);

    QString text = cells.join(QLatin1Char('\t'));
    text.replace(QLatin1Char('\r'), QLatin1Char(' '));
    text.replace(QLatin1Char('\n'), QLatin1Char(' '));

    QGuiApplication::clipboard()->setText(text);
}
