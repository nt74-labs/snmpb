// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// OpenSSL-side TLS client preparation for the net-snmp engine.
//
// net-snmp's TLSTM only loads certificates from its own SNMPCONFPATH
// directory tree and its client verification uses SHA-1 certificate
// fingerprints. The profile, however, carries arbitrary certificate paths,
// a separate key file with an optional passphrase, a minimum protocol
// version and a SHA-256 pin. This module bridges the two: it performs one
// verifying OpenSSL handshake against the target (chain, identity,
// minimum version, pin), stages the verified material into the net-snmp
// certificate store under private copies, and after net-snmp has opened
// its own session re-checks the negotiated version and pin on the real
// connection. The handshake binds the staged peer certificate as the
// expected SHA-1 fingerprint, so the second connection cannot substitute
// a different certificate.
#ifndef TLSCLIENT_H
#define TLSCLIENT_H

#include "tlssettings.h"

#include <QString>
#include <QStringList>

struct netsnmp_transport_s;
typedef struct netsnmp_transport_s netsnmp_transport;

namespace SnmpB
{
namespace TlsClient
{
// The private directory net-snmp scans for certificates (SNMPCONFPATH).
QString StagingRoot();
bool EnsureStagingRoot(QString *error);

struct Staged
{
    QString localCert;   // basename of the client certificate in tls/certs
    QString peerCert;    // basename of the verified peer cert in tls/certs
    QString trustCert;   // basename of the trust anchor in tls/ca-certs
    QStringList files;   // absolute paths to delete after the session opens
};

// Runs the verifying handshake, stages the verified client identity,
// peer certificate and trust anchor, and refreshes the net-snmp cert
// store. On failure nothing is left on disk and *error explains why.
bool Stage(const TlsSettings &settings, const QString &host, quint16 port,
           Staged *staged, QString *error, int timeoutMs = 5000);

void Cleanup(const Staged &staged);

// The SSL* behind an open net-snmp TLS transport, or nullptr if the
// transport is not a TLS client.
void *SessionSsl(netsnmp_transport *transport);

// Re-checks the actual net-snmp handshake against the profile policy:
// negotiated protocol version at least minVersion, and the peer leaf
// certificate matching the SHA-256 pin (when one is configured).
bool VerifyHandshake(void *ssl, const TlsSettings &settings, QString *error);
} // namespace TlsClient
} // namespace SnmpB

// The PIN helpers declared in tlssupport.h are implemented in tlsclient.cpp
// so the engine library (which does not link the dialog-side tlssupport.cpp)
// can use them.
#endif // TLSCLIENT_H
