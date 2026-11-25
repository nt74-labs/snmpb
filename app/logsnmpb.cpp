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
#include "logsnmpb.h"
#include <type_traits>

namespace {
// QCheckBox::stateChanged(int) is deprecated from Qt 6.9 in favour of
// checkStateChanged(Qt::CheckState). Debian 13 backports both the new
// signal and the deprecation marker into its "6.8.2", while a stock
// upstream 6.8 LTS has neither: availability is probed, not assumed
// from the version number.
template<typename, typename = void>
struct HasCheckStateChanged : std::false_type {};

template<typename T>
struct HasCheckStateChanged<T, std::void_t<decltype(&T::checkStateChanged)>>
    : std::true_type {};
}

// One helper keeps the six call sites single-line. The CheckState converts
// to the int these slots have always taken, with the same numerics
// (Unchecked=0, Checked=2). The helper is a template and the probe picks
// the branch at compile time, so no supported platform ever runs the
// stateChanged connect: current upstream (>= 6.9) and Debian's backported
// "6.8.2" both provide checkStateChanged. The old name still has to parse
// for a stock upstream 6.8 LTS, and parsing it in headers that deprecate
// it warns -- hence the pragma around exactly that one line, the same
// shape as the OpenSSL deprecation regions in tlssupport.cpp.
template<typename Slot>
void LogSnmpb::ConnectStateCheck(QCheckBox *box, Slot slot)
{
    if constexpr (HasCheckStateChanged<QCheckBox>::value)
        connect(box, &QCheckBox::checkStateChanged, this, slot);
    else
    {
        QT_WARNING_PUSH
        QT_WARNING_DISABLE_DEPRECATED
        connect(box, &QCheckBox::stateChanged, this, slot);
        QT_WARNING_POP
    }
}

LogSnmpb::LogSnmpb(Snmpb *snmpb)
{
    s = snmpb;

    settings = new QSettings(s->GetLogConfigFile(), QSettings::IniFormat, this);
 
    ConnectStateCheck(s->MainUI()->LogEnable, &LogSnmpb::SetLoggingState);
    ConnectStateCheck(s->MainUI()->LogError, &LogSnmpb::SetErrorLevelState);
    ConnectStateCheck(s->MainUI()->LogWarning,
                      &LogSnmpb::SetWarningLevelState);
    ConnectStateCheck(s->MainUI()->LogEvent, &LogSnmpb::SetEventLevelState);
    ConnectStateCheck(s->MainUI()->LogInfo, &LogSnmpb::SetInfoLevelState);
    ConnectStateCheck(s->MainUI()->LogDebug, &LogSnmpb::SetDebugLevelState);

    // Initialize SNMP++ logging system
    DefaultLog::init(new SnmpbAgentLog(s->MainUI()->LogOutput));

    // The document keeps the newest 10 000 blocks and drops the oldest: the
    // log must cost the same in hour one and hour fifty. At the debug level
    // snmp++ writes several lines per request, so a polling session outgrows
    // any unbounded widget; the tail is the part a reader needs. Measured
    // (offscreen, 100k lines appended): capped plain text shows instantly
    // (20 ms) and appends flat at ~0.2 ms/line; the old unbounded QTextEdit
    // needed 4.3 s to lay out 200k lines on first paint and 200 MB RSS.
    s->MainUI()->LogOutput->setMaximumBlockCount(10000);

    // Load preferences from file
    bool logenable = settings->value("logenable", true).toBool();
    s->MainUI()->LogEnable->setCheckState((logenable == true)?
                                           Qt::Checked:Qt::Unchecked);
    bool logerror = settings->value("logerror", true).toBool();
    s->MainUI()->LogError->setCheckState((logerror == true)?
                                          Qt::Checked:Qt::Unchecked);
    bool logwarning = settings->value("logwarning", true).toBool();
    s->MainUI()->LogWarning->setCheckState((logwarning == true)?
                                            Qt::Checked:Qt::Unchecked);
    bool logevent = settings->value("logevent", true).toBool();
    s->MainUI()->LogEvent->setCheckState((logevent == true)?
                                          Qt::Checked:Qt::Unchecked);
    bool loginfo = settings->value("loginfo", true).toBool();
    s->MainUI()->LogInfo->setCheckState((loginfo == true)?
                                         Qt::Checked:Qt::Unchecked);
    bool logdebug = settings->value("logdebug", false).toBool();
    s->MainUI()->LogDebug->setCheckState((logdebug == true)?
                                          Qt::Checked:Qt::Unchecked);

    SetLoggingState (s->MainUI()->LogEnable->checkState());
}

void LogSnmpb::SetLoggingState ( int state )
{
    if (state == Qt::Checked)
    {
        s->MainUI()->LogOutput->setEnabled(true);
        s->MainUI()->LogLevels->setEnabled(true);

        SetErrorLevelState(s->MainUI()->LogError->checkState());
        SetWarningLevelState(s->MainUI()->LogWarning->checkState());
        SetEventLevelState(s->MainUI()->LogEvent->checkState());
        SetInfoLevelState(s->MainUI()->LogInfo->checkState());
        SetDebugLevelState(s->MainUI()->LogDebug->checkState());
    }
    else 
    if (state == Qt::Unchecked)
    {
        s->MainUI()->LogOutput->setEnabled(false);
        s->MainUI()->LogLevels->setEnabled(false);

        for (int i = 1; i <= LOG_TYPES; i++)
            DefaultLog::log()->set_filter(i<<4, 0); 
    }

    settings->setValue("logenable", (state == Qt::Checked) ? true: false);
}

void LogSnmpb::SetErrorLevelState ( int state )
{
    if (state == Qt::Checked)
    {
        DefaultLog::log()->set_filter(ERROR_LOG, 15); 
    }
    else 
    if (state == Qt::Unchecked)
    {
        DefaultLog::log()->set_filter(ERROR_LOG, 0); 
    }

    settings->setValue("logerror", (state == Qt::Checked) ? true: false);
}

void LogSnmpb::SetWarningLevelState ( int state )
{
    if (state == Qt::Checked)
    {
        DefaultLog::log()->set_filter(WARNING_LOG, 15); 
    }
    else 
    if (state == Qt::Unchecked)
    {
        DefaultLog::log()->set_filter(WARNING_LOG, 0); 
    }

    settings->setValue("logwarning", (state == Qt::Checked) ? true: false);
}

void LogSnmpb::SetEventLevelState ( int state )
{
    if (state == Qt::Checked)
    {
        DefaultLog::log()->set_filter(EVENT_LOG, 15); 
    }
    else 
    if (state == Qt::Unchecked)
    {
        DefaultLog::log()->set_filter(EVENT_LOG, 0); 
    }

    settings->setValue("logevent", (state == Qt::Checked) ? true: false);
}

void LogSnmpb::SetInfoLevelState ( int state )
{
    if (state == Qt::Checked)
    {
        DefaultLog::log()->set_filter(INFO_LOG, 15); 
    }
    else 
    if (state == Qt::Unchecked)
    {
        DefaultLog::log()->set_filter(INFO_LOG, 0); 
    }

    settings->setValue("loginfo", (state == Qt::Checked) ? true: false);
}

void LogSnmpb::SetDebugLevelState ( int state )
{
    if (state == Qt::Checked)
    {
        DefaultLog::log()->set_filter(DEBUG_LOG, 15); 
    }
    else 
    if (state == Qt::Unchecked)
    {
        DefaultLog::log()->set_filter(DEBUG_LOG, 0); 
    }

    settings->setValue("logdebug", (state == Qt::Checked) ? true: false);
}

