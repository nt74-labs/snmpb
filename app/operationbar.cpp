// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "operationbar.h"

#include <QHBoxLayout>
#include <QLabel>
#include <QLineEdit>
#include <QPushButton>
#include <QRegularExpressionValidator>
#include <QShortcut>

OperationBar::OperationBar(QWidget *parent)
    : QWidget(parent)
{
    m_oid = new QLineEdit(this);
    m_oid->setPlaceholderText(tr("1.3.6.1.2.1.1.5.0 — select a tree node or a "
                                 "result row, or type an OID"));
    // Dotted and numeric, with room for a snmpwalk-style leading dot: the
    // request path (Agent::SetupForProfile) enforces the RFC 2578 shape
    // with a named message; this catches a stray letter while typing.
    m_oid->setValidator(new QRegularExpressionValidator(
        QRegularExpression(QStringLiteral("^\\.{0,1}\\d*(\\.\\d*)*$")),
        m_oid));
    m_oid->setClearButtonEnabled(true);
    m_oid->setAccessibleName(tr("OID to operate on"));

    m_get = new QPushButton(tr("Get"), this);
    m_get->setToolTip(tr("GET the instance in the OID field (Enter)"));

    m_get_next = new QPushButton(tr("Next"), this);
    m_get_next->setToolTip(tr("GETNEXT the OID in the field"));

    m_get_bulk = new QPushButton(tr("Bulk"), this);
    m_get_bulk->setToolTip(tr("GETBULK the OID in the field"));

    m_walk = new QPushButton(tr("Walk"), this);
    m_walk->setToolTip(tr("Walk every instance at or below the OID"));

    m_set = new QPushButton(tr("Set…"), this);
    m_set->setToolTip(tr("Open the type-aware value editor and send a SET"));

    m_table = new QPushButton(tr("Table"), this);
    m_table->setToolTip(tr("Show the MIB table that owns this OID"));

    m_stop = new QPushButton(tr("Stop"), this);
    m_stop->setToolTip(tr("Stop the running walk (Esc)"));
    m_stop->setEnabled(false);

    auto *label = new QLabel(tr("OID"), this);
    label->setBuddy(m_oid);

    // A push button may legally shrink below its size hint, and its text
    // then clips at both ends — unreadable before it is ugly. This bar is
    // the one row every request starts from, so its buttons keep the width
    // their text needs and the OID field absorbs the squeeze down to a
    // width that still shows a typed OID.
    m_oid->setMinimumWidth(160);
    for (QPushButton *button : {m_get, m_get_next, m_get_bulk, m_walk, m_set,
                                m_table, m_stop})
        button->setMinimumWidth(button->sizeHint().width());

    auto *layout = new QHBoxLayout(this);
    layout->setContentsMargins(0, 0, 0, 4);
    layout->setSpacing(6);
    layout->addWidget(label);
    layout->addWidget(m_oid, 1);
    layout->addWidget(m_get);
    layout->addWidget(m_get_next);
    layout->addWidget(m_get_bulk);
    layout->addWidget(m_walk);
    layout->addWidget(m_set);
    layout->addWidget(m_table);
    layout->addWidget(m_stop);

    connect(m_oid, &QLineEdit::textChanged, this, &OperationBar::oidChanged);
    connect(m_oid, &QLineEdit::returnPressed,
            this, &OperationBar::oidReturnPressed);

    connect(m_get, &QPushButton::clicked, this, [this]() {
        emit getRequested(targetOid());
    });
    connect(m_get_next, &QPushButton::clicked, this, [this]() {
        emit getNextRequested(targetOid());
    });
    connect(m_get_bulk, &QPushButton::clicked, this, [this]() {
        emit getBulkRequested(targetOid());
    });
    connect(m_walk, &QPushButton::clicked, this, [this]() {
        emit walkRequested(targetOid());
    });
    connect(m_set, &QPushButton::clicked, this, [this]() {
        emit setRequested(targetOid());
    });
    connect(m_table, &QPushButton::clicked, this, [this]() {
        emit tableRequested(targetOid());
    });
    connect(m_stop, &QPushButton::clicked, this, &OperationBar::stopRequested);

    auto addShortcut = [this](const QKeySequence &key, QPushButton *button) {
        auto *shortcut = new QShortcut(key, this);
        shortcut->setContext(Qt::WindowShortcut);
        connect(shortcut, &QShortcut::activated, this, [button]() {
            if (button->isEnabled())
                button->click();
        });
    };
    addShortcut(QKeySequence(QStringLiteral("Alt+G")), m_get);
    addShortcut(QKeySequence(QStringLiteral("Alt+N")), m_get_next);
    addShortcut(QKeySequence(QStringLiteral("Alt+K")), m_get_bulk);
    addShortcut(QKeySequence(QStringLiteral("Alt+W")), m_walk);
    addShortcut(QKeySequence(QStringLiteral("Alt+R")), m_set);
    addShortcut(QKeySequence(QStringLiteral("Alt+A")), m_table);

    oidChanged();
}

void OperationBar::setOid(const QString &oid)
{
    if (!oid.isEmpty())
        m_oid->setText(oid);
}

void OperationBar::setWalkInProgress(bool running)
{
    m_stop->setEnabled(running);
}

void OperationBar::oidChanged()
{
    const bool has_oid = !targetOid().isEmpty();

    for (QPushButton *button : {m_get, m_get_next, m_get_bulk, m_walk, m_set,
                                m_table})
        button->setEnabled(has_oid);

    Q_EMIT oidEdited(targetOid());
}

void OperationBar::oidReturnPressed()
{
    if (!targetOid().isEmpty())
        emit getRequested(targetOid());
}

QString OperationBar::targetOid() const
{
    // A leading dot is how snmpwalk spells an OID; the engine does not
    // need it and the rest of the application never shows it.
    QString oid = m_oid->text().trimmed();
    if (oid.startsWith(QLatin1Char('.')))
        oid.remove(0, 1);

    return oid;
}
