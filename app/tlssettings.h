// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// Certificate material for one TLS profile (RFC 6353 + TSM, RFC 5591):
// the fields the profile dialog edits and the engine-agnostic
// validation. Deliberately free of engine headers - both adapters read
// these fields (ADR 0010), so this header must not drag either engine's
// includes into the other's translation units.
#ifndef TLSSETTINGS_H
#define TLSSETTINGS_H

#include <QByteArray>
#include <QString>

class AgentProfile;

// Certificate material for one TLS profile. The fields map one-to-one onto
// the profile dialog, and are kept in QString because that is what both the
// dialog and QSettings use.
struct TlsSettings
{
    QString certFile;
    QString keyFile;        // empty: the private key is in certFile
    QString passphrase;
    QString caFile;         // file (PEM bundle) or directory
    QString securityName;   // tmSecurityName sent with requests
    QString identity;       // expected server identity; empty: the address
    QString pin;            // optional SHA-256 fingerprint (hex)
    bool verifyIdentity = true;
    int minVersion = 12;    // 12 or 13

    static TlsSettings FromProfile(const AgentProfile *profile);

    bool operator==(const TlsSettings &other) const;

    // Check the local material before a request: absolute paths, readable
    // files, PEM that parses, a key that belongs to the certificate and a
    // certificate inside its validity window. Remote failures (untrusted
    // issuer, identity mismatch, rejected security name) are reported by
    // the engine's TLS layer after the handshake.
    bool Validate(QString *error) const;
};

#endif // TLSSETTINGS_H
