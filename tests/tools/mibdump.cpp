// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// Dump everything the backend knows, in one canonical line per node.
//
// The parity tests in tests/unit/tst_mibbackend.cpp pin the answers SnmpB
// depends on for a handful of modules; this tool covers the whole tree. It was
// written to compare the two MIB compilers before libsmi was deleted (ADR
// 0001), and is kept because the same dump makes a net-snmp upgrade, or a
// change to the shipped MIB set, reviewable instead of hopeful:
//
//   mibdump --all > baseline.txt        # before the upgrade
//   mibdump --all > after.txt           # after it
//   python3 tools/mib-golden-diff.py baseline.txt after.txt
//
// It deliberately talks only to mibbackend.h: whatever a widget can ask, this
// prints.

#include <QCoreApplication>
#include <QCryptographicHash>
#include <QDir>
#include <QFileInfo>
#include <QStringList>
#include <QVector>

#include <algorithm>
#include <cstdio>
#include <functional>

#include "mibbackend.h"
#include "mibindex.h"

namespace
{

QString KindName(MibKind kind)
{
    switch (kind)
    {
    case MibKind::Node: return QStringLiteral("node");
    case MibKind::Scalar: return QStringLiteral("scalar");
    case MibKind::Table: return QStringLiteral("table");
    case MibKind::Row: return QStringLiteral("row");
    case MibKind::Column: return QStringLiteral("column");
    case MibKind::Notification: return QStringLiteral("notification");
    case MibKind::Group: return QStringLiteral("group");
    case MibKind::NotificationGroup: return QStringLiteral("notification-group");
    case MibKind::Compliance: return QStringLiteral("compliance");
    case MibKind::Capabilities: return QStringLiteral("capabilities");
    case MibKind::ModuleIdentity: return QStringLiteral("module-identity");
    case MibKind::Unknown: return QStringLiteral("unknown");
    }
    return QStringLiteral("unknown");
}

QString DeclName(MibDecl decl)
{
    switch (decl)
    {
    case MibDecl::ObjectType: return QStringLiteral("object-type");
    case MibDecl::ObjectIdentity: return QStringLiteral("object-identity");
    case MibDecl::ModuleIdentity: return QStringLiteral("module-identity");
    case MibDecl::NotificationType: return QStringLiteral("notification-type");
    case MibDecl::TrapType: return QStringLiteral("trap-type");
    case MibDecl::ObjectGroup: return QStringLiteral("object-group");
    case MibDecl::NotificationGroup: return QStringLiteral("notification-group");
    case MibDecl::ModuleCompliance: return QStringLiteral("module-compliance");
    case MibDecl::AgentCapabilities: return QStringLiteral("agent-capabilities");
    case MibDecl::ValueAssignment: return QStringLiteral("value-assignment");
    case MibDecl::Unknown: return QStringLiteral("unknown");
    }
    return QStringLiteral("unknown");
}

QString AccessName(MibAccess access)
{
    switch (access)
    {
    case MibAccess::NotAccessible: return QStringLiteral("not-accessible");
    case MibAccess::Notify: return QStringLiteral("accessible-for-notify");
    case MibAccess::ReadOnly: return QStringLiteral("read-only");
    case MibAccess::WriteOnly: return QStringLiteral("write-only");
    case MibAccess::ReadWrite: return QStringLiteral("read-write");
    case MibAccess::ReadCreate: return QStringLiteral("read-create");
    case MibAccess::Install: return QStringLiteral("install");
    case MibAccess::InstallNotify: return QStringLiteral("install-notify");
    case MibAccess::ReportOnly: return QStringLiteral("report-only");
    case MibAccess::Unknown: return QStringLiteral("unknown");
    }
    return QStringLiteral("unknown");
}

QString StatusName(MibStatus status)
{
    switch (status)
    {
    case MibStatus::Current: return QStringLiteral("current");
    case MibStatus::Deprecated: return QStringLiteral("deprecated");
    case MibStatus::Mandatory: return QStringLiteral("mandatory");
    case MibStatus::Optional: return QStringLiteral("optional");
    case MibStatus::Obsolete: return QStringLiteral("obsolete");
    case MibStatus::Unknown: return QStringLiteral("unknown");
    }
    return QStringLiteral("unknown");
}

QString IndexName(MibIndexKind kind)
{
    switch (kind)
    {
    case MibIndexKind::None: return QStringLiteral("none");
    case MibIndexKind::Index: return QStringLiteral("index");
    case MibIndexKind::Augment: return QStringLiteral("augment");
    case MibIndexKind::Sparse: return QStringLiteral("sparse");
    case MibIndexKind::Expand: return QStringLiteral("expand");
    case MibIndexKind::Reorder: return QStringLiteral("reorder");
    case MibIndexKind::Unknown: return QStringLiteral("unknown");
    }
    return QStringLiteral("unknown");
}

QString BaseTypeName(MibBaseType type)
{
    switch (type)
    {
    case MibBaseType::Integer32: return QStringLiteral("integer32");
    case MibBaseType::OctetString: return QStringLiteral("octet-string");
    case MibBaseType::ObjectIdentifier: return QStringLiteral("oid");
    case MibBaseType::Unsigned32: return QStringLiteral("unsigned32");
    case MibBaseType::Unsigned64: return QStringLiteral("unsigned64");
    case MibBaseType::Enum: return QStringLiteral("enum");
    case MibBaseType::Bits: return QStringLiteral("bits");
    case MibBaseType::Unknown: return QStringLiteral("unknown");
    }
    return QStringLiteral("unknown");
}

// Long free text is compared by digest: a whole-tree dump with every
// DESCRIPTION inline is unreadable, and a diff of it is useless. --raw-text
// switches the digests off, which is what you want when a digest mismatch has
// to be explained character by character.
bool g_raw_text = false;

QString Escape(const QString &text)
{
    QString escaped = text;
    escaped.replace(QLatin1Char('\\'), QLatin1String("\\\\"));
    escaped.replace(QLatin1Char('\n'), QLatin1String("\\n"));
    escaped.replace(QLatin1Char('\r'), QLatin1String("\\r"));
    escaped.replace(QLatin1Char('\t'), QLatin1String("\\t"));
    return escaped;
}

QString Digest(const QString &text)
{
    if (text.isEmpty())
        return QStringLiteral("-");

    if (g_raw_text)
        return Escape(text);
    const QByteArray hash = QCryptographicHash::hash(
        text.toUtf8(), QCryptographicHash::Sha1).toHex().left(12);
    return QStringLiteral("%1/%2").arg(text.size()).arg(QString::fromLatin1(hash));
}

QStringList TypeCells(const MibNodeInfo *node)
{
    const MibTypeInfo *type = node->Type();
    if (!type)
        return {QStringLiteral("-"), QStringLiteral("-"), QStringLiteral("-"),
                QStringLiteral("-"), QStringLiteral("-"), QStringLiteral("-")};

    QStringList ranges;
    for (const MibRange &range : type->Ranges())
        ranges << QStringLiteral("%1..%2").arg(range.min).arg(range.max);

    QStringList named;
    for (const MibNamedNumber &entry : type->NamedNumbers())
        named << QStringLiteral("%1(%2)").arg(entry.name).arg(entry.value);

    return {BaseTypeName(type->BaseType()),
            type->Name().isEmpty() ? QStringLiteral("-") : type->Name(),
            type->IsImplicit() ? QStringLiteral("implicit") : QStringLiteral("named"),
            ranges.isEmpty() ? QStringLiteral("-") : ranges.join(QLatin1Char(',')),
            named.isEmpty() ? QStringLiteral("-") : named.join(QLatin1Char(',')),
            type->Format().isEmpty() ? QStringLiteral("-") : type->Format()};
}

void DumpModules(MibBackend *mib)
{
    QVector<const MibModuleInfo *> modules;
    for (const MibModuleInfo *module : mib->Modules())
        modules << module;

    std::sort(modules.begin(), modules.end(),
              [](const MibModuleInfo *a, const MibModuleInfo *b)
              { return a->Name() < b->Name(); });

    for (const MibModuleInfo *module : modules)
    {
        const MibNodeInfo *identity = module->Identity();
        std::printf("module\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n",
                    qPrintable(module->Name()),
                    qPrintable(QFileInfo(module->Path()).fileName()),
                    qPrintable(module->Language()),
                    qPrintable(module->LastRevision().isEmpty()
                                   ? QStringLiteral("-")
                                   : module->LastRevision()),
                    qPrintable(module->Imports().isEmpty()
                                   ? QStringLiteral("-")
                                   : module->Imports().join(QLatin1Char(','))),
                    qPrintable(identity ? identity->OidString()
                                        : QStringLiteral("-")),
                    qPrintable(Digest(module->Description())));
    }
}

void DumpNodes(MibBackend *mib)
{
    struct Row
    {
        QVector<quint32> subids;
        QString line;
    };

    QVector<Row> rows;
    int budget = 500000;

    std::function<void(const MibNodeInfo *)> walk =
        [&](const MibNodeInfo *node)
        {
            if (!node || --budget <= 0)
                return;

            const MibTypeInfo *type = node->Type();
            QString parentType = QStringLiteral("-");
            if (type && !type->IsImplicit())
            {
                if (const MibTypeInfo *parent = mib->ParentType(type))
                    parentType = parent->Name().isEmpty() ? QStringLiteral("-")
                                                          : parent->Name();
            }

            QStringList index;
            for (const MibNodeInfo *column : mib->IndexColumns(node))
                index << column->Name();

            QStringList fields;
            fields << QStringLiteral("node")
                   << node->OidString()
                   << node->Name()
                   << (node->Module() ? node->Module()->Name() : QStringLiteral("-"))
                   << KindName(node->Kind())
                   << DeclName(node->Decl())
                   << AccessName(node->Access())
                   << StatusName(node->Status())
                   << (node->RowCreatable() ? QStringLiteral("creatable")
                                            : QStringLiteral("-"))
                   << IndexName(node->IndexKind())
                   << (mib->IndexImplied(node) ? QStringLiteral("implied")
                                               : QStringLiteral("-"))
                   << (index.isEmpty() ? QStringLiteral("-")
                                       : index.join(QLatin1Char(',')))
                   << (node->Units().isEmpty()
                           ? QStringLiteral("-")
                           : Escape(node->Units()));
            fields << TypeCells(node);
            fields << parentType
                   << Digest(node->Description())
                   << Digest(node->Reference());

            const QString line = fields.join(QLatin1Char('\t'));

            rows.append({node->Subids(), line});

            for (const MibNodeInfo *child = mib->Child(node); child;
                 child = mib->Sibling(child))
                walk(child);
        };

    const MibNodeInfo *root = mib->NodeByName(QStringLiteral("iso"));
    if (!root)
    {
        std::fprintf(stderr, "mibdump: root node `iso` not found\n");
        return;
    }
    walk(root);

    // OID order, not discovery order: the two compilers build the tree from
    // different structures and would otherwise differ on ordering alone.
    std::sort(rows.begin(), rows.end(),
              [](const Row &a, const Row &b) { return a.subids < b.subids; });

    for (const Row &row : rows)
        std::printf("%s\n", qPrintable(row.line));
}

} // namespace

int main(int argc, char **argv)
{
    QCoreApplication app(argc, argv);

    QString mibDir;
    QStringList modules;
    bool loadAll = false;

    const QStringList args = QCoreApplication::arguments();
    for (int i = 1; i < args.size(); ++i)
    {
        const QString &arg = args.at(i);
        if (arg == QLatin1String("--mib-dir") && i + 1 < args.size())
            mibDir = args.at(++i);
        else if (arg == QLatin1String("--modules") && i + 1 < args.size())
            modules = args.at(++i).split(QLatin1Char(','), Qt::SkipEmptyParts);
        else if (arg == QLatin1String("--all"))
            loadAll = true;
        else if (arg == QLatin1String("--raw-text"))
            g_raw_text = true;
        else if (arg == QLatin1String("--help") || arg == QLatin1String("-h"))
        {
            std::printf("usage: mibdump [--mib-dir DIR] [--modules A,B] [--all]"
                        " [--raw-text]\n");
            return 0;
        }
    }

    if (mibDir.isEmpty())
        mibDir = qEnvironmentVariable("SNMPB_MIB_DIR");
#ifdef SNMPB_MIB_DIR_DEFAULT
    // The tree this build was configured against, so the tool works from any
    // working directory without arguments.
    if (mibDir.isEmpty())
        mibDir = QStringLiteral(SNMPB_MIB_DIR_DEFAULT);
#endif
    if (mibDir.isEmpty())
    {
        std::fprintf(stderr, "mibdump: no MIB directory (--mib-dir or SNMPB_MIB_DIR)\n");
        return 2;
    }

    QDir root(mibDir);
    if (!root.exists())
    {
        std::fprintf(stderr, "mibdump: %s does not exist\n", qPrintable(mibDir));
        return 2;
    }

    // One search path per family directory, exactly as the application sets
    // them up from the installed bundle.
    QStringList paths;
    const QStringList subdirs =
        root.entryList(QDir::Dirs | QDir::NoDotAndDotDot, QDir::Name);
    for (const QString &sub : subdirs)
        paths << root.filePath(sub);
    if (paths.isEmpty())
        paths << mibDir;

    MibBackend *mib = Mib();
    mib->SetErrorLevel(MibErrorLevel::Errors);

    if (!mib->Init(paths))
    {
        std::fprintf(stderr, "mibdump: %s failed to initialise\n",
                     qPrintable(mib->Name()));
        return 2;
    }

    if (loadAll)
    {
        // Index and order by module imports, exactly as the application
        // loads a MIB directory (CLI --mib-path and the library). A naive
        // per-file loop in directory order would parse a module whose
        // parent chain is not linked yet, and net-snmp never re-links:
        // whole vendor subtrees went missing from --all dumps that way.
        MibIndex index;
        index.Scan(paths, false);
        // Not "modules": that name would shadow the --modules list below.
        const QStringList ordered = index.LoadOrder(index.ModuleNames());
        for (const QString &module : ordered)
        {
            const MibIndexEntry *entry = index.Entry(module);
            if (entry && entry->isValid())
                mib->LoadModule(module);
        }
    }

    for (const QString &module : modules)
        mib->LoadModule(module);

    std::printf("#backend\t%s\t%s\n", qPrintable(mib->Name()),
                qPrintable(mib->Version()));

    DumpModules(mib);
    DumpNodes(mib);

    mib->Shutdown();
    return 0;
}
