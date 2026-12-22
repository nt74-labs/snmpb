// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#ifdef _WIN32
#  include <winsock2.h>
#  include <ws2tcpip.h>
#else
#  include <arpa/inet.h>
#  include <fcntl.h>
#  include <netdb.h>
#  include <sys/socket.h>
#  include <unistd.h>
#endif

#include "tlsclient.h"
#include "tlssupport.h"

#include <QCoreApplication>
#include <QElapsedTimer>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QSaveFile>
#include <QStandardPaths>
#include <QUuid>

#include <openssl/err.h>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include <openssl/ssl.h>
#include <openssl/tls1.h>
#include <openssl/x509.h>
#include <openssl/x509v3.h>

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/container.h>
#include <net-snmp/library/cert_util.h>
#include <net-snmp/library/snmp_transport.h>

#include <QCoreApplication>
#include <QDateTime>
#include <cerrno>
#include <cstring>

namespace SnmpB
{
namespace TlsClient
{
namespace
{
#ifdef _WIN32
typedef SOCKET SocketHandle;
const SocketHandle kInvalidSocket = INVALID_SOCKET;
void CloseSocket(SocketHandle fd) { ::closesocket(fd); }
#else
typedef int SocketHandle;
const SocketHandle kInvalidSocket = -1;
void CloseSocket(SocketHandle fd) { ::close(fd); }
#endif

void SetError(QString *error, const QString &text)
{
    if (error)
        *error = text;
}

QString OpenSslLastError()
{
    const unsigned long code = ERR_get_error();
    if (code == 0)
        return QStringLiteral("unknown TLS error");
    char buffer[256];
    ERR_error_string_n(code, buffer, sizeof(buffer));
    ERR_clear_error();
    return QString::fromLatin1(buffer);
}

struct PemPassword
{
    QByteArray bytes;
};

int PemPasswordCb(char *buffer, int size, int, void *userdata)
{
    const PemPassword *password = static_cast<const PemPassword *>(userdata);
    if (!password || password->bytes.isEmpty() || size <= 0)
        return 0;
    const int length = qMin(size - 1, password->bytes.size());
    std::memcpy(buffer, password->bytes.constData(),
                static_cast<size_t>(length));
    buffer[length] = '\0';
    return length;
}

QString SafeHost(const QString &host)
{
    QString result = host.trimmed();
    if (result.startsWith(QLatin1Char('[')) &&
        result.endsWith(QLatin1Char(']')))
        result = result.mid(1, result.size() - 2);
    return result;
}

bool IsIpLiteral(const QString &host)
{
    const QByteArray bytes = host.toLatin1();
    in_addr v4;
    in6_addr v6;
    return inet_pton(AF_INET, bytes.constData(), &v4) == 1 ||
           inet_pton(AF_INET6, bytes.constData(), &v6) == 1;
}

bool SetNonBlocking(SocketHandle fd, bool enabled)
{
#ifdef _WIN32
    u_long mode = enabled ? 1 : 0;
    return ::ioctlsocket(fd, FIONBIO, &mode) == 0;
#else
    int flags = ::fcntl(fd, F_GETFL, 0);
    if (flags < 0)
        return false;
    if (enabled)
        flags |= O_NONBLOCK;
    else
        flags &= ~O_NONBLOCK;
    return ::fcntl(fd, F_SETFL, flags) == 0;
#endif
}

QString SocketErrorText(int code)
{
#ifdef _WIN32
    return QStringLiteral("Winsock error %1").arg(code);
#else
    return QString::fromLocal8Bit(std::strerror(code));
#endif
}

bool ConnectInProgress(int code)
{
#ifdef _WIN32
    return code == WSAEWOULDBLOCK || code == WSAEINPROGRESS;
#else
    return code == EINPROGRESS || code == EWOULDBLOCK;
#endif
}

bool WaitForSocket(SocketHandle fd, bool forWrite, const QElapsedTimer &timer,
                   int timeoutMs, bool *timedOut)
{
    if (timedOut)
        *timedOut = false;
    for (;;)
    {
        const qint64 remaining = qint64(timeoutMs) - timer.elapsed();
        if (remaining <= 0)
        {
            if (timedOut)
                *timedOut = true;
            return false;
        }

        fd_set readfds;
        fd_set writefds;
        fd_set exceptfds;
        FD_ZERO(&readfds);
        FD_ZERO(&writefds);
        FD_ZERO(&exceptfds);
        if (forWrite)
            FD_SET(fd, &writefds);
        else
            FD_SET(fd, &readfds);
        FD_SET(fd, &exceptfds);

        struct timeval tv;
        tv.tv_sec = static_cast<long>(remaining / 1000);
        tv.tv_usec = static_cast<long>((remaining % 1000) * 1000);
#ifdef _WIN32
        const int nfds = 0;
#else
        if (fd >= FD_SETSIZE)
            return false;
        const int nfds = fd + 1;
#endif
        const int rc = ::select(nfds, forWrite ? nullptr : &readfds,
                                forWrite ? &writefds : nullptr,
                                &exceptfds, &tv);
        if (rc > 0)
            return true;
        if (rc == 0)
        {
            if (timedOut)
                *timedOut = true;
            return false;
        }
#ifdef _WIN32
        if (WSAGetLastError() == WSAEINTR)
            continue;
#else
        if (errno == EINTR)
            continue;
#endif
        return false;
    }
}

bool SslConnectWithTimeout(SSL *ssl, SocketHandle fd,
                           const QElapsedTimer &timer, int timeoutMs,
                           bool *timedOut)
{
    if (timedOut)
        *timedOut = false;
    for (;;)
    {
        ERR_clear_error();
        const int rc = SSL_connect(ssl);
        if (rc == 1)
            return true;

        const int sslError = SSL_get_error(ssl, rc);
        if (sslError == SSL_ERROR_WANT_READ ||
            sslError == SSL_ERROR_WANT_WRITE)
        {
            bool waitTimedOut = false;
            if (!WaitForSocket(fd, sslError == SSL_ERROR_WANT_WRITE,
                               timer, timeoutMs, &waitTimedOut))
            {
                if (waitTimedOut && timedOut)
                    *timedOut = true;
                return false;
            }
            continue;
        }

        return false;
    }
}

bool ConnectTcp(const QString &host, quint16 port, SocketHandle *out,
                const QElapsedTimer &timer, int timeoutMs, QString *error)
{
    const QByteArray node = host.toLatin1();
    const QByteArray service = QByteArray::number(port);
    struct addrinfo hints;
    std::memset(&hints, 0, sizeof(hints));
    hints.ai_family = AF_UNSPEC;
    hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *results = nullptr;
    const int rc = ::getaddrinfo(node.constData(), service.constData(),
                                 &hints, &results);
    if (rc != 0 || !results)
    {
        SetError(error, QStringLiteral("cannot resolve %1 (error %2)")
                            .arg(host)
                            .arg(rc));
        return false;
    }

    bool connected = false;
    QString lastError;
    for (struct addrinfo *ai = results; ai; ai = ai->ai_next)
    {
        const SocketHandle fd =
            ::socket(ai->ai_family, ai->ai_socktype, ai->ai_protocol);
        if (fd == kInvalidSocket)
            continue;

        if (!SetNonBlocking(fd, true))
        {
            lastError = QStringLiteral("cannot make the socket non-blocking");
            CloseSocket(fd);
            continue;
        }

        bool attemptOk = false;
        const int connectRc =
            ::connect(fd, ai->ai_addr, static_cast<int>(ai->ai_addrlen));
        if (connectRc == 0)
        {
            attemptOk = true;
        }
        else
        {
#ifdef _WIN32
            const int code = WSAGetLastError();
#else
            const int code = errno;
#endif
            if (ConnectInProgress(code))
            {
                bool timedOut = false;
                if (WaitForSocket(fd, true, timer, timeoutMs, &timedOut))
                {
                    int soError = 0;
#ifdef _WIN32
                    int len = sizeof(soError);
#else
                    socklen_t len = sizeof(soError);
#endif
                    if (::getsockopt(fd, SOL_SOCKET, SO_ERROR,
                                     reinterpret_cast<char *>(&soError),
                                     &len) == 0 &&
                        soError == 0)
                    {
                        attemptOk = true;
                    }
                    else
                    {
                        lastError = SocketErrorText(soError);
                    }
                }
                else if (timedOut)
                {
                    lastError = QStringLiteral("timed out");
                }
                else
                {
                    lastError = QStringLiteral("connect wait failed");
                }
            }
            else
            {
                lastError = SocketErrorText(code);
            }
        }

        if (attemptOk)
        {
            SetNonBlocking(fd, false);
            *out = fd;
            connected = true;
            break;
        }

        CloseSocket(fd);
    }
    ::freeaddrinfo(results);
    if (!connected)
        SetError(error, QStringLiteral("cannot connect to %1:%2: %3")
                            .arg(host)
                            .arg(port)
                            .arg(lastError));
    return connected;
}

bool WriteStagedFile(Staged *staged, const QString &path,
                     const QByteArray &bytes, bool privateKey,
                     QString *error)
{
    QSaveFile save(path);
    if (!save.open(QIODevice::WriteOnly) ||
        save.write(bytes) != bytes.size() || !save.commit())
    {
        SetError(error, QStringLiteral("cannot stage %1: %2")
                            .arg(path, save.errorString()));
        return false;
    }
    if (privateKey)
        QFile::setPermissions(path, QFile::ReadOwner | QFile::WriteOwner);
    staged->files.append(path);
    return true;
}

QByteArray X509ToPem(X509 *cert)
{
    BIO *bio = BIO_new(BIO_s_mem());
    if (!bio)
        return QByteArray();
    QByteArray result;
    if (PEM_write_bio_X509(bio, cert) == 1)
    {
        char *data = nullptr;
        const long length = BIO_get_mem_data(bio, &data);
        if (length > 0 && data)
            result = QByteArray(data, int(length));
    }
    BIO_free(bio);
    return result;
}

QByteArray PrivateKeyToPem(EVP_PKEY *key)
{
    BIO *bio = BIO_new(BIO_s_mem());
    if (!bio)
        return QByteArray();
    QByteArray result;
    if (PEM_write_bio_PrivateKey(bio, key, nullptr, nullptr, 0, nullptr,
                                 nullptr) == 1)
    {
        char *data = nullptr;
        const long length = BIO_get_mem_data(bio, &data);
        if (length > 0 && data)
            result = QByteArray(data, int(length));
    }
    BIO_free(bio);
    return result;
}

bool WriteCertsFromFile(const QString &path, QVector<X509 *> *certs,
                        QString *error)
{
    BIO *bio = BIO_new_file(path.toLocal8Bit().constData(), "r");
    if (!bio)
    {
        SetError(error, QStringLiteral("cannot read the certificate: %1")
                            .arg(path));
        return false;
    }
    for (;;)
    {
        X509 *cert = PEM_read_bio_X509(bio, nullptr, nullptr, nullptr);
        if (!cert)
            break;
        certs->append(cert);
    }
    BIO_free(bio);
    ERR_clear_error();
    if (certs->isEmpty())
    {
        SetError(error, QStringLiteral("not a PEM certificate: %1").arg(path));
        return false;
    }
    return true;
}

EVP_PKEY *ReadKey(const QString &path, const QByteArray &passphrase,
                  QString *error)
{
    BIO *bio = BIO_new_file(path.toLocal8Bit().constData(), "r");
    if (!bio)
    {
        SetError(error, QStringLiteral("cannot read the private key: %1")
                            .arg(path));
        return nullptr;
    }
    PemPassword password;
    password.bytes = passphrase;
    EVP_PKEY *key = PEM_read_bio_PrivateKey(bio, nullptr, PemPasswordCb,
                                            &password);
    BIO_free(bio);
    if (!key)
    {
        SetError(error, passphrase.isEmpty()
                            ? QStringLiteral("cannot decode the private key "
                                             "(is it encrypted? enter its "
                                             "passphrase): %1")
                                  .arg(path)
                            : QStringLiteral("cannot decode the private key "
                                             "with the given passphrase: %1")
                                  .arg(path));
        ERR_clear_error();
    }
    return key;
}

void FreeCerts(QVector<X509 *> *certs)
{
    for (X509 *cert : *certs)
        X509_free(cert);
    certs->clear();
}

// The leading fields of net-snmp's private _netsnmpTLSBaseData (5.9.x).
// The layout is stable across the 5.9 series and identical on every
// platform; the flags check guards against an unrelated transport data
// pointer before dereferencing ssl.
struct NetSnmpTlsDataHead
{
    int flags;
    void *ssl_context;
    void *ssl;
};

const int kTlsBaseIsClient = 0x01;
} // namespace

QString StagingRoot()
{
    QString base = QStandardPaths::writableLocation(
        QStandardPaths::CacheLocation);
    if (base.isEmpty())
        base = QDir::tempPath();
    // One stable directory per installation: net-snmp keeps certificate
    // index files keyed by directory path in the user's persistent
    // directory, so a per-process path would grow that index forever.
    return QDir(base).filePath(QStringLiteral("snmpb-tlsconf"));
}

bool EnsureStagingRoot(QString *error)
{
    const QString root = StagingRoot();
    const QStringList dirs{
        root,
        root + QStringLiteral("/tls"),
        root + QStringLiteral("/tls/certs"),
        root + QStringLiteral("/tls/ca-certs"),
        root + QStringLiteral("/tls/private"),
    };
    for (const QString &dir : dirs)
    {
        if (!QDir().mkpath(dir))
        {
            SetError(error, QStringLiteral("cannot create the TLS staging "
                                           "directory %1").arg(dir));
            return false;
        }
        QFile::setPermissions(dir, QFile::ReadOwner | QFile::WriteOwner
                                       | QFile::ExeOwner);
    }
    // Sweep staged material left behind by a crashed process; active
    // operations remove their files immediately after the session opens.
    const QDateTime staleLine = QDateTime::currentDateTime().addDays(-1);
    const QStringList stagedDirs{
        root + QStringLiteral("/tls/certs"),
        root + QStringLiteral("/tls/ca-certs"),
        root + QStringLiteral("/tls/private"),
    };
    for (const QString &dir : stagedDirs)
    {
        for (const QFileInfo &old :
             QDir(dir).entryInfoList(QDir::Files))
        {
            if (old.lastModified() < staleLine)
                QFile::remove(old.absoluteFilePath());
        }
    }
    return true;
}

void Cleanup(const Staged &staged)
{
    for (const QString &path : staged.files)
        QFile::remove(path);
}

bool Stage(const TlsSettings &settings, const QString &host, quint16 port,
           Staged *staged, QString *error, int timeoutMs)
{
    if (!staged)
        return false;
    *staged = Staged();
    if (error)
        error->clear();
    if (!EnsureStagingRoot(error))
        return false;

    const QString safeHost = SafeHost(host);
    if (safeHost.isEmpty() || port == 0)
    {
        SetError(error, QStringLiteral("The TLS target has no host or port."));
        return false;
    }

    QString keyPath = settings.keyFile.isEmpty() ? settings.certFile
                                                 : settings.keyFile;
    const QByteArray passphrase = settings.passphrase.toUtf8();
    QVector<X509 *> clientCerts;
    EVP_PKEY *clientKey = nullptr;
    SSL_CTX *ctx = SSL_CTX_new(TLS_client_method());
    if (!ctx)
    {
        SetError(error, QStringLiteral("cannot create the TLS context: %1")
                            .arg(OpenSslLastError()));
        return false;
    }

    SSL *ssl = nullptr;
    SocketHandle fd = kInvalidSocket;
    bool ok = false;
    do
    {
        if (SSL_CTX_set_min_proto_version(
                ctx, settings.minVersion == 13 ? TLS1_3_VERSION
                                               : TLS1_2_VERSION) != 1)
        {
            SetError(error, QStringLiteral("cannot set the minimum TLS "
                                           "version: %1")
                                .arg(OpenSslLastError()));
            break;
        }
        PemPassword pemPassword;
        pemPassword.bytes = passphrase;
        SSL_CTX_set_default_passwd_cb(ctx, PemPasswordCb);
        SSL_CTX_set_default_passwd_cb_userdata(ctx, &pemPassword);

        if (SSL_CTX_use_certificate_chain_file(
                ctx, settings.certFile.toLocal8Bit().constData()) != 1 ||
            SSL_CTX_use_PrivateKey_file(
                ctx, keyPath.toLocal8Bit().constData(), SSL_FILETYPE_PEM) != 1 ||
            SSL_CTX_check_private_key(ctx) != 1)
        {
            SetError(error, QStringLiteral("cannot load the TLS client "
                                           "certificate or key: %1")
                                .arg(OpenSslLastError()));
            break;
        }

        const QByteArray ca = settings.caFile.toLocal8Bit();
        const bool caIsDir = QFileInfo(settings.caFile).isDir();
        if (SSL_CTX_load_verify_locations(
                ctx, caIsDir ? nullptr : ca.constData(),
                caIsDir ? ca.constData() : nullptr) != 1)
        {
            SetError(error, QStringLiteral("cannot load the TLS trust store "
                                           "%1: %2")
                                .arg(settings.caFile, OpenSslLastError()));
            break;
        }
        SSL_CTX_set_verify(ctx, SSL_VERIFY_PEER, nullptr);

        const QString verifyName =
            settings.identity.trimmed().isEmpty() ? safeHost
                                                  : settings.identity.trimmed();
        X509_VERIFY_PARAM *param = SSL_CTX_get0_param(ctx);
        if (settings.verifyIdentity)
        {
            const QByteArray verifyBytes = verifyName.toUtf8();
            if (IsIpLiteral(verifyName))
            {
                if (X509_VERIFY_PARAM_set1_ip_asc(
                        param, verifyBytes.constData()) != 1)
                {
                    SetError(error, QStringLiteral("invalid TLS identity: %1")
                                        .arg(verifyName));
                    break;
                }
            }
            else
            {
                X509_VERIFY_PARAM_set_hostflags(
                    param, X509_CHECK_FLAG_NO_PARTIAL_WILDCARDS);
                if (X509_VERIFY_PARAM_set1_host(
                        param, verifyBytes.constData(),
                        static_cast<size_t>(verifyBytes.size())) != 1)
                {
                    SetError(error, QStringLiteral("invalid TLS identity: %1")
                                        .arg(verifyName));
                    break;
                }
            }
        }

        QElapsedTimer timer;
        timer.start();
        const int effectiveTimeout = timeoutMs > 0 ? timeoutMs : 5000;
        if (!ConnectTcp(safeHost, port, &fd, timer, effectiveTimeout, error))
            break;

        ssl = SSL_new(ctx);
        if (!ssl)
        {
            SetError(error, QStringLiteral("cannot create the TLS session: %1")
                                .arg(OpenSslLastError()));
            break;
        }
        SSL_set_fd(ssl, static_cast<int>(fd));
        if (!SetNonBlocking(fd, true))
        {
            SetError(error, QStringLiteral("cannot make the TLS socket non-blocking"));
            break;
        }
        if (!IsIpLiteral(safeHost))
            SSL_set_tlsext_host_name(ssl, safeHost.toUtf8().constData());
        bool handshakeTimedOut = false;
        if (!SslConnectWithTimeout(ssl, fd, timer, effectiveTimeout,
                                   &handshakeTimedOut))
        {
            SetError(error,
                     handshakeTimedOut
                         ? QStringLiteral("TLS handshake with %1:%2 timed out")
                               .arg(safeHost)
                               .arg(port)
                         : QStringLiteral("TLS handshake with %1:%2 "
                                          "failed: %3")
                               .arg(safeHost)
                               .arg(port)
                               .arg(OpenSslLastError()));
            break;
        }

        X509 *peer = SSL_get1_peer_certificate(ssl);
        if (!peer)
        {
            SetError(error, QStringLiteral("The TLS peer presented no "
                                           "certificate."));
            break;
        }
        const QByteArray normalizedPin =
            TlsPin::NormalizeFingerprint(settings.pin.toLatin1());
        if (!normalizedPin.isEmpty())
        {
            const QByteArray actual = TlsPin::Sha256Fingerprint(peer);
            if (actual != normalizedPin)
            {
                X509_free(peer);
                SetError(error, QStringLiteral("The server certificate does "
                                               "not match the pinned "
                                               "SHA-256 fingerprint."));
                break;
            }
        }

        const STACK_OF(X509) *verified = SSL_get0_verified_chain(ssl);
        X509 *root = nullptr;
        if (verified && sk_X509_num(verified) > 0)
            root = sk_X509_value(verified, sk_X509_num(verified) - 1);
        if (!root)
            root = peer;

        const QByteArray peerPem = X509ToPem(peer);
        const QByteArray rootPem = X509ToPem(root);
        X509_free(peer);
        if (peerPem.isEmpty() || rootPem.isEmpty())
        {
            SetError(error, QStringLiteral("cannot encode the peer TLS "
                                           "certificate."));
            break;
        }

        if (!WriteCertsFromFile(settings.certFile, &clientCerts, error))
            break;
        clientKey = ReadKey(keyPath, passphrase, error);
        if (!clientKey)
            break;

        const QString unique = QUuid::createUuid().toString(QUuid::Id128);
        const QString rootDir = StagingRoot();
        const QString certsDir = rootDir + QStringLiteral("/tls/certs");
        const QString privateDir = rootDir + QStringLiteral("/tls/private");
        const QString caDir = rootDir + QStringLiteral("/tls/ca-certs");

        const QString idStem = QStringLiteral("id-") + unique;
        const QByteArray leafPem = X509ToPem(clientCerts.first());
        const QByteArray keyPem = PrivateKeyToPem(clientKey);
        if (leafPem.isEmpty() || keyPem.isEmpty())
        {
            SetError(error, QStringLiteral("cannot encode the client TLS "
                                           "material."));
            break;
        }
        if (!WriteStagedFile(staged,
                             certsDir + QLatin1Char('/') + idStem
                                 + QStringLiteral(".pem"),
                             leafPem, false, error) ||
            !WriteStagedFile(staged,
                             privateDir + QLatin1Char('/') + idStem
                                 + QStringLiteral(".key"),
                             keyPem, true, error))
            break;
        bool writeFailed = false;
        for (int i = 1; i < clientCerts.size(); ++i)
        {
            const QByteArray chainPem = X509ToPem(clientCerts.at(i));
            const QString chainPath =
                certsDir + QStringLiteral("/chain-") + unique
                + QLatin1Char('-') + QString::number(i)
                + QStringLiteral(".pem");
            if (chainPem.isEmpty() ||
                !WriteStagedFile(staged, chainPath, chainPem, false, error))
            {
                writeFailed = true;
                break;
            }
        }
        if (writeFailed)
            break;

        const QString peerName = QStringLiteral("peer-") + unique
                                 + QStringLiteral(".pem");
        const QString rootName = QStringLiteral("root-") + unique
                                 + QStringLiteral(".pem");
        if (!WriteStagedFile(staged,
                             certsDir + QLatin1Char('/') + peerName, peerPem,
                             false, error) ||
            !WriteStagedFile(staged,
                             caDir + QLatin1Char('/') + rootName, rootPem,
                             false, error))
            break;

        staged->localCert = idStem + QStringLiteral(".pem");
        staged->peerCert = peerName;
        staged->trustCert = rootName;
        ok = true;
    } while (false);

    if (clientKey)
        EVP_PKEY_free(clientKey);
    FreeCerts(&clientCerts);
    if (ssl)
        SSL_free(ssl);
    if (fd != kInvalidSocket)
        CloseSocket(fd);
    SSL_CTX_free(ctx);
    ERR_clear_error();

    if (!ok)
    {
        Cleanup(*staged);
        staged->files.clear();
        return false;
    }

    // Make the newly staged files visible to net-snmp's certificate scan.
    // The TLS transport is opened immediately after this call.
    netsnmp_certs_shutdown();
    netsnmp_certs_init();
    netsnmp_certs_load();
    return true;
}

void *SessionSsl(netsnmp_transport *transport)
{
    if (!transport || !transport->data)
        return nullptr;
    NetSnmpTlsDataHead *head =
        static_cast<NetSnmpTlsDataHead *>(transport->data);
    if ((head->flags & kTlsBaseIsClient) == 0 || !head->ssl)
        return nullptr;
    return head->ssl;
}

bool VerifyHandshake(void *sslPtr, const TlsSettings &settings, QString *error)
{
    if (!sslPtr)
    {
        SetError(error, QStringLiteral("The TLS session was not established."));
        return false;
    }
    SSL *ssl = static_cast<SSL *>(sslPtr);
    const int version = SSL_version(ssl);
    const int minimum =
        settings.minVersion == 13 ? TLS1_3_VERSION : TLS1_2_VERSION;
    if (version < minimum)
    {
        SetError(error,
                 QStringLiteral("The TLS connection negotiated %1; TLS %2 "
                                "is required by the profile.")
                     .arg(QString::fromLatin1(SSL_get_version(ssl)),
                          settings.minVersion == 13 ? QStringLiteral("1.3")
                                                    : QStringLiteral("1.2")));
        return false;
    }
    const QByteArray normalizedPin =
        TlsPin::NormalizeFingerprint(settings.pin.toLatin1());
    if (!normalizedPin.isEmpty())
    {
        X509 *peer = SSL_get1_peer_certificate(ssl);
        if (!peer)
        {
            SetError(error, QStringLiteral("The TLS peer presented no "
                                           "certificate."));
            return false;
        }
        const QByteArray actual = TlsPin::Sha256Fingerprint(peer);
        X509_free(peer);
        if (actual != normalizedPin)
        {
            SetError(error, QStringLiteral("The server certificate does not "
                                           "match the pinned SHA-256 "
                                           "fingerprint."));
            return false;
        }
    }
    return true;
}
} // namespace TlsClient
} // namespace SnmpB

// TlsPin lives in tlssupport.h; these definitions are here so the engine
// library (which does not link the dialog-side tlssupport.cpp) can verify
// pins. The app links both objects once.
namespace
{
}

QByteArray TlsPin::NormalizeFingerprint(const QByteArray &text)
{
    QByteArray normalized = text.trimmed().toUpper();
    normalized.replace(":", "");
    normalized.replace(" ", "");
    if (normalized.startsWith("SHA256:"))
        normalized.remove(0, 7);
    return normalized;
}

QByteArray TlsPin::Sha256Fingerprint(X509 *certificate)
{
    if (!certificate)
        return QByteArray();
    unsigned char digest[EVP_MAX_MD_SIZE];
    unsigned int length = 0;
    if (X509_digest(certificate, EVP_sha256(), digest, &length) != 1)
        return QByteArray();
    return QByteArray(reinterpret_cast<const char *>(digest),
                      static_cast<int>(length))
        .toHex()
        .toUpper();
}
