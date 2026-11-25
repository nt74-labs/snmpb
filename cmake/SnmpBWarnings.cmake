# SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Compiler warnings and sanitizers as an interface target, so every target
# (application, tests) gets the same flags and CI can turn warnings into
# errors without changing the code.

include_guard(GLOBAL)

# Names containing "::" are reserved for imported/alias targets, so the
# real target is plain and the namespaced name is an alias.
add_library(snmpb_warnings INTERFACE)
add_library(SnmpB::warnings ALIAS snmpb_warnings)

option(SNMPB_WARNINGS_AS_ERRORS "Treat compiler warnings as errors" OFF)
option(SNMPB_SANITIZER "Enable sanitizer: address, undefined, thread or OFF" OFF)

if(MSVC)
    target_compile_options(snmpb_warnings INTERFACE
        /W4
        # 26 source files carry non-ASCII characters (em dashes in user
        # strings): without /utf-8 MSVC decodes them with the system
        # codepage, which is mojibake or C4819-as-error on a non-Western
        # install (audit B).
        /utf-8
        # Conformance mode: the default accepts pre-C++11 MSVCExtensions the
        # snmp++ headers do not exercise; turning it on now keeps the port
        # honest.
        /permissive-)
    target_compile_definitions(snmpb_warnings INTERFACE
        # <windows.h> drags in winsock1 and the min/max macros; snmp++ and
        # tlssupport include winsock2.h themselves, and <algorithm>'s
        # std::min/max must not be eaten by a macro.
        WIN32_LEAN_AND_MEAN
        NOMINMAX)
    if(SNMPB_WARNINGS_AS_ERRORS)
        target_compile_options(snmpb_warnings INTERFACE /WX)
    endif()
else()
    target_compile_options(snmpb_warnings INTERFACE
        -Wall
        -Wextra
        -Wpedantic
        -Wnon-virtual-dtor
        -Woverloaded-virtual
        -Wno-unused-parameter)   # Qt slot signatures carry unused parameters
    if(SNMPB_WARNINGS_AS_ERRORS)
        target_compile_options(snmpb_warnings INTERFACE -Werror)
    endif()
endif()

if(SNMPB_WARNINGS_AS_ERRORS)
    # The strict presets gate for real: the last live deprecation warnings
    # were fixed in the C slice (2026-11-25) and the -Wno-error= downgrades
    # that used to mask them are gone. Hiding the pre-Qt-6 API surface
    # outright means the next deprecation cannot compile silently here.
    target_compile_definitions(snmpb_warnings INTERFACE
        QT_DISABLE_DEPRECATED_BEFORE=0x060000)
endif()

if(SNMPB_SANITIZER)
    if(NOT SNMPB_SANITIZER MATCHES "^(address|undefined|thread)$")
        message(FATAL_ERROR "SNMPB_SANITIZER must be address, undefined, thread or OFF")
    endif()
    if(MSVC)
        message(FATAL_ERROR "Sanitizers are not supported with MSVC")
    endif()
    target_compile_options(snmpb_warnings INTERFACE
        -fsanitize=${SNMPB_SANITIZER} -fno-omit-frame-pointer -g)
    target_link_options(snmpb_warnings INTERFACE
        -fsanitize=${SNMPB_SANITIZER})
    message(STATUS "Sanitizer .................. ${SNMPB_SANITIZER}")
endif()
