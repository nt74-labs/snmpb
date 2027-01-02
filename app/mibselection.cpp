// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QMessageBox>
#include <QDate>
#include <QDialog>
#include <QValidator>
#include <QHostAddress>

#include "mibselection.h"
#include "mibdescribe.h"
#include "syntaxnames.h"
#include "agent.h"
#include "valueparser.h"

MibSelection::MibSelection(Snmpb *snmpb, QWidget *parent, QString title,
                           MibSelectionFlags _flags)
{
    s = snmpb;

    // Named for the F1 focus map; a programmatic dialog has no .ui
    // objectName.
    setObjectName(QLatin1String("MibSelection"));

    validator = nullptr;
    validator64 = nullptr;
    val_cb = nullptr;
    val_le = nullptr;

    type = nullptr;
    node = nullptr;
    flags = _flags;
    // A module reload during the modal dialog replaces the node and type
    // objects this selection remembers: drop the raw pointers so OK
    // cannot dereference freed memory.
    connect(s->MibModuleObj(), &MibModule::ModulesChanged, this,
            [this]()
            {
                type = nullptr;
                node = nullptr;
            });

    dprompt = new QDialog(parent, Qt::WindowTitleHint);
    dprompt->resize(400, 500);

    gl = new QGridLayout(dprompt);
    oidlabel = new QLabel(tr("<b>OID:</b>"), dprompt);
    gl->addWidget(oidlabel, 1, 0, 1, 1);

    oid_le = new QLineEdit("", dprompt);
    connect(oid_le, &QLineEdit::editingFinished, this, &MibSelection::GetOidLe);
    gl->addWidget(oid_le, 2, 0, 1, 1);

    bmv = new BasicMibView(dprompt);
    bmv->RegisterToLoader(s->MibLoaderObj());
    bmv->Populate();
    gl->addWidget(bmv, 3, 0, 1, 1);

    syntaxlabel = new QLabel(tr("<b>Syntax:</b>"), dprompt);
    gl->addWidget(syntaxlabel, 4, 0, 1, 1);

    syntax_cb = new QComboBox(dprompt);
    gl->addWidget(syntax_cb, 5, 0, 1, 1);
    syntax_cb->addItem(tr("Integer32"), QVariant(SyntaxTags::Int32));
    syntax_cb->addItem(tr("UInteger32"), QVariant(SyntaxTags::Gauge32));
    syntax_cb->addItem(tr("Counter32"), QVariant(SyntaxTags::Counter32));
    syntax_cb->addItem(tr("Gauge32"), QVariant(SyntaxTags::Gauge32));
    syntax_cb->addItem(tr("Octet String"), QVariant(SyntaxTags::Octets));
    syntax_cb->addItem(tr("Bits"), QVariant(SyntaxTags::Bits));
    syntax_cb->addItem(tr("Object Identifier"), QVariant(SyntaxTags::Oid));
    syntax_cb->addItem(tr("Counter64"), QVariant(SyntaxTags::Counter64));
    syntax_cb->addItem(tr("Timeticks"), QVariant(SyntaxTags::TimeTicks));
    syntax_cb->addItem(tr("IP address"), QVariant(SyntaxTags::IpAddress));
    syntax_cb->addItem(tr("Opaque"), QVariant(SyntaxTags::Opaque));

    connect(syntax_cb, &QComboBox::currentIndexChanged, this, &MibSelection::GetSyntaxCb);

    val_cb = new QComboBox(dprompt);
    val_cb->setVisible(false);
    // Connected once, here: SetValueWidget runs on every syntax change, and
    // a per-call connect would stack one more connection per pick. Pointer-
    // to-member syntax cannot express Qt::UniqueConnection
    // (string-based connects only), so the connection is made where the
    // widget is created and nothing is wired per syntax change.
    connect(val_cb, &QComboBox::currentIndexChanged, this,
            &MibSelection::GetValueCb);
    gl->addWidget(val_cb, 8, 0, 1, 1);

    if (flags & MibSelectionFlag::Value)
    {
        vallabel = new QLabel(tr("<b>Value:</b>"), dprompt);
        gl->addWidget(vallabel, 6, 0, 1, 1);

        val_le = new QLineEdit(dprompt);
        // Same rule as the val_cb connect above: one connection for the
        // lifetime, made where the widget is created.
        connect(val_le, &QLineEdit::editingFinished, this,
                &MibSelection::GetValueLe);
        gl->addWidget(val_le, 7, 0, 1, 1);
    }
    else
    {
        vallabel = nullptr;
        val_le = nullptr;
    }

    if (flags & (MibSelectionFlag::Set | MibSelectionFlag::Type))
    {
        infolabel = new QLabel("");
        gl->addWidget(infolabel, 9, 0, 1, 1);
    }
    else
        infolabel = nullptr;

    // The callers pass translated QStrings; tr() around a runtime string
    // never looks anything up, and the toLatin1().data() round trip
    // mojibaked non-ASCII titles.
    dprompt->setWindowTitle(title);
    box = new QDialogButtonBox(QDialogButtonBox::Ok|QDialogButtonBox::Cancel, 
                               Qt::Horizontal, dprompt);
    gl->addWidget(box, 10, 0, 1, 1);
    connect(box, &QDialogButtonBox::accepted, this, &MibSelection::OKButtonPressed);
    connect(box, &QDialogButtonBox::rejected, dprompt, &QDialog::reject);
    QMetaObject::connectSlotsByName(dprompt);
}

MibSelection::~MibSelection()
{
    if (gl)
        delete gl;
    if (oidlabel)
        delete oidlabel;
    if (syntaxlabel)
        delete syntaxlabel;
    if (vallabel)
        delete vallabel;
    if (infolabel)
        delete infolabel;
    if (validator)
        delete validator;
    if (validator64)
        delete validator64;
    if (box)
        delete box;
    if (val_cb)
        delete val_cb;
    if (syntax_cb)
        delete syntax_cb;
    if (val_le)
        delete val_le;
    if (oid_le)
        delete oid_le;
    if (bmv)
        delete bmv;
    if (dprompt)
        delete dprompt;
}

const SnmpB::EngineVb *MibSelection::GetVarbind()
{
    return &evb;
}

QString MibSelection::GetSyntaxLabel()
{
    return syntax;
}

int MibSelection::GetSyntaxCode()
{
    return result_syntax;
}

QString MibSelection::GetOid()
{
    return result_oid;
}

QString MibSelection::GetValue()
{
    return result_string;
}

QString MibSelection::GetName()
{
    if (node)
        return MibNameWithInstance(node, result_oid);
    else
        return result_oid;
}

const MibNodeInfo *MibSelection::GetNode()
{
    return node;
}

// Callback when the value combobox value changes 
void MibSelection::GetValueCb(int index)
{
    result_string = val_cb->itemData(index).toString();
    val_le->setText(result_string);
}

// Callback when the value linedit edition is finished
void MibSelection::GetValueLe()
{
    result_string = val_le->text();
}

// Callback when the OID linedit edition is finished
void MibSelection::GetOidLe()
{
    result_oid = oid_le->text();
}

// Callback when the syntax combobox value changes
void MibSelection::GetSyntaxCb(int index)
{
    result_syntax = syntax_cb->itemData(index).toInt();
    if (flags & MibSelectionFlag::Value)
    {
        val_le->clear();
        SetValueWidget();
    }
}

// Callback when an item is selected in the MIB tree window 
void MibSelection::GetSelectedOid(const QString& oid)
{
    SetOidInfoType(oid);
    SetSyntax();
}

// Callback when the user presses the OK button
void MibSelection::OKButtonPressed()
{
    // Fill-in pdu and do validation checking
    if (result_oid.isEmpty())
    {
        // Guidance, not a failure: nothing is selected yet.
        QMessageBox::information(nullptr, tr("MIB Operation"),
                tr("Select an object in the MIB tree or a result row first"),
                QMessageBox::Ok);
        return;
    }

    // The inverse of the value formatter: whatever the user typed in one of
    // the forms this application renders (enum label, duration, hex blob,
    // grouped digits) becomes the exact value to encode. The parser owns the
    // rules; here only the wire objects are built from its answer.
    SnmpBValueParser::Wire wire = SnmpBValueParser::Wire::Integer32;
    switch (result_syntax)
    {
    case SyntaxTags::Int32:    wire = SnmpBValueParser::Wire::Integer32; break;
    case SyntaxTags::Counter32:   wire = SnmpBValueParser::Wire::Counter32; break;
    case SyntaxTags::Gauge32:  wire = SnmpBValueParser::Wire::Gauge32; break;
    case SyntaxTags::Octets:   wire = SnmpBValueParser::Wire::Octets; break;
    case SyntaxTags::Bits:     wire = SnmpBValueParser::Wire::Bits; break;
    case SyntaxTags::Opaque:   wire = SnmpBValueParser::Wire::Opaque; break;
    case SyntaxTags::Oid:      wire = SnmpBValueParser::Wire::Oid; break;
    case SyntaxTags::Counter64:   wire = SnmpBValueParser::Wire::Counter64; break;
    case SyntaxTags::TimeTicks: wire = SnmpBValueParser::Wire::TimeTicks; break;
    case SyntaxTags::IpAddress:   wire = SnmpBValueParser::Wire::IpAddress; break;
    default:
        dprompt->accept();
        return;
    }

    const SnmpBValueParser::Result parsed =
        SnmpBValueParser::Parse(wire, result_string, type);

    if (!parsed.error.isEmpty())
    {
        QMessageBox::critical(nullptr, tr("MIB Operation"),
                              parsed.error, QMessageBox::Ok);
        return;
    }

    switch (result_syntax)
    {
        case SyntaxTags::Int32:
            evb.syntax = result_syntax;
            evb.signedValue =
                parsed.form == SnmpBValueParser::Result::Form::Empty
                    ? 0 : parsed.integer;
            syntax = "INTEGER32";
            break;
        case SyntaxTags::Counter32:
            evb.syntax = result_syntax;
            evb.unsignedValue =
                parsed.form == SnmpBValueParser::Result::Form::Empty
                    ? 0 : parsed.unsigned_;
            syntax = "COUNTER32";
            break;
        /* UINT32 needs no case here: it is what snmp++ spelled as an
           alias of Gauge32 (same enum value, same wire encoding) -- a
           duplicate case label would not even compile. */
        case SyntaxTags::Gauge32:
            evb.syntax = result_syntax;
            evb.unsignedValue =
                parsed.form == SnmpBValueParser::Result::Form::Empty
                    ? 0 : parsed.unsigned_;
            syntax = "GAUGE32";
            break;
        case SyntaxTags::Octets:
        case SyntaxTags::Bits: /* Obsoleted ? */
            {
                if (result_syntax == SyntaxTags::Octets)
                    syntax = "OCTET STRING";
                else
                    syntax = "BITS";

                evb.syntax = result_syntax;
                evb.bytes = parsed.bytes;
                break;
            }
        case SyntaxTags::Opaque:
            {
                syntax = "OPAQUE";
                evb.syntax = result_syntax;
                evb.bytes = parsed.bytes;
                break;
            }
        case SyntaxTags::Oid:
            {
                syntax = "OBJECT IDENTIFIER";
                evb.syntax = result_syntax;
                evb.printable = parsed.text;
                for (const QString &arc : parsed.text.split(
                         QLatin1Char('.'), Qt::SkipEmptyParts))
                    evb.oidValue.append(arc.toUInt());
                break;
            }
        case SyntaxTags::Counter64:
            syntax = "COUNTER64";
            evb.syntax = result_syntax;
            evb.unsignedValue =
                parsed.form == SnmpBValueParser::Result::Form::Empty
                    ? 0 : parsed.unsigned_;
            break;
        case SyntaxTags::TimeTicks:
            {
                syntax = "TIMETICKS";
                evb.syntax = result_syntax;
                evb.unsignedValue =
                    parsed.form == SnmpBValueParser::Result::Form::Empty
                        ? 0 : parsed.unsigned_;
                break;
            }
        case SyntaxTags::IpAddress:
            {
                syntax = "IP ADDRESS";
                evb.syntax = result_syntax;
                if (parsed.form == SnmpBValueParser::Result::Form::Text)
                {
                    const QHostAddress quad(parsed.text);
                    if (quad.protocol() == QAbstractSocket::IPv4Protocol)
                    {
                        const quint32 raw = quad.toIPv4Address();
                        evb.bytes.append(char((raw >> 24) & 0xFF))
                                  .append(char((raw >> 16) & 0xFF))
                                  .append(char((raw >> 8) & 0xFF))
                                  .append(char(raw & 0xFF));
                    }
                }
                else if (parsed.form == SnmpBValueParser::Result::Form::Empty)
                {
                    // Nothing typed: the type's zero value, per the parser
                    // contract.
                    evb.bytes = QByteArray(4, char(0));
                }
                else
                {
                    // A four-byte hex form straight from the parser; it
                    // rejects any other length.
                    evb.bytes = parsed.bytes;
                }
                break;
            }
        default:
            break;
    }

    dprompt->accept();
}

void MibSelection::SetOidInfoType(const QString& oid)
{
    QString outoid = oid;
    QString outinfo = "";
    const MibNodeInfo *thenode;
    const MibTypeInfo *thetype;
    type = nullptr;
    node = nullptr;

    // The OID's arc count (the dotted text is already numeric here; the
    // tree view hands it in and the type-in box validates).
    const int arcs = oid.count(QLatin1Char('.')) + 1;
    thenode = Agent::GetNodeFromOid(oid);
    if (thenode)
    {
        {
            thetype = thenode->Type();

            // If a column object, ask the user to select the instance ...
            if ((thenode->Kind() == MibKind::Column) && 
                (thenode->Subids().size() >= arcs))
            {
                QString inst;
                // Pop-up the selection dialog
                if (s->AgentObj()->SelectTableInstance(oid, inst))
                    outoid = oid + "." + inst;
                else
                    outoid = oid; // Invalid, but no instance selected ...
            }
            else
                outoid = oid;

            node = thenode;

            if (thetype && !thetype->Ranges().isEmpty())
            {
                const QVector<MibRange> ranges = thetype->Ranges();

                outinfo += tr("<br><b>Range:</b> ");
                for (int i = 0; i < ranges.size(); i++)
                {
                    outinfo += tr("%1 .. %2").arg(ranges.at(i).min)
                                             .arg(ranges.at(i).max);
                    if (i + 1 < ranges.size())
                        outinfo += ", ";
                }
            }

            const MibAccess access = thenode->Access();
            if ((access != MibAccess::ReadWrite) &&
                (access != MibAccess::ReadCreate) &&
                (access != MibAccess::WriteOnly) && (flags & MibSelectionFlag::Set))
                outinfo += tr("<br><b><font color=red>WARNING: object is not writable!</font></b>");

            // A string object's SIZE constraint rides the value field as
            // placeholder text, the same form the details pane shows.
            // Integer ranges stay in the info label: a full-range
            // integer constraint as placeholder text would be noise.
            if (val_le)
            {
                if (thetype &&
                    thetype->BaseType() == MibBaseType::OctetString &&
                    !thetype->Ranges().isEmpty())
                {
                    val_le->setPlaceholderText(QStringLiteral("SIZE (%1)")
                                      .arg(RangeText(thetype->Ranges())));
                }
                else
                {
                    val_le->setPlaceholderText(QString());
                }
            }

            type = thetype;
        }
    }

    oid_le->setText(outoid);
    result_oid = oid_le->text();

    if (flags & (MibSelectionFlag::Set | MibSelectionFlag::Type))
        infolabel->setText(outinfo);
}

void MibSelection::SetValueWidget()
{
    val_cb->clear();
    val_cb->setVisible(false);

    if (type && type->BaseType() == MibBaseType::Enum && 
        !type->NamedNumbers().isEmpty())
    {
        val_cb->setVisible(true);

        const QVector<MibNamedNumber> values = type->NamedNumbers();
        for (const MibNamedNumber &nn : values)
            val_cb->addItem(QString("%1 (%2)").arg(nn.name).arg(nn.value), 
                            QVariant((unsigned int)nn.value));
        // val_cb's connection was made once at construction;
        // nothing is wired per syntax change.
    }

    switch (result_syntax)
    {
        case SyntaxTags::Octets:
        case SyntaxTags::Bits:
        case SyntaxTags::Opaque:
        case SyntaxTags::Oid:
        case SyntaxTags::IpAddress:
            val_le->setMaxLength(65535);
            val_le->setValidator(nullptr);
            break;
        case SyntaxTags::Int32:
            // Detach before deleting: QLineEdit keeps its own pointer to the
            // validator, and deleting a QObject that the widget also parents
            // leaves that pointer dangling until the setValidator two lines
            // below.
            val_le->setValidator(nullptr);
            delete validator;
            validator = new IntValidator(false, val_le);
            val_le->setValidator(validator);
            break;
        case SyntaxTags::Counter64:
            val_le->setValidator(nullptr);
            delete validator64;
            validator64 = new UInt64Validator(val_le);
            val_le->setValidator(validator64);
            break;
        default:
            val_le->setValidator(nullptr);
            delete validator;
            validator = new IntValidator(true, val_le);
            val_le->setValidator(validator);
    }

    // val_le's connection was made once at construction;
    // nothing is wired per syntax change.
}

void MibSelection::SetSyntax(int st)
{
    if (st != -1) // A syntax is specified in parameter
    {
        switch (st)
        {
            case SyntaxTags::Int32: syntax_cb->setCurrentIndex(0); break;
                                    /*case SyntaxTags::Gauge32:*/
            case SyntaxTags::Counter32: syntax_cb->setCurrentIndex(2); break;
            case SyntaxTags::Gauge32: syntax_cb->setCurrentIndex(3); break;
            case SyntaxTags::Octets: syntax_cb->setCurrentIndex(4); break;
            case SyntaxTags::Bits: syntax_cb->setCurrentIndex(5); break;
            case SyntaxTags::Oid: syntax_cb->setCurrentIndex(6); break;
            case SyntaxTags::Counter64: syntax_cb->setCurrentIndex(7); break;
            case SyntaxTags::TimeTicks: syntax_cb->setCurrentIndex(8); break;
            case SyntaxTags::IpAddress: syntax_cb->setCurrentIndex(9); break;
            case SyntaxTags::Opaque: syntax_cb->setCurrentIndex(10); break;
            default: break;
        }
    }
    else // Get the syntax from the MIB information
    {
        if (type)
        {
            const QString typeName = type->Name();

            switch (type->BaseType())
            {
                case MibBaseType::Integer32:
                case MibBaseType::Enum:
                    syntax_cb->setCurrentIndex(0);
                    break;
                case MibBaseType::Unsigned32:
                    if (typeName == QLatin1String("TimeTicks"))
                    {
                        syntax_cb->setCurrentIndex(8);
                        break;
                    }
                    else if (typeName == QLatin1String("Counter32") || 
                             typeName == QLatin1String("COUNTER"))
                    {
                        syntax_cb->setCurrentIndex(2);
                        break;
                    }
                    else if (typeName == QLatin1String("Gauge32") || 
                             typeName == QLatin1String("GAUGE"))
                    {
                        syntax_cb->setCurrentIndex(3);
                        break;
                    }
                    syntax_cb->setCurrentIndex(1);
                    break;
                case MibBaseType::OctetString:
                    if (typeName == QLatin1String("IpAddress"))
                    {
                        syntax_cb->setCurrentIndex(9);
                        break;
                    }
                    else if (typeName == QLatin1String("Opaque"))
                    {
                        syntax_cb->setCurrentIndex(10);
                        break;
                    }
                    syntax_cb->setCurrentIndex(4);
                    break;
                case MibBaseType::Bits: 
                    syntax_cb->setCurrentIndex(5);
                    break;
                case MibBaseType::ObjectIdentifier:
                    syntax_cb->setCurrentIndex(6);
                    break;
                case MibBaseType::Unsigned64:
                    syntax_cb->setCurrentIndex(7);
                    break;
                default:
                    break;
            }
        }
        else // default
            syntax_cb->setCurrentIndex(4);
    }

    GetSyntaxCb(syntax_cb->currentIndex());
}

bool MibSelection::run(const QString& init_oid, int init_syntax, const QString& init_val)
{
    bool status = false;

    bmv->SelectFromOid(init_oid);

    connect(bmv, &BasicMibView::SelectedOid, this, &MibSelection::GetSelectedOid);

    SetOidInfoType(init_oid); 
    SetSyntax(init_syntax);

    // Do we draw the value box ?
    if (flags & MibSelectionFlag::Value)
    {
        val_le->setFocus(Qt::OtherFocusReason);

        // Set a pre-determined value
        if (!init_val.isEmpty())
        {
            val_le->setText(init_val);
            GetValueLe();
            if (type && (type->BaseType() == MibBaseType::Enum))
            {
                for (int i = 0; i < val_cb->count(); i++)
                    if (val_cb->itemData(i).toUInt() == init_val.toUInt())
                        val_cb->setCurrentIndex(i);
            }
        }
    }

    // OKButtonPressed() fills the varbind's syntax and value while the
    // dialog is up; clear the previous run's varbind before the dialog
    // opens, never after it accepts, or the value the user just entered
    // is wiped with it.
    evb = SnmpB::EngineVb();

    // Show the gui to the user. If OK is pressed, construct and send the packet
    if (dprompt->exec())
    {
        // One rule for the appended instance, shared with the Get path:
        // a scalar seed without an instance gains ".0"; a seed that
        // already names the instance (a Set taken from a result row)
        // passes through verbatim instead of becoming node.0.0.
        evb.oid = MibInstantiatedOid(node, result_oid);

        status = true;
    }

    // Precise form of the old "disconnect all": run() above made exactly
    // this one connection, so disconnecting it is equivalent.
    disconnect(bmv, &BasicMibView::SelectedOid, this,
               &MibSelection::GetSelectedOid);
    bmv->clearSelection();

    return status;
}

void MibSelection::bgrun(const QString& oid)
{
    bmv->SelectFromOid(oid);
    SetOidInfoType(oid); 
    SetSyntax();
    evb = SnmpB::EngineVb();
    OKButtonPressed();

    // Same shared instance rule as the exec() path above.
    evb.oid = MibInstantiatedOid(node, result_oid);
}

