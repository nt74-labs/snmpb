// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// tls-probe -- prove RFC 6353 (TLSTM + TSM) through the snmp++ build and the
// async event loop this application uses.
//
// It is the TLS counterpart of tcp-probe: the same session, the same
// SNMPProcessPendingEvents() pump, a UTarget with the Transport Security Model,
// and a TlsTmSecurityCallback that maps the server certificate to a security
// name (and can pin its fingerprint). Positive run: GET, GETNEXT, GETBULK, a
// walk and a SET. It then points the same session at a refused port, which must
// fail instead of being answered by the previous connection.
//
// With "fail" as the last argument the tool expects the request to fail and
// prints the transport's own reason, so the negative cases (wrong CA, wrong
// identity, wrong pin, missing client certificate) can be checked one by one.
//
// Build and run: see tls-probe.sh next to this file.

#include <snmp_pp/log.h>
#include <snmp_pp/snmp_pp.h>
#include <snmp_pp/tls_transport_mapping.h>

#include <openssl/evp.h>
#include <openssl/x509.h>
#include <openssl/x509v3.h>

#include <algorithm>
#include <chrono>
#include <cctype>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>

#ifdef SNMP_PP_NAMESPACE
using namespace Snmp_pp;
#endif

namespace {

const char *const kSysName = "1.3.6.1.2.1.1.5.0";
const char *const kSystemGroup = "1.3.6.1.2.1.1";
const char *const kIfDescr = "1.3.6.1.2.1.2.2.1.2";
const char *const kAuthenTraps = "1.3.6.1.2.1.11.30.0";
const int kTimeoutDs = 300;
int request_timeout() {
    const char *value = std::getenv("TLS_PROBE_TIMEOUT");
    return value ? std::atoi(value) : kTimeoutDs;
}

// The same two jobs the application's callback does: derive a non-empty
// tmSecurityName (TSM rejects an empty one) and enforce an optional pin.
class ProbeTlsCallback : public TlsTmSecurityCallback
{
public:
    explicit ProbeTlsCallback(const std::string &pin)
    {
        for (char c : pin)
            if (c != ':' && c != ' ')
                pin_ += static_cast<char>(std::toupper(
                    static_cast<unsigned char>(c)));
    }

    OctetStr get_security_name(STACK_OF(X509) *chain) override
    {
        X509 *leaf = chain && sk_X509_num(chain) > 0
                         ? sk_X509_value(chain, 0)
                         : nullptr;
        if (!leaf)
            return OctetStr();

        const X509_NAME *subject = X509_get_subject_name(leaf);
        const int index =
            subject ? X509_NAME_get_index_by_NID(subject, NID_commonName, -1)
                    : -1;
        if (index >= 0)
        {
            const X509_NAME_ENTRY *entry = X509_NAME_get_entry(subject, index);
            const ASN1_STRING *data =
                entry ? X509_NAME_ENTRY_get_data(entry) : nullptr;
            unsigned char *utf8 = nullptr;
            const int length = data ? ASN1_STRING_to_UTF8(&utf8, data) : -1;
            if (length > 0)
            {
                const std::string common(
                    reinterpret_cast<const char *>(utf8), length);
                OPENSSL_free(utf8);
                return OctetStr(common.c_str());
            }
        }

        return OctetStr(fingerprint(leaf).c_str());
    }

    bool is_client_certificate_accepted(X509 *) override { return true; }

    bool is_server_certificate_accepted(STACK_OF(X509) *chain) override
    {
        if (pin_.empty())
            return true;
        X509 *leaf = chain && sk_X509_num(chain) > 0
                         ? sk_X509_value(chain, 0)
                         : nullptr;
        return leaf && fingerprint(leaf) == pin_;
    }

    bool is_accepted_issuer(X509 *) override { return true; }
    std::string get_local_certificate_alias(const Address &) override
        { return std::string(); }

private:
    static std::string fingerprint(X509 *cert)
    {
        unsigned char digest[EVP_MAX_MD_SIZE];
        unsigned int length = 0;
        if (!cert || X509_digest(cert, EVP_sha256(), digest, &length) != 1)
            return std::string();
        static const char hex[] = "0123456789ABCDEF";
        std::string text;
        for (unsigned int i = 0; i < length; ++i)
        {
            text += hex[digest[i] >> 4];
            text += hex[digest[i] & 0x0f];
        }
        return text;
    }

    std::string pin_;
};

struct Exchange
{
    bool done = false;
    int reason = -1;
    Pdu reply;
};

void callback(int reason, Snmp *, Pdu &pdu, SnmpTarget &, void *cd)
{
    Exchange *exchange = static_cast<Exchange *>(cd);
    exchange->done = true;
    exchange->reason = reason;
    exchange->reply.clear();
    exchange->reply.set_type(pdu.get_type());
    const int count = pdu.get_vb_count();
    Vb vbs[64];
    const int n = count < 64 ? count : 64;
    for (int i = 0; i < n; ++i)
        pdu.get_vb(vbs[i], i);
    if (n > 0)
        exchange->reply.set_vblist(vbs, n);
    exchange->reply.set_error_status(pdu.get_error_status());
    exchange->reply.set_error_index(pdu.get_error_index());
}

int run_async(Snmp &snmp, Pdu &pdu, UTarget &target, Exchange &exchange,
              long *elapsed_ms)
{
    exchange.done = false;
    exchange.reason = -1;
    exchange.reply.clear();

    int queued;
    if (pdu.get_type() == sNMP_PDU_GETNEXT)
        queued = snmp.get_next(pdu, target, callback, &exchange);
    else if (pdu.get_type() == sNMP_PDU_SET)
        queued = snmp.set(pdu, target, callback, &exchange);
    else
        queued = snmp.get(pdu, target, callback, &exchange);

    if (queued != SNMP_CLASS_SUCCESS)
    {
        *elapsed_ms = 0;
        return queued;
    }

    const auto start = std::chrono::steady_clock::now();
    while (!exchange.done)
    {
        snmp.get_eventListHolder()->SNMPProcessPendingEvents();
        const long elapsed =
            std::chrono::duration_cast<std::chrono::milliseconds>(
                std::chrono::steady_clock::now() - start)
                .count();
        if (elapsed > 8000)
        {
            *elapsed_ms = elapsed;
            return queued == SNMP_CLASS_SUCCESS ? SNMP_CLASS_TIMEOUT : queued;
        }
    }
    *elapsed_ms = std::chrono::duration_cast<std::chrono::milliseconds>(
                      std::chrono::steady_clock::now() - start)
                      .count();
    return exchange.reason;
}

bool answered(int reason)
{
    return reason == SNMP_CLASS_SUCCESS || reason == SNMP_CLASS_ASYNC_RESPONSE;
}

std::string value_of(Pdu &pdu)
{
    if (pdu.get_vb_count() < 1)
        return std::string();
    Vb vb;
    pdu.get_vb(vb, 0);
    char buffer[512] = { 0 };
    vb.get_value(buffer);
    return std::string(buffer);
}

void make_get(Pdu &pdu, const char *oid)
{
    Vb vb;
    vb.set_oid(oid);
    pdu.clear();
    pdu += vb;
    pdu.set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);
}

// A walk is GETNEXT in a loop; the seed is the last returned OID.
int walk(Snmp &snmp, UTarget &target, const char *root, int max)
{
    Oid limit(root);
    Oid current(root);
    int rows = 0;
    for (; rows < max; ++rows)
    {
        Pdu pdu;
        Vb vb;
        vb.set_oid(current);
        pdu += vb;
        pdu.set_type(sNMP_PDU_GETNEXT);
        pdu.set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);

        Exchange exchange;
        long elapsed = 0;
        const int status = run_async(snmp, pdu, target, exchange, &elapsed);
        if (!answered(status))
            break;
        if (exchange.reply.get_vb_count() < 1)
            break;

        Vb returned;
        exchange.reply.get_vb(returned, 0);
        Oid oid;
        returned.get_oid(oid);
        if (returned.get_syntax() == sNMP_SYNTAX_ENDOFMIBVIEW ||
            oid.nCompare(limit.len(), limit))
            break;
        current = oid;
    }
    return rows;
}

} // namespace

int main(int argc, char **argv)
{
    if (argc < 7)
    {
        std::fprintf(stderr,
                     "usage: %s HOST PORT SECNAME CERT KEY CA "
                     "[IDENTITY] [PIN] [fail]\n", argv[0]);
        return 2;
    }

    const std::string host = argv[1];
    const std::string port = argv[2];
    const std::string secname = argv[3];
    const std::string cert = argv[4];
    const std::string key = argv[5];
    const std::string ca = argv[6];
    const std::string identity = argc > 7 ? argv[7] : "";
    const std::string pin = argc > 8 ? argv[8] : "";
    const bool expect_failure =
        argc > 9 && std::strcmp(argv[9], "fail") == 0;
    const char *first_oid =
        argc > 10 ? argv[10] : "1.3.6.1.2.1.1.5.0";

    DefaultLog::log()->set_filter(DEBUG_LOG, 15);

    int status = SNMP_CLASS_SUCCESS;
    Snmp snmp(status, 0, false);
    if (status != SNMP_CLASS_SUCCESS)
    {
        std::printf("session: %s\n", Snmp::error_msg(status));
        return 2;
    }

    int mp_status = SNMPv3_MP_OK;
    v3MP *mp = new v3MP("snmpb-tls-probe", 1, mp_status);
    if (mp_status != SNMPv3_MP_OK)
    {
        std::printf("v3MP: %s\n", Snmp::error_msg(mp_status));
        return 2;
    }
    snmp.set_mpv3(mp);

    // Snmp takes ownership of mappings (its destructor deletes them), so the
    // callback has to outlive the session as well.
    static ProbeTlsCallback callback_holder(pin.c_str());
    TLSTM *tls = new TLSTM(TcpAddress("0.0.0.0"), cert, key, ca,
                           &callback_holder);
    tls->set_min_tls_version("TLSv1.2");
    tls->set_connect_timeout(5000);
    if (!identity.empty())
        tls->set_server_identity(identity);
    if (!snmp.add_transport_mapping(tls))
    {
        std::printf("add_transport_mapping failed\n");
        delete tls;
        return 2;
    }

    const std::string address = host + "/" + port;
    UTarget target(TlsAddress(address.c_str()));
    target.set_version(version3);
    target.set_retry(0);
    target.set_timeout(request_timeout());
    target.set_security_model(SNMP_SECURITY_MODEL_TSM);
    target.set_security_name(secname.c_str());

    // RFC 5591 has no engine-ID discovery: ask for snmpEngineID.0 first,
    // exactly as the application does when a TLS profile has no explicit
    // context engine ID (RFC 5343 localEngineID in the first request).
    Pdu discovery;
    make_get(discovery, "1.3.6.1.6.3.10.2.1.1.0");
    const int discovery_status = snmp.get(discovery, target);

    if (expect_failure)
    {
        if (discovery_status == SNMP_CLASS_SUCCESS)
        {
            std::printf("FAIL: request unexpectedly succeeded\n");
            return 1;
        }
        std::printf("PASS (failed as expected): %s\n",
                    Snmp::error_msg(discovery_status));
        if (!tls->get_last_error().empty())
            std::printf("  reason: %s\n", tls->get_last_error().c_str());
        return 0;
    }

    if (discovery_status != SNMP_CLASS_SUCCESS || discovery.get_vb_count() < 1)
    {
        std::printf("FAIL: engine-ID discovery: %s\n",
                    Snmp::error_msg(discovery_status));
        if (!tls->get_last_error().empty())
            std::printf("  reason: %s\n", tls->get_last_error().c_str());
        return 1;
    }
    Vb engine_vb;
    discovery.get_vb(engine_vb, 0);
    OctetStr engine_id;
    engine_vb.get_value(engine_id);
    std::printf("engine-ID discovery    PASS  %2lu byte(s)\n",
                (unsigned long)engine_id.len());

    // Vendor-supported TSM pattern. For a security model without an
    // authoritative engine ID (TSM, RFC 5591), Snmp::snmp_engine() puts the
    // target's engine ID into the scoped PDU's contextEngineID and leaves
    // msgAuthoritativeEngineID to the security model, which fills in the local
    // one. Without this the next request carries no contextEngineID: the
    // engine-ID table cannot supply it, because a TSM response reports the
    // sender's engine ID and patch 0005 rightly refuses to cache that.
    target.set_engine_id(engine_id);

    Pdu pdu;
    make_get(pdu, first_oid);
    Exchange exchange;
    long elapsed = 0;
    int get_status;
    if (std::getenv("TLS_PROBE_BLOCKING"))
    {
        Pdu reply;
        const auto start = std::chrono::steady_clock::now();
        get_status = snmp.get(reply, target);
        elapsed = std::chrono::duration_cast<std::chrono::milliseconds>(
                      std::chrono::steady_clock::now() - start)
                      .count();
        exchange.reply = reply;
    }
    else
    {
        get_status = run_async(snmp, pdu, target, exchange, &elapsed);
    }

    if (!answered(get_status))
    {
        std::printf("FAIL: GET sysName.0: %s\n", Snmp::error_msg(get_status));
        if (!tls->get_last_error().empty())
            std::printf("  reason: %s\n", tls->get_last_error().c_str());
        return 1;
    }
    std::printf("GET sysName.0          PASS  %5ld ms  %s\n", elapsed,
                value_of(exchange.reply).c_str());

    // GETNEXT
    make_get(pdu, kSystemGroup);
    pdu.set_type(sNMP_PDU_GETNEXT);
    int next_status = run_async(snmp, pdu, target, exchange, &elapsed);
    std::printf("GETNEXT system         %s  %5ld ms\n",
                answered(next_status) ? "PASS" : "FAIL", elapsed);

    // GETBULK
    Pdu bulk;
    Vb bulk_vb;
    bulk_vb.set_oid(kIfDescr);
    bulk += bulk_vb;
    bulk.set_type(sNMP_PDU_GETBULK);
    bulk.set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);
    exchange.done = false;
    exchange.reason = -1;
    const int bulk_status = snmp.get_bulk(bulk, target, 0, 10, callback,
                                          &exchange);
    (void)bulk_status;
    const auto bulk_start = std::chrono::steady_clock::now();
    while (!exchange.done &&
           std::chrono::duration_cast<std::chrono::milliseconds>(
               std::chrono::steady_clock::now() - bulk_start)
                   .count() < 8000)
        snmp.get_eventListHolder()->SNMPProcessPendingEvents();
    std::printf("GETBULK ifDescr        %s  %4d varbind(s)\n",
                answered(exchange.reason) ? "PASS" : "FAIL",
                exchange.reply.get_vb_count());

    // WALK
    const int rows = walk(snmp, target, kSystemGroup, 100);
    std::printf("WALK system.group      %s  %4d row(s)\n",
                rows > 0 ? "PASS" : "FAIL", rows);

    // SET (the agent grants rwuser -s tsm to this security name)
    Pdu set;
    Vb set_vb;
    set_vb.set_oid(kAuthenTraps);
    set_vb.set_syntax(sNMP_SYNTAX_INT32);
    set_vb.set_value(2);
    set += set_vb;
    set.set_type(sNMP_PDU_SET);
    set.set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);
    const int set_status = run_async(snmp, set, target, exchange, &elapsed);
    std::printf("SET snmpEnableAuthen.. %s  %5ld ms  %s\n",
                answered(set_status) ? "PASS" : "FAIL", elapsed,
                answered(set_status)
                    ? Snmp::error_msg(exchange.reply.get_error_status())
                    : Snmp::error_msg(set_status));

    // The same session must not answer a request to a different target from
    // the connection it already has.
    UTarget refused(TlsAddress("127.0.0.1/16999"));
    refused.set_version(version3);
    refused.set_retry(0);
    refused.set_timeout(request_timeout());
    refused.set_security_model(SNMP_SECURITY_MODEL_TSM);
    refused.set_security_name(secname.c_str());
    Pdu refused_pdu;
    make_get(refused_pdu, kSysName);
    const int refused_status =
        run_async(snmp, refused_pdu, refused, exchange, &elapsed);
    const bool refused_ok = !answered(refused_status);
    std::printf("GET refused target     %s  %5ld ms  %s\n",
                refused_ok ? "PASS" : "FAIL", elapsed,
                Snmp::error_msg(refused_status));
    if (!refused_ok)
        std::printf("  wrong answer: %s\n", value_of(exchange.reply).c_str());
    if (!tls->get_last_error().empty())
        std::printf("  reason: %s\n", tls->get_last_error().c_str());

    return (answered(next_status) && rows > 0 && answered(set_status) &&
            refused_ok)
               ? 0
               : 1;
}
