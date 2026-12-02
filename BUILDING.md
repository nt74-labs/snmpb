# Building SnmpB

Everything is driven by CMake presets. There are no required `-D` flags.

```
cmake --preset <preset>        # configure
cmake --build --preset <preset>
ctest --preset <preset>        # unit tests
cmake --install build/<preset> --prefix <dir>
```

Available presets: `linux-debug`, `linux-release`, `macos-debug`,
`macos-release`, `windows-release`, `ci-linux`, `ci-macos`, `ci-linux-asan`.
`cmake --list-presets` shows the ones valid on your host.

## Toolchain baseline

| Component | Minimum | Notes |
|---|---|---|
| CMake | 3.21 | presets v6 need 3.25 to *use* them; 3.21 to build |
| C++ | 17 | |
| Qt | 6.8 | Widgets + Svg; LinguistTools optional (translations) |
| OpenSSL | 3.0 | SNMPv3 USM crypto |
| snmp++ | 4.0 | built with OpenSSL, `SNMP_PP_NO_POLL_SYSCALL` |
| net-snmp | 5.9 | MIB compiler and value renderer (ADR 0001); headers and libs |
| libsecret-1 (Linux, optional) | 0.20 | the Secret Service client behind the credential files; without it they fall back to plaintext, owner-only |

SnmpB has no vendored copies of these libraries. If a dependency is not in a
system location, point CMake at a prefix.

## Dependency prefix variables

The presets honour two environment variables, so no machine-specific paths are
committed:

| Variable | Meaning |
|---|---|
| `SNMPB_DEPS_PREFIX` | prefix containing `snmp++` |
| `HOMEBREW_PREFIX` | macOS only; defaults to `/opt/homebrew` |

```bash
export SNMPB_DEPS_PREFIX=$HOME/snmpb-deps
```

If `snmp++` lives in a different prefix than the rest, pass it explicitly:

```bash
cmake --preset macos-release -Dsnmp++_DIR=$HOME/snmpb-deps-4/lib/cmake/snmp++
```

## Debian / Ubuntu

```bash
sudo apt install build-essential cmake ninja-build pkg-config \
                 qt6-base-dev qt6-svg-dev qt6-tools-dev \
                 libssl-dev zlib1g-dev libsnmp-dev git
```

`libsnmp-dev` provides the net-snmp MIB compiler; `pkg-config` finds it with no
extra configuration. `snmp++` comes from source in `$SNMPB_DEPS_PREFIX`.

net-snmp is required, not optional: without a MIB compiler SnmpB cannot resolve
an OID, so configuration fails rather than producing a degraded build. There is
no `SNMPB_WITH_LIBSMI` switch and no patch set: the vendored libsmi copy and the
patches that used to live in `patches/` were removed in 2.0.0 (ADR 0001).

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

`snmp++` 4.0.2 is built from the pinned tarball with the patches in
`patches/snmp++/` (use `tools/snmppp-build.sh`) and installed into
`$SNMPB_DEPS_PREFIX`.

## Windows

Two supported toolchains:

- **MSVC (the toolchain the audit brought up and `tools/` scripts target):**
  install Visual Studio 2022 Build Tools with the `VCTools` workload and
  `Component.VC.CMake.Project`, Qt 6.8+ (MSVC edition), and vcpkg; then, from
  a VS command prompt:

  ```bat
  vcpkg install                 &rem OpenSSL, from the vcpkg.json manifest
  set OPENSSL_ROOT_DIR=<vcpkg>\installed\x64-windows
  tools\netsnmp-build.cmd       &rem net-snmp from source, under c:\netsnmp
  tools\snmppp-build.cmd        &rem snmp++ 4.0.2 from the pinned tarball
  cmake --preset windows-release -DNETSNMP_ROOT=c:/netsnmp -DCMAKE_PREFIX_PATH=c:/snmpb-deps;C:/Qt/6.12.1/msvc2022_64
  cmake --build --preset windows-release
  ```
  Why the two `tools/` steps: net-snmp has shipped no official Windows
  binaries since 5.7.0 and has no vcpkg port, and snmp++ is built from the
  same SHA-pinned tarball with the same patches as the Unix builds — so
  Windows links the same code the lab tests. net-snmp is built without
  OpenSSL on purpose (snmpb uses it as the MIB compiler; USM crypto belongs
  to snmp++) and as DLLs, so its CRT matches the process-wide one.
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
from before 2.0.1 may still have `~/.config/snmpb.sourceforge.net/`; it is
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

`.github/workflows/ci.yml` runs the presets on every push to `main`:

| Job | Runner | What it proves |
|---|---|---|
| `linux` | ubuntu-24.04 | `ci-linux` preset: Qt 6.12, warnings-as-errors, CTest, then `tools/keyboard-audit.py` under Xvfb |
| `linux-asan` | ubuntu-24.04 | `ci-linux-asan` preset with `tests/lsan.supp` |
| `macos` | macos-latest | `ci-macos` preset against Homebrew Qt |
| `windows` | windows-2022 | `windows-release` preset: MSVC, net-snmp + snmp++ built by the `tools/*.cmd` scripts, offscreen CTest |
| `audit-ui` | ubuntu-24.04 | `tools/audit-ui.py`, static |

`.github/workflows/appimage.yml` builds `SnmpB-<version>-<arch>.AppImage` and
uploads it. The job runs in a **Debian 12 container** — the oldest glibc the
release supports — so the artifact's loader requirement is the release's floor
and not whatever the build host had. Everything the binary links is built or
installed in that container:

* net-snmp from Debian 12 apt (5.9.3, meets the floor);
* snmp++ from the pinned tarball (`tools/snmppp-build.sh`);
* Qt 6.12 from the desktop archive, installed by `tools/qt-archive-install.sh`
  (Debian 12's own Qt is 6.4; the archive build is a RHEL 9 binary whose glibc
  requirement is older than Debian 12's, so it links and runs there);
* linuxdeploy, its Qt plugin and appimagetool at the release tags pinned in
  the workflow.

The job finishes by booting the artifact headless under Xvfb — `--version`,
then a full start with `SNMPB_AUTO_QUIT_MS` — proving the bundle is
self-contained (no host Qt, no host net-snmp) before it is uploaded.

`tools/qt-archive-install.sh` is also the script to use on a machine that
needs Qt 6.8+ outside a package manager (the Windows hand-setup did the same
two steps by URL before it existed):

```bash
tools/qt-archive-install.sh \
  linux_x64/desktop/qt6_6121/qt6_6121/qt.qt6.6121.linux_gcc_64 \
  qtbase qtsvg icu --prefix /opt/qt-6.12.1
```

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `snmp++ ... exports no linkable target` | snmp++ built without CMake package export (use 4.0.1+) |
| Link errors on `receive_snmp_response` | app and library disagree on `SNMP_PP_NO_POLL_SYSCALL`; rebuild snmp++ with it |
| Tree icons missing | Qt SVG plugin not deployed (see `tests/unit/tst_smoke.cpp`) |
| `Could not find Qt6LinguistTools` | translations skipped; install `qt6-tools-dev` / Qt LinguistTools |
| MIBs not found at runtime | install rules put them in `share/snmpb/mibs` from `mibs/`; check `SNMPB_MIB_DIR`, and run `tree-mib-closure` to prove the tree is intact |
