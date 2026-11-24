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

Three functions SnmpB's MIB backend calls are declared in the public headers
without the `NETSNMP_IMPORT` macro — `netsnmp_init_mib_internals` and
`which_module` in `library/parse.h`, `snprint_octet_string` in
`library/mib.h`. On Unix this is invisible (every symbol is exported by
default), but the win32 DLL exports only what the macro marks, so the first
MSVC link of SnmpB failed with `LNK2019` on all three (measured 2026-11-24
against the 5.9.5.2 win32 build, VS 2022). The neighbours in the very same
header blocks (`module_name`, `print_subtree`, `snprint_description`) carry
the macro, so this closes an upstream inconsistency rather than adding
anything new. The patch adds the three missing macros in the header's own
two-line style.
