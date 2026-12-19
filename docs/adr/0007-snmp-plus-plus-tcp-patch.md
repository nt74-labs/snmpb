# ADR 0007 — carry the snmp++ TCP client fix as a patch

- Status: superseded (by ADR 0010: the patched library is gone; TCP rides
  net-snmp's own transport)
- Date: 2026-11-20

## Context

The TCP-per-profile work began with an exploratory spike: does
RFC 3430 work under SnmpB's `select()` loop? The answer was yes — GET,
GETNEXT, GETBULK, WALK and SET all round-trip through `TcpTransportMapping`
while `SNMP_PP_NO_POLL_SYSCALL` is defined (ADR 0004 needs no change).

The same spike found three defects in stock snmp++ 4.0.2's **client** role,
all in `TcpTransportMapping`:

1. **A later target is served by the first connection.** `send()` calls
   `connect()` on an already-connected socket. The kernel returns `EISCONN`,
   which the code treats as success, so the message goes to the previous agent.
   Measured: after a GET to 192.0.2.10:161, a GET to 192.0.2.11:16999 (no
   listener) returned the test agent's sysName.
2. **`connect()` blocks the caller for the kernel's SYN timeout.** Against a
   filtered port on the test network that was 75 s inside `Snmp::get()`. In a GUI
   that is a frozen window, and it is longer than any profile timeout.
3. **A peer reset raises SIGPIPE**, whose default action terminates the
   process. The first request after an agent restart is enough to kill the
   application.

There is no application-side switch for any of them: the session registers its
own TCP mapping in the `Snmp` constructor, transport selection is by address
type (first match wins), and there is no API to replace or reset a mapping.
The alternatives were:

- **one session (and therefore one connection) per TCP target**, rebuilt on a
  profile switch, with a pre-connect probe to avoid the blocking connect. This
  matches the long-term "one SnmpSession per target" architecture, but it
  touches request dispatch, the v3 engine cache, the trap receiver's session
  pointer and the event pump, and it still cannot recover a dead connection
  without a rebuild;
- **own the socket and framing**, which ADR 0006 rejects and which duplicates
  the engine's transport layer;
- **no TCP**, which fails the requirement.

The project rule is "do not fork; a patch is allowed if unavoidable, follows a
patch discipline and is an upstream candidate" (ADR 0006). This is that case.

## Decision

1. Carry **one** patch, `patches/snmp++/0001-tcp-client-reconnect.patch`,
   against the pinned 4.0.2 tarball. It:
   - remembers the connected peer and reopens the socket when a send targets a
     different one;
   - connects non-blocking and waits at most `set_connect_timeout()`
     (default 5 s; SnmpB sets it from the profile's timeout);
   - sets `SO_NOSIGPIPE` (macOS) / `MSG_NOSIGNAL` (Linux) and treats a write
     error as a transport failure;
   - closes the stream on EOF, so the next request reconnects after an agent
     restart;
   - makes `close()` re-usable by opening a fresh socket on the next send.
2. Build snmp++ with `tools/snmppp-build.sh`: pinned URL and SHA-256, patches
   applied in name order, static, no `Snmp_pp` namespace, select loop. The
   script is the reproducible answer to "which snmp++ is this build using".
3. The application also ignores `SIGPIPE` at startup. The patch handles it at
   the socket, but a GUI should not depend on every future transport doing so.
4. Keep the application on **one session**. The patch makes the one TCP
   connection follow the selected profile; no session-per-target machinery is
   needed for this release. The architecture's session-per-target model remains the
   direction for the worker-thread work, not a prerequisite for TCP.
5. `app/snmpcompat.h` detects `set_connect_timeout()` so the tree still builds
   against an unpatched 4.0.2; without the patch TCP compiles but keeps the
   three defects, and the build script is the supported configuration.

## Rationale

- The patch is two files and ~120 lines, in the layer that owns the socket. It
  fixes the defect for every snmp++ user, so it is a clean upstream candidate.
- One patch set, built by one script, is less machinery than a second session
  lifecycle with its own v3 cache, trap-session pointer and rebuild rules.
- The alternative that avoids patching changes more of SnmpB than the patch
  changes of snmp++.

## Consequences

- A build of SnmpB depends on `tools/snmppp-build.sh` (or an equivalent patched
  install); this is recorded in `patches/snmp++/README.md` and checked by the
  TCP probe.
- The historical patches (IPv6 notify ports, `c64_to_ll`) are not carried any
  more: the trap receiver owns its sockets and the compat shim covers both
  `Counter64` flavours. A future caller that needs one of those APIs has to
  restore a patch with its own justification.
- The upstream report is
  the 2026-11-20 TCP transport report; if upstream
  fixes the three defects, delete the patch and its script step in one commit.
- The profile dialog's latent data-loss bug found during the same testing gets
  its own note in the changelog, not an ADR: it was an ordering mistake, fixed
  by blocking signals while the page is populated.
