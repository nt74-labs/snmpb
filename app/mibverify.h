// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MIBVERIFY_H
#define MIBVERIFY_H

#include "mibbackend.h"

// The first argument selects the parser worker before the GUI starts.
inline constexpr char MibVerifyOption[] = "--verify-mib-file";
int RunMibVerifier(const QString &file, const QStringList &paths);
void VerifyMibFile(const QString &executable, const QString &file,
                   const QStringList &paths, const MibBackend::ErrorHandler &report);

#endif
