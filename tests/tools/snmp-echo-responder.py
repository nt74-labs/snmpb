#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Stateful v1/v2c SNMP echo responder -- the "agent that answers the table
# root as an instance" for audit row A9's scripted acceptance
# (tests/tools/accept-a9-root-equals-instance.sh).
#
# Per request flow (one SelectTableInstance dialog):
#   request #1  -> the response carries the SAME OID the request asked for
#                  (an instance OID equal to the table root),
#   request #2+ -> the response carries a sibling column OID
#                  (1.3.6.1.2.1.2.2.1.3, ifType) which is OUT of the walked
#                  column's scope, so the client's walk loop terminates.
#
# Version, community and request-id are echoed verbatim, so any v1 or v2c
# client profile works. Every exchange is appended to stdout and to the
# --log file so the driver can prove the round trips happened.
#
# Usage: snmp-echo-responder.py [--port 1161] [--host 127.0.0.1] [--log FILE]

import argparse
import socket
import sys
import time

OUT_OF_SCOPE_OID = "1.3.6.1.2.1.2.2.1.3"  # ifType: same parent, not ifDescr


def ber_len(n):
    if n < 0x80:
        return bytes([n])
    body = n.to_bytes((n.bit_length() + 7) // 8 or 1, "big")
    return bytes([0x80 | len(body)]) + body


def tlv(tag, payload):
    return bytes([tag]) + ber_len(len(payload)) + payload


def encode_oid(dotted):
    arcs = [int(a) for a in dotted.split(".")]
    out = bytes([arcs[0] * 40 + arcs[1]])
    for a in arcs[2:]:
        if a < 0x80:
            out += bytes([a])
            continue
        stack = [a & 0x7F]
        a >>= 7
        while a:
            stack.append((a & 0x7F) | 0x80)
            a >>= 7
        out += bytes(reversed(stack))
    return out


def parse_tlv(buf, i):
    """Return (tag, payload, next-offset) or None."""
    if i + 2 > len(buf):
        return None
    tag = buf[i]
    i += 1
    n = buf[i]
    i += 1
    if n & 0x80:
        nb = n & 0x7F
        if i + nb > len(buf):
            return None
        n = int.from_bytes(buf[i:i + nb], "big")
        i += nb
    if i + n > len(buf):
        return None
    return tag, buf[i:i + n], i + n


def decode_request(data):
    """Pull (version, community, reqid, requested OID) out of a request."""
    msg = parse_tlv(data, 0)
    if not msg or msg[0] != 0x30:
        return None
    body, i = msg[1], 0
    ver = parse_tlv(body, i)
    if not ver or ver[0] != 0x02:
        return None
    version = int.from_bytes(ver[1], "big")
    com = parse_tlv(body, ver[2])
    if not com or com[0] != 0x04:
        return None
    community = com[1]
    pdu = parse_tlv(body, com[2])
    if not pdu or pdu[0] not in (0xA0, 0xA1):
        return None
    p, j = pdu[1], 0
    reqid = parse_tlv(p, j)
    if not reqid or reqid[0] != 0x02:
        return None
    # skip error-status and error-index
    skip = parse_tlv(p, reqid[2])
    skip = parse_tlv(p, skip[2])
    vbl = parse_tlv(p, skip[2])
    if not vbl or vbl[0] != 0x30:
        return None
    vb = parse_tlv(vbl[1], 0)
    if not vb or vb[0] != 0x30:
        return None
    oid = parse_tlv(vb[1], 0)
    if not oid or oid[0] != 0x06:
        return None
    return version, community, reqid[1], oid[1]


def build_response(version, community, reqid, oid_raw):
    value = tlv(0x05, b"")  # NULL
    vb = tlv(0x30, tlv(0x06, oid_raw) + value)
    pdu = (tlv(0x02, reqid) +
           tlv(0x02, b"\x00") + tlv(0x02, b"\x00") + tlv(0x30, vb))
    body = (tlv(0x02, version.to_bytes(max(1, (version.bit_length() + 7) // 8), "big")) +
            tlv(0x04, community) + tlv(0xA2, pdu))
    return tlv(0x30, body)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--host", default="127.0.0.1")
    ap.add_argument("--port", type=int, default=1161)
    ap.add_argument("--log", default="")
    args = ap.parse_args()

    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.bind((args.host, args.port))
    sys.stderr.write("echo-responder on %s:%d\n" % (args.host, args.port))
    sys.stderr.flush()

    def note(line):
        stamp = time.strftime("%H:%M:%S")
        out = "%s %s\n" % (stamp, line)
        sys.stderr.write(out)
        sys.stderr.flush()
        if args.log:
            with open(args.log, "a") as fh:
                fh.write(out)

    count = 0
    while True:
        data, peer = sock.recvfrom(4096)
        count += 1
        req = decode_request(data)
        if req is None:
            note("req#%d from %s: unparseable (%d bytes) -- dropped"
                 % (count, peer[0], len(data)))
            continue
        version, community, reqid, oid_raw = req
        if count == 1:
            answer = oid_raw  # the root echoed back as the "instance"
        else:
            answer = encode_oid(OUT_OF_SCOPE_OID)
        sock.sendto(build_response(version, community, reqid, answer), peer)
        note("req#%d (SNMPv%s): answered %s"
             % (count,
                "1" if version == 0 else "2c",
                "the requested OID itself (root-as-instance)"
                if count == 1 else OUT_OF_SCOPE_OID))


if __name__ == "__main__":
    main()
