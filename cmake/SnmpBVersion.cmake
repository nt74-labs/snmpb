# SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Single source of truth for the application version.
#
# project(VERSION) is authoritative; everything else (header, About box,
# installers, CPack, man page) derives from it.

include_guard(GLOBAL)

# Best-effort git revision; never fatal (release tarballs have no .git).
set(SNMPB_GIT_REVISION "unknown")
find_package(Git QUIET)
if(GIT_FOUND AND EXISTS "${PROJECT_SOURCE_DIR}/.git")
    execute_process(
        COMMAND "${GIT_EXECUTABLE}" rev-parse --short=12 HEAD
        WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}"
        OUTPUT_VARIABLE _git_rev
        OUTPUT_STRIP_TRAILING_WHITESPACE
        ERROR_QUIET
        RESULT_VARIABLE _git_rc)
    if(_git_rc EQUAL 0 AND _git_rev)
        set(SNMPB_GIT_REVISION "${_git_rev}")
        execute_process(
            COMMAND "${GIT_EXECUTABLE}" status --porcelain --untracked-files=no
            WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}"
            OUTPUT_VARIABLE _git_dirty
            ERROR_QUIET)
        if(_git_dirty)
            string(APPEND SNMPB_GIT_REVISION "-dirty")
        endif()
    endif()
endif()

set(SNMPB_GENERATED_DIR "${PROJECT_BINARY_DIR}/generated")
file(MAKE_DIRECTORY "${SNMPB_GENERATED_DIR}")

configure_file(
    "${PROJECT_SOURCE_DIR}/cmake/SnmpBVersion.h.in"
    "${SNMPB_GENERATED_DIR}/SnmpBVersion.h"
    @ONLY)

message(STATUS "SnmpB version .............. ${PROJECT_VERSION} (${SNMPB_GIT_REVISION})")
