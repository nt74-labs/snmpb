// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef LOGSNMPB_H
#define LOGSNMPB_H

#include <QSettings>
#include <QPlainTextEdit>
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
        // snmp++ calls this sink from whatever thread ran the request --
        // the discovery worker is the standing case, and its USM warnings
        // ("User unknown" at the configured level) are what makes a scan
        // light this up. Even reading the scroll position is a widget
        // call, so nothing touches the widget on the calling thread: the
        // line is copied out (the entry belongs to the caller), and the
        // whole append runs queued on the widget's own thread. The same
        // holds when the log fires on the GUI thread itself; the line then
        // appears on the next spin of the event loop, in FIFO with the
        // rest. A widget destroyed during shutdown purges its pending
        // events, so the queued append never lands on a dangling target.
        const QString line = QString::fromUtf8(log->get_value());
        // MSVC in C++17 mode rejects capturing a member by name (C3480: a
        // lambda capture must be a variable from an enclosing function
        // scope; GCC and Clang accept it, so the Linux and macOS builds
        // never met this). A local copy of the pointer is portable and
        // carries the same guarantee: the queued event is purged when
        // the widget -- the receiver -- is destroyed.
        QPlainTextEdit *const dest = out;
        QMetaObject::invokeMethod(
            out,
            [dest, line]()
            {
                // appendPlainText scrolls the view to the appended line.
                // While debug output streams in, that yanks the reader back
                // to the tail on every line, which makes the older entries
                // unreadable. Follow the tail only when the view is already
                // at it; otherwise keep the reading position exactly where
                // the user left it.
                QScrollBar *bar = dest->verticalScrollBar();
                const bool at_tail = bar->value() >= bar->maximum() - 1;
                const int position = bar->value();

                dest->appendPlainText(line);

                if (!at_tail)
                    bar->setValue(position);
            },
            Qt::QueuedConnection);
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

