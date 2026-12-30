#!/bin/bash
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
set -euo pipefail

PKI=/pki
CERTS=/etc/snmp/tls/certs
PRIVATE=/etc/snmp/tls/private
CA_CERTS=/etc/snmp/tls/ca-certs
STATE=/var/lib/net-snmp
RUN=/run/net-snmp

mkdir -p "$PKI" "$CERTS" "$PRIVATE" "$CA_CERTS" "$STATE" "$RUN"
chmod 0755 "$STATE" "$RUN"

generate_pki() {
    echo "Generating test PKI in $PKI"
    umask 077

    openssl req -x509 -newkey rsa:2048 -nodes -days 3650 \
        -keyout "$PKI/ca.key" -out "$PKI/ca.crt" \
        -subj "/CN=SnmpB Test Agent CA" \
        -addext "basicConstraints=critical,CA:TRUE" \
        -addext "keyUsage=critical,keyCertSign,cRLSign" >/dev/null 2>&1

    cat > "$PKI/server.ext" <<'EOF'
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
subjectAltName=DNS:snmpb-test-agent,DNS:snmpb-test-agent.example.com,DNS:localhost,IP:192.0.2.109,IP:192.0.2.1,IP:127.0.0.1
EOF
    openssl req -newkey rsa:2048 -nodes \
        -keyout "$PKI/server.key" -out "$PKI/server.csr" \
        -subj "/CN=snmpb-test-agent.example.com" >/dev/null 2>&1
    openssl x509 -req -in "$PKI/server.csr" -days 3650 -sha256 \
        -CA "$PKI/ca.crt" -CAkey "$PKI/ca.key" -CAcreateserial \
        -extfile "$PKI/server.ext" -out "$PKI/server.crt" >/dev/null 2>&1

    cat > "$PKI/client.ext" <<'EOF'
basicConstraints=critical,CA:FALSE
keyUsage=critical,digitalSignature
extendedKeyUsage=clientAuth
subjectAltName=DNS:snmpb-client,DNS:localhost,IP:127.0.0.1
EOF
    openssl req -newkey rsa:2048 -nodes \
        -keyout "$PKI/client.key" -out "$PKI/client.csr" \
        -subj "/CN=snmpb-client" >/dev/null 2>&1
    openssl x509 -req -in "$PKI/client.csr" -days 3650 -sha256 \
        -CA "$PKI/ca.crt" -CAkey "$PKI/ca.key" -CAcreateserial \
        -extfile "$PKI/client.ext" -out "$PKI/client.crt" >/dev/null 2>&1

    cat "$PKI/client.crt" "$PKI/client.key" > "$PKI/client-bundle.pem"
    chmod 600 "$PKI"/*.key "$PKI/client-bundle.pem"
    rm -f "$PKI"/*.csr "$PKI"/*.ext
}

if [ ! -s "$PKI/ca.crt" ] || [ ! -s "$PKI/server.crt" ] || [ ! -s "$PKI/client.crt" ]; then
    generate_pki
fi

install -m 0644 "$PKI/server.crt" "$CERTS/snmpd.crt"
install -m 0600 "$PKI/server.key" "$PRIVATE/snmpd.key"
install -m 0644 "$PKI/ca.crt" "$CA_CERTS/ca.crt"

CLIENT_FP=$(openssl x509 -in "$PKI/client.crt" -noout -fingerprint -sha1 | sed 's/^.*=//')
if [ -z "$CLIENT_FP" ]; then
    echo "Could not compute client certificate fingerprint" >&2
    exit 1
fi

render_config() {
    local template="$1"
    local output="$2"
    awk -v ufile=/etc/snmp/usm-users.conf '
        $0 == "@USM_USERS@" {
            while ((getline line < ufile) > 0) print line
            close(ufile)
            next
        }
        { print }
    ' "$template" | sed "s|@CLIENT_SHA1_FP@|$CLIENT_FP|g" > "$output"
}

render_config /etc/snmp/snmpd.conf.in /etc/snmp/snmpd.conf
render_config /etc/snmp/snmptrapd.conf.in /etc/snmp/snmptrapd.conf

echo "Starting test agent: udp/1161, tcp/1161, tlstcp/1163; trap/INFORM udp/1162"
echo "TLS client security name: snmpb-client (SHA-1 fingerprint $CLIENT_FP)"

snmptrapd -f -Lo -n -C -p "$RUN/snmptrapd.pid" -c /etc/snmp/snmptrapd.conf udp:1162 &
TRAPD_PID=$!

snmpd -f -Lo -C -p "$RUN/snmpd.pid" -c /etc/snmp/snmpd.conf &
SNMPD_PID=$!

cleanup() {
    kill "$SNMPD_PID" "$TRAPD_PID" 2>/dev/null || true
    wait "$SNMPD_PID" "$TRAPD_PID" 2>/dev/null || true
}
trap cleanup TERM INT

wait -n "$SNMPD_PID" "$TRAPD_PID"
STATUS=$?
cleanup
exit "$STATUS"
