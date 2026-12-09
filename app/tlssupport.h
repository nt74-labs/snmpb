// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// TLS transport support for the SNMP engine (RFC 6353 + TSM, RFC 5591).
//
// The transport itself is net-snmp's TSM/TLS (ADR 0010); this file owns
// the validation the application still owes the operator before the
// library ever sees the files:
//
//   - the TlsTmSecurityCallback, which maps a peer certificate to a security
//     name and enforces an optional pinned fingerprint,
//   - the one session-level operation the Snmp API lacks: replacing the TLS
//     transport mappings when the selected profile's TLS settings change.
//
// The profile's certificate/trust settings live engine-neutrally in
// tlssettings.h (ADR 0010: both adapters read them); this header is the
// app-side machinery around them and must stay out of the net-snmp
// translation units.
#ifndef TLSSUPPORT_H
#define TLSSUPPORT_H


#include <QByteArray>
#include <QString>

#include <string>
#include <vector>

#include "tlssettings.h"

#include <openssl/ossl_typ.h>

// RFC 6353 s3.1.2 fingerprint pinning shared by the settings validation:
// a pinned fingerprint turns "trusted by this CA" into "trusted and it is
// exactly this certificate". The certificate-to-security-name mapping was
// the snmp++ TLSTM callback's job (ADR 0006); net-snmp's TLS transport
// domain checks identities itself from the session's transport
// configuration (their_hostname / peerCert), and the security name rides
// the session.
namespace TlsPin
{
// Normalizes "aa:bb:cc" / hex forms to bare uppercase hex, or an empty
// QByteArray when the text is not a SHA-256 fingerprint's shape.
QByteArray NormalizeFingerprint(const QByteArray &text);

// The certificate's SHA-256 digest, or an empty QByteArray when the
// digest cannot be computed.
QByteArray Sha256Fingerprint(X509 *certificate);
}

#endif // TLSSUPPORT_H
