# The SourceForge era

SnmpB was started by Martin Jolicoeur and hosted on SourceForge from 2008
until the project went dormant. Max ulidtko maintained the upstream tree from
2018 to 2020; the last SourceForge-era commit was made in January 2021. This
repository is the continuation maintained by the current contributors, which
keeps the original source history and credits. The SourceForge project page is
left in place as the historical record.

## Legacy project page

- Project summary: <https://sourceforge.net/projects/snmpb/>
- Files: <https://sourceforge.net/projects/snmpb/files/>
- Source tree: <https://sourceforge.net/p/snmpb/code/ci/master/tree/>
- Wiki: <https://sourceforge.net/p/snmpb/wiki/Home/>
- Reviews: <https://sourceforge.net/projects/snmpb/reviews/>
- Discussion: <https://sourceforge.net/p/snmpb/discussion/>
- Feature requests: <https://sourceforge.net/p/snmpb/feature-requests/>
- Bugs: <https://sourceforge.net/p/snmpb/bugs/>
- Patches: <https://sourceforge.net/p/snmpb/patches/>
- News: <https://sourceforge.net/p/snmpb/news/>

## State left on SourceForge

- The latest published binary was 0.8 (21 June 2009), for Windows, macOS and
  Linux i386: `snmpb-0.8.exe`, `SnmpB-0.8.dmg` and `snmpb_0.8_i386.deb`.
- The source tree contains unreleased 0.9 and 1.2 work: translation
  infrastructure, a partial CMake migration, icon and preferences updates, and
  library updates to snmp++ 3.4.1 and libtomcrypt 1.18.2. Neither 0.9 nor 1.2
  was ever released.
- The 0.8 release documented SNMPv1/v2c/v3 with USM, custom MIB loading and
  editing, agent discovery, trap reception, IPv6, SET, GET-BULK, FIND,
  multi-varbind requests, 64-bit MIB variables, table views and graph
  plotting.
- The SourceForge tracker still holds 10 feature requests and 19 open bugs,
  plus the original reviews and wiki pages. The legacy changelog is preserved
  locally in [changelog-legacy.txt](changelog-legacy.txt).

## Current continuation

Version 2.0.0 is the Qt 6 modernization by the current contributors: net-snmp
is the single SNMP engine (ADR 0010), the libsmi MIB compiler is removed
(ADR 0001), and Qt 6 is used throughout. Version 2.0.1 is the first security
and packaging update to that line. The current releases, documentation and
issue tracker are on GitHub:

- Repository: <https://github.com/nt74-labs/snmpb>
- Releases: <https://github.com/nt74-labs/snmpb/releases>
- Issues: <https://github.com/nt74-labs/snmpb/issues>

The old SourceForge binaries are Qt 4-era builds and are not maintained. The
supported downloads are the GitHub release assets: Windows MSI, macOS arm64
DMG and Linux x86_64 AppImage.

## Upgrading from the SourceForge releases

SnmpB 2.x imports settings from the legacy `snmpb.sourceforge.net`
configuration location once on first start and copies the old data files into
the current per-platform data directory. The old directory is left untouched.
See [Where SnmpB keeps files](../../app/manual/files.html) for the current
locations.
