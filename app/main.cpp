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
#include <qapplication.h>
#include <qmainwindow.h>
#include <QCommandLineParser>
#include <QDebug>
#include <QDir>
#include <QTimer>
#include <QTranslator>
#include <QLibraryInfo>
#include <csignal>
#include <cstdio>
#include <QWidget>
#include <snmp_pp/auth_priv.h>
#include "snmpb.h"
#include "appstyle.h"
#include "mibeditor.h"
#include "uimetrics.h"
#include "snmpbapp.h"

QString file_to_open;

int main( int argc, char ** argv )
{
#ifndef Q_OS_WIN
    // A TCP agent that reboots closes the connection; the next write raises
    // SIGPIPE, whose default action terminates the process. The transport
    // reports the write error as an SNMP result instead, which is what a GUI
    // needs. Windows sockets return WSAECONNRESET and have no SIGPIPE.
    std::signal(SIGPIPE, SIG_IGN);
#endif

    // QApplication must exist before any widget is constructed.
    SnmpBApplication app( argc, argv );

    // Control and dialogue metrics, installed before the first widget exists so
    // every menu, combo box and dialogue inherits them.
    UiMetrics::Install(app);

    // The application-wide look (Fusion base, chevron branches, soft
    // selection, palette-derived stylesheet). Also before the first widget:
    // a style installed later leaves the early windows on the platform style.
    AppStyle::Install(app);

    // OpenSSL 3 loads its provider modules from the MODULESDIR compiled into
    // libcrypto, which is the build machine's prefix.  The macOS bundle ships
    // them under Contents/Resources/ossl-modules instead.  This has to happen
    // after QApplication exists (applicationDirPath() needs it) but before
    // Snmpb is constructed, because that is where snmp++ initialises OpenSSL.
    // Without it, SNMPv3 DES -- the only privacy protocol some agents offer --
    // fails at connect time on a machine that has no Homebrew.
#if defined(Q_OS_MACOS)
    {
        // Cleaned, not concatenated: the environment variable is a path like
        // any other, and "Contents/MacOS/../Resources" is not what a bug
        // report should have to quote back at us.
        const QString modules = QDir::cleanPath(
            QCoreApplication::applicationDirPath() +
            QStringLiteral("/../Resources/ossl-modules"));
        if (QDir(modules).exists())
            qputenv("OPENSSL_MODULES", modules.toLocal8Bit());
    }
#endif

    app.setApplicationName("SnmpB");
    app.setApplicationDisplayName("SnmpB");
    app.setApplicationVersion(QStringLiteral(SNMPB_VERSION_STRING));
    app.setOrganizationName("SnmpB");
    app.setOrganizationDomain("snmpb.org");
    // Matches org.snmpb.SnmpB.desktop so that Wayland/GNOME associate the
    // window with the installed .desktop entry and its icon.
    app.setDesktopFileName("org.snmpb.SnmpB");

    QCommandLineParser parser;
    parser.setApplicationDescription(
        QObject::tr("SNMP MIB browser, editor and trap receiver"));
    parser.addHelpOption();
    parser.addVersionOption();
    parser.addPositionalArgument(
        "file", QObject::tr("MIB module file to open in the editor"), "[file]");
    parser.process(app);

    const QStringList positional = parser.positionalArguments();
    if (!positional.isEmpty())
        file_to_open = positional.first();

    // Qt translations. load() is [[nodiscard]]: a missing catalog is normal
    // on minimal installs, but it stays observable at debug level instead of
    // being swallowed.
    QTranslator l10n_qt;
    if (!l10n_qt.load("qt_" + QLocale::system().name(),
                      QLibraryInfo::path(QLibraryInfo::TranslationsPath)))
        qDebug() << "SnmpB: no Qt translation catalog for"
                 << QLocale::system().name();
    app.installTranslator(&l10n_qt);

    // SnmpB translations
    QTranslator l10n_app;
    if (!l10n_app.load(":/i18n/snmpb." + QLocale::system().name()))
        qDebug() << "SnmpB: no SnmpB translation catalog for"
                 << QLocale::system().name();
    app.installTranslator(&l10n_app);

    // Keyboard audit hook (Phase 6). With SNMPB_FOCUS_TRACE=1 every focus stop
    // is printed with the dialog it belongs to, so "operable without a mouse"
    // becomes a list a script can diff against the form's widgets instead of
    // something a screenshot has to be squinted at. Debug aid only: it is inert
    // unless the variable is set.
    if (qEnvironmentVariableIsSet("SNMPB_FOCUS_TRACE"))
    {
        QObject::connect(&app, &QApplication::focusChanged,
                         [](QWidget *, QWidget *now) {
            if (!now)
                return;
            QWidget *top = QApplication::activeModalWidget();
            if (!top)
                top = QApplication::activeWindow();
            std::fprintf(stderr, "focus: %s %s/%s\n",
                         now->metaObject()->className(),
                         top ? top->objectName().toUtf8().constData() : "none",
                         now->objectName().toUtf8().constData());
            std::fflush(stderr);
        });
    }

    int exit_code = 0;
    {
        Snmpb snmpb;

        QMainWindow mw;
        snmpb.BindToGUI(&mw);
        mw.show();
        app.connect(&app, &QApplication::lastWindowClosed, &app,
                    &QCoreApplication::quit);

        // Automated-run hook (Phase 7 resource measurements, sanitizer leak
        // checks). SNMPB_AUTO_QUIT_MS=<milliseconds> quits through the normal
        // exit path -- destructors, snmp++/net-snmp finalisation, LeakSanitizer
        // -- after the delay, instead of waiting for a window close that a
        // headless harness cannot always deliver. Inert unless the variable
        // is set; the same pattern as SNMPB_FOCUS_TRACE.
        const QString auto_quit = qEnvironmentVariable("SNMPB_AUTO_QUIT_MS");
        if (!auto_quit.isEmpty())
        {
            bool ok = false;
            const int msec = auto_quit.toInt(&ok);
            if (ok && msec >= 0)
                QTimer::singleShot(msec, &app, &QCoreApplication::quit);
        }

        // Load a file specified as argument (or by Finder) in the Mib Editor
        if (!file_to_open.isEmpty())
        {
            snmpb.MibEditorObj()->MibFileOpen(file_to_open);
            snmpb.ShowEditorTab();
        }

        exit_code = app.exec();
    }

    // snmp++ loads the OpenSSL 3 "legacy" provider from the first AuthPriv so
    // that DES keeps working, and documents the release as the application's
    // job. Do it here: the session objects are already destroyed, so nothing
    // can use a DES cipher afterwards, and the provider's memory is not still
    // allocated when the process ends.
#if defined(_USE_OPENSSL) && OPENSSL_VERSION_NUMBER >= 0x30000000
    AuthPriv::unload_openssl_legacy_provider();
#endif

    return exit_code;
}
