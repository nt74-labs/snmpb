// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "filecrypto.h"

#include <openssl/evp.h>
#include <openssl/rand.h>

namespace
{
const char Magic[] = {'S', 'n', 'm', 'p', 'B', 'E', 'n', 'c'};
const unsigned char Version = 1;
const int NonceSize = 12;
const int TagSize = 16;
const int KeySize = 32;
const int HeaderSize = static_cast<int>(sizeof(Magic)) + 1 + NonceSize;
const int MinEnvelopeSize = HeaderSize + TagSize;

// The GCM additional authenticated data: the magic, the version and the
// purpose string travel with the ciphertext, so a blob copied between files
// (or from another application) fails authentication.
QByteArray AuthenticatedData(const QByteArray &purpose)
{
    QByteArray aad(Magic, sizeof(Magic));
    aad.append(static_cast<char>(Version));
    aad.append(purpose);
    return aad;
}
} // namespace

namespace FileCrypto
{
QByteArray NewKey()
{
    QByteArray key(KeySize, Qt::Uninitialized);
    if (RAND_bytes(reinterpret_cast<unsigned char *>(key.data()), KeySize) != 1)
        return QByteArray();
    return key;
}

bool IsEnvelope(const QByteArray &bytes)
{
    return bytes.size() >= MinEnvelopeSize &&
           bytes.startsWith(QByteArray(Magic, sizeof(Magic))) &&
           static_cast<unsigned char>(bytes[sizeof(Magic)]) == Version;
}

bool Encrypt(const QByteArray &key, const QByteArray &purpose,
             const QByteArray &plain, QByteArray *envelope)
{
    if (key.size() != KeySize)
        return false;

    QByteArray nonce(NonceSize, Qt::Uninitialized);
    if (RAND_bytes(reinterpret_cast<unsigned char *>(nonce.data()),
                   NonceSize) != 1)
        return false;

    EVP_CIPHER_CTX *ctx = EVP_CIPHER_CTX_new();
    if (!ctx)
        return false;
    bool ok = EVP_EncryptInit_ex(ctx, EVP_aes_256_gcm(), nullptr,
                                 reinterpret_cast<const unsigned char *>(
                                     key.constData()),
                                 reinterpret_cast<const unsigned char *>(
                                     nonce.constData())) == 1;

    // The AAD goes through Update with a null output buffer.
    int len = 0;
    const QByteArray aad = AuthenticatedData(purpose);
    if (ok)
        ok = EVP_EncryptUpdate(ctx, nullptr, &len,
                               reinterpret_cast<const unsigned char *>(
                                   aad.constData()),
                               aad.size()) == 1;

    QByteArray body;
    if (ok)
    {
        body.resize(plain.size());
        ok = EVP_EncryptUpdate(
                 ctx,
                 reinterpret_cast<unsigned char *>(body.data()), &len,
                 reinterpret_cast<const unsigned char *>(plain.constData()),
                 plain.size()) == 1;
        body.resize(ok ? len : 0);
    }

    // Final has no output for a stream cipher; it only completes the state.
    if (ok)
        ok = EVP_EncryptFinal_ex(ctx, nullptr, &len) == 1;

    QByteArray tag(TagSize, Qt::Uninitialized);
    if (ok)
        ok = EVP_CIPHER_CTX_ctrl(ctx, EVP_CTRL_GCM_GET_TAG, TagSize,
                                 tag.data()) == 1;

    EVP_CIPHER_CTX_free(ctx);
    if (!ok)
        return false;

    *envelope = QByteArray(Magic, sizeof(Magic));
    envelope->append(static_cast<char>(Version));
    envelope->append(nonce);
    envelope->append(body);
    envelope->append(tag);
    return true;
}

bool Decrypt(const QByteArray &key, const QByteArray &purpose,
             const QByteArray &envelope, QByteArray *plain)
{
    if (key.size() != KeySize || !IsEnvelope(envelope))
        return false;

    const QByteArray nonce = envelope.mid(sizeof(Magic) + 1, NonceSize);
    const QByteArray body = envelope.mid(HeaderSize,
                                         envelope.size() - HeaderSize -
                                         TagSize);
    const QByteArray tag = envelope.right(TagSize);

    EVP_CIPHER_CTX *ctx = EVP_CIPHER_CTX_new();
    if (!ctx)
        return false;
    bool ok = EVP_DecryptInit_ex(ctx, EVP_aes_256_gcm(), nullptr,
                                 reinterpret_cast<const unsigned char *>(
                                     key.constData()),
                                 reinterpret_cast<const unsigned char *>(
                                     nonce.constData())) == 1;

    int len = 0;
    const QByteArray aad = AuthenticatedData(purpose);
    if (ok)
        ok = EVP_DecryptUpdate(ctx, nullptr, &len,
                               reinterpret_cast<const unsigned char *>(
                                   aad.constData()),
                               aad.size()) == 1;

    QByteArray output;
    if (ok)
    {
        output.resize(body.size());
        ok = EVP_DecryptUpdate(
                 ctx,
                 reinterpret_cast<unsigned char *>(output.data()), &len,
                 reinterpret_cast<const unsigned char *>(body.constData()),
                 body.size()) == 1;
        output.resize(ok ? len : 0);
    }

    // The tag must be set before Final; Final verifies it and returns 0 on
    // a mismatch.
    if (ok)
        ok = EVP_CIPHER_CTX_ctrl(ctx, EVP_CTRL_GCM_SET_TAG, TagSize,
                                 const_cast<char *>(tag.constData())) == 1;
    if (ok)
    {
        QByteArray tail(EVP_MAX_BLOCK_LENGTH, Qt::Uninitialized);
        ok = EVP_DecryptFinal_ex(
                 ctx, reinterpret_cast<unsigned char *>(tail.data()),
                 &len) == 1;
        if (ok)
            output.append(tail.constData(), len);
    }

    EVP_CIPHER_CTX_free(ctx);
    if (!ok)
        return false;

    *plain = output;
    return true;
}
} // namespace FileCrypto
