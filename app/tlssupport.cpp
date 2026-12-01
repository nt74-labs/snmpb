// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// Platform socket headers, before anything that can pull in <windows.h>:
// winsock2.h must come first on Windows or the build dies on redefined
// struct sockaddr (the same guard netaddress.cpp and
// trapreceiver.cpp already carry).
#ifdef _WIN32
#  include <winsock2.h>
#  include <ws2tcpip.h>
#else
#  include <arpa/inet.h>
#endif

#include "tlssupport.h"
#include <QCoreApplication>

#include "agentprofile.h"

#include <QDateTime>
#include <QDir>
#include <QFileInfo>
#include <QRegularExpression>
#include <QTimeZone>

#include <openssl/err.h>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include <openssl/x509_vfy.h>
#include <openssl/x509v3.h>

#include <cstring>

// OpenSSL 4.1 renames ASN1_STRING_length() to ASN1_STRING_get_length()
// (returning size_t) and marks the old name deprecated. The new name has
// not reached every OpenSSL 3.5.x this project builds against -- Debian
// 13 ships 3.5.9 without it -- so the old name stays, inside a region
// that silences exactly that deprecation on the toolchains that raise
// it. The regions and the old calls are deleted together when the
// OpenSSL floor passes the rename.
#if defined(_MSC_VER)
#  define SNMPB_OSSL_DEPRECATED_BEGIN __pragma(warning(push))
#  define SNMPB_OSSL_DEPRECATED_END   __pragma(warning(pop))
#else
#  define SNMPB_OSSL_DEPRECATED_BEGIN \
    _Pragma("GCC diagnostic push") \
    _Pragma("GCC diagnostic ignored \"-Wdeprecated-declarations\"")
#  define SNMPB_OSSL_DEPRECATED_END \
    _Pragma("GCC diagnostic pop")
#endif

#include <snmp_pp/eventlistholder.h>
#include <snmp_pp/msgqueue.h>

namespace {

// Absolute, existing and free of "..", like every other path the application
// stores (the MIB folders follow the same rule; a profile is not a shell).
bool CheckPath(const QString &path, const QString &what, bool directory,
               QString *error)
{
    if (path.isEmpty())
    {
        *error = QCoreApplication::translate("TlsSupport", "%1 is not set.").arg(what);
        return false;
    }
    if (!QDir::isAbsolutePath(path))
    {
        *error = QCoreApplication::translate("TlsSupport", "%1 must be an absolute path: %2")
                     .arg(what, path);
        return false;
    }
    if (path.contains(QStringLiteral("/../")) ||
        path.endsWith(QStringLiteral("/..")))
    {
        *error = QCoreApplication::translate("TlsSupport", "%1 must not contain \"..\": %2")
                     .arg(what, path);
        return false;
    }

    const QFileInfo info(path);
    if (!info.exists())
    {
        *error = QCoreApplication::translate("TlsSupport", "%1 does not exist: %2").arg(what, path);
        return false;
    }
    if (directory && !info.isDir())
    {
        *error = QCoreApplication::translate("TlsSupport", "%1 is not a directory: %2").arg(what, path);
        return false;
    }
    if (!directory && !info.isFile())
    {
        *error = QCoreApplication::translate("TlsSupport", "%1 is not a file: %2").arg(what, path);
        return false;
    }
    return true;
}

int PemPassword(char *buffer, int size, int, void *userdata)
{
    const QByteArray *passphrase = static_cast<const QByteArray *>(userdata);
    if (!passphrase || passphrase->isEmpty())
        return 0;   // no passphrase: fail instead of prompting on a terminal
    const int length = qMin(size - 1, passphrase->size());
    memcpy(buffer, passphrase->constData(), static_cast<size_t>(length));
    buffer[length] = '\0';
    return length;
}

X509 *ReadCertificate(const QString &path, QString *error)
{
    BIO *bio = BIO_new_file(path.toLocal8Bit().constData(), "r");
    if (!bio)
    {
        *error = QCoreApplication::translate("TlsSupport", "cannot read the certificate: %1").arg(path);
        return nullptr;
    }
    X509 *certificate = PEM_read_bio_X509(bio, nullptr, nullptr, nullptr);
    BIO_free(bio);
    if (!certificate)
    {
        *error = QCoreApplication::translate("TlsSupport", "not a PEM certificate: %1").arg(path);
        ERR_clear_error();
    }
    return certificate;
}

EVP_PKEY *ReadPrivateKey(const QString &path, const QByteArray &passphrase,
                         QString *error)
{
    BIO *bio = BIO_new_file(path.toLocal8Bit().constData(), "r");
    if (!bio)
    {
        *error = QCoreApplication::translate("TlsSupport", "cannot read the private key: %1").arg(path);
        return nullptr;
    }
    EVP_PKEY *key = PEM_read_bio_PrivateKey(
        bio, nullptr, PemPassword,
        const_cast<QByteArray *>(&passphrase));
    BIO_free(bio);
    if (!key)
    {
        *error = passphrase.isEmpty()
                     ? QStringLiteral("cannot decode the private key (is it "
                                      "encrypted? enter its passphrase): %1")
                           .arg(path)
                     : QStringLiteral("cannot decode the private key with the "
                                      "given passphrase: %1")
                           .arg(path);
        ERR_clear_error();
    }
    return key;
}

QString Asn1Text(ASN1_STRING *value)
{
    unsigned char *utf8 = nullptr;
    const int length = ASN1_STRING_to_UTF8(&utf8, value);
    if (length <= 0)
        return QString();
    const QString text = QString::fromUtf8(
        reinterpret_cast<const char *>(utf8), length);
    OPENSSL_free(utf8);
    return text;
}

QString IpAddressText(ASN1_OCTET_STRING *value)
{
    char buffer[INET6_ADDRSTRLEN] = { 0 };
    SNMPB_OSSL_DEPRECATED_BEGIN
    const int length = ASN1_STRING_length(value);
    SNMPB_OSSL_DEPRECATED_END
    if (length == 4)
    {
        inet_ntop(AF_INET, ASN1_STRING_get0_data(value), buffer,
                  sizeof(buffer));
    }
    else if (length == 16)
    {
        inet_ntop(AF_INET6, ASN1_STRING_get0_data(value), buffer,
                  sizeof(buffer));
    }
    return QString::fromLatin1(buffer);
}

} // namespace

QByteArray TlsSecurityCallback::NormalizeFingerprint(const QByteArray &text)
{
    QByteArray normalized = text.trimmed().toUpper();
    normalized.replace(":", "");
    normalized.replace(" ", "");
    if (normalized.startsWith("SHA256:"))
        normalized.remove(0, 7);
    return normalized;
}

QByteArray TlsSecurityCallback::Sha256Fingerprint(X509 *certificate)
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

TlsSettings TlsSettings::FromProfile(const AgentProfile *profile)
{
    TlsSettings settings;
    if (!profile)
        return settings;
    settings.certFile = profile->GetTlsCert();
    settings.keyFile = profile->GetTlsKey();
    settings.passphrase = profile->GetTlsKeyPass();
    settings.caFile = profile->GetTlsCa();
    settings.securityName = profile->GetTlsSecName();
    settings.identity = profile->GetTlsIdentity();
    settings.pin = profile->GetTlsPin();
    settings.verifyIdentity = profile->GetTlsVerifyIdentity();
    settings.minVersion = profile->GetTlsMinVersion();
    return settings;
}

bool TlsSettings::operator==(const TlsSettings &other) const
{
    return certFile == other.certFile &&
           keyFile == other.keyFile &&
           passphrase == other.passphrase &&
           caFile == other.caFile &&
           securityName == other.securityName &&
           identity == other.identity &&
           pin == other.pin &&
           verifyIdentity == other.verifyIdentity &&
           minVersion == other.minVersion;
}

// X509_cmp_current_time() -- and the whole X509_cmp_time* family it comes
// from -- is marked for removal in OpenSSL 4 (x509.h deprecates all three
// overloads). ASN1_TIME_to_tm() is the supported read of a certificate
// bound, and QDateTime supplies the current UTC time portably.
static int CompareCertTimeToNow(const ASN1_TIME *bound)
{
    struct tm when;
    if (ASN1_TIME_to_tm(bound, &when) != 1)
        return 0;    // unreadable bound: the old API also answered "equal"

    const QDateTime bound_time(
        QDate(when.tm_year + 1900, when.tm_mon + 1, when.tm_mday),
        QTime(when.tm_hour, when.tm_min, when.tm_sec), QTimeZone::UTC);
    const QDateTime now = QDateTime::currentDateTimeUtc();

    return bound_time < now ? -1 : (bound_time > now ? 1 : 0);
}

bool TlsSettings::Validate(QString *error) const
{
    QString unused;
    if (!error)
        error = &unused;

    if (securityName.trimmed().isEmpty())
    {
        *error = QCoreApplication::translate("TlsSupport", "The TLS security name is empty. The agent "
                                "derives it from the client certificate, and "
                                "access control is checked against it.");
        return false;
    }
    if (minVersion != 12 && minVersion != 13)
    {
        *error = QCoreApplication::translate("TlsSupport", "Unsupported minimum TLS version.");
        return false;
    }
    if (!CheckPath(certFile, QStringLiteral("TLS client certificate"),
                   false, error))
        return false;
    const QString keyPath = keyFile.isEmpty() ? certFile : keyFile;
    if (keyFile.isEmpty())
    {
        if (!CheckPath(keyPath, QStringLiteral("TLS client key"), false, error))
            return false;
    }
    else if (!CheckPath(keyPath, QStringLiteral("TLS client key"), false, error))
        return false;

    if (!CheckPath(caFile, QStringLiteral("TLS trust store"), false, error))
    {
        // A trust store may also be a directory of hashed CA certificates.
        if (!CheckPath(caFile, QStringLiteral("TLS trust store"), true, error))
            return false;
    }

    X509 *certificate = ReadCertificate(certFile, error);
    if (!certificate)
        return false;

    EVP_PKEY *key = ReadPrivateKey(keyPath, passphrase.toLocal8Bit(), error);
    if (!key)
    {
        X509_free(certificate);
        return false;
    }

    const bool matching = X509_check_private_key(certificate, key) == 1;
    EVP_PKEY_free(key);
    if (!matching)
    {
        *error = QCoreApplication::translate("TlsSupport", "The private key does not belong to the "
                                "certificate: %1").arg(keyPath);
        X509_free(certificate);
        return false;
    }

    if (CompareCertTimeToNow(X509_get0_notBefore(certificate)) > 0)
    {
        *error = QCoreApplication::translate("TlsSupport", "The client certificate is not valid yet: %1")
                     .arg(certFile);
        X509_free(certificate);
        return false;
    }
    if (CompareCertTimeToNow(X509_get0_notAfter(certificate)) < 0)
    {
        *error = QCoreApplication::translate("TlsSupport", "The client certificate has expired: %1")
                     .arg(certFile);
        X509_free(certificate);
        return false;
    }
    X509_free(certificate);

    // The same load TLSTM performs. A directory must be a hashed CA directory
    // (c_rehash), a file is a PEM bundle; this is where a wrong path shape is
    // caught before the handshake.
    X509_STORE *store = X509_STORE_new();
    if (!store)
    {
        *error = QCoreApplication::translate("TlsSupport", "Cannot allocate the trust store.");
        return false;
    }
    const QByteArray ca = caFile.toLocal8Bit();
    const bool isDirectory = QFileInfo(caFile).isDir();
    const int loaded = X509_STORE_load_locations(
        store, isDirectory ? nullptr : ca.constData(),
        isDirectory ? ca.constData() : nullptr);
    X509_STORE_free(store);
    if (loaded != 1)
    {
        *error = QCoreApplication::translate("TlsSupport", "The trust store does not contain usable CA "
                                "certificates (for a directory, run c_rehash): "
                                "%1").arg(caFile);
        ERR_clear_error();
        return false;
    }

    if (!pin.trimmed().isEmpty())
    {
        const QByteArray normalized =
            TlsSecurityCallback::NormalizeFingerprint(pin.toLatin1());
        if (normalized.size() != 64 ||
            QString::fromLatin1(normalized).contains(
                QRegularExpression(QStringLiteral("[^0-9A-F]"))))
        {
            *error = QCoreApplication::translate("TlsSupport", "The pinned fingerprint must be a SHA-256 "
                                    "digest (64 hexadecimal digits).");
            return false;
        }
    }

    error->clear();
    return true;
}

OctetStr TlsSecurityCallback::get_security_name(STACK_OF(X509) *peer_chain)
{
    X509 *leaf = peer_chain && sk_X509_num(peer_chain) > 0
                     ? sk_X509_value(peer_chain, 0)
                     : nullptr;
    if (!leaf)
        return OctetStr();

    QString name;
    GENERAL_NAMES *names = static_cast<GENERAL_NAMES *>(
        X509_get_ext_d2i(leaf, NID_subject_alt_name, nullptr, nullptr));
    QString ipName;
    if (names)
    {
        for (int i = 0; i < sk_GENERAL_NAME_num(names); ++i)
        {
            const GENERAL_NAME *entry = sk_GENERAL_NAME_value(names, i);
            if (entry->type == GEN_DNS && name.isEmpty())
                name = Asn1Text(entry->d.dNSName);
            else if (entry->type == GEN_EMAIL && name.isEmpty())
                name = Asn1Text(entry->d.rfc822Name);
            else if (entry->type == GEN_IPADD && ipName.isEmpty())
                ipName = IpAddressText(entry->d.iPAddress);
        }
        GENERAL_NAMES_free(names);
    }
    if (name.isEmpty())
        name = ipName;

    if (name.isEmpty())
    {
        // X509_NAME_get_text_by_NID() is deprecated for OpenSSL 4; the
        // supported form is the index/entry/data walk. An absent or empty
        // commonName leaves name empty, exactly as before.
        const X509_NAME *subject = X509_get_subject_name(leaf);
        if (subject)
        {
            const int cn = X509_NAME_get_index_by_NID(subject, NID_commonName,
                                                      -1);
            if (cn >= 0)
            {
                const ASN1_STRING *data =
                    X509_NAME_ENTRY_get_data(X509_NAME_get_entry(subject, cn));
                SNMPB_OSSL_DEPRECATED_BEGIN
                const int cn_length = ASN1_STRING_length(data);
                SNMPB_OSSL_DEPRECATED_END
                name = QString::fromUtf8(
                    reinterpret_cast<const char *>(ASN1_STRING_get0_data(data)),
                    cn_length);
            }
        }
    }

    if (name.isEmpty())
        name = QString::fromLatin1(Sha256Fingerprint(leaf));

    const QByteArray latin = name.toLatin1();
    return OctetStr(latin.constData());
}

bool TlsSecurityCallback::is_server_certificate_accepted(
    STACK_OF(X509) *peer_chain)
{
    if (pin_.isEmpty())
        return true;
    X509 *leaf = peer_chain && sk_X509_num(peer_chain) > 0
                     ? sk_X509_value(peer_chain, 0)
                     : nullptr;
    if (!leaf)
        return false;
    return Sha256Fingerprint(leaf) == pin_;
}

void SnmpbSession::RemoveTlsMappings()
{
    for (std::vector<TransportMapping *>::iterator it =
             transport_mappings.begin();
         it != transport_mappings.end(); )
    {
        if (*it && (*it)->get_addr_type() == Address::type_tls)
        {
            const SnmpSocket socket = (*it)->get_socket();
            if (socket != INVALID_SOCKET && get_eventListHolder() &&
                get_eventListHolder()->snmpEventList())
            {
                get_eventListHolder()->snmpEventList()
                    ->DeleteSocketEntry(socket);
            }
            delete *it;
            it = transport_mappings.erase(it);
        }
        else
        {
            ++it;
        }
    }
}

void SnmpbSession::ReplaceTlsMappings(
    const std::vector<TransportMapping *> &mappings)
{
    RemoveTlsMappings();
    for (TransportMapping *mapping : mappings)
        add_transport_mapping(mapping);
}
