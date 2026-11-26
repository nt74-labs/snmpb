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
#include <optional>

namespace SecretStore
{
// The key, creating and storing it on first call. nullopt when the OS
// store is unavailable, refused, or unusable for another reason -- the
// caller's signal to fall back (protectedstore.h) rather than to fail.
std::optional<QByteArray> FileKey(void);
}

#endif // SECRETSTORE_H
