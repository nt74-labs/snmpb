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
# which used to make a fresh clone fail to find snmp++ unless `snmp++_DIR` was
# passed by hand. Re-declare them here, once, before anything is looked up.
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
# OpenSSL -- SNMPv3 USM authentication and privacy, through snmp++.
# snmp++ 4.x dropped libtomcrypt/libdes; OpenSSL is the only crypto backend.
# ---------------------------------------------------------------------------
find_package(OpenSSL 3.0 REQUIRED)
message(STATUS "OpenSSL .................... ${OPENSSL_VERSION}")

# ---------------------------------------------------------------------------
# snmp++ -- SNMP protocol engine, message processing and USM.
# Prefer the static library: fewer runtime objects to deploy per OS.
# ---------------------------------------------------------------------------
find_package(snmp++ 4.0 CONFIG REQUIRED)

add_library(SnmpB::snmp++ INTERFACE IMPORTED)
if(TARGET snmp++::snmp++_static)
    set_target_properties(SnmpB::snmp++ PROPERTIES
        INTERFACE_LINK_LIBRARIES snmp++::snmp++_static)
    set(_snmpb_snmpxx_kind "static")
elseif(TARGET snmp++::snmp++shared)
    set_target_properties(SnmpB::snmp++ PROPERTIES
        INTERFACE_LINK_LIBRARIES snmp++::snmp++shared)
    set(_snmpb_snmpxx_kind "shared")
elseif(TARGET snmp++::snmp++)
    set_target_properties(SnmpB::snmp++ PROPERTIES
        INTERFACE_LINK_LIBRARIES snmp++::snmp++)
    set(_snmpb_snmpxx_kind "shared")
else()
    message(FATAL_ERROR
        "snmp++ ${snmp++_VERSION} found, but it exports no linkable target. "
        "Expected snmp++::snmp++_static or snmp++::snmp++.")
endif()

# snmp++ 4.x defaults to a poll() event loop.  SnmpB only pumps async request
# responses through SNMPProcessPendingEvents() (notifications have their own
# sockets, see app/trapreceiver.cpp); either loop works, but the library and
# everything that links it must be built the same way, because the define
# changes the CEvents/EventListHolder interface.  Keeping it on the interface
# target is what guarantees they cannot drift apart.
option(SNMPB_SNMPPP_SELECT_LOOP
    "Build against the snmp++ select() event loop (SNMP_PP_NO_POLL_SYSCALL)" ON)
if(SNMPB_SNMPPP_SELECT_LOOP)
    set_property(TARGET SnmpB::snmp++ APPEND PROPERTY
        INTERFACE_COMPILE_DEFINITIONS SNMP_PP_NO_POLL_SYSCALL)
endif()

message(STATUS "snmp++ ..................... ${snmp++_VERSION} (${_snmpb_snmpxx_kind}, OpenSSL backend)")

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
# ---------------------------------------------------------------------------
pkg_check_modules(NETSNMP QUIET IMPORTED_TARGET "netsnmp>=5.9")
if(NOT NETSNMP_FOUND)
    message(FATAL_ERROR
        "net-snmp >= 5.9 not found through pkg-config.\n"
        "  Debian/Ubuntu: sudo apt install libsnmp-dev\n"
        "  Fedora/RHEL:   sudo dnf install net-snmp-devel\n"
        "  macOS:         brew install net-snmp   (keg-only: also add\n"
        "                 $(brew --prefix net-snmp)/lib/pkgconfig to PKG_CONFIG_PATH)")
endif()

add_library(SnmpB::netsnmp INTERFACE IMPORTED)
set_target_properties(SnmpB::netsnmp PROPERTIES
    INTERFACE_LINK_LIBRARIES PkgConfig::NETSNMP)

message(STATUS "net-snmp ................... ${NETSNMP_VERSION} (pkg-config)")

# ---------------------------------------------------------------------------
# Aggregate target: everything the application links.
# ---------------------------------------------------------------------------
add_library(SnmpB::deps INTERFACE IMPORTED)
set_target_properties(SnmpB::deps PROPERTIES INTERFACE_LINK_LIBRARIES
    "SnmpB::snmp++;SnmpB::netsnmp;OpenSSL::SSL;OpenSSL::Crypto")
