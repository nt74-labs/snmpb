<!-- SPDX-FileCopyrightText: 2026 SnmpB contributors -->
<!-- SPDX-License-Identifier: GPL-2.0-or-later -->

# SnmpB protocol test agent container

A self-contained net-snmp 5.9.5.2 agent and trap/INFORM receiver for testing
SnmpB and other clients across the protocol matrix: v1/v2c, v3 USM with every
supported authentication/privacy pair, TCP, UDP, and SNMPv3 over TLS with TSM.

This is a lab tool. Its credentials and certificates are deliberately fixed
and public; never expose it outside a test network.


## Status in CI

Not a CI gate. The agent needs a running SNMP daemon and the CI containers
do not run one; the protocol tests that need a live agent run on the lab
host against this container. This is a deliberate decision, not a TODO.

## Build

```sh
podman build -t localhost/snmpb-test-agent:latest tools/test-agent
```

The image builds net-snmp 5.9.5.2 from source on Debian 12 with OpenSSL 3,
Blumenthal AES-192/256, TLSTCP/DTLSUDP and the USM+TSM security modules. The
distribution net-snmp package disables DES, so the source build is required
for the v3 DES rows.

## Run on stomcrdev02

```sh
mkdir -p /home/nito02/snmpb-test-agent/pki /home/nito02/snmpb-test-agent/state
podman rm -f snmpb-test-agent >/dev/null 2>&1 || true
podman run -d --name snmpb-test-agent \
    --security-opt label=disable \
    -p 1161:1161/udp -p 1161:1161/tcp \
    -p 1162:1162/udp \
    -p 1163:1163/tcp \
    -v /home/nito02/snmpb-test-agent/pki:/pki:Z \
    -v /home/nito02/snmpb-test-agent/state:/var/lib/net-snmp:Z \
    localhost/snmpb-test-agent:latest
```

First start creates the PKI in `/home/nito02/snmpb-test-agent/pki`:

- `ca.crt`: CA certificate clients trust
- `client.crt`, `client.key`: client certificate and key
- `client-bundle.pem`: client certificate and key in one file for SnmpB's
  `--tls-cert`

The state directory keeps the net-snmp engine ID and persistent data across
container restarts. Logs: `podman logs snmpb-test-agent`.

## Endpoints

| Port | Transport | Protocols |
|------|-----------|-----------|
| 1161 | UDP, TCP | v1/v2c, v3 USM |
| 1163 | TCP (TLS) | v3 TLS/TSM |
| 1162 | UDP | traps and INFORMs (v2c, v3 INFORM discovery) |

Host addresses from the lab: `10.20.39.109` (LAN) and `192.168.122.1`
(libvirt bridge). The server certificate SAN includes both plus
`stomcrdev02.svt.se`, `stomcrdev02` and `localhost`.

Host firewall: both the FedoraServer zone and the libvirt zone (the Windows
VM bridge, which has a default reject rule) have `1161/tcp`, `1161/udp`,
`1162/udp` and `1163/tcp` opened for this test agent:

```sh
sudo firewall-cmd --permanent --zone=FedoraServer \
    --add-port=1161/tcp --add-port=1161/udp --add-port=1162/udp --add-port=1163/tcp
sudo firewall-cmd --permanent --zone=libvirt \
    --add-port=1161/tcp --add-port=1161/udp --add-port=1162/udp --add-port=1163/tcp
sudo firewall-cmd --reload
```

On the Windows test VM, outbound traffic is allowed by default and the SnmpB MSI
installs an inbound allow rule for `snmpb.exe`; no manual Windows firewall
rule was needed. The container trap receiver runs with `-n` so it does not
block on reverse DNS before acknowledging an INFORM.

## Credentials

Communities: `public` read-only, `private` read-write.

V3 USM passphrases: authentication `authpass1`, privacy `privpass1`.

| User | Security level | Authentication | Privacy |
|------|----------------|----------------|---------|
| `u_noauth` | noAuthNoPriv | none | none |
| `u_md5_auth` | authNoPriv | MD5 | none |
| `u_sha1_auth` | authNoPriv | SHA-1 | none |
| `u_sha224_auth` | authNoPriv | SHA-224 | none |
| `u_sha256_auth` | authNoPriv | SHA-256 | none |
| `u_sha384_auth` | authNoPriv | SHA-384 | none |
| `u_sha512_auth` | authNoPriv | SHA-512 | none |
| `u_<auth>_des` | authPriv | MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512 | DES |
| `u_<auth>_aes128` | authPriv | same | AES-128 |
| `u_<auth>_aes192` | authPriv | same | AES-192 |
| `u_<auth>_aes256` | authPriv | same | AES-256 |

For example `u_sha256_aes256` uses SHA-256 authentication and AES-256
privacy, and `u_md5_des` uses MD5 and DES. Every USM user is read-write, so
SET tests work with the same credentials.

TLS/TSM: the client certificate maps to security name `snmpb-client`; the
server identity is `stomcrdev02.svt.se` (or `10.20.39.109`). The agent trusts
`ca.crt`, and `snmpb-client` has read-write access.

The container system objects start writable: `sysLocation.0`, `sysContact.0`
and `snmpEnableAuthenTraps.0` work with the write community/users and with TSM.

## Windows client examples

Copy `ca.crt` and `client-bundle.pem` from the lab's
`/home/nito02/snmpb-test-agent/pki` to the Windows VM.

```powershell
$exe = 'C:\Program Files\SnmpB\bin\snmpb.exe'
$hostip = '10.20.39.109'

# v2c over UDP
& $exe --cli get --host $hostip --port 1161 --version 2c --community public `
    --oid 1.3.6.1.2.1.1.1.0 --json

# v2c over TCP
& $exe --cli get --host $hostip --port 1161 --version 2c --transport tcp `
    --community public --oid 1.3.6.1.2.1.1.1.0 --json

# v3 USM authPriv, SHA-256 + AES-256, over UDP
& $exe --cli get --host $hostip --port 1161 --version 3 `
    --security-level priv --user u_sha256_aes256 `
    --auth sha256 --auth-pass authpass1 --priv aes256 --priv-pass privpass1 `
    --oid 1.3.6.1.2.1.1.1.0 --json

# v3 USM MD5 + DES
& $exe --cli get --host $hostip --port 1161 --version 3 `
    --security-level priv --user u_md5_des `
    --auth md5 --auth-pass authpass1 --priv des --priv-pass privpass1 `
    --oid 1.3.6.1.2.1.1.1.0 --json

# v3 TLS/TSM
& $exe --cli get --host $hostip --port 1163 --version 3 --transport tls `
    --tls-ca C:\Users\snmpbtest\snmpb-test-agent\ca.crt `
    --tls-cert C:\Users\snmpbtest\snmpb-test-agent\client-bundle.pem `
    --tls-security-name snmpb-client --tls-identity 10.20.39.109 `
    --oid 1.3.6.1.2.1.1.1.0 --json

# Write then read back a scalar (v2c and any v3 mode)
& $exe --cli set --host $hostip --port 1161 --version 2c --community private `
    --oid 1.3.6.1.2.1.1.6.0 --type string --value 'snmpb-test-agent' --json
& $exe --cli get --host $hostip --port 1161 --version 2c --community public `
    --oid 1.3.6.1.2.1.1.6.0 --json
```

GUI profile equivalents:

- v2c: Transport UDP or TCP, port 1161, community `public` (read) or
  `private` (write).
- v3 USM: user name from the table, authentication/privacy protocol, pass
  phrases, security level; port 1161 UDP or TCP.
- v3 TLS/TSM: Transport TLS, port 1163, CA file `ca.crt`, client certificate
  bundle `client-bundle.pem`, security name `snmpb-client`, expected identity
  `stomcrdev02.svt.se` (or `10.20.39.109`).

## Trap and INFORM examples

The receiver listens on UDP 1162. v2c traps and v3 INFORMs are accepted.

```powershell
# v2c trap (coldStart)
& $exe --cli trap --host 10.20.39.109 --port 1162 --community public `
    --oid 1.3.6.1.6.3.1.1.5.1 --varbind 1.3.6.1.2.1.1.5.0=s:snmpb-test-agent --json

# v3 INFORM with USM (coldStart)
& $exe --cli inform --host 10.20.39.109 --port 1162 --version 3 `
    --security-level priv --user u_sha256_aes128 `
    --auth sha256 --auth-pass authpass1 --priv aes128 --priv-pass privpass1 `
    --oid 1.3.6.1.6.3.1.1.5.1 --varbind 1.3.6.1.2.1.1.5.0=s:snmpb-test-agent --json
```

Watch `podman logs -f snmpb-test-agent` for the received notifications.

## Full Windows matrix

`windows-matrix.ps1` runs the complete protocol matrix against the agent:
v1/v2c UDP and TCP, v3 noAuthNoPriv, every authentication-only protocol, all 24
authPriv authentication/privacy combinations over UDP and TCP, TLS/TSM
GET/WALK/SET readback, and the v2c trap, v2c INFORM and v3 INFORM paths.

Copy the script to the Windows VM and run it against the lab address:

```powershell
Copy-Item <repo>\tools\test-agent\windows-matrix.ps1 C:\Users\snmpbtest\
powershell -NoProfile -ExecutionPolicy Bypass -File C:\Users\snmpbtest\windows-matrix.ps1
```

Optional parameters: `-HostAddress`, `-Port`, `-TlsPort`, `-TrapPort`,
`-CertDir`, `-Exe`. The default certificate directory is
`C:\Users\snmpbtest\snmpb-test-agent` with `ca.crt` and
`client-bundle.pem` copied from the lab's `/home/nito02/snmpb-test-agent/pki`.

## Quick self-test

From the lab host or inside the container with the image's `snmpget`:

```sh
snmpget -On -v2c -c public 10.20.39.109:1161 1.3.6.1.2.1.1.1.0
snmpget -On -v3 -l authPriv -u u_sha256_aes256 -a SHA-256 -A authpass1 \
    -x AES-256 -X privpass1 10.20.39.109:1161 1.3.6.1.2.1.1.1.0
snmpget -On -v3 -l authPriv -u u_md5_des -a MD5 -A authpass1 \
    -x DES -X privpass1 tcp:10.20.39.109:1161 1.3.6.1.2.1.1.1.0
```

Use the SnmpB CLI or GUI commands above for the TLS/TSM row.

## Stop and clean

```sh
podman stop snmpb-test-agent
podman rm snmpb-test-agent
```

The PKI and state directories are host-mounted and survive container
recreation; delete them only when a fresh engine ID or new certificates are
wanted.
