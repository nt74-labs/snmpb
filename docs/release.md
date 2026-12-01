# Release checklist

## Before tagging

- [ ] `CHANGELOG.md` has a dated section for the version (no `Unreleased` items left)
- [ ] `project(SnmpB VERSION ...)` bumped — it is the single source of truth
- [ ] AppStream `<release version=... date=...>` updated
- [ ] `reuse lint` passes
- [ ] `ci-*` preset green on Linux and macOS; Windows artefact built
- [ ] `ctest` green, including the integration suite
- [ ] no new compiler warnings with `SNMPB_WARNINGS_AS_ERRORS=ON`
- [ ] manual smoke test: launch, load IF-MIB, walk `system`, open a table,
      receive a trap

## Build artefacts

One artefact per platform, all three built from the same install tree.

```bash
# Linux -> AppImage (the only Linux package)
cmake --preset linux-release && cmake --build --preset linux-release
cmake --install build/linux-release --prefix dist/AppDir/usr
packaging/linux/make-appimage.sh dist/AppDir dist

# macOS -> DMG
cmake --preset macos-release && cmake --build --preset macos-release
cpack --preset macos-dmg                # DragNDrop -> .dmg
```

The macOS step is the one with a history of wrong instructions: `cpack
--preset macos-dmg` cuts the image from its own staging copy -- it re-runs
the install rules into `_CPack_Packages/`, and *that* is where
`macdeployqt` deploys the bundle. Anything signed, notarized or stapled
on a `dist/` copy first never reaches the dmg. For a signed release, sign
and staple the *staged* bundle (`_CPack_Packages/DragNDrop/.../snmpb.app`)
before the image is cut, or attach a bundle notarized outside cpack. CI
ships the unsigned image (no signing certificates are configured as
repository secrets); the bundle inside still carries `macdeployqt`'s
ad-hoc signature.

```bash

# Windows -> MSI
cmake --preset windows-release && cmake --build --preset windows-release
cmake --install build/windows-release --prefix dist/win
cpack --preset windows-msi              # WIX -> .msi
```

The Windows MSI needs the WiX toolset at build time: `CPACK_WIX_ROOT` pointed
at a WiX 3.14 binaries layout (the `wix314-binaries.zip` release asset,
extracted — the layout verified on the lab packaging host: `candle.exe` at its root), or WiX on
`PATH`. Installing the MSI needs administrator rights because it is
per-machine, which is the form GPO, Intune and SCCM deploy. Scripted removal
goes by product code (`msiexec /x {ProductCode}`, the `UninstallString` in
`HKLM\...\CurrentVersion\Uninstall`); `msiexec /x <package.msi>` only works
interactively.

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
- checksums and SBOM generated next to the artefact.

## Publish

- [ ] git tag `v<version>`, annotated, on main
- [ ] `.github/workflows/release.yml` turns the tag into a draft release:
      three artefacts, the source archive, one SHA256SUMS over all of
      them, notes from the CHANGELOG. A `-rc` tag drafts from
      `[Unreleased]`; a final tag needs its dated `## [<version>] -`
      section and no `[Unreleased]` left; the preflight refuses a tag
      that disagrees with `project()`, `vcpkg.json` or the AppStream
      release entry, or that is not on main.
- [ ] review the draft, spot-check one SHA256SUMS line, publish
- [ ] signing is a secrets-gated follow-up: with no certificates
      configured the draft ships unsigned binaries (macOS keeps
      macdeployqt's ad-hoc signature); when certificates exist, sign in
      the release job between artifact download and checksums, against
      the cpack staging copy on macOS
- [ ] confirm no third-party source is vendored (`git ls-files | grep -E
      '^(libsmi|libtomcrypt|snmp\+\+|qwt)/'` returns nothing)

## After

- [ ] bump to the next `-dev` version in `project(VERSION)`
- [ ] open issues for anything deferred into the next cycle
