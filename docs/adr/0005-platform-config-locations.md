# ADR 0005 — Platform-native configuration locations

- Status: accepted
- Date: 2026-11-19

## Context

Up to 2.0.0, `Preferences` forced `QSettings::IniFormat` and overrode the
organization domain to `snmpb.sourceforge.net`. The consequence was that every
platform wrote the same tree:

    ~/.config/snmpb.sourceforge.net/{SnmpB.ini, agents.conf, log.conf,
                                     boot_counter.conf, usm_users.conf}

which was verified by starting a fresh build on macOS and watching the files
appear there. On macOS that location is wrong in four ways:

- `defaults` and `defaults read` cannot see it, so the platform's own tooling
  and any support workflow report "no preferences";
- it is not covered by the preference backup path (Time Machine still copies
  `~/Library`, but MDM configuration profiles and iCloud preference sync do
  not);
- it is a hidden directory the user is not expected to edit;
- it does not match the bundle identifier `org.snmpb.SnmpB`, so two different
  identifiers described the same application.

On Windows the same code wrote an INI file under `%APPDATA%` while the platform
convention for user settings is the registry, and the companion files were
named `*.conf` — a Unix daemon convention — although two of them are INI files
parsed by `QSettings`.

## Decision

Split the two kinds of state and let each platform do what it expects.

### Preferences — QSettings, native format

`main.cpp` sets the identity once:

    organizationName   "SnmpB"
    organizationDomain "snmpb.org"
    applicationName    "SnmpB"

Qt turns `snmpb.org` + `SnmpB` into `org.snmpb.SnmpB.plist` on macOS — the same
identifier as the bundle — and the platform decides the rest:

| Platform | Preferences stored in |
|---|---|
| macOS | `~/Library/Preferences/org.snmpb.SnmpB.plist` |
| Windows | `HKCU\Software\SnmpB\SnmpB` |
| Linux | `~/.config/SnmpB/SnmpB.ini` (Qt's native format is INI) |

`Preferences` no longer sets the domain and no longer forces a format. This is
one source of truth, not three.

### Data files — `GenericDataLocation/SnmpB`

Agent profiles, USM users, the SNMPv3 boot counter and the log settings are not
preferences: on Windows the "settings file" is a registry key, which has no
directory to put them in. They get their own directory:

| Platform | Data stored in |
|---|---|
| macOS | `~/Library/Application Support/SnmpB/` |
| Windows | `%APPDATA%\SnmpB\` |
| Linux | `~/.local/share/SnmpB/` |

`QStandardPaths::AppDataLocation` is not used because it appends both the
organization and the application name; both are "SnmpB", so it would produce
`SnmpB/SnmpB`. `GenericDataLocation + "/SnmpB"` is the shape the platform
conventions show for a single-application vendor.

### Extensions follow content

| File | Contents | Extension |
|---|---|---|
| `agents.ini` | INI, parsed by `QSettings` | `.ini` |
| `log.ini` | INI, parsed by `QSettings` | `.ini` |
| `usm_users.dat` | opaque text written by snmp++ | `.dat` |
| `boot_counter.dat` | opaque text written by snmp++ | `.dat` |

There is no cache directory: the MIB tree is read from the application bundle
or install prefix, and nothing is generated that would need one.

### Migration

`AppPaths::MigrateLegacyConfig()` runs before the first `QSettings` read:

- it imports the legacy INI into the new preferences **once**, guarded by a
  `migration/legacy-imported` key and by a check for any key SnmpB itself
  writes (a fresh macOS domain reports the global domain's keys, so "the
  settings object is empty" is not a usable test);
- MIB paths that no longer exist are dropped rather than imported, because an
  upgrade that lands on a stale `/tmp` path looks exactly like data loss
  (the shipped defaults are written instead);
- the four data files are copied to the data directory under their new names,
  and early-2.0 `*.conf` files already in that directory are renamed in place;
- the legacy directory is left untouched, so a downgrade still works.

## Consequences

- A macOS install keeps its preferences where every native tool expects them,
  and the file name matches the bundle identifier.
- Windows settings move to the registry; the MSI's uninstall entry and the
  settings now live in the places deployment tools inspect.
- Linux keeps INI under `~/.config`, which is what it had, but under `SnmpB/`
  rather than the SourceForge domain.
- Existing installations migrate automatically. Verified on macOS by starting
  a build with and without a legacy tree present: the first run imports
  `mainwindow.pos/size`, filters six dead MIB paths down to the shipped four,
  and writes `agents.ini`; the second run does not re-import.
