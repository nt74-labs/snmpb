# snmp++ patches

SnmpB links the upstream snmp++, not a fork. These are the patches applied to
the release tarball before building it, and each one is an upstream candidate
with a defect report next to it.

Apply order is the file-name order; all are `-p1` against the extracted
`snmp++-<version>/` tree. `tools/snmppp-build.sh` (Unix) and
`tools/snmppp-build.cmd` (Windows/MSVC) download the pinned release, verify
its SHA-256, apply everything here and install a static build.

## 0008-log-level-decimal.patch (4.0.2)

**The log level printed as hex.** `AgentLog`'s entry prefix formats the
level with `(%X)`, so level 11 rendered `(B)INFO` between `(3)INFO` and
`(9)INFO` lines — read as a stray letter in the Log tab (measured in the
macOS app log, 2026-11-26). Levels are plain numbers in every other
respect; the patch prints them with `%d`.

## 0007-octet-ascii-printable.patch (4.0.2)

**The hex-dump ASCII column emitted invalid UTF-8.** `OctetStr::
get_printable_hex()` decides the ASCII column with the locale's
`isprint()`. Under a UTF-8 locale on macOS, `isprint()` accepts bytes
≥ 0x80, so an engine-ID dump sent the raw byte (e.g. 0xD9) into a log
line that everything downstream treats as UTF-8; the byte is invalid
UTF-8 there and rendered as `?` in the Log tab (measured 2026-11-26 in
the macOS app log, `USMTimeTable: Adding entry` — the same engine ID
dumped cleanly on the Debian lab, differently per locale). The patch
replaces the locale call with the fixed ASCII range 0x20–0x7E, which is
what a hexdump's ASCII column means; `nonprintable_char` ('.') already
covers everything else. Verified 2026-11-26: a v3 walk against
10.23.23.19:161 logs the engine ID as hex + dots only, on both the macOS
locale and the lab's `C.UTF-8`.

## 0006-msvc-transport-includes.patch (4.0.2)

The three transport files include `<arpa/inet.h>` unconditionally, so the
MSVC build of the library failed before a single object compiled
(`error C1083`, measured 2026-11-24 on the Windows 11 lab VM against the VS
2022 toolset). The include is redundant on every platform — `libsnmp.h`, which
each of these files already includes first, pulls `winsock2.h` on Windows and
`arpa/inet.h` on Unix — but it is fatal on MSVC, which has no such header.
The patch wraps it in the `WIN32` guard the same files already use for
`fcntl.h`, `unistd.h` and `sys/select.h`, which upstream (or our earlier
patches) had guarded already. A no-op on Unix; it is what makes the Windows
link of snmp++ the same code the lab tests.

## 0001-tcp-client-reconnect.patch (4.0.2)

Fixes four defects in `TcpTransportMapping`, all in the client role:

1. **A second target was served by the first connection.** `send()` called
   `connect()` on an already-connected socket; the kernel answers `EISCONN`,
   which the code treats as success, so the datagram went to the previous
   agent. Measured 2026-11-20: after a successful GET to 10.23.23.19:161, a
   GET to 10.23.23.17:16999 (no listener) returned `snmp-test-01`'s sysName.
2. **Connect blocked the caller for the kernel's SYN timeout.** Against a
   filtered port on the same LAN that was 75 s inside `Snmp::get()`, which in
   a GUI is a frozen window. The patch makes the connect non-blocking with a
   bounded wait (`set_connect_timeout()`, default 5 s).
3. **A peer reset killed the process with SIGPIPE.** After the agent restarted,
   the first write raised SIGPIPE, whose default action terminates. The patch
   sets `SO_NOSIGPIPE` (macOS) and `MSG_NOSIGNAL` (Linux) and treats the write
   error as a transport failure, so the next request reconnects.
4. **A refused connect read as a timeout on Windows.** Winsock reports a
   failed non-blocking `connect()` in `exceptfds`; the bounded wait polled
   writability only, so the connection-refused answer arrived only after
   the full 5 s bound, worded "timed out" (POSIX signals the same failure
   through writability and `SO_ERROR` and was never affected). The wait now
   watches both sets and reads `SO_ERROR` from except immediately. The
   failure paths also translate Winsock codes (`strerror()` prints
   "Unknown error 10061" for `WSAECONNREFUSED`), so the log names
   "Connection refused" and its siblings by name.

The patch also makes `close()` re-usable: `send()` opens a fresh socket when
the previous one was closed, which is what the profile switch and the
agent-restart cases need.

Measured with `tests/tools/tcp-probe` on 2026-11-20: GET, GETNEXT, GETBULK,
WALK (38 rows) and SET over TCP against net-snmp on 10.23.23.19:161; a switch
to a refused target fails with `SNMP_CLASS_TL_FAILED`; the switch back works.

Upstream report: `~/projects/agent-reports/2026-11-20-snmpb-tcp-transport.md`.

## 0002-tls-client.patch (4.0.2)

Fixes the client role of `TLSTM`, the TLS transport (RFC 6353), the same way
0001 fixes `TcpTransportMapping`:

1. **A second target was served by the first connection.** `send()` reused
   `outbound.ssl` without comparing the address, so after a GET to one TLS
   agent a GET to another travelled over the first connection. `connect()` is
   now keyed by the peer's printable address.
2. **Connect and handshake blocked the caller.** `::connect()` was blocking
   (75 s against a filtered port on the lab LAN), and a peer that accepted TCP
   and then stayed silent blocked in `SSL_connect()`. The connect is now
   non-blocking and bounded (`set_connect_timeout()`, default 5 s), and the
   handshake inherits the same budget through socket I/O timeouts. The socket
   is restored to blocking mode before `SSL_connect()` on both platforms: the
   original restore was POSIX-only, which left every Windows connection on a
   non-blocking socket and made the handshake fail with
   `SSL_ERROR_WANT_READ` before it started. After the handshake the switch
   back to non-blocking is platform-correct too: the original set
   `O_NONBLOCK` under `#ifndef WIN32`, so on Windows `SSL_read()` on a
   socket holding a partial TLS record blocked the caller's thread
   indefinitely on a socket the snmp event loop believes is non-blocking.
3. **Failures had no user-readable reason.** A rejected certificate, an
   identity mismatch, a closed stream and a refused port all surfaced as
   `SNMP_CLASS_TL_FAILED`, which the application can only print as "transport
   operation failed". The transport now records the reason
   (`get_last_error()`): `X509_verify_cert_error_string()` for path/identity
   failures, the OpenSSL queue for handshake/write/read failures, and
   `strerror()` for connect failures. SnmpB appends it to the status line and
   to the log.

4. **A refused connect read as a timeout on Windows**, exactly as in 0001:
   the bounded wait now also polls `exceptfds`, where Winsock reports the
   failed `connect()`, and connect-failure reasons are translated from
   Winsock codes instead of passed through `strerror()`.

The patch also keeps `SO_NOSIGPIPE` on macOS and closes a dead stream on a
fatal read or write, so the next request reconnects instead of writing into a
half-closed socket.

Measured with `tests/tools/tls-probe` on 2026-11-20 against net-snmp 5.9.4
with a throwaway CA (test-host, `tlstcp:1161`): GET, GETNEXT, GETBULK, WALK and SET
over TLS; a wrong trust store, a wrong identity, a missing client certificate
and a pinned-fingerprint mismatch each report their own reason.

## 0003-tsm-response.patch (4.0.2)

**A TSM response could never match its request.** `mp_v3` correlated a
response or REPORT with the outstanding request by comparing the security
name. For USM the same user name appears on both sides; for TSM the incoming
securityName is the *sender's* certificate identity (RFC 5591 §5.2), so a
client called `snmpb-client` receives a response derived from the agent's
certificate (`snmp-test-01`) and every reply was rejected with
`SNMPv3_MP_MATCH_ERROR`. The check is now skipped for TSM only; USM keeps it.
Correlation remains by msgID/reqID, and the TLS session has already
authenticated the peer.

## 0004-v3-zero-msgid.patch (4.0.2)

**A zero msgID response was discarded after a successful match.** The message
queue compares the stored request's msgID with the response's. net-snmp's TSM
responses carry msgID 0, so a response that the v3 cache had already matched
by request ID was rejected by the queue. A zero response msgID no longer
fails that comparison; a non-zero mismatch still does.

## 0005-tsm-engine-table.patch (4.0.2)

**TSM's local engine ID was cached as the peer's engine.** Every TSM message
reports the local engine ID as its securityEngineID. Accepting a response
therefore inserted `SnmpB_engine` into the engine-ID table under the agent's
address. A later response with the real engine ID could not replace it (the
table refuses unauthenticated replacements), and the message was dropped as
`SNMPv3_MP_MATCH_ERROR`. The queue now caches only an ID that differs from the
local engine ID, which is what the table is for (USM's authoritative peer
engines).

Together with 0002 these are the TLS/TSM client fixes; the harness is
`tests/tools/tls-probe` (GET, GETNEXT, GETBULK, WALK, SET, refused target,
wrong CA, wrong identity, wrong pin, missing client certificate).

## 0009-vb-parse-int-result.patch (4.0.2)

Fixes one defect in the response decoder: `snmp_parse_vb` allocated the
value storage and then IGNORED the return of the asn1 parser that was
supposed to fill it. `asn_parse_int` (and its unsigned and 64-bit
siblings) write nothing at all when the value is malformed -- a wrong
tag, a bad length, a length that overruns the message, or an INTEGER
wider than a long -- so a hostile or broken agent could put nine bytes
behind an INTEGER tag and SnmpB would display the uninitialized heap
bytes of the allocation as the value. The guard checks the parser
result for the whole integer family (INTEGER, Counter32/Gauge32/
TimeTicks/UInteger32, Counter64), releases the allocation, and fails
the message with `SNMP_CLASS_ASN1ERROR`, which is what RFC 3416
prescribes for a malformed encoding. The regression tests are
`tst_vbparse`: hand-built BER blobs with the exact shapes the parser
rejects, sent straight into the function.


## 0010-vb-parse-string-objid-result.patch (4.0.2)

Same defect class as 0009, two more parsers: `snmp_parse_vb` also ignores
the returns of `asn_parse_string` (octet strings, IpAddress, Opaque,
Nsap) and `asn_parse_objid`. `asn_parse_string` writes nothing on
failure, so the varbind keeps the uninitialized heap bytes of the
allocation as its value; `asn_parse_objid` is worse -- it writes into a
STACK buffer and shrinks the caller's length as it parses, so a failure
leaves both garbage, and the code then mallocs that garbage length and
copies the uninitialized stack bytes into the varbind. A peer that sends
a malformed varbind and receives an echoing response (an INFORM reply,
for instance) would read that memory. Both guards fail the message with
`SNMP_CLASS_ASN1ERROR` before any allocation is published. Regression
tests live in `tst_vbparse` next to the 0009 ones.

## 0011-tcp-receive-timeout.patch (4.0.2)

The TCP transport (client and accepted-server sockets) had no
`SO_RCVTIMEO`: a peer that accepted the connection and then sent nothing
blocked `read_framed()`'s `recv()` forever, which is the GUI thread --
the session-level request timeout never gets a chance to fire while the
read is stuck. The connect direction was already bounded (0001), and the
TLS transport has its own handshake timeout; this patch bounds the data
direction the same way. `set_receive_timeout()` sets the bound (default
5000 ms); the application feeds it the profile's timeout through the
`snmpb::SetReceiveTimeout` shim in `snmpcompat.h`, so an unpatched 4.0.2
still builds. On expiry the read fails with `SNMP_CLASS_TL_FAILED`, and
the connection is torn down exactly as for a peer close.
## Historical patches

Earlier releases carried patches for separate IPv4/IPv6 notify ports and
`Counter64` conversion helpers. 4.0.2 plus `app/snmpcompat.h` needs neither:
the shim covers both flavours of `Counter64`, and notification reception no
longer uses `Snmp::notify_register()` (see `app/trapreceiver.h`). The tree
builds without them; do not re-add them without a caller.
