// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// The privileged trap-port path (Linux AppImage): a listener on a port
// below 1024 needs a privilege the desktop user does not have, and an
// AppImage cannot carry a setuid bit.  Instead a tiny helper is run
// through pkexec - the desktop polkit password dialog - which binds the
// UDP sockets and passes the descriptors back over a Unix socket.  The
// GUI stays unprivileged and adopts the sockets into its net-snmp
// transports (netsnmptrapreceive.cpp).

#ifndef PRIVILEGEDPORTS_H
#define PRIVILEGEDPORTS_H

#include <functional>

#include <QHash>
#include <QString>
#include <QStringList>

namespace SnmpB
{
namespace PrivilegedPorts
{
/* Parse a trap listener spec ("udp:162", "udp:ADDR:162", "udp6:162" or
 * "udp6:[ADDR]:162").  True when the
 * spelling is one the trap receiver accepts and the port is 1..65535. */
bool ParseSpec(const QString &spec, bool *ipv6, unsigned short *port);

/* True when the spec names a port below 1024 (the privileged range on
 * Linux; Windows has no port privilege wall, the callers check the
 * platform). */
bool SpecIsPrivileged(const QString &spec);

/* Acquire privileged listener sockets for the specs that need them.
 * On Linux, when the process is not root, snmpb-porthelper is run
 * through pkexec; when no polkit agent is available it falls back to
 * sudo with askPassword showing the password dialog.  The descriptors
 * are kept keyed by spec until TakeAll().  On every other platform, and
 * when no spec needs a privilege, this is a no-op returning true with
 * nothing stored.  False fills *error with the user-facing reason. */
using PasswordPrompt =
    std::function<QString(const QString &prompt, bool *ok)>;
bool Acquire(const QStringList &specs, QString *error,
             const PasswordPrompt &askPassword = PasswordPrompt());

/* Take every acquired descriptor, keyed by spec.  Ownership passes to
 * the caller; the map is empty after the call. */
QHash<QString, int> TakeAll();

/* Close descriptors that were acquired but never taken. */
void CloseAll();

/* The helper executable installed beside the application binary. */
QString HelperPath();
}
}

#endif  // PRIVILEGEDPORTS_H
