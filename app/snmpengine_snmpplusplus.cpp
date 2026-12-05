// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include "snmpengine_snmpplusplus.h"

namespace SnmpB {

SnmpPlusPlusEngine::SnmpPlusPlusEngine(QObject *parent)
    : QObject(parent), session_(this)
{
}

SnmpPlusPlusEngine::~SnmpPlusPlusEngine() = default;

void SnmpPlusPlusEngine::Pump()
{
    session_.Pump();
}

void SnmpPlusPlusEngine::RearmPump()
{
    session_.RearmPump();
}

void SnmpPlusPlusEngine::SuspendDeadline()
{
    session_.SuspendDeadline();
}

bool SnmpPlusPlusEngine::ShuttingDown() const
{
    return session_.ShuttingDown();
}

}  // namespace SnmpB

