# SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Single place where third-party dependencies are discovered.
#
# Every dependency is normalised into a `SnmpB::` imported target so that
# app/ and tests/ never contain platform-specific discovery logic.  When a
# dependency changes (for example libsmi -> net-snmp in M2), only this file
# and the link line change.

include_guard(GLOBAL)

include(FindPkgConfig)
include(CheckIncludeFileCXX)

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

# snmp++ 4.x defaults to a poll() event loop.  SnmpB integrates the notify
# socket into its own Qt event loop, so both the library and the application
# must agree on the select() implementation.  Keeping the definition on the
# interface target guarantees the two cannot drift apart.
option(SNMPB_SNMPPP_SELECT_LOOP
    "Build against the snmp++ select() event loop (SNMP_PP_NO_POLL_SYSCALL)" ON)
if(SNMPB_SNMPPP_SELECT_LOOP)
    set_property(TARGET SnmpB::snmp++ APPEND PROPERTY
        INTERFACE_COMPILE_DEFINITIONS SNMP_PP_NO_POLL_SYSCALL)
endif()

message(STATUS "snmp++ ..................... ${snmp++_VERSION} (${_snmpb_snmpxx_kind}, OpenSSL backend)")

# ---------------------------------------------------------------------------
# libsmi -- MIB compiler.
#
# DEPRECATED.  Removed in favour of net-snmp's MIB API; see
# docs/adr/0001-net-snmp-mib-backend.md.  The option exists for exactly one
# release so that the NetSnmpBackend can be validated against the old one.
# ---------------------------------------------------------------------------
option(SNMPB_WITH_LIBSMI "Build the legacy libsmi MIB backend" ON)
if(SNMPB_WITH_LIBSMI)
    pkg_check_modules(LIBSMI QUIET IMPORTED_TARGET "libsmi>=0.5.0")
    if(LIBSMI_FOUND)
        add_library(SnmpB::libsmi INTERFACE IMPORTED)
        set_target_properties(SnmpB::libsmi PROPERTIES
            INTERFACE_LINK_LIBRARIES PkgConfig::LIBSMI)
        set(_snmpb_libsmi_desc "libsmi ${LIBSMI_VERSION} (pkg-config)")
    else()
        # Fallback for toolchains without pkg-config (MinGW cross builds).
        find_path(LIBSMI_INCLUDE_DIR smi.h)
        find_library(LIBSMI_LIBRARY NAMES smi libsmi)
        if(NOT LIBSMI_INCLUDE_DIR OR NOT LIBSMI_LIBRARY)
            message(FATAL_ERROR
                "libsmi >= 0.5.0 not found. Install it, or build with "
                "-DSNMPB_WITH_LIBSMI=OFF once the net-snmp backend is complete.")
        endif()
        add_library(SnmpB::libsmi UNKNOWN IMPORTED)
        set_target_properties(SnmpB::libsmi PROPERTIES
            IMPORTED_LOCATION "${LIBSMI_LIBRARY}"
            INTERFACE_INCLUDE_DIRECTORIES "${LIBSMI_INCLUDE_DIR}")
        set(_snmpb_libsmi_desc "libsmi (find_path/find_library)")
    endif()
    message(STATUS "libsmi ..................... ${_snmpb_libsmi_desc} [deprecated]")
else()
    message(STATUS "libsmi ..................... disabled")
endif()

# ---------------------------------------------------------------------------
# net-snmp -- MIB API (replacement for libsmi) and, later, an alternative
# transport.  Wired in M2; kept here so the dependency list stays honest.
# ---------------------------------------------------------------------------
option(SNMPB_WITH_NETSNMP "Build the net-snmp MIB backend" ON)
if(SNMPB_WITH_NETSNMP)
    pkg_check_modules(NETSNMP QUIET IMPORTED_TARGET "netsnmp>=5.9")
    if(NETSNMP_FOUND)
        add_library(SnmpB::netsnmp INTERFACE IMPORTED)
        set_target_properties(SnmpB::netsnmp PROPERTIES
            INTERFACE_LINK_LIBRARIES PkgConfig::NETSNMP)
        message(STATUS "net-snmp ................... ${NETSNMP_VERSION} (pkg-config)")
    else()
        message(FATAL_ERROR "net-snmp >= 5.9 not found (Debian: libsnmp-dev)")
    endif()
endif()

# ---------------------------------------------------------------------------
# Aggregate target: everything the application links.
# ---------------------------------------------------------------------------
add_library(SnmpB::deps INTERFACE IMPORTED)
set_target_properties(SnmpB::deps PROPERTIES INTERFACE_LINK_LIBRARIES
    "SnmpB::snmp++;OpenSSL::SSL;OpenSSL::Crypto")
if(TARGET SnmpB::libsmi)
    set_property(TARGET SnmpB::deps APPEND PROPERTY
        INTERFACE_LINK_LIBRARIES SnmpB::libsmi)
endif()
if(TARGET SnmpB::netsnmp)
    set_property(TARGET SnmpB::deps APPEND PROPERTY
        INTERFACE_LINK_LIBRARIES SnmpB::netsnmp)
endif()
