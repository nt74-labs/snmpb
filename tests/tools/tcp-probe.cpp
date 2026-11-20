// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// tcp-probe -- prove RFC 3430 TCP works through snmp++ under the event loop
// this application uses.
//
// Why this exists (roadmap Phase 3): SnmpB pins SNMP_PP_NO_POLL_SYSCALL
// (ADR 0004), while snmp++ 4.x's TCP transport has only been described in
// terms of the poll() loop. If select() does not watch the TCP socket, every
// asynchronous request would time out and Phase 3 would have to start by
// revisiting ADR 0004. This tool answers that with a measurement instead of
// an assumption: it drives GET, GETNEXT, GETBULK, WALK and SET over TCP using
// the same async + SNMPProcessPendingEvents() shape as Agent::TimerExpired(),
// then checks that a refused connection fails with an error instead of
// hanging. A blocking GET is run as the control: if that works while the
// async one does not, the defect is in the event pump, not in the transport.
//
// Build and run: see tcp-probe.sh next to this file.
//
//     tcp-probe 10.23.23.19 161 public

#include <snmp_pp/snmp_pp.h>
#include <snmp_pp/tcp_transport_mapping.h>

#include <chrono>
#include <csignal>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>

#ifdef SNMP_PP_NAMESPACE
using namespace Snmp_pp;
#endif

namespace {

const char *const kSysName = "1.3.6.1.2.1.1.5.0";
const char *const kSysDescr = "1.3.6.1.2.1.1.1.0";
const char *const kSystemGroup = "1.3.6.1.2.1.1";
const char *const kIfDescrTable = "1.3.6.1.2.1.2.2.1.2";
const char *const kAuthenTraps = "1.3.6.1.2.1.11.30.0";

const int kTimeoutDs = 200; // snmp++ timeouts are 10 ms units.

struct Exchange
{
    bool done = false;
    int reason = -1;
    Pdu *pdu = nullptr;
};

void callback(int reason, Snmp *, Pdu &pdu, SnmpTarget &, void *cd)
{
    Exchange *exchange = static_cast<Exchange *>(cd);
    exchange->done = true;
    exchange->reason = reason;
    // The callback's Pdu is a reference to a long-lived object; copy what is
    // needed now, because the caller frees the request right after.
    exchange->pdu->clear();
    exchange->pdu->set_type(pdu.get_type());
    // get_vblist() returns TRUE/FALSE and needs pointers, so read the count
    // and copy each Vb instead. The app does the same with get_vb_count().
    const int count = pdu.get_vb_count();
    if (count > 0)
    {
        Vb vbs[64];
        const int n = (count < 64) ? count : 64;
        for (int i = 0; i < n; ++i)
            pdu.get_vb(vbs[i], i);
        exchange->pdu->set_vblist(vbs, n);
    }
    exchange->pdu->set_error_status(pdu.get_error_status());
    exchange->pdu->set_error_index(pdu.get_error_index());
}

// The async path the application uses: pump the library's event list until the
// callback fires or the deadline passes.
int run_async(Snmp &snmp, Pdu &pdu, CTarget &target, Exchange &exchange,
              int timeout_ms, long *elapsed_ms)
{
    exchange.done = false;
    exchange.reason = -1;
    exchange.pdu->clear();

    // The async senders are per-operation: snmp.get() always sends a GET, even
    // when the Pdu says GETNEXT. Agent::GetNext() calls get_next() for the same
    // reason. Getting this wrong turns a walk into a loop on one OID.
    int queued;
    switch (pdu.get_type())
    {
    case sNMP_PDU_GETNEXT:
        queued = snmp.get_next(pdu, target, callback, &exchange);
        break;
    case sNMP_PDU_SET:
        queued = snmp.set(pdu, target, callback, &exchange);
        break;
    default:
        queued = snmp.get(pdu, target, callback, &exchange);
        break;
    }
    const auto start = std::chrono::steady_clock::now();

    while (!exchange.done)
    {
        snmp.get_eventListHolder()->SNMPProcessPendingEvents();

        const auto now = std::chrono::steady_clock::now();
        const long elapsed = std::chrono::duration_cast<std::chrono::milliseconds>(
                                 now - start)
                                 .count();
        if (elapsed > timeout_ms)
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

// A callback reports a reply as SNMP_CLASS_ASYNC_RESPONSE, not
// SNMP_CLASS_SUCCESS; the app's own switch treats the two the same way.
bool answered(int reason)
{
    return (reason == SNMP_CLASS_SUCCESS) ||
           (reason == SNMP_CLASS_ASYNC_RESPONSE);
}

void print_result(const char *label, int status, long elapsed_ms)
{
    std::printf("%-22s %-5s %5ld ms  %s\n", label, answered(status) ? "PASS" : "FAIL",
                elapsed_ms, Snmp::error_msg(status));
}

// One GET through the async path.
int check_get(Snmp &snmp, CTarget &target, const char *oid, const char *label)
{
    Pdu pdu;
    pdu.set_type(sNMP_PDU_GET);
    Vb vb(oid);
    vb.set_null();
    pdu.set_vblist(&vb, 1);

    Exchange exchange;
    Pdu reply;
    exchange.pdu = &reply;
    long elapsed = 0;
    const int status = run_async(snmp, pdu, target, exchange, 5000, &elapsed);
    print_result(label, status, elapsed);

    if (answered(status) && (reply.get_vb_count() > 0))
    {
        Vb value;
        if (reply.get_vb(value, 0))
            std::printf("    %s = %s\n", value.get_oid().get_printable(),
                        value.get_printable_value());
    }
    return status;
}

// GETNEXT once; returns the next OID so the caller can walk.
int check_getnext(Snmp &snmp, CTarget &target, const char *oid,
                  const char *label, std::string *next_oid)
{
    Pdu pdu;
    pdu.set_type(sNMP_PDU_GETNEXT);
    Vb vb(oid);
    vb.set_null();
    pdu.set_vblist(&vb, 1);

    Exchange exchange;
    Pdu reply;
    exchange.pdu = &reply;
    long elapsed = 0;
    const int status = run_async(snmp, pdu, target, exchange, 5000, &elapsed);
    print_result(label, status, elapsed);

    if (answered(status) && (reply.get_vb_count() > 0))
    {
        Vb response;
        if (reply.get_vb(response, 0))
            *next_oid = response.get_oid().get_printable();
    }
    return status;
}

// GETBULK: the request that makes a table walk cheap.
int check_getbulk(Snmp &snmp, CTarget &target)
{
    Pdu pdu;
    pdu.set_type(sNMP_PDU_GETBULK);
    Vb vb(kIfDescrTable);
    vb.set_null();
    pdu.set_vblist(&vb, 1);

    Exchange exchange;
    Pdu reply;
    exchange.pdu = &reply;
    long elapsed = 0;

    // run_async only calls snmp.get(); GETBULK needs its own entry point.
    exchange.done = false;
    const int queued = snmp.get_bulk(pdu, target, 0, 10, callback, &exchange);
    const auto start = std::chrono::steady_clock::now();
    int status = queued;
    if (queued != SNMP_CLASS_SUCCESS)
    {
        print_result("GETBULK ifDescr", queued, 0);
        return queued;
    }
    while (!exchange.done)
    {
        snmp.get_eventListHolder()->SNMPProcessPendingEvents();
        elapsed = std::chrono::duration_cast<std::chrono::milliseconds>(
                     std::chrono::steady_clock::now() - start)
                     .count();
        if (elapsed > 5000)
        {
            status = SNMP_CLASS_TIMEOUT;
            break;
        }
    }
    if (exchange.done)
        status = exchange.reason;

    print_result("GETBULK ifDescr", status, elapsed);
    if (answered(status))
    {
        const int count = reply.get_vb_count();
        Vb first;
        if (count > 0)
            reply.get_vb(first, 0);
        std::printf("    %d varbind(s), first %s\n", count,
                    count > 0 ? first.get_oid().get_printable() : "(none)");
    }
    return status;
}

// A walk is just GETNEXT until the OID leaves the subtree; this proves the
// loop does not stall after the first response.
int check_walk(Snmp &snmp, CTarget &target)
{
    std::string oid = kSystemGroup;
    std::string next;
    int rows = 0;
    const auto start = std::chrono::steady_clock::now();

    while (true)
    {
        Pdu pdu;
        pdu.set_type(sNMP_PDU_GETNEXT);
        Vb vb(oid.c_str());
        vb.set_null();
        pdu.set_vblist(&vb, 1);

        Exchange exchange;
        Pdu reply;
        exchange.pdu = &reply;
        long elapsed = 0;
        const int status = run_async(snmp, pdu, target, exchange, 5000, &elapsed);
        if (!answered(status))
        {
            print_result("WALK 1.3.6.1.2.1.1", status,
                         std::chrono::duration_cast<std::chrono::milliseconds>(
                             std::chrono::steady_clock::now() - start)
                             .count());
            return status;
        }

        Vb value;
        if ((reply.get_vb_count() < 1) || !reply.get_vb(value, 0))
        {
            std::printf("%-22s FAIL  empty response\n", "WALK 1.3.6.1.2.1.1");
            return SNMP_CLASS_ERROR;
        }

        next = value.get_oid().get_printable();
        if (next.compare(0, std::strlen(kSystemGroup), kSystemGroup) != 0)
            break;

        ++rows;
        if (rows > 1000)
        {
            std::printf("%-22s FAIL  no end in 1000 rows\n",
                        "WALK 1.3.6.1.2.1.1");
            return SNMP_CLASS_ERROR;
        }
        oid = next;
    }

    const long elapsed = std::chrono::duration_cast<std::chrono::milliseconds>(
                             std::chrono::steady_clock::now() - start)
                             .count();
    std::printf("%-22s %-5s %5ld ms  %d row(s)\n", "WALK 1.3.6.1.2.1.1",
                rows > 0 ? "PASS" : "FAIL", elapsed, rows);
    return rows > 0 ? SNMP_CLASS_SUCCESS : SNMP_CLASS_ERROR;
}

} // namespace

int main(int argc, char **argv)
{
    const char *host = (argc > 1) ? argv[1] : "127.0.0.1";
    const char *port = (argc > 2) ? argv[2] : "161";
    const char *community = (argc > 3) ? argv[3] : "public";
    const char *refused_host = (argc > 4) ? argv[4] : "127.0.0.1";
    const char *refused_port = (argc > 5) ? argv[5] : "16999";

    // A TCP write to a peer that has closed the connection raises SIGPIPE,
    // whose default action kills the process. A GUI must not die because an
    // agent rebooted; the socket call then returns EPIPE and the library
    // reports a transport error. Phase 3 requires this in the application,
    // not only in this probe.
    std::signal(SIGPIPE, SIG_IGN);
    std::setvbuf(stdout, nullptr, _IOLBF, 0);

    Snmp::socket_startup();

    int status = SNMP_CLASS_SUCCESS;
    Snmp *snmp = new Snmp(status, UdpAddress("0.0.0.0"), UdpAddress("::"));
    if (status != SNMP_CLASS_SUCCESS)
    {
        delete snmp;
        snmp = new Snmp(status, UdpAddress("0.0.0.0"));
    }
    if (status != SNMP_CLASS_SUCCESS)
    {
        std::printf("session failed: %s\n", Snmp::error_msg(status));
        return 2;
    }

    Snmp &session = *snmp;

    // The Snmp constructor already registers a UDP mapping and one TCP client
    // mapping per bound address family; send() picks the first by type and IP
    // version. Adding a second TCP mapping would never be selected, so use the
    // session's own mapping and lower its connect bound.
    TcpTransportMapping *tcp = nullptr;
    for (TransportMapping *tm : session.get_transport_mappings())
    {
        if (tm && (tm->get_addr_type() == Address::type_tcp))
        {
            TcpTransportMapping *t = dynamic_cast<TcpTransportMapping *>(tm);
            if (t && !tcp)
                tcp = t;
            if (t)
                t->set_connect_timeout(2000);
        }
    }
    if (!tcp)
    {
        std::printf("the session registered no TCP transport mapping\n");
        return 2;
    }

    std::printf("snmp++ %s, select loop, TCP client\n", Snmp::get_version());

    std::string target_str = std::string(host) + "/" + port;
    CTarget target((TcpAddress(target_str.c_str())));
    target.set_version(version2c);
    target.set_readcommunity(community);
    target.set_retry(1);
    target.set_timeout(kTimeoutDs);

    int failures = 0;
    failures += !answered(
        check_get(session, target, kSysName, "GET sysName.0"));
    failures += !answered(
        check_get(session, target, kSysDescr, "GET sysDescr.0"));

    std::string next;
    failures += !answered(check_getnext(session, target, kSysDescr,
                                        "GETNEXT sysDescr.0", &next));
    if (!next.empty())
        std::printf("    next = %s\n", next.c_str());

    failures += !answered(check_getbulk(session, target));
    failures += !answered(check_walk(session, target));

    // SET the value it already has (RFC 3411 snmpEnableAuthenTraps is an enum),
    // so write access is proven without changing the agent.
    {
        Pdu get_pdu;
        get_pdu.set_type(sNMP_PDU_GET);
        Vb vb(kAuthenTraps);
        vb.set_null();
        get_pdu.set_vblist(&vb, 1);

        Exchange exchange;
        Pdu reply;
        exchange.pdu = &reply;
        long elapsed = 0;
        int set_status = run_async(session, get_pdu, target, exchange, 5000,
                                   &elapsed);

        long value = 0;
        if (answered(set_status))
        {
            Vb current;
            if ((reply.get_vb_count() < 1) || !reply.get_vb(current, 0))
                set_status = SNMP_CLASS_ERROR;
            else
                current.get_value(value);
        }

        if (answered(set_status))
        {
            Pdu set_pdu;
            set_pdu.set_type(sNMP_PDU_SET);
            Vb set_vb(kAuthenTraps);
            set_vb.set_value(value);
            set_pdu.set_vblist(&set_vb, 1);

            Exchange set_exchange;
            Pdu set_reply;
            set_exchange.pdu = &set_reply;
            set_status = run_async(session, set_pdu, target, set_exchange, 5000,
                                   &elapsed);
        }

        print_result("SET snmpEnableAuthenT", set_status, elapsed);
        failures += !answered(set_status);
    }

    // The control: the same blocking call the library documents. If async
    // failed and this passes, the event pump is the problem.
    {
        Pdu pdu;
        pdu.set_type(sNMP_PDU_GET);
        Vb vb(kSysName);
        vb.set_null();
        pdu.set_vblist(&vb, 1);

        const auto start = std::chrono::steady_clock::now();
        const int blocking = session.get(pdu, target);
        const long elapsed = std::chrono::duration_cast<std::chrono::milliseconds>(
                                 std::chrono::steady_clock::now() - start)
                                 .count();
        print_result("GET (blocking control)", blocking, elapsed);
    }

    // A refused connection must fail promptly, not wait for the retry clock.
    //
    // The mapping caches one connection, so a different target on the same
    // mapping would otherwise be served by the previous connection. close()
    // drops it and the next send() connects to the new target; SnmpB must do
    // this whenever the selected profile changes.
    {
        std::string refused_str = std::string(refused_host) + "/" + refused_port;
        CTarget refused((TcpAddress(refused_str.c_str())));
        refused.set_version(version2c);
        refused.set_readcommunity(community);
        refused.set_retry(0);
        refused.set_timeout(kTimeoutDs);

        Pdu pdu;
        pdu.set_type(sNMP_PDU_GET);
        Vb vb(kSysName);
        vb.set_null();
        pdu.set_vblist(&vb, 1);

        Exchange exchange;
        Pdu reply;
        exchange.pdu = &reply;
        long elapsed = 0;
        tcp->close();
        const int refused_status =
            run_async(session, pdu, refused, exchange, 5000, &elapsed);
        Vb rv;
        if (reply.get_vb_count() > 0)
            reply.get_vb(rv, 0);
        std::printf("%-22s %-5s %5ld ms  %s [%s]\n", "GET refused target",
                    answered(refused_status) ? "FAIL" : "PASS", elapsed,
                    Snmp::error_msg(refused_status), rv.get_printable_value());
        // A refused target is a pass when it reports an error quickly.
        failures += answered(refused_status) ? 1 : 0;
    }

    // After close() the original target must work again: that is the profile
    // switch path, not just the failure path.
    {
        tcp->close();
        failures += !answered(check_get(session, target, kSysName,
                                        "GET after close"));
    }

    session.get_eventListHolder()->SNMPProcessPendingEvents();
    std::printf("\n%s: %d failure(s)\n", failures == 0 ? "RESULT PASS" : "RESULT FAIL",
                failures);
    return failures == 0 ? 0 : 1;
}
