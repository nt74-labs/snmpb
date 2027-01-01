# Error catalogue

Every failure path the application can put in front of a user, what it says,
what it means, and what to do about it. The application manual draws its
troubleshooting table from this catalogue.

Strings are quoted as rendered (measured on a Linux test host against a
net-snmp agent, unless the row says otherwise). Placeholders that depend on the
user's data are shown as `⟨…⟩`.

## Where a message appears

| Surface | Location | Used for |
|---|---|---|
| **Modal warning** | `QMessageBox`, must be dismissed | startup state, profile validation, a request that cannot even be attempted |
| **Results status** | red line under the query results | an operation that was attempted and failed |
| **Table status** | red line under the table view | a table read that failed |
| **Trap tab title** | `Trap log (…)` | whether the notification socket is listening |
| **MIB Log** | list in the editor / import report | compiler and import diagnostics |
| **Log tab** | the log text view | startup findings and the SNMP stack log |

Rule of thumb: a *modal* means "nothing was sent"; a *status line* means "it
was sent and this is what came back".

## 1. Reaching the agent

| Trigger | Surface | Message | Meaning and remedy |
|---|---|---|---|
| Agent down, wrong address, UDP filtered, wrong port | Results status | `Timeout: no response from %1 after Ns x N retries` (name, per-try seconds, retries from the profile) | Nothing answered within timeout × (retries + 1), and the status line now names the agent and the budget it was given. Check address/port and the profile's timeout; a filtered UDP path looks exactly like a dead host. |
| Wrong v1/v2c community | Results status | `Timeout: no response from %1 after Ns x N retries` | **Indistinguishable from a dead agent, by protocol design.** RFC 1157/3416 agents drop an unauthenticated datagram without a reply, so a wrong community can only ever look like silence. Check the community, or switch to SNMPv3 where the agent's REPORT names the fault (§2). |
| Get of a scalar node without instance (`sysName`) | Results table row | the row names `sysName.0` with its value | RFC 2578 s7.1.13 instantiates a scalar as `<node>.0`; the browser resolves the bare node to that instance instead of round-tripping a guaranteed noSuchName. Get Next, Get Bulk and Walk keep the OID verbatim (a node is a legal seed). |
| Get of a group, table or column node (`1.3.6.1.2.1.1`) | Results table row (error) | `SNMP: Variable does not exist — ⟨oid⟩ is a ⟨group/table/table column⟩ node, not an instance; use Get Next, Bulk or Walk to reach the instances below it` | The agent answers noSuchName/noSuchInstance: a node has no instance to Get. The sentence names the node's kind and the operations that reach instances. |
| Get of a node the loaded MIBs do not define | Results table row (error) | plain `SNMP: Variable does not exist` (no teaching suffix) | The node's kind is only known when its module is loaded; without it the browser cannot tell node from instance and reports the agent's answer as-is. |
| Table read on the same failures | Table status | `Timeout: no response from %1 after Ns x N retries` (the query sentence, table status) | The table header still appears (it comes from the MIB), the rows cannot. Before 2026-11-20 this path said `Finished: 0 row(s)`, which read like an empty table. |
| TCP port closed, TCP not enabled on the agent | Results status | `Transport error: ⟨the engine's transport sentence, e.g. a refused connect⟩` | The profile is on TCP (`Transport: TCP`) but the agent only serves UDP, or the port is wrong; the engine (net-snmp since ADR 0010) names the transport-level cause. |
| Address is not an IP literal or a DNS name | Modal, on Accept of the agent profile | `Profile "⟨name⟩" cannot be used yet:` then `"⟨address⟩" is neither an IP address nor a DNS name. A DNS name is made of letters, digits, hyphens and underscores, separated by dots (for example switch-01.example.net).` | The request was never attempted. Correct the address; the dialog stays open with the other edits intact. |
| Dotted address out of range | Modal, on Accept | `"⟨address⟩" is not a valid IPv4 address: each of the four parts must be a number between 0 and 255.` | A four-group numeric string is treated as an IPv4 attempt, not as a host name, so the message points at the octet that is wrong. |
| A valid host name this machine cannot resolve | Modal, on Accept | `"⟨address⟩" is a valid DNS name but this machine cannot resolve it. Check the spelling, or enter the numeric address (for example 192.0.2.10).` | A profile pointing at a name that does not resolve has no use; refusing it here is better than a query-time `Timeout` that names neither the profile nor the field. |
| Space or `/` in the address | Modal, on Accept | `The agent address contains a space...` / `The agent address contains "/". The port has its own field; remove the "/" and the number after it.` | The library splits the address on `/`; a pasted `192.0.2.1/161` would be read as a different target. |
| Port not 1..65535 | Modal, on Accept | `Profile "⟨name⟩" has an invalid port "⟨value⟩".` then `A port is a number between 1 and 65535: SNMP uses 161 for queries and 162 for notifications.` | Fix the port or leave it empty only for a template profile with no address. |
| TLS profile whose security name is empty | Modal | `The TLS settings of profile "⟨name⟩" cannot be used:` then `The TLS security name is empty. The agent derives it from the client certificate, and access control is checked against it.` | A TLS profile needs the TSM security name the agent will derive from the certificate (net-snmp: `certSecName`). Fill it in the profile. |

### Walks that have nothing to walk

`snmpwalk` on a leaf prints the leaf; `snmpwalk` on an OID the agent does not
have prints `No Such Object available on this agent at this OID`. A browser
that shows an empty table for both leaves the user unable to tell "nothing
there" from "the query failed". Measured 2026-11-20:

| Trigger | Surface | Message | Meaning |
|---|---|---|---|
| Walk of a scalar's instance (`sysName.0`) or of one table cell (`ifDescr.1`) | Results status | `Finished: 1 request(s), 1 object(s) — a single object with nothing below it, so GET was used.` | The node is a leaf, so a walk has nothing below it. A GET is issued instead and the row is the value, which is what `snmpwalk` does. |
| Walk of an OID the agent has nothing under (`1.3.6.1.4.1.99999`) | Results status | `Finished: 0 object(s): nothing at or below ⟨oid⟩; the agent's next object is ⟨oid⟩.` | The agent answered, and its next object is outside the subtree. Evidence, not silence: check the OID for a typo or the wrong enterprise. |
| Walk past the end of the agent's MIB view | Results status | `Finished: 0 object(s): the agent returned nothing at or below ⟨oid⟩.` | The first reply was `endOfMibView`; the agent serves nothing at that OID. |
| Walk against an agent that does not advance the OID (returns the OID it was asked for) | Results status | `OID not increasing: the walk stopped at ⟨oid⟩.` | The agent keeps answering the same request; without this, only Stop could end it. The same words `snmpwalk` uses. In the table view the message reads `OID not increasing: the agent returned ⟨oid⟩ again`; the instance-selection list simply ends, its dialog has no status line. |

A wrong v1/v2c community still times out rather than reaching any of these —
the agent drops the request before it can answer (§1).

## 2. Authentication — SNMPv3 USM

When the agent rejects a request it answers with a REPORT whose single varbind
is the counter that failed. The application never renders that counter as if it
were data; the status line says:

`The agent rejected the request: ⟨counter name⟩`

| Counter | Shown as | Meaning and remedy |
|---|---|---|
| `usmStatsWrongDigests` | `SNMPv3: USM: Authentication failure` | Authentication passphrase (or protocol) does not match the user's key on the agent. Re-enter the user's passphrase; check the protocol is the one the agent holds. |
| `usmStatsUnknownUserNames` | `SNMPv3: USM: Unknown SecurityName` | No such user on the agent. The security name is case-sensitive. |
| `usmStatsNotInTimeWindows` | `SNMPv3: USM: Message not in TimeWindow` | The agent's engine boots/time and the client's cached value disagree — typically after an agent restart with a lost boot counter. Retry once; if it persists, the agent's `snmpEngineBoots` is stuck. |
| `usmStatsUnsupportedSecLevels` | `SNMPv3: USM: Unsupported SecurityLevel` | The profile asks for authPriv but the user on the agent has no privacy protocol (or vice versa). |
| `usmStatsUnknownEngineIDs` | `SNMPv3: USM: Unknown EngineID` | The agent does not know the engine ID the client used. Usually a stale cache after an agent rebuild. |
| `usmStatsDecryptionErrors` | `SNMPv3: USM: Decryption error` | Privacy passphrase is wrong, or the privacy protocol differs (e.g. DES vs AES). |
| `snmpUnavailableContexts` | `SNMPv3: Unavailable Context` | The profile's context name does not exist on the agent. |
| `snmpUnknownContexts` | `SNMPv3: Unknown Context` | Same class: the context name is not known at all. |

Measured for the wrong-auth case (same wording in the GUI):
GET `sysName.0` with a wrong auth passphrase → 0 rows, error styling,
`The agent rejected the request: SNMPv3: USM: Authentication failure`.

The same REPORT check now runs in the table path, so a rejected table read
reports the counter instead of an empty table.

## 3. Transport security — TLS (RFC 6353 + TSM)

Local material is validated **before** a connection is attempted, so most TLS
mistakes are a modal naming the profile and the file:

| Trigger | Message (after `The TLS settings of profile "⟨name⟩" cannot be used:`) |
|---|---|
| field empty | `⟨field⟩ is not set.` |
| relative path | `⟨field⟩ must be an absolute path: ⟨path⟩` |
| `..` in a path | `⟨field⟩ must not contain "..": ⟨path⟩` |
| file missing | `⟨field⟩ does not exist: ⟨path⟩` |
| directory given for a file | `⟨field⟩ is not a file: ⟨path⟩` |
| unreadable / not PEM | `cannot read the certificate: ⟨path⟩` / `not a PEM certificate: ⟨path⟩` |
| key does not match certificate | `The private key does not belong to the certificate ⟨path⟩.` |
| certificate not yet valid / expired | `The client certificate is not valid yet: ⟨date⟩` / `The client certificate has expired: ⟨date⟩` |
| empty trust store / no CA in it | `The trust store does not contain usable CA certificates: ⟨path⟩` |
| malformed pin | `The pinned fingerprint must be a SHA-256 …` |

Runtime failures happen in two stages, and the message says which:

| Stage | Message |
|---|---|
| connection never came up (transport verdict) | `Could not establish the TLS context of profile "⟨name⟩":` then `The TLS connection to ⟨host⟩:⟨port⟩ failed before the engine ID exchange:` `⟨transport reason⟩` then `Check that the agent accepts TLS on that port, and that it trusts this client certificate.` |
| the request timed out, which cannot say which stage failed | `Could not establish the TLS context of profile "⟨name⟩":` then `The agent at ⟨host⟩:⟨port⟩ did not answer the RFC 5343 engine-ID request:` `⟨reason⟩` then the two possibilities (connection never came up / agent does not answer `snmpEngineID.0`) and, if both check out, enter the engine ID manually |
| engine ID learned, request failed | the request's own status line, with the transport's reason appended after an em dash |

Transport reasons measured against a test agent's TLS paths:

| Case | Reason |
|---|---|
| nothing listening | `Transport operation failed` + `connect failed: Connection refused` (or `connect timed out after ⟨n⟩ ms` when the path silently drops) |
| trust store does not contain the issuer | `server certificate rejected: self-signed certificate in certificate chain` |
| expected identity not in the certificate | `server certificate rejected: hostname mismatch` |
| wrong SHA-256 pin | `the server certificate does not match the pinned fingerprint` |
| agent requires a client certificate and none was offered | the agent's TLS alert, shown by name |

Engine ID discovery is RFC 5343 (a GET of `snmpEngineID.0`). If the agent
answers the transport but not that request, the message says so instead of
blaming the connection:

- `The agent answered the engine-ID request with ⟨oid⟩.` + `Enter the agent's engine ID in the profile's SNMPv3 context field.`
- `The agent's engine-ID reply contained no varbind.` / `The agent returned an empty engine ID.` — same remedy.
- A plain timeout gets both possibilities, because it cannot be attributed:
  the connection may never have come up, or the agent may ignore
  `snmpEngineID.0`. The message asks the two questions in that order and offers
  the manual entry as the last resort.

## 4. MIB files

| Trigger | Surface | Message | Remedy |
|---|---|---|---|
| file has a syntax error | MIB Log, after **Verify MIB Syntax** | one line per diagnostic, e.g. `Error (level 0), line 23: Expected label or number (EOF): At line 23 in ⟨path⟩`, ending with `Verification complete. ⟨n⟩ errors, ⟨n⟩ warnings, ⟨n⟩ infos` | The line number is the compiler's. Fix the file; **Verify** compiles the saved copy, not the buffer. |
| verifier process failed or returned invalid output | MIB Log | `The MIB verifier could not complete its check.` or `The MIB verifier returned an unreadable result.` | Retry Verify. A repeated failure with the same file should be reported with the SnmpB version and operating system. |
| structural problem before compiling | editor status label | `Lint: ⟨n⟩ problem(s)` (green `Lint: no problems` otherwise) | Press F7 to list them. Lint checks braces, strings, IMPORTS and OID parents; it is not the compiler. |
| module preloaded but never landed in the tree | MIB Library, state `Not loaded` | `The MIB compiler read ⟨path⟩ but produced no module for it. This MIB may need a different net-snmp version.` | Usually a vendor MIB that needs a newer net-snmp. The library retries such files first on the next start (`mibfirst`) and stops retrying ones that fail even then (`mibstuck`). |
| module named but no file declares it | MIB Library, `Not loaded` | `No file on the MIB search paths declares ⟨module⟩.` | Import the file, or remove the module from the preload list. |
| file was deleted after it was preloaded | MIB Library, `Not loaded` | `⟨path⟩ is no longer on disk. Remove the module, or import the file again.` | As stated. |
| module defined twice | MIB Library, `Shadowed` | tooltip: `Not in use: the module is already defined by ⟨path⟩, which comes earlier on the MIB search path.` | Nothing is broken; the first copy wins. Remove one if the duplicate is unwanted. |
| import cannot copy | Import report | `⟨file⟩ — cannot copy to ⟨target⟩` | Permissions or a full disk; the source is untouched. |
| import found the module already present | Import report | `kept the copy already in the collection (⟨path⟩)` | Answer `Replace` in the prompt if the new copy should win. |
| imports a module the library does not have | Modal before import | `These modules are imported but not in the MIB library:` + the list | Import the missing module too, or **Locate…** it. A module that imports a missing one cannot compile. |
| directory on the MIB search path is unreadable | MIB Log | `Warning (level 4), line 0: [mibdir] MIB directory is not readable: ⟨path⟩` | Fix permissions or remove the path in Preferences → Modules. |
| two loaded modules register different labels at one OID | MIB Log, on module load | `Warning (level 4), line ⟨n⟩: OID .⟨parent⟩.⟨arc⟩ is already claimed by '⟨other⟩' (⟨module⟩); this MIB's '⟨label⟩' declaration conflicts with it` | The position is genuinely claimed twice: net-snmp links both nodes but shows only one label, and it reports nothing when the claims come from different modules. Check which module's subtree the device actually serves and drop the module you do not query with. |

## 5. Local state

| Trigger | Surface | Message | Remedy |
|---|---|---|---|
| configuration directory not writable | Modal before the main window opens; the same sentence is copied into the Log tab | `Settings cannot be saved: ⟨dir⟩ is not writable.` then `Profiles, MIB paths and the window layout will be lost when SnmpB exits. Fix the permissions of that directory, or point XDG_CONFIG_HOME at a directory you own.` | As stated. Checked once at startup: `QSettings::isWritable()` plus the directory (a writable file in a read-only directory cannot be saved, because the write goes through a temporary file there). Before 2026-11-20 this failure was silent. |
| boot counter cannot be read | Modal + Log tab | `The SNMPv3 engine boot counter could not be read from ⟨path⟩:` `⟨reason⟩.` then the effect on SNMPv3 | The counter restarts at zero; the agent may answer `NotInTimeWindow` until it is relearned. |
| boot counter cannot be written | Modal + Log tab | `The SNMPv3 engine boot counter could not be written to ⟨path⟩:` `⟨reason⟩.` then `Fix the permissions of that directory. Without the counter, an agent may reject this client's requests as replays after a restart.` | As stated. Reasons are named now (`the file could not be created (is the directory writable?)`), not printed as `-5`. |
| SNMPv3 message processing model cannot start | Modal + Log tab | `The SNMPv3 message processing model could not be created: ⟨reason⟩.` then `SNMPv1 and v2c are unaffected; SNMPv3 requests will fail until this is fixed.` | Restart; if it repeats, the boot counter or engine ID is unusable. |
| no transport enabled in the profile | Modal (critical; the application then exits) | `No transport protocol enabled. Aborting.` | Tick at least one of SNMPv1/v2c/v3 in the profile. This is checked at startup, so the fix is in the profile file or a fresh profile. |
| the IPv4/IPv6 session cannot be opened | Modal (warning) | `Could not create IPv4 session.` / `Could not create IPv6 session.` + the library's reason | The other family is then disabled **for this run only**; the preference is not written, so the next start tries again. |
| no operating-system credential store | Query status line (information; once per process) | `No operating-system credential store is available here, so the agent profiles stay on disk as plain text, readable only by your user account. A machine with a keyring or keychain stores them encrypted.` (the USM save says `USM users` instead) | Deliberate, and the documented behaviour on a headless machine. The files are owner-only; treat copies of the data directory accordingly. |
| credential store unreachable during a save | Query status line (warning, red; once per save) | `SnmpB could not save the agent profiles: the operating system's credential store could not be reached, for example because the keyring is locked. Nothing was written; the profiles on disk are unchanged.` (the USM save says `USM users` / `users`) | Unlock the keyring (or restart the session's secret service) and save again. The refusal is deliberate: a locked keyring must not turn stored ciphertext into plaintext, and the stored file is untouched until the save can be made properly. |

## 6. Notifications

| Trigger | Surface | Message | Remedy |
|---|---|---|---|
| trap port taken at start or on re-enable | Trap tab title | `Trap log (reception disabled: The trap listener udp:162 could not be bound: Address already in use)` | Stop the other listener (`snmptrapd`, another SnmpB), or change the port in Preferences → Traps. The rest of the application keeps working. |
| privileged port, no permission | Trap tab title | `Trap log (reception disabled: The trap listener udp:162 could not be bound: Permission denied; ports below 1024 need administrator privileges on Linux and macOS -- set another trap port in Preferences, for example 10162)` | On Linux the receiver offers the privileged-port helper through pkexec (polkit) or a SnmpB administrator-password dialog driving sudo; otherwise use a port above 1024. |
| privileged port helper cancelled or unavailable (Linux) | Trap tab title | `reception disabled: Authentication was cancelled; the notification receiver was not started on the privileged port.` or `The administrator password could not be obtained; the notification receiver was not started on the privileged port.` or `The administrator password could not be obtained: ⟨reason⟩` | Retry Tools → Listen for Traps and enter the administrator password; if no prompt can be shown (or sudo refuses), use a port above 1024 (for example 10162). |
| address is not local | Trap tab title | `Trap log (reception disabled: The trap listener ⟨addr⟩ could not be bound: Cannot assign requested address)` | Fix the listen address in Preferences → Traps. |
| notification arrived but could not be decoded | Trap log row + details | `Notification rejected: ⟨reason⟩` (`SNMPv3: USM: Authentication failure`, `Unknown SecurityName`, …) | Same causes as §2; the counter name is the diagnosis. |

## What is deliberately indistinguishable

- **Wrong v1/v2c community vs dead agent** — protocol design, see §1. The only
  way to tell them apart is to try SNMPv3 or to look at the agent's own log.
- **"No rows" vs "not authorised"** on a table read used to be
  indistinguishable; it no longer is (the REPORT and transport statuses are
  shown).
- **A wrong privacy passphrase and a wrong privacy protocol** both surface as
  `Decryption error`; the agent cannot say which.

## Known gaps

- A module that net-snmp *registers* with zero nodes and that is not in the
  type-only list still shows `Pending` without an explanation. Only the
  empty-`LoadModule` path is covered by `Not loaded`.
- `QTextCursor::setPosition: Position '⟨n⟩' out of range` can be printed to the
  console when the editor opens a file whose bracket highlight is computed
  before the text is in place. Console-only; no known user-visible impact.
