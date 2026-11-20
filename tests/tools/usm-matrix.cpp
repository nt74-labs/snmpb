// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// usm-matrix -- prove the RFC 7860 authentication matrix end to end through
// the same snmp++ build the application links.
//
// Why this exists: SnmpB 2.0 already offers MD5, SHA-1 and the four SHA-2
// protocols in its USM profile dialog (app/usmprofile.cpp), but the claim that
// they interoperate was never measured -- README said "supported", the
// architecture document said "untested". This tool turns that into a table.
//
// It is deliberately not a unit test: it needs a live agent, and the point is
// to exercise the wire, the USM key localisation and the agent's own view of
// the user, not a mock of them.
//
// For every cell of
//
//     auth in { MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512 }
//     priv in { none (authNoPriv), DES, AES-128, AES-256 }
//
// it performs GET, WALK (GETNEXT over the system group) and SET, and prints one
// line per operation. The SET rewrites snmpEnableAuthenTraps.0 with the value it
// already has, so it proves write access without changing state -- the same
// trick the lab's verify.sh uses for the community-based check.
//
// DES is the reason the legacy rows exist: snmp++ loads the OpenSSL 3 "legacy"
// provider so DES-EDE3 still works, and the reference product advertises CBC-DES
// in every edition. The lab agent implements DES but not 3-DES (net-snmp offers
// DES and AES only), so 3-DES has no server here; it is not silently skipped --
// there is simply no row to run, and this comment is the record.
//
// The protocol constants are the trap that costs an afternoon: snmp++ names
// them HMAC<len><HASH>, and <len> is the truncated HMAC length, not the digest
// size (RFC 7860 section 6). SHA-256 is HMAC192SHA256, not HMAC256SHA256.
//
// Build and run: see usm-matrix.sh next to this file.
//
//     usm-matrix 10.23.23.19 161 authpass123 privpass123

#include <snmp_pp/snmp_pp.h>
#include <snmp_pp/mp_v3.h>
#include <snmp_pp/usm_v3.h>

#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <vector>

#ifdef SNMP_PP_NAMESPACE
using namespace Snmp_pp;
#endif

namespace {

const char *const kSysName = "1.3.6.1.2.1.1.5.0";
const char *const kSystemGroup = "1.3.6.1.2.1.1";
const char *const kAuthenTraps = "1.3.6.1.2.1.11.30.0";

struct Cell
{
    const char *user;
    const char *label;
    long auth;
    long priv;
    int level;
};

const Cell kCells[] = {
    { "mat-md5-none", "MD5/authNoPriv", SNMP_AUTHPROTOCOL_HMACMD5,
      SNMP_PRIVPROTOCOL_NONE, SNMP_SECURITY_LEVEL_AUTH_NOPRIV },
    { "mat-md5-des", "MD5/DES", SNMP_AUTHPROTOCOL_HMACMD5,
      SNMP_PRIVPROTOCOL_DES, SNMP_SECURITY_LEVEL_AUTH_PRIV },

    { "mat-sha1-none", "SHA-1/authNoPriv", SNMP_AUTHPROTOCOL_HMACSHA,
      SNMP_PRIVPROTOCOL_NONE, SNMP_SECURITY_LEVEL_AUTH_NOPRIV },
    { "mat-sha1-des", "SHA-1/DES", SNMP_AUTHPROTOCOL_HMACSHA,
      SNMP_PRIVPROTOCOL_DES, SNMP_SECURITY_LEVEL_AUTH_PRIV },

    { "mat-sha224-none", "SHA-224/authNoPriv", SNMP_AUTHPROTOCOL_HMAC128SHA224,
      SNMP_PRIVPROTOCOL_NONE, SNMP_SECURITY_LEVEL_AUTH_NOPRIV },
    { "mat-sha224-aes128", "SHA-224/AES-128", SNMP_AUTHPROTOCOL_HMAC128SHA224,
      SNMP_PRIVPROTOCOL_AES128, SNMP_SECURITY_LEVEL_AUTH_PRIV },
    { "mat-sha224-aes256", "SHA-224/AES-256", SNMP_AUTHPROTOCOL_HMAC128SHA224,
      SNMP_PRIVPROTOCOL_AES256, SNMP_SECURITY_LEVEL_AUTH_PRIV },

    { "mat-sha256-none", "SHA-256/authNoPriv", SNMP_AUTHPROTOCOL_HMAC192SHA256,
      SNMP_PRIVPROTOCOL_NONE, SNMP_SECURITY_LEVEL_AUTH_NOPRIV },
    { "mat-sha256-aes128", "SHA-256/AES-128", SNMP_AUTHPROTOCOL_HMAC192SHA256,
      SNMP_PRIVPROTOCOL_AES128, SNMP_SECURITY_LEVEL_AUTH_PRIV },
    { "mat-sha256-aes256", "SHA-256/AES-256", SNMP_AUTHPROTOCOL_HMAC192SHA256,
      SNMP_PRIVPROTOCOL_AES256, SNMP_SECURITY_LEVEL_AUTH_PRIV },

    { "mat-sha384-none", "SHA-384/authNoPriv", SNMP_AUTHPROTOCOL_HMAC256SHA384,
      SNMP_PRIVPROTOCOL_NONE, SNMP_SECURITY_LEVEL_AUTH_NOPRIV },
    { "mat-sha384-aes128", "SHA-384/AES-128", SNMP_AUTHPROTOCOL_HMAC256SHA384,
      SNMP_PRIVPROTOCOL_AES128, SNMP_SECURITY_LEVEL_AUTH_PRIV },
    { "mat-sha384-aes256", "SHA-384/AES-256", SNMP_AUTHPROTOCOL_HMAC256SHA384,
      SNMP_PRIVPROTOCOL_AES256, SNMP_SECURITY_LEVEL_AUTH_PRIV },

    { "mat-sha512-none", "SHA-512/authNoPriv", SNMP_AUTHPROTOCOL_HMAC384SHA512,
      SNMP_PRIVPROTOCOL_NONE, SNMP_SECURITY_LEVEL_AUTH_NOPRIV },
    { "mat-sha512-aes128", "SHA-512/AES-128", SNMP_AUTHPROTOCOL_HMAC384SHA512,
      SNMP_PRIVPROTOCOL_AES128, SNMP_SECURITY_LEVEL_AUTH_PRIV },
    { "mat-sha512-aes256", "SHA-512/AES-256", SNMP_AUTHPROTOCOL_HMAC384SHA512,
      SNMP_PRIVPROTOCOL_AES256, SNMP_SECURITY_LEVEL_AUTH_PRIV },
};

struct Result
{
    int checks = 0;
    int failures = 0;
};

// The only place a failure is counted, so the tally cannot drift from the
// printed table.
void report(Result &r, const char *label, const char *op, bool ok,
            const std::string &detail = std::string())
{
    ++r.checks;
    if (ok) {
        std::printf("  ok    %-20s %-5s\n", label, op);
        return;
    }
    ++r.failures;
    std::printf("  FAIL  %-20s %-5s %s\n", label, op, detail.c_str());
}

std::string describe(int rc)
{
    if (rc == SNMP_CLASS_SUCCESS)
        return std::string();
    return std::string(Snmp::error_msg(rc));
}

// A rejected request does not always come back as an error code. snmp++ returns
// SNMP_CLASS_SUCCESS and hands you the agent's REPORT PDU (RFC 3414 section 3.2:
// usmStatsWrongDigests, usmStatsNotInTimeWindows, ...). Without this check a
// wrong passphrase looks like a passing GET whose varbind happens to be empty --
// which is exactly what the tool's own negative control caught the first time it
// was run.
std::string report_error(const Pdu &pdu)
{
    if (pdu.get_type() != sNMP_PDU_REPORT)
        return std::string();
    if (pdu.get_vb_count() == 0)
        return "REPORT with no varbind";
    Vb vb;
    pdu.get_vb(vb, 0);
    return std::string("REPORT: ") + Snmp::error_msg(vb.get_oid());
}

// snmp++ has no printable name for a PDU error status, only the number, so say
// so plainly instead of inventing wording that looks authoritative.
std::string pdu_error(const Pdu &pdu)
{
    return "pdu error-status " + std::to_string(pdu.get_error_status()) +
           " at index " + std::to_string(pdu.get_error_index());
}

std::string oid_of(const Vb &vb)
{
    return std::string(vb.get_oid().get_printable());
}

} // namespace

int main(int argc, char **argv)
{
    if (argc < 3) {
        std::fprintf(stderr,
                     "usage: %s <host> <port> [authpass] [privpass]\n"
                     "  e.g. %s 10.23.23.19 161 authpass123 privpass123\n",
                     argv[0], argv[0]);
        return 2;
    }

    const std::string host = argv[1];
    const int port = std::atoi(argv[2]);
    const std::string authpass = argc > 3 ? argv[3] : "authpass123";
    const std::string privpass = argc > 4 ? argv[4] : "privpass123";

    Snmp::socket_startup();

    // snmp++ logs protocol registration and every message build at level 3-4,
    // which is noise for a tool whose whole output is a pass/fail table. The
    // filter takes one class at a time and means "log level <= N".
    DefaultLog::log()->set_filter(INFO_LOG, 1);
    DefaultLog::log()->set_filter(DEBUG_LOG, 1);

    int status = SNMP_CLASS_SUCCESS;
    Snmp snmp(status);
    if (status != SNMP_CLASS_SUCCESS) {
        std::fprintf(stderr, "cannot create SNMP session: %s\n",
                     Snmp::error_msg(status));
        Snmp::socket_cleanup();
        return 2;
    }

    // Snmp's constructor adopts v3MP::I, which is null until exactly one v3MP
    // object exists. A v2c request never looks at it; the first v3 request
    // dereferences it and dies. The application creates it explicitly for this
    // reason (see the comment above set_mpv3() in app/agent.cpp), and so must
    // anything that wants to speak v3. The engine ID is deliberately not the
    // application's, so a trace shows which tool was talking.
    int mp_status = SNMPv3_MP_OK;
    v3MP *v3mp = new v3MP(OctetStr("usm-matrix"), 0, mp_status);
    if (mp_status != SNMPv3_MP_OK) {
        std::fprintf(stderr, "cannot create v3MP: %s\n",
                     Snmp::error_msg(mp_status));
        delete v3mp;
        Snmp::socket_cleanup();
        return 2;
    }
    snmp.set_mpv3(v3mp);

    USM *usm = v3mp->get_usm();

    // "--check-users <file>" answers a different question with the same setup:
    // does the user file the application persists still load? SnmpB calls
    // USM::load_users() at startup and ignores the return value, so a file that
    // fails to parse shows up much later as "Unknown SecurityName" on the first
    // v3 request.
    if (argc >= 3 && std::strcmp(argv[1], "--check-users") == 0) {
        const int rc = usm->load_users(argv[2]);
        std::printf("load_users(%s) = %d (%s)\n", argv[2], rc,
                    Snmp::error_msg(rc));
        int n = 0;
        for (const UsmUserNameTableEntry *u = usm->peek_first_user(); u;
             u = usm->peek_next_user(u)) {
            std::printf("  %-24s auth=%-3d priv=%-3d\n",
                        u->usmUserSecurityName.get_printable(),
                        (int)u->usmUserAuthProtocol,
                        (int)u->usmUserPrivProtocol);
            ++n;
        }
        std::printf("%d user(s) in table\n", n);
        snmp.set_mpv3(nullptr);
        delete v3mp;
        Snmp::socket_cleanup();
        return n == 0 ? 1 : 0;
    }

    std::printf("usm-matrix: snmp++ %s, target %s/%d\n",
                SNMP_PP_VERSION_STRING, host.c_str(), port);

    Result result;

    for (const Cell &cell : kCells) {
        // Registering the user is the same call the application makes from
        // USMProfileManager::Execute(): name, auth protocol, priv protocol,
        // auth passphrase, priv passphrase.
        const int added = usm->add_usm_user(
            OctetStr(cell.user), cell.auth, cell.priv,
            OctetStr((const unsigned char *)authpass.data(),
                     (unsigned int)authpass.size()),
            OctetStr((const unsigned char *)privpass.data(),
                     (unsigned int)privpass.size()));
        // add_usm_user() reports USM codes, not SNMP_CLASS_* ones: success is
        // SNMPv3_USM_OK (1400), which reads like a failure if you compare it
        // with SNMP_CLASS_SUCCESS.
        if (added != SNMPv3_USM_OK) {
            report(result, cell.label, "user", false, Snmp::error_msg(added));
            continue;
        }

        UdpAddress address(host.c_str());
        address.set_port((unsigned short)port);

        UTarget target(address);
        target.set_version(version3);
        target.set_security_model(SNMP_SECURITY_MODEL_USM);
        target.set_security_name(cell.user);
        target.set_timeout(150); // 1.5 s in snmp++ units of 10 ms
        target.set_retry(1);

        // --- GET -----------------------------------------------------------
        {
            Pdu pdu;
            Vb vb;
            vb.set_oid(kSysName);
            pdu += vb;
            pdu.set_security_level(cell.level);

            const int rc = snmp.get(pdu, target);
            std::string detail = describe(rc);
            if (detail.empty())
                detail = report_error(pdu);
            if (!detail.empty()) {
                report(result, cell.label, "GET", false, detail);
            } else if (pdu.get_error_status() != SNMP_ERROR_SUCCESS) {
                report(result, cell.label, "GET", false, pdu_error(pdu));
            } else if (pdu.get_vb_count() == 0) {
                report(result, cell.label, "GET", false, "response has no varbind");
            } else {
                Vb got;
                pdu.get_vb(got, 0);
                const std::string value(got.get_printable_value());
                report(result, cell.label, "GET", !value.empty(),
                       value.empty() ? "empty value" : std::string());
            }
        }

        // --- WALK ----------------------------------------------------------
        // A real walk, not a single GETNEXT: the point is that authentication
        // and privacy stay correct across several messages, which is where a
        // key-localisation bug shows up.
        {
            Oid cursor(kSystemGroup);
            int rows = 0;
            std::string detail;
            while (rows < 64) {
                Pdu pdu;
                Vb vb;
                vb.set_oid(cursor);
                pdu += vb;
                pdu.set_security_level(cell.level);

                const int rc = snmp.get_next(pdu, target);
                detail = describe(rc);
                if (detail.empty())
                    detail = report_error(pdu);
                if (!detail.empty())
                    break;
                if (pdu.get_error_status() != SNMP_ERROR_SUCCESS) {
                    detail = pdu_error(pdu);
                    break;
                }

                Vb got;
                pdu.get_vb(got, 0);
                const std::string oid = oid_of(got);
                // "1.3.6.1.2.1.1." -- the trailing dot keeps 1.3.6.1.2.1.10
                // (which sorts after 1.3.6.1.2.1.1 as text) out of the walk.
                if (oid.compare(0, std::strlen(kSystemGroup) + 1,
                                std::string(kSystemGroup) + ".") != 0)
                    break;
                cursor = got.get_oid();
                ++rows;
            }
            // The system group has 8 scalars before sysORTable starts, so 8 is
            // the floor a healthy agent can always emit.
            report(result, cell.label, "WALK",
                   rows >= 8 && detail.empty(),
                   detail.empty() ? "rows=" + std::to_string(rows) : detail);
        }

        // --- SET -----------------------------------------------------------
        {
            int current = 0;
            bool have_current = false;

            Pdu get_pdu;
            Vb get_vb;
            get_vb.set_oid(kAuthenTraps);
            get_pdu += get_vb;
            get_pdu.set_security_level(cell.level);
            if (snmp.get(get_pdu, target) == SNMP_CLASS_SUCCESS &&
                report_error(get_pdu).empty() &&
                get_pdu.get_vb_count() > 0 &&
                get_pdu.get_error_status() == SNMP_ERROR_SUCCESS) {
                Vb got;
                get_pdu.get_vb(got, 0);
                have_current = got.get_value(current) == SNMP_CLASS_SUCCESS;
            }

            if (!have_current) {
                report(result, cell.label, "SET", false,
                       "could not read snmpEnableAuthenTraps.0");
            } else {
                Pdu set_pdu;
                Vb set_vb;
                set_vb.set_oid(kAuthenTraps);
                set_vb.set_value(current);
                set_pdu += set_vb;
                set_pdu.set_security_level(cell.level);

                const int rc = snmp.set(set_pdu, target);
                std::string detail = describe(rc);
                if (detail.empty())
                    detail = report_error(set_pdu);
                if (detail.empty() &&
                    set_pdu.get_error_status() != SNMP_ERROR_SUCCESS)
                    detail = pdu_error(set_pdu);
                report(result, cell.label, "SET", detail.empty(), detail);
            }
        }

        // The agent's user table is the same for every cell; re-registering
        // each name keeps the local table honest if a cell is added later.
    }

    std::printf("\n%d checks, %d failure(s)\n", result.checks, result.failures);

    // Drop the session's pointer before the engine goes away; ~Snmp only
    // touches sockets, but a dangling engine pointer in a test tool is the kind
    // of thing that turns into a crash on the next edit.
    snmp.set_mpv3(nullptr);
    delete v3mp;
    Snmp::socket_cleanup();

    return result.failures == 0 ? 0 : 1;
}
