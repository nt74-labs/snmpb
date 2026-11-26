// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <qapplication.h>
#include <qstring.h>
#include "snmpb.h"
#include "mibeditor.h"

extern QString file_to_open;

// For MACOSX: when double-clicking on an associated file, the OS will send 
// an event to the app instead of passing the file as a parameter: 
// we have to process the event here.
class SnmpBApplication : public QApplication
{
    Q_OBJECT

public:
    SnmpBApplication(int & argc, char ** argv): QApplication(argc, argv)
    {
    }

protected:
    bool event(QEvent *event)
    {
        switch (event->type()) {
        case QEvent::FileOpen:
            file_to_open = ((QFileOpenEvent *)event)->file();
            return true;
        default:
            return QApplication::event(event);
        }
    }
};
