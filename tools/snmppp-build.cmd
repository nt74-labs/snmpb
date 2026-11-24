@echo off
REM SPDX-FileCopyrightText: 2026 SnmpB contributors
REM SPDX-License-Identifier: GPL-2.0-or-later
REM
REM Build the pinned snmp++ release for Windows/MSVC with the patches in
REM patches/snmp++/ -- the Windows twin of tools/snmppp-build.sh.
REM
REM     set OPENSSL_ROOT_DIR=C:\path\to\vcpkg\installed\x64-windows
REM     tools\snmppp-build.cmd
REM
REM The result is a static snmp++_static library with:
REM   - no Snmp_pp namespace (the application's sources use the global names
REM     -- the same OPTION_NAMESPACE=OFF the Unix builds use);
REM   - the stream-client and TSM fixes in patches/snmp++/ (TCP reconnect,
REM     TLS target follow and bounded handshake, TSM response matching, zero
REM     msgID and engine-table entries). The select() vs poll() distinction
REM     of the Unix builds does not apply: Windows has no poll(), the win32
REM     code path uses select() by construction.
REM
REM The tarball is pinned by SHA-256, the same digest the .sh checks, so a
REM changed download is a build failure, not a silent difference between
REM one developer's machine and another's.
REM
REM Inputs:  %SNMPB_DEPS_PREFIX%   (default c:/snmpb-deps)
REM          %OPENSSL_ROOT_DIR%    (required -- vcpkg's installed tree)
REM Output:  %SNMPB_DEPS_PREFIX% with the CMake config package that
REM          find_package(snmp++) resolves.

setlocal enableextensions
set VERSION=4.0.2
set URL=https://www.agentpp.com/download/snmp++-%VERSION%.tar.gz
set SHA256=7d6fd601d2f8858762d4d6100e94c89c7227ec88313c29afeb312dbec77d9779
set PREFIX=%SNMPB_DEPS_PREFIX%
if "%PREFIX%"=="" set PREFIX=c:/snmpb-deps

if not defined VCINSTALLDIR (
  echo Run this from a VS command prompt ^(vcvars64.bat^).
  exit /b 1
)
if not defined OPENSSL_ROOT_DIR (
  echo OPENSSL_ROOT_DIR must point at the OpenSSL install ^(vcpkg's
  echo installed\x64-windows tree works^).
  exit /b 1
)

set HERE=%~dp0
set WORK=%TEMP%\snmpb-snmppp-%VERSION%
mkdir "%WORK%" 2>nul

if not exist "%WORK%\snmp++-%VERSION%.tar.gz" (
  echo downloading %URL%
  curl.exe -fsSL --max-time 120 "%URL%" -o "%WORK%\snmp++-%VERSION%.tar.gz" || exit /b 1
)

echo verifying SHA-256
for /f "delims=" %%H in ('powershell.exe -NoProfile -Command "(Get-FileHash -Algorithm SHA256 '%WORK%\snmp++-%VERSION%.tar.gz').Hash.ToLower()"') do set GOT=%%H
if /i not "%GOT%"=="%SHA256%" (
  echo SHA-256 mismatch: expected %SHA256%, got %GOT%
  exit /b 1
)

echo extracting
if exist "%WORK%\snmp++-%VERSION%" rmdir /s /q "%WORK%\snmp++-%VERSION%"
"C:\Program Files\7-Zip\7z.exe" x -y -o"%WORK%" "%WORK%\snmp++-%VERSION%.tar.gz" -bso0 -bsp0 || exit /b 1
"C:\Program Files\7-Zip\7z.exe" x -y -o"%WORK%" "%WORK%\snmp++-%VERSION%.tar" -bso0 -bsp0 || exit /b 1

pushd "%WORK%\snmp++-%VERSION%"
for %%P in ("%HERE%..\patches\snmp++\0001-tcp-client-reconnect.patch" ^
            "%HERE%..\patches\snmp++\0002-tls-client.patch" ^
            "%HERE%..\patches\snmp++\0003-tsm-response.patch" ^
            "%HERE%..\patches\snmp++\0004-v3-zero-msgid.patch" ^
            "%HERE%..\patches\snmp++\0005-tsm-engine-table.patch" ^
            "%HERE%..\patches\snmp++\0006-msvc-transport-includes.patch") do (
  echo applying %%~nxP
  git apply "%%~P" || (popd & exit /b 1)
)

echo configuring
cmake -B build -S . ^
  -DCMAKE_BUILD_TYPE=Release ^
  -DCMAKE_INSTALL_PREFIX="%PREFIX%" ^
  -DBUILD_SHARED_LIBS=OFF ^
  -DOPTION_NAMESPACE=OFF ^
  -DOPTION_OPENSSL=ON ^
  -DOPENSSL_ROOT_DIR="%OPENSSL_ROOT_DIR%" || (popd & exit /b 1)

echo building
cmake --build build --config Release --parallel || (popd & exit /b 1)

echo installing to %PREFIX%
cmake --install build --config Release || (popd & exit /b 1)
popd

if not exist "%PREFIX:/=\%\lib\cmake\snmp++\snmp++Config.cmake" (
  echo snmp++Config.cmake not found under %PREFIX%
  exit /b 1
)
echo OK: snmp++ %VERSION% installed under %PREFIX%
echo Point CMake at it with -DCMAKE_PREFIX_PATH=%PREFIX%
