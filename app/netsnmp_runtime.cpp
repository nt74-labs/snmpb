// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "netsnmp_runtime.h"
#include "tlsclient.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/version.h>
#include <openssl/opensslv.h>
#if OPENSSL_VERSION_NUMBER >= 0x30000000L
#include <openssl/provider.h>
#endif

#include <net-snmp/library/snmp_alarm.h>
#include <net-snmp/library/default_store.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/system.h>
#include <net-snmp/library/snmpv3.h>
#include <net-snmp/library/lcd_time.h>

#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QtGlobal>

namespace NetSnmpRuntime {

// The legacy provider handle Shutdown unloads (see Init). The default
// provider handle stays loaded for the process lifetime: unloading it
// while the DRBG holds references would be the same trap the load
// order fixed.
#if OPENSSL_VERSION_NUMBER >= 0x30000000L
static OSSL_PROVIDER *legacy_provider_ = nullptr;
#endif

namespace {
bool initialized = false;

void RemoveStagingRootCertIndex()
{
    // Index files live in <persistent>/cert_indexes/<n>; the first line
    // names the scanned directory ("DIR <path>"), the rest remember its
    // certificates and keys. Only files whose directory lies under the
    // staging root are removed; other directories' indexes are not ours
    // to touch.
    const QString root = SnmpB::TlsClient::StagingRoot();
    if (root.isEmpty())
        return;

    // get_persistent_directory() is not exported by the Windows build of
    // net-snmp, so its resolution is mirrored here: the environment
    // override first, then the compile-time default.
    QString persistent = qEnvironmentVariable("SNMP_PERSISTENT_DIR");
    if (persistent.isEmpty())
        persistent = QString::fromLatin1(NETSNMP_PERSISTENT_DIRECTORY);
    const QDir indexDir(persistent + QStringLiteral("/cert_indexes"));
    if (!indexDir.exists())
        return;

    const QLatin1String marker("DIR ");
    for (const QFileInfo &entry :
         indexDir.entryInfoList(QDir::Files | QDir::Readable))
    {
        QFile file(entry.absoluteFilePath());
        if (!file.open(QIODevice::ReadOnly))
            continue;
        const QByteArray first = file.readLine();
        file.close();
        const QString recorded =
            QString::fromLocal8Bit(first).remove(QLatin1Char('\n'))
                                          .remove(QLatin1Char('\r'));
        if (!recorded.startsWith(marker + root))
            continue;
        if (recorded != marker + root &&
            !recorded.startsWith(marker + root + QLatin1Char('/')))
            continue;
        QFile::remove(entry.absoluteFilePath());
    }
}

}

void Init()
{
    if (initialized)
        return;
    initialized = true;

    // Windows: the application owns Winsock startup -- without it every
    // transport open fails with SNMPERR_BAD_ADDRESS (S1's measured
    // finding; the net-snmp apps call SOCK_STARTUP from main()).
    SOCK_STARTUP;

    // The application obeys its profiles, not a config file. The MIB
    // backend owns the MIB collection and fills net-snmp's tree itself;
    // init_snmp()'s own MIB scan would read the bundled directories first
    // only for the backend to reset that tree on its first refresh. Keep
    // its MIB list tokenless and point its search path away from the pack.
    netsnmp_ds_set_boolean(NETSNMP_DS_LIBRARY_ID,
                           NETSNMP_DS_LIB_DONT_READ_CONFIGS, 1);
    // qputenv with an empty string removes the variable, which would make
    // init_snmp fall back to its default MIB list; a lone list separator
    // tokenizes to zero modules instead.
    qputenv("MIBS", QString(QDir::listSeparator()).toUtf8());
    qputenv("MIBDIRS", (SnmpB::TlsClient::StagingRoot() +
                       QStringLiteral("/no-mibs")).toUtf8());
    // The alarm machinery must not use signals inside a Qt GUI.
    // net-snmp loads TLS certificates only from its SNMPCONFPATH tree;
    // point it at the private per-process staging directory before
    // init_snmp scans it. The engine stages each TLS profile there.
    QString tls_config_error;
    if (SnmpB::TlsClient::EnsureStagingRoot(&tls_config_error))
        qputenv("SNMPCONFPATH",
                SnmpB::TlsClient::StagingRoot().toLocal8Bit());
    else
        qWarning("SnmpB: %s", qPrintable(tls_config_error));
    netsnmp_ds_set_boolean(NETSNMP_DS_LIBRARY_ID,
                           NETSNMP_DS_LIB_ALARM_DONT_USE_SIG, 1);

    // net-snmp persists a certificate index for every directory it scans,
    // ours included. The staged certificates are deleted after their TLS
    // session ends, so that index describes files that no longer exist:
    // on POSIX the directory-mtime staleness check skips it, but that
    // check is compiled out on Windows, where a CLI run would log one
    // "could  not stat" per remembered key. Remove the index for the
    // staging tree before init_snmp reads it; a session that stages
    // certificates again re-indexes them itself.
    RemoveStagingRootCertIndex();


    // Single-DES privacy lives in OpenSSL 3's legacy provider. Load it
    // only when the app actually shipped one (main.cpp points
    // OPENSSL_MODULES at the bundled module before this runs): a
    // failed explicit load can leave OpenSSL 3.0.x's lookup machinery
    // degraded for the session, and a machine with no module keeps the
    // system OpenSSL's own placement instead - AES needs no provider.
#if OPENSSL_VERSION_NUMBER >= 0x30000000L
    if (qEnvironmentVariableIsSet("OPENSSL_MODULES"))
    {
        // Explicitly loading ANY provider switches off the implicit
        // default-provider activation; the DRBG fetch inside the first
        // RAND_bytes then finds no AES-CTR backing and fails for the
        // rest of the process (the Windows/macOS profile saves died
        // exactly there: "digital envelope routines::initialization
        // error"). Activating "default" alongside restores it - the
        // load order and the A/B measured on the Windows bench
        // (randtest3.c, 2026-12-15) prove the pairing.
        OSSL_PROVIDER *default_provider_ = OSSL_PROVIDER_load(nullptr,
                                                              "default");
        legacy_provider_ = OSSL_PROVIDER_load(nullptr, "legacy");
        Q_UNUSED(default_provider_)
    }
#endif

    init_snmp("snmpb");
}

QString LibraryVersion()
{
    return QString::fromLatin1(netsnmp_get_version());
}

void SetLogging(bool enabled)
{
    // The log-file knob: the library's own trace (with the Log tab's
    // Debug box on) lands in this file instead of stderr - init_snmp's
    // own handler wiring disables the stderr stream mid-flight ("Log
    // handling defined - disabling stderr"), which makes the GUI app's
    // stderr redirect empty exactly when a diagnosis is wanted.
    const QByteArray debug_log = qgetenv("SNMPB_DEBUG_LOG");
    if (!debug_log.isEmpty())
    {
        snmp_enable_filelog(debug_log.constData(), 1);
        return;
    }
    if (enabled)
        snmp_enable_stderrlog();
    else
        snmp_disable_log();
}

void SetDebugLogging(bool verbose)
{
    snmp_set_do_debugging(verbose ? 1 : 0);
}

void Shutdown()
{
#if OPENSSL_VERSION_NUMBER >= 0x30000000L
    if (legacy_provider_)
    {
        OSSL_PROVIDER_unload(legacy_provider_);
        legacy_provider_ = nullptr;
    }
#endif
}

void SetEngineIdentity(const QByteArray &engineId)
{
    if (engineId.isEmpty())
        return;
    if (!initialized)
        Init();

    // Verbatim: the application's identity is not a config-file
    // suggestion (spike S6: set_exact_engineID is the 5.9 setter; the
    // engineBootsAndTime setter is declared but not exported in the
    // distro build, so the boots stay at the library's default).
    if (set_exact_engineID(reinterpret_cast<const u_char *>(
                               engineId.constData()),
                           static_cast<size_t>(engineId.size()))
        != SNMPERR_SUCCESS)
        return;

    // Our own engine-time record: the response build reads the
    // authoritative engine's boots/time from the LCD, and without this
    // entry an INFORM echo went out stamped (0,0) - the peer's
    // timeliness check rejected it (spike S6).
    set_enginetime(reinterpret_cast<const u_char *>(engineId.constData()),
                   static_cast<u_int>(engineId.size()),
                   snmpv3_local_snmpEngineBoots(),
                   snmpv3_local_snmpEngineTime(), TRUE);
}

QVector<quint32> ParseOid(const QString &dotted)
{
    QVector<quint32> key;
    const QStringList parts = dotted.split(QLatin1Char('.'));
    key.reserve(parts.size());
    for (const QString &part : parts)
    {
        bool ok = false;
        const quint32 arc = part.toULong(&ok);
        if (!ok)
            return {};
        key.append(arc);
    }
    return key;
}

QString DottedOid(const unsigned long *values, size_t length)
{
    QString out;
    for (size_t i = 0; i < length; i++)
    {
        if (i)
            out += QLatin1Char('.');
        out += QString::number(static_cast<quint32>(values[i]));
    }
    return out;
}

void Pump(bool suspendDeadlines)
{
    // Drain until the sockets are empty, bounded so one noisy burst
    // cannot starve the GUI event loop.
    constexpr int kMaxDrainPerPump = 64;
    for (int drained = 0; drained < kMaxDrainPerPump; ++drained)
    {
        fd_set fds;
        struct timeval tv = { 0, 0 };
        int numfds = 0;
        int block = 0;
        FD_ZERO(&fds);
        snmp_select_info(&numfds, &fds, &tv, &block);
        // Non-blocking by contract: a zero timeout makes select return at
        // once; snmp_timeout and run_alarms cover the timer side either way.
        tv.tv_sec = 0;
        tv.tv_usec = 0;
        if (numfds <= 0 ||
            select(numfds, &fds, nullptr, nullptr, &tv) <= 0)
            break;
        snmp_read(&fds);
    }
    if (!suspendDeadlines)
    {
        snmp_timeout();
        run_alarms();
    }
}

}  // namespace NetSnmpRuntime
