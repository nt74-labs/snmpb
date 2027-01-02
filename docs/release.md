# Release checklist

## Before tagging

- [ ] `CHANGELOG.md` has a dated section for the version (no `Unreleased` items left)
- [ ] `project(SnmpB VERSION ...)` bumped and matching `vcpkg.json`,
      AppStream `<release version=... date=...>`, `man/snmpb.1` and the cask
- [ ] `reuse lint` passes
- [ ] `ci-*` preset green where the gates run: GitHub Actions CI runs
      linux/linux-asan/windows/macos and the static audits on push, pull
      request and dispatch; the internal GitLab pipeline keeps the same
      gates except macOS. `ci-macos` is also available for local
      warnings-as-errors checks on a Mac; the release workflow's macOS job
      builds from the tag.
- [ ] `ctest` green, including the integration suite
- [ ] no new compiler warnings with `SNMPB_WARNINGS_AS_ERRORS=ON`
- [ ] the pre-release final audit (docs/pre-release-audit.md) has been run
      on the artifacts this tag produced, per platform, with every section
      PASS or N-A in the closeout notes
- [ ] macOS signing secrets are present on the GitHub repository (see
      "Signing configuration"); the workflow fails without them
- [ ] `docs/code-signing-policy.md` describes the signing state truthfully
      and is linked from the release notes

## Build artefacts

One artefact per platform. Each is built by its own job directly from the
tagged tree — there is no shared install tree (the CI runners are separate
machines); what they share is the same commit, the same pinned dependency
recipes and the same tests.

```bash
# Linux -> AppImage (the only Linux package)
cmake --preset linux-release && cmake --build --preset linux-release
cmake --install build/linux-release --prefix dist/AppDir/usr
packaging/linux/make-appimage.sh dist/AppDir dist
```

```bash
# macOS -> Developer ID signed, notarized and stapled DMG
# (net-snmp from source first: it carries the Blumenthal AES-192/256
# support the USM dialog offers; the Homebrew bottle does not)
export SNMPB_DEPS_PREFIX="$PWD/deps"
tools/netsnmp-build.sh --prefix "$SNMPB_DEPS_PREFIX"
PKG_CONFIG_PATH="$SNMPB_DEPS_PREFIX/lib/pkgconfig" \
  cmake --preset macos-release && cmake --build --preset macos-release
export MACOS_SIGN_IDENTITY="Developer ID Application: <Name> (TEAMID)"
# Optional keychain override when the identity is not in the default search
# list: export MACOS_SIGN_KEYCHAIN=/path/to/signing.keychain-db
# Notary credentials: either NOTARY_KEYCHAIN_PROFILE=snmpb-notary, or
# APPSTORE_API_KEY_PATH + APPSTORE_API_KEY_ID + APPSTORE_API_ISSUER_ID.
cpack --preset macos-dmg                # DragNDrop -> .dmg
packaging/macos/notarize-dmg.sh build/macos-release/SnmpB-*.dmg
```

The macOS step is the one with a history of wrong instructions: `cpack
--preset macos-dmg` cuts the image from its own staging copy -- it re-runs
the install rules into `_CPack_Packages/`, and *that* is where
`macdeployqt` deploys the bundle. Setting `MACOS_SIGN_IDENTITY` makes the
staging install script run `packaging/macos/sign-app.sh`, which signs every
nested code item (dylibs, frameworks, plug-ins, the OpenSSL provider module)
and then the outer app with Developer ID, hardened runtime and a secure
timestamp before CPack cuts the DMG. Without the variable local builds keep
the ad-hoc re-seal.

After CPack, `packaging/macos/notarize-dmg.sh` signs the DMG itself, submits
only the DMG (the outermost container) to the Apple notary service, staples
the ticket to the DMG, proves Gatekeeper accepts both the DMG and the app
inside it, and checks `snmpb --version`.

```bash
# Windows -> MSI (CPack's WiX template allows same-version upgrades)
cmake --preset windows-release && cmake --build --preset windows-release
cmake --install build/windows-release --prefix dist/win
cpack --preset windows-msi              # WIX -> .msi
```

The Windows MSI needs the WiX toolset at build time: `CPACK_WIX_ROOT` pointed
at a WiX 3.14 binaries layout (the `wix314-binaries.zip` release asset,
extracted — the layout verified on the release build host: `candle.exe` at its root), or WiX on
`PATH`. Local and release builds currently produce an unsigned MSI: no
Authenticode signing service is configured. Installing the MSI needs
administrator rights
because it is per-machine, which is the form GPO, Intune and SCCM deploy.
Scripted removal goes by product code (`msiexec /x {ProductCode}`, the
`UninstallString` in `HKLM\...\CurrentVersion\Uninstall`); `msiexec /x <package.msi>`
only works interactively.

## Verify each artefact

- installs into a clean VM / container (no pre-existing Qt),
- launches with the platform's normal mechanism (no env vars),
- on Windows launches **without a terminal window** beside the app
  (GUI subsystem — `dumpbin /headers` must show subsystem 2),
- the executable carries its icon and version info (Explorer, taskbar,
  Properties/Details) on Windows,
- MIB tree icons render (Qt SVG plugin present),
- MIBs are found at the installed path,
- `--version` prints the tagged version,
- `ldd` / `otool -L` / `dumpbin /dependents` show no build-machine paths,
- one `SHA256SUMS-<version>.txt` over all release files, generated by the release
  workflow (there is no SBOM generator in this repository)

Platform signature checks:

```bash
# macOS: Developer ID + notarization ticket on the DMG and the app inside
codesign --verify --deep --strict=all /Volumes/SnmpB*/snmpb.app
codesign --verify --verbose=2 SnmpB-<version>-macos-arm64.dmg
xcrun stapler validate SnmpB-<version>-macos-arm64.dmg
spctl --assess --type open --context context:primary-signature --verbose=4 \
  SnmpB-<version>-macos-arm64.dmg
spctl --assess --type execute --verbose=4 /Applications/snmpb.app

# Linux: checksum and provenance attestation
sha256sum -c SHA256SUMS-<version>.txt
gh attestation verify SnmpB-<version>-x86_64.AppImage -R nt74-labs/snmpb \
  --signer-workflow nt74-labs/snmpb/.github/workflows/release.yml
```

## Publish

- [ ] push annotated git tag `v<version>` on main (the tag push starts
      `.github/workflows/release.yml`; it can also be dispatched from the
      Actions tab with that tag selected). It turns
      the tag into a draft release with the artefacts and notes from the
      CHANGELOG. A `-rc` tag drafts from `[Unreleased]`; a final tag needs its dated `## [<version>] -`
      section and no `[Unreleased]` left; the preflight refuses a tag
      that disagrees with `project()`, `vcpkg.json` or the AppStream
      release entry, or that is not on main.
      Artefacts are built named from the base version (`project()`,
      e.g. 2.0.1) and renamed to the full tag version (2.0.1-rc.1)
      by the release job before checksumming, so a draft can never be
      mistaken for the final.
- [ ] review the draft: all five assets present, `SHA256SUMS-<version>.txt`
      matches, macOS DMG passes `stapler validate` and `spctl --assess`,
      and the notes link the code signing policy
- [ ] publish the release
- [ ] never replace, add to or delete assets on a published release;
      GitHub immutable releases lock assets and the tag once published, so
      a mistake is fixed by cutting a new version
- [ ] confirm no third-party source is vendored (`git ls-files | grep -E
      '^(libsmi|libtomcrypt|snmp\+\+|qwt)/'` returns nothing)

## Signing configuration

Secrets and key material live only in GitHub Actions secrets and the
owner's local keychain; never commit them to the repository or copy them to
a server.

### macOS

Repository secrets required by the `macos` job:

| Secret | Content |
|---|---|
| `MACOS_CERTIFICATE_P12` | base64 of the exported Developer ID Application certificate + private key (.p12) |
| `MACOS_CERTIFICATE_PASSWORD` | password protecting that .p12 |
| `APPLE_TEAM_ID` | 10-character Apple Developer team id |
| `APPSTORE_API_KEY_ID` | App Store Connect API key id used by `notarytool` |
| `APPSTORE_API_ISSUER_ID` | App Store Connect API issuer UUID |
| `APPSTORE_API_PRIVATE_KEY` | base64 of `AuthKey_<id>.p8` |

The workflow imports the .p12 into an ephemeral keychain created with a
fresh random password each run, removes the key after the run, derives the
`Developer ID Application: ... (TEAMID)` identity, checks it matches
`APPLE_TEAM_ID`, writes the API key to a private temp file, and fails the job
if any secret is missing. `MACOS_KEYCHAIN_PASSWORD` is not needed.

### Windows

No Authenticode signing service is configured yet, so the workflow must not
claim a Windows signature. A future signing route (paid SignPath, Azure
Trusted Signing, or a commercial certificate) requires its own workflow,
policy and verification updates, including the repository variables and
secret it needs.

## Provenance and signing

The release job generates **Sigstore attestations** for every asset when
the repository is public (the GitHub private Sigstore instance needs
Enterprise Cloud, so the step no-ops while the repository is private).
Keyless: the runner's OIDC identity is exchanged for a short-lived
certificate, so there is nothing to rotate or leak. Anyone can verify a
downloaded file against the repository:

    gh attestation verify SnmpB-2.0.6-win64.msi -R nt74-labs/snmpb \
        --signer-workflow nt74-labs/snmpb/.github/workflows/release.yml

Pinning --signer-workflow is the CLI manual's recommendation: without it,
any workflow in the repository could produce an attestation the check
would accept. With it, only release.yml can sign. Once a release is
published, GitHub's immutable-releases option makes the release itself
tamper-evident on top of the per-file attestations.

This proves *where and how* a file was built (workflow, runner, commit
SHA) - SLSA Build Level 2. It is not an OS trust signature:

- **macOS Gatekeeper** accepts an Apple Developer ID signature plus Apple
  notarization. The release workflow signs the app inside CPack's staging
  tree with Developer ID Application + hardened runtime + secure timestamp,
  notarizes and staples the DMG, and fails unless `spctl` accepts both the
  DMG and the app. Users need no right-click bypass for those releases.
  Older releases, including v2.0.6, remain ad-hoc signed and require
  right-click -> Open or `xattr -dr com.apple.quarantine /Applications/snmpb.app`.
- **Windows SmartScreen** accepts an Authenticode signature from a trusted
  certificate authority. The MSI is currently unsigned: users pick
  "More info -> Run anyway". A winget manifest sidesteps the
  download-warning flow for winget users.
- **Linux** needs nothing: the release publishes one `SHA256SUMS-<version>.txt` and,
  once public, the Sigstore attestation. Flathub signs its repo
  independently if the app is ever packaged there.

These are distribution concerns, not build concerns: none of them change
what release.yml builds, only what wraps it.

## After

- [ ] bump to the next version in `project(VERSION)` and the files it is
      checked against (vcpkg.json, AppStream, man page, cask)
- [ ] open issues for anything deferred into the next cycle
