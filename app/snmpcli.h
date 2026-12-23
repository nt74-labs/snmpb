// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Headless SNMP command-line client (`snmpb --cli ...`). Runs before the
// GUI starts, using the same engine and MIB-free value vocabulary as the
// application. Exit codes: 0 success, 1 SNMP/transport error, 2 usage.

#ifndef SNMPCLI_H
#define SNMPCLI_H

#include <QStringList>

inline constexpr char SnmpCliOption[] = "--cli";

int RunSnmpCli(const QStringList &args);

#endif // SNMPCLI_H
