// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// TLS transport support for the snmp++ engine (RFC 6353 + TSM, RFC 5591).
//
// The transport itself is snmp++'s TLSTM; this file owns the pieces the
// library deliberately leaves to the application (ADR 0006):
//
//   - the TlsTmSecurityCallback, which maps a peer certificate to a security
//     name and enforces an optional pinned fingerprint,
//   - the one session-level operation the Snmp API lacks: replacing the TLS
//     transport mappings when the selected profile's TLS settings change.
//
// The profile's certificate/trust settings live engine-neutrally in
// tlssettings.h (ADR 0010: both adapters read them); this header is the
// snmp++-side machinery around them and must stay out of the net-snmp
// translation units.
#ifndef TLSSUPPORT_H
#define TLSSUPPORT_H

#include <QByteArray>
#include <QString>

#include <string>
#include <vector>

#include "tlssettings.h"

#include <snmp_pp/tls_tm_security_callback.h>
#include <snmp_pp/tls_transport_mapping.h>
#include <snmp_pp/uxsnmp.h>

// RFC 6353 §3.1.2 mapping: prefer a subjectAltName (dNSName, rfc822Name,
// iPAddress), then the subject CN, then the certificate's SHA-256 fingerprint.
// An empty map is a protocol error and TLSTM tears the session down. When a
// fingerprint is pinned, the peer's leaf certificate must match it, which
// turns "trusted by this CA" into "trusted and it is exactly this certificate".
class TlsSecurityCallback : public TlsTmSecurityCallback
{
public:
    void SetPin(const QByteArray &pin) { pin_ = NormalizeFingerprint(pin); }

    OctetStr get_security_name(STACK_OF(X509) *peer_chain) override;
    bool is_client_certificate_accepted(X509 *) override { return true; }
    bool is_server_certificate_accepted(STACK_OF(X509) *peer_chain) override;
    bool is_accepted_issuer(X509 *) override { return true; }
    std::string get_local_certificate_alias(const Address &) override
        { return std::string(); }

    static QByteArray NormalizeFingerprint(const QByteArray &text);
    static QByteArray Sha256Fingerprint(X509 *certificate);

private:
    QByteArray pin_;
};

// Snmp, plus the one operation the public API does not expose: dropping the
// TLS transport mappings when a different profile (or different certificate
// material) is selected. Mappings are replaced between requests only; the
// event list is told to forget the old socket first.
class SnmpbSession : public Snmp
{
public:
    using Snmp::Snmp;

    void ReplaceTlsMappings(const std::vector<TransportMapping *> &mappings);
    // Drops every TLS mapping (closes nothing the OS has not already closed
    // when the peer went away, but takes the dead socket out of the session's
    // event list). Called after a transport failure so the next request
    // re-establishes the connection.
    void RemoveTlsMappings();
};

#endif // TLSSUPPORT_H
