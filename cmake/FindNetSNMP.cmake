# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# FindNetSNMP.cmake -- discover net-snmp on every platform SnmpB builds on.
#
# The Unix builds always had pkg-config; Windows never does (there is no
# pkg-config in an MSVC toolchain), and upstream ships no Windows binaries
# since 5.7.0, so on Windows the library comes from a local build of the
# win32/ tree (tools/netsnmp-build.cmd) that installs headers, an import
# library and the DLLs under one prefix. This module tries, in order:
#
#   1. an installed CMake config package, if some distribution ships one;
#   2. pkg-config, the Unix path and the one the project used exclusively
#      before (behaviour on Linux and macOS is unchanged);
#   3. a manual search of NETSNMP_ROOT (or a standard install prefix) for
#      <prefix>/include/net-snmp/net-snmp-config.h and the netsnmp library.
#
# In every case the result is normalized to the SnmpB::netsnmp imported
# target with the include directory on its interface, so no caller can tell
# which path found it. A version below 5.9 fails the same way the
# pkg-config gate did.
#
# Cache variables the manual path honors:
#   NETSNMP_ROOT   -- install prefix of a win32 build (c:/netsnmp by default)

include_guard(GLOBAL)

# ---------------------------------------------------------------------------
# 1. CMake config package (some distributions and future upstreams ship one)
# ---------------------------------------------------------------------------
find_package(net-snmp QUIET CONFIG)
if(TARGET netsnmp)
    # Some config packages define an unnamespaced alias target.
    if(NOT TARGET SnmpB::netsnmp)
        add_library(SnmpB::netsnmp ALIAS netsnmp)
    endif()
    set(NETSNMP_FOUND TRUE)
    set(NETSNMP_VERSION "${net-snmp_VERSION}")
    set(NetSNMP_VERSION "${NETSNMP_VERSION}")
    set(_snmpb_netsnmp_kind "config")
    return()
elseif(TARGET net-snmp::netsnmp)
    if(NOT TARGET SnmpB::netsnmp)
        add_library(SnmpB::netsnmp ALIAS net-snmp::netsnmp)
    endif()
    set(NETSNMP_FOUND TRUE)
    set(NETSNMP_VERSION "${net-snmp_VERSION}")
    set(NetSNMP_VERSION "${NETSNMP_VERSION}")
    set(_snmpb_netsnmp_kind "config")
    return()
endif()

# ---------------------------------------------------------------------------
# 2. pkg-config (Linux, macOS -- the pre-existing discovery path)
# ---------------------------------------------------------------------------
# FindPkgConfig runs its own find_package_handle_standard_args, which emits a
# dev warning when included from another find module; the name mismatch is
# cosmetic and FindPkgConfig is documented to be included this way.
set(NetSNMP_SAVED_WARN_DEV "${CMAKE_WARN_DEV}")
set(CMAKE_WARN_DEV OFF)
include(FindPkgConfig)
set(CMAKE_WARN_DEV "${NetSNMP_SAVED_WARN_DEV}")
pkg_check_modules(NETSNMP QUIET IMPORTED_TARGET "netsnmp>=5.9")
if(TARGET PkgConfig::NETSNMP)
    if(NOT TARGET SnmpB::netsnmp)
        add_library(SnmpB::netsnmp ALIAS PkgConfig::NETSNMP)
    endif()
    set(NETSNMP_FOUND TRUE)
    set(NetSNMP_VERSION "${NETSNMP_VERSION}")
    set(_snmpb_netsnmp_kind "pkg-config")
    return()
endif()

# ---------------------------------------------------------------------------
# 3. Manual search -- the Windows win32-build layout, and any prefix that
#    happens to hold the headers and library without pkg-config.
# ---------------------------------------------------------------------------
# The win32 build (tools/netsnmp-build.cmd) installs to c:/netsnmp on every
# Windows machine, so that is the default this module documents and relies on:
# no standard CMake system prefix contains net-snmp, which is why a fresh
# checkout on Windows found nothing without an explicit -DNETSNMP_ROOT.
if(WIN32 AND NOT NETSNMP_ROOT)
    set(NETSNMP_ROOT "c:/netsnmp")
endif()
set(NETSNMP_ROOT "${NETSNMP_ROOT}" CACHE PATH
    "Install prefix of a net-snmp build (headers under include/, library under lib/)")

find_path(NETSNMP_INCLUDE_DIR
    NAMES net-snmp/net-snmp-config.h
    HINTS "${NETSNMP_ROOT}"
    PATH_SUFFIXES include)
find_library(NETSNMP_LIBRARY
    NAMES netsnmp libsnmp
    HINTS "${NETSNMP_ROOT}"
    PATH_SUFFIXES lib)

if(NETSNMP_INCLUDE_DIR AND NETSNMP_LIBRARY)
    # Version gate: the generated net-snmp-config.h carries
    #   #define PACKAGE_VERSION "5.9.5.2"
    # on every platform (the win32 build writes it there; so does configure).
    # Parse it and refuse anything below the pkg-config gate's minimum.
    set(_snmpb_netsnmp_version_header
        "${NETSNMP_INCLUDE_DIR}/net-snmp/net-snmp-config.h")
    if(EXISTS "${_snmpb_netsnmp_version_header}")
        file(STRINGS "${_snmpb_netsnmp_version_header}" _snmpb_netsnmp_version_line
             REGEX "^[ \t]*#define[ \t]+PACKAGE_VERSION[ \t]+\"[^\"]+\"")
        string(REGEX REPLACE
            ".*PACKAGE_VERSION[ \t]+\"([0-9]+\\.[0-9]+).*" "\\1"
            _snmpb_netsnmp_version "${_snmpb_netsnmp_version_line}")
        if("${_snmpb_netsnmp_version}" VERSION_LESS "5.9")
            message(FATAL_ERROR
                "net-snmp ${_snmpb_netsnmp_version} found in ${NETSNMP_INCLUDE_DIR}, "
                "but SnmpB requires >= 5.9. Point NETSNMP_ROOT at a current build.")
        endif()
        set(NETSNMP_VERSION "${_snmpb_netsnmp_version}")
    else()
        # Without the generated config header this is not a complete
        # development install (the Unix installs carry it in the -dev
        # package, the win32 build installs it with install_devel).
        message(FATAL_ERROR
            "net-snmp headers found in ${NETSNMP_INCLUDE_DIR} but "
            "net-snmp/net-snmp-config.h is missing -- this is not a complete "
            "development install. Point NETSNMP_ROOT at a full build "
            "(on Windows: tools/netsnmp-build.cmd installs one under "
            "c:/netsnmp).")
    endif()

    if(NOT TARGET SnmpB::netsnmp)
        add_library(SnmpB::netsnmp UNKNOWN IMPORTED)
        set_target_properties(SnmpB::netsnmp PROPERTIES
            IMPORTED_LOCATION "${NETSNMP_LIBRARY}"
            INTERFACE_INCLUDE_DIRECTORIES "${NETSNMP_INCLUDE_DIR}")
        # A net-snmp built with TLS embeds /defaultlib directives for
        # libssl/libcrypto in its import library (the DLL's own link
        # line), and MSVC then searches the plain LIBPATH for them. The
        # OpenSSL find ran first in SnmpBDependencies, so its located
        # library names the directory to hand the linker.
        if(NOT "${OPENSSL_CRYPTO_LIBRARY}" STREQUAL "" AND
           EXISTS "${OPENSSL_CRYPTO_LIBRARY}")
            get_filename_component(_snmpb_netsnmp_crypto_dir
                "${OPENSSL_CRYPTO_LIBRARY}" DIRECTORY)
            set_target_properties(SnmpB::netsnmp PROPERTIES
                INTERFACE_LINK_DIRECTORIES "${_snmpb_netsnmp_crypto_dir}")
        endif()
    endif()
    set(NETSNMP_FOUND TRUE)
    set(NetSNMP_VERSION "${NETSNMP_VERSION}")
    set(_snmpb_netsnmp_kind "manual")
    return()
endif()

set(NETSNMP_FOUND FALSE)
