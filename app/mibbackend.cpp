// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Backend selection and helpers shared by every caller.
//
// The backend is a lazy singleton because the MIB compiler is process-wide by
// nature (it was with libsmi too): static helpers such as Agent::GetNodeFromOid
// and MibNode::GetOid have no owning object to ask, and passing a backend
// pointer through five layers of widgets would add nothing.

#include "mibbackend.h"

#include <QByteArray>
#include <QDebug>

#include <memory>

// Implemented by the backend translation units. Declared here rather than in
// a header: nothing outside this file is allowed to know they exist.
MibBackend *CreateLibsmiBackend(void);

#ifdef SNMPB_MIB_BACKEND_NETSNMP
MibBackend *CreateNetSnmpBackend(void);
#endif

namespace
{

#ifdef SNMPB_MIB_BACKEND_NETSNMP
const char *const kDefaultBackend = "netsnmp";
#else
const char *const kDefaultBackend = "libsmi";
#endif

std::unique_ptr<MibBackend> backend;
QString backend_name = QString::fromLatin1(kDefaultBackend);

MibBackend *Create(const QString &name)
{
    if (name == QLatin1String("net-snmp") || name == QLatin1String("netsnmp"))
    {
#ifdef SNMPB_MIB_BACKEND_NETSNMP
        return CreateNetSnmpBackend();
#else
        qWarning("SnmpB: net-snmp MIB backend not compiled in, using libsmi");
#endif
    }

    if (name == QLatin1String("libsmi"))
        return CreateLibsmiBackend();

    qWarning("SnmpB: unknown MIB backend '%s', using %s",
             qPrintable(name), kDefaultBackend);
    return Create(QString::fromLatin1(kDefaultBackend));
}

bool environment_scanned = false;

void ScanEnvironment(void)
{
    if (environment_scanned)
        return;

    environment_scanned = true;

    const QByteArray requested = qgetenv("SNMPB_MIB_BACKEND").trimmed();
    if (!requested.isEmpty())
        backend_name = QString::fromLocal8Bit(requested);
}

} // namespace

MibBackend *Mib(void)
{
    if (!backend)
    {
        ScanEnvironment();
        backend.reset(Create(backend_name));
        backend_name = backend->Name();
    }

    return backend.get();
}

void SetMibBackendKind(const QString &name)
{
    Q_ASSERT(!backend);     // switch only before first use

    environment_scanned = true;
    backend_name = name;
}

QString MibInstanceSuffix(const MibNodeInfo *node, const QString &fullOid)
{
    if (!node || fullOid.isEmpty())
        return QString();

    const QString base = node->OidString();
    if (base.isEmpty() || fullOid == base)
        return QString();

    // Only a whole-sub-identifier suffix counts: "1.3.6.1.2" is a *string*
    // prefix of "1.3.6.1.20", but not an OID prefix of it.
    if (!fullOid.startsWith(base))
        return QString();

    const QString suffix = fullOid.mid(base.size());
    return suffix.startsWith(QLatin1Char('.')) ? suffix : QString();
}

QString MibNameWithInstance(const MibNodeInfo *node, const QString &fullOid)
{
    if (!node)
        return fullOid;

    return node->Name() + MibInstanceSuffix(node, fullOid);
}
