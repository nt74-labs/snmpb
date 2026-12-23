# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
param(
    [string]$Exe = 'C:\Program Files\SnmpB\bin\snmpb.exe',
    [string]$HostAddress = '10.20.39.109',
    [int]$Port = 1161,
    [int]$TlsPort = 1163,
    [int]$TrapPort = 1162,
    [string]$CertDir = 'C:\Users\snmpbtest\snmpb-test-agent'
)

$ErrorActionPreference = 'Stop'
$agentText = 'SnmpB protocol test agent on stomcrdev02'
$script:Pass = 0
$script:Fail = 0
$script:Failures = New-Object System.Collections.Generic.List[string]

function Invoke-SnmpB {
    param([string[]]$Arguments)
    $out = [IO.Path]::GetTempFileName()
    $err = [IO.Path]::GetTempFileName()
    try {
        $p = Start-Process -FilePath $Exe -ArgumentList $Arguments -Wait -NoNewWindow -PassThru `
            -RedirectStandardOutput $out -RedirectStandardError $err
        $text = ''
        if (Test-Path $out) {
            $raw = Get-Content $out -Raw -ErrorAction SilentlyContinue
            if ($null -ne $raw) { $text = $raw }
        }
        return [pscustomobject]@{ ExitCode = $p.ExitCode; Output = $text }
    }
    finally {
        Remove-Item $out, $err -Force -ErrorAction SilentlyContinue
    }
}

function Record-Result {
    param([string]$Label, [bool]$Ok, [string]$Detail)
    if ($Ok) {
        $script:Pass++
        Write-Output "PASS $Label"
    }
    else {
        $script:Fail++
        $script:Failures.Add("$Label :: $Detail")
        Write-Output "FAIL $Label :: $Detail"
    }
}

function Test-Get {
    param([string]$Label, [string[]]$Arguments)
    $full = @('--cli', 'get', '--host', $HostAddress, '--oid', '1.3.6.1.2.1.1.1.0', '--json') + $Arguments
    $r = Invoke-SnmpB $full
    $ok = ($r.ExitCode -eq 0) -and ($r.Output -match [regex]::Escape($agentText))
    Record-Result $Label $ok "rc=$($r.ExitCode) out=$($r.Output.Trim())"
}

$auths = @(
    @('md5', 'MD5'),
    @('sha1', 'SHA-1'),
    @('sha224', 'SHA-224'),
    @('sha256', 'SHA-256'),
    @('sha384', 'SHA-384'),
    @('sha512', 'SHA-512')
)
$privs = @(
    @('des', 'DES'),
    @('aes128', 'AES-128'),
    @('aes192', 'AES-192'),
    @('aes256', 'AES-256')
)

# v1/v2c and transport coverage.
Test-Get 'v1 udp' @('--port', "$Port", '--version', '1', '--community', 'public')
Test-Get 'v2c udp' @('--port', "$Port", '--version', '2c', '--community', 'public')
Test-Get 'v2c tcp' @('--port', "$Port", '--version', '2c', '--transport', 'tcp', '--community', 'public')

# v3 noAuthNoPriv.
Test-Get 'v3 noauth udp' @('--port', "$Port", '--version', '3', '--security-level', 'noauth', '--user', 'u_noauth')
Test-Get 'v3 noauth tcp' @('--port', "$Port", '--version', '3', '--transport', 'tcp', '--security-level', 'noauth', '--user', 'u_noauth')

# v3 authNoPriv over UDP and TCP.
foreach ($a in $auths) {
    $an = $a[0]
    $argsUdp = @('--port', "$Port", '--version', '3', '--security-level', 'auth',
        '--user', "u_${an}_auth", '--auth', $an, '--auth-pass', 'authpass1')
    $argsTcp = @('--port', "$Port", '--version', '3', '--transport', 'tcp', '--security-level', 'auth',
        '--user', "u_${an}_auth", '--auth', $an, '--auth-pass', 'authpass1')
    Test-Get "v3 $an auth udp" $argsUdp
    Test-Get "v3 $an auth tcp" $argsTcp
}

# v3 authPriv: every supported auth x privacy pair over UDP and TCP.
foreach ($a in $auths) {
    $an = $a[0]
    foreach ($p in $privs) {
        $pn = $p[0]
        $argsUdp = @('--port', "$Port", '--version', '3', '--security-level', 'priv',
            '--user', "u_${an}_${pn}", '--auth', $an, '--auth-pass', 'authpass1',
            '--priv', $pn, '--priv-pass', 'privpass1')
        $argsTcp = @('--port', "$Port", '--version', '3', '--transport', 'tcp', '--security-level', 'priv',
            '--user', "u_${an}_${pn}", '--auth', $an, '--auth-pass', 'authpass1',
            '--priv', $pn, '--priv-pass', 'privpass1')
        Test-Get "v3 $an $pn udp" $argsUdp
        Test-Get "v3 $an $pn tcp" $argsTcp
    }
}

# TLS/TSM.
$tlsArgs = @('--port', "$TlsPort", '--version', '3', '--transport', 'tls',
    '--tls-ca', "$CertDir\ca.crt", '--tls-cert', "$CertDir\client-bundle.pem",
    '--tls-security-name', 'snmpb-client', '--tls-identity', $HostAddress)
Test-Get 'tls tsm get' $tlsArgs

$r = Invoke-SnmpB (@('--cli', 'walk', '--host', $HostAddress, '--oid', '1.3.6.1.2.1.1') + $tlsArgs)
Record-Result 'tls tsm walk' (($r.ExitCode -eq 0) -and ($r.Output -match [regex]::Escape($agentText))) "rc=$($r.ExitCode) out=$($r.Output.Trim())"

# SET and read back over v2c, and over v3 SHA-256/AES-256.
$r = Invoke-SnmpB @('--cli', 'set', '--host', $HostAddress, '--port', "$Port",
    '--version', '2c', '--community', 'private', '--oid', '1.3.6.1.2.1.1.6.0',
    '--type', 'string', '--value', 'snmpb-v2c-set', '--json')
Record-Result 'v2c set' ($r.ExitCode -eq 0) "rc=$($r.ExitCode) out=$($r.Output.Trim())"
$r = Invoke-SnmpB @('--cli', 'get', '--host', $HostAddress, '--port', "$Port",
    '--version', '2c', '--community', 'public', '--oid', '1.3.6.1.2.1.1.6.0', '--json')
Record-Result 'v2c set readback' (($r.ExitCode -eq 0) -and ($r.Output -match 'snmpb-v2c-set')) "rc=$($r.ExitCode) out=$($r.Output.Trim())"

$r = Invoke-SnmpB @('--cli', 'set', '--host', $HostAddress, '--port', "$Port",
    '--version', '3', '--security-level', 'priv', '--user', 'u_sha256_aes256',
    '--auth', 'sha256', '--auth-pass', 'authpass1', '--priv', 'aes256', '--priv-pass', 'privpass1',
    '--oid', '1.3.6.1.2.1.1.4.0', '--type', 'string', '--value', 'snmpb-v3-set', '--json')
Record-Result 'v3 sha256 aes256 set' ($r.ExitCode -eq 0) "rc=$($r.ExitCode) out=$($r.Output.Trim())"
$r = Invoke-SnmpB @('--cli', 'get', '--host', $HostAddress, '--port', "$Port",
    '--version', '3', '--security-level', 'priv', '--user', 'u_sha256_aes256',
    '--auth', 'sha256', '--auth-pass', 'authpass1', '--priv', 'aes256', '--priv-pass', 'privpass1',
    '--oid', '1.3.6.1.2.1.1.4.0', '--json')
Record-Result 'v3 sha256 aes256 set readback' (($r.ExitCode -eq 0) -and ($r.Output -match 'snmpb-v3-set')) "rc=$($r.ExitCode) out=$($r.Output.Trim())"

# TLS/TSM SET and read back.
$r = Invoke-SnmpB (@('--cli', 'set', '--host', $HostAddress, '--oid', '1.3.6.1.2.1.1.6.0',
    '--type', 'string', '--value', 'snmpb-tls-set', '--json') + $tlsArgs)
Record-Result 'tls tsm set' ($r.ExitCode -eq 0) "rc=$($r.ExitCode) out=$($r.Output.Trim())"
$r = Invoke-SnmpB (@('--cli', 'get', '--host', $HostAddress, '--oid', '1.3.6.1.2.1.1.6.0', '--json') + $tlsArgs)
Record-Result 'tls tsm set readback' (($r.ExitCode -eq 0) -and ($r.Output -match 'snmpb-tls-set')) "rc=$($r.ExitCode) out=$($r.Output.Trim())"

# Notifications: v2c trap, v2c INFORM, v3 INFORM.
$r = Invoke-SnmpB @('--cli', 'trap', '--host', $HostAddress, '--port', "$TrapPort",
    '--version', '2c', '--community', 'public', '--oid', '1.3.6.1.6.3.1.1.5.1',
    '--varbind', '1.3.6.1.2.1.1.5.0=s:snmpb-test-agent', '--json')
Record-Result 'v2c trap' (($r.ExitCode -eq 0) -and ($r.Output -match 'sent')) "rc=$($r.ExitCode) out=$($r.Output.Trim())"

$r = Invoke-SnmpB @('--cli', 'inform', '--host', $HostAddress, '--port', "$TrapPort",
    '--version', '2c', '--community', 'public', '--oid', '1.3.6.1.6.3.1.1.5.1',
    '--varbind', '1.3.6.1.2.1.1.5.0=s:snmpb-test-agent', '--json')
Record-Result 'v2c inform' (($r.ExitCode -eq 0) -and ($r.Output -match 'acknowledged')) "rc=$($r.ExitCode) out=$($r.Output.Trim())"

$r = Invoke-SnmpB @('--cli', 'inform', '--host', $HostAddress, '--port', "$TrapPort",
    '--version', '3', '--security-level', 'priv', '--user', 'u_sha256_aes128',
    '--auth', 'sha256', '--auth-pass', 'authpass1', '--priv', 'aes128', '--priv-pass', 'privpass1',
    '--oid', '1.3.6.1.6.3.1.1.5.1', '--varbind', '1.3.6.1.2.1.1.5.0=s:snmpb-test-agent', '--json')
Record-Result 'v3 inform' (($r.ExitCode -eq 0) -and ($r.Output -match 'acknowledged')) "rc=$($r.ExitCode) out=$($r.Output.Trim())"

Write-Output ''
Write-Output "TOTAL pass=$($script:Pass) fail=$($script:Fail)"
if ($script:Fail -gt 0) {
    foreach ($f in $script:Failures) { Write-Output "  $f" }
    exit 1
}
exit 0
