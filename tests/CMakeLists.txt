# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later

# Unit tests.  Integration and conformance suites (CTest fixtures driving a
# real snmpd) land with the PDU engine work; the harness exists from day one so
# that new code arrives with a test beside it.

find_package(Qt6 QUIET COMPONENTS Test Gui Network Widgets)

if(NOT TARGET Qt6::Test)
    # CI fails on zero tests (ctest --no-tests=error), so a Qt installation
    # without the Qt Test module must stop the configure with the real
    # cause here, not build an app whose gate silently skips the suite.
    message(FATAL_ERROR
        "Qt6::Test not found: install a Qt build with the Test module; "
        "the unit tests cannot be built without it.")
endif()

add_executable(tst_smoke unit/tst_smoke.cpp)

target_link_libraries(tst_smoke PRIVATE
    Qt6::Test
    Qt6::Gui
    SnmpB::warnings)

target_include_directories(tst_smoke PRIVATE ${SNMPB_GENERATED_DIR})

target_compile_definitions(tst_smoke PRIVATE
    SNMPB_EXPECTED_VERSION="${PROJECT_VERSION}")

add_test(NAME unit-smoke COMMAND tst_smoke)
set_tests_properties(unit-smoke PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The object description: the vocabulary of access, status and kind, and the
# clause order the details pane shows. No compiler, no GUI.
add_executable(tst_mibdescribe unit/tst_mibdescribe.cpp)
target_link_libraries(tst_mibdescribe PRIVATE
    Qt6::Test
    snmpb_mib
    SnmpB::warnings)
add_test(NAME unit-mibdescribe COMMAND tst_mibdescribe)
set_tests_properties(unit-mibdescribe PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The header index: which module a file declares, what it imports, and the
# MODULE-IDENTITY root OID the automatic loader acts on. No compiler, no GUI.
# mibindex.cpp and miblint.cpp are compiled in directly: neither is in
# snmpb_mib (the backend library), and both are Qt-Core-only.
add_executable(tst_mibindex unit/tst_mibindex.cpp
    ../app/mibindex.cpp ../app/miblint.cpp ../app/mibencoding.cpp)
target_include_directories(tst_mibindex PRIVATE ../app)
target_link_libraries(tst_mibindex PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-mibindex COMMAND tst_mibindex)
set_tests_properties(unit-mibindex PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The tree glyph vocabulary: every kind renders in both palettes, and the ink
# follows the theme (dark ink on light, light ink on dark).
add_executable(tst_mibicons unit/tst_mibicons.cpp ../app/mibicons.cpp)
target_include_directories(tst_mibicons PRIVATE ../app)
target_link_libraries(tst_mibicons PRIVATE
    Qt6::Test
    Qt6::Widgets
    SnmpB::warnings)
add_test(NAME unit-mibicons COMMAND tst_mibicons)
set_tests_properties(unit-mibicons PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# Hex rendering, byte selection and the query detail dialog that hosts the grid.
add_executable(tst_hexview unit/tst_hexview.cpp ../app/hexview.cpp ../app/querydetail.cpp
    ../app/detailstyle.cpp ../app/export.cpp)
target_include_directories(tst_hexview PRIVATE ../app)
target_link_libraries(tst_hexview PRIVATE
    Qt6::Test
    Qt6::Widgets
    snmpb_value
    SnmpB::warnings)
add_test(NAME unit-hexview COMMAND tst_hexview)
set_tests_properties(unit-hexview PROPERTIES
    # The offscreen plugin has no native font database on Windows: it scans
    # QT_QPA_FONTDIR, which defaults to the Qt install's lib/fonts -- a
    # directory Qt no longer ships. Point it at the system fonts so the
    # pixel assertions see real glyphs, not missing-glyph boxes. Ignored by
    # the font databases of the other platforms.
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen;QT_QPA_FONTDIR=C:/Windows/Fonts")

# The draft rule: a rejected dialog restores, an accepted one keeps. This is
# the mechanism that makes Cancel mean "revert" in the profile dialogs.
add_executable(tst_dialogdraft unit/tst_dialogdraft.cpp)
target_include_directories(tst_dialogdraft PRIVATE ../app)
target_link_libraries(tst_dialogdraft PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-dialogdraft COMMAND tst_dialogdraft)

# Selected-row colours: the tint and the text on it must stay readable in a
# light and a dark theme (WCAG AA). No widgets needed.
add_executable(tst_detailstyle unit/tst_detailstyle.cpp ../app/detailstyle.cpp)
target_include_directories(tst_detailstyle PRIVATE ../app)
target_link_libraries(tst_detailstyle PRIVATE
    Qt6::Test
    Qt6::Widgets
    SnmpB::warnings)
add_test(NAME unit-detailstyle COMMAND tst_detailstyle)
set_tests_properties(unit-detailstyle PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The manual is a shipped artefact: every topic ships in the resource
# system, every link resolves, the contents page lists them all, and the
# F1 map names only existing pages. Widgets run offscreen.
add_executable(tst_manual unit/tst_manual.cpp ../app/manualhelp.cpp
    ../app/detailstyle.cpp ../app/manual/manual.qrc)
set_target_properties(tst_manual PROPERTIES AUTORCC ON)
target_include_directories(tst_manual PRIVATE ../app)
target_link_libraries(tst_manual PRIVATE
    Qt6::Test
    Qt6::Widgets
    SnmpB::warnings)
add_test(NAME unit-manual COMMAND tst_manual)
set_tests_properties(unit-manual PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# Address rules: what may be typed as an agent address (IPv4, IPv6 or DNS
# name) and what the accept path says when it is not usable. No GUI and no
# network: the resolution case uses a name reserved to never resolve.
add_executable(tst_netaddress unit/tst_netaddress.cpp ../app/netaddress.cpp)
target_include_directories(tst_netaddress PRIVATE ../app)
target_link_libraries(tst_netaddress PRIVATE
    Qt6::Test
    SnmpB::warnings)
# netaddress.cpp calls getaddrinfo/inet_pton, which live in ws2_32 on Windows.
if(WIN32)
    target_link_libraries(tst_netaddress PRIVATE ws2_32)
endif()
add_test(NAME unit-netaddress COMMAND tst_netaddress)

add_executable(tst_tablewalk unit/tst_tablewalk.cpp)
target_include_directories(tst_tablewalk PRIVATE ../app)
target_link_libraries(tst_tablewalk PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-tablewalk COMMAND tst_tablewalk)


# OID helpers: arc display and longest-prefix node resolution for Go to OID.
add_executable(tst_miboidutil unit/tst_miboidutil.cpp)
target_include_directories(tst_miboidutil PRIVATE ../app)
target_link_libraries(tst_miboidutil PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-miboidutil COMMAND tst_miboidutil)

# Notification command hook: JSON payload, direct command splitting, and one
# real child process on POSIX.
add_executable(tst_traphook unit/tst_traphook.cpp ../app/traphook.cpp)
target_include_directories(tst_traphook PRIVATE ../app)
target_link_libraries(tst_traphook PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-traphook COMMAND tst_traphook)


# Notification suppression rules: OID subtree, source and varbind matching.
add_executable(tst_trapfilter unit/tst_trapfilter.cpp ../app/trapfilter.cpp)
target_include_directories(tst_trapfilter PRIVATE ../app)
target_link_libraries(tst_trapfilter PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-trapfilter COMMAND tst_trapfilter)

# Safe MIB repairs: odd comment dash runs and underscores in identifiers.
add_executable(tst_mibreparer unit/tst_mibreparer.cpp ../app/mibreparer.cpp)
target_include_directories(tst_mibreparer PRIVATE ../app)
target_link_libraries(tst_mibreparer PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-mibreparer COMMAND tst_mibreparer)
# The agent simulator's responder (agentsimulator.h): GET/GETNEXT/GETBULK semantics
# without sockets, because every fault test built on the tool measures
# against these.
add_executable(tst_agentsimulator unit/tst_agentsimulator.cpp)
target_link_libraries(tst_agentsimulator PRIVATE
    Qt6::Test
    snmpb_agentsimresponder
    SnmpB::warnings)

# Adapter #2's golden walk (ADR 0010 stage 5): the net-snmp engine
# against the same in-process agent the dialog's wire half serves.
add_executable(tst_netsnmpengine unit/tst_netsnmpengine.cpp)
target_link_libraries(tst_netsnmpengine PRIVATE
    Qt6::Test Qt6::Network
    snmpb_netsnmpengine
    snmpb_agentsimresponder snmpb_agentsimresponderwire
    snmpb_netsnmpruntime
    SnmpB::netsnmp
    SnmpB::warnings)
add_test(NAME unit-netsnmpengine COMMAND tst_netsnmpengine)

# Runtime set-up contract with net-snmp: the certificate index persisted
# for the transient TLS staging tree must be discarded at startup.
add_executable(tst_netsnmpruntime unit/tst_netsnmpruntime.cpp)
target_link_libraries(tst_netsnmpruntime PRIVATE
    Qt6::Test
    SnmpB::netsnmp
    SnmpB::warnings)
add_dependencies(tst_netsnmpruntime snmpb)
target_compile_definitions(tst_netsnmpruntime PRIVATE
    SNMPB_TEST_APPLICATION="$<TARGET_FILE:snmpb>")
add_test(NAME unit-netsnmpruntime COMMAND tst_netsnmpruntime)

# TLS client preparation against a local openssl s_server: pin, minimum
# version and key passphrase handling. Skips when the openssl CLI is
# absent.
add_executable(tst_tlsclient unit/tst_tlsclient.cpp)
target_link_libraries(tst_tlsclient PRIVATE
    Qt6::Test Qt6::Network
    snmpb_tlsclient
    snmpb_netsnmpruntime
    SnmpB::netsnmp
    SnmpB::warnings)
add_test(NAME unit-tlsclient COMMAND tst_tlsclient)

# The agent simulator's notification sender, model level (ADR 0010
# stage 2): the preset mapping, the drop rule and the net-snmp shapes
# the dialog sends. The library link brings the net-snmp headers and
# the runtime the model's build pins call for.
add_executable(tst_agentsimsender unit/tst_agentsimsender.cpp)
target_link_libraries(tst_agentsimsender PRIVATE
    Qt6::Test
    snmpb_agentsimsender
    SnmpB::warnings)
add_test(NAME unit-agentsimsender COMMAND tst_agentsimsender)
add_test(NAME unit-agentsimulator COMMAND tst_agentsimulator)

add_executable(tst_agentsimscenario unit/tst_agentsimscenario.cpp
    ../app/agentsimscenario.cpp)
target_include_directories(tst_agentsimscenario PRIVATE ../app)
target_link_libraries(tst_agentsimscenario PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-agentsimscenario COMMAND tst_agentsimscenario)

# The stage 3 round trip: the sender model (2b) fires v1/v2c traps and a
# v2c inform at the trap receiver's net-snmp implementation; the
# acknowledgement comes back to the sender's session.
add_executable(tst_netsnmptrapreceive unit/tst_netsnmptrapreceive.cpp)
target_link_libraries(tst_netsnmptrapreceive PRIVATE
    Qt6::Test
    snmpb_agentsimsender
    snmpb_netsnmptrapreceive
    SnmpB::warnings)
add_test(NAME unit-netsnmptrapreceive COMMAND tst_netsnmptrapreceive)

# The privileged trap-port path: spec parsing and the helper's argument
# grammar. The helper target exists only on Linux/Unix; the tests run on
# every platform and skip the process case where it is not built.
add_executable(tst_privilegedports unit/tst_privilegedports.cpp)
target_link_libraries(tst_privilegedports PRIVATE
    Qt6::Test
    snmpb_privilegedports
    SnmpB::warnings)
if(UNIX AND NOT APPLE)
    target_compile_definitions(tst_privilegedports PRIVATE
        SNMPB_PORTHELPER_PATH="$<TARGET_FILE:snmpb-porthelper>")
    add_dependencies(tst_privilegedports snmpb-porthelper)
endif()
add_test(NAME unit-privilegedports COMMAND tst_privilegedports)

# The varbind decoder must refuse integers a long cannot hold (patch 0009):
# hand-built BER blobs straight into snmp_parse_vb, the same call the
# message decoder makes.
# The per-installation SNMPv3 engine identity: stable once generated,
# unique per installation, and respectful of a pre-seeded value. Header
# only; Qt Core suffices.
add_executable(tst_engineid unit/tst_engineid.cpp)
target_include_directories(tst_engineid PRIVATE ../app)
target_link_libraries(tst_engineid PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-engineid COMMAND tst_engineid)
add_executable(tst_mibpreloads unit/tst_mibpreloads.cpp)
target_include_directories(tst_mibpreloads PRIVATE ../app)
target_link_libraries(tst_mibpreloads PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-mibpreloads COMMAND tst_mibpreloads)

# The permission contract of the credential-bearing data files (agents.ini,
# usm_users.dat): RestrictToOwner tightens a permissive file, is a no-op on
# an already restricted one, and reports a missing file. Header-only; the
# Windows cases skip because the enforcement there is the inherited ACL.
add_executable(tst_secureconfig unit/tst_secureconfig.cpp)
target_include_directories(tst_secureconfig PRIVATE ../app)
target_link_libraries(tst_secureconfig PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-secureconfig COMMAND tst_secureconfig)
set_tests_properties(unit-secureconfig PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The credential-file envelope (AES-256-GCM, OpenSSL): round trips, and
# every rejection path -- wrong key, wrong purpose, tampering, truncation.
# Pure crypto; no OS store involved, so this runs identically everywhere.
add_executable(tst_filecrypto unit/tst_filecrypto.cpp)
target_include_directories(tst_filecrypto PRIVATE ../app)
# The snmpb_credentials library carries the platform store dependencies
# (Security/framework, crypt32, libsecret); the tests link it instead of
# re-listing its sources and deps here.
target_link_libraries(tst_filecrypto PRIVATE
    Qt6::Test
    snmpb_credentials)
add_test(NAME unit-filecrypto COMMAND tst_filecrypto)
set_tests_properties(unit-filecrypto PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The at-rest policy bridging plaintext readers/writers to the encrypted
# files, with the OS secret store behind them. The store decides which
# contract branch each case exercises; both branches are correct behaviour
# on their respective machines (see the file's header).
add_executable(tst_protectedstore unit/tst_protectedstore.cpp
    ../app/apppaths.cpp)
target_include_directories(tst_protectedstore PRIVATE ../app)
target_link_libraries(tst_protectedstore PRIVATE
    Qt6::Test
    snmpb_credentials)
add_test(NAME unit-protectedstore COMMAND tst_protectedstore)
set_tests_properties(unit-protectedstore PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# Value presentation: the octet-string text/hex decision, durations, enums and
# the raw scalar. No agent and no MIB tree involved.
add_executable(tst_value unit/tst_value.cpp)
target_link_libraries(tst_value PRIVATE
    Qt6::Test
    Qt6::Gui
    snmpb_value
    SnmpB::warnings)
add_test(NAME unit-value COMMAND tst_value)
set_tests_properties(unit-value PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The SET value parser: the inverse of the formatter, and it must accept every
# form the formatter produces (enum labels, durations, hex blobs, grouped
# digits) plus the plain machine forms.
add_executable(tst_valueparser unit/tst_valueparser.cpp)
target_link_libraries(tst_valueparser PRIVATE
    Qt6::Test
    snmpb_value
    SnmpB::warnings)
add_test(NAME unit-valueparser COMMAND tst_valueparser)
set_tests_properties(unit-valueparser PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# Export writers: quoting, encoding and 64-bit fidelity.
add_executable(tst_export unit/tst_export.cpp)
target_link_libraries(tst_export PRIVATE
    Qt6::Test
    snmpb_export
    SnmpB::warnings)
add_test(NAME unit-export COMMAND tst_export)
set_tests_properties(unit-export PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# Query result models: OID normalisation, duplicate collapse, the filter proxy
# and the table matrix. Core only, so this runs without a display server.
add_executable(tst_querymodels unit/tst_querymodels.cpp)
target_link_libraries(tst_querymodels PRIVATE
    Qt6::Test
    snmpb_query
    SnmpB::warnings)
add_test(NAME unit-querymodels COMMAND tst_querymodels)

# MIB backend: lookups, tree navigation, types and value rendering. This is the
# harness the net-snmp backend is checked against (ADR 0001). It uses only the
# interface, so it builds whichever backend is linked.
add_executable(tst_mibbackend unit/tst_mibbackend.cpp)
target_link_libraries(tst_mibbackend PRIVATE
    Qt6::Test
    Qt6::Gui
    snmpb_mib
    SnmpB::warnings)
add_dependencies(tst_mibbackend snmpb)
target_compile_definitions(tst_mibbackend PRIVATE
    SNMPB_TEST_APPLICATION="$<TARGET_FILE:snmpb>"
    SNMPB_TEST_MIB_DIR="${SNMPB_MIB_DIR}")
add_test(NAME unit-mibbackend COMMAND tst_mibbackend)

# MIB source encodings: UTF-8, UTF-8 BOM, UTF-16 LE/BE and ISO-8859-1,
# through the decoder and the real backend.
add_executable(tst_mibencoding unit/tst_mibencoding.cpp)
target_link_libraries(tst_mibencoding PRIVATE
    Qt6::Test
    snmpb_mib
    SnmpB::warnings)
target_compile_definitions(tst_mibencoding PRIVATE
    SNMPB_TEST_MIB_DIR="${SNMPB_MIB_DIR}")
add_test(NAME unit-mibencoding COMMAND tst_mibencoding)

# Device snapshot compare: JSON round trip, diff, CSV and HTML reports.
add_executable(tst_devicesnapshot unit/tst_devicesnapshot.cpp
    ../app/devicesnapshot.cpp)
target_include_directories(tst_devicesnapshot PRIVATE ../app)
target_link_libraries(tst_devicesnapshot PRIVATE
    Qt6::Test
    snmpb_export
    SnmpB::warnings)
add_test(NAME unit-devicesnapshot COMMAND tst_devicesnapshot)

# Recording import: SnmpB CSV export and snapshot/result JSON.
add_executable(tst_recordingimport unit/tst_recordingimport.cpp)
target_link_libraries(tst_recordingimport PRIVATE
    Qt6::Test
    SnmpB::warnings)
target_sources(tst_recordingimport PRIVATE ../app/recordingimport.cpp)
target_include_directories(tst_recordingimport PRIVATE ../app)
add_test(NAME unit-recordingimport COMMAND tst_recordingimport)

# System ping/traceroute command builders.
add_executable(tst_nettools unit/tst_nettools.cpp)
target_link_libraries(tst_nettools PRIVATE
    Qt6::Test
    SnmpB::warnings)
target_sources(tst_nettools PRIVATE ../app/nettools.cpp)
target_include_directories(tst_nettools PRIVATE ../app)
add_test(NAME unit-nettools COMMAND tst_nettools)

# Varbind rendering: the engine's value/name layer against hand-built
# varbinds and the shipped MIB tree (vbview.cpp).
add_executable(tst_vbview unit/tst_vbview.cpp)
target_link_libraries(tst_vbview PRIVATE
    Qt6::Test
    snmpb_vbview
    SnmpB::warnings)
target_compile_definitions(tst_vbview PRIVATE
    SNMPB_TEST_MIB_DIR="${SNMPB_MIB_DIR}")
add_test(NAME unit-vbview COMMAND tst_vbview)

# The table column rule (content-sized sections, one elastic column, a floor)
# is arithmetic over QFontMetrics, so it can be asserted without a real screen.
add_executable(tst_uimetrics unit/tst_uimetrics.cpp
    ${CMAKE_CURRENT_SOURCE_DIR}/../app/uimetrics.cpp)
target_include_directories(tst_uimetrics PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}/../app)
target_link_libraries(tst_uimetrics PRIVATE
    Qt6::Test
    Qt6::Widgets
    SnmpB::warnings)
add_test(NAME unit-uimetrics COMMAND tst_uimetrics)
# QTreeWidget needs a platform plugin; this one renders nothing.
set_tests_properties(unit-uimetrics PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The watch model and the bookmark store: change detection on the scalars
# the agent sent, failed refreshes keeping the last good value, duplicate
# refusals with reasons, and the stored lists round-tripping through
# QSettings. No agent and no screen involved.
add_executable(tst_watchbookmarks unit/tst_watchbookmarks.cpp)
target_link_libraries(tst_watchbookmarks PRIVATE
    Qt6::Test
    snmpb_watchbookmarks
    SnmpB::warnings)
add_test(NAME unit-watchbookmarks COMMAND tst_watchbookmarks)
set_tests_properties(unit-watchbookmarks PROPERTIES
    ENVIRONMENT "QT_QPA_PLATFORM=offscreen")

# The poll store: polls that cannot run are refused with reasons, samples
# are capped, statistics come from the raw scalars, edits keep the samples
# of surviving series, and the definitions round-trip through QSettings
# while the measurements stay out of them.
add_executable(tst_polls unit/tst_polls.cpp)
target_link_libraries(tst_polls PRIVATE
    Qt6::Test
    snmpb_polls
    SnmpB::warnings)
add_test(NAME unit-polls COMMAND tst_polls)

# Search-path lifecycle, i.e. the sequence the GUI actually performs.
add_executable(tst_mibbackend_paths unit/tst_mibbackend_paths.cpp)
target_link_libraries(tst_mibbackend_paths PRIVATE
    Qt6::Test
    snmpb_mib
    SnmpB::warnings)
target_compile_definitions(tst_mibbackend_paths PRIVATE
    SNMPB_TEST_MIB_DIR="${SNMPB_MIB_DIR}")
add_test(NAME unit-mibbackend-paths COMMAND tst_mibbackend_paths)

# Path spelling: the settings file, the Preferences list and net-snmp all show
# the same strings, so "bin/../share/snmpb/mibs" must never survive. AppPaths
# depends on QtCore only, so the source is compiled straight into the test
# rather than the whole GUI library being linked.
add_executable(tst_paths unit/tst_paths.cpp
    ${CMAKE_CURRENT_SOURCE_DIR}/../app/apppaths.cpp)
target_include_directories(tst_paths PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}/../app)
target_link_libraries(tst_paths PRIVATE
    Qt6::Test
    SnmpB::warnings)
add_test(NAME unit-paths COMMAND tst_paths)

# Discovery scan targets: the host addresses of the computer's own IPv4
# subnets, and ff02::1 with its interface named (a link-local address
# belongs to one link; without the interface macOS refuses the second
# send). The choice is header-only over QtCore and QtNetwork, so the test
# compiles it directly instead of linking the GUI library.
add_executable(tst_discoverytargets unit/tst_discoverytargets.cpp)
target_include_directories(tst_discoverytargets PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}/../app)
target_link_libraries(tst_discoverytargets PRIVATE
    Qt6::Test
    Qt6::Network
    SnmpB::warnings)
add_test(NAME unit-discoverytargets COMMAND tst_discoverytargets)

# Discovery wire: RFC 3414 v3 discovery probe layout and Report parsing.
add_executable(tst_discoverywire unit/tst_discoverywire.cpp)
target_link_libraries(tst_discoverywire PRIVATE
    Qt6::Test
    snmpb_netsnmpengine
    snmpb_netsnmpruntime
    SnmpB::netsnmp
    SnmpB::warnings)
add_test(NAME unit-discoverywire COMMAND tst_discoverywire)

# The shipped tree has to be self-consistent: everything reachable from
# mibs/CORE.list must be present and parseable.  A mangled or partially
# installed tree is then a build failure rather than a user's unresolved node.
find_package(Python3 QUIET COMPONENTS Interpreter)
if(Python3_Interpreter_FOUND)
    add_test(NAME tree-mib-closure
        COMMAND ${Python3_EXECUTABLE} "${PROJECT_SOURCE_DIR}/tools/mib-closure.py"
                --mib-dir "${SNMPB_MIB_DIR}" --check)
else()
    message(STATUS "Python 3 not found: MIB closure test disabled")
endif()


# Catalog audit: a plural form lost by an edit, or a translation refill
# that stopped halfway, is invisible until one locale renders the wrong
# plural at runtime. Same soft-missing rule as the MIB closure test.
if(Python3_Interpreter_FOUND)
    add_test(NAME ts-l10n-audit
        COMMAND ${Python3_EXECUTABLE} "${PROJECT_SOURCE_DIR}/tools/ts-audit.py"
        WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}")
    add_test(NAME manual-parity
        COMMAND ${Python3_EXECUTABLE} "${PROJECT_SOURCE_DIR}/tools/manual-parity.py"
        WORKING_DIRECTORY "${PROJECT_SOURCE_DIR}")
endif()
# Headless CLI smoke: the --cli branch must run before QApplication and
# print its usage without needing a display or an agent.
add_test(NAME cli-help COMMAND $<TARGET_FILE:snmpb> --cli help)
# CLI MIB verifier: parse a bundled module with its dependency directory.
add_test(NAME cli-verify-mib COMMAND $<TARGET_FILE:snmpb> --cli verify-mib
    --file ${PROJECT_SOURCE_DIR}/mibs/ietf/SNMPv2-MIB
    --mib-path ${PROJECT_SOURCE_DIR}/mibs/ietf --json)
# --strict reports every net-snmp warning but fails only parse and import
# errors: the bundled SNMPv2-MIB parses clean with warnings, so it must
# exit 0 (this is the severity-mapping regression test).
add_test(NAME cli-verify-mib-strict COMMAND $<TARGET_FILE:snmpb> --cli verify-mib
    --strict --file ${PROJECT_SOURCE_DIR}/mibs/ietf/SNMPv2-MIB
    --mib-path ${PROJECT_SOURCE_DIR}/mibs/ietf --json)
# A module that does not parse still fails under --strict.
add_test(NAME cli-verify-mib-strict-missing
    COMMAND $<TARGET_FILE:snmpb> --cli verify-mib --strict
    --file ${PROJECT_SOURCE_DIR}/mibs/ietf/NO-SUCH-MODULE
    --mib-path ${PROJECT_SOURCE_DIR}/mibs/ietf --json)
set_tests_properties(cli-verify-mib-strict-missing PROPERTIES WILL_FAIL TRUE)
# The bundled collection root contains ietf/ and the other packs as
# subdirectories; --mib-path must resolve imports from it recursively.
add_test(NAME cli-verify-mib-root-path
    COMMAND $<TARGET_FILE:snmpb> --cli verify-mib
    --file ${PROJECT_SOURCE_DIR}/mibs/ietf/SNMPv2-MIB
    --mib-path ${PROJECT_SOURCE_DIR}/mibs --json)
# Every --json run prints exactly one document; the net-tool commands get
# that contract checked end to end against a loopback target.
add_test(NAME cli-ping-json
    COMMAND ${Python3_EXECUTABLE} ${PROJECT_SOURCE_DIR}/tools/cli-json-contract.py
        $<TARGET_FILE:snmpb> ping --host 127.0.0.1 --json)
# Why tests/tools has no CTest entry: mibdump is a manual instrument for
# comparing whole-tree MIB dumps against tools/mib-golden-diff.py. It needs a
# human reading the diff, so a CTest wiring would either flake on the runners
# or pass trivially; it is built and run by hand when a net-snmp or MIB-set
# change needs it.

# Whole-tree dump used to diff two MIB compilers against each other.  Not a
# test: it is the input to tools/mib-golden-diff.py, which is what decides
# whether the replacement backend is actually equivalent.
add_executable(mibdump tools/mibdump.cpp
    # --all orders modules through the importer exactly as the
    # application loads a MIB directory; mibindex/miblint are GUI-side
    # sources, compiled in directly the same way tst_mibindex does it.
    ../app/mibindex.cpp ../app/miblint.cpp)
target_link_libraries(mibdump PRIVATE
    Qt6::Core
    snmpb_mib
    SnmpB::warnings)
target_compile_definitions(mibdump PRIVATE
    SNMPB_MIB_DIR_DEFAULT="${SNMPB_MIB_DIR}")
