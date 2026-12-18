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
#include <gio/gio.h>   // g_error_matches, G_DBUS_ERROR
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

QByteArray GenerateKey()
{
    return FileCrypto::NewKey();
}
} // namespace

// The one entry point, plus the test override (secretstore.h). The platform
// implementations classify their failures: a store that exists but fails
// right now must reach the caller differently from a platform that has no
// store at all, because only the latter may trigger the plaintext fallback.
namespace
{
SecretStore::KeyProvider g_keyProvider = nullptr;
}

void SecretStore::SetKeyProviderForTests(KeyProvider provider)
{
    g_keyProvider = provider;
}

SecretStore::KeyResult FileKeyWindows();
SecretStore::KeyResult FileKeyMacOS();
SecretStore::KeyResult FileKeyLinux();

SecretStore::KeyResult SecretStore::FileKey()
{
    if (g_keyProvider)
        return g_keyProvider();
#if defined(Q_OS_WIN)
    return FileKeyWindows();
#elif defined(Q_OS_MACOS)
    return FileKeyMacOS();
#else
    return FileKeyLinux();
#endif
}

#if defined(Q_OS_WIN)

namespace
{
QString BlobPath()
{
    return AppPaths::DataDir() + QStringLiteral("/file-key.blob");
}
} // namespace

SecretStore::KeyResult FileKeyWindows()
{
    DATA_BLOB in, out;
    QByteArray key;

    QFile blob(BlobPath());
    if (blob.open(QIODevice::ReadOnly))
    {
        const QByteArray wrapped = blob.readAll();
        blob.close();
        if (wrapped.isEmpty())
        // An empty blob carries no key and regenerating can strand
        // nothing: known gone, the deliberate fallback applies.
        return { QByteArray(), SecretStore::Status::Missing };
        in.pbData = reinterpret_cast<BYTE *>(
            const_cast<char *>(wrapped.constData()));
        in.cbData = static_cast<DWORD>(wrapped.size());
        if (!CryptUnprotectData(&in, nullptr, nullptr, nullptr, nullptr, 0,
                                &out))
            // Different user or machine: the key is known lost, not stuck
            // behind a failure; the fallback (and the migration on the
            // next save) is the intended recovery.
            return { QByteArray(), SecretStore::Status::Missing };
        key = QByteArray(reinterpret_cast<const char *>(out.pbData),
                         static_cast<int>(out.cbData));
        LocalFree(out.pbData);
        if (key.size() != 32)
            // Provably not our format: regenerate silently and every
            // envelope written under the real key is stranded.
            return { QByteArray(), SecretStore::Status::Missing };
        return { key, SecretStore::Status::Ready };
    }

    // A blob that exists but could not be opened (a sharing violation
    // or an antivirus lock) is not an absent blob: generating and
    // writing a new key would overwrite it and strand every envelope.
    // Report it like any other unreachable store until the next call.
    if (QFile::exists(BlobPath()))
        return { QByteArray(), SecretStore::Status::Unavailable };

    key = GenerateKey();
    if (key.isEmpty())
        return { QByteArray(), SecretStore::Status::Unavailable };
    in.pbData = reinterpret_cast<BYTE *>(
        const_cast<char *>(key.constData()));
    in.cbData = static_cast<DWORD>(key.size());
    if (!CryptProtectData(&in, L"SnmpB configuration file key", nullptr,
                          nullptr, nullptr, 0, &out))
        return { QByteArray(), SecretStore::Status::Unavailable };
    const QByteArray wrapped(reinterpret_cast<const char *>(out.pbData),
                             static_cast<int>(out.cbData));
    LocalFree(out.pbData);

    // The blob is the only copy: write it through QSaveFile so a crash mid
    // creation cannot leave a half-written blob behind.
    QSaveFile save(BlobPath());
    if (!save.open(QIODevice::WriteOnly) ||
        save.write(wrapped) != wrapped.size() || !save.commit())
        return { QByteArray(), SecretStore::Status::Unavailable };
    return { key, SecretStore::Status::Ready };
}

#elif defined(Q_OS_MACOS)

namespace
{
const CFStringRef ServiceName = CFSTR("org.snmpb.SnmpB");
const CFStringRef AccountName = CFSTR("config-file-key");

// The one query both the lookup and the create path need: the generic
// password item of this application, this account.
CFMutableDictionaryRef ItemAttributes()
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

SecretStore::KeyResult FileKeyMacOS()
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
            return { key, SecretStore::Status::Ready };
        // Not our format: overwriting it would strand every envelope
        // written under the real key. Known unusable, not transient.
        return { QByteArray(), SecretStore::Status::Missing };
    }
    if (found != nullptr)
        CFRelease(found);

    if (status != errSecItemNotFound)
    {
        // The lookup failed for another reason: the keychain is locked,
        // the user denied the prompt, the security server is down. The
        // item most likely still exists behind the failure, so
        // generating a replacement here would strand every existing
        // envelope, and a plaintext save would hide that it happened.
        // The caller refuses the operation instead (secretstore.h).
        return { QByteArray(), SecretStore::Status::Unavailable };
    }

    // Not there: generate, store, and hand out. ThisDeviceOnly keeps the
    // key off any synchronization service -- the whole point is that the
    // ciphertext without this key is useless.
    QByteArray key = GenerateKey();
    if (key.isEmpty())
        return { QByteArray(), SecretStore::Status::Unavailable };
    CFDataRef keyData = CFDataCreate(kCFAllocatorDefault,
                                     reinterpret_cast<const UInt8 *>(
                                         key.constData()),
                                     key.size());
    if (!keyData)
        return { QByteArray(), SecretStore::Status::Unavailable };
    CFMutableDictionaryRef add = ItemAttributes();
    CFDictionarySetValue(add, kSecValueData, keyData);
    CFDictionarySetValue(add, kSecAttrAccessible,
                         kSecAttrAccessibleWhenUnlockedThisDeviceOnly);
    status = SecItemAdd(add, nullptr);
    CFRelease(add);
    CFRelease(keyData);

    if (status == errSecSuccess)
        return { key, SecretStore::Status::Ready };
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
                return { existing, SecretStore::Status::Ready };
        }
        if (data != nullptr)
            CFRelease(data);
    }
    return { QByteArray(), SecretStore::Status::Unavailable };
}

#else // Linux / other Unix

SecretStore::KeyResult FileKeyLinux()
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

    // The headless test is "can we speak to a session bus at all?" A
    // machine with no bus (a container, an SSH session with no desktop:
    // autolaunch fails, no $DISPLAY, maybe no dbus-launch installed
    // either) fails HERE, in the connection layer, with an error that is
    // not a secret-service error at all. There is no store on such a
    // machine -- that is the documented plaintext-fallback world, and
    // it must not read as "store unreachable", whose save-refusal would
    // announce itself with a widget nobody can click in that same
    // session. Everything below this point is a real secret service
    // failing, and those cases refuse the save.
    GError *busError = nullptr;
    GDBusConnection *bus =
        g_bus_get_sync(G_BUS_TYPE_SESSION, nullptr, &busError);
    if (busError)
    {
        g_error_free(busError);
        return { QByteArray(), SecretStore::Status::Missing };
    }
    g_object_unref(bus);

    // Attributes are the lookup keys; the secret itself is the key bytes in
    // base64, because the Secret Service stores strings.
    GError *error = nullptr;
    gchar *value = secret_password_lookup_sync(
        &schema, nullptr, &error, "service", "org.snmpb.SnmpB", "account",
        KeyAccount, nullptr);
    if (error)
    {
        // "The name org.freedesktop.secrets is not owned by any process"
        // at lookup time means there is no secret service on this bus at
        // all -- the documented headless case, where the plaintext
        // fallback applies. (Residual, unchanged from before: the same
        // error is also visible for the first seconds of a session whose
        // keyring service has not come up yet; a save in that window
        // still falls back.) Every other error -- the collection is
        // locked, the unlock prompt was dismissed, the service failed
        // mid-call -- means the key sits behind a failure, and the save
        // must be refused rather than downgraded.
        const bool noService =
            g_error_matches(error, G_DBUS_ERROR,
                            G_DBUS_ERROR_SERVICE_UNKNOWN) ||
            g_error_matches(error, G_DBUS_ERROR,
                            G_DBUS_ERROR_NAME_HAS_NO_OWNER);
        g_error_free(error);
        return { QByteArray(),
                 noService ? SecretStore::Status::Missing
                           : SecretStore::Status::Unavailable };
    }
    if (value)
    {
        QByteArray key = QByteArray::fromBase64(QByteArray(value));
        secret_password_free(value);
        if (key.size() == 32)
            return { key, SecretStore::Status::Ready };
        // Not our format: overwriting it would strand every envelope
        // written under the real key. Known unusable, not transient.
        return { QByteArray(), SecretStore::Status::Missing };
    }

    QByteArray key = GenerateKey();
    if (key.isEmpty())
        return { QByteArray(), SecretStore::Status::Unavailable };
    gboolean stored = secret_password_store_sync(
        &schema, SECRET_COLLECTION_DEFAULT,
        "SnmpB configuration file key",
        key.toBase64().constData(), nullptr, &error, "service",
        "org.snmpb.SnmpB", "account", KeyAccount, nullptr);
    if (error)
        g_error_free(error);
    if (!stored)
        return { QByteArray(), SecretStore::Status::Unavailable };
    return { key, SecretStore::Status::Ready };
#else
    // Built without libsecret: no OS store to ask, the caller falls back.
    return { QByteArray(), SecretStore::Status::Missing };
#endif
}

#endif
