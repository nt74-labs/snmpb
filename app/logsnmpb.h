// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef LOGSNMPB_H
#define LOGSNMPB_H

#include <QSettings>
#include <QPlainTextEdit>
#include <QScrollBar>

#include "snmpb.h"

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

#endif
