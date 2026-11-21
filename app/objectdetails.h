// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The object details pane.
//
// 2.0 filled a read-only QTextEdit with an HTML table: a one-pixel border
// around every cell, the object name in hard-coded green, the DESCRIPTION in
// hard-coded blue fixed-width text, and the field order invented along the
// way. Readers described the result as "a debug dump", which is fair -- it was
// HTML generated for convenience, not a document designed to be read.
//
// This widget presents one node as a definition list in the clause order of
// OBJECT-TYPE (RFC 2578): name, OID, MIB, syntax, access, status, default
// value, indexes, then the prose. Labels sit in a narrow muted column, values
// in the normal text colour, and the two facts that change what a user can do
// -- access and status -- are pills rather than words buried in the list.
//
// A field with no value shows an em dash, never an empty cell: "the MIB does
// not say" and "the pane failed to fill this row" must not look the same.

#ifndef OBJECTDETAILS_H
#define OBJECTDETAILS_H

#include <QColor>
#include <QWidget>

#include "mibdescribe.h"

class QGridLayout;
class QLabel;
class QScrollArea;
class QToolButton;

class ObjectDetails : public QWidget
{
    Q_OBJECT

public:
    explicit ObjectDetails(QWidget *parent = nullptr);

    void SetDetails(const MibObjectDetails &details);

    // Shown before a node is selected, and after the tree is rebuilt.
    void Clear();

private:
    // One label/value pair. Created once and updated in place, so selecting
    // through a long walk does not rebuild the widget for every row.
    struct Row
    {
        QLabel *label = nullptr;
        QLabel *value = nullptr;
    };

    Row AddRow(QGridLayout *grid, int row, const QString &title,
               bool monospace = false);

    void SetRow(const Row &row, const QString &text);
    void SetRowVisible(const Row &row, bool visible);

    void UpdatePills();

    QLabel *m_name;
    QLabel *m_kind;
    QLabel *m_accessPill;
    QLabel *m_statusPill;
    QLabel *m_empty;

    QScrollArea *m_scroll;
    QWidget *m_content;

    Row m_oid;
    Row m_module;
    Row m_syntax;
    Row m_units;
    Row m_access;
    Row m_status;
    Row m_defVal;
    Row m_indexes;
    Row m_values;
    Row m_reference;

    QLabel *m_description;
    QLabel *m_descriptionLabel;

    QToolButton *m_copyOid;

    MibObjectDetails m_details;

    // Palette-derived inks, resolved once in the constructor.
    QColor m_accent;
    QColor m_muted;
    QColor m_warning;
};

#endif  // OBJECTDETAILS_H
