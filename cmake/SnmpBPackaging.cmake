# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# CPack / release metadata.  Included after the install rules.
#
# Generators:
#   Linux   DEB, RPM, TXZ   (AppImage is produced by packaging/linux separately)
#   macOS   DragNDrop       (.dmg; signing/notarisation is done by the caller)
#   Windows NSIS            (.exe)

include_guard(GLOBAL)

set(CPACK_PACKAGE_NAME              "snmpb")
set(CPACK_PACKAGE_VENDOR            "SnmpB")
set(CPACK_PACKAGE_DESCRIPTION_SUMMARY
    "${PROJECT_DESCRIPTION}")
set(CPACK_PACKAGE_DESCRIPTION
    "SnmpB is an SNMP MIB browser and editor with trap reception, \
SNMPv3 USM, IPv6 support and agent discovery.")
set(CPACK_PACKAGE_VERSION           "${PROJECT_VERSION}")
set(CPACK_PACKAGE_VERSION_MAJOR     "${PROJECT_VERSION_MAJOR}")
set(CPACK_PACKAGE_VERSION_MINOR     "${PROJECT_VERSION_MINOR}")
set(CPACK_PACKAGE_VERSION_PATCH     "${PROJECT_VERSION_PATCH}")
set(CPACK_PACKAGE_INSTALL_DIRECTORY "SnmpB")
set(CPACK_PACKAGE_CONTACT           "snmpb@localhost")
set(CPACK_PACKAGE_HOMEPAGE_URL      "${PROJECT_HOMEPAGE_URL}")
set(CPACK_RESOURCE_FILE_LICENSE     "${PROJECT_SOURCE_DIR}/LICENSE")
set(CPACK_RESOURCE_FILE_README      "${PROJECT_SOURCE_DIR}/README.md")
set(CPACK_STRIP_FILES               TRUE)
set(CPACK_SOURCE_GENERATOR          "TGZ")

set(CPACK_SOURCE_IGNORE_FILES
    "/build[^/]*/"
    "/dist/"
    "/\\\\.git/"
    "/\\\\.gitignore"
    "~$"
    "\\\\.swp$")

if(APPLE)
    set(CPACK_GENERATOR "DragNDrop")
    set(CPACK_DMG_VOLUME_NAME "SnmpB ${PROJECT_VERSION}")
elseif(WIN32)
    set(CPACK_GENERATOR "NSIS")
    set(CPACK_NSIS_DISPLAY_NAME "SnmpB")
    set(CPACK_NSIS_MUI_ICON "${PROJECT_SOURCE_DIR}/app/images/snmpb.ico")
    set(CPACK_NSIS_ENABLE_UNINSTALL_BEFORE_INSTALL ON)
    set(CPACK_NSIS_MODIFY_PATH OFF)
else()
    set(CPACK_GENERATOR "DEB;RPM;TXZ")

    # Qt6, OpenSSL and net-snmp come from the distribution; since the Qwt
    # dependency was dropped together with the unfinished graph tab, a .deb
    # built against distro packages resolves without extra third-party bits.
    # The AppImage remains the portable artefact.
    set(CPACK_DEBIAN_FILE_NAME DEB-DEFAULT)
    set(CPACK_DEBIAN_PACKAGE_SECTION "net")
    set(CPACK_DEBIAN_PACKAGE_SHLIBDEPS ON)
    set(CPACK_DEBIAN_PACKAGE_MAINTAINER "SnmpB contributors <snmpb@localhost>")

    set(CPACK_RPM_PACKAGE_LICENSE "GPL-2.0-or-later")
    set(CPACK_RPM_PACKAGE_GROUP "Applications/Internet")
    set(CPACK_RPM_PACKAGE_URL "${PROJECT_HOMEPAGE_URL}")
endif()

set(CPACK_PACKAGE_FILE_NAME
    "${CPACK_PACKAGE_NAME}-${PROJECT_VERSION}-${CMAKE_SYSTEM_NAME}-${CMAKE_SYSTEM_PROCESSOR}")

include(CPack)
