# net-snmp patches

net-snmp is linked as upstream, not forked. On Unix the distribution package
is used as-is (pkg-config; `tools/` builds nothing). These patches exist for
the Windows build only, where upstream ships no binaries since 5.7.0 and
`tools/netsnmp-build.cmd` compiles the win32 tree from the same release
tarball the lab tests against.

Apply order is the file-name order; all are `-p1` against the extracted
`net-snmp-<version>/` tree. `tools/netsnmp-build.cmd` applies everything
here before configuring. Each one is an upstream candidate.

## 0001-win32-missing-exports.patch (5.9.5.2)

Four functions SnmpB's MIB backend calls are declared in the public headers
without the `NETSNMP_IMPORT` macro — `netsnmp_init_mib_internals`,
`which_module` and `get_mib_parse_error_count` in `library/parse.h`,
`snprint_octet_string` in `library/mib.h`. On Unix this is invisible (every
symbol is exported by default), but the win32 DLL exports only what the macro
marks. The first MSVC link failed with `LNK2019` on the first three (measured
2026-11-24 against the 5.9.5.2 win32 build, VS 2022). The neighbours in the
very same header blocks (`module_name`, `print_subtree`, `snprint_description`)
carry the macro, so this closes an upstream inconsistency rather than adding
anything new. The patch adds the missing macros in the header's own two-line
style. `get_mib_parse_error_count` joined the list 2026-12-04: the fix-1
diagnostics commit started calling it, and its MSVC link failed the same way.

## 0002-win32-tsm-registration.patch (5.9.5.2)

The win32 source tree wires the USM security model into the library's
registration list (`init_usm()`/`shutdown_usm()` in
`win32/snmpsm_init.h`/`snmpsm_shutdown.h`) but not the TSM (RFC 5591), so a
TLS transport build links — the model exists — while `snmp_sess_open` with a
`.tls` transport fails at session setup: no handler is registered for the
security model. The patch adds `init_tsm()`/`shutdown_tsm()` beside the USM
calls in the same two include files, mirroring what the Unix build gets from
its configure-driven registration list. It is applied by
`tools/netsnmp-build.cmd` only under `NETSNMP_WITH_SSL=1` (added 2026-12-05
with that opt-in), so the plain win32 build keeps upstream behavior.


## 0003-win32-cert-store-exports.patch (5.9.5.2)

`netsnmp_certs_init`, `netsnmp_certs_shutdown` and `netsnmp_certs_load` are
declared in `library/cert_util.h` without the `NETSNMP_IMPORT` macro. Unix
exports them by default, but the win32 DLL exports only what the macro marks,
so MSVC failed to link `snmpb_tlsclient` with LNK2019 (measured 2026-12-18
against the 5.9.5.2 win32 build). The patch adds the macro to those three
declarations, matching the neighbours in the same header block. The TLS
client calls them to rescan the certificate directory after staging a
profile's verified material.
