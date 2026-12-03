// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// What a user may type into "address" and "port".
//
// SNMP is carried over UDP/TCP/TLS, so an agent is addressed by an IP literal
// or by a DNS name. Both are legal and useful: an IP is what a single box
// has, a name is what a managed fleet has. The check therefore has two halves:
//
//   * syntax -- does this string look like an IPv4/IPv6 literal or an RFC 1123
//     host name? Cheap, deterministic, and usable while typing.
//   * resolution -- if it is a name, does the machine resolve it right now?
//     Checked once, when the dialog is accepted, with a message that states
//     the cause and the remedy.
//
// A name that does not resolve is refused rather than silently stored. A
// profile pointing at a name this machine cannot resolve has no use, and the
// alternative -- accept it, then fail much later with a message that does not
// mention the address -- is the behaviour this replaces.
//
// This file is GUI-free so the rules can be unit-tested without a display.

#ifndef NETADDRESS_H
#define NETADDRESS_H

#include <QString>

namespace NetAddress
{

// What the string is, as far as its shape goes. Hostname here means "syntactically
// a DNS name"; it does not mean the name resolves.
enum class Kind
{
    Empty,
    Ipv4,
    Ipv6,
    Hostname,
    Invalid
};

Kind Classify(const QString &text);

// True for a decimal port 1..65535, or a service name this host knows
// ("snmp", "snmp-trap"). Empty means usable.
bool IsValidPort(const QString &text);

// Empty when the address is usable as typed, otherwise one sentence naming the
// cause and one naming the remedy. `allowUnresolved` is for callers that only
// want the shape checked (the live editor); the accept path leaves it false.
QString DescribeProblem(const QString &text, bool allowUnresolved = false);

// True when getaddrinfo() finds an address for a name. Blocking; call it from
// the accept path with a busy cursor, not from a paint or edit handler.
bool Resolves(const QString &text);

// Test seam: override the resolver so a unit test never performs live
// DNS -- a resolver that wildcards every name (some ISP resolvers do)
// would flip the "cannot resolve" cases nondeterministically. nullptr
// restores the system resolver.
typedef bool (*ResolverHook)(const QString &host);
void SetResolverForTests(ResolverHook hook);

// The address without the optional [] that bracket an IPv6 literal, trimmed.
QString Normalized(const QString &text);

}  // namespace NetAddress

#endif  // NETADDRESS_H
