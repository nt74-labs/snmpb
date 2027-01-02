# The pre-release final audit

The systematic gate between "CI is green" and "publish". CI proves the
tree compiles and the automated suites pass on all three platforms; this
audit proves a person (or an agent driving the person's rig) can install
the released artifact and use the application the way an operator does.
Run it once per platform, on the artifacts a tag actually produced, and
record the outcome per section in the release closeout notes before the
draft release is published.

Every step names the behavior it locks in and the failure shape it has
caught historically. A step that cannot run (no device, no agent) is
marked N/A with a reason -- never silently skipped.

## Test targets

Two SNMP peers are enough; three are better:

1. **A test agent under our control** -- build it from
   `tools/test-agent` (it carries the full USM user roster and the
   trap/inform services). It answers on one port for v1/v2c/v3 and a
   separate port for TLS. It never needs to be treated gently: all its
   data is disposable.
2. **A real device** -- whatever receiver, switch or UPS is on the
   bench. Used read-only for the read matrix and for write round trips
   on the write-safe objects only (never a device-reset object). The
   real device exists to catch the agent-side quirks: silent drops of
   unauthorized SETs, notWritable where noSuchName would be honest,
   values stored outside the defined instances.
3. *(macOS)* -- whatever test agent the Mac can reach. The
   `tools/test-agent` recipe runs anywhere a container runs; a homelab
   copy of it is ideal because the macOS rig rarely shares a network
   with the Linux lab.

## 1. Install and boot

| Platform | Steps |
|---|---|
| Linux | Run the AppImage on a clean user account: first launch, main window paints, `--cli help` and `--version` answer, Help/About reports the new version. |
| Windows | Install the MSI over the previous release (the upgrade path), verify the version in Help/About and in Programs and Features, then fully uninstall and reinstall clean once. The uninstall check is part of the audit: a leftover file means the WiX component set changed wrongly. |
| macOS | Open the DMG, drag to /Applications, confirm Gatekeeper accepts the Developer ID signature (`spctl -a -t exec`), confirm notarization ticket (`stapler validate` on the DMG's app copy), first launch, version check. |

Failure shapes caught: missing DLL/provider on Windows (the installed
tree must serve SNMPv3 DES through its own OpenSSL legacy provider),
unsigned or unstapled macOS builds, AppImages that boot only on the
build container's Qt.

## 2. Protocol read matrix (all versions, both peers)

For v1, v2c and v3 (noAuthNoPriv, authNoPriv, authPriv -- at minimum
one user of each, sha256+aes128 recommended):

- GET on a named scalar (`sysName`, first as the bare name, then with
  the explicit `.0`) -- both forms must return the same instance. This
  is the scalar-instance rule; a regression here sits in every request
  builder at once.
- GETNEXT and a bounded WALK over `system`; on the test agent also a
  WALK `--to-end` once by CLI.
- Open a table (the agent's `ifTable` or the device's largest table)
  and let the table view finish.

On the *device*, additionally: one GET of a vendor OID that resolves
through a loaded vendor MIB -- this exercises the compiled-module
lookup on real naming, not just the IETF skeleton.

## 3. SET round trips -- the instance rule under fire

The write tests exist because every SET defect we have shipped was an
OID-construction defect, not an engine defect. All writes go to
write-safe objects only (`sysContact`, `sysLocation`); every value is
reverted before the audit section closes.

For each protocol in use on the target (at minimum v2c and one
authPriv v3 user):

1. **Write round trip**: SET a marker, GET it back, SET the original.
   On the device, ALSO GET the bare node position afterwards -- more
   than one vendor accepts and stores a SET on the un-instantiated
   node, and the audit must prove our client did not send it.
2. **Set from a result row** (GUI): GET the row, right-click, Set --
   the dialog must show the tree selection, the exact instance OID,
   the object's syntax, and the write must land on the instance.
3. **Set from the detail window** (GUI): double-click the row, press
   Set in the variable window -- the dialog must be indistinguishable
   from (2). Historically these two paths diverged; the audit proves
   they cannot.
4. **CLI symmetry**: `set` with a bare scalar name and with the
   explicit instance must both work and produce the identical result
   row.
5. **Negatives, all named**: a SET with the read community (expect a
   timeout plus the write-community hint on v1/v2c), a SET with a
   wrong-type value (expect the RFC 3416 status by name), a SET on a
   bogus `.0.0` instance (expect the agent's answer, not a timeout),
   and on the device a SET against a read-only vendor scalar.

Never SET a device-reset or provisioning object, on any device, in any
audit round. Read it once, record the value, and leave it.

## 4. Polls

1. Create a poll on a chartable bare scalar node with a 10-second
   interval, run it to at least four samples, and export the CSV. A
   poll named with the bare node must chart -- the tick engine owns
   the instance rule for its stored definitions.
2. Attempt a poll on a string-typed OID (a PhysAddress is the classic)
   -- the creation-time rejection must name the object, its syntax,
   and what polls can chart. This is an informative wall, not a bug.
3. Leave the poll running while one SET flow runs on the same agent --
   the tick must either coexist or visibly skip (no interleaved session
   errors in the log tab).

## 5. Traps and notifications

- Send a v2c trap and a v3 trap (plus one INFORM) at the rig from any
  command-line sender; the Trap tab must render rows, name the trap
  OID when its module is loaded, and fall back to the raw OID with a
  typed varbind table when it is not.
- Filter the trap view on a word from a varbind; clear it.

## 6. MIB scale

With the application running normally (not the test tools), load a
large vendor pack through the MIB library import and confirm: the
library lists the modules, the tree stays interactive, and memory
stays proportional. Reference profile, measured with the full load
tool (net-snmp backend, 5.9.5.2):

| corpus | files | full load | peak RSS | tree nodes |
|---|---|---|---|---|
| bundled skeleton | 323 | 2 s | 31 MB | 25 k |
| Cisco public v2 archive | 1 654 | 49 s | 251 MB | 152 k |
| open 12k-file archive | 12 263 | 11 min | 1.2 GB | 512 k |

There is no module-count limit; the practical ceilings are load time
and memory, both linear. The audit step is: import one vendor pack
realistic for a user, confirm the UI stays usable, and mark the
reference numbers N/A if the pack is unavailable.

Free corpora for the stress profile: the Cisco public MIB archive and
any of the large open MIB collections on GitHub; both are freely
distributable file sets.

There is no module-count cap and none is wanted: the cost is time and
memory, which a count limit does not model, and nothing fails at any
measured scale. The line is drawn at the action instead of the
library. Guidance, from the table above: interactive comfort ends
around a couple of thousand modules; a bulk import beyond that should
say what it will take before doing it (a follow-up: an estimated-time
confirmation on imports over roughly two thousand modules), and the
load itself should stay visible and cancelable. The first-run skeleton
already defaults to a small set; bulk loading is always an explicit
choice, so the default experience never meets the heavy-load profile
at all.

## 7. Quick UI pass

- Switch to the dark theme; the tree, table, charts and the status
  label must stay legible (the checkbox and elide fixes live here).
- Switch the language once; the restart must come back unsupervised.
- F1 in the MIB library opens the manual topic for it.

## Recording

Results go into the release closeout notes (kept outside this
repository): one table per platform, PASS/FAIL/N-A per section, and
the exact failure text for anything that failed. A release publishes
only with every section accounted for.

## Appendix: raising a local test agent

The `tools/test-agent` recipe is the audit's reference peer. One
lesson already paid for: by default snmpd merges the distribution's
`/etc/snmp/snmpd.conf` with your file, which silently removes its
write grants. Start it exactly the way the entrypoint does -- with
`-C` -- or the v3 SET ladder will fail with authorization errors that
look like engine bugs and are not.
