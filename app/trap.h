// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
/*
    Copyright (C) 2004-2011 Martin Jolicoeur (snmpb1@gmail.com) 

    This file is part of the SnmpB project 
    (http://sourceforge.net/projects/snmpb)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/
#ifndef TRAP_H
#define TRAP_H

#include <QTreeWidgetItem>
#include <QCoreApplication>

#include "snmpb.h"

#include "snmp_pp/snmp_pp.h"


class TrapItem : public QTreeWidgetItem
{
    Q_DECLARE_TR_FUNCTIONS(TrapItem)

public:
    // @p error is empty for a notification that was decoded normally. A
    // notification that could not be decoded (unknown USM user, bad digest)
    // still gets a row -- "nothing arrives" and "arrives and is rejected" must
    // not look the same -- and this is the full reason, shown in the content
    // pane where the log column is too narrow to read it.
    TrapItem(Oid &id, QTreeWidget* parent, const QStringList &values,
             QString community, QString seclevel,
             QString ctxname, QString ctxid, QString msgid, bool expand,
             const QString &error = QString());
    ~TrapItem() override;

    void PrintProperties(QString& text);
    void PrintContent(QTreeWidget* TrapContent);
    void AddVarBind(Vb& vb);

    // Adds a reason to a notification that needs one (a rejected message, an
    // INFORM that could not be answered). Read by PrintContent().
    void SetError(const QString &error) { _error = error; }

    // Export support. One CSV row per binding (spreadsheet friendly); one JSON
    // object per notification with its bindings nested.
    QString NotificationOid(void);
    void AppendCsvRows(QList<QStringList> &rows);
    QJsonObject ToJson(void);
    
private:
    Oid oid;
    QString _community;
    QString _seclevel;
    QString _ctxname;
    QString _ctxid;
    QString _msgid;

    bool _expand;

    QList<Vb*> content;
    QString _error;
};

class Trap: public QObject
{
    Q_OBJECT
    
public:
    Trap(Snmpb *snmpb);
    // Puts the receiver state in the panel heading: where notifications are
    // arriving, or why they are not.
    void SetListenStatus(void);
    TrapItem* Add(Oid &id, const QStringList &values, 
                  QString &community, QString &seclevel,
                  QString &ctxname, QString &ctxid, QString &msgid,
                  const QString &error = QString());
    
protected slots:
    void SelectedTrap( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void TrapContextMenu(const QPoint &pos);

public slots:
    // Fired from Snmpb's File menu, across classes: a pointer-to-member
    // connect cannot reach a protected slot, and this one is genuine
    // public interface.
    void ExportAllTraps(void);

protected slots:
    void ExportSelectedTraps(void);
    
signals:
    void TrapProperties(const QString& text);
    
private:
    void Export(const QList<TrapItem *> &traps);

private:
    Snmpb *s;
};

#endif /* TRAP_H */
