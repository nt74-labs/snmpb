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
$ErrorActionPreference = "Stop"

$vcvars = "C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat"
if (-not (Test-Path $vcvars)) { throw "MSVC environment not found: $vcvars" }

# Import the MSVC environment into this shell: cmd prints it after the call.
cmd /c "`"$vcvars`" >nul && set" | ForEach-Object {
    if ($_ -match '^([^=]+)=(.*)$') { Set-Item -Path "env:$($Matches[1])" -Value $Matches[2] }
}

$env:OPENSSL_ROOT_DIR = "C:\vcpkg\installed\x64-windows"
$env:OPENSSL_SSL_LIBRARY = "C:/vcpkg/installed/x64-windows/lib/libssl.lib"
$env:OPENSSL_CRYPTO_LIBRARY = "C:/vcpkg/installed/x64-windows/lib/libcrypto.lib"
$env:PATH = "C:\Qt\6.12.1\msvc2022_64\bin;C:\netsnmp\bin;C:\vcpkg\installed\x64-windows\bin;$env:PATH"

cmake --preset ci-windows
if ($LASTEXITCODE -ne 0) { throw "configure failed" }

cmake --build --preset ci-windows --parallel
if ($LASTEXITCODE -ne 0) { throw "build failed" }

ctest --preset ci-windows --timeout 180 --output-on-failure --no-tests=error
if ($LASTEXITCODE -ne 0) { throw "tests failed" }
