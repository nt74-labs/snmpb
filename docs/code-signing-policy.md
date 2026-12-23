# Code signing policy

SnmpB publishes three desktop artefacts from the tagged source in this
repository. Releases are built by GitHub Actions from the tag; see
[docs/release.md](release.md) for the build, signing and verification steps.

## Code signing policy

- **macOS** (`SnmpB-<version>-macos-arm64.dmg`): signed with an Apple
  Developer ID Application certificate, hardened runtime enabled on all code,
  notarized by Apple and stapled. Release builds fail if the Apple signing
  secrets are missing or any Mach-O item is not Developer ID signed.
- **Windows** (`SnmpB-<version>-win64.msi`): no Authenticode signing service
  is currently configured. An unsigned MSI is verified with
  `SHA256SUMS-<version>.txt` and the GitHub Sigstore attestation.
- **Linux** (`SnmpB-<version>-x86_64.AppImage`): Linux has no OS-level code
  signing requirement for downloadable binaries. Release files are covered by
  `SHA256SUMS-<version>.txt` and the GitHub Sigstore attestation.

Older releases are not retroactively signed. In particular, v2.0.6 predates
this policy: its DMG carries only macdeployqt's ad-hoc signature and its MSI
is unsigned. Published releases are immutable and are never replaced.

## Roles

This is a single-maintainer project; one person may hold all roles.

- Authors / committers: repository maintainers (`@nt74`).
- Reviewers: repository maintainers (`@nt74`); changes from non-committers
  are reviewed before merge.
- Release approvers: repository owner (`@nt74`).

All team members use multi-factor authentication for their GitHub accounts.
Every release is built on GitHub-hosted runners from the tagged commit; release
assets are never produced on a developer machine or modified after
publication.

## Privacy

This program will not transfer any information to other networked systems
unless specifically requested by the user or the person installing or
operating it. SnmpB is a desktop SNMP manager: network access happens only
for actions the user initiates (queries and sets to chosen agents,
discovery on a chosen network, configured trap hooks, or a link opened from
the built-in manual). It contains no telemetry or auto-update network calls.
