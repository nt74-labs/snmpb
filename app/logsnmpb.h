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
#ifndef LOGSNMPB_H
#define LOGSNMPB_H

#include <qsettings.h>
#include <qplaintextedit.h>
#include <QScrollBar>

#include "snmpb.h"
#include "snmp_pp/snmp_pp.h"
#include "snmp_pp/log.h"

class QCheckBox;

class LogSnmpb: public QObject
{
    Q_OBJECT
    
public:
    LogSnmpb(Snmpb *snmpb);
    
protected slots:
    void SetLoggingState ( int state );
    void SetErrorLevelState ( int state );
    void SetWarningLevelState ( int state );
    void SetEventLevelState ( int state );
    void SetInfoLevelState ( int state );
    void SetDebugLevelState ( int state );

private:
    // QCheckBox::stateChanged(int) is deprecated from Qt 6.9 in favour of
    // checkStateChanged(Qt::CheckState); Debian 13 backports both into
    // its "6.8.2", a stock upstream 6.8 LTS has neither. The helper probes
    // availability and keeps the six call sites single-line; the
    // CheckState converts to the int these slots have always taken
    // (same numerics: Unchecked=0, Checked=2).
    template<typename Slot>
    void ConnectStateCheck(QCheckBox *box, Slot slot);

    Snmpb *s;
    QSettings *settings;
};

class SnmpbAgentLog: public QObject, public AgentLog
{
    Q_OBJECT

public:
    SnmpbAgentLog(QPlainTextEdit *out)
        : out(out)
    {
    }

    ~SnmpbAgentLog() {}

    LogEntry* create_log_entry(const char * const name, unsigned char t) const
    {
        return new LogEntryImpl(name, t);
    }

    AgentLog& operator+=(const LogEntry *log)
    {
        // appendPlainText scrolls the view to the appended line. While debug
        // output streams in, that yanks the reader back to the tail on every
        // line, which makes the older entries unreadable. Follow the tail
        // only when the view is already at it; otherwise keep the reading
        // position exactly where the user left it.
        QScrollBar *bar = out->verticalScrollBar();
        const bool at_tail = bar->value() >= bar->maximum() - 1;
        const int position = bar->value();

        out->appendPlainText(log->get_value());

        if (!at_tail)
            bar->setValue(position);
        return *this;
    }

private:
    // Plain text with a bounded document, not a rich QTextEdit: a debugger
    // session can produce hundreds of thousands of lines, a QTextEdit lays
    // them out lazily and the cost lands as a multi-second freeze the moment
    // the Log tab is painted, plus memory that grows for as long as the
    // application runs. appendPlainText + maximumBlockCount keep the cost of
    // one line constant and drop the oldest lines beyond the cap.
    QPlainTextEdit *out;
};

#endif /* LOGSNMPB_H */

