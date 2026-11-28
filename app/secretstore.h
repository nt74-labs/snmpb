// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Where the credential-file key lives: the operating system's own secret
// store, the mechanism the industry uses for exactly this problem.
//
//   Windows   CryptProtectData (DPAPI). A random key is generated once and
//             stored DPAPI-protected in a blob file next to the data files;
//             DPAPI binds the blob to the user account, so a different
//             local user, or the same user's files copied to another
//             machine without the roaming profile, cannot open it. This is
//             the shape Chrome and the .NET ProtectedData API use.
//   macOS     Keychain, through the Security framework. The key is a
//             generic password item owned by the application; reading it
//             back needs no prompt because the creating process is allowed
//             by the item's ACL.
//   Linux     libsecret (the Secret Service client library). Available
//             whenever a desktop session with a secret service runs;
//             headless machines have none and fall back to plaintext files
//             restricted to the owner (see protectedstore.h).
//
// The store returns one 256-bit key shared by both credential files. It is
// created on first use and never leaves the OS store: the application asks
// for it at every read and write, like every other credential consumer.

#ifndef SECRETSTORE_H
#define SECRETSTORE_H

#include <QByteArray>

namespace SecretStore
{
// Three outcomes, because the caller must not treat two of them alike:
//   Ready        the key, delivered.
//   Missing      nothing to encrypt with, and it is not coming back: the
//                platform has no store (a headless Linux machine, a build
//                without libsecret) or the stored key is provably unusable
//                (a DPAPI blob from another user or machine, a wrong-size
//                item). The deliberate plaintext fallback applies
//                (protectedstore.h).
//   Unavailable  a store exists but cannot service the call right now:
//                a locked keyring, a dismissed unlock prompt, a first
//                generation that could not be written. The key is
//                probably intact behind the failure. Never fall back and
//                never displace a stored envelope on this outcome; the
//                save is refused and retried later.
enum class Status { Ready, Missing, Unavailable };

struct KeyResult
{
    QByteArray key;   // non-empty only with Status::Ready
    Status status;
};

// The key, creating and storing it on first call.
KeyResult FileKey();

// Test seam: a function standing in for the platform store, so the
// refusal and fallback branches run deterministically on every machine
// and CI runner, whatever the host's own store does. Production code
// never calls this; passing nullptr restores the real implementation.
using KeyProvider = KeyResult (*)();
void SetKeyProviderForTests(KeyProvider provider);
}
#endif // SECRETSTORE_H
