@echo off
REM SPDX-FileCopyrightText: 2026 SnmpB contributors
REM SPDX-License-Identifier: GPL-2.0-or-later
REM
REM Build net-snmp for Windows/MSVC and install it as a development tree.
REM
REM     tools\netsnmp-build.cmd
REM
REM Why this exists: net-snmp has shipped no official Windows binaries since
REM 5.7.0 and there is no vcpkg port, so the >= 5.9 the project requires has
REM to be built from source. snmpb uses net-snmp as the MIB compiler and the
REM value renderer today; the SNMP wire is snmp++'s. ADR 0010 moves the wire
REM to net-snmp as well, and the TLS transports need OpenSSL in the library.
REM Until that lands, the default build stays OpenSSL-free; set
REM NETSNMP_WITH_SSL=1 (with OPENSSL_ROOT_DIR, as tools/snmppp-build.cmd
REM requires) to add --with-ssl.
REM
REM The link type is DYNAMIC on purpose: the win32 static build links the
REM static CRT (/MT) while the rest of the application uses /MD, and the
REM MIB-compiler API passes malloc'd buffers across that boundary -- two CRTs
REM in one process is heap corruption waiting for its test case. The DLL
REM build uses the process-wide CRT.
REM
REM Inputs:  %NETSNMP_VERSION%  (default 5.9.5.2, the version the lab runs)
REM          %NETSNMP_TARBALL%  (default: downloaded from SourceForge)
REM          %NETSNMP_PREFIX%   (default c:/netsnmp)
REM          Perl on PATH       (the win32 build is driven by Perl scripts)
REM          %NETSNMP_WITH_SSL%  1 = build the TLS transports (--with-ssl);
REM                              requires OPENSSL_ROOT_DIR (vcpkg tree)
REM Output:  %NETSNMP_PREFIX% with bin\netsnmp.dll, lib\netsnmp.lib and the
REM          headers under include\. Point NETSNMP_ROOT at the prefix for
REM          CMake, and ship the DLLs beside snmpb.exe.

setlocal enableextensions
set VERSION=%NETSNMP_VERSION%
if "%VERSION%"=="" set VERSION=5.9.5.2
set PREFIX=%NETSNMP_PREFIX%
if "%PREFIX%"=="" set PREFIX=c:/netsnmp
set TARBALL=%NETSNMP_TARBALL%

where perl >nul 2>&1
if errorlevel 1 (
  echo perl not found on PATH -- the net-snmp win32 build is driven by Perl.
  echo e.g. Strawberry Perl, or the portable one vcpkg downloads under
  echo %%VCPKG_ROOT%%\downloads\tools\perl.
  exit /b 1
)
if not defined VCINSTALLDIR (
  echo Run this from a VS command prompt ^(vcvars64.bat^), or call it after
  echo "C:\Program Files (x86)\Microsoft Visual Studio\2022\BuildTools\VC\Auxiliary\Build\vcvars64.bat"
  exit /b 1
)

set WORK=%TEMP%\netsnmp-%VERSION%
mkdir "%WORK%" 2>nul

REM Set before the block that uses it: cmd expands %VAR% when it parses a
REM whole parenthesized block, so a variable assigned inside the same block
REM reads as empty (the first run died on `curl -o ""` exactly there).
set TARBALL=%NETSNMP_TARBALL%
if "%TARBALL%"=="" set "TARBALL=%WORK%\net-snmp-%VERSION%.tar.gz"

if not exist "%TARBALL%" (
  echo downloading net-snmp %VERSION%
    curl.exe -fsSL --retry 3 -o "%TARBALL%" ^
    "https://downloads.sourceforge.net/project/net-snmp/net-snmp/%VERSION%/net-snmp-%VERSION%.tar.gz"
  if errorlevel 1 exit /b 1
)

REM The content is pinned, whatever supplied it: this download, or a
REM NETSNMP_TARBALL copy from a cache or another machine. A corrupt or
REM HTML "error page" tarball must fail here with a message, not as a
REM mystery in the unpacker or the build. Re-pin this hash together with
REM NETSNMP_VERSION.
set NETSNMP_SHA256=16707719f833184a4b72835dac359ae188123b06b5e42817c00790d7dc1384bf
powershell -NoProfile -Command "if ((Get-FileHash -Algorithm SHA256 '%TARBALL%').Hash -ne '%NETSNMP_SHA256%') { Write-Host 'net-snmp tarball hash mismatch: delete it and retry, or point NETSNMP_TARBALL at a fresh copy of %VERSION%'; exit 1 }" || exit /b 1

echo extracting
if exist "%WORK%\net-snmp-%VERSION%" rmdir /s /q "%WORK%\net-snmp-%VERSION%"
"C:\Program Files\7-Zip\7z.exe" x -y -o"%WORK%" "%TARBALL%" -bso0 -bsp0 || exit /b 1
"C:\Program Files\7-Zip\7z.exe" x -y -o"%WORK%" "%WORK%\net-snmp-%VERSION%.tar" -bso0 -bsp0 || exit /b 1

REM Apply from inside the extracted root: the patch paths are relative to it.
REM All patches in name order -- the same convention as tools/snmppp-build.cmd.
pushd "%WORK%\net-snmp-%VERSION%"
for %%P in ("%~dp0..\patches\net-snmp\0*.patch") do (
  echo applying %%~nxP
  git apply "%%~P" || (popd & exit /b 1)
)
popd

pushd "%WORK%\net-snmp-%VERSION%\win32"

REM The TLS transports (tlstcp/dtlsudp) are compiled only with OpenSSL in the
REM library, and TSM registration follows (patches/net-snmp/0002). Opt-in
REM until the wire lands on net-snmp (ADR 0010).
set SSLARGS=
if not defined NETSNMP_WITH_SSL goto sslargs-done
if not defined OPENSSL_ROOT_DIR (
  echo NETSNMP_WITH_SSL=1 needs OPENSSL_ROOT_DIR -- the vcpkg installed tree
  echo tools\snmppp-build.cmd also requires.
  exit /b 1
)
if not exist "%OPENSSL_ROOT_DIR%\include\openssl\ssl.h" (
  echo OPENSSL_ROOT_DIR has no include\openssl\ssl.h -- not an OpenSSL tree.
  exit /b 1
)
set "SSLARGS=--with-ssl --with-sslincdir=%OPENSSL_ROOT_DIR%\include --with-ssllibdir=%OPENSSL_ROOT_DIR%\lib"
:sslargs-done

echo configuring
perl Configure --with-sdk --config=release --linktype=dynamic --with-ipv6 %SSLARGS% --prefix="%PREFIX%" > configure.out 2>&1
if errorlevel 1 type configure.out & popd & exit /b 1

echo building
nmake /nologo clean > clean.out 2>&1
nmake /nologo > make.out 2>&1
if errorlevel 1 (
  rem "head" does not exist in cmd; the full match list is short enough
  rem to print, and truncating a failure report hides the first error.
  findstr /n "error" make.out
  popd & exit /b 1
)

echo installing to %PREFIX%
nmake /nologo install > install.out 2>&1 || (popd & exit /b 1)
nmake /nologo install_devel > install_devel.out 2>&1 || (popd & exit /b 1)
popd

if not exist "%PREFIX:/=\%\lib\netsnmp.lib" (
  echo netsnmp.lib not found under %PREFIX% -- build did not install
  exit /b 1
)
echo OK: net-snmp %VERSION% installed under %PREFIX%
echo Point CMake at it with -DNETSNMP_ROOT=%PREFIX%
