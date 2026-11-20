// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "querydetail.h"

#include <QCheckBox>
#include <QClipboard>
#include <QDialogButtonBox>
#include <QFontDatabase>
#include <QFormLayout>
#include <QGuiApplication>
#include <QHBoxLayout>
#include <QLabel>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QVBoxLayout>

namespace {

// Readable hex dump: offset, sixteen bytes, ASCII column. The classic format
// every packet analyser and hex editor uses, because it is the one operators
// already know how to read.
QString HexDump(const QByteArray &bytes)
{
    QString out;
    const int size = bytes.size();

    for (int offset = 0; offset < size; offset += 16)
    {
        const int count = qMin(16, size - offset);

        QString hex;
        QString ascii;

        for (int i = 0; i < 16; ++i)
        {
            if (i < count)
            {
                const unsigned char byte =
                    static_cast<unsigned char>(bytes.at(offset + i));
                hex += QStringLiteral("%1 ").arg(byte, 2, 16, QLatin1Char('0'));
                ascii += (byte >= 0x20 && byte < 0x7f)
                             ? QChar(byte)
                             : QLatin1Char('.');
            }
            else
            {
                hex += QStringLiteral("   ");
            }

            // The usual gap between the two groups of eight.
            if (i == 7)
                hex += QLatin1Char(' ');
        }

        out += QStringLiteral("%1  %2 |%3|\n")
                   .arg(offset, 8, 16, QLatin1Char('0'))
                   .arg(hex)
                   .arg(ascii);
    }

    return out;
}

} // namespace

QueryDetailDialog::QueryDetailDialog(QWidget *parent)
    : QDialog(parent)
{
    // A tool window, not a document: it stays above its main window on
    // platforms that distinguish the two, and it never becomes the
    // application's last window.
    setWindowFlag(Qt::Window, true);
    setWindowModality(Qt::NonModal);
    setSizeGripEnabled(true);
    resize(720, 480);

    const QFont fixed = QFontDatabase::systemFont(QFontDatabase::FixedFont);

    m_name = new QLabel(this);
    m_oid = new QLabel(this);
    m_type = new QLabel(this);

    for (QLabel *label : {m_name, m_oid, m_type})
    {
        label->setTextFormat(Qt::PlainText);
        label->setTextInteractionFlags(Qt::TextSelectableByMouse);
        label->setWordWrap(true);
    }

    m_oid->setFont(fixed);

    m_status = new QLabel(this);
    m_status->setTextFormat(Qt::PlainText);
    m_status->setTextInteractionFlags(Qt::TextSelectableByMouse);
    m_status->setWordWrap(true);

    auto *form = new QFormLayout;
    form->setFieldGrowthPolicy(QFormLayout::AllNonFixedFieldsGrow);
    form->addRow(tr("Object"), m_name);
    form->addRow(tr("OID"), m_oid);
    form->addRow(tr("Type"), m_type);
    form->addRow(tr("Status"), m_status);

    m_value = new QPlainTextEdit(this);
    m_value->setReadOnly(true);
    m_value->setFont(fixed);
    m_value->setLineWrapMode(QPlainTextEdit::WidgetWidth);
    m_value->setAccessibleName(tr("Value"));

    m_hex = new QCheckBox(tr("Show as hexadecimal"), this);
    m_hex->setToolTip(tr("Show the raw bytes of an octet string instead of its "
                         "rendered text"));
    m_hex->setEnabled(false);

    m_size = new QLabel(this);
    QFont small = font();
    if (small.pointSizeF() > 0)
        small.setPointSizeF(small.pointSizeF() * 0.9);
    m_size->setFont(small);

    auto *valueHeader = new QHBoxLayout;
    valueHeader->setContentsMargins(0, 0, 0, 0);
    valueHeader->addWidget(new QLabel(tr("Value"), this));
    valueHeader->addStretch(1);
    valueHeader->addWidget(m_size);
    valueHeader->addWidget(m_hex);

    m_get = new QPushButton(tr("Get"), this);
    m_get_next = new QPushButton(tr("Get Next"), this);
    m_walk = new QPushButton(tr("Walk Subtree"), this);
    m_table = new QPushButton(tr("Table View"), this);
    m_set = new QPushButton(tr("Set…"), this);

    m_get->setToolTip(tr("Read this exact instance again (GET)"));
    m_get_next->setToolTip(tr("Read the next instance in the tree (GETNEXT)"));
    m_walk->setToolTip(tr("Walk every instance at or below this OID"));
    m_table->setToolTip(tr("Open the MIB table this object belongs to"));
    m_set->setToolTip(tr("Open the type-aware value editor and send a SET"));

    auto *copy_value = new QPushButton(tr("Copy Value"), this);
    auto *copy_row = new QPushButton(tr("Copy Row"), this);
    auto *close = new QPushButton(tr("Close"), this);
    close->setDefault(true);

    auto *operations = new QHBoxLayout;
    operations->setContentsMargins(0, 0, 0, 0);
    operations->addWidget(m_get);
    operations->addWidget(m_get_next);
    operations->addWidget(m_walk);
    operations->addWidget(m_table);
    operations->addWidget(m_set);
    operations->addStretch(1);
    operations->addWidget(copy_value);
    operations->addWidget(copy_row);
    operations->addWidget(close);

    auto *layout = new QVBoxLayout(this);
    layout->addLayout(form);
    layout->addLayout(valueHeader);
    layout->addWidget(m_value, 1);
    layout->addLayout(operations);

    connect(m_hex, &QCheckBox::toggled, this, &QueryDetailDialog::hexToggled);
    connect(copy_value, &QPushButton::clicked, this, &QueryDetailDialog::copyValue);
    connect(copy_row, &QPushButton::clicked, this, &QueryDetailDialog::copyRow);
    connect(close, &QPushButton::clicked, this, &QDialog::close);

    // Each operation closes the window first: GET/WALK are asynchronous, but
    // SET opens a modal value editor, and emitting it before closing would
    // leave this window on screen behind that editor.
    connect(m_get, &QPushButton::clicked, this, [this]() {
        const QString oid = m_entry.oid;
        QDialog::close();
        emit getRequested(oid);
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
        QDialog::close();
        emit setValueRequested(oid, syntax, value);
    });
}

void QueryDetailDialog::showEntry(const QueryResultEntry &entry)
{
    m_entry = entry;
    m_hasRaw = !entry.raw.isEmpty();

    m_name->setText(entry.name.isEmpty() ? tr("(no MIB name — module not loaded)")
                                         : entry.name);
    m_oid->setText(entry.oid);
    m_type->setText(entry.type);

    const bool error = entry.isError();
    m_status->setText(error ? entry.status : tr("OK"));
    m_status->setStyleSheet(
        error ? QStringLiteral("color: %1")
                    .arg((palette().color(QPalette::Base).lightness() < 128)
                             ? QStringLiteral("#ff8a80")
                             : QStringLiteral("#a40022"))
              : QString());

    // A new row starts in the rendered form. Remembering the hex toggle would
    // show the next row in a mode the user did not choose for it.
    m_hex->blockSignals(true);
    m_hex->setChecked(false);
    m_hex->blockSignals(false);
    m_hex->setEnabled(m_hasRaw);

    m_value->setPlainText(displayedValue());

    if (m_hasRaw)
        m_size->setText(tr("%1 byte(s)").arg(entry.raw.size()));
    else if (entry.value.isEmpty())
        m_size->setText(QString());
    else
        m_size->setText(tr("%1 character(s)").arg(entry.value.size()));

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

    show();
    raise();
    activateWindow();
}

QString QueryDetailDialog::displayedValue() const
{
    if (m_hex->isChecked() && m_hasRaw)
        return HexDump(m_entry.raw);

    return m_entry.value;
}

void QueryDetailDialog::hexToggled(bool)
{
    m_value->setPlainText(displayedValue());
}

void QueryDetailDialog::copyValue()
{
    QGuiApplication::clipboard()->setText(m_value->toPlainText());
}

void QueryDetailDialog::copyRow()
{
    // Same tab-separated shape the results table copies, so a paste into a
    // spreadsheet lands in the same columns.
    QStringList cells;
    cells << m_entry.name << m_entry.oid << m_entry.type << m_entry.value
          << m_entry.status;

    QString text = cells.join(QLatin1Char('\t'));
    text.replace(QLatin1Char('\r'), QLatin1Char(' '));
    text.replace(QLatin1Char('\n'), QLatin1Char(' '));

    QGuiApplication::clipboard()->setText(text);
}
