# snmp++ patches

SnmpB links the upstream snmp++, not a fork. These are the patches applied to
the release tarball before building it, and each one is an upstream candidate
with a defect report next to it.

Apply order is the file-name order; all are `-p1` against the extracted
`snmp++-<version>/` tree. `tools/snmppp-build.sh` downloads the pinned release,
verifies its SHA-256, applies everything here and installs a static build.

## 0001-tcp-client-reconnect.patch (4.0.2)

Fixes three defects in `TcpTransportMapping`, all in the client role:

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

The patch also makes `close()` re-usable: `send()` opens a fresh socket when
the previous one was closed, which is what the profile switch and the
agent-restart cases need.

Measured with `tests/tools/tcp-probe` on 2026-11-20: GET, GETNEXT, GETBULK,
WALK (38 rows) and SET over TCP against net-snmp on 10.23.23.19:161; a switch
to a refused target fails with `SNMP_CLASS_TL_FAILED`; the switch back works.

Upstream report: `~/projects/agent-reports/2026-11-20-snmpb-tcp-transport.md`.

## Historical patches

Earlier releases carried patches for separate IPv4/IPv6 notify ports and
`Counter64` conversion helpers. 4.0.2 plus `app/snmpcompat.h` needs neither:
the shim covers both flavours of `Counter64`, and notification reception no
longer uses `Snmp::notify_register()` (see `app/trapreceiver.h`). The tree
builds without them; do not re-add them without a caller.
