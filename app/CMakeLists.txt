# SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later

#--                              /                    \                          --#
#--                              | ===== SnmpB app ==== |                          --#
#--                              \                    /                          --#

set(GUI_SOURCES
    agent.cpp
    snmpengine.h
    agent.h
    agentprofile.cpp
    agentprofile.h
    agentprofile.ui
    apppaths.cpp
    apppaths.h
    appstyle.cpp
    appstyle.h
    detailstyle.cpp
    detailstyle.h
    manualhelp.cpp
    manualhelp.h
    manual/manual.qrc
    dialogdraft.h
    discovery.cpp
    discovery.h
    find.ui
    gotoline.ui
    logsnmpb.cpp
    logsnmpb.h
    main.cpp
    mainw.ui
    snmpcli.cpp
    snmpcli.h
    snmpcli_internal.h
    snmpcli_scenario.cpp
    snmpcli_nettools.cpp
    snmpcli_notify.cpp
    snmpcli_snapshot.cpp
    snmpcli_mib.cpp
    markerwidget.cpp
    markerwidget.h
    mibeditor.cpp
    mibeditor.h
    mibimport.cpp
    mibimport.h
    mibgroup.h
    mibindex.cpp
    mibindex.h
    miblint.cpp
    miblint.h
    miblibrary.cpp
    miblibrary.h
    mibhighlighter.cpp
    mibhighlighter.h
    mibmodule.cpp
    mibmodule.h
    mibpathstore.h
    mibicons.cpp
    mibicons.h
    mibnode.cpp
    mibnode.h
    mibselection.cpp
    mibselection.h
    mibtextedit.cpp
    mibtextedit.h
    objectdetails.cpp
    objectdetails.h
    mibview.cpp
    mibview.h
    netaddress.cpp
    netaddress.h
    operationbar.cpp
    operationbar.h
    preferences.cpp
    uimetrics.cpp
    preferences.h
    uimetrics.h
    preferences.ui
    querydetail.cpp
    querydetail.h
    hexview.cpp
    hexview.h
    queryview.cpp
    queryview.h
    replace.ui
    snmpbapp.h
    snmpb.cpp
    snmpb.h
    snmpb.qrc
    bookmarkstore.cpp
    bookmarkstore.h
    bookmarks.cpp
    bookmarks.h
    pollpanel.cpp
    pollpanel.h
    pollstore.cpp
    pollstore.h
    timeserieschart.cpp
    timeserieschart.h
    viewdelegate.cpp
    viewdelegate.h
    watchmodel.cpp
    watchmodel.h
    watchpanel.cpp
    watchpanel.h
    trap.cpp
    trap.h
    trapfilter.cpp
    trapfilter.h
    mibreparer.cpp
    mibreparer.h
    mibsummary.cpp
    mibsummary.h
    traphook.cpp
    traphook.h
    miboidutil.h
    tlssupport.cpp
    tlssettings.h
    tlssupport.h
    usmprofile.cpp
    usmprofile.h
    usmprofile.ui
    varbindsdialog.cpp
    varbindsdialog.h
    agentsimulator.cpp
    agentsimulator.h
    agentsimscenario.cpp
    agentsimscenario.h
    devicesnapshot.cpp
    devicesnapshot.h
    recordingimport.cpp
    recordingimport.h
    nettools.cpp
    nettools.h
    snapshotdialog.cpp
    snapshotdialog.h
    windowpolicy.h
    varbinds.ui
    )

# The credential-file protection: the AES-GCM envelope (filecrypto), the OS
# secret store (Keychain on macOS, DPAPI on Windows, libsecret on Linux) and
# the policy bridging them to the plaintext-path readers and writers
# (protectedstore). A library of its own so the unit tests carry the same
# platform dependencies.
add_library(snmpb_credentials STATIC
    filecrypto.cpp filecrypto.h
    secretstore.cpp secretstore.h
    protectedstore.cpp protectedstore.h
    secureconfig.h)
target_link_libraries(snmpb_credentials PUBLIC
    Qt6::Core
    OpenSSL::Crypto
    SnmpB::warnings)
target_include_directories(snmpb_credentials PUBLIC
    ${CMAKE_CURRENT_SOURCE_DIR})
if(APPLE)
    find_library(SECURITY_FRAMEWORK Security REQUIRED)
    find_library(COREFOUNDATION_FRAMEWORK CoreFoundation REQUIRED)
    target_link_libraries(snmpb_credentials PUBLIC
        ${SECURITY_FRAMEWORK} ${COREFOUNDATION_FRAMEWORK})
elseif(WIN32)
    # CryptProtectData / CryptUnprotectData (DPAPI) live in crypt32.
    target_link_libraries(snmpb_credentials PUBLIC crypt32)
else()
    find_package(PkgConfig QUIET)
    if(PkgConfig_FOUND)
        pkg_check_modules(LIBSECRET IMPORTED_TARGET libsecret-1)
    endif()
    if(LIBSECRET_FOUND)
        target_compile_definitions(snmpb_credentials PUBLIC
            SNMPB_HAVE_LIBSECRET)
        target_link_libraries(snmpb_credentials PUBLIC PkgConfig::LIBSECRET)
    endif()
    # Without libsecret the store reports "unavailable" and the files fall
    # back to plaintext, restricted to the owner (protectedstore.h).
endif()

# The MIB backend is a library of its own so that the unit tests can drive it
# without a GUI.
set(SNMPB_MIB_SOURCES
    mibbackend.cpp
    mibverify.cpp
    mibbackend.h
    mibdescribe.cpp
    mibdescribe.h
    netsnmp_backend.cpp
    mibencoding.cpp
    mibencoding.h
    )

add_library(snmpb_mib STATIC ${SNMPB_MIB_SOURCES})

# A MIB compiler is an implementation detail: PRIVATE keeps its include
# directory out of every consumer, so no widget can accidentally include
# parse.h again (and so a stale header tree in a dependency prefix cannot win
# over the real one).
target_link_libraries(snmpb_mib PUBLIC Qt6::Core)
target_link_libraries(snmpb_mib PRIVATE SnmpB::netsnmp SnmpB::warnings snmpb_value)
target_include_directories(snmpb_mib PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# The varbind rendering layer: engine-side, widget-free and unit-testable
# against hand-built varbinds without a GUI (tst_vbview).
add_library(snmpb_vbview STATIC
    vbview.cpp
    vbview.h
    snmpengine.h)

# The agent simulator's responder (agentsimulator.h): widget-free so the unit test
# links the semantics without QDialog, the same way snmpb_vbview works.
add_library(snmpb_agentsimresponder STATIC
    agentsimresponder.cpp
    agentsimresponder.h)
# The semantics run on the seam's neutral types (snmpengine.h) - no
# engine library, either one's (stage 4).
target_link_libraries(snmpb_agentsimresponder
    PUBLIC Qt6::Core SnmpB::warnings)
target_include_directories(snmpb_agentsimresponder
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# TLS client staging and pin/min-version verification for the net-snmp
# engine (tlsclient.h): verifies the profile's material with OpenSSL and
# stages copies in net-snmp's private SNMPCONFPATH certificate tree.
add_library(snmpb_tlsclient STATIC
    tlsclient.cpp
    tlsclient.h)
target_link_libraries(snmpb_tlsclient
    PUBLIC Qt6::Core SnmpB::netsnmp OpenSSL::SSL OpenSSL::Crypto
           SnmpB::warnings)
if(WIN32)
    target_link_libraries(snmpb_tlsclient PUBLIC ws2_32)
endif()
target_include_directories(snmpb_tlsclient
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# Adapter #2's mapping file (ADR 0010 stage 5): the net-snmp varbind
# and PDU API against the seam's neutral shapes.
add_library(snmpb_netsnmpconv STATIC
    snmpengine_netsnmp_conv.cpp
    snmpengine_netsnmp_conv.h)
target_link_libraries(snmpb_netsnmpconv
    PUBLIC Qt6::Core snmpb_netsnmpruntime SnmpB::netsnmp SnmpB::warnings)
target_include_directories(snmpb_netsnmpconv
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# Adapter #2 (ADR 0010 stage 5): the net-snmp wire layer behind the
# SnmpEngine contract. The listener side delegates to the stage-3
# receiver.
add_library(snmpb_netsnmpengine STATIC
    snmpengine_netsnmp.cpp
    snmpengine_netsnmp.h
    discoverywire.cpp
    discoverywire.h)
target_link_libraries(snmpb_netsnmpengine
    PUBLIC Qt6::Core snmpb_netsnmpconv snmpb_netsnmptrapreceive
           snmpb_netsnmpruntime SnmpB::netsnmp SnmpB::warnings)
target_include_directories(snmpb_netsnmpengine
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# The agent simulator's responder wire half (ADR 0010 stage 4): the
# datagram decode, the community check and the answer encode on
# net-snmp's PDU API. Own translation unit: the two stacks' headers
# cannot share one.
add_library(snmpb_agentsimresponderwire STATIC
    agentsimresponderwire.cpp
    agentsimresponderwire.h)
target_link_libraries(snmpb_agentsimresponderwire
    PUBLIC Qt6::Core snmpb_agentsimresponder snmpb_netsnmpruntime
           snmpb_netsnmpconv SnmpB::netsnmp SnmpB::warnings)
target_include_directories(snmpb_agentsimresponderwire
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# One-shot net-snmp runtime setup for the application's wire uses of
# net-snmp (the simulator's sender; the stage-3 receiver and the
# stage-5 manager adapter after it). The MIB backend intentionally does
# not initialize the runtime; this owns it.
add_library(snmpb_netsnmpruntime STATIC
    netsnmp_runtime.cpp
    netsnmp_runtime.h)
target_link_libraries(snmpb_netsnmpruntime
    PUBLIC Qt6::Core snmpb_tlsclient SnmpB::netsnmp SnmpB::warnings
           OpenSSL::Crypto)
# The runtime's Pump drives select() over the receiver's sockets; on
# Windows the call lives in ws2_32 and every consumer needs it too.
if(WIN32)
    target_link_libraries(snmpb_netsnmpruntime PUBLIC ws2_32)
endif()
target_include_directories(snmpb_netsnmpruntime
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# The agent simulator's notification sender (ADR 0010 stage 2):
# widget-free, on net-snmp. The wire glue (agentsimsendwire) lives in its
# own translation unit. The headers forward-declare the net-snmp types, so
# only the library's build and its users pull the headers in.
add_library(snmpb_agentsimsender STATIC
    agentsimsender.cpp
    agentsimsender.h
    agentsimsendwire.cpp
    agentsimsendwire.h)
target_link_libraries(snmpb_agentsimsender
    PUBLIC Qt6::Core snmpb_netsnmpruntime SnmpB::warnings)
target_include_directories(snmpb_agentsimsender
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})
# The privileged trap-port acquisition (Linux AppImage): the pkexec
# helper contract, the Unix-socket handoff and the listener spec parser.
# Qt Core only; unit-tested without a window.
add_library(snmpb_privilegedports STATIC
    privilegedports.cpp
    privilegedports.h)
target_link_libraries(snmpb_privilegedports
    PUBLIC Qt6::Core SnmpB::warnings)
target_include_directories(snmpb_privilegedports
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})
# The trap receiver's net-snmp implementation (ADR 0010 stage 3): the
# listeners are net-snmp sessions and the delivery is the seam's
# TrapFn. Own translation unit for the same no-mixing rule as the
# sender above; snmpengine.h is the neutral header both engines read.
add_library(snmpb_netsnmptrapreceive STATIC
    netsnmptrapreceive.cpp
    netsnmptrapreceive.h)
target_link_libraries(snmpb_netsnmptrapreceive
    PUBLIC Qt6::Core snmpb_netsnmpruntime snmpb_privilegedports
           SnmpB::warnings snmpb_netsnmpconv
)
target_include_directories(snmpb_netsnmptrapreceive
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})
target_link_libraries(snmpb_vbview
    PUBLIC Qt6::Core SnmpB::netsnmp snmpb_mib snmpb_value
    PRIVATE SnmpB::warnings)
target_include_directories(snmpb_vbview PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# Value presentation: bytes and numbers in, pretty text plus the exact scalar
# out. Deliberately free of SNMP and MIB-compiler dependencies -- the octet
# string text/hex decision is the part that needs a golden-string test, and
# that test must not need an agent or a MIB tree. valueparser is its inverse
# (typed text in, exact bytes out) and shares the same constraint: it reads
# the MIB type through mibbackend.h's abstract interface, never the compiler.
add_library(snmpb_value STATIC
    valueformatter.cpp valueformatter.h
    valueparser.cpp valueparser.h)
target_link_libraries(snmpb_value PUBLIC Qt6::Core Qt6::Gui SnmpB::warnings)
target_include_directories(snmpb_value PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# The export writers carry no SNMP or MIB dependency, and the unit tests link
# them directly, so they live in their own small static library.
add_library(snmpb_export STATIC export.cpp export.h)
target_link_libraries(snmpb_export PUBLIC Qt6::Core SnmpB::warnings)
target_include_directories(snmpb_export PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# Query result models. Same reasoning: they hold finished strings, depend on
# Qt::Core only, and are unit-tested without an agent, a MIB tree or a GUI.
add_library(snmpb_query STATIC querymodels.cpp querymodels.h)
target_link_libraries(snmpb_query PUBLIC Qt6::Core Qt6::Gui SnmpB::warnings)
target_include_directories(snmpb_query PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

# The watch model and the bookmark store: pinned OIDs and named OIDs as
# data. Same reasoning again — they hold finished strings and one vector
# each, depend on Qt::Core only, and are unit-tested without an agent, a
# MIB tree or a GUI.
add_library(snmpb_watchbookmarks STATIC
    watchmodel.cpp watchmodel.h
    bookmarkstore.cpp bookmarkstore.h)
target_link_libraries(snmpb_watchbookmarks PUBLIC
    Qt6::Core SnmpB::warnings snmpb_query)
target_include_directories(snmpb_watchbookmarks PUBLIC
    ${CMAKE_CURRENT_SOURCE_DIR})

# The poll store: named polls with interval, agents, variables and the
# capped samples. Same rules: Qt::Core only, unit tested without an agent
# or a screen. The chart widget is GUI-only and stays in the main target.
add_library(snmpb_polls STATIC pollstore.cpp pollstore.h)
target_link_libraries(snmpb_polls PUBLIC
    Qt6::Core SnmpB::warnings)
target_include_directories(snmpb_polls PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})

qt_add_executable(snmpb ${GUI_SOURCES})

# qt_standard_project_setup() enables AUTOMOC and AUTOUIC but not AUTORCC
# (rcc is normally driven by qt_add_resources).  SnmpB still ships a classic
# .qrc file, so opt this target in explicitly — without it no resources are
# compiled and every MIB tree icon is missing at runtime.
set_target_properties(snmpb PROPERTIES AUTORCC ON)

if(WIN32)
    # GUI subsystem.  Without WIN32_EXECUTABLE the linker marks snmpb.exe as
    # a console application and every launch allocates a terminal window
    # beside the main window.  Qt6 links its entry-point shim
    # (Qt6::EntryPointImplementation, WinMain -> main) automatically once
    # this property is set, so main() stays the entry point.
    set_target_properties(snmpb PROPERTIES WIN32_EXECUTABLE TRUE)

    # The embedded resources make snmpb.exe a native Windows binary: the
    # icon Explorer, the Start Menu, the taskbar and the installer shortcut
    # display, and the version fields of the Properties/Details page.  The
    # template is generated rather than checked in so the .ico reference can
    # be absolute (the resource compiler resolves paths from its working
    # directory, which differs per generator).
    enable_language(RC)
    set(SNMPB_ICON_PATH "${CMAKE_CURRENT_SOURCE_DIR}/images/snmpb.ico")
    configure_file(snmpb.rc.in snmpb.rc @ONLY)
    target_sources(snmpb PRIVATE "${CMAKE_CURRENT_BINARY_DIR}/snmpb.rc")
endif()

target_link_libraries(snmpb PRIVATE
    Qt6::Widgets
    Qt6::Network
    snmpb_mib
    snmpb_vbview
    snmpb_agentsimresponder
    snmpb_agentsimresponderwire
    snmpb_agentsimsender
    snmpb_netsnmpengine
    snmpb_netsnmptrapreceive
    snmpb_credentials
    snmpb_value
    snmpb_export
    snmpb_query
    snmpb_watchbookmarks
    snmpb_polls
    SnmpB::deps
    SnmpB::warnings
    OpenSSL::SSL
    OpenSSL::Crypto
    )
# netaddress.cpp / tlssupport.cpp call Winsock directly (getaddrinfo,
# inet_pton, inet_ntop); on Unix the same calls are in libc.
if(WIN32)
    target_link_libraries(snmpb PRIVATE ws2_32)
endif()

target_include_directories(snmpb PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}
    ${SNMPB_GENERATED_DIR}
    )

# The Linux AppImage's privileged trap-port helper (app/privilegedports.h):
# run through pkexec when the receiver needs a port below 1024.  Static in
# normal builds so it depends on nothing the host has to provide; sanitizer
# builds link their runtime dynamically and skip the static link.
if(UNIX AND NOT APPLE)
    add_executable(snmpb-porthelper snmpb-porthelper.cpp)
    target_link_libraries(snmpb-porthelper PRIVATE SnmpB::warnings)
    # Qt's project setup sets CMAKE_INSTALL_RPATH for the GUI; a static
    # executable has no dynamic section, and CMake's RPATH rewrite on
    # install fails on it ("No valid ELF RPATH or RUNPATH entry").
    set_target_properties(snmpb-porthelper PROPERTIES
        SKIP_BUILD_RPATH TRUE
        INSTALL_RPATH "")
    if(NOT SNMPB_SANITIZER)
        target_link_options(snmpb-porthelper PRIVATE -static)
    endif()
endif()

# A raw build must be able to do what an install can: the application
# finds the bundled MIB collection at <exe>/../mibs (BundledMibDirs in
# apppaths), so a developer running the build-tree binary would browse
# an empty tree -- and the first-run skeleton seed would load nothing.
# Copy the collection beside the build tree -- the layout a Windows
# install (bin\ + mibs\) and an AppDir (usr/bin + usr/share/snmpb/mibs)
# use. On macOS the bundle reads Contents/Resources/mibs, which this
# build-tree copy does not produce; that path is staged by cpack's
# install rules at packaging time, so the release is unaffected.
add_custom_command(TARGET snmpb POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_directory
            "${SNMPB_MIB_DIR}" "$<TARGET_FILE_DIR:snmpb>/../mibs"
    COMMENT "staging the MIB collection beside the build tree")
# ---------------------------------------------------------------------------
# Translations.  main.cpp loads ":/i18n/snmpb.<locale>"; qt_add_translations
# compiles the .ts files and embeds the .qm files under that resource prefix.
# Guarded so that a Qt install without Linguist tools still configures.
# ---------------------------------------------------------------------------
find_package(Qt6 QUIET COMPONENTS LinguistTools)
if(TARGET Qt6::lupdate)
    # Machine-drafted languages (tools/translate-ts.py): each file needs
    # a fluent-speaker review before its locale is advertised as shipped.
    set(SNMPB_TS_FILES
        uk_UA zh_CN ru_RU sv_SE el_GR fr_FR it_IT es_ES pt_PT)
    set(SNMPB_TS_PATHS "")
    foreach(lang ${SNMPB_TS_FILES})
        list(APPEND SNMPB_TS_PATHS
            ${CMAKE_CURRENT_SOURCE_DIR}/l10n/snmpb.${lang}.ts)
    endforeach()
    qt_add_translations(snmpb
        TS_FILES ${SNMPB_TS_PATHS}
        RESOURCE_PREFIX /i18n)

    # Qt's own strings (standard buttons, line-edit context menus, file
    # dialogs) live in qtbase_<locale>.qm. Embed the ones matching our
    # locales so a translated UI does not mix English standard dialogs.
    # Soft-missing: a Qt install without the qttranslations component
    # only loses those strings, the application still builds.
    # Qt names its catalogs without the country part where the language
    # alone is unambiguous (uk, sv, el...), and ships pt_BR only. Alias
    # each found catalog to our locale name so main.cpp loads them
    # beside the SnmpB ones under /i18n/qtbase.<locale>.qm.
    set(SNMPB_QTBASE_ENTRIES "")
    set(SNMPB_QTBASE_MISSES "")
    foreach(lang ${SNMPB_TS_FILES})
        if(lang STREQUAL "zh_CN")
            set(SNMPB_QTLANG "zh_CN")
        elseif(lang STREQUAL "pt_PT")
            set(SNMPB_QTLANG "pt_BR")
        elseif(lang MATCHES "^(uk|ru|sv|el|fr|it|es)_[A-Z][A-Z]$")
            set(SNMPB_QTLANG "${CMAKE_MATCH_1}")
        else()
            set(SNMPB_QTLANG "${lang}")
        endif()
        file(GLOB SNMPB_QTBASE_QM
            "${Qt6_DIR}/../../../translations/qtbase_${SNMPB_QTLANG}.qm"
            # Homebrew keg layout: translations live under share/qt/translations
            "${Qt6_DIR}/../../../share/qt/translations/qtbase_${SNMPB_QTLANG}.qm"
            "/usr/share/qt6/translations/qtbase_${SNMPB_QTLANG}.qm"
            "/usr/lib64/qt6/translations/qtbase_${SNMPB_QTLANG}.qm")
        if(SNMPB_QTBASE_QM)
            list(GET SNMPB_QTBASE_QM 0 SNMPB_QTBASE_ONE)
            string(APPEND SNMPB_QTBASE_ENTRIES
                "  <file alias=\"qtbase.${lang}.qm\">${SNMPB_QTBASE_ONE}</file>\n")
        else()
            string(APPEND SNMPB_QTBASE_MISSES "${lang}:${SNMPB_QTLANG} ")
        endif()
        unset(SNMPB_QTBASE_QM)
    endforeach()
    if(SNMPB_QTBASE_ENTRIES)
        file(WRITE "${CMAKE_CURRENT_BINARY_DIR}/snmpb_qttranslations.qrc"
            "<RCC>\n  <qresource prefix=\"/i18n\">\n"
            "${SNMPB_QTBASE_ENTRIES}"
            "  </qresource>\n</RCC>\n")
        target_sources(snmpb PRIVATE
            "${CMAKE_CURRENT_BINARY_DIR}/snmpb_qttranslations.qrc")
    endif()
    if(SNMPB_QTBASE_MISSES)
        message(STATUS "No Qt standard-dialog catalogs for: "
                "${SNMPB_QTBASE_MISSES}(those dialogs stay English)")
    endif()

    # Localized manuals (tools/translate-manual.py): one directory per
    # locale under l10n/<locale>/ with the topic pages and that locale's
    # screenshots. Generated into a qrc so a new locale directory is
    # picked up by a reconfigure without editing this file.
    file(GLOB SNMPB_MANUAL_FILES RELATIVE
        "${CMAKE_CURRENT_SOURCE_DIR}/manual/l10n"
        "${CMAKE_CURRENT_SOURCE_DIR}/manual/l10n/*/*.html"
        "${CMAKE_CURRENT_SOURCE_DIR}/manual/l10n/*/images/*.png")
    if(SNMPB_MANUAL_FILES)
        set(SNMPB_MANUAL_ENTRIES "")
        foreach(entry ${SNMPB_MANUAL_FILES})
            # alias = the resource path under /manual; the element text
            # is the absolute disk path (rcc resolves bare relative
            # <file> entries against the qrc's own build directory).
            string(APPEND SNMPB_MANUAL_ENTRIES
                "    <file alias=\"${entry}\">${CMAKE_CURRENT_SOURCE_DIR}/manual/l10n/${entry}</file>\n")
        endforeach()
        file(WRITE
            "${CMAKE_CURRENT_BINARY_DIR}/snmpb_manual_l10n.qrc"
            "<!DOCTYPE RCC>\n<RCC version=\"1.0\">\n"
            "  <qresource prefix=\"/manual\">\n"
            "${SNMPB_MANUAL_ENTRIES}"
            "  </qresource>\n</RCC>\n")
        target_sources(snmpb PRIVATE
            "${CMAKE_CURRENT_BINARY_DIR}/snmpb_manual_l10n.qrc")
        list(LENGTH SNMPB_MANUAL_FILES SNMPB_MANUAL_COUNT)
        message(STATUS "Localized manual files embedded: "
                "${SNMPB_MANUAL_COUNT}")
    endif()
else()
    message(STATUS "Qt6_DIR is ${Qt6_DIR}: Qt6 LinguistTools not found: translations will not be built")
endif()

# ---------------------------------------------------------------------------
# Platform metadata
# ---------------------------------------------------------------------------
if(APPLE)
    set_target_properties(snmpb PROPERTIES
        MACOSX_BUNDLE TRUE
        MACOSX_BUNDLE_BUNDLE_NAME "SnmpB"
        MACOSX_BUNDLE_GUI_IDENTIFIER "org.snmpb.SnmpB"
        MACOSX_BUNDLE_ICON_FILE "snmpb.icns"
        MACOSX_BUNDLE_BUNDLE_VERSION "${PROJECT_VERSION}"
        MACOSX_BUNDLE_SHORT_VERSION_STRING "${PROJECT_VERSION}"
        MACOSX_BUNDLE_INFO_PLIST "${CMAKE_CURRENT_SOURCE_DIR}/Info.plist.in"
        )
    set_source_files_properties(${CMAKE_CURRENT_SOURCE_DIR}/images/snmpb.icns PROPERTIES
        MACOSX_PACKAGE_LOCATION "Resources")
    target_sources(snmpb PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/images/snmpb.icns)
endif()

# ---------------------------------------------------------------------------
# Install
# ---------------------------------------------------------------------------
include(GNUInstallDirs)

install(TARGETS snmpb
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
    BUNDLE  DESTINATION .)


if(UNIX AND NOT APPLE)
    install(TARGETS snmpb-porthelper
        RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR})
endif()
# The licence travels with the binary.  On macOS it belongs inside the bundle,
# otherwise a dragged-and-dropped .app would lose it (and the DMG would gain a
# stray directory next to the icon).  The Windows MSI quotes the same terms on
# its licence page via packaging/windows/license.rtf.
if(APPLE)
    install(FILES ${PROJECT_SOURCE_DIR}/LICENSE
        DESTINATION "snmpb.app/Contents/Resources" RENAME LICENSE.txt)
else()
    install(FILES ${PROJECT_SOURCE_DIR}/LICENSE
        DESTINATION ${CMAKE_INSTALL_DOCDIR} RENAME LICENSE.txt)
endif()

# The third-party notices travel with every binary: the redistributors'
# obligations are not met by SnmpB's own licence text alone. CPack WIX
# harvests the whole install tree into the MSI, the AppImage gets the
# same directory under /usr/share/doc inside the AppDir, and macOS keeps
# it inside the bundle next to the licence. (THIRD-PARTY-NOTICES.txt is
# part of the licenses/ directory; the FILES/DIRECTORY split would only
# duplicate it.)
if(APPLE)
    install(DIRECTORY ${PROJECT_SOURCE_DIR}/packaging/licenses/
        DESTINATION "snmpb.app/Contents/Resources/licenses")
else()
    install(DIRECTORY ${PROJECT_SOURCE_DIR}/packaging/licenses/
        DESTINATION ${CMAKE_INSTALL_DOCDIR}/licenses)
endif()

if(UNIX AND NOT APPLE)
    install(FILES ${CMAKE_CURRENT_SOURCE_DIR}/org.snmpb.SnmpB.desktop
        DESTINATION ${CMAKE_INSTALL_DATADIR}/applications)

    install(FILES ${CMAKE_CURRENT_SOURCE_DIR}/org.snmpb.SnmpB.metainfo.xml
        DESTINATION ${CMAKE_INSTALL_DATADIR}/metainfo)

    install(FILES ${CMAKE_CURRENT_SOURCE_DIR}/org.snmpb.SnmpB.mime.xml
        DESTINATION ${CMAKE_INSTALL_DATADIR}/mime/packages)

    # Ship the vector icon so HiDPI and unusual panel sizes stay sharp; the
    # 512 px PNG is the fallback for toolkits that cannot read SVG.
    install(FILES ${CMAKE_CURRENT_SOURCE_DIR}/images/snmpb.svg
        DESTINATION ${CMAKE_INSTALL_DATADIR}/icons/hicolor/scalable/apps
        RENAME org.snmpb.SnmpB.svg)

    install(FILES ${CMAKE_CURRENT_SOURCE_DIR}/images/snmpb.png
        DESTINATION ${CMAKE_INSTALL_DATADIR}/icons/hicolor/512x512/apps
        RENAME org.snmpb.SnmpB.png)

    install(FILES ${PROJECT_SOURCE_DIR}/man/snmpb.1
        DESTINATION ${CMAKE_INSTALL_MANDIR}/man1)
endif()

# The MIB tree ships with the application so that a fresh install can browse
# and resolve names out of the box.  SNMPB_MIB_DIR is defined at the top level
# and points at mibs/, which is the project's own curated tree (ADR 0001).
#
# Only files the compiler can read are installed.  Anything that fails to parse
# would be reported to the user in the "MIB files failed to load" dialog at
# startup, so autotools leftovers and *-orig copies are filtered here rather
# than left for the user to dismiss.  irtf/ was dropped from the tree entirely:
# it held only SMIng drafts (IRTF-NMRG-SMING*), which are neither SMIv1 nor
# SMIv2 and which no MIB compiler can read.
if(EXISTS "${SNMPB_MIB_DIR}")
    if(APPLE)
        set(_mib_dest "snmpb.app/Contents/Resources/mibs")
    elseif(WIN32)
        set(_mib_dest "mibs")
    else()
        set(_mib_dest "${CMAKE_INSTALL_DATADIR}/snmpb/mibs")
    endif()
    # Every subdirectory is one namespace of modules (ietf, iana, vendor dirs)
    # and the application adds each of them as a separate search path, so a new
    # directory needs no CMake change.
    file(GLOB _mib_subdirs LIST_DIRECTORIES true "${SNMPB_MIB_DIR}/*")
    foreach(_d ${_mib_subdirs})
        if(IS_DIRECTORY "${_d}")
            install(DIRECTORY "${_d}" DESTINATION "${_mib_dest}"
                PATTERN "Makefile*" EXCLUDE
                PATTERN "*.am" EXCLUDE
                PATTERN "*.in" EXCLUDE
                PATTERN "*-orig" EXCLUDE)
        endif()
    endforeach()
endif()

# ---------------------------------------------------------------------------
# Runtime deployment (Qt >= 6.3).  Replaces hand-written windeployqt and
# macdeployqt invocations.  On Linux the AppImage recipe owns deployment.
# ---------------------------------------------------------------------------
# OpenSSL may resolve through a Config package that only populates the
# imported targets and leaves OPENSSL_SSL_LIBRARY empty. Resolve the library
# path from the target so the deployment rules below still find its DLLs and
# provider modules.
set(_snmpb_ssl_lib "${OPENSSL_SSL_LIBRARY}")
if(NOT _snmpb_ssl_lib AND TARGET OpenSSL::SSL)
    foreach(_snmpb_ssl_prop
            IMPORTED_LOCATION_RELEASE
            IMPORTED_LOCATION
            IMPORTED_IMPLIB_RELEASE
            IMPORTED_IMPLIB)
        get_target_property(_snmpb_ssl_lib OpenSSL::SSL ${_snmpb_ssl_prop})
        if(_snmpb_ssl_lib)
            break()
        endif()
    endforeach()
endif()
if(NOT _snmpb_ssl_lib OR _snmpb_ssl_lib MATCHES "-NOTFOUND$")
    set(_snmpb_ssl_lib "")
endif()

if(APPLE)
    # See cmake/macos_deploy.cmake.in: macdeployqt is called directly because
    # the search path for the framework kegs has to be explicit.
    find_program(SNMPB_MACDEPLOYQT NAMES macdeployqt
        HINTS "${Qt6_DIR}/../../../bin")
    if(NOT SNMPB_MACDEPLOYQT)
        message(FATAL_ERROR
            "macdeployqt not found; it ships with Qt and is required to "
            "produce a self-contained .app")
    endif()
    message(STATUS "macdeployqt ................ ${SNMPB_MACDEPLOYQT}")

    get_filename_component(_snmpb_qt_prefix "${Qt6_DIR}/../../.." ABSOLUTE)
    set(SNMPB_QT_PLUGINS "${_snmpb_qt_prefix}/share/qt/plugins")

    find_program(SNMPB_CODESIGN NAMES codesign)
    if(NOT SNMPB_CODESIGN)
        message(FATAL_ERROR "codesign not found; macOS deployment needs it")
    endif()

    # OpenSSL 3 keeps the algorithms most SNMPv3 DES users need (single DES,
    # RC4, MD2) in a separate provider module, and libcrypto looks for it in
    # the MODULESDIR baked into the binary -- the developer's Homebrew prefix.
    # Ship the module and point OpenSSL at the copy (see app/main.cpp).
    set(SNMPB_OPENSSL_MODULES "")
    if(_snmpb_ssl_lib)
        get_filename_component(_snmpb_ssl_dir "${_snmpb_ssl_lib}" DIRECTORY)
        if(IS_DIRECTORY "${_snmpb_ssl_dir}/ossl-modules")
            set(SNMPB_OPENSSL_MODULES "${_snmpb_ssl_dir}/ossl-modules")
        endif()
    endif()

    # A provider module only loads into the libcrypto of the OpenSSL it was
    # built with ("unable to load provider legacy" otherwise). net-snmp brings
    # its own OpenSSL -- tools/netsnmp-build.sh builds it against one Homebrew
    # keg -- and that can be another major than the one find_package(OpenSSL)
    # resolved for Qt. The module that matters is the one libcrypto will
    # dlopen() from net-snmp, so when the net-snmp library names an
    # libssl/libcrypto, take the modules from that OpenSSL instead.
    set(_snmpb_netsnmp_lib "${pkgcfg_lib_NETSNMP_netsnmp}")
    if(NOT _snmpb_netsnmp_lib AND NETSNMP_LIBRARY)
        set(_snmpb_netsnmp_lib "${NETSNMP_LIBRARY}")
    endif()
    if(EXISTS "${_snmpb_netsnmp_lib}")
        execute_process(COMMAND otool -L "${_snmpb_netsnmp_lib}"
                        OUTPUT_VARIABLE _snmpb_netsnmp_deps
                        RESULT_VARIABLE _snmpb_otool_rc
                        ERROR_QUIET)
        if(_snmpb_otool_rc EQUAL 0)
            string(REPLACE "\n" ";" _snmpb_dep_lines "${_snmpb_netsnmp_deps}")
            foreach(_line IN LISTS _snmpb_dep_lines)
                string(STRIP "${_line}" _line)
                if(_line MATCHES "^(/[^ ]*)/lib(ssl|crypto)[^/]*\\.dylib")
                    if(IS_DIRECTORY "${CMAKE_MATCH_1}/ossl-modules")
                        set(SNMPB_OPENSSL_MODULES "${CMAKE_MATCH_1}/ossl-modules")
                    endif()
                    break()
                endif()
            endforeach()
        endif()
    endif()
    message(STATUS "OpenSSL provider modules .... ${SNMPB_OPENSSL_MODULES}")

    set(SNMPB_MACOS_SIGN_APP "${PROJECT_SOURCE_DIR}/packaging/macos/sign-app.sh")
    configure_file(
        ${PROJECT_SOURCE_DIR}/cmake/macos_deploy.cmake.in
        ${CMAKE_BINARY_DIR}/macos_deploy.cmake @ONLY)
    install(SCRIPT ${CMAKE_BINARY_DIR}/macos_deploy.cmake)
elseif(WIN32)
    qt_generate_deploy_app_script(
        TARGET snmpb
        OUTPUT_SCRIPT _snmpb_deploy
        NO_UNSUPPORTED_PLATFORM_ERROR)
    install(SCRIPT ${_snmpb_deploy})

    # The Qt deploy script copies Qt's own DLLs and plugins; the two remaining
    # runtime dependencies are the net-snmp and OpenSSL DLLs the binary links,
    # which live in their build prefixes.  Without these rules the MSI installs
    # an executable that cannot start.
    #
    # net-snmp: the win32 build (tools/netsnmp-build.cmd) installs one
    # netsnmp.dll under <prefix>/bin; NETSNMP_ROOT is the cache variable the
    # manual discovery path set.
    if(NETSNMP_ROOT)
        file(GLOB _snmpb_netsnmp_dlls "${NETSNMP_ROOT}/bin/*.dll")
        if(NOT _snmpb_netsnmp_dlls)
            message(FATAL_ERROR
                "No DLLs under ${NETSNMP_ROOT}/bin -- the net-snmp build "
                "installs its runtime there (tools/netsnmp-build.cmd).")
        endif()
        install(FILES ${_snmpb_netsnmp_dlls} DESTINATION ${CMAKE_INSTALL_BINDIR})
    endif()

    # OpenSSL: vcpkg installs libssl/libcrypto and the legacy provider under
    # one bin/ directory; the provider travels too, because DES and RC4 live
    # in the legacy provider and a shipped copy is what keeps it loadable on
    # a machine that has no OpenSSL of its own.  vcpkg's layout puts
    # legacy.dll beside libcrypto; other builds put it under ossl-modules --
    # both land in the install.
    if(_snmpb_ssl_lib)
        get_filename_component(_snmpb_ssl_dir "${_snmpb_ssl_lib}" DIRECTORY)
        get_filename_component(_snmpb_ssl_bin "${_snmpb_ssl_dir}/../bin" ABSOLUTE)
        file(GLOB _snmpb_ssl_dlls
            "${_snmpb_ssl_bin}/libssl*.dll"
            "${_snmpb_ssl_bin}/libcrypto*.dll"
            "${_snmpb_ssl_bin}/legacy.dll")
        if(_snmpb_ssl_dlls)
            install(FILES ${_snmpb_ssl_dlls} DESTINATION ${CMAKE_INSTALL_BINDIR})
        endif()
        if(IS_DIRECTORY "${_snmpb_ssl_bin}/ossl-modules")
            install(DIRECTORY "${_snmpb_ssl_bin}/ossl-modules"
                DESTINATION ${CMAKE_INSTALL_BINDIR})
        endif()
    endif()
endif()
