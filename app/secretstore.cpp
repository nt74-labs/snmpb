// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "secretstore.h"

#include "apppaths.h"
#include "filecrypto.h"

#include <QDir>
#include <QFile>
#include <QSaveFile>

#if defined(Q_OS_WIN)
#include <windows.h>
#include <wincrypt.h>
#elif defined(Q_OS_MACOS)
#include <CoreFoundation/CoreFoundation.h>
#include <Security/Security.h>
#else
#ifdef SNMPB_HAVE_LIBSECRET
// libsecret pulls the glib/gio headers, and Qt's keyword macros (signals,
// slots, emit) would rewrite glib's identifiers before the compiler ever
// sees them. Put the macros away for the include and restore them after,
// so both libraries keep their own vocabulary.
#pragma push_macro("signals")
#pragma push_macro("slots")
#pragma push_macro("emit")
#undef signals
#undef slots
#undef emit
#include <libsecret/secret.h>
#pragma pop_macro("emit")
#pragma pop_macro("slots")
#pragma pop_macro("signals")
#endif
#endif

namespace
{
// The service/account pair the stored key answers to on macOS and Linux;
// the Windows blob file carries the same role in its name.
#if !defined(Q_OS_WIN) && !defined(Q_OS_MACOS)
const char KeyAccount[] = "config-file-key";
#endif

QByteArray GenerateKey(void)
{
    return FileCrypto::NewKey();
}
} // namespace

#if defined(Q_OS_WIN)

namespace
{
QString BlobPath(void)
{
    return AppPaths::DataDir() + QStringLiteral("/file-key.blob");
}
} // namespace

std::optional<QByteArray> SecretStore::FileKey(void)
{
    DATA_BLOB in, out;
    QByteArray key;

    QFile blob(BlobPath());
    if (blob.open(QIODevice::ReadOnly))
    {
        const QByteArray wrapped = blob.readAll();
        blob.close();
        if (wrapped.isEmpty())
            return std::nullopt;
        in.pbData = reinterpret_cast<BYTE *>(
            const_cast<char *>(wrapped.constData()));
        in.cbData = static_cast<DWORD>(wrapped.size());
        if (!CryptUnprotectData(&in, nullptr, nullptr, nullptr, nullptr, 0,
                                &out))
            return std::nullopt;  // different user or machine: key lost
        key = QByteArray(reinterpret_cast<const char *>(out.pbData),
                         static_cast<int>(out.cbData));
        LocalFree(out.pbData);
        if (key.size() != 32)
            return std::nullopt;
        return key;
    }

    key = GenerateKey();
    if (key.isEmpty())
        return std::nullopt;
    in.pbData = reinterpret_cast<BYTE *>(
        const_cast<char *>(key.constData()));
    in.cbData = static_cast<DWORD>(key.size());
    if (!CryptProtectData(&in, L"SnmpB configuration file key", nullptr,
                          nullptr, nullptr, 0, &out))
        return std::nullopt;
    const QByteArray wrapped(reinterpret_cast<const char *>(out.pbData),
                             static_cast<int>(out.cbData));
    LocalFree(out.pbData);

    // The blob is the only copy: write it through QSaveFile so a crash mid
    // creation cannot leave a half-written blob behind.
    QSaveFile save(BlobPath());
    if (!save.open(QIODevice::WriteOnly) ||
        save.write(wrapped) != wrapped.size() || !save.commit())
        return std::nullopt;
    return key;
}

#elif defined(Q_OS_MACOS)

namespace
{
const CFStringRef ServiceName = CFSTR("org.snmpb.SnmpB");
const CFStringRef AccountName = CFSTR("config-file-key");

// The one query both the lookup and the create path need: the generic
// password item of this application, this account.
CFMutableDictionaryRef ItemAttributes(void)
{
    CFMutableDictionaryRef dict =
        CFDictionaryCreateMutable(kCFAllocatorDefault, 0,
                                  &kCFTypeDictionaryKeyCallBacks,
                                  &kCFTypeDictionaryValueCallBacks);
    CFDictionarySetValue(dict, kSecClass, kSecClassGenericPassword);
    CFDictionarySetValue(dict, kSecAttrService, ServiceName);
    CFDictionarySetValue(dict, kSecAttrAccount, AccountName);
    return dict;
}
} // namespace

std::optional<QByteArray> SecretStore::FileKey(void)
{
    // Lookup first: the common case on every start after the first.
    CFMutableDictionaryRef query = ItemAttributes();
    CFDictionarySetValue(query, kSecReturnData, kCFBooleanTrue);
    CFDictionarySetValue(query, kSecMatchLimit, kSecMatchLimitOne);
    CFDataRef found = nullptr;
    OSStatus status = SecItemCopyMatching(query,
                                          reinterpret_cast<CFTypeRef *>(
                                              &found));
    CFRelease(query);
    if (status == errSecSuccess && found != nullptr)
    {
        QByteArray key(reinterpret_cast<const char *>(
                           CFDataGetBytePtr(found)),
                       static_cast<int>(CFDataGetLength(found)));
        CFRelease(found);
        if (key.size() == 32)
            return key;
        return std::nullopt;  // not our format; do not overwrite blindly
    }
    if (found != nullptr)
        CFRelease(found);

    // Not there: generate, store, and hand out. ThisDeviceOnly keeps the
    // key off any synchronization service -- the whole point is that the
    // ciphertext without this key is useless.
    QByteArray key = GenerateKey();
    if (key.isEmpty())
        return std::nullopt;
    CFDataRef keyData = CFDataCreate(kCFAllocatorDefault,
                                     reinterpret_cast<const UInt8 *>(
                                         key.constData()),
                                     key.size());
    if (!keyData)
        return std::nullopt;
    CFMutableDictionaryRef add = ItemAttributes();
    CFDictionarySetValue(add, kSecValueData, keyData);
    CFDictionarySetValue(add, kSecAttrAccessible,
                         kSecAttrAccessibleWhenUnlockedThisDeviceOnly);
    status = SecItemAdd(add, nullptr);
    CFRelease(add);
    CFRelease(keyData);

    if (status == errSecSuccess)
        return key;
    // A duplicate (added between the lookup and here) is fine -- read it.
    if (status == errSecDuplicateItem)
    {
        CFMutableDictionaryRef again = ItemAttributes();
        CFDictionarySetValue(again, kSecReturnData, kCFBooleanTrue);
        CFDictionarySetValue(again, kSecMatchLimit, kSecMatchLimitOne);
        CFDataRef data = nullptr;
        status = SecItemCopyMatching(again,
                                     reinterpret_cast<CFTypeRef *>(&data));
        CFRelease(again);
        if (status == errSecSuccess && data != nullptr)
        {
            QByteArray existing(reinterpret_cast<const char *>(
                                    CFDataGetBytePtr(data)),
                                static_cast<int>(CFDataGetLength(data)));
            CFRelease(data);
            if (existing.size() == 32)
                return existing;
        }
        if (data != nullptr)
            CFRelease(data);
    }
    return std::nullopt;
}

#else // Linux / other Unix

std::optional<QByteArray> SecretStore::FileKey(void)
{
#ifdef SNMPB_HAVE_LIBSECRET
    // Every reserved field, in order: four then three gints and four
    // pointers in current libsecret. Zeroing them all is what keeps the
    // strict -Wextra -Werror build quiet.
    static const SecretSchema schema = {
        "org.snmpb.SnmpB.FileKey", SECRET_SCHEMA_DONT_MATCH_NAME,
        {{"service", SECRET_SCHEMA_ATTRIBUTE_STRING},
         {"account", SECRET_SCHEMA_ATTRIBUTE_STRING},
         {nullptr, (SecretSchemaAttributeType)0}},
        0, 0, 0, 0, nullptr, nullptr, nullptr, nullptr};

    // Attributes are the lookup keys; the secret itself is the key bytes in
    // base64, because the Secret Service stores strings.
    GError *error = nullptr;
    gchar *value = secret_password_lookup_sync(
        &schema, nullptr, &error, "service", "org.snmpb.SnmpB", "account",
        KeyAccount, nullptr);
    if (error)
    {
        g_error_free(error);
        return std::nullopt;
    }
    if (value)
    {
        QByteArray key = QByteArray::fromBase64(QByteArray(value));
        secret_password_free(value);
        if (key.size() == 32)
            return key;
        return std::nullopt;
    }

    QByteArray key = GenerateKey();
    if (key.isEmpty())
        return std::nullopt;
    gboolean stored = secret_password_store_sync(
        &schema, SECRET_COLLECTION_DEFAULT,
        "SnmpB configuration file key",
        key.toBase64().constData(), nullptr, &error, "service",
        "org.snmpb.SnmpB", "account", KeyAccount, nullptr);
    if (error)
        g_error_free(error);
    if (!stored)
        return std::nullopt;
    return key;
#else
    // Built without libsecret: no OS store to ask, the caller falls back.
    return std::nullopt;
#endif
}

#endif
