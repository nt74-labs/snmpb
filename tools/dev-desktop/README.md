<!-- SPDX-FileCopyrightText: 2026 SnmpB contributors -->
<!-- SPDX-License-Identifier: GPL-2.0-or-later -->

# SnmpB development desktop container

Ubuntu 24.04 with a lightweight XFCE4 desktop served over VNC and noVNC,
carrying the exact toolchain SnmpB builds against: Qt 6.12.1 from the
official SDK archives, a net-snmp 5.9.5.2 development tree, gdb and
valgrind for debugging, the distro snmp CLI tools for poking at test
agents, and python3 for the repository's audit scripts. The source tree
is mounted at runtime, never baked in.

This is a lab tool: the VNC password is deliberately trivial. Do not
expose it outside a trusted network.

## Build (from the repository root)

```sh
podman build -t localhost/snmpb-dev:latest -f tools/dev-desktop/Containerfile .
```

## Run on stomcrdev02

```sh
mkdir -p /home/nito02/snmpb-dev/src
# Copy or extract a source tree into /home/nito02/snmpb-dev/src first.
podman rm -f snmpb-dev >/dev/null 2>&1 || true
podman run -d --name snmpb-dev \
    --security-opt label=disable \
    -p 6091:6080 \
    -v /home/nito02/snmpb-dev/src:/src:Z \
    localhost/snmpb-dev:latest
```

Then open `http://stomcrdev02:6091/vnc.html` (password from `VNC_PW`,
default `snmpb`).

A thrown-away shell in the same image, with no desktop:

```sh
podman run --rm -it \
    -v /home/nito02/snmpb-dev/src:/src:Z \
    --entrypoint bash \
    localhost/snmpb-dev:latest
```

## Use

Inside the desktop (or the shell), from `/src`:

```sh
cmake --preset ci-linux-asan      # or the release/debug preset
cmake --build --preset ci-linux-asan --parallel "$(nproc)"
ctest --preset ci-linux-asan --output-on-failure
```

The build presets pick up Qt from `/opt/qt-6.12.1` and net-snmp from
`/opt/snmpb-deps` through `CMakePresets.json`; both are already on the
image's environment. The GUI binary is `build/ci-linux-asan/app/snmpb`.

To test against the protocol agent, run the
[protocol test agent](../test-agent/README.md) container and point SnmpB
at the host's mapped port. From inside this container the agent answers
at `host.containers.internal:1161` (v1/v2c/v3 over UDP) and
`tcp:host.containers.internal:1161`. The snmp CLI tools shipped in this
image reach it the same way; Ubuntu ships no IETF MIB files, so use
numeric OIDs:

```sh
snmpget -v2c -c public -On udp:host.containers.internal:1161 .1.3.6.1.2.1.1.1.0
snmpget -v3 -u u_md5_aes128 -a MD5 -A authpass1 -x AES -X privpass1 -l authPriv \
    -On udp:host.containers.internal:1161 .1.3.6.1.2.1.1.3.0
```

## Layout

| Path | Contents |
|------|----------|
| `/opt/qt-6.12.1` | Qt 6.12.1 desktop release |
| `/opt/snmpb-deps` | net-snmp 5.9.5.2 headers and libraries |
| `/usr/local/share/snmpb` | the repository install scripts, for reference |
| `/src` | the mounted source tree (yours, outside the image) |
