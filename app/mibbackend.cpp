// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Backend helpers shared by every caller.
//
// The MIB compiler is a process-wide singleton because it is process-wide by
// nature: static helpers such as Agent::GetNodeFromOid and MibNode::GetOid
// have no owning object to ask, and passing a backend pointer through five
// layers of widgets would add nothing.

#include "mibbackend.h"

#include <memory>

// Implemented by netsnmp_backend.cpp. Declared here rather than in a header:
// nothing outside this file is allowed to know it exists.
MibBackend *CreateNetSnmpBackend();

namespace
{

std::unique_ptr<MibBackend> backend;

} // namespace

MibBackend *Mib()
{
    if (!backend)
        backend.reset(CreateNetSnmpBackend());

    return backend.get();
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


// The scalar instance rule, shared by every request builder: a scalar
// OBJECT-TYPE is instantiated as its node OID plus ".0" (RFC 2578
// s7.1.13), and the instance is appended only when the seed names the
// bare node. A seed that already carries an instance (a result row, a
// pasted sysName.0) passes through verbatim; appending again sent
// node.0.0 to the agent, which no device answers sensibly.
QString MibInstantiatedOid(const MibNodeInfo *node, const QString &oid)
{
    if (node && node->Kind() == MibKind::Scalar &&
        MibInstanceSuffix(node, oid).isEmpty())
        return oid + QStringLiteral(".0");
    return oid;
}

QString MibNameWithInstance(const MibNodeInfo *node, const QString &fullOid)
{
    if (!node)
        return fullOid;

    return node->Name() + MibInstanceSuffix(node, fullOid);
}

QString MibLabelForOid(const QString &oid)
{
    const MibNodeInfo *node = MibNodeForOid(oid);
    if (!node)
        return QString();

    return MibNameWithInstance(node, oid);
}

const MibNodeInfo *MibNodeForOid(const QString &oid)
{
    // Not a numeric OID: no node.
    const QStringList parts = oid.split(QLatin1Char('.'));
    QVector<quint32> subids;
    subids.reserve(parts.size());
    for (const QString &part : parts)
    {
        bool ok = false;
        const qulonglong value = part.toULongLong(&ok);
        if (!ok || (value > 4294967295ULL))
            return nullptr;
        subids.append(static_cast<quint32>(value));
    }

    // NodeByOid resolves an instance OID to the object that defines it.
    return Mib()->NodeByOid(subids);
}
