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
| net-snmp | 5.9 | MIB compiler (default backend, ADR 0001); headers and libs |
| libsmi | 0.5.0 | optional, legacy comparison backend only (`SNMPB_WITH_LIBSMI`) |

SnmpB has no vendored copies of these libraries. If a dependency is not in a
system location, point CMake at a prefix.

## Dependency prefix variables

The presets honour two environment variables, so no machine-specific paths are
committed:

| Variable | Meaning |
|---|---|
| `SNMPB_DEPS_PREFIX` | prefix containing `snmp++` (and `libsmi`, if that backend is enabled) |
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

The legacy libsmi backend is off by default in the presets for new work; if you
enable it, libsmi 0.5.0 still has to be built from source with `-std=gnu89` for
its K&R sources. No patch set is carried any more — the patches that used to
live in `patches/` are upstream.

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

`snmp++` 4.0.2 is built from unpatched upstream source and installed into
`$SNMPB_DEPS_PREFIX`.

## Windows

Two supported toolchains:

- **MSYS2 / MinGW-w64 (recommended, matches the shipped build):**
  ```bash
  pacman -S mingw-w64-x86_64-{cmake,ninja,gcc,qt6-base,qt6-svg,openssl,pkgconf}
  cmake --preset windows-release
  ```
- **MSVC:** install Qt 6.8+ with `vcpkg`-provided OpenSSL, then use
  `-G "Visual Studio 17 2022"` in a custom preset.

Deployment is handled by `qt_generate_deploy_app_script()` at install time; no
manual `windeployqt` invocation is required.

## Packaging

```bash
cpack --preset <preset>        # deb/rpm/txz on Linux, dmg on macOS, nsis on Windows
```

The AppImage is produced by `packaging/linux/` (linuxdeploy + Qt plugin) and is
the supported Linux artefact. macOS signing and notarization are separate steps
documented in `docs/release.md`.

## Tests

```bash
ctest --preset linux-release --output-on-failure
```

`QT_QPA_PLATFORM=offscreen` is set by the presets. The smoke test asserts, among
other things, that the **Qt SVG image-format plugin** is available — the MIB tree
icons are extension-less `QIcon(":/icon/...")` resources, so a missing plugin
makes every icon vanish without an error.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `snmp++ ... exports no linkable target` | snmp++ built without CMake package export (use 4.0.1+) |
| Link errors on `receive_snmp_response` | app and library disagree on `SNMP_PP_NO_POLL_SYSCALL`; rebuild snmp++ with it |
| Tree icons missing | Qt SVG plugin not deployed (see `tests/unit/tst_smoke.cpp`) |
| `Could not find Qt6LinguistTools` | translations skipped; install `qt6-tools-dev` / Qt LinguistTools |
| MIBs not found at runtime | install rules put them in `share/snmpb/mibs` from `mibs/`; check `SNMPB_MIB_DIR`, and run `tree-mib-closure` to prove the tree is intact |
