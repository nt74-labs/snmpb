// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// libsmi implementation of MibBackend.
//
// This is the historical behaviour, wrapped rather than rewritten, so that the
// net-snmp backend can be diffed against it on real MIB trees. It is the only
// file (besides the factory) that knows libsmi exists.
//
// Handles are interned per SmiNode/SmiType/SmiModule pointer and owned by the
// backend: the tree view keeps node handles for the lifetime of a loaded MIB
// set, and pointer identity is relied upon (a module's identity node is
// compared against nodes found by OID). Nothing here is invalidated until
// Restart()/Shutdown(), which is the same contract the old raw SmiNode* use
// had after smiExit().

#include "mibbackend.h"

#include "smi.h"

#include <QDir>
#include <QHash>

#include <cstdlib>
#include <cstring>
#include <ctime>

namespace
{

// ---------------------------------------------------------------------------
// Enum mapping
// ---------------------------------------------------------------------------

MibKind ToKind(SmiNodekind k)
{
    switch (k)
    {
    case SMI_NODEKIND_NODE:         return MibKind::Node;
    case SMI_NODEKIND_SCALAR:       return MibKind::Scalar;
    case SMI_NODEKIND_TABLE:        return MibKind::Table;
    case SMI_NODEKIND_ROW:          return MibKind::Row;
    case SMI_NODEKIND_COLUMN:       return MibKind::Column;
    case SMI_NODEKIND_NOTIFICATION: return MibKind::Notification;
    case SMI_NODEKIND_GROUP:        return MibKind::Group;
    case SMI_NODEKIND_COMPLIANCE:   return MibKind::Compliance;
    case SMI_NODEKIND_CAPABILITIES: return MibKind::Capabilities;
    case SMI_NODEKIND_UNKNOWN:
    case SMI_NODEKIND_ANY:
    default:                        return MibKind::Unknown;
    }
}

MibDecl ToDecl(SmiDecl d)
{
    switch (d)
    {
    case SMI_DECL_OBJECTTYPE:           return MibDecl::ObjectType;
    case SMI_DECL_OBJECTIDENTITY:       return MibDecl::ObjectIdentity;
    case SMI_DECL_MODULEIDENTITY:       return MibDecl::ModuleIdentity;
    case SMI_DECL_NOTIFICATIONTYPE:     return MibDecl::NotificationType;
    case SMI_DECL_TRAPTYPE:             return MibDecl::TrapType;
    case SMI_DECL_OBJECTGROUP:          return MibDecl::ObjectGroup;
    case SMI_DECL_NOTIFICATIONGROUP:    return MibDecl::NotificationGroup;
    case SMI_DECL_MODULECOMPLIANCE:     return MibDecl::ModuleCompliance;
    case SMI_DECL_AGENTCAPABILITIES:    return MibDecl::AgentCapabilities;
    case SMI_DECL_VALUEASSIGNMENT:      return MibDecl::ValueAssignment;
    default:                            return MibDecl::Unknown;
    }
}

MibAccess ToAccess(SmiAccess a)
{
    switch (a)
    {
    case SMI_ACCESS_NOT_ACCESSIBLE:   return MibAccess::NotAccessible;
    case SMI_ACCESS_NOTIFY:           return MibAccess::Notify;
    case SMI_ACCESS_READ_ONLY:        return MibAccess::ReadOnly;
    case SMI_ACCESS_READ_WRITE:       return MibAccess::ReadWrite;
    case SMI_ACCESS_INSTALL:          return MibAccess::Install;
    case SMI_ACCESS_INSTALL_NOTIFY:   return MibAccess::InstallNotify;
    case SMI_ACCESS_REPORT_ONLY:      return MibAccess::ReportOnly;
    case SMI_ACCESS_UNKNOWN:
    case SMI_ACCESS_EVENT_ONLY:
    case SMI_ACCESS_NOT_IMPLEMENTED:
    default:                          return MibAccess::Unknown;
    }
}

MibStatus ToStatus(SmiStatus s)
{
    switch (s)
    {
    case SMI_STATUS_CURRENT:    return MibStatus::Current;
    case SMI_STATUS_DEPRECATED: return MibStatus::Deprecated;
    case SMI_STATUS_MANDATORY:  return MibStatus::Mandatory;
    case SMI_STATUS_OPTIONAL:   return MibStatus::Optional;
    case SMI_STATUS_OBSOLETE:   return MibStatus::Obsolete;
    case SMI_STATUS_UNKNOWN:
    default:                    return MibStatus::Unknown;
    }
}

MibIndexKind ToIndexKind(SmiIndexkind k)
{
    switch (k)
    {
    case SMI_INDEX_INDEX:   return MibIndexKind::Index;
    case SMI_INDEX_AUGMENT: return MibIndexKind::Augment;
    case SMI_INDEX_SPARSE:  return MibIndexKind::Sparse;
    case SMI_INDEX_EXPAND:  return MibIndexKind::Expand;
    case SMI_INDEX_REORDER: return MibIndexKind::Reorder;
    case SMI_INDEX_UNKNOWN:
    default:                return MibIndexKind::Unknown;
    }
}

MibBaseType ToBaseType(SmiBasetype b)
{
    switch (b)
    {
    case SMI_BASETYPE_INTEGER32:            return MibBaseType::Integer32;
    case SMI_BASETYPE_OCTETSTRING:          return MibBaseType::OctetString;
    case SMI_BASETYPE_OBJECTIDENTIFIER:     return MibBaseType::ObjectIdentifier;
    case SMI_BASETYPE_UNSIGNED32:           return MibBaseType::Unsigned32;
    case SMI_BASETYPE_UNSIGNED64:           return MibBaseType::Unsigned64;
    case SMI_BASETYPE_ENUM:                 return MibBaseType::Enum;
    case SMI_BASETYPE_BITS:                 return MibBaseType::Bits;
    case SMI_BASETYPE_UNKNOWN:
    default:                                return MibBaseType::Unknown;
    }
}

SmiBasetype ToSmi(MibBaseType b)
{
    switch (b)
    {
    case MibBaseType::Integer32:        return SMI_BASETYPE_INTEGER32;
    case MibBaseType::OctetString:      return SMI_BASETYPE_OCTETSTRING;
    case MibBaseType::ObjectIdentifier: return SMI_BASETYPE_OBJECTIDENTIFIER;
    case MibBaseType::Unsigned32:       return SMI_BASETYPE_UNSIGNED32;
    case MibBaseType::Unsigned64:       return SMI_BASETYPE_UNSIGNED64;
    case MibBaseType::Enum:             return SMI_BASETYPE_ENUM;
    case MibBaseType::Bits:             return SMI_BASETYPE_BITS;
    case MibBaseType::Unknown:
    default:                            return SMI_BASETYPE_UNKNOWN;
    }
}

QString FromChar(const char *s)
{
    return s ? QString::fromUtf8(s) : QString();
}

// ---------------------------------------------------------------------------
// Handles
// ---------------------------------------------------------------------------

class LibsmiBackend;

class LibsmiTypeInfo : public MibTypeInfo
{
public:
    explicit LibsmiTypeInfo(SmiType *type) : t_(type) {}

    SmiType *raw() const { return t_; }

    MibBaseType BaseType() const override { return ToBaseType(t_->basetype); }

    QString Name() const override { return FromChar(t_->name); }

    bool IsImplicit() const override { return t_->decl == SMI_DECL_IMPLICIT_TYPE; }

    QVector<MibRange> Ranges() const override
    {
        QVector<MibRange> ranges;

        for (SmiRange *r = smiGetFirstRange(t_); r; r = smiGetNextRange(r))
        {
            MibRange range;
            range.min = static_cast<qint64>(r->minValue.value.unsigned64);
            range.max = static_cast<qint64>(r->maxValue.value.unsigned64);
            ranges.append(range);
        }

        return ranges;
    }

    QVector<MibNamedNumber> NamedNumbers() const override
    {
        QVector<MibNamedNumber> values;

        for (SmiNamedNumber *nn = smiGetFirstNamedNumber(t_);
             nn; nn = smiGetNextNamedNumber(nn))
        {
            MibNamedNumber value;
            value.name = FromChar(nn->name);
            value.value = static_cast<qint64>(nn->value.value.unsigned32);
            values.append(value);
        }

        return values;
    }

    QString Format() const override { return FromChar(t_->format); }

private:
    SmiType *t_;
};

class LibsmiModuleInfo : public MibModuleInfo
{
public:
    explicit LibsmiModuleInfo(SmiModule *module) : m_(module) {}

    SmiModule *raw() const { return m_; }

    QString Name() const override { return FromChar(m_->name); }
    QString Path() const override { return FromChar(m_->path); }
    QString Description() const override { return FromChar(m_->description); }
    QString Organization() const override { return FromChar(m_->organization); }
    QString ContactInfo() const override { return FromChar(m_->contactinfo); }

    QString Language() const override
    {
        switch (m_->language)
        {
        case SMI_LANGUAGE_SMIV1: return QStringLiteral("SMIv1");
        case SMI_LANGUAGE_SMIV2: return QStringLiteral("SMIv2");
        case SMI_LANGUAGE_SMING: return QStringLiteral("SMIng");
        case SMI_LANGUAGE_SPPI:  return QStringLiteral("SPPI");
        default:                 return QStringLiteral("Unknown");
        }
    }

    QString LastRevision() const override
    {
        SmiRevision *rev = smiGetFirstRevision(m_);
        if (!rev)
            return QString();

        // Same text the properties panel has always shown.
        char buf[64] = {};
        time_t date = rev->date;
        const char *text = asctime(gmtime(&date));
        if (!text)
            return QString();

        qstrncpy(buf, text, sizeof(buf));
        return QString::fromLatin1(buf).trimmed();
    }

    QStringList Imports() const override
    {
        QStringList modules;

        SmiImport *ip = smiGetFirstImport(m_);
        SmiImport *prev = nullptr;
        while (ip)
        {
            if (!prev || strcmp(ip->module, prev->module))
                modules << FromChar(ip->module);

            prev = ip;
            ip = smiGetNextImport(ip);
        }

        return modules;
    }

    const MibNodeInfo *Identity() const override { return identity_; }

    void SetIdentity(const MibNodeInfo *node) { identity_ = node; }

private:
    SmiModule *m_;
    const MibNodeInfo *identity_ = nullptr;
};

class LibsmiNodeInfo : public MibNodeInfo
{
public:
    explicit LibsmiNodeInfo(SmiNode *node) : n_(node) {}

    SmiNode *raw() const { return n_; }

    QString Name() const override { return FromChar(n_->name); }

    QVector<quint32> Subids() const override
    {
        QVector<quint32> ids;
        ids.reserve(static_cast<int>(n_->oidlen));
        for (unsigned int i = 0; i < n_->oidlen; i++)
            ids.append(n_->oid[i]);
        return ids;
    }

    QString OidString() const override
    {
        if (oid_.isNull())
            oid_ = FromChar(smiRenderOID(n_->oidlen, n_->oid, SMI_RENDER_NUMERIC));
        return oid_;
    }

    MibKind Kind() const override { return ToKind(n_->nodekind); }
    MibDecl Decl() const override { return ToDecl(n_->decl); }
    MibAccess Access() const override { return ToAccess(n_->access); }
    MibStatus Status() const override { return ToStatus(n_->status); }

    bool RowCreatable() const override { return n_->create != 0; }

    MibIndexKind IndexKind() const override { return ToIndexKind(n_->indexkind); }

    QString Units() const override { return FromChar(n_->units); }
    QString Description() const override { return FromChar(n_->description); }
    QString Reference() const override { return FromChar(n_->reference); }

    const MibTypeInfo *Type() const override { return type_; }
    const MibModuleInfo *Module() const override { return module_; }

    // Filled in lazily by the backend, which owns the intern tables.
    void SetType(const MibTypeInfo *type) { type_ = type; }
    void SetModule(const MibModuleInfo *module) { module_ = module; }

private:
    SmiNode *n_;
    const MibTypeInfo *type_ = nullptr;
    const MibModuleInfo *module_ = nullptr;
    mutable QString oid_;
};

// ---------------------------------------------------------------------------
// Backend
// ---------------------------------------------------------------------------

class LibsmiBackend : public MibBackend
{
public:
    LibsmiBackend();
    ~LibsmiBackend() override;

    QString Name() const override { return QStringLiteral("libsmi"); }
    QString Version() const override { return QString::fromLatin1(SMI_VERSION_STRING); }
    QString Homepage() const override
    {
        return QStringLiteral("http://www.ibr.cs.tu-bs.de/projects/libsmi");
    }

    bool Init(const QStringList &searchPaths) override
    {
        if (initialised_)
            Shutdown();

        if (smiInit(nullptr))
            return false;

        initialised_ = true;
        SetSearchPaths(searchPaths);
        SetErrorLevel(errorLevel_);
        return true;
    }

    void Restart() override
    {
        const QStringList paths = SearchPaths();
        Shutdown();
        Init(paths);
    }

    void Shutdown() override
    {
        if (initialised_)
        {
            smiExit();
            initialised_ = false;
        }

        qDeleteAll(nodes_);
        qDeleteAll(types_);
        qDeleteAll(modules_);
        nodes_.clear();
        types_.clear();
        modules_.clear();
    }

    QStringList SearchPaths() const override
    {
        if (!initialised_)
            return QStringList();

        // libsmi hands back a malloc()ed string.
        char *path = smiGetPath();
        const QString joined = FromChar(path);
        free(path);

        return joined.isEmpty()
               ? QStringList()
               : joined.split(QDir::listSeparator(), Qt::SkipEmptyParts);
    }

    void SetSearchPaths(const QStringList &paths) override
    {
        if (paths.isEmpty())
            return;

        // libsmi joins MIB directories with the platform list separator:
        // ':' everywhere except Windows.  Hard-coding ';' (as this code used
        // to) silently disables the whole path on Linux and macOS, where the
        // compiler then finds no module at all.
        const QByteArray joined =
            paths.join(QDir::listSeparator()).toLocal8Bit();
        smiSetPath(joined.constData());
    }

    void SetErrorHandler(ErrorHandler handler) override { handler_ = std::move(handler); }

    void SetErrorLevel(MibErrorLevel level) override
    {
        errorLevel_ = level;
        smiSetFlags(smiGetFlags() | SMI_FLAG_ERRORS);
        smiSetErrorHandler(&LibsmiBackend::ErrorTrampoline);

        switch (level)
        {
        case MibErrorLevel::Errors:   smiSetErrorLevel(0); break;
        case MibErrorLevel::Warnings: smiSetErrorLevel(3); break;
        case MibErrorLevel::All:      smiSetErrorLevel(9); break;
        }
    }

    QString LoadModule(const QString &nameOrFile) override
    {
        return FromChar(smiLoadModule(nameOrFile.toLocal8Bit().data()));
    }

    QList<const MibModuleInfo *> Modules() const override
    {
        QList<const MibModuleInfo *> list;
        for (SmiModule *m = smiGetFirstModule(); m; m = smiGetNextModule(m))
            list << internModule(m);
        return list;
    }

    const MibModuleInfo *ModuleByName(const QString &name) const override
    {
        return internModule(smiGetModule(name.toLatin1().data()));
    }

    const MibNodeInfo *NodeByName(const QString &name,
                                  const QString &module) const override
    {
        SmiModule *m = module.isEmpty() ? nullptr
                                        : smiGetModule(module.toLatin1().data());
        return Node(smiGetNode(m, name.toLatin1().data()));
    }

    const MibNodeInfo *NodeByOid(const QVector<quint32> &oid) const override
    {
        if (oid.isEmpty())
            return nullptr;

        QVector<SmiSubid> ids;
        ids.reserve(oid.size());
        for (quint32 sub : oid)
            ids.append(sub);

        return Node(smiGetNodeByOID(static_cast<unsigned int>(ids.size()),
                                    ids.data()));
    }

    const MibNodeInfo *Child(const MibNodeInfo *node) const override
    {
        return node ? Node(smiGetFirstChildNode(Raw(node))) : nullptr;
    }

    const MibNodeInfo *Sibling(const MibNodeInfo *node) const override
    {
        return node ? Node(smiGetNextChildNode(Raw(node))) : nullptr;
    }

    const MibNodeInfo *Parent(const MibNodeInfo *node) const override
    {
        return node ? Node(smiGetParentNode(Raw(node))) : nullptr;
    }

    const MibTypeInfo *ParentType(const MibTypeInfo *type) const override
    {
        if (!type)
            return nullptr;

        return internType(smiGetParentType(static_cast<const LibsmiTypeInfo *>(type)->raw()));
    }

    const MibNodeInfo *RelatedNode(const MibNodeInfo *node) const override
    {
        return node ? Node(smiGetRelatedNode(Raw(node))) : nullptr;
    }

    QList<const MibNodeInfo *> IndexColumns(const MibNodeInfo *row) const override
    {
        QList<const MibNodeInfo *> columns;

        if (!row)
            return columns;

        SmiNode *n = Raw(row);
        if (n->indexkind != SMI_INDEX_INDEX)
            return columns;

        for (SmiElement *e = smiGetFirstElement(n); e; e = smiGetNextElement(e))
            if (const MibNodeInfo *column = Node(smiGetElementNode(e)))
                columns << column;

        return columns;
    }

    bool IndexImplied(const MibNodeInfo *row) const override
    {
        return row && Raw(row)->implied != 0;
    }

    QList<const MibNodeInfo *> ModuleNodes(const MibModuleInfo *module) const override
    {
        QList<const MibNodeInfo *> list;

        if (!module)
            return list;

        for (SmiNode *n = smiGetFirstNode(static_cast<const LibsmiModuleInfo *>(module)->raw(),
                                          SMI_NODEKIND_ANY);
             n;
             n = smiGetNextNode(n, SMI_NODEKIND_ANY))
        {
            if (const MibNodeInfo *node = Node(n))
                list << node;
        }

        return list;
    }

    QString RenderValue(const MibValue &value, const MibTypeInfo *type) const override
    {
        SmiValue smiValue;
        memset(&smiValue, 0, sizeof(smiValue));
        smiValue.basetype = ToSmi(value.type);

        // An OID-valued object is rendered with symbolic names, exactly as
        // before: "SNMPv2-MIB::sysDescr.0" reads better than the numbers.
        QVector<SmiSubid> ids;
        if (value.type == MibBaseType::ObjectIdentifier)
        {
            ids.reserve(value.oid.size());
            for (quint32 sub : value.oid)
                ids.append(sub);

            smiValue.len = static_cast<unsigned int>(ids.size());
            smiValue.value.oid = ids.data();

            char *text = smiRenderValue(&smiValue, RenderType(type, smiValue),
                                        SMI_RENDER_NAME);
            return FromChar(text);
        }

        switch (value.type)
        {
        case MibBaseType::Integer32:
        case MibBaseType::Enum:
            smiValue.value.integer32 = static_cast<SmiInteger32>(value.signedValue);
            break;
        case MibBaseType::Unsigned32:
            smiValue.value.unsigned32 = static_cast<SmiUnsigned32>(value.unsignedValue);
            break;
        case MibBaseType::Unsigned64:
            smiValue.value.unsigned64 = static_cast<SmiUnsigned64>(value.unsignedValue);
            break;
        case MibBaseType::OctetString:
        case MibBaseType::Bits:
            smiValue.len = static_cast<unsigned int>(value.bytes.size());
            smiValue.value.ptr = reinterpret_cast<unsigned char *>(
                const_cast<char *>(value.bytes.constData()));
            break;
        default:
            break;
        }

        return FromChar(smiRenderValue(&smiValue, RenderType(type, smiValue), SMI_RENDER_ALL));
    }

    QString RenderOidSymbolic(const QVector<quint32> &oid) const override
    {
        if (oid.isEmpty())
            return QString();

        QVector<SmiSubid> ids;
        ids.reserve(oid.size());
        for (quint32 sub : oid)
            ids.append(sub);

        return FromChar(smiRenderOID(static_cast<unsigned int>(ids.size()),
                                     ids.data(), SMI_RENDER_NAME));
    }

private:
    static void ErrorTrampoline(char *path, int line, int severity,
                                char *msg, char *tag)
    {
        // libsmi's handler has no user data and there is one compiler per
        // process, so the active instance is a file-static.
        LibsmiBackend *self = Instance;
        if (!self || !self->handler_)
            return;

        MibError error;
        error.path = FromChar(path);
        error.line = line;
        error.severity = severity;
        error.message = FromChar(msg);
        error.tag = FromChar(tag);

        self->handler_(error);
    }

    static SmiNode *Raw(const MibNodeInfo *node)
    {
        return static_cast<const LibsmiNodeInfo *>(node)->raw();
    }

    static SmiType *RawType(const MibTypeInfo *type)
    {
        return type ? static_cast<const LibsmiTypeInfo *>(type)->raw() : nullptr;
    }

    // Rendering without a MIB type still has to work: a Counter64 whose type
    // is unknown (or whose node was never loaded) is printed as a plain
    // number. libsmi needs a type structure for that, so synthesise one --
    // the same thing the call sites used to do by hand.
    static SmiType *RenderType(const MibTypeInfo *type, SmiValue &scratch)
    {
        if (SmiType *raw = RawType(type))
            return raw;

        static SmiType anonymous;
        memset(&anonymous, 0, sizeof(anonymous));
        anonymous.basetype = scratch.basetype;
        return &anonymous;
    }

    const MibNodeInfo *Node(SmiNode *n) const
    {
        if (!n)
            return nullptr;

        auto it = nodes_.constFind(n);
        if (it != nodes_.constEnd())
            return it.value();

        LibsmiNodeInfo *node = new LibsmiNodeInfo(n);
        nodes_.insert(n, node);

        node->SetType(internType(smiGetNodeType(n)));
        node->SetModule(internModule(smiGetNodeModule(n)));

        return node;
    }

    const MibTypeInfo *internType(SmiType *t) const
    {
        if (!t)
            return nullptr;

        auto it = types_.constFind(t);
        if (it != types_.constEnd())
            return it.value();

        LibsmiTypeInfo *type = new LibsmiTypeInfo(t);
        types_.insert(t, type);
        return type;
    }

    const MibModuleInfo *internModule(SmiModule *m) const
    {
        if (!m)
            return nullptr;

        auto it = modules_.constFind(m);
        if (it != modules_.constEnd())
            return it.value();

        LibsmiModuleInfo *module = new LibsmiModuleInfo(m);
        modules_.insert(m, module);

        module->SetIdentity(internModuleIdentity(m));
        return module;
    }

    const MibNodeInfo *internModuleIdentity(SmiModule *m) const
    {
        return Node(smiGetModuleIdentityNode(m));
    }

    ErrorHandler handler_;
    MibErrorLevel errorLevel_ = MibErrorLevel::Errors;
    bool initialised_ = false;

    mutable QHash<SmiNode *, LibsmiNodeInfo *> nodes_;
    mutable QHash<SmiType *, LibsmiTypeInfo *> types_;
    mutable QHash<SmiModule *, LibsmiModuleInfo *> modules_;

    static LibsmiBackend *Instance;
};

LibsmiBackend *LibsmiBackend::Instance = nullptr;

LibsmiBackend::LibsmiBackend()
{
    Instance = this;
}

LibsmiBackend::~LibsmiBackend()
{
    Shutdown();
    if (Instance == this)
        Instance = nullptr;
}

} // namespace

MibBackend *CreateLibsmiBackend()
{
    return new LibsmiBackend();
}
