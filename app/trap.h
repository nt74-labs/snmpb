// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef TRAP_H
#define TRAP_H

#include <QTreeWidgetItem>
#include <QCoreApplication>

#include "snmpb.h"

#include "snmpengine.h"
#include "snmpengine.h"

class TrapHook;


class TrapItem : public QTreeWidgetItem
{
    Q_DECLARE_TR_FUNCTIONS(TrapItem)

public:
    // @p error is empty for a notification that was decoded normally. A
    // notification that could not be decoded (unknown USM user, bad digest)
    // still gets a row -- "nothing arrives" and "arrives and is rejected" must
    // not look the same -- and this is the full reason, shown in the content
    // pane where the log column is too narrow to read it.
    // @p enterprise carries a v1 trap's enterprise OID, read from the Pdu;
    // every other kind of notification passes an empty string and the
    // properties pane omits the row.
    TrapItem(const QString &notifyId, QTreeWidget* parent,
             const QStringList &values,
             QString community, QString seclevel,
             QString ctxname, QString ctxid, QString msgid,
             const QString &enterprise, bool expand,
             const QString &error = QString());
    ~TrapItem() override;

    void PrintProperties(QString& text);
    void PrintContent(QTreeWidget* TrapContent);
    void AddVarBind(const SnmpB::EngineVb &vb);

    // Adds a reason to a notification that needs one (a rejected message, an
    // INFORM that could not be answered). Read by PrintContent().
    void SetError(const QString &error) { _error = error; }

    // Severity follows the notification OID; a rejected message is an Error.
    QString SeverityText() const;
    // Acknowledgment lives in the saved log and in exports.
    bool IsAcknowledged() const { return _acknowledged; }
    void SetAcknowledged(bool acknowledged);
    QString AckText() const;
    bool MatchesFilter(const QString &filter) const;
    void SetSuppressedBy(const QString &rule) { _suppressed_by = rule; }
    QString SuppressedBy() const { return _suppressed_by; }
    QStringList BindingTexts() const;
    // Export support. One CSV row per binding (spreadsheet friendly); one JSON
    // object per notification with its bindings nested.
    QString NotificationOid();
    void AppendCsvRows(QList<QStringList> &rows);
    QJsonObject ToJson();
    // Persistence uses the typed varbinds, not the export's rendered text:
    // a restored row must still format the way a live one does.
    QJsonObject ToStorageJson() const;
    static TrapItem *FromStorageJson(const QJsonObject &object,
                                     QTreeWidget *parent, bool expand);
    
private:
    QString oid;    // the notification's trap OID, dotted-numeric
    QString _community;
    QString _seclevel;
    QString _ctxname;
    QString _ctxid;
    QString _msgid;
    QString _enterprise;

    bool _expand;

    QList<SnmpB::EngineVb> content;
    QString _error;
    bool _acknowledged = false;
    QString _suppressed_by;
};

class Trap: public QObject
{
    Q_OBJECT
    
public:
    Trap(Snmpb *snmpb);
    // Puts the receiver state in the panel heading: where notifications are
    // arriving, or why they are not.
    void SetListenStatus();
    TrapItem* Add(const QString &notifyId, const QStringList &values,
                  QString &community, QString &seclevel,
                  QString &ctxname, QString &ctxid, QString &msgid,
                  const QString &enterprise = QString(),
                  const QString &error = QString());
    // Called once the item is fully populated (bindings and INFORM status),
    // so the notification command sees the same data the log/export has.
    void NotificationComplete(TrapItem *item);
    void ReloadNotificationHook();
    
protected slots:
    void SelectedTrap( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void TrapContextMenu(const QPoint &pos);
public slots:
    // Fired from Snmpb's File menu, across classes: a pointer-to-member
    // connect cannot reach a protected slot, and this one is genuine
    // public interface.
    void ExportAllTraps();

protected slots:
    void ExportSelectedTraps();
    
signals:
    void TrapProperties(const QString& text);
    
private:
    void ClearLog();
    void Export(const QList<TrapItem *> &traps);
    void LoadStoredTraps();
    void AppendStoredTrap(TrapItem *item);
    void CompactStoredTraps();
    void ClearStoredTraps();
    void ApplyFilter();
    void SaveSuppressionRules();

private:
    Snmpb *s;
    TrapHook *hook = nullptr;
    int stored_count_ = 0;
    QStringList suppression_rules_;
    QStringList delay_rules_;
    QStringList cancel_rules_;
};

#endif /* TRAP_H */
