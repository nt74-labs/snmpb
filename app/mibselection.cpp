// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QMessageBox>
#include <QDate>
#include <QDialog>
#include <QValidator>

#include "mibselection.h"
#include "snmpcompat.h"
#include "agent.h"
#include "valueparser.h"

MibSelection::MibSelection(Snmpb *snmpb, QWidget *parent, QString title,
                           MibSelectionFlags _flags)
{
    s = snmpb;

    validator = nullptr;
    validator64 = nullptr;
    val_cb = nullptr;
    val_le = nullptr;

    type = nullptr;
    node = nullptr;
    flags = _flags;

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
    syntax_cb->addItem("Integer32", QVariant(sNMP_SYNTAX_INT32));
    syntax_cb->addItem("UInteger32", QVariant(sNMP_SYNTAX_UINT32));
    syntax_cb->addItem("Counter32", QVariant(sNMP_SYNTAX_CNTR32));
    syntax_cb->addItem("Gauge32", QVariant(sNMP_SYNTAX_GAUGE32));
    syntax_cb->addItem("Octet String", QVariant(sNMP_SYNTAX_OCTETS));
    syntax_cb->addItem("Bits", QVariant(sNMP_SYNTAX_BITS));
    syntax_cb->addItem("Object Identifier", QVariant(sNMP_SYNTAX_OID));
    syntax_cb->addItem("Counter64", QVariant(sNMP_SYNTAX_CNTR64));
    syntax_cb->addItem("Timeticks", QVariant(sNMP_SYNTAX_TIMETICKS));
    syntax_cb->addItem("IP address", QVariant(sNMP_SYNTAX_IPADDR));
    syntax_cb->addItem("Opaque", QVariant(sNMP_SYNTAX_OPAQUE));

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

Vb *MibSelection::GetVarbind()
{
    return &vb;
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
    case sNMP_SYNTAX_INT32:    wire = SnmpBValueParser::Wire::Integer32; break;
    case sNMP_SYNTAX_CNTR32:   wire = SnmpBValueParser::Wire::Counter32; break;
    case sNMP_SYNTAX_GAUGE32:  wire = SnmpBValueParser::Wire::Gauge32; break;
    case sNMP_SYNTAX_OCTETS:   wire = SnmpBValueParser::Wire::Octets; break;
    case sNMP_SYNTAX_BITS:     wire = SnmpBValueParser::Wire::Bits; break;
    case sNMP_SYNTAX_OPAQUE:   wire = SnmpBValueParser::Wire::Opaque; break;
    case sNMP_SYNTAX_OID:      wire = SnmpBValueParser::Wire::Oid; break;
    case sNMP_SYNTAX_CNTR64:   wire = SnmpBValueParser::Wire::Counter64; break;
    case sNMP_SYNTAX_TIMETICKS: wire = SnmpBValueParser::Wire::TimeTicks; break;
    case sNMP_SYNTAX_IPADDR:   wire = SnmpBValueParser::Wire::IpAddress; break;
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
        case sNMP_SYNTAX_INT32:
            {
                SnmpInt32 v(parsed.form == SnmpBValueParser::Result::Form::Empty
                                ? 0 : parsed.integer);
                vb.set_value(v);
                syntax = "INTEGER32";
                break;
            }
        case sNMP_SYNTAX_CNTR32:
            {
                Counter32 v(parsed.form == SnmpBValueParser::Result::Form::Empty
                                ? 0
                                : static_cast<unsigned long>(parsed.unsigned_));
                vb.set_value(v);
                syntax = "COUNTER32";
                break;
            }
        /* sNMP_SYNTAX_UINT32 needs no case here: in snmp++ it is an alias
           of sNMP_SYNTAX_GAUGE32 (same enum value, same wire encoding) --
           a duplicate case label would not even compile. */
        case sNMP_SYNTAX_GAUGE32:
            {
                Gauge32 v(parsed.form == SnmpBValueParser::Result::Form::Empty
                              ? 0
                              : static_cast<unsigned long>(parsed.unsigned_));
                vb.set_value(v);
                syntax = "GAUGE32";
                break;
            }
        case sNMP_SYNTAX_OCTETS:
        case sNMP_SYNTAX_BITS: /* Obsoleted ? */
            {
                if (result_syntax == sNMP_SYNTAX_OCTETS)
                    syntax = "OCTET STRING";
                else
                    syntax = "BITS";

                const QByteArray bytes = parsed.bytes;
                OctetStr octetstr(
                    reinterpret_cast<const unsigned char*>(
                        bytes.constData()),
                    static_cast<unsigned int>(bytes.size()));
                vb.set_value(octetstr);
                break;
            }
        case sNMP_SYNTAX_OPAQUE:
            {
                syntax = "OPAQUE";
                const QByteArray bytes = parsed.bytes;
                OpaqueStr opaquestr(
                    reinterpret_cast<const unsigned char*>(
                        bytes.constData()),
                    static_cast<unsigned int>(bytes.size()));
                vb.set_value(opaquestr);
                break;
            }
        case sNMP_SYNTAX_OID:
            {
                syntax = "OBJECT IDENTIFIER";
                Oid oid(parsed.text.toLatin1().data());
                // The parser already rejected text that is not dotted and
                // numeric, so an invalid Oid here means an arc overflows
                // the subidentifier: say so instead of silently sending 0.
                if (!oid.valid())
                {
                    QMessageBox::critical(
                        nullptr, tr("MIB Operation"),
                        tr("%1 does not fit an OBJECT IDENTIFIER"
                           " subidentifier.").arg(parsed.text),
                        QMessageBox::Ok);
                    return;
                }
                vb.set_value(oid);
                break;
            }
        case sNMP_SYNTAX_CNTR64:
            syntax = "COUNTER64";
            vb.set_value(snmpb::ULLToCounter64<Counter64>(
                parsed.form == SnmpBValueParser::Result::Form::Empty
                    ? 0
                    : parsed.unsigned_));
            break;
        case sNMP_SYNTAX_TIMETICKS:
            {
                syntax = "TIMETICKS";
                TimeTicks timeticks(
                    parsed.form == SnmpBValueParser::Result::Form::Empty
                        ? 0
                        : static_cast<unsigned long>(parsed.unsigned_));
                vb.set_value(timeticks);
                break;
            }
        case sNMP_SYNTAX_IPADDR:
            {
                syntax = "IP ADDRESS";
                if (parsed.form == SnmpBValueParser::Result::Form::Text)
                {
                    IpAddress ipaddress(parsed.text.toLatin1().data());
                    vb.set_value(ipaddress);
                }
                else if (parsed.form == SnmpBValueParser::Result::Form::Empty)
                {
                    // Nothing typed: the type's zero value, per the parser
                    // contract. An empty byte array has no quad to rebuild.
                    vb.set_value(IpAddress("0.0.0.0"));
                }
                else
                {
                    // A four-byte hex form: rebuild the dotted quad the
                    // library constructs from. The parser rejects any other
                    // length, so this cast is always in range.
                    const QByteArray bytes = parsed.bytes;
                    const QString quad = QStringLiteral("%1.%2.%3.%4")
                                             .arg(quint8(bytes.at(0)))
                                             .arg(quint8(bytes.at(1)))
                                             .arg(quint8(bytes.at(2)))
                                             .arg(quint8(bytes.at(3)));
                    IpAddress ipaddress(quad.toLatin1().constData());
                    vb.set_value(ipaddress);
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
    Oid poid(oid.toLatin1().data());

    QString outoid = oid;
    QString outinfo = "";
    const MibNodeInfo *thenode;
    const MibTypeInfo *thetype;
    type = nullptr;
    node = nullptr;

    if (poid.valid() == true)
    {
        thenode = Agent::GetNodeFromOid(poid);
        if (thenode && ((thenode->Subids().size() >= static_cast<int>(poid.len())) || 
                        (thenode->Kind() == MibKind::Column)))
        {
            thetype = thenode->Type();

            // If a column object, ask the user to select the instance ...
            if ((thenode->Kind() == MibKind::Column) && 
                (thenode->Subids().size() >= static_cast<int>(poid.len())))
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
                (access != MibAccess::ReadCreate) && (flags & MibSelectionFlag::Set))
                outinfo += tr("<br><b><font color=red>WARNING: object is not writable!</font></b>");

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
        case sNMP_SYNTAX_OCTETS:
        case sNMP_SYNTAX_BITS:
        case sNMP_SYNTAX_OPAQUE:
        case sNMP_SYNTAX_OID:
        case sNMP_SYNTAX_IPADDR:
            val_le->setMaxLength(65535);
            val_le->setValidator(nullptr);
            break;
        case sNMP_SYNTAX_INT32:
            // Detach before deleting: QLineEdit keeps its own pointer to the
            // validator, and deleting a QObject that the widget also parents
            // leaves that pointer dangling until the setValidator two lines
            // below.
            val_le->setValidator(nullptr);
            delete validator;
            validator = new IntValidator(false, val_le);
            val_le->setValidator(validator);
            break;
        case sNMP_SYNTAX_CNTR64:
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
            case sNMP_SYNTAX_INT32: syntax_cb->setCurrentIndex(0); break;
                                    /*case sNMP_SYNTAX_UINT32:*/
            case sNMP_SYNTAX_CNTR32: syntax_cb->setCurrentIndex(2); break;
            case sNMP_SYNTAX_GAUGE32: syntax_cb->setCurrentIndex(3); break;
            case sNMP_SYNTAX_OCTETS: syntax_cb->setCurrentIndex(4); break;
            case sNMP_SYNTAX_BITS: syntax_cb->setCurrentIndex(5); break;
            case sNMP_SYNTAX_OID: syntax_cb->setCurrentIndex(6); break;
            case sNMP_SYNTAX_CNTR64: syntax_cb->setCurrentIndex(7); break;
            case sNMP_SYNTAX_TIMETICKS: syntax_cb->setCurrentIndex(8); break;
            case sNMP_SYNTAX_IPADDR: syntax_cb->setCurrentIndex(9); break;
            case sNMP_SYNTAX_OPAQUE: syntax_cb->setCurrentIndex(10); break;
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

    // Show the gui to the user. If OK is pressed, construct and send the packet
    if (dprompt->exec())
    {
        QString tmpoid;
        if (node && (node->Kind() == MibKind::Scalar))
            tmpoid = result_oid + ".0";
        else
            tmpoid = result_oid;

        vb.set_oid(Oid(tmpoid.toLatin1().data()));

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
    OKButtonPressed();

    QString tmpoid;
    if (node && (node->Kind() == MibKind::Scalar))
        tmpoid = result_oid + ".0";
    else
        tmpoid = result_oid;

    vb.set_oid(Oid(tmpoid.toLatin1().data()));
}

