# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# The Windows gate, on a self-hosted Windows runner.
#
# The build host already carries the toolchain these steps need (MSVC 2022, the
# archive Qt 6.12.1, net-snmp and OpenSSL from vcpkg), so the job builds the
# same tree the interactive rebuild builds: same preset, same variables.
# Nothing is installed here; a missing dependency is a broken build host, and the
# build fails loudly instead of silently repairing it.
#
# Run it by hand on the Windows build host with the same command the job uses:
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools/windows/ci-build.ps1
#
# The preinstalled C:\netsnmp is a build-host responsibility: the GitHub
# lane rebuilds its own prefix whenever tools/netsnmp-build.cmd or the
# net-snmp patches change, but nothing here detects a stale prefix on
# this host. After any change to the net-snmp recipe, re-provision
# C:\netsnmp on the runner before trusting its lanes.
$ErrorActionPreference = "Stop"

# Toolchain locations. The defaults are the build host's paths; the
# SNMPB_* variables let another host reuse this script unchanged.
$vcvars    = if ($env:SNMPB_VCVARS)        { $env:SNMPB_VCVARS }        else { "C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat" }
$qtRoot    = if ($env:SNMPB_QT_ROOT)       { $env:SNMPB_QT_ROOT }       else { "C:\Qt\6.12.1\msvc2022_64" }
$snmpRoot  = if ($env:SNMPB_NETSNMP_ROOT)  { $env:SNMPB_NETSNMP_ROOT }  else { "C:\netsnmp" }
$depsPref  = if ($env:SNMPB_DEPS_PREFIX)   { $env:SNMPB_DEPS_PREFIX }   else { "C:\vcpkg\installed\x64-windows" }
# Python 3 runs the ctest harness scripts (mib closure, catalog audit,
# manual parity, JSON contract). A PATH search for it is a moving
# target: runner versions rebuild the job environment and per-user
# installs put it outside the search paths, while find_package's QUIET
# mode turned every miss into three silently skipped tests. Pin it like
# every other build-host dependency and fail loudly when it is missing.
$pyExe     = if ($env:SNMPB_PYTHON)        { $env:SNMPB_PYTHON }        else { "C:\Python312\python.exe" }

if (-not (Test-Path $vcvars))              { throw "MSVC environment not found: $vcvars" }
if (-not (Test-Path "$qtRoot\bin"))        { throw "Qt not found: $qtRoot" }
if (-not (Test-Path "$snmpRoot\bin"))      { throw "net-snmp not found: $snmpRoot" }
if (-not (Test-Path "$depsPref\lib"))      { throw "dependency prefix not found: $depsPref" }
if (-not (Test-Path $pyExe)) {
    # A missing build-host dependency is a broken host, and the job's
    # own filesystem view is the first thing its diagnosis needs:
    # dump it once, then fail loudly.
    Write-Output "diag: user=$([System.Security.Principal.WindowsIdentity]::GetCurrent().Name) computer=$env:COMPUTERNAME"
    Write-Output "diag: C:\ content:"
    Get-ChildItem C:\ -ErrorAction SilentlyContinue |
        ForEach-Object { Write-Output "  $($_.Name) [$($_.LinkType)]" }
    Write-Output "diag: Test-Path C:\Python312 = $(Test-Path C:\Python312)"
    Write-Output "diag: C:\Python312 content:"
    Get-ChildItem C:\Python312 -ErrorAction SilentlyContinue |
        Select-Object -First 5 | ForEach-Object { Write-Output "  $($_.Name)" }
    throw "Python 3 not found: $pyExe"
}

# Import the MSVC environment into this shell: cmd prints it after the call.
cmd /c "`"$vcvars`" >nul && set" | ForEach-Object {
    if ($_ -match '^([^=]+)=(.*)$') { Set-Item -Path "env:$($Matches[1])" -Value $Matches[2] }
}

# CMake prefers forward slashes in -D paths; the GitHub windows job passes
# the same variables, so both gates run one recipe.
$depsFwd = $depsPref -replace '\\', '/'
$snmpFwd = $snmpRoot -replace '\\', '/'
$qtFwd   = $qtRoot   -replace '\\', '/'

$env:OPENSSL_ROOT_DIR = $depsFwd
$env:OPENSSL_SSL_LIBRARY = "$depsFwd/lib/libssl.lib"
$env:OPENSSL_CRYPTO_LIBRARY = "$depsFwd/lib/libcrypto.lib"
$env:PATH = "$qtRoot\bin;$snmpRoot\bin;$depsPref\bin;$env:PATH"

# The -D arguments must be quoted: Windows PowerShell 5.1 passes an
# unquoted -DNAME=$var token to a native command with the variable
$pyFwd = $pyExe -replace '\\', '/'
cmake --preset ci-windows "-DNETSNMP_ROOT=$snmpFwd" "-DCMAKE_PREFIX_PATH=$depsFwd;$qtFwd" "-DPython3_EXECUTABLE=$pyFwd"
if ($LASTEXITCODE -ne 0) { throw "configure failed" }

cmake --build --preset ci-windows --parallel
if ($LASTEXITCODE -ne 0) { throw "build failed" }

ctest --preset ci-windows --timeout 180 --output-on-failure --no-tests=error
if ($LASTEXITCODE -ne 0) { throw "tests failed" }
