// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The on-disk envelope for the credential files (agents.ini, usm_users.dat).
//
// The primitives are the industry-standard ones -- AES-256-GCM from OpenSSL,
// the library the application already depends on for SNMPv3 USM and TLS.
// Nothing here invents a cipher; what this module owns is the file format
// around them:
//
//   offset  size  field
//   0        8    magic, "SnmpBEnc"
//   8        1    format version (0x01; a different version refuses to load)
//   9       12    nonce, fresh from OpenSSL's CSPRNG per encryption
//   21       ..   ciphertext, followed by the 16-byte GCM tag
//
// The GCM additional authenticated data binds the magic, the version and a
// caller-provided purpose string together with the ciphertext, so a blob
// copied from one file into the other (or from another application's file)
// fails authentication rather than decrypting into plausible garbage.
//
// Encryption is called on every save and the nonce is never reused: the key
// is 256 bits and the nonce 96 random bits, so the birthday bound is far
// beyond anything a configuration file reaches.

#ifndef FILECRYPTO_H
#define FILECRYPTO_H

#include <QByteArray>

namespace FileCrypto
{
// A fresh 256-bit key from OpenSSL's CSPRNG. Empty on internal error.
QByteArray NewKey(void);

// True when @p bytes carry the envelope magic and version this build reads.
bool IsEnvelope(const QByteArray &bytes);

// Encrypts @p plain into @p envelope under @p key, authenticated with
// @p purpose (see the header comment). Returns false on an OpenSSL failure;
// @p envelope is then left unchanged.
bool Encrypt(const QByteArray &key, const QByteArray &purpose,
             const QByteArray &plain, QByteArray *envelope);

// Decrypts @p envelope under @p key into @p plain. Returns false when the
// envelope is malformed, was written by a different version, does not carry
// @p purpose, fails authentication, or OpenSSL fails; @p plain is then left
// unchanged. A caller that must distinguish "tampered with" from "wrong
// key" should not rely on this -- both return false by design, so an
// attacker probing a file learns nothing about which check failed.
bool Decrypt(const QByteArray &key, const QByteArray &purpose,
             const QByteArray &envelope, QByteArray *plain);
}

#endif // FILECRYPTO_H
