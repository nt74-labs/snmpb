# Building SnmpB

Everything is driven by CMake presets: the presets carry the build options.
The Windows recipe below also sets the dependency paths it needs.
```
cmake --preset <preset>        # configure
cmake --build --preset <preset>
ctest --preset <preset>        # unit tests
cmake --install build/<preset> --prefix <dir>
```

Available presets: `linux-debug`, `linux-release`, `macos-debug`,
`macos-release`, `windows-release`, `ci-linux`, `ci-macos`, `ci-windows`,
`ci-linux-asan`.
`cmake --list-presets` shows the ones valid on your host.

## Toolchain baseline

| Component | Minimum | Notes |
|---|---|---|
| CMake | 3.25 | Qt 6.12 itself requires 3.25+; the presets need it too |
| C++ | 17 | |
| Qt | 6.12 LTS | Widgets + Svg; LinguistTools optional (translations) |
| OpenSSL | 3.0 | SNMPv3 USM crypto, TLS |
| net-snmp | 5.9 | the single SNMP engine: MIB compiler, wire, traps (ADR 0001, ADR 0010) |
| libsecret-1 (Linux, optional) | 0.20 | the Secret Service client behind the credential files; without it they fall back to plaintext, owner-only |

SnmpB has no vendored copies of these libraries. If a dependency is not in a
system location, point CMake at a prefix.

## Dependency prefix variables

The presets honour two environment variables, so no machine-specific paths are
committed:

| Variable | Meaning |
|---|---|
| `SNMPB_DEPS_PREFIX` | prefix of a source-built dependency tree (net-snmp via `tools/netsnmp-build.sh` on Linux and macOS, or `tools/netsnmp-build.cmd` on Windows); set by the release workflow and the GitLab gates |
| `HOMEBREW_PREFIX` | macOS only; defaults to `/opt/homebrew` |

## Debian / Ubuntu

```bash
sudo apt install build-essential cmake ninja-build pkg-config \
                 libssl-dev zlib1g-dev libsnmp-dev git
# Qt 6.12 LTS or newer is required. Ubuntu 24.04 and Debian 12 ship 6.4, so
# fetch the Qt 6.12.1 desktop archive and put it on CMAKE_PREFIX_PATH:
tools/qt-archive-install.sh \
  linux_x64/desktop/qt6_6121/qt6_6121/qt.qt6.6121.linux_gcc_64 \
  qtbase qtsvg icu --prefix /opt/qt-6.12.1
export CMAKE_PREFIX_PATH=/opt/qt-6.12.1
```

The `qt6-tools-dev` package is only needed for Qt LinguistTools when using a
distribution Qt; translations are skipped without it.

`libsnmp-dev` provides net-snmp (the single engine); `pkg-config` finds it
with no extra configuration.

The release AppImage is built against net-snmp 5.9.5.2 from source
(`tools/netsnmp-build.sh`), the same version the MSI and the DMG carry;
`libsnmp-dev` is fine for development builds (minimum 5.9) but a release
must not drift with the build image's package.

net-snmp is required, not optional: without a MIB compiler SnmpB cannot resolve
an OID, so configuration fails rather than producing a degraded build. There is
no `SNMPB_WITH_LIBSMI` switch and no vendored libsmi: the libsmi copy and its
patches were removed in 2.0.0 (ADR 0001). The net-snmp win32 patches in
`patches/net-snmp/` are a different set — they fix the Windows build of
upstream net-snmp itself (see that directory's README).

## macOS

```bash
brew install cmake ninja pkg-config qt openssl@3 net-snmp
```

`net-snmp` is keg-only, so its headers and `net-snmp-config` are not on the
default search path. Point `PKG_CONFIG_PATH` at the keg as well as at your
dependency prefix:

```bash
export PKG_CONFIG_PATH=$SNMPB_DEPS_PREFIX/lib/pkgconfig:$(brew --prefix net-snmp)/lib/pkgconfig
```

`pkg_check_modules` caches its result: if you configured before installing
net-snmp, wipe the build directory before reconfiguring.

## Windows

Two supported toolchains:

- **MSVC (the toolchain the audit brought up and `tools/` scripts target):**
  install Visual Studio 2022 Build Tools with the `VCTools` workload and
  `Component.VC.CMake.Project`, Qt 6.12 LTS (MSVC edition), and vcpkg; then, from
  a VS command prompt:

  ```bat
  vcpkg install                 &rem OpenSSL, from the vcpkg.json manifest
  set OPENSSL_ROOT_DIR=<vcpkg>\installed\x64-windows
  set NETSNMP_WITH_SSL=1
  tools\netsnmp-build.cmd       &rem net-snmp from source, under c:\netsnmp
  cmake --preset windows-release -DNETSNMP_ROOT=c:/netsnmp -DCMAKE_PREFIX_PATH=C:/Qt/6.12.1/msvc2022_64
  cmake --build --preset windows-release
  ```
  Why the `tools/` step: net-snmp has shipped no official Windows binaries
  since 5.7.0 and has no vcpkg port. Since ADR 0010 it is the whole engine,
  so it is built WITH OpenSSL (USM crypto and TLS belong to it now) and as
  DLLs, so its CRT matches the process-wide one.
- **MSYS2 / MinGW-w64 (untested — the release pipeline and the verified
  toolchain are MSVC; treat this recipe as a starting point, not a
  supported path):**
  ```bash
  pacman -S mingw-w64-x86_64-{cmake,ninja,gcc,qt6-base,qt6-svg,openssl,pkgconf}
  cmake --preset windows-release
  ```

Deployment is handled by `qt_generate_deploy_app_script()` at install time for
the Qt DLLs and plugins; the install rules also copy the net-snmp and OpenSSL
runtime DLLs from their build prefixes (and the OpenSSL legacy provider, which
carries DES and RC4), so the MSI produces a self-contained install tree.

## Packaging

Three artefacts, one per platform. There is no `.deb`/`.rpm` target.

```bash
# Linux: install tree -> AppImage
cmake --install build/linux-release --prefix dist/AppDir/usr
packaging/linux/make-appimage.sh dist/AppDir dist

# macOS: install tree (macdeployqt runs during install) -> DMG
cpack --preset macos-dmg

# Windows: install tree -> MSI (needs the WiX toolset)
cpack --preset windows-msi
```

The AppImage is produced by `packaging/linux/make-appimage.sh` (linuxdeploy +
its Qt plugin + appimagetool) and is the supported Linux artefact. macOS
signing and notarization are separate steps documented in `docs/release.md`.
The MSI needs the WiX toolset at build time: `CPACK_WIX_ROOT` at a WiX 3.14
binaries layout (the `wix314-binaries.zip` asset, `candle.exe` at its root) or
WiX on `PATH`; only `cpack` fails without it, not configuration.

## Per-user files

Where a run writes depends on the platform, and `QT_QPA_PLATFORM=offscreen` does
not change it:

| | macOS | Windows | Linux |
|---|---|---|---|
| preferences | `~/Library/Preferences/org.snmpb.SnmpB.plist` | `HKCU\Software\SnmpB\SnmpB` | `~/.config/SnmpB/SnmpB.ini` |
| data | `~/Library/Application Support/SnmpB/` | `%APPDATA%\SnmpB\` | `~/.local/share/SnmpB/` |

To test a first start, remove both (`defaults delete org.snmpb.SnmpB` on macOS
— deleting the plist alone leaves `cfprefsd` serving cached values). A build
from before 2.0.0 may still have `~/.config/snmpb.sourceforge.net/`; it is
imported once and left in place.

## Tests

```bash
ctest --preset linux-release --output-on-failure
```

`QT_QPA_PLATFORM=offscreen` is set by the presets. The smoke test asserts, among
other things, that the **Qt SVG image-format plugin** is available — the MIB tree
icons are extension-less `QIcon(":/icon/...")` resources, so a missing plugin
makes every icon vanish without an error.

## Continuous integration

CI runs on every push to `main` and pull request. GitHub Actions
(`.github/workflows/ci.yml`) runs linux, linux-asan, windows, macos and
the static audits; the internal GitLab pipeline (`.gitlab-ci.yml`) keeps
the same gates except macOS. The release workflow
(`.github/workflows/release.yml`) runs on `v*` tags (and manual dispatch)
and opens a draft release.

| Job | Runner | What it proves |
|---|---|---|
| `linux` | `ubuntu:24.04` on k8s | `ci-linux` preset: Qt 6.12, warnings-as-errors, CTest, then `tools/keyboard-audit.py` under Xvfb |
| `linux-asan` | `ubuntu:24.04` on k8s | `ci-linux-asan` preset with `tests/lsan.supp` |
| `audits` | `python:3.12-slim` on k8s | `tools/manual-parity.py`, `tools/ts-audit.py`, `tools/audit-ui.py`, `reuse lint` |
| `windows` | a self-hosted Windows host tagged `windows` | `ci-windows` preset: MSVC, no install step (MSVC 2022, Qt 6.12.1, net-snmp under `C:\netsnmp` and OpenSSL from vcpkg are preinstalled), offscreen CTest |
| `macos` | GitHub-hosted macOS runner | `ci-macos` preset: warnings-as-errors, CTest |
GitHub holds a mirror of `main`. Its `.github/workflows/release.yml`
runs on `v*` tag pushes (and manual dispatch). It builds the three release
artefacts and the
corresponding-source archive from the selected commit and opens a draft
release:

* the **AppImage**, in a **Debian 12 container** — the oldest glibc the release
  supports — so the artifact's loader requirement is the release's floor and
  not whatever the build host had. Everything the binary links is built or
  installed in that container: net-snmp 5.9.5.2 from source via
  `tools/netsnmp-build.sh` (same version and Blumenthal AES support as the
  MSI and DMG), Qt 6.12 from the desktop archive via
  `tools/qt-archive-install.sh`
  (Debian 12's own Qt is 6.4; the archive build is a RHEL 9 binary whose glibc
  requirement is older than Debian 12's, so it links and runs there), and
  linuxdeploy, its Qt plugin and appimagetool at pinned, hash-checked tags.
  The job finishes by booting the artifact headless under Xvfb — `--version`,
  then a full start with `SNMPB_AUTO_QUIT_MS` — proving the bundle is
  self-contained (no host Qt, no host net-snmp) before it is uploaded;
* the **MSI** under MSVC 2022 with Qt 6.12, including the installed-tree
  OpenSSL legacy-provider probe that proves SNMPv3 DES works from an
  installed copy;
* the **DMG** on `macos-15` against Homebrew Qt — the one artefact no host in
  this setup can build otherwise;
* the **source archive** for the corresponding-source obligation.

Uploads are kept for one day and nothing is cached, so the repository's
Actions storage stays at a few megabytes between releases.

`tools/qt-archive-install.sh` is also the script to use on a machine that
needs Qt outside a package manager (the Windows hand-setup did the same
two steps by URL before it existed):

```bash
tools/qt-archive-install.sh \
  linux_x64/desktop/qt6_6121/qt6_6121/qt.qt6.6121.linux_gcc_64 \
  qtbase qtsvg icu --prefix /opt/qt-6.12.1
```

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| Tree icons missing | Qt SVG plugin not deployed (see `tests/unit/tst_smoke.cpp`) |
| `Could not find Qt6LinguistTools` | translations skipped; install `qt6-tools-dev` / Qt LinguistTools |
| MIBs not found at runtime | install rules put them in `share/snmpb/mibs` from `mibs/`; check `SNMPB_MIB_DIR`, and run `tree-mib-closure` to prove the tree is intact |
