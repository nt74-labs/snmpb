# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# CPack / release metadata.  Included after the install rules.
#
# Exactly three artefacts are published, one per platform:
#
#   Linux     SnmpB-<version>-x86_64.AppImage   packaging/linux/make-appimage.sh
#   macOS     SnmpB-<version>-macos-<arch>.dmg  CPack DragNDrop (below)
#   Windows   SnmpB-<version>-win64.msi         CPack WIX (below)
#
# There are deliberately no .deb/.rpm/.txz targets: the AppImage is the Linux
# artefact, and distribution packages are a downstream decision rather than a
# project one.  CPack is therefore only enabled on the two platforms where it
# produces a published file.
#
# The Windows installer is MSI rather than NSIS because .msi is what corporate
# software distribution (GPO, Intune, SCCM) and patch management expect, and it
# gives per-machine install, an upgrade code and a real uninstall entry.

include_guard(GLOBAL)

# CPACK_PACKAGE_FILE_NAME is branded "SnmpB-..." on every platform, matching
# README and the AppImage script. CPACK_PACKAGE_NAME is mixed-case too: WiX
# uses it as the Product Name (free text) and derives its identifiers from
# other fields, and it is what Add/Remove Programs shows. Measured against
# WiX 3.14: a mixed-case name packages, installs and uninstalls.
set(CPACK_PACKAGE_NAME              "SnmpB")
set(CPACK_PACKAGE_VENDOR            "SnmpB")
set(CPACK_PACKAGE_DESCRIPTION_SUMMARY
    "${PROJECT_DESCRIPTION}")
set(CPACK_PACKAGE_DESCRIPTION
    "SnmpB is an SNMP MIB browser and editor with trap reception, \
SNMPv3 USM, IPv6 support and agent discovery.")
set(CPACK_PACKAGE_VERSION           "${PROJECT_VERSION}")
# CI passes a build number (GITHUB_RUN_NUMBER): Windows compares MSI
# ProductVersion numerically, and two installs of a bare "2.0.0" cannot
# supersede each other. The artifact file name keeps PROJECT_VERSION.
if(SNMPB_MSI_BUILD)
    set(CPACK_PACKAGE_VERSION       "${PROJECT_VERSION}.${SNMPB_MSI_BUILD}")
endif()
set(CPACK_PACKAGE_VERSION_MAJOR     "${PROJECT_VERSION_MAJOR}")
set(CPACK_PACKAGE_VERSION_MINOR     "${PROJECT_VERSION_MINOR}")
set(CPACK_PACKAGE_VERSION_PATCH     "${PROJECT_VERSION_PATCH}")
set(CPACK_PACKAGE_INSTALL_DIRECTORY "SnmpB")
set(CPACK_PACKAGE_CONTACT           "nikos.toutou@protonmail.com")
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

# Artefact names are branded "SnmpB-..." on every platform, matching README
# and the AppImage script.
set(CPACK_PACKAGE_FILE_NAME
    "SnmpB-${PROJECT_VERSION}-${CMAKE_SYSTEM_NAME}-${CMAKE_SYSTEM_PROCESSOR}")

if(APPLE)
    # DragNDrop packages the .app that app/CMakeLists.txt has already deployed
    # with macdeployqt, so the DMG contains a self-contained bundle.
    set(CPACK_GENERATOR "DragNDrop")
    set(CPACK_DMG_VOLUME_NAME "SnmpB ${PROJECT_VERSION}")
    set(CPACK_PACKAGE_FILE_NAME
        "SnmpB-${PROJECT_VERSION}-macos-${CMAKE_SYSTEM_PROCESSOR}")

    include(CPack)
elseif(WIN32)
    set(CPACK_GENERATOR "WIX")

    # WiX needs the toolset at build time: winget install WiXToolset.WiXToolset
    # (3.14) or the WiX 4 SDK, and point CPACK_WIX_ROOT at it if CMake cannot
    # find it.  Configuration is fine without it; `cpack` is what fails.
    set(CPACK_WIX_UPGRADE_GUID      "1E666850-7F83-4EE1-8060-33E46CBC56A1")
    set(CPACK_WIX_PRODUCT_ICON      "${PROJECT_SOURCE_DIR}/app/images/snmpb.ico")
    set(CPACK_WIX_PROGRAM_MENU_FOLDER "SnmpB")
    set(CPACK_WIX_LICENSE_RTF       "${PROJECT_SOURCE_DIR}/packaging/windows/license.rtf")

    # perMachine: the application installs under Program Files and registers an
    # uninstall entry every user can see, which is what deployment tools expect.
    set(CPACK_WIX_INSTALL_SCOPE     "perMachine")

    # The WIX generator builds a Start Menu shortcut (inside
    # CPACK_WIX_PROGRAM_MENU_FOLDER) for each executable listed here; without
    # it a working install has no way to launch the product.
    set(CPACK_PACKAGE_EXECUTABLES   "snmpb;SnmpB")

    set(CPACK_PACKAGE_FILE_NAME
        "SnmpB-${PROJECT_VERSION}-win64")
    set(CPACK_PACKAGE_INSTALL_REGISTRY_KEY "SnmpB")

    include(CPack)
else()
    # Linux: `cmake --install` + packaging/linux/make-appimage.sh.
    #
    # CPack is intentionally not initialised here.  Its only Linux generators
    # produce distribution packages, which this project no longer ships, and a
    # half-configured cpack target that emits a .deb would be worse than none.
    message(STATUS "Packaging ... AppImage via packaging/linux/make-appimage.sh")
endif()
