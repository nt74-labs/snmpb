// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include "mibbackend.h"
#include "snmpcompat.h"
#include "trap.h"
#include "agent.h"
#include "detailstyle.h"
#include "syntaxnames.h"
#include "preferences.h"
#include "export.h"
#include "uimetrics.h"

#include <QBrush>
#include <QColor>
#include <QHeaderView>
#include <QCoreApplication>
#include <QDateTime>
#include <QFile>
#include <QFileDialog>
#include <QSaveFile>
#include <QJsonArray>
#include <QSettings>
#include <QJsonDocument>
#include <QJsonObject>
#include <QMenu>
#include <QMessageBox>

namespace
{
// The trap log keeps the newest 10 000 notifications; see Trap::Add.
constexpr int kMaxTrapLog = 10000;
}

TrapItem::TrapItem(Oid &id, QTreeWidget* parent, const QStringList &values,
                   QString community, QString seclevel, 
                   QString ctxname, QString ctxid, QString msgid,
                   const QString &enterprise, bool expand,
                   const QString &error):
                   QTreeWidgetItem(parent, values)
{
    oid = id;
    
    _community = community;
    _seclevel = seclevel;
    _ctxname = ctxname;
    _ctxid = ctxid;
    _msgid = msgid;
    _enterprise = enterprise;
    _error = error;

    _expand = expand;
}

// The bindings were copied as Vb objects at arrival time (the PDU's Vbs do
// not outlive the callback); they are ours, and the tree item's tree does
// not know about them.
TrapItem::~TrapItem()
{
    qDeleteAll(content);
    content.clear();
}

void TrapItem::PrintProperties(QString& text)
{
    const MibNodeInfo *Node = nullptr;
    const int oidlen = oid.len();

    if (oidlen > 0)
    {
        QVector<quint32> subids;
        subids.reserve(oidlen);
        for (int idx = 0; idx < oidlen; idx++)
            subids.append(oid[idx]);
        Node = Mib()->NodeByOid(subids);
        if (Node && (Node->Kind() != MibKind::Notification))
            Node = nullptr;
    }

    // A notification whose module is not loaded would blank this pane,
    // hiding exactly what arrived. The OID itself, and a v1 trap's
    // enterprise, are still honest facts worth the space.
    if (!Node && _enterprise.isEmpty())
        return;
        
    // Create a table and add elements ...
    text = QString("<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\" align=\"left\">");  
       
    if (Node)
    {
    // Add the name
    text += tr("<tr><td><b>Name:</b></td><td><font color=#009000><b>%1</b></font></td>")
            .arg(Node->Name().toHtmlEscaped());
	   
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
        text += tr("<tr><td><b>Reference:</b></td><td><font face=fixed color=blue>");
        text += Qt::convertFromPlainText (Node->Reference());
        text += tr("</font></td></tr>");
    }
       
    // Add the description
    text += tr("<tr><td><b>Description:</b></td><td><font face=fixed color=blue>");
    text += Qt::convertFromPlainText (Node->Description());
    text += tr("</font></td></tr>");
    }
    else
    {
        // No loaded module names this notification: the raw OID is all
        // this pane can say without pretending.
        text += tr("<tr><td><b>Oid:</b></td><td>%1</td></tr>")
                .arg(QString::fromLatin1(oid.get_printable()));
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
     
    QString bd_title = tr("Bindings (%1)").arg(content.count());
    QTreeWidgetItem *bd = new QTreeWidgetItem(TrapContent, QStringList(bd_title));
    bd->setExpanded(_expand);
 
    Vb *vb;
    Oid id;
    QString bd_val;
   
    for (int i = 0; i < content.count(); i++) 
    {    
        vb = content[i];
        bd_val = QString("");
        vb->get_oid(id);
        
        const MibNodeInfo *node = Agent::GetNodeFromOid(id);
        if (node)
        {
            // Print the OID part
            bd_val += QString("#%1 %2").arg(i)
                      .arg(MibNameWithInstance(node,
                                QString::fromLatin1(vb->get_printable_oid())));
            
            // Print the value part
            bd_val += QString(": %1").arg(Agent::GetPrintableValue(node, vb));            
        }
        else
        {
            /* Unknown OID */
            bd_val += QString("#%1 %2: %3").arg(i).arg(vb->get_printable_oid())
                                           .arg(vb->get_printable_value());
        }
        
        new QTreeWidgetItem(bd, QStringList(bd_val));
    }
}

void TrapItem::AddVarBind(Vb& vb)
{
    content.append(new Vb(vb));
}
   
Trap::Trap(Snmpb *snmpb)
{
    s = snmpb;
 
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
                << QStringLiteral("65535");
    UiMetrics::SizeColumns(s->MainUI()->TrapLog->header(), trapsamples, 8);

    // Remember the widths the user dragged, like any list view. The trap log is
    // not part of a document, so the state belongs to the application, not to a
    // session file; it is written while the widgets still exist.
    const QByteArray saved_header =
        QSettings().value("ui/traplog/header-v1").toByteArray();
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
                    "ui/traplog/header-v1",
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

    SetListenStatus();
}

void Trap::SetListenStatus()
{
    s->MainUI()->TrapLogL->setText(
        tr("Trap log (%1)").arg(s->AgentObj()->GetTrapReceiverStatus()));
}

TrapItem* Trap::Add(Oid &id, const QStringList &values,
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
    TrapItem *ti = new TrapItem(id, s->MainUI()->TrapLog, 
                                values, community, seclevel, 
                                ctxname, ctxid, msgid, enterprise,
                                s->PreferencesObj()->GetExpandTrapBinding(),
                                error);
    
    return (ti);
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
QString rawValue(Vb *vb)
{
    switch (vb->get_syntax())
    {
    case sNMP_SYNTAX_INT32:
    {
        long value = 0;
        vb->get_value(value);
        return QString::number(value);
    }
    case sNMP_SYNTAX_CNTR32:
    case sNMP_SYNTAX_GAUGE32:
    case sNMP_SYNTAX_TIMETICKS:
    {
        unsigned long value = 0;
        vb->get_value(value);
        return QString::number(value);
    }
    case sNMP_SYNTAX_CNTR64:
    {
        Counter64 value;
        if (vb->get_value(value) != SNMP_CLASS_SUCCESS)
            return QString();
        return QString::number(snmpb::Counter64ToULL(value));
    }
    case sNMP_SYNTAX_OCTETS:
    {
        OctetStr value;
        if (vb->get_value(value) != SNMP_CLASS_SUCCESS)
            return QString();

        const QByteArray raw(reinterpret_cast<const char *>(value.data()),
                             (int) value.len());
        return SnmpBExport::needsHex(raw) ? SnmpBExport::hexBytes(raw)
                                          : QString();
    }
    case sNMP_SYNTAX_IPADDR:
    case sNMP_SYNTAX_OPAQUE:
    {
        OctetStr value;
        if (vb->get_value(value) != SNMP_CLASS_SUCCESS)
            return QString();

        const QByteArray raw(reinterpret_cast<const char *>(value.data()),
                             (int) value.len());
        return SnmpBExport::hexBytes(raw);
    }
    case sNMP_SYNTAX_OID:
    {
        Oid value;
        if (vb->get_value(value) != SNMP_CLASS_SUCCESS)
            return QString();
        return QString(value.get_printable());
    }
    default:
        return QString();
    }
}

// MIB name plus the instance suffix, the same shape the MIB tree shows.
QString bindingName(const MibNodeInfo *node, Oid &id)
{
    // An unresolved binding keeps the column empty: its numeric OID is
    // already in binding_oid, and duplicating it would look like a name.
    if (!node)
        return QString();

    return MibNameWithInstance(node, QString::fromLatin1(id.get_printable()));
}

// index, oid, name, type, value, raw -- one entry per binding.
QList<QStringList> extractBindings(const QList<Vb *> &content)
{
    QList<QStringList> bindings;

    for (int i = 0; i < content.count(); i++)
    {
        Vb *vb = content.at(i);
        Oid id;
        vb->get_oid(id);

        const MibNodeInfo *node = Agent::GetNodeFromOid(id);
        const QString rendered = Agent::GetPrintableValue(node, vb);

        QStringList binding;
        binding << QString::number(i)
                << QString(id.get_printable())
                << bindingName(node, id)
                << SyntaxNames::CsvField(vb->get_syntax())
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
        << QStringLiteral("agent_port");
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
    return QString(oid.get_printable());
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
    trap.insert(QStringLiteral("community"), _community);
    trap.insert(QStringLiteral("security_level"), _seclevel);
    trap.insert(QStringLiteral("context_name"), _ctxname);
    trap.insert(QStringLiteral("context_engine_id"), _ctxid);
    trap.insert(QStringLiteral("message_id"), _msgid);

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
    selected->setEnabled(!s->MainUI()->TrapLog->selectedItems().isEmpty());
    menu.addSeparator();
    QAction *clear = menu.addAction(tr("Clear Log"));
    clear->setEnabled(!s->MainUI()->TrapLog->topLevelItemCount());

    QAction *chosen = menu.exec(s->MainUI()->TrapLog->viewport()->mapToGlobal(pos));

    if (chosen == all)
        ExportAllTraps();
    else if (chosen == selected)
        ExportSelectedTraps();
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
        s->MainWindow(), tr("Export traps"), suggested,
        csvFilter + QStringLiteral(";;") + jsonFilter, &chosenFilter);

    if (filename.isEmpty())
        return;

    const bool asJson = (chosenFilter == jsonFilter)
                        || filename.endsWith(QLatin1String(".json"),
                                             Qt::CaseInsensitive);

    if (!filename.contains(QLatin1Char('.')))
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
