// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// MIB backend interface.
//
// The seam between the application and the MIB compiler. Callers ask
// questions ("what are the children of this node?", "what does this value
// look like?") and never see a compiler structure, so the compiler stays
// replaceable (docs/adr/0001-net-snmp-mib-backend.md).
//
// net-snmp's `struct tree` plus sprint_realloc_* sit behind it, in
// app/netsnmp_backend.cpp, and nothing else in the tree may include parse.h.
//
// Design notes:
//
//  * Handles are opaque, backend-owned, interned and stable for the lifetime
//    of a backend instance. Callers may compare them by pointer and must not
//    keep them across a Restart()/Shutdown(): the MIB tree is rebuilt there.
//
//  * Everything returned is a value (QString, QVector), never a borrowed C
//    string. libsmi returned pointers into a single static render buffer, so
//    two adjacent calls could overwrite each other's text; keeping values here
//    means a handle cannot be invalidated by an unrelated call.
//
//  * Rendering stays with the backend because it is the only place that can
//    do it correctly: enum labels, DISPLAY-HINTs and TimeTicks formatting all
//    come from the MIB compiler, not from the widget.

#ifndef MIBBACKEND_H
#define MIBBACKEND_H

#include <QByteArray>
#include <QList>
#include <QString>
#include <QStringList>
#include <QVector>

#include <functional>

// ---------------------------------------------------------------------------
// Node classification, access and status
// ---------------------------------------------------------------------------

// Mirrors the SMI node kinds SnmpB displays. `Unknown` exists because both
// backends have nodes that fit none of the categories.
enum class MibKind
{
    Node,           // plain OBJECT IDENTIFIER / OBJECT-IDENTITY
    Scalar,
    Table,
    Row,
    Column,
    Notification,
    Group,
    NotificationGroup,
    Compliance,
    Capabilities,
    ModuleIdentity,
    Unknown
};

enum class MibAccess
{
    NotAccessible,
    Notify,
    ReadOnly,
    WriteOnly,
    ReadWrite,
    ReadCreate,
    Install,
    InstallNotify,
    ReportOnly,
    Unknown
};

enum class MibStatus
{
    Current,
    Deprecated,
    Mandatory,
    Optional,
    Obsolete,
    Unknown
};

// The ASN.1 base type, i.e. what the value on the wire actually is.
enum class MibBaseType
{
    Unknown,
    Integer32,
    OctetString,
    ObjectIdentifier,
    Unsigned32,
    Unsigned64,
    Enum,
    Bits
};

// The SMI declaration that introduced the node. Used for the "SMI Type" row
// in the properties panel and to find OBJECT-IDENTIFIER assignments.
enum class MibDecl
{
    Unknown,
    ObjectType,
    ObjectIdentity,
    ModuleIdentity,
    NotificationType,
    TrapType,
    ObjectGroup,
    NotificationGroup,
    ModuleCompliance,
    AgentCapabilities,
    ValueAssignment
};

// ---------------------------------------------------------------------------
// Small value types
// ---------------------------------------------------------------------------

enum class MibIndexKind
{
    None,
    Index,
    Augment,
    Sparse,
    Expand,
    Reorder,
    Unknown
};

struct MibRange
{
    qint64 min = 0;
    qint64 max = 0;
};

struct MibNamedNumber
{
    QString name;
    qint64 value = 0;
};

// A node's type as far as SnmpB cares: base type for parsing SET values,
// ranges for validation, named numbers for the enum combo box, and the
// textual-convention name for display.
class MibTypeInfo
{
public:
    virtual ~MibTypeInfo() = default;

    virtual MibBaseType BaseType() const = 0;

    // Name of the composed type / textual convention, or an empty string when
    // the node uses an anonymous (implicit) type.
    virtual QString Name() const = 0;

    // True for the anonymous type the compiler synthesises for a node's own
    // SYNTAX clause, e.g. the `INTEGER { up(1) }` inside an OBJECT-TYPE.
    // Callers use ParentType() when they want the named definition.
    virtual bool IsImplicit() const = 0;

    virtual QVector<MibRange> Ranges() const = 0;
    virtual QVector<MibNamedNumber> NamedNumbers() const = 0;

    // ASN.1 DISPLAY-HINT, empty when the type has none.
    virtual QString Format() const = 0;

    // MIB UNITS ("bits/s"), empty when the object does not declare any.
    virtual QString Units() const = 0;
};

class MibNodeInfo;
class MibModuleInfo;

namespace ValueFormatting
{
struct View;
}

// ---------------------------------------------------------------------------
// Node handle
// ---------------------------------------------------------------------------

class MibNodeInfo
{
public:
    virtual ~MibNodeInfo() = default;

    virtual QString Name() const = 0;

    // Numeric OID as sub-identifiers. SnmpB needs both forms: the components
    // for callers that want unsigned longs, not a string, and the dotted
    // string for display and for Oid.
    virtual QVector<quint32> Subids() const = 0;
    virtual QString OidString() const = 0;

    virtual MibKind Kind() const = 0;
    virtual MibDecl Decl() const = 0;
    virtual MibAccess Access() const = 0;
    virtual MibStatus Status() const = 0;

    // Row-only: the row can be created by a manager, which is what makes its
    // columns read-create rather than read-write.
    virtual bool RowCreatable() const = 0;

    // Row-only: how the row obtains its index.
    virtual MibIndexKind IndexKind() const = 0;

    virtual QString Units() const = 0;
    virtual QString Description() const = 0;
    virtual QString Reference() const = 0;

    // The DEFVAL clause as the MIB wrote it ("up", "0", "''H"). Empty when the
    // object declares none, which is the common case outside writable objects.
    virtual QString DefaultValue() const = 0;

    // nullptr when the node has no type (plain nodes, tables, notifications).
    virtual const MibTypeInfo *Type() const = 0;
    virtual const MibModuleInfo *Module() const = 0;

    // Modules that define the same OID, other than the one Module() reports.
    // SMI has no "canonical module": sysDescr is defined by both RFC1213-MIB
    // (SMIv1) and SNMPv2-MIB (SMIv2), and a compiler keeps whichever module it
    // parsed first as the owner of the node. net-snmp records the rest; they
    // are what makes a different tool's "RFC1213-MIB" label explainable rather
    // than mysterious. Empty when the OID is defined by one module only.
    virtual QStringList OtherModules() const { return QStringList(); }
};

// ---------------------------------------------------------------------------
// Module handle
// ---------------------------------------------------------------------------

class MibModuleInfo
{
public:
    virtual ~MibModuleInfo() = default;

    virtual QString Name() const = 0;

    // File the module was read from. SnmpB keys the loaded/unloaded lists on
    // this, because two modules may share a file and one file may define one
    // module.
    virtual QString Path() const = 0;

    virtual QString Description() const = 0;
    virtual QString Organization() const = 0;
    virtual QString ContactInfo() const = 0;

    // "SMIv1", "SMIv2", "SMIng", "SPPI" or "Unknown".
    virtual QString Language() const = 0;

    // Date of the most recent REVISION clause, formatted for display; empty
    // when the module has none.
    virtual QString LastRevision() const = 0;

    // Distinct module names this module imports from, in definition order.
    virtual QStringList Imports() const = 0;

    // MODULE-IDENTITY node, or nullptr.
    virtual const MibNodeInfo *Identity() const = 0;

    // The IETF document that published the module, as "RFC 3418", or empty
    // when the file does not say. This is a document number, not an SMI
    // identifier: the module name (SNMPv2-MIB) and the RFC that contains it
    // (RFC 3418) are two different facts, and the details pane shows both.
    virtual QString Document() const = 0;
};

// ---------------------------------------------------------------------------
// Value rendering
// ---------------------------------------------------------------------------

// A concrete value to render. Only the member matching `type` is meaningful.
struct MibValue
{
    MibBaseType type = MibBaseType::Unknown;
    qint64 signedValue = 0;
    quint64 unsignedValue = 0;
    QByteArray bytes;
    QVector<quint32> oid;
};

struct MibError
{
    QString path;
    int line = 0;
    // 0-3 error, 4-5 warning, 6-9 informational. The band boundaries are part
    // of the contract: the MIB editor colours and counts a diagnostic by them,
    // and MibErrorLevel filters by them.
    int severity = 0;
    QString message;
    QString tag;
};

// How much the compiler should tell us. Opening a directory of vendor MIBs
// with full diagnostics produces hundreds of dialogs' worth of noise, while
// "Verify MIB" wants every warning.
enum class MibErrorLevel
{
    Errors,     // fatal problems only (default when loading)
    Warnings,   // + warnings (scanning a MIB directory)
    All         // + informational notes (MIB verification)
};

// ---------------------------------------------------------------------------
// Backend
// ---------------------------------------------------------------------------

class MibBackend
{
public:
    using ErrorHandler = std::function<void(const MibError &)>;

    virtual ~MibBackend() = default;

    // For logs and for the backend-selection environment variable.
    virtual QString Name() const = 0;

    // Identity of the MIB compiler itself, for the About box.
    virtual QString Version() const = 0;
    virtual QString Homepage() const = 0;

    // Initialise the compiler with an ordered list of MIB directories.
    // Calling Init() again is allowed and resets all loaded modules.
    virtual bool Init(const QStringList &searchPaths) = 0;

    // Rebuild the compiler from scratch, keeping the current search path.
    virtual void Restart() = 0;

    virtual void Shutdown() = 0;

    virtual QStringList SearchPaths() const = 0;
    virtual void SetSearchPaths(const QStringList &paths) = 0;

    virtual void SetErrorHandler(ErrorHandler handler) = 0;

    virtual void SetErrorLevel(MibErrorLevel level) = 0;
    // Runtime (non-MIB-loading) sink for net-snmp's rare snmp_log
    // warning-and-worse output -- the trap receiver's silent v3 USM
    // drops are the subclass that needs a surface. Empty discards,
    // the historical behavior.
    virtual void SetRuntimeLogHandler(
        std::function<void(const QString &)> handler) = 0;

    // Read a module by name or by file name. Returns the module name, or an
    // empty string on failure.
    virtual QString LoadModule(const QString &nameOrFile) = 0;

    virtual QList<const MibModuleInfo *> Modules() const = 0;
    virtual const MibModuleInfo *ModuleByName(const QString &name) const = 0;

    // `module` may be empty when the name is unambiguous.
    virtual const MibNodeInfo *NodeByName(const QString &name,
                                          const QString &module = QString()) const = 0;

    // Longest-prefix match, so an instance OID resolves to its object.
    virtual const MibNodeInfo *NodeByOid(const QVector<quint32> &oid) const = 0;

    // Tree navigation. Child/Sibling return nullptr at the end of a list.
    virtual const MibNodeInfo *Child(const MibNodeInfo *node) const = 0;
    virtual const MibNodeInfo *Sibling(const MibNodeInfo *node) const = 0;
    virtual const MibNodeInfo *Parent(const MibNodeInfo *node) const = 0;

    // Named type an anonymous type is derived from, or nullptr.
    virtual const MibTypeInfo *ParentType(const MibTypeInfo *type) const = 0;

    // For rows: the row this one augments, or the row/table its INDEX refers
    // to. nullptr when there is no relation.
    virtual const MibNodeInfo *RelatedNode(const MibNodeInfo *node) const = 0;

    // For rows: the columns that make up the index, in order. Empty when the
    // row has no INDEX clause.
    virtual QList<const MibNodeInfo *> IndexColumns(const MibNodeInfo *row) const = 0;
    virtual bool IndexImplied(const MibNodeInfo *row) const = 0;

    // Every node read from a module, filtered by the caller (the module
    // loader wants the OBJECT-IDENTIFIER assignments). The order is the
    // backend's tree traversal order, not a defined sequence.
    virtual QList<const MibNodeInfo *> ModuleNodes(const MibModuleInfo *module) const = 0;

    // Render a value the way the MIB says it should look: enum labels,
    // TimeTicks as a duration, OCTET STRING per DISPLAY-HINT. The view keeps
    // the exact scalar beside the pretty text, so a cell can show one and a
    // copy action or a SET can use the other.
    virtual ValueFormatting::View RenderValue(const MibValue &value,
                                              const MibTypeInfo *type) const = 0;

    // Render an OID value with symbolic names where the MIB defines them,
    // falling back to numeric for the part that has none.
    virtual QString RenderOidSymbolic(const QVector<quint32> &oid) const = 0;
};

// ---------------------------------------------------------------------------
// Process-wide access
// ---------------------------------------------------------------------------

// The backend is a lazily created singleton: the MIB subsystem is used from
// static helpers (Agent::GetNodeFromOid, MibNode::GetOid) and from widgets
// that have no pointer to the owning Snmpb object, and a MIB compiler is
// process-wide by nature anyway.
//
// It is not thread-safe by design. The MIB compiler builds one process-wide
// tree (net-snmp README.thread), so Init(), Restart(), LoadModule(),
// SetSearchPaths() and Shutdown() belong to the GUI thread. Once the tree is
// built, read-only queries may be issued from any thread.
MibBackend *Mib();

// Common name-with-instance formatting, e.g. "ifDescr.2" for
// ("1.3.6.1.2.1.2.2.1.2", "1.3.6.1.2.1.2.2.1.2.2"). Shared by the trap export,
// the MIB selection dialog and the result log, all of which had their own
// copy of this string walk.
QString MibNameWithInstance(const MibNodeInfo *node, const QString &fullOid);

// The instance part alone (".2" above), including the leading dot; empty when
// the OID is the node itself or does not extend it.
QString MibInstanceSuffix(const MibNodeInfo *node, const QString &fullOid);

// The scalar instance rule: the request OID for a scalar is its node OID
// plus ".0", appended only when the given OID does not already carry an
// instance (RFC 2578 s7.1.13). The Get request path and the Set dialog
// build their OID through this one function, so an instance seed taken
// from a result row passes through verbatim instead of gaining a second
// ".0".
QString MibInstantiatedOid(const MibNodeInfo *node, const QString &oid);

// The label for a dotted instance OID, resolved against the loaded modules:
// "1.3.6.1.2.1.1.5.0" -> "sysName.0". Empty when no module defines the object
// or the text is not a numeric OID. The watch panel and the bookmark dialog
// use it for their prefills.
QString MibLabelForOid(const QString &oid);

// The node behind a dotted instance OID (the object that defines it), or
// nullptr when no loaded module defines it or the text is not numeric.
const MibNodeInfo *MibNodeForOid(const QString &oid);

#endif // MIBBACKEND_H
