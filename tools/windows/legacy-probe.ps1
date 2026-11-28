# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Prove that an installed SnmpB can use SNMPv3 DES privacy.
#
# OpenSSL 3 keeps DES and RC4 in the legacy provider, a module file that
# libcrypto loads at run time from the directory OPENSSL_MODULES names, else
# from its compiled-in build prefix, which is not the one a user has. The
# application points OPENSSL_MODULES at its own bin directory
# (app/main.cpp); this script checks the exact call sequence snmp++ uses for
# DES (src/auth_priv.cpp): OSSL_PROVIDER_load("legacy") followed by
# EVP_CIPHER_fetch("DES-CBC").
#
# Run it as a child process (CI does; `pwsh -NoProfile -File <this file>`)
# wherever a later step needs the files unlocked again: a P/Invoked DLL stays
# mapped for the life of its host process, and for as long the Windows
# Installer cannot remove it.
#
#     pwsh -NoProfile -File tools/windows/legacy-probe.ps1 [-Bin <dir>]

param([string]$Bin = 'C:\Program Files\SnmpB\bin')

if (-not (Test-Path "$Bin\libcrypto-3-x64.dll")) {
    Write-Error "libcrypto-3-x64.dll not found in $Bin"
    exit 1
}
if (-not (Test-Path "$Bin\legacy.dll")) {
    Write-Error "legacy.dll not found in $Bin"
    exit 1
}

# The module search and the DLL search both resolve inside the install.
$env:OPENSSL_MODULES = $Bin
$env:PATH = "$Bin;$env:PATH"

Add-Type -TypeDefinition @'
    using System;
    using System.Runtime.InteropServices;
    public static class OsslProbe {
        [DllImport("libcrypto-3-x64.dll", CallingConvention = CallingConvention.Cdecl)]
        public static extern IntPtr OSSL_PROVIDER_load(IntPtr handle,
            [MarshalAs(UnmanagedType.LPStr)] string name);
        [DllImport("libcrypto-3-x64.dll", CallingConvention = CallingConvention.Cdecl)]
        public static extern int OSSL_PROVIDER_unload(IntPtr provider);
        [DllImport("libcrypto-3-x64.dll", CallingConvention = CallingConvention.Cdecl)]
        public static extern IntPtr EVP_CIPHER_fetch(IntPtr ctx,
            [MarshalAs(UnmanagedType.LPStr)] string algorithm, IntPtr properties);
        [DllImport("libcrypto-3-x64.dll", CallingConvention = CallingConvention.Cdecl)]
        public static extern void EVP_CIPHER_free(IntPtr cipher);
    }
'@

$prov = [OsslProbe]::OSSL_PROVIDER_load([IntPtr]::Zero, 'legacy')
if ($prov -eq [IntPtr]::Zero) {
    Write-Error 'legacy provider did not load; SNMPv3 DES would fail'
    exit 1
}

$des = [OsslProbe]::EVP_CIPHER_fetch([IntPtr]::Zero, 'DES-CBC', [IntPtr]::Zero)
if ($des -eq [IntPtr]::Zero) {
    Write-Error 'DES-CBC unavailable after loading the legacy provider'
    exit 1
}

Write-Output "loaded: the legacy provider in $Bin serves DES-CBC"
[OsslProbe]::EVP_CIPHER_free($des)
[OsslProbe]::OSSL_PROVIDER_unload($prov)
exit 0
