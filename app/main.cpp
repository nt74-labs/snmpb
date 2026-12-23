// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QApplication>
#include <QIcon>
#include <QMainWindow>
#include <QCommandLineParser>
#include <QDebug>
#include <QDir>
#include <QFileInfo>
#include <QTimer>
#include <QTranslator>
#include <QLibraryInfo>
#include <QSettings>
#include <csignal>
#include <cstdio>
#ifndef Q_OS_WIN
#include <unistd.h>
#endif
#include <QWidget>
#include "snmpb.h"
#include "appstyle.h"
#include "mibeditor.h"
#include "mibverify.h"
#include "uimetrics.h"
#include "snmpbapp.h"
#include "snmpcli.h"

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

    if (argc >= 2 && qstrcmp(argv[1], SnmpCliOption) == 0)
    {
#ifndef Q_OS_WIN
        if (setgid(getgid()) != 0 || setuid(getuid()) != 0)
            return 1;
#endif
        QCoreApplication worker(argc, argv);
        worker.setApplicationName(QStringLiteral("SnmpB"));
        worker.setApplicationVersion(QStringLiteral(SNMPB_VERSION_STRING));
        worker.setOrganizationName(QStringLiteral("SnmpB"));
        worker.setOrganizationDomain(QStringLiteral("snmpb.org"));
        return RunSnmpCli(worker.arguments().mid(2));
    }

    if (argc >= 3 && qstrcmp(argv[1], MibVerifyOption) == 0)
    {
#ifndef Q_OS_WIN
        // Only the GUI opens trap sockets. The parser needs no elevated IDs.
        if (setgid(getgid()) != 0 || setuid(getuid()) != 0)
            return 1;
#endif
        QCoreApplication worker(argc, argv);
        const QStringList args = worker.arguments();
        return RunMibVerifier(args.at(2), args.mid(3));
    }

    // QApplication must exist before any widget is constructed.
    SnmpBApplication app( argc, argv );

    // Control and dialogue metrics, installed before the first widget exists so
    // every menu, combo box and dialogue inherits them.
    UiMetrics::Install(app);

    // The application-wide look (Fusion base, chevron branches, soft
    // selection, palette-derived stylesheet). Also before the first widget:
    // a style installed later leaves the early windows on the platform style.
    AppStyle::Install(app);

    // OpenSSL 3 loads its provider modules from the MODULESDIR compiled
    // into libcrypto -- the build machine's prefix (vcpkg's
    // Program Files\OpenSSL, a Homebrew cellar), which does not exist on
    // an end user's machine. Every packaging ships the module with the
    // app (Windows: bin\legacy.dll, app/CMakeLists.txt; macOS bundle:
    // Contents/Resources/ossl-modules; AppImage: usr/lib/ossl-modules,
    // packaging/linux/make-appimage.sh) and this redirects the search
    // there. The check is an existence guard, so development builds keep
    // the system OpenSSL's own path; the default provider is compiled
    // into libcrypto itself and never needs the directory. Otherwise the
    // placement has to happen here: after QApplication exists
    // (applicationDirPath() needs it) but before Snmpb is constructed,
    // because that is where the SNMP engine initialises OpenSSL. Without it,
    // SNMPv3 DES -- the only privacy protocol some agents offer --
    // fails at connect time on a machine that has no OpenSSL of its own.
    {
#if defined(Q_OS_MACOS)
        // Cleaned, not concatenated: the environment variable is a path like
        // any other, and "Contents/MacOS/../Resources" is not what a bug
        // report should have to quote back at us.
        const QString modules = QDir::cleanPath(
            QCoreApplication::applicationDirPath() +
            QStringLiteral("/../Resources/ossl-modules"));
        if (QDir(modules).exists())
            qputenv("OPENSSL_MODULES", modules.toLocal8Bit());
#elif defined(Q_OS_WIN)
        // vcpkg's layout puts legacy.dll beside libcrypto under bin/, which
        // is where the MSI installs it next to the executable; some OpenSSL
        // builds use a bin/ossl-modules subdirectory. Point at whichever
        // one shipped.
        const QString appdir = QCoreApplication::applicationDirPath();
        if (QFileInfo::exists(appdir + QStringLiteral("/legacy.dll")))
            qputenv("OPENSSL_MODULES", appdir.toLocal8Bit());
        else if (QFileInfo::exists(
                     appdir + QStringLiteral("/ossl-modules")))
            qputenv("OPENSSL_MODULES",
                    (appdir + QStringLiteral("/ossl-modules"))
                        .toLocal8Bit());
#else
        // A distribution install keeps the distributor's OpenSSL and its
        // compiled-in path; the AppImage bundles the module under
        // usr/lib/ossl-modules.
        const QString modules = QDir::cleanPath(
            QCoreApplication::applicationDirPath() +
            QStringLiteral("/../lib/ossl-modules"));
        if (QDir(modules).exists())
            qputenv("OPENSSL_MODULES", modules.toLocal8Bit());
#endif
    }

    app.setApplicationName("SnmpB");
    app.setApplicationVersion(QStringLiteral(SNMPB_VERSION_STRING));
    app.setOrganizationName("SnmpB");
    app.setOrganizationDomain("snmpb.org");
    // Matches org.snmpb.SnmpB.desktop so that Wayland/GNOME associate the
    // window with the installed .desktop entry and its icon.
    app.setDesktopFileName("org.snmpb.SnmpB");

    // Default icon for every top-level window (the MIB editor sets the same
    // one on its own).  On Windows the taskbar otherwise falls back to the
    // first icon resource of the executable, so this setting and the
    // snmpb.rc.in resource back each other up.
    app.setWindowIcon(QIcon(QStringLiteral(":/images/snmpb.png")));

    QCommandLineParser parser;
    parser.setApplicationDescription(
        QObject::tr("SNMP MIB browser, editor and trap receiver"));
    parser.addHelpOption();
    // --version is handled below instead of with addVersionOption(), so that
    // the output can carry the build identifier as well as the version.
    const QCommandLineOption versionOption(
        {QStringLiteral("v"), QStringLiteral("version")},
        QCommandLineParser::tr("Displays version information."));
    parser.addOption(versionOption);
    parser.addPositionalArgument(
        "file", QObject::tr("MIB module file to open in the editor"), "[file]");
    parser.process(app);

    if (parser.isSet(versionOption)) {
        // "SnmpB 2.0.2 (build 867f75ca1eda)". A source archive builds
        // without git and prints the version alone.
        QString text = app.applicationName() + QLatin1Char(' ') +
                       app.applicationVersion();
        const QString revision = QString::fromLatin1(SNMPB_GIT_REVISION);
        if (revision != QLatin1String("unknown"))
            text += QStringLiteral(" (") +
                    QCoreApplication::translate("Snmpb", "build %1").arg(revision) +
                    QLatin1Char(')');
        std::fprintf(stdout, "%s\n", qPrintable(text));
        std::fflush(stdout);
        return 0;
    }

    const QStringList positional = parser.positionalArguments();
    if (!positional.isEmpty())
        file_to_open = positional.first();

    // English is the default language. The application never follows the
    // system locale on its own: a translation loads only when asked for
    // with SNMPB_LANG=<locale> (the same variable TRANSLATOR_HOWTO.md
    // documents for testing a translation). The shipped catalogs are
    // machine drafts; they stay behind this gate until their
    // fluent-speaker review, and an in-application language picker can
    // build on the same gate later.
    // The in-application choice (Settings -> Language) wins; SNMPB_LANG stays
    // as the testing override for when no choice has been made yet.
    QSettings l10n_settings;
    const QString l10n_stored =
        l10n_settings.value("app/language").toString();
    const QByteArray l10n_lang = l10n_stored.isEmpty()
        ? qgetenv("SNMPB_LANG") : l10n_stored.toUtf8();
    if (!l10n_lang.isEmpty())
    {
        // Qt translations. load() is [[nodiscard]]: a missing catalog is
        // normal on minimal installs, but it stays observable at debug
        // level instead of being swallowed.
        QTranslator *l10n_qt = new QTranslator(&app);
        if (!l10n_qt->load("qt_" + l10n_lang,
                           QLibraryInfo::path(
                               QLibraryInfo::TranslationsPath)))
            qDebug() << "SnmpB: no Qt translation catalog for"
                     << l10n_lang;
        app.installTranslator(l10n_qt);

        // SnmpB translations
        QTranslator *l10n_app = new QTranslator(&app);
        if (!l10n_app->load(":/i18n/snmpb." + l10n_lang))
            qDebug() << "SnmpB: no SnmpB translation catalog for"
                     << l10n_lang;
        app.installTranslator(l10n_app);

        // Qt's own strings (standard buttons, line-edit context menus,
        // file dialogs). Embedded beside the SnmpB catalogs when the
        // build found them; a missing catalog is normal on minimal
        // installs and stays observable at debug level.
        QTranslator *l10n_qtbase = new QTranslator(&app);
        if (!l10n_qtbase->load(":/i18n/qtbase." + l10n_lang))
            qDebug() << "SnmpB: no Qt standard-dialog catalog for"
                     << l10n_lang;
        app.installTranslator(l10n_qtbase);
        // Debug-level: what the loaded catalog actually returns for a
        // tab title, so a silently empty catalog is observable.
        qDebug() << "SnmpB: catalog lookup of the trap tab:"
                 << l10n_app->translate("MainW", "Trap Receiver");
    }

    // Keyboard operability hook. With SNMPB_FOCUS_TRACE=1 every focus stop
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

        // Automated-run hook (resource measurements, sanitizer leak checks).
        // SNMPB_AUTO_QUIT_MS=<milliseconds> quits through the normal
        // exit path -- destructors, the engine's finalisation, LeakSanitizer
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

    // The OpenSSL legacy provider (single-DES privacy) is loaded by the
    // snmp runtime's Init and unloaded by ~Snmpb's Shutdown call --

    return exit_code;
}
