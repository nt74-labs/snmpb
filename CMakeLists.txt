# SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later

cmake_minimum_required(VERSION 3.21...3.31)

project(SnmpB
    VERSION 2.0.0
    DESCRIPTION "SNMP MIB browser, editor and trap receiver"
    HOMEPAGE_URL "https://sourceforge.net/projects/snmpb"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_POSITION_INDEPENDENT_CODE ON)

# Prefer imported targets over loose variables; see the rest of this file.
set(CMAKE_FIND_PACKAGE_PREFER_CONFIG ON)

list(APPEND CMAKE_MODULE_PATH "${PROJECT_SOURCE_DIR}/cmake")

# ---------------------------------------------------------------------------
# Qt
# ---------------------------------------------------------------------------
# Svg is a hard runtime requirement: the MIB tree icons are QIcon(":/icon/...")
# with no file extension, resolved through the qsvg image-format plugin.
# Without it every node icon silently disappears.
find_package(Qt6 6.8 REQUIRED COMPONENTS Widgets Svg)
qt_standard_project_setup()

# ---------------------------------------------------------------------------
# Third-party dependencies and build policy
# ---------------------------------------------------------------------------
include(SnmpBDependencies)
include(SnmpBWarnings)
include(SnmpBVersion)

# MIB tree that ships with the installers.  It no longer lives inside libsmi/:
# the data outlived the library it was once distributed with.  CORE.list names
# the modules an install promises to resolve, and tools/mib-closure.py proves
# the promise holds.
set(SNMPB_MIB_DIR "${PROJECT_SOURCE_DIR}/mibs" CACHE PATH
    "Directory containing the MIB tree to install")

# ---------------------------------------------------------------------------
# Targets
# ---------------------------------------------------------------------------
add_subdirectory(app)

enable_testing()
add_subdirectory(tests)

include(SnmpBPackaging)

# ---------------------------------------------------------------------------
# Configuration summary
# ---------------------------------------------------------------------------
message(STATUS "")
message(STATUS "-----------------------------------------------------------")
message(STATUS "SnmpB ...... ${PROJECT_VERSION} (${SNMPB_GIT_REVISION})")
message(STATUS "Build type . ${CMAKE_BUILD_TYPE}")
message(STATUS "Compiler ... ${CMAKE_CXX_COMPILER_ID} ${CMAKE_CXX_COMPILER_VERSION}")
message(STATUS "Qt ......... ${Qt6Widgets_VERSION}")
if(TARGET SnmpB::netsnmp)
    message(STATUS "MIB backend  net-snmp (default)")
endif()
if(TARGET SnmpB::libsmi)
    message(STATUS "MIB backend  libsmi (reference, parity testing)")
endif()
message(STATUS "-----------------------------------------------------------")
