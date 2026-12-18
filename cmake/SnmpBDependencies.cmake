# SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Single place where third-party dependencies are discovered.
#
# Every dependency is normalised into a `SnmpB::` imported target so that
# app/ and tests/ never contain platform-specific discovery logic.  When a
# dependency changes (for example libsmi -> net-snmp in 2.0.0), only this file
# and the link line change.

include_guard(GLOBAL)

# `SNMPB_DEPS_PREFIX` (and Homebrew's keg prefix on macOS) are how BUILDING.md
# tells users to point the build at locally built dependencies. Qt's package
# configuration rewrites CMAKE_PREFIX_PATH while it is being found, so by the
# time we get here the value CMake started with may no longer be in the list --
# which used to make a fresh clone fail to find locally built dependencies
# unless each `_DIR` hint was passed by hand. Re-declare them here, once,
# before anything is looked up.
if(DEFINED ENV{SNMPB_DEPS_PREFIX} AND NOT "$ENV{SNMPB_DEPS_PREFIX}" STREQUAL "")
    list(APPEND CMAKE_PREFIX_PATH "$ENV{SNMPB_DEPS_PREFIX}")
endif()
if(APPLE AND DEFINED ENV{HOMEBREW_PREFIX}
        AND NOT "$ENV{HOMEBREW_PREFIX}" STREQUAL "")
    list(APPEND CMAKE_PREFIX_PATH "$ENV{HOMEBREW_PREFIX}")
endif()
list(REMOVE_DUPLICATES CMAKE_PREFIX_PATH)

include(FindPkgConfig)

# ---------------------------------------------------------------------------
# OpenSSL -- USM authentication and privacy (and TLS), net-snmp's only
# crypto backend.
# ---------------------------------------------------------------------------
find_package(OpenSSL 3.0 REQUIRED)
message(STATUS "OpenSSL .................... ${OPENSSL_VERSION}")

# ---------------------------------------------------------------------------
# snmp++, the former SNMP protocol engine, was removed in ADR 0010 (stage
# 6b): net-snmp is the single engine, both for the MIB compiler and the
# wire. Its build tooling, patches and license rows went with it.
# ---------------------------------------------------------------------------

# ---------------------------------------------------------------------------
# net-snmp -- the MIB compiler.
#
# net-snmp replaced the vendored, unmaintained libsmi in 2.0.0; see
# docs/adr/0001-net-snmp-mib-backend.md.  There is no fallback and no option to
# disable it: without a MIB compiler SnmpB cannot resolve a single OID, so a
# missing net-snmp is a configuration error rather than a degraded build.
#
# The library is also used for value rendering (sprint_realloc_*), so it is a
# hard link dependency of the application, not just of the MIB subsystem.
#
# Discovery is in cmake/FindNetSNMP.cmake: pkg-config on the Unixes (the
# historical path, unchanged), an installed config package or a manual
# NETSNMP_ROOT search on Windows, where there is no pkg-config and upstream
# has shipped no binaries since 5.7.0 -- tools/netsnmp-build.cmd builds and
# installs the win32 tree locally. The result is always the SnmpB::netsnmp
# target.
# ---------------------------------------------------------------------------
list(APPEND CMAKE_MODULE_PATH "${PROJECT_SOURCE_DIR}/cmake")
find_package(NetSNMP 5.9 REQUIRED)

message(STATUS "net-snmp ................... ${NETSNMP_VERSION} (${_snmpb_netsnmp_kind})")

# ---------------------------------------------------------------------------
# Aggregate target: everything the application links.
# ---------------------------------------------------------------------------
add_library(SnmpB::deps INTERFACE IMPORTED)
set_target_properties(SnmpB::deps PROPERTIES INTERFACE_LINK_LIBRARIES
    "SnmpB::netsnmp;OpenSSL::SSL;OpenSSL::Crypto")
