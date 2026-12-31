// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include "mibbackend.h"
#include "trap.h"
#include "vbview.h"
#include "agent.h"
#include "detailstyle.h"
#include <QGuiApplication>
#include "syntaxnames.h"
#include "preferences.h"
#include "apppaths.h"
#include "export.h"
#include "traphook.h"
#include "trapfilter.h"
#include "uimetrics.h"
#include "secureconfig.h"
#include <QBrush>
#include <QColor>
#include <QHeaderView>
#include <QCoreApplication>
#include <QDateTime>
#include <QFile>
#include <QFileDialog>
#include <QFileInfo>
#include <QSaveFile>
#include <QJsonArray>
#include <QSettings>
#include <QJsonDocument>
#include <QJsonObject>
#include <QMenu>
#include <QInputDialog>
#include <QMessageBox>
#include <QPlainTextEdit>
#include <QLineEdit>

namespace
{
// The trap log keeps the newest 10 000 notifications; see Trap::Add.
constexpr int kMaxTrapLog = 10000;

QString TrapLogPath()
{
    return AppPaths::DataDir() + QStringLiteral("/traps.jsonl");
}
}

TrapItem::TrapItem(const QString &notifyId, QTreeWidget* parent,
                   const QStringList &values,
                   QString community, QString seclevel,
                   QString ctxname, QString ctxid, QString msgid,
                   const QString &enterprise, bool expand,
                   const QString &error):
                   QTreeWidgetItem(parent, values)
{
    oid = notifyId;

    _community = community;
    _seclevel = seclevel;
    _ctxname = ctxname;
    _ctxid = ctxid;
    _msgid = msgid;
    _enterprise = enterprise;
    _error = error;

    _expand = expand;
    setText(9, SeverityText());
    setText(10, AckText());
}

// The bindings were copied as neutral varbinds at arrival time (the
// reply's PDU does not outlive the callback); they are ours, and the
// tree item's tree does not know about them.
TrapItem::~TrapItem()
{
    content.clear();
}

QString TrapItem::SeverityText() const
{
    if (!_error.isEmpty())
        return tr("Error");
    if (oid == QLatin1String("1.3.6.1.6.3.1.1.5.3") ||   // linkDown
        oid == QLatin1String("1.3.6.1.6.3.1.1.5.5") ||   // authenticationFailure
        oid == QLatin1String("1.3.6.1.6.3.1.1.5.6"))     // egpNeighborLoss
        return tr("Major");
    if (oid == QLatin1String("1.3.6.1.6.3.1.1.5.1"))     // coldStart
        return tr("Warning");
    return tr("Info");
}

QString TrapItem::AckText() const
{
    return _acknowledged ? tr("Yes") : QString();
}

void TrapItem::SetAcknowledged(bool acknowledged)
{
    _acknowledged = acknowledged;
    setText(10, AckText());
}

void TrapItem::PrintProperties(QString& text)
{
    const MibNodeInfo *Node = nullptr;

    // The notification's OID, as components for the MIB lookup.
    const QStringList parts = oid.split('.', Qt::SkipEmptyParts);
    QVector<quint32> subids;
    subids.reserve(parts.size());
    for (const QString &part : parts)
        subids.append(part.toUInt());
    if (!subids.isEmpty())
    {
        Node = Mib()->NodeByOid(subids);
        if (Node && (Node->Kind() != MibKind::Notification))
            Node = nullptr;
    }

    // A notification whose module is not loaded would blank this pane,
    // hiding exactly what arrived. The OID itself, and a v1 trap's
    // enterprise, are still honest facts worth the space. (The comment
    // said this from the start; the code only did it for v1.)
    if (!Node && _enterprise.isEmpty())
    {
        text = QStringLiteral(
            "<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\" align=\"left\">"
            "<tr><td><b>%1</b></td><td>%2</td></tr>"
            "<tr><td><b>%3</b></td><td>%4</td></tr>"
            "</table>")
            .arg(tr("OID:"), oid,
                 tr("Type:"), tr("SNMPv2c notification (MIB module not loaded)"));
        return;
    }

    // Create a table and add elements ...
    text = QString("<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\" align=\"left\">");

    if (Node)
    {
    // Add the name
    text += QStringLiteral("<tr><td><b>%1</b></td><td><font color=%2><b>%3</b></font></td>")
                .arg(tr("Name:"),
                     DetailStyle::OkText(QGuiApplication::palette()).name(),
                     Node->Name().toHtmlEscaped());

    // Add the full Oid
    text += tr("<tr><td><b>Oid:</b></td><td>%1</td></tr>")
            .arg(Node->OidString().toHtmlEscaped());

    // Add units (seconds, bits, ....)
    if (!Node->Units().isEmpty())
        text += tr("<tr><td><b>Units:</b></td><td>%1</td></tr>")
                .arg(Node->Units().toHtmlEscaped());

    // Add module
    if (Node->Module())
        text += tr("<tr><td><b>Module:</b></td><td>%1</td></tr>")
                .arg(Node->Module()->Name().toHtmlEscaped());

    // Add the reference
    if (!Node->Reference().isEmpty())
    {
        text += QStringLiteral("<tr><td><b>%1</b></td><td><font face=fixed color=%2>")
                    .arg(tr("Reference:"),
                         DetailStyle::InfoText(QGuiApplication::palette()).name());
        text += Qt::convertFromPlainText (Node->Reference());
        text += tr("</font></td></tr>");
    }

    // Add the description
    text += QStringLiteral("<tr><td><b>%1</b></td><td><font face=fixed color=%2>")
                .arg(tr("Description:"),
                     DetailStyle::InfoText(QGuiApplication::palette()).name());
    text += Qt::convertFromPlainText (Node->Description());
    text += tr("</font></td></tr>");
    }
    else
    {
        // No loaded module names this notification: the raw OID is all
        // this pane can say without pretending.
        text += tr("<tr><td><b>Oid:</b></td><td>%1</td></tr>")
                .arg(oid.toHtmlEscaped());
    }
	   
    // A v1 trap names the enterprise that defined it; generic traps from
    // different vendors differ only in this piece. v2 notifications and
    // v3 carry no enterprise, and the row is omitted for them.
    if (!_enterprise.isEmpty())
        text += tr("<tr><td><b>Enterprise:</b></td><td>%1</td></tr>")
                .arg(_enterprise.toHtmlEscaped());
    text += tr("</table>");
}

void TrapItem::PrintContent(QTreeWidget* TrapContent)
{
    TrapContent->clear();

    QString com_title = tr("Community: %1").arg(_community);
    new QTreeWidgetItem(TrapContent, QStringList(com_title));

    // A rejected notification has no bindings worth showing; the reason is the
    // only useful thing about it, so it goes first and stays selected.
    if (!_error.isEmpty())
    {
        QTreeWidgetItem *error = new QTreeWidgetItem(TrapContent, QStringList(_error));
        error->setForeground(0, QBrush(QColor(0xc0, 0x39, 0x2b)));
        TrapContent->setCurrentItem(error);
    }

    if (!_suppressed_by.isEmpty())
    {
        QTreeWidgetItem *suppressed = new QTreeWidgetItem(
            TrapContent,
            QStringList(tr("Notification command suppressed by rule: %1")
                            .arg(_suppressed_by)));
        suppressed->setForeground(0, QBrush(QColor(0x80, 0x60, 0x00)));
    }
     
    QString bd_title = tr("Bindings (%1)").arg(content.count());
    QTreeWidgetItem *bd = new QTreeWidgetItem(TrapContent, QStringList(bd_title));
    bd->setExpanded(_expand);
 
    for (int i = 0; i < content.count(); i++)
    {
        const SnmpB::EngineVb &vb = content[i];
        QString bd_val;

        const MibNodeInfo *node = Agent::GetNodeFromOid(vb.oid);
        if (node)
        {
            // Print the OID part
            bd_val += QString("#%1 %2").arg(i)
                      .arg(MibNameWithInstance(node, vb.oid));

            // Print the value part
            bd_val += QString(": %1").arg(VbValueView(node, vb).pretty);
        }
        else
        {
            /* Unknown OID */
            bd_val += QString("#%1 %2: %3").arg(i).arg(vb.oid)
                                           .arg(VbValueView(nullptr, vb).pretty);
        }

        new QTreeWidgetItem(bd, QStringList(bd_val));
    }
}

void TrapItem::AddVarBind(const SnmpB::EngineVb &vb)
{
    content.append(vb);
}

QStringList TrapItem::BindingTexts() const
{
    QStringList texts;
    for (const SnmpB::EngineVb &vb : content)
    {
        texts << vb.oid << vb.printable;
        const MibNodeInfo *node = Agent::GetNodeFromOid(vb.oid);
        if (node)
            texts << MibNameWithInstance(node, vb.oid)
                  << VbValueView(node, vb).pretty;
    }
    return texts;
}
   
Trap::Trap(Snmpb *snmpb)
{
    s = snmpb;

    hook = new TrapHook(this);
    connect(hook, &TrapHook::Diagnostic, this, [this](const QString &message) {
        s->MainUI()->LogOutput->appendPlainText(message);
    });
    ReloadNotificationHook();
    s->MainUI()->TrapContent->header()->hide();
    s->MainUI()->TrapContent->setSortingEnabled( false );
    // One column, sized to the widest line: a binding is an OID plus a value,
    // and a fixed-width column would clip both.
    s->MainUI()->TrapContent->setColumnCount(1);
    s->MainUI()->TrapContent->header()->setSectionResizeMode(
        0, QHeaderView::ResizeToContents);

    // The log is a grid like the result list: every column holds a short,
    // bounded value, so all of them are measured from the font. The port
    // column takes the spare width, which is where a grid conventionally puts
    // it (Excel grows the last column, not an interior one): a trailing empty
    // strip reads as a rendering gap, while a slightly wide last column reads
    // as the end of the row. A notification's long fields are in the content
    // pane, so none of the other eight columns is squeezed.
    QStringList trapsamples;
    trapsamples << QStringLiteral("#9999")
                << QStringLiteral("2026-11-20")
                << QStringLiteral("08:15:57")
                << QStringLiteral("day 0:00:40.01")
                << QStringLiteral("coldStart")
                << QStringLiteral("Inform")
                << QStringLiteral("SNMPv2c")
                << QStringLiteral("fe80::5054:ff:fe12:3456")
                << QStringLiteral("65535")
                << QStringLiteral("Major")
                << QStringLiteral("Yes");
    UiMetrics::SizeColumns(s->MainUI()->TrapLog->header(), trapsamples, 10);

    // Elide-right on every column: the full OID would clip at the
    // window edge with no hint that more text exists; the dots say
    // "keep reading, resize or use the details pane below".
    s->MainUI()->TrapLog->setTextElideMode(Qt::ElideRight);
    // Remember the widths the user dragged, like any list view. The trap log is
    // not part of a document, so the state belongs to the application, not to a
    // session file; it is written while the widgets still exist.
    const QByteArray saved_header =
        QSettings().value("ui/traplog/header-v2").toByteArray();
    if (!saved_header.isEmpty())
        s->MainUI()->TrapLog->header()->restoreState(saved_header);

    // The banded look the result windows share: a trap log is scanned by
    // row across nine columns, so every second row carries a tuned tint.
    s->MainUI()->TrapLog->setAlternatingRowColors(true);
    QPalette banded = s->MainUI()->TrapLog->palette();
    banded.setColor(QPalette::AlternateBase,
                    DetailStyle::Blend(
                        banded.color(QPalette::Active, QPalette::Base),
                        DetailStyle::Text(banded), 0.05));
    s->MainUI()->TrapLog->setPalette(banded);

    connect(QCoreApplication::instance(), &QCoreApplication::aboutToQuit, this,
            [this] {
                QSettings().setValue(
                    "ui/traplog/header-v2",
                    s->MainUI()->TrapLog->header()->saveState());
            });

    connect(s->MainUI()->TrapLog, &QTreeWidget::currentItemChanged,
            this, &Trap::SelectedTrap);
    connect(this, &Trap::TrapProperties,
            s->MainUI()->TrapInfo, &QTextEdit::setHtml);

    // Right-click on the log to export all notifications or just the selection.
    s->MainUI()->TrapLog->setContextMenuPolicy(Qt::CustomContextMenu);
    connect(s->MainUI()->TrapLog, &QTreeWidget::customContextMenuRequested,
            this, &Trap::TrapContextMenu);
    connect(s->MainUI()->TrapFilter, &QLineEdit::textChanged, this,
            [this](const QString &) { ApplyFilter(); });

    suppression_rules_ =
        QSettings().value("network/trapsuppress").toStringList();
    delay_rules_ =
        QSettings().value("network/trapdelay").toStringList();
    cancel_rules_ =
        QSettings().value("network/trapcancel").toStringList();
    LoadStoredTraps();
    SetListenStatus();
}

void Trap::SetListenStatus()
{
    s->MainUI()->TrapLogL->setText(
        tr("Trap log (%1)").arg(s->AgentObj()->GetTrapReceiverStatus()));
}

TrapItem* Trap::Add(const QString &notifyId, const QStringList &values,
                    QString &community, QString &seclevel,
                    QString &ctxname, QString &ctxid, QString &msgid,
                    const QString &enterprise, const QString &error)
{
    // The log keeps the newest 10 000 notifications and drops the oldest:
    // a receiver that stays on during a storm or a misconfigured emitter
    // must not grow a widget without bound. Each row drops its bindings
    // with it.
    while (s->MainUI()->TrapLog->topLevelItemCount() >= kMaxTrapLog)
        delete s->MainUI()->TrapLog->takeTopLevelItem(0);

    // Create the trap item
    QStringList padded = values;
    while (padded.size() < 11)
        padded << QString();
    TrapItem *ti = new TrapItem(notifyId, s->MainUI()->TrapLog,
                                padded, community, seclevel,
                                ctxname, ctxid, msgid, enterprise,
                                s->PreferencesObj()->GetExpandTrapBinding(),
                                error);
    
    return (ti);
}

void Trap::ReloadNotificationHook()
{
    if (!hook)
        return;
    hook->SetEnabled(s->PreferencesObj()->GetTrapCommandEnabled());
    hook->SetCommand(s->PreferencesObj()->GetTrapCommand());
}

void Trap::NotificationComplete(TrapItem *item)
{
    if (!item)
        return;
    const QString oid = item->NotificationOid();
    const QString source = item->text(7);
    const QStringList varbinds = item->BindingTexts();
    const QString suppressed = TrapFilter::Match(
        suppression_rules_, oid, source, varbinds);
    if (!suppressed.isEmpty())
        item->SetSuppressedBy(suppressed);
    else if (hook)
    {
        if (!cancel_rules_.isEmpty())
        {
            hook->CancelMatching([&](const QJsonObject &pending) {
                QStringList pendingBindings;
                const QJsonArray array =
                    pending.value(QStringLiteral("bindings")).toArray();
                for (const QJsonValue &entry : array)
                {
                    const QJsonObject binding = entry.toObject();
                    pendingBindings << binding.value(QStringLiteral("oid")).toString()
                                    << binding.value(QStringLiteral("name")).toString()
                                    << binding.value(QStringLiteral("value")).toString()
                                    << binding.value(QStringLiteral("raw")).toString();
                }
                return !TrapFilter::MatchPair(
                    cancel_rules_,
                    pending.value(QStringLiteral("notification_oid")).toString(),
                    pending.value(QStringLiteral("agent_address")).toString(),
                    pendingBindings, oid, source, varbinds).isEmpty();
            });
        }
        QString delayRule;
        const int delayMs = TrapFilter::MatchDelay(
            delay_rules_, oid, source, varbinds, &delayRule);
        QJsonObject note = item->ToJson();
        if (delayMs > 0)
        {
            note.insert(QStringLiteral("delayed_by"), delayRule);
            hook->Notify(note, delayMs);
        }
        else
            hook->Notify(note);
    }
    AppendStoredTrap(item);
    ApplyFilter();
}

void Trap::SelectedTrap(QTreeWidgetItem * item, QTreeWidgetItem *)
{
    // clear() (ClearLog) and the log eviction in Add() both emit
    // currentItemChanged(nullptr, ...); dereferencing that crashed on
    // "Clear Log" with a selection or during a storm at log capacity.
    if (!item)
        return;
    TrapItem *trap = (TrapItem*)item;
    QString text;
    trap->PrintContent(s->MainUI()->TrapContent);
    trap->PrintProperties(text);
    emit TrapProperties(text);
}

// ---------------------------------------------------------------------------
// Export
//
// The trap log is the one place in the application that already holds typed
// data (the notifications arrive as Vb objects), so it can be exported without
// re-parsing anything the UI rendered.
//
// CSV is flat: one row per binding, notification fields repeated, because that
// is what spreadsheets and awk want. JSON keeps one object per notification
// with its bindings nested.
// ---------------------------------------------------------------------------

namespace
{

// The exact value, independent of how the UI renders it: decimal digits for
// numbers (Counter64 keeps all 64 bits, never a double), hex for byte strings
// that are not safe to write as text.
QString rawValue(const SnmpB::EngineVb &vb)
{
    switch (vb.syntax)
    {
    case SyntaxTags::Int32:
        return QString::number(vb.signedValue);
    case SyntaxTags::Counter32:
    case SyntaxTags::Gauge32: /* the GAUGE32 alias: same value, same wire */
    case SyntaxTags::TimeTicks:
    case SyntaxTags::Counter64:
        return QString::number(vb.unsignedValue);
    case SyntaxTags::Octets:
        return SnmpBExport::needsHex(vb.bytes) ? SnmpBExport::hexBytes(vb.bytes)
                                               : QString();
    case SyntaxTags::IpAddress:
    case SyntaxTags::Opaque:
        return SnmpBExport::hexBytes(vb.bytes);
    case SyntaxTags::Oid:
    {
        // The value's OID, joined from the neutral components.
        QString joined;
        for (int i = 0; i < vb.oidValue.size(); i++)
        {
            if (i)
                joined += QLatin1Char('.');
            joined += QString::number(vb.oidValue.at(i));
        }
        return joined;
    }
    default:
        return QString();
    }
}

// MIB name plus the instance suffix, the same shape the MIB tree shows.
QString bindingName(const MibNodeInfo *node, const QString &oid)
{
    // An unresolved binding keeps the column empty: its numeric OID is
    // already in binding_oid, and duplicating it would look like a name.
    if (!node)
        return QString();

    return MibNameWithInstance(node, oid);
}

// index, oid, name, type, value, raw -- one entry per binding.
QList<QStringList> extractBindings(const QList<SnmpB::EngineVb> &content)
{
    QList<QStringList> bindings;

    for (int i = 0; i < content.count(); i++)
    {
        const SnmpB::EngineVb &vb = content.at(i);

        const MibNodeInfo *node = Agent::GetNodeFromOid(vb.oid);
        const QString rendered = VbValueView(node, vb).pretty;

        QStringList binding;
        binding << QString::number(i)
                << vb.oid
                << bindingName(node, vb.oid)
                << SyntaxNames::CsvField(vb.syntax)
                << rendered
                << rawValue(vb);

        bindings << binding;
    }

    return bindings;
}

QStringList trapColumns()
{
    return QStringList()
        << QStringLiteral("sequence")
        << QStringLiteral("date")
        << QStringLiteral("time")
        << QStringLiteral("sysuptime")
        << QStringLiteral("notification")
        << QStringLiteral("message_type")
        << QStringLiteral("version")
        << QStringLiteral("agent_address")
        << QStringLiteral("agent_port")
        << QStringLiteral("severity")
        << QStringLiteral("acknowledged");
}

// The numeric OID is identity, not presentation: the log shows the name, a
// consumer needs both.
QStringList identityColumns()
{
    return QStringList() << QStringLiteral("notification_oid");
}

QStringList contextColumns()
{
    return QStringList()
        << QStringLiteral("community")
        << QStringLiteral("security_level")
        << QStringLiteral("context_name")
        << QStringLiteral("context_engine_id")
        << QStringLiteral("message_id");
}

QStringList bindingColumns()
{
    return QStringList()
        << QStringLiteral("binding_index")
        << QStringLiteral("binding_oid")
        << QStringLiteral("binding_name")
        << QStringLiteral("binding_type")
        << QStringLiteral("binding_value")
        << QStringLiteral("binding_raw");
}

const char *const bindingKeys[] =
{
    "index", "oid", "name", "type", "value", "raw"
};

} // namespace

QString TrapItem::NotificationOid()
{
    return oid;
}

bool TrapItem::MatchesFilter(const QString &filter) const
{
    const QString needle = filter.trimmed();
    if (needle.isEmpty())
        return true;

    QStringList fields;
    for (int c = 0; c < columnCount(); c++)
        fields << text(c);
    fields << oid << _community << _seclevel << _ctxname << _ctxid
           << _msgid << _enterprise << _error;
    for (const SnmpB::EngineVb &vb : content)
    {
        fields << vb.oid << vb.printable << rawValue(vb)
               << SyntaxNames::CsvField(vb.syntax);
    }
    for (const QString &field : fields)
    {
        if (field.contains(needle, Qt::CaseInsensitive))
            return true;
    }
    return false;
}

void TrapItem::AppendCsvRows(QList<QStringList> &rows)
{
    QStringList base;
    for (int c = 0; c < columnCount(); c++)
        base << text(c);

    base << NotificationOid()
         << _community << _seclevel << _ctxname << _ctxid << _msgid;

    const QList<QStringList> bindings = extractBindings(content);

    // A trap without bindings is still a notification; keep it as one row.
    if (bindings.isEmpty())
    {
        rows << base;
        return;
    }

    for (const QStringList &binding : bindings)
        rows << (base + binding);
}

QJsonObject TrapItem::ToJson()
{
    QJsonObject trap;

    trap.insert(QStringLiteral("sequence"), text(0).toInt());
    trap.insert(QStringLiteral("date"), text(1));
    trap.insert(QStringLiteral("time"), text(2));
    trap.insert(QStringLiteral("sysuptime"), text(3));
    trap.insert(QStringLiteral("notification"), text(4));
    trap.insert(QStringLiteral("notification_oid"), NotificationOid());
    trap.insert(QStringLiteral("message_type"), text(5));
    trap.insert(QStringLiteral("version"), text(6));
    trap.insert(QStringLiteral("agent_address"), text(7));
    trap.insert(QStringLiteral("agent_port"), text(8).toInt());
    trap.insert(QStringLiteral("severity"), text(9));
    trap.insert(QStringLiteral("acknowledged"), _acknowledged);
    trap.insert(QStringLiteral("community"), _community);
    trap.insert(QStringLiteral("security_level"), _seclevel);
    trap.insert(QStringLiteral("context_name"), _ctxname);
    trap.insert(QStringLiteral("context_engine_id"), _ctxid);
    trap.insert(QStringLiteral("message_id"), _msgid);
    if (!_error.isEmpty())
        trap.insert(QStringLiteral("error"), _error);
    if (!_suppressed_by.isEmpty())
        trap.insert(QStringLiteral("suppressed_by"), _suppressed_by);

    QJsonArray bindings;
    for (const QStringList &binding : extractBindings(content))
    {
        QJsonObject object;
        for (int i = 0; i < binding.size(); i++)
            object.insert(QLatin1String(bindingKeys[i]),
                          i == 0 ? QJsonValue(binding.at(i).toInt())
                                 : QJsonValue(binding.at(i)));
        bindings.append(object);
    }

    trap.insert(QStringLiteral("bindings"), bindings);

    return trap;
}

QJsonObject TrapItem::ToStorageJson() const
{
    QJsonObject object;
    QJsonArray columnValues;
    for (int c = 0; c < columnCount(); c++)
        columnValues.append(text(c));
    object.insert(QStringLiteral("values"), columnValues);
    object.insert(QStringLiteral("notification_oid"), oid);
    object.insert(QStringLiteral("community"), _community);
    object.insert(QStringLiteral("security_level"), _seclevel);
    object.insert(QStringLiteral("context_name"), _ctxname);
    object.insert(QStringLiteral("context_engine_id"), _ctxid);
    object.insert(QStringLiteral("message_id"), _msgid);
    object.insert(QStringLiteral("enterprise"), _enterprise);
    object.insert(QStringLiteral("acknowledged"), _acknowledged);
    if (!_error.isEmpty())
        object.insert(QStringLiteral("error"), _error);
    if (!_suppressed_by.isEmpty())
        object.insert(QStringLiteral("suppressed_by"), _suppressed_by);

    QJsonArray bindings;
    for (const SnmpB::EngineVb &vb : content)
    {
        QJsonObject binding;
        binding.insert(QStringLiteral("oid"), vb.oid);
        binding.insert(QStringLiteral("syntax"), vb.syntax);
        binding.insert(QStringLiteral("signed"), QString::number(vb.signedValue));
        binding.insert(QStringLiteral("unsigned"), QString::number(vb.unsignedValue));
        binding.insert(QStringLiteral("bytes"),
                       QString::fromLatin1(vb.bytes.toBase64()));
        QJsonArray oidValue;
        for (quint32 arc : vb.oidValue)
            oidValue.append(static_cast<int>(arc));
        binding.insert(QStringLiteral("oid_value"), oidValue);
        binding.insert(QStringLiteral("printable"), vb.printable);
        bindings.append(binding);
    }
    object.insert(QStringLiteral("bindings"), bindings);
    return object;
}

TrapItem *TrapItem::FromStorageJson(const QJsonObject &object,
                                    QTreeWidget *parent, bool expand)
{
    const QJsonArray valuesArray = object.value(QStringLiteral("values")).toArray();
    if (valuesArray.size() < 9 || !parent)
        return nullptr;
    QStringList columnValues;
    for (int c = 0; c < valuesArray.size() && c < 11; c++)
        columnValues << valuesArray.at(c).toString();
    while (columnValues.size() < 11)
        columnValues << QString();

    auto *item = new TrapItem(
        object.value(QStringLiteral("notification_oid")).toString(), parent,
        columnValues, object.value(QStringLiteral("community")).toString(),
        object.value(QStringLiteral("security_level")).toString(),
        object.value(QStringLiteral("context_name")).toString(),
        object.value(QStringLiteral("context_engine_id")).toString(),
        object.value(QStringLiteral("message_id")).toString(),
        object.value(QStringLiteral("enterprise")).toString(), expand,
        object.value(QStringLiteral("error")).toString());
    item->SetAcknowledged(
        object.value(QStringLiteral("acknowledged")).toBool(false));
    item->SetSuppressedBy(
        object.value(QStringLiteral("suppressed_by")).toString());

    const QJsonArray bindings = object.value(QStringLiteral("bindings")).toArray();
    for (const QJsonValue &value : bindings)
    {
        const QJsonObject binding = value.toObject();
        SnmpB::EngineVb vb;
        vb.oid = binding.value(QStringLiteral("oid")).toString();
        vb.syntax = binding.value(QStringLiteral("syntax")).toInt();
        vb.signedValue =
            binding.value(QStringLiteral("signed")).toString().toLongLong();
        vb.unsignedValue =
            binding.value(QStringLiteral("unsigned")).toString().toULongLong();
        vb.bytes = QByteArray::fromBase64(
            binding.value(QStringLiteral("bytes")).toString().toLatin1());
        for (const QJsonValue &arc :
             binding.value(QStringLiteral("oid_value")).toArray())
            vb.oidValue.append(static_cast<quint32>(arc.toInt()));
        vb.printable = binding.value(QStringLiteral("printable")).toString();
        item->AddVarBind(vb);
    }
    return item;
}

void Trap::ExportAllTraps()
{
    QList<TrapItem *> traps;

    for (int i = 0; i < s->MainUI()->TrapLog->topLevelItemCount(); i++)
        traps << (TrapItem *) s->MainUI()->TrapLog->topLevelItem(i);

    Export(traps);
}

void Trap::ExportSelectedTraps()
{
    QList<TrapItem *> traps;

    const QList<QTreeWidgetItem *> selected =
        s->MainUI()->TrapLog->selectedItems();

    for (QTreeWidgetItem *item : selected)
        traps << (TrapItem *) item;

    Export(traps);
}

void Trap::TrapContextMenu(const QPoint &pos)
{
    QMenu menu(s->MainUI()->TrapLog);

    QAction *all = menu.addAction(tr("Export All Traps…"));
    QAction *selected = menu.addAction(tr("Export Selected Traps…"));
    const QList<QTreeWidgetItem *> selectedItems =
        s->MainUI()->TrapLog->selectedItems();
    selected->setEnabled(!selectedItems.isEmpty());
    TrapItem *currentTrap = selectedItems.isEmpty()
        ? nullptr : static_cast<TrapItem *>(selectedItems.first());
    menu.addSeparator();
    QAction *ack = menu.addAction(tr("Acknowledge Selected"));
    QAction *unack = menu.addAction(tr("Unacknowledge Selected"));
    bool anyAcked = false;
    bool anyUnacked = false;
    for (QTreeWidgetItem *item : selectedItems)
    {
        if (static_cast<TrapItem *>(item)->IsAcknowledged())
            anyAcked = true;
        else
            anyUnacked = true;
    }
    ack->setEnabled(anyUnacked);
    unack->setEnabled(anyAcked);
    menu.addSeparator();
    QAction *suppress_oid = menu.addAction(tr("Suppress This Notification Type"));
    QAction *suppress_source = menu.addAction(tr("Suppress This Source"));
    suppress_oid->setEnabled(currentTrap &&
                             !currentTrap->NotificationOid().isEmpty());
    suppress_source->setEnabled(currentTrap &&
                                !currentTrap->text(7).isEmpty() &&
                                currentTrap->text(7) != QLatin1String("-"));
    QAction *clear_rules = menu.addAction(tr("Clear Suppression Rules"));
    clear_rules->setEnabled(!suppression_rules_.isEmpty());
    QAction *delay_oid = menu.addAction(tr("Delay Hook for This Notification…"));
    delay_oid->setEnabled(currentTrap &&
                          !currentTrap->NotificationOid().isEmpty());
    QAction *cancel_oid = menu.addAction(
        tr("Cancel Delayed Hooks for This Notification Type"));
    cancel_oid->setEnabled(currentTrap &&
                           !currentTrap->NotificationOid().isEmpty());
    QAction *cancel_source = menu.addAction(
        tr("Cancel Delayed Hooks for This Source"));
    cancel_source->setEnabled(currentTrap &&
                              !currentTrap->text(7).isEmpty() &&
                              currentTrap->text(7) != QLatin1String("-"));
    QAction *clear_delay = menu.addAction(tr("Clear Delay and Cancellation Rules"));
    clear_delay->setEnabled(!delay_rules_.isEmpty() || !cancel_rules_.isEmpty());
    menu.addSeparator();
    QAction *clear = menu.addAction(tr("Clear Log"));
    clear->setEnabled(s->MainUI()->TrapLog->topLevelItemCount() > 0);

    QAction *chosen = menu.exec(s->MainUI()->TrapLog->viewport()->mapToGlobal(pos));

    if (chosen == all)
        ExportAllTraps();
    else if (chosen == selected)
        ExportSelectedTraps();
    else if (chosen == ack || chosen == unack)
    {
        const bool value = chosen == ack;
        for (QTreeWidgetItem *item : selectedItems)
        {
            TrapItem *trap = static_cast<TrapItem *>(item);
            trap->SetAcknowledged(value);
            if (value && hook)
                hook->CancelSequence(trap->text(0).toInt());
        }
        CompactStoredTraps();
    }
    else if (chosen == suppress_oid || chosen == suppress_source)
    {
        if (currentTrap)
        {
            const QString rule = chosen == suppress_oid
                ? TrapFilter::OidRule(currentTrap->NotificationOid())
                : TrapFilter::SourceRule(currentTrap->text(7));
            if (!rule.endsWith(QLatin1Char(':')) &&
                !suppression_rules_.contains(rule))
            {
                suppression_rules_ << rule;
                SaveSuppressionRules();
            }
        }
    }
    else if (chosen == clear_rules)
    {
        suppression_rules_.clear();
        SaveSuppressionRules();
    }
    else if (chosen == delay_oid)
    {
        if (currentTrap)
        {
            bool ok = false;
            const int ms = QInputDialog::getInt(
                s->MainUI()->TrapLog, tr("Delay notification command"),
                tr("Delay in milliseconds:"), 5000, 1, 86400000, 100, &ok);
            if (ok)
            {
                const QString rule = TrapFilter::DelayRule(
                    ms, TrapFilter::OidRule(currentTrap->NotificationOid()));
                if (!delay_rules_.contains(rule))
                {
                    delay_rules_ << rule;
                    SaveSuppressionRules();
                }
            }
        }
    }
    else if (chosen == cancel_oid || chosen == cancel_source)
    {
        if (currentTrap)
        {
            const QString rule = chosen == cancel_oid
                ? TrapFilter::OidRule(currentTrap->NotificationOid())
                : TrapFilter::SourceRule(currentTrap->text(7));
            if (!rule.endsWith(QLatin1Char(':')) &&
                !cancel_rules_.contains(rule))
            {
                cancel_rules_ << rule;
                SaveSuppressionRules();
            }
        }
    }
    else if (chosen == clear_delay)
    {
        delay_rules_.clear();
        cancel_rules_.clear();
        SaveSuppressionRules();
    }
    else if (chosen == clear)
        ClearLog();
}

void Trap::ClearLog()
{
    // Removing the rows also drops each row's stored bindings; the content
    // pane would otherwise keep showing bindings whose row is gone.
    s->MainUI()->TrapLog->clear();
    s->MainUI()->TrapInfo->clear();
    s->MainUI()->TrapContent->clear();
    ClearStoredTraps();
}

void Trap::LoadStoredTraps()
{
    QFile file(TrapLogPath());
    if (!file.open(QIODevice::ReadOnly | QIODevice::Text))
        return;

    QVector<QByteArray> lines;
    int start = 0;
    bool rewrite = false;
    while (!file.atEnd())
    {
        const QByteArray line = file.readLine().trimmed();
        if (line.isEmpty())
            continue;
        lines.append(line);
        if (lines.size() - start > kMaxTrapLog)
        {
            start++;
            rewrite = true;
        }
    }
    file.close();

    QTreeWidget *log = s->MainUI()->TrapLog;
    unsigned int maxSequence = 0;
    for (int i = start; i < lines.size(); i++)
    {
        const QJsonDocument document = QJsonDocument::fromJson(lines.at(i));
        if (!document.isObject())
        {
            rewrite = true;
            continue;
        }
        while (log->topLevelItemCount() >= kMaxTrapLog)
            delete log->takeTopLevelItem(0);
        TrapItem *item = TrapItem::FromStorageJson(
            document.object(), log,
            s->PreferencesObj()->GetExpandTrapBinding());
        if (!item)
        {
            rewrite = true;
            continue;
        }
        bool ok = false;
        const unsigned int sequence = item->text(0).toUInt(&ok);
        if (ok && sequence > maxSequence)
            maxSequence = sequence;
    }

    stored_count_ = log->topLevelItemCount();
    if (rewrite)
        CompactStoredTraps();
    if (maxSequence > 0 && s->AgentObj())
        s->AgentObj()->EnsureTrapCount(maxSequence + 1);
    ApplyFilter();
}

void Trap::AppendStoredTrap(TrapItem *item)
{
    if (!item)
        return;
    QFile file(TrapLogPath());
    if (!file.open(QIODevice::WriteOnly | QIODevice::Append | QIODevice::Text))
        return;
    const QByteArray line =
        QJsonDocument(item->ToStorageJson()).toJson(QJsonDocument::Compact);
    const bool written = file.write(line) == line.size() &&
                         file.write("\n") == 1;
    file.close();
    if (!written)
        return;
    RestrictToOwner(TrapLogPath());
    stored_count_++;
    if (stored_count_ > kMaxTrapLog * 2)
        CompactStoredTraps();
}

void Trap::CompactStoredTraps()
{
    QTreeWidget *log = s->MainUI()->TrapLog;
    QSaveFile file(TrapLogPath());
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text))
        return;
    int count = 0;
    for (int i = 0; i < log->topLevelItemCount(); i++)
    {
        auto *item = static_cast<TrapItem *>(log->topLevelItem(i));
        const QByteArray line =
            QJsonDocument(item->ToStorageJson()).toJson(QJsonDocument::Compact);
        if (file.write(line) != line.size() || file.write("\n") != 1)
        {
            file.cancelWriting();
            return;
        }
        count++;
    }
    if (file.commit())
    {
        stored_count_ = count;
        RestrictToOwner(TrapLogPath());
    }
}

void Trap::ClearStoredTraps()
{
    QFile::remove(TrapLogPath());
    stored_count_ = 0;
}

void Trap::ApplyFilter()
{
    const QString filter = s->MainUI()->TrapFilter->text();
    QTreeWidget *log = s->MainUI()->TrapLog;
    for (int i = 0; i < log->topLevelItemCount(); i++)
    {
        auto *item = static_cast<TrapItem *>(log->topLevelItem(i));
        item->setHidden(!item->MatchesFilter(filter));
    }
}

void Trap::SaveSuppressionRules()
{
    QSettings settings;
    settings.setValue("network/trapsuppress", suppression_rules_);
    settings.setValue("network/trapdelay", delay_rules_);
    settings.setValue("network/trapcancel", cancel_rules_);
    settings.sync();
}

void Trap::Export(const QList<TrapItem *> &traps)
{
    if (traps.isEmpty())
    {
        QMessageBox::information(s->MainWindow(), tr("Export traps"),
                                 tr("There is no trap to export."));
        return;
    }

    const QString csvFilter = tr("CSV file (*.csv)");
    const QString jsonFilter = tr("JSON file (*.json)");
    QString chosenFilter = csvFilter;

    const QString suggested = QStringLiteral("snmpb-traps-%1")
        .arg(QDateTime::currentDateTime().toString(QStringLiteral("yyyyMMdd-HHmmss")));

    QString filename = QFileDialog::getSaveFileName(
        s->MainWindow(), tr("Export traps"), AppPaths::ExportFilePath(suggested),
        csvFilter + QStringLiteral(";;") + jsonFilter, &chosenFilter);

    if (filename.isEmpty())
        return;

    const bool asJson = (chosenFilter == jsonFilter)
                        || filename.endsWith(QLatin1String(".json"),
                                             Qt::CaseInsensitive);

    if (QFileInfo(filename).suffix().isEmpty())
        filename += asJson ? QStringLiteral(".json") : QStringLiteral(".csv");

    // QSaveFile stages to a temporary file and renames it over the
    // target on commit(): a short write or a full disk leaves any
    // previous export intact instead of a truncated file (the export is
    // often the only copy of the log if the user then clears it).
    QSaveFile file(filename);
    if (!file.open(QIODevice::WriteOnly))
    {
        QMessageBox::critical(s->MainWindow(), tr("Export traps"),
                              tr("Cannot write %1: %2")
                              .arg(filename, file.errorString()));
        return;
    }

    QByteArray data;

    if (asJson)
    {
        QJsonArray array;
        for (TrapItem *trap : traps)
            array.append(trap->ToJson());

        QJsonObject root;
        root.insert(QStringLiteral("format"), QStringLiteral("snmpb-trap-export"));
        root.insert(QStringLiteral("format_version"), 1);
        root.insert(QStringLiteral("producer"),
                    QStringLiteral("SnmpB ") + QStringLiteral(SNMPB_VERSION_STRING));
        root.insert(QStringLiteral("generated"),
                    QDateTime::currentDateTimeUtc().toString(Qt::ISODate));
        root.insert(QStringLiteral("traps"), array);

        data = QJsonDocument(root).toJson(QJsonDocument::Indented);
    }
    else
    {
        QStringList header = trapColumns() + identityColumns() + contextColumns()
                             + bindingColumns();

        QList<QStringList> rows;
        for (TrapItem *trap : traps)
            trap->AppendCsvRows(rows);

        // Keep the file rectangular: a notification always occupies exactly
        // one row per binding, whatever the log's column count does.
        for (QStringList &row : rows)
        {
            while (row.size() < header.size())
                row << QString();
            if (row.size() > header.size())
                row = row.mid(0, header.size());
        }

        data = SnmpBExport::toCsv(header, rows);
    }

    if (file.write(data) != data.size() || !file.commit())
    {
        QMessageBox::critical(s->MainWindow(), tr("Export traps"),
                              tr("Cannot write %1: %2")
                              .arg(filename, file.errorString()));
        return;
    }
}
