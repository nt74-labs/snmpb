// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// net-snmp implementation of MibBackend.
//
// net-snmp keeps MIB modules in one global `struct tree` per node (see
// <net-snmp/library/parse.h>). That structure is what this file adapts; it is
// lower level than libsmi's typed API, so several answers have to be derived:
//
//   node kind      net-snmp marks tables and rows with TYPE_OTHER and no
//                  further distinction. A row is TYPE_OTHER with an INDEX or
//                  AUGMENTS clause; a table is TYPE_OTHER whose child is a row;
//                  anything else with TYPE_OTHER is a plain node. Nodes with a
//                  concrete syntax are columns when their parent is a row and
//                  scalars otherwise.
//
//   child order    net-snmp prepends children, so child_list walks them in
//                  reverse declaration order. This file sorts by sub-identifier,
//                  which is the OID order a MIB tree is expected to show.
//
//   module header  net-snmp parses the MODULE-IDENTITY body for DESCRIPTION but
//                  discards ORGANIZATION, CONTACT-INFO and REVISION. Those three
//                  are read back from the module file text, because the
//                  Modules tab displays them.
//
// Known losses against libsmi, both documented in
// docs/adr/0001-net-snmp-mib-backend.md:
//
//  * struct range_list stores `int low, high`, so a constraint bound above
//    2^31-1 parses sign-wrapped. Unsigned-family bounds up to 2^32-1 are
//    recovered with the same (unsigned) recast net-snmp's own
//    print_range_value applies (see MibTypeImpl::Ranges); bounds above
//    2^32-1 cannot exist in those 32-bit fields. The value types
//    themselves are unaffected.
//  * struct index_list records only a label and an implied flag, so SPARSE and
//    EXPAND indexes cannot be told apart from a plain INDEX. AUGMENTS is a
//    separate field and is reported correctly.
//
// Handles are interned per `struct tree` pointer and owned by the backend.
// They stay valid until Restart()/Shutdown(), which is when net-snmp
// frees the tree -- the contracts below do not depend on a backend.
//
// Integration notes, from net-snmp's own documentation
// (docs/README.thread, docs/README.mibs and the "Header files" wiki page):
//
//  * Headers.  net-snmp recommends <net-snmp/net-snmp-includes.h> for
//    applications and allows including the sub-headers directly for the sake of
//    the preprocessor, which is what this file does. All of them are wrapped in
//    extern "C" by the package, so no wrapper is needed here.
//
//  * One translation unit.  net-snmp-config.h defines autoconf symbols
//    (PACKAGE_*, HAVE_*, VERSION) that collide with another package's own
//    config.h; the documentation's advice is to keep it out of shared headers.
//    It is included only here, and this header tree is PRIVATE to snmpb_mib.
//
//  * Initialisation.  init_snmp()/netsnmp_init_mib() read MIBS and MIBDIRS from
//    the environment, which would make what the user sees depend on shell
//    state, so this backend calls netsnmp_init_mib_internals() and registers
//    directories explicitly.  MIB-only use needs neither init_snmp() nor
//    snmp_shutdown(); shutdown_mib() is the matching call.
//
//  * Logging.  stderr logging is disabled and messages are routed through
//    the backend log handlers, because a GUI started from a desktop launcher has
//    no stderr and net-snmp writes parser diagnostics at LOG_WARNING by default.
//
//  * Threads.  README.thread is explicit: "The MIB parsing functions use global
//    shared data and are not multi-thread safe when the MIB tree is under
//    construction. Once the tree is built, the data can be safely referenced
//    from any thread."  Init/Restart/LoadModule therefore run on the GUI thread
//    only.  The one worker thread in the application (DiscoveryThread) does not
//    touch the MIB at all; keeping it that way is a requirement, not a detail.

#include "mibbackend.h"
#include "mibencoding.h"
#include "valueformatter.h"

#include <net-snmp/net-snmp-config.h>
#include <net-snmp/types.h>
#include <net-snmp/library/asn1.h>
#include <net-snmp/library/mib.h>
#include <net-snmp/library/parse.h>
#include <net-snmp/library/snmp_api.h>
#include <net-snmp/library/oid.h>
#include <net-snmp/library/snmp_impl.h>
#include <net-snmp/library/snmp_logging.h>
#include <net-snmp/library/default_store.h>
#include <net-snmp/mib_api.h>

#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QHash>
#include <QTemporaryFile>
#include <QRegularExpression>
#include <QSet>

#include <algorithm>
#include <cctype>
#include <cstring>
#ifndef _WIN32
#include <syslog.h>   // LOG_ERR / LOG_WARNING
#endif
// On Windows net-snmp's own <net-snmp/library/snmp_logging.h>, included
// above, defines the LOG_* priority constants syslog.h carries on Unix;
// only the constants are used here, never syslog() itself.

namespace
{

// ---------------------------------------------------------------------------
// Enum mapping
// ---------------------------------------------------------------------------

MibAccess ToAccess(int a)
{
    switch (a)
    {
    case MIB_ACCESS_READONLY:  return MibAccess::ReadOnly;
    case MIB_ACCESS_READWRITE: return MibAccess::ReadWrite;
    case MIB_ACCESS_WRITEONLY: return MibAccess::WriteOnly;
    case MIB_ACCESS_NOTIFY:    return MibAccess::Notify;
    case MIB_ACCESS_CREATE:    return MibAccess::ReadCreate;
    case MIB_ACCESS_NOACCESS:  return MibAccess::NotAccessible;
    default:                   return MibAccess::Unknown;
    }
}

MibStatus ToStatus(int s)
{
    switch (s)
    {
    case MIB_STATUS_CURRENT:    return MibStatus::Current;
    case MIB_STATUS_DEPRECATED: return MibStatus::Deprecated;
    case MIB_STATUS_MANDATORY:  return MibStatus::Mandatory;
    case MIB_STATUS_OPTIONAL:   return MibStatus::Optional;
    case MIB_STATUS_OBSOLETE:   return MibStatus::Obsolete;
    default:                    return MibStatus::Unknown;
    }
}

// The ASN.1 type a value on the wire has, from net-snmp's own node type.
// COUNTER/GAUGE/TIMETICKS are all Unsigned32 at the SMI level; only
// rendering distinguishes them.
MibBaseType ToBaseType(int type, bool hasEnums)
{
    switch (type)
    {
    case TYPE_INTEGER:      return hasEnums ? MibBaseType::Enum
                                            : MibBaseType::Integer32;
    case TYPE_INTEGER32:    return MibBaseType::Integer32;
    case TYPE_OCTETSTR:
    case TYPE_IPADDR:
    case TYPE_NETADDR:
    case TYPE_OPAQUE:       return MibBaseType::OctetString;
    case TYPE_BITSTRING:    return MibBaseType::Bits;
    case TYPE_OBJID:        return MibBaseType::ObjectIdentifier;
    case TYPE_COUNTER:
    case TYPE_GAUGE:
    case TYPE_TIMETICKS:
    case TYPE_UINTEGER:
    case TYPE_UNSIGNED32:   return MibBaseType::Unsigned32;
    case TYPE_COUNTER64:    return MibBaseType::Unsigned64;
    default:                return MibBaseType::Unknown;
    }
}

// The matching ASN.1 tag, for the renderers.
u_char ToAsnType(int type, bool hasEnums)
{
    switch (type)
    {
    case TYPE_INTEGER:      return hasEnums ? ASN_INTEGER : ASN_INTEGER;
    case TYPE_INTEGER32:    return ASN_INTEGER;
    case TYPE_OCTETSTR:     return ASN_OCTET_STR;
    case TYPE_IPADDR:       return ASN_IPADDRESS;
    case TYPE_NETADDR:      return ASN_IPADDRESS;
    case TYPE_OPAQUE:       return ASN_OPAQUE;
    case TYPE_BITSTRING:    return ASN_OCTET_STR;   // rendered as bytes
    case TYPE_OBJID:        return ASN_OBJECT_ID;
    case TYPE_COUNTER:      return ASN_COUNTER;
    case TYPE_GAUGE:        return ASN_GAUGE;
    case TYPE_TIMETICKS:    return ASN_TIMETICKS;
    case TYPE_UINTEGER:
    case TYPE_UNSIGNED32:   return ASN_UNSIGNED;
    case TYPE_COUNTER64:    return ASN_COUNTER64;
    default:                return ASN_NULL;
    }
}

QString FromChar(const char *s)
{
    return s ? QString::fromUtf8(s) : QString();
}

// net-snmp hands back DESCRIPTION/REFERENCE exactly as written in the module:
// continuation lines keep the source file's indentation, and the properties
// panel is laid out for the plain form -- with the indentation left in, every
// paragraph after the first is ragged.
//
// Dedenting per line rather than re-flowing the text keeps the author's line
// breaks and any deliberate blank lines, which is what the MIB author
// intended, while making the result independent of the file's own layout.
QString NormalizeText(const char *s)
{
    if (!s)
        return QString();

    QStringList lines = QString::fromUtf8(s).split(QLatin1Char('\n'));

    // Trailing whitespace is never meaningful and shows up as ragged gaps in
    // the properties panel.
    for (QString &line : lines)
    {
        int end = line.size();
        while (end > 0 && line.at(end - 1).isSpace())
            --end;
        line.truncate(end);
    }

    while (!lines.isEmpty() && lines.first().isEmpty())
        lines.removeFirst();
    while (!lines.isEmpty() && lines.last().isEmpty())
        lines.removeLast();

    // The first line of a DESCRIPTION starts immediately after the opening
    // quote, so it carries no indentation; every continuation line carries the
    // module file's. Removing that indentation is what makes the panel read as
    // a paragraph instead of a ragged block.
    //
    // The amount removed is the *smallest* indentation among the continuation
    // lines, not each line's own: a lot of IETF descriptions contain ASCII
    // tables whose columns line up because of the extra indentation inside the
    // clause, and trimming every line individually collapses them into
    // unreadable text (1599 nodes in the shipped set, every policy table in
    // IP-FORWARD-MIB among them). This is also exactly what libsmi did, so the
    // two backends agree.
    int common = -1;
    for (int i = 1; i < lines.size(); ++i)
    {
        if (lines.at(i).isEmpty())
            continue;

        int indent = 0;
        while (indent < lines.at(i).size() &&
               lines.at(i).at(indent) == QLatin1Char(' '))
            ++indent;

        common = (common < 0) ? indent : qMin(common, indent);
    }

    if (common > 0)
    {
        for (int i = 1; i < lines.size(); ++i)
            lines[i].remove(0, qMin(common, lines.at(i).size()));
    }

    return lines.join(QLatin1Char('\n'));
}

QVector<quint32> OidOf(const struct tree *node)
{
    QVector<quint32> ids;

    for (const struct tree *n = node; n; n = n->parent)
        ids.prepend(static_cast<quint32>(n->subid));

    return ids;
}

bool IsRow(const struct tree *node)
{
    return node && node->type == TYPE_OTHER &&
           (node->indexes != nullptr || node->augments != nullptr);
}

bool IsTable(const struct tree *node)
{
    if (!node || node->type != TYPE_OTHER || node->indexes || node->augments)
        return false;

    for (const struct tree *child = node->child_list; child;
         child = child->next_peer)
    {
        if (IsRow(child))
            return true;
    }

    return false;
}

// A node carries a value ifnet-snmp gave it a concrete syntax.
bool HasSyntax(const struct tree *node)
{
    return node && node->type > TYPE_OTHER && node->type <= TYPE_SIMPLE_LAST;
}

// ---------------------------------------------------------------------------
// Handles
// ---------------------------------------------------------------------------

// DISPLAY-HINT application belongs to the compiler: RFC 2579 has a small
// grammar and net-snmp has implemented it correctly for two decades. We only
// need the text, so the printer is called for that one case.
/* The agent's bytes and the MIB's DISPLAY-HINT both come from outside.
 * net-snmp's octet-string printer (5.9.4/5.9.5.2) reads `width` bytes for
 * x/d/o without checking the remaining length, so a hostile hint
 * ("99999999x") or a short value over-reads the heap. Reject numeric
 * widths above 8 bytes and pad the value with zeros so the last partial
 * group's reads stay inside the buffer. */
bool HintIsSafe(const char *hint, int *pad)
{
    *pad = 0;
    if (!hint)
        return false;

    const char *p = hint;
    while (*p)
    {
        if (*p == '*')
            ++p;

        int digits = 0;
        long value = 0;
        while (*p >= '0' && *p <= '9')
        {
            if (++digits > 9)
                return false;
            value = value * 10 + (*p++ - '0');
        }

        if (!*p)
            return false;
        const char code = *p++;
        if (code == 'x' || code == 'd' || code == 'o')
        {
            const int width = value == 0 ? 1 : int(value);
            if (width > 8)
                return false;
            *pad = qMax(*pad, width);
        }

        // Net-snmp consumes up to two separator/terminator characters
        // after a format code; neither can be a digit or '*'.
        if (*p && *p != '*' && !(*p >= '0' && *p <= '9'))
            ++p;
        if (*p && *p != '*' && !(*p >= '0' && *p <= '9'))
            ++p;
    }
    return true;
}

QString HintedOctets(const QByteArray &bytes, const struct tree *raw)
{
    if (!raw || !raw->hint)
        return QString();

    int pad = 0;
    if (!HintIsSafe(raw->hint, &pad))
        return QString();

    QByteArray safe = bytes;
    if (pad > 0)
        safe.append(QByteArray(pad, '\0'));

    netsnmp_variable_list var;
    memset(&var, 0, sizeof(var));
    var.type = ASN_OCTET_STR;
    var.val.string = reinterpret_cast<u_char *>(
        const_cast<char *>(safe.constData()));
    var.val_len = static_cast<size_t>(bytes.size());

    char buffer[4096] = {};
    snprint_octet_string(buffer, sizeof(buffer), &var, raw->enums, raw->hint,
                         raw->units);

    // The per-type printers still prefix the ASN type name ("STRING: 02:19:..."),
    // which is not part of the value. This is the only text SnmpB now borrows
    // from the printers, so the strip lives next to the call.
    static const QRegularExpression label(
        QStringLiteral("^(STRING|Hex-STRING): "));

    const QString text = FromChar(buffer);
    if (const auto match = label.match(text); match.hasMatch())
        return text.mid(match.capturedLength());

    return text;
}

class NetSnmpTypeInfo : public MibTypeInfo
{
public:
    NetSnmpTypeInfo(const struct tree *node, const MibModuleInfo *module)
        : node_(node), module_(module) {}

    const struct tree *raw() const { return node_; }

    MibBaseType BaseType() const override
    {
        return ToBaseType(node_->type, node_->enums != nullptr);
    }

    // net-snmp keeps only the outermost textual convention for a node, which
    // is the name the properties panel shows.
    //
    // A SYNTAX clause that names one of the SMI base types directly --
    // `SYNTAX Counter32`, `SYNTAX TimeTicks` -- creates a node with no
    // textual convention at all, so the name has to come from the ASN.1 type
    // underneath it. Without this, a large share of the tree shows a blank
    // Syntax row.
    //
    // SMIv1 modules use the RFC 1155 spellings (Counter, Gauge); SMIv2 uses
    // the RFC 2578 ones (Counter32, Gauge32). Plain OCTET STRING and the
    // anonymous enumerations a node declares for itself stay nameless: they
    // genuinely have no name, and the panel falls back to the base type.
    QString Name() const override
    {
        if (node_->tc_index >= 0)
            return FromChar(get_tc_descriptor(node_->tc_index));

        return BaseTypeLabel();
    }

    bool IsImplicit() const override { return Name().isEmpty(); }

    QVector<MibRange> Ranges() const override
    {
        QVector<MibRange> ranges;

        // struct range_list is 32-bit; see the note at the top of this file.
        // net-snmp parses range bounds with strtoul into those plain `int`
        // fields (snmplib/parse.c parse_ranges), so an unsigned bound above
        // 2^31-1 travels sign-wrapped: Unsigned32 (0..4294967295) arrives as
        // {0, -1}. net-snmp's own display path recovers it by casting back
        // (print_range_value prints `(unsigned)rp->high` for the unsigned
        // families), and this backend follows the same convention: for
        // Unsigned32, Gauge/UInteger and OCTET STRING (SIZE) the 32-bit
        // fields carry the unsigned value's bits, not a signed number.
        const bool unsignedBounds =
            node_->type == TYPE_UNSIGNED32 ||
            node_->type == TYPE_GAUGE ||
            node_->type == TYPE_UINTEGER ||
            node_->type == TYPE_OCTETSTR;
        for (const struct range_list *r = node_->ranges; r; r = r->next)
        {
            MibRange range;
            if (unsignedBounds)
            {
                range.min = qint64(quint32(r->low));
                range.max = qint64(quint32(r->high));
            }
            else
            {
                range.min = qint64(r->low);
                range.max = qint64(r->high);
            }
            ranges.append(range);
        }

        return ranges;
    }

    QVector<MibNamedNumber> NamedNumbers() const override
    {
        QVector<MibNamedNumber> values;

        for (const struct enum_list *e = node_->enums; e; e = e->next)
        {
            MibNamedNumber value;
            value.name = FromChar(e->label);
            value.value = e->value;
            values.append(value);
        }

        return values;
    }

    QString Format() const override { return FromChar(node_->hint); }

    QString Units() const override { return FromChar(node_->units); }

private:
    QString BaseTypeLabel() const
    {
        // An enumeration or BITS declared inside the OBJECT-TYPE has no name
        // of its own; it is not a reference to a shared type.
        if (node_->enums)
            return QString();

        const bool smiv1 =
            module_ && module_->Language() == QLatin1String("SMIv1");

        // struct tree::type holds TYPE_* constants from parse.h, not ASN_*
        // tags -- the two namespaces overlap numerically (TYPE_COUNTER is 6,
        // the same value as ASN_OBJECT_ID), so the ASN_* names must not be
        // used here.
        switch (node_->type)
        {
        case TYPE_INTEGER:
        case TYPE_INTEGER32:
            return QStringLiteral("Integer32");
        case TYPE_OBJID:
            return QStringLiteral("ObjectIdentifier");
        case TYPE_COUNTER:
            return smiv1 ? QStringLiteral("Counter") : QStringLiteral("Counter32");
        case TYPE_GAUGE:
            return smiv1 ? QStringLiteral("Gauge") : QStringLiteral("Gauge32");
        case TYPE_TIMETICKS:
            return QStringLiteral("TimeTicks");
        case TYPE_IPADDR:
            return QStringLiteral("IpAddress");
        case TYPE_NETADDR:
            return QStringLiteral("NetworkAddress");
        case TYPE_OPAQUE:
            return QStringLiteral("Opaque");
        case TYPE_COUNTER64:
            return QStringLiteral("Counter64");
        case TYPE_UINTEGER:
        case TYPE_UNSIGNED32:
            return QStringLiteral("Unsigned32");
        default:
            // OCTET STRING, BITS and the anonymous INTEGER above have no name
            // of their own; the panel falls back to the base type.
            return QString();
        }
    }

    const struct tree *node_;
    const MibModuleInfo *module_;
};

class NetSnmpNodeInfo : public MibNodeInfo
{
public:
    explicit NetSnmpNodeInfo(const struct tree *node) : n_(node) {}

    const struct tree *raw() const { return n_; }

    QString Name() const override
    {
        QString name = FromChar(n_->label);

        // net-snmp synthesises labels for anonymous assignments -- "x25#",
        // "anonymous#24". An SMI identifier can never contain '#', so such a
        // label means "this node has no name", and the tree is better off
        // showing the OID alone than an obviously generated string.
        if (name.contains(QLatin1Char('#')))
            return QString();

        return name;
    }

    QVector<quint32> Subids() const override { return OidOf(n_); }

    QString OidString() const override
    {
        if (oid_.isNull())
        {
            QStringList parts;
            for (quint32 sub : OidOf(n_))
                parts << QString::number(sub);
            oid_ = parts.join(QLatin1Char('.'));
        }

        return oid_;
    }

    MibKind Kind() const override
    {
        switch (n_->type)
        {
        case TYPE_TRAPTYPE:     return MibKind::Notification;
        case TYPE_NOTIFTYPE:    return MibKind::Notification;
        case TYPE_OBJGROUP:     return MibKind::Group;
        case TYPE_NOTIFGROUP:   return MibKind::NotificationGroup;
        case TYPE_MODCOMP:      return MibKind::Compliance;
        case TYPE_AGENTCAP:     return MibKind::Capabilities;
        case TYPE_MODID:        return MibKind::ModuleIdentity;
        case TYPE_OBJIDENTITY:  return MibKind::Node;
        default:                break;
        }

        if (IsRow(n_))
            return MibKind::Row;

        if (IsTable(n_))
            return MibKind::Table;

        if (HasSyntax(n_))
            return IsRow(n_->parent) ? MibKind::Column : MibKind::Scalar;

        return MibKind::Node;
    }

    MibDecl Decl() const override
    {
        switch (n_->type)
        {
        case TYPE_TRAPTYPE:     return MibDecl::TrapType;
        case TYPE_NOTIFTYPE:    return MibDecl::NotificationType;
        case TYPE_OBJGROUP:     return MibDecl::ObjectGroup;
        case TYPE_NOTIFGROUP:   return MibDecl::NotificationGroup;
        case TYPE_MODCOMP:      return MibDecl::ModuleCompliance;
        case TYPE_AGENTCAP:     return MibDecl::AgentCapabilities;
        case TYPE_MODID:        return MibDecl::ModuleIdentity;
        case TYPE_OBJIDENTITY:  return MibDecl::ObjectIdentity;
        default:                break;
        }

        // Tables, rows and every object with a syntax are OBJECT-TYPE
        // declarations; a bare OBJECT IDENTIFIER assignment is neither.
        if (IsRow(n_) || IsTable(n_) || HasSyntax(n_))
            return MibDecl::ObjectType;

        return MibDecl::ValueAssignment;
    }

    MibAccess Access() const override { return ToAccess(n_->access); }
    MibStatus Status() const override { return ToStatus(n_->status); }

    bool RowCreatable() const override
    {
        if (!IsRow(n_))
            return false;

        // A row a manager may create has at least one read-create column.
        for (const struct tree *child = n_->child_list; child;
             child = child->next_peer)
        {
            if (child->access == MIB_ACCESS_CREATE)
                return true;
        }

        return false;
    }

    MibIndexKind IndexKind() const override
    {
        if (n_->augments)
            return MibIndexKind::Augment;

        if (n_->indexes)
            return MibIndexKind::Index;

        return MibIndexKind::None;
    }

    QString Units() const override
    {
        // The UNITS clause may be wrapped in the source file; a row in the
        // properties panel has to be one line.
        QString text = NormalizeText(n_->units);
        text.replace(QLatin1Char('\n'), QLatin1Char(' '));
        return text;
    }
    QString Description() const override
    {
        return NormalizeText(n_->description);
    }
    QString DefaultValue() const override
    {
        return NormalizeText(n_->defaultValue);
    }
    QString Reference() const override
    {
        return NormalizeText(n_->reference);
    }

    const MibTypeInfo *Type() const override
    {
        if (!HasSyntax(n_) && !n_->enums)
            return nullptr;

        if (!type_)
            type_ = std::make_unique<NetSnmpTypeInfo>(n_, module_);

        return type_.get();
    }

    const MibModuleInfo *Module() const override { return module_; }
    QStringList OtherModules() const override { return other_modules_; }

    void SetModule(const MibModuleInfo *module) { module_ = module; }
    void SetOtherModules(const QStringList &modules) { other_modules_ = modules; }

private:
    const struct tree *n_;
    const MibModuleInfo *module_ = nullptr;
    QStringList other_modules_;
    mutable std::unique_ptr<NetSnmpTypeInfo> type_;
    mutable QString oid_;
};

class NetSnmpModuleInfo : public MibModuleInfo
{
public:
    NetSnmpModuleInfo(int modid, QString name, QString path)
        : modid_(modid), name_(std::move(name)), path_(std::move(path))
    {
        ReadHeader();
    }

    int ModId() const { return modid_; }

    QString Name() const override { return name_; }
    QString Path() const override { return path_; }
    QString Description() const override { return description_; }
    QString Organization() const override { return organization_; }
    QString ContactInfo() const override { return contact_; }

    QString Language() const override { return language_; }
    QString LastRevision() const override { return revision_; }
    QStringList Imports() const override { return imports_; }

    const MibNodeInfo *Identity() const override { return identity_; }

    QString Document() const override { return document_; }

    void SetDescription(const QString &text) { description_ = text; }
    void SetLanguage(const QString &text) { language_ = text; }
    void SetImports(const QStringList &list) { imports_ = list; }
    void SetIdentity(const MibNodeInfo *node) { identity_ = node; }

private:
    // net-snmp parses DESCRIPTION out of MODULE-IDENTITY but drops
    // ORGANIZATION, CONTACT-INFO and REVISION entirely. They are three simple
    // clauses in the module header, so they are read back from the file rather
    // than left blank in the Modules tab.
    void ReadHeader()
    {
        QFile file(path_);
        if (!file.open(QIODevice::ReadOnly))
            return;

        const QString text = MibEncoding::DecodeText(file.read(1024 * 1024));

        static const QRegularExpression org(
            QStringLiteral("ORGANIZATION\\s*\"([\\s\\S]*?)\""));
        static const QRegularExpression contact(
            QStringLiteral("CONTACT-INFO\\s*\"([\\s\\S]*?)\""));
        static const QRegularExpression revision(
            QStringLiteral("REVISION\\s*\"([^\"]*)\""));

        if (const auto m = org.match(text); m.hasMatch())
            organization_ = m.captured(1).trimmed();

        if (const auto m = contact.match(text); m.hasMatch())
            contact_ = m.captured(1).trimmed();

        if (const auto m = revision.match(text); m.hasMatch())
            revision_ = m.captured(1).trimmed();

        // The document that published the module. Two facts are conflated by
        // every browser's "MIB" column: the SMI module identifier
        // (SNMPv2-MIB) and the RFC that contains it (RFC 3418). We keep the
        // module name for the clauses and show the RFC beside it, because the
        // SMI has no canonical module for an OID and two tools can legitimately
        // name different modules (RFC1213-MIB vs SNMPv2-MIB for sysDescr).
        //
        // The module name is authoritative when it is an RFC module; otherwise
        // the MODULE-IDENTITY DESCRIPTION names the document ("part of RFC
        // 3418", "published as RFC 2863"). A few vendor modules cite an RFC
        // only in a comment, so the whole file is the last resort.
        static const QRegularExpression rfc_name(
            QStringLiteral("^RFC(\\d+)-"), QRegularExpression::CaseInsensitiveOption);

        // A module can mention other RFCs (IF-MIB refers to RFC 1229 as an
        // ancestor), so a bare "RFC nnnn" is the last resort. The document
        // that published *this* revision is introduced by "published as" or
        // "part of"; the MODULE-IDENTITY and its REVISION clauses are both in
        // the file text.
        static const QRegularExpression published(
            QStringLiteral("published as\\s+RFC\\s*(\\d{3,4})"),
            QRegularExpression::CaseInsensitiveOption);
        static const QRegularExpression part_of(
            QStringLiteral("part of[^.]{0,40}?RFC\\s*(\\d{3,4})"),
            QRegularExpression::CaseInsensitiveOption);
        static const QRegularExpression rfc_mention(
            QStringLiteral("\\bRFC\\s*(\\d{3,4})\\b"),
            QRegularExpression::CaseInsensitiveOption);

        if (const auto rfc1 = rfc_name.match(name_); rfc1.hasMatch())
            document_ = QStringLiteral("RFC %1").arg(rfc1.captured(1));
        else if (const auto rfc2 = published.match(text); rfc2.hasMatch())
            document_ = QStringLiteral("RFC %1").arg(rfc2.captured(1));
        else if (const auto rfc3 = part_of.match(text); rfc3.hasMatch())
            document_ = QStringLiteral("RFC %1").arg(rfc3.captured(1));
        else if (const auto rfc4 = rfc_mention.match(description_); rfc4.hasMatch())
            document_ = QStringLiteral("RFC %1").arg(rfc4.captured(1));
        else if (const auto rfc5 = rfc_mention.match(text); rfc5.hasMatch())
            document_ = QStringLiteral("RFC %1").arg(rfc5.captured(1));

        // net-snmp does not record which SMI version a module is written in,
        // and its own parser accepts either. The declaration keywords are the
        // distinguishing feature, and they are all in the file we just read.
        // SMIv2 (RFC 2578) has MODULE-IDENTITY, MAX-ACCESS, NOTIFICATION-TYPE,
        // TEXTUAL-CONVENTION, OBJECT-GROUP and MODULE-COMPLIANCE; SMIv1
        // (RFC 1155/1212) has ACCESS and TRAP-TYPE and has none of those.
        static const QRegularExpression v2(
            QStringLiteral("\\b(MODULE-IDENTITY|MAX-ACCESS|NOTIFICATION-TYPE|"
                           "TEXTUAL-CONVENTION|OBJECT-GROUP|MODULE-COMPLIANCE|"
                           "NOTIFICATION-GROUP|WRITE-SYNTAX)\\b"));
        static const QRegularExpression v1(
            QStringLiteral("\\b(ACCESS|TRAP-TYPE)\\b"));

        if (v2.match(text).hasMatch())
            language_ = QStringLiteral("SMIv2");
        else if (v1.match(text).hasMatch())
            language_ = QStringLiteral("SMIv1");
    }

    int modid_;
    QString name_;
    QString path_;
    QString description_;
    QString organization_;
    QString contact_;
    QString document_;
    QString revision_;
    QString language_ = QStringLiteral("Unknown");
    QStringList imports_;
    const MibNodeInfo *identity_ = nullptr;
};

// ---------------------------------------------------------------------------
// Module-claim collision scan
// ---------------------------------------------------------------------------

// One OID-registration clause from a MIB file's text:
//     name <production> ... ::= { parent subid }
// The label is anchored to the SMI production keyword that opens a
// value assignment (OBJECT-TYPE, MODULE-IDENTITY, ...); taking the
// token nearest "::=" instead would capture the keyword itself
// (e.g. "IDENTIFIER" in "x OBJECT IDENTIFIER ::= { ... }") and
// report phantom claims on every reload. Only the two-arc
// (symbol, number) form is collected: a full numeric registration
// cannot clash with an imported symbol, while "{ parent n }" is
// exactly where two modules meet.
struct DeclaredOid
{
    QString label;
    QString parent;
    unsigned long subid = 0;
    int line = 0;
};

QVector<DeclaredOid> ScanDeclaredOids(const QString &text)
{
    // Blank out IMPORTS blocks first: an import list juxtaposes module
    // names with production keywords ("FROM SOME-VENDOR-MIB\n
    // MODULE-IDENTITY, ..."), which binds a phantom "symbol" to a real
    // OID clause further down. The whole IMPORTS clause ends at its
    // one semicolon and contains no other, so a lazy span is exact.
    // Blanking (not deleting) keeps every offset and line number.
    QString body = text;
    {
        static const QRegularExpression importsRe(
            QStringLiteral("\\bIMPORTS\\b[\\s\\S]*?;"));
        QRegularExpressionMatchIterator it = importsRe.globalMatch(body);
        while (it.hasNext())
        {
            const QRegularExpressionMatch m = it.next();
            for (int i = m.capturedStart(); i < m.capturedEnd(); ++i)
                if (body.at(i) != QLatin1Char('\n'))
                    body[i] = QLatin1Char(' ');
        }
    }
    // Production keywords that open a value assignment. The lazy gap
    // from the keyword to "::=" is the same one MibIndex's identity
    // scan uses: it stops at the clause's own assignment, so an
    // OBJECT-TYPE tail (SYNTAX/ACCESS/DESCRIPTION ...) spans it
    // without binding a later clause's OID.
    static const QRegularExpression re(
        QStringLiteral(
            "\\b([A-Za-z][A-Za-z0-9_-]*)\\s+"
            "(?:OBJECT\\s+IDENTIFIER|OBJECT-IDENTITY|OBJECT-TYPE|"
            "MODULE-IDENTITY|NOTIFICATION-TYPE|MODULE-COMPLIANCE|"
            "AGENT-CAPABILITIES|OBJECT-GROUP|NOTIFICATION-GROUP|"
            "TRAP-TYPE)\\b[\\s\\S]*?::=\\s*\\{\\s*"
            "([A-Za-z][A-Za-z0-9_-]*)\\s*(?:\\(\\s*\\d+\\s*\\))?\\s+"
            "(\\d+)\\s*\\}"));
    QVector<DeclaredOid> out;
    QRegularExpressionMatchIterator it = re.globalMatch(body);
    while (it.hasNext())
    {
        const QRegularExpressionMatch m = it.next();
        DeclaredOid oid;
        oid.label = m.captured(1);
        oid.parent = m.captured(2);
        oid.subid = m.captured(3).toULong();
        oid.line =
            body.left(m.capturedStart()).count(QLatin1Char('\n')) + 1;
        out.append(oid);
    }
    return out;
}

// All labels registered at parent[subid]. net-snmp keeps several
// nodes at one subid as next_peer siblings when modules disagree;
// display code (and snmptranslate) shows only the first, so a
// claim conflict must be judged on this full list.
struct TreeClaim
{
    QString label;
    QString module;
};

QVector<TreeClaim> ClaimsAt(const struct tree *parent, unsigned long subid)
{
    QVector<TreeClaim> out;
    for (const struct tree *c = parent->child_list; c; c = c->next_peer)
        if (c->subid == subid && c->label && *c->label)
        {
            TreeClaim claim;
            claim.label = QString::fromLatin1(c->label);
            if (const struct module *m = find_module(c->modid))
                claim.module = QString::fromLatin1(m->name);
            out.append(claim);
        }
    return out;
}

// ---------------------------------------------------------------------------
// Backend
// ---------------------------------------------------------------------------

class NetSnmpBackend : public MibBackend
{
public:
    NetSnmpBackend();
    ~NetSnmpBackend() override;

    QString Name() const override { return QStringLiteral("net-snmp"); }

    QString Version() const override
    {
#ifdef PACKAGE_VERSION
        return QStringLiteral(PACKAGE_VERSION);
#else
        return QStringLiteral("unknown");
#endif
    }

    QString Homepage() const override
    {
        return QStringLiteral("http://www.net-snmp.org/");
    }

    bool Init(const QStringList &searchPaths) override
    {
        Shutdown();

        // net-snmp quotes the directory back at us in every warning it emits,
        // so it is never handed a path with ".." or a relative entry: the
        // caller normalises, and this is the last gate before the C library
        // sees it.
        paths_.clear();
        for (const QString &path : searchPaths)
        {
            const QString clean = QDir::cleanPath(QDir(path).absolutePath());

            if (!clean.isEmpty() && !paths_.contains(clean))
                paths_ << clean;
        }

        if (paths_.isEmpty())
            return false;

        // Deliberately not netsnmp_init_mib(): that reads MIBS and MIBDIRS
        // from the environment, so what the user gets would depend on shell
        // state. Initialising the internals directly keeps the loaded set
        // exactly what Preferences configured.
        netsnmp_init_mib_internals();

        // Without this every DESCRIPTION comes back null, and the properties
        // panel and the Modules tab would both be empty.
        snmp_set_save_descriptions(1);

        initialised_ = true;
        ApplyErrorLevel();

        // add_mibdir() returns -1 for a directory it cannot read. Silently
        // dropping it turns every module in that directory into "not found",
        // which is what a stale Preferences entry looks like from the outside.
        //
        // Note for restarts: net-snmp keeps the directory registered across
        // shutdown_mib(), so a second Init() with the same paths does not rescan
        // them. Parsed modules are unaffected, and MibModule::RescanPath() reads
        // every file explicitly, so the Modules tab does not depend on the scan.
        for (const QString &path : paths_)
        {
            if (add_mibdir(QFile::encodeName(path).constData()) >= 0)
                continue;

            if (!handler_)
                continue;

            MibError error;
            error.severity = 4;
            error.path = path;
            error.message = QStringLiteral(
                "MIB directory is not readable: %1").arg(path);
            error.tag = QStringLiteral("mibdir");
            handler_(error);
        }

        return true;
    }

    void Restart() override
    {
        const QStringList paths = paths_;
        Shutdown();
        Init(paths);
    }

    void Shutdown() override
    {
        if (initialised_)
        {
            shutdown_mib();
            initialised_ = false;
        }

        qDeleteAll(nodes_);
        qDeleteAll(modules_);
        nodes_.clear();
        modules_.clear();
        children_.clear();
        siblings_.clear();
        module_nodes_.clear();
        paths_.clear();
        path_aliases_.clear();
        loadingParsePath_.clear();

        // The "already built" markers must go with the data they describe.
        // They are keyed by `struct tree` pointers, and net-snmp reuses those
        // addresses when it rebuilds the tree, so a stale marker makes the new
        // tree look half-built: Sibling() returns null for every node because
        // BuildSiblingLinks() thinks it already ran for that parent, and
        // ModuleNodes() returns nothing because the module table is marked
        // complete but empty. Both are user-visible after a MIB path change.
        siblings_built_.clear();
        module_nodes_built_ = false;
    }

    QStringList SearchPaths() const override { return paths_; }

    void SetSearchPaths(const QStringList &paths) override
    {
        if (paths.isEmpty())
            return;

        // Init() already rebuilds the compiler and registers every directory;
        // registering them here as well would add them to a fresh, empty tree
        // and then throw that tree away.
        if (initialised_ && paths == paths_)
            return;

        Init(paths);
    }

    void SetErrorHandler(ErrorHandler handler) override
    {
        handler_ = std::move(handler);
    }

    void SetRuntimeLogHandler(
        std::function<void(const QString &)> handler) override
    {
        runtime_log_ = std::move(handler);
    }

    void SetErrorLevel(MibErrorLevel level) override
    {
        level_ = level;
        ApplyErrorLevel();
    }

    QString LoadModule(const QString &nameOrFile) override
    {
        if (!initialised_)
            return QString();

        // The module-node table is built from the tree at the moment a
        // module is interned; loading another module adds nodes, so the
        // cached view must be rebuilt. Otherwise modules loaded after the
        // first one get no nodes, identity or description.
        module_nodes_.clear();
        module_nodes_built_ = false;
        children_.clear();
        siblings_.clear();
        siblings_built_.clear();
        const QFileInfo info(nameOrFile);
        const bool looks_like_file =
            nameOrFile.contains(QLatin1Char('/')) ||
            nameOrFile.contains(QLatin1Char('\\')) ||
            info.suffix() == QLatin1String("txt") ||
            info.suffix() == QLatin1String("mib") ||
            info.suffix() == QLatin1String("my");

        loading_ = true;
        reportedError_ = false;

        auto loadFile = [&](const QString &originalPath) -> QString {
            QByteArray raw;
            {
                QFile file(originalPath);
                if (file.open(QIODevice::ReadOnly))
                    raw = file.readAll();
            }

            QString parsePath = originalPath;
            QTemporaryFile temp(QDir::tempPath() +
                                QStringLiteral("/snmpb-mib-XXXXXX.mib"));
            if (!raw.isEmpty())
            {
                const QByteArray utf8 = MibEncoding::ToUtf8(raw);
                if (utf8 != raw && temp.open())
                {
                    temp.write(utf8);
                    temp.flush();
                    temp.close();
                    parsePath = temp.fileName();
                    path_aliases_.insert(QDir::cleanPath(parsePath),
                                         originalPath);
                }
            }

            loadingPath_ = originalPath;
            loadingParsePath_ = parsePath == originalPath ? QString() : parsePath;
            // net-snmp suppresses its duplicate-OID warning ("X.Y is
            // both A and B") at warnings level 0, which is what
            // MibErrorLevel::Errors configures. Bump it for the duration
            // of the load so the MIB Library surfaces module collisions
            // (two modules defining children at the same OID) as
            // warning-band diagnostics; restore after.
            const int restoreWarnings = netsnmp_ds_get_int(
                NETSNMP_DS_LIBRARY_ID, NETSNMP_DS_LIB_MIB_WARNINGS);
            if (restoreWarnings == 0)
                snmp_set_mib_warnings(1);
            const int before = get_mib_parse_error_count();
            const bool ok = read_mib(
                QFile::encodeName(parsePath).constData()) != nullptr;
            const int errors = get_mib_parse_error_count() - before;
            if (handler_ && !reportedError_ && errors > 0)
            {
                // The counter below counts every net-snmp complaint,
                // warnings included. By this point reportedError_ says no
                // error-band diagnostic was delivered for this load, so
                // what the counter saw cannot be more severe than a
                // warning; real parse errors arrive as their own messages
                // and never reach this branch.
                MibError error;
                error.path = originalPath;
                error.severity = 4;
                error.message =
                    QStringLiteral("The MIB compiler reported %1 warning(s) "
                                   "reading this file.").arg(errors);
                Deliver(error);
            }
            // Restore the caller's warnings level (see the bump above).
            // Restore the caller's warnings level (see the bump above).
            if (restoreWarnings == 0)
                snmp_set_mib_warnings(0);
            // Post-load collision check. net-snmp resolves a module-claim
            // conflict (two modules registering different labels at the same
            // OID) silently: the first-loaded label stays in the tree and the
            // later declaration is simply not linked, with no diagnostic at
            // any warnings level. Respect that upstream behaviour and report
            // it from our side: rescan the file's registration clauses and
            // flag the ones the tree resolved to a different label.
            if (ok && handler_)
            {
                const QString module = ModuleNameForFile(parsePath);
                const QString text = MibEncoding::ToUtf8(raw);
                const QVector<DeclaredOid> declared = ScanDeclaredOids(text);
                int collisions = 0;
                for (const DeclaredOid &oid : declared)
                {
                    const struct tree *parent = find_node(
                        oid.parent.toLatin1().constData(), get_tree_head());
                    if (!parent)
                    if (!parent)
                        continue; // unresolved parent is the compiler's report
                    const QVector<TreeClaim> claims =
                        ClaimsAt(parent, oid.subid);
                    for (const TreeClaim &claim : claims)
                    {
                        if (claim.label == oid.label)
                            continue; // our own registration, linked or merged
                        if (claim.module == module)
                            continue; // same-file duplicate: the compiler
                                      // reports it ("is both A and B")
                        MibError error;
                        error.path = originalPath;
                        error.line = oid.line;
                        error.severity = 4;
                        error.message = QStringLiteral(
                                            "OID .%1.%2 is already claimed "
                                            "by '%3' (%4); this MIB's '%5' "
                                            "declaration conflicts with it")
                                            .arg(QString::fromLatin1(
                                                     parent->label ?
                                                     parent->label : "?"),
                                                 QString::number(oid.subid),
                                                 claim.label,
                                                 claim.module,
                                                 oid.label);
                        Deliver(error);
                        if (++collisions == 5)
                            break; // one shifted root can flood with repeats
                    }
                    if (collisions == 5)
                        break;
                }
            }
            loadingPath_.clear();
            loadingParsePath_.clear();
            if (!ok)
                return QString();
            return ModuleNameForFile(parsePath);
        };

        QString loaded;

        if (looks_like_file)
        {
            loaded = loadFile(nameOrFile);
        }
        else
        {
            // A module name is resolved against the configured directories
            // first, so a non-UTF-8 vendor file can be normalised before the
            // compiler sees it. The library's own search stays as a fallback
            // for files whose name differs from their module declaration.
            QString candidate;
            for (const QString &path : paths_)
            {
                for (const QString &suffix : {QString(), QStringLiteral(".mib"),
                                              QStringLiteral(".txt"),
                                              QStringLiteral(".my")})
                {
                    const QFileInfo file(QDir(path).filePath(nameOrFile + suffix));
                    if (file.exists() && file.isFile())
                    {
                        candidate = file.absoluteFilePath();
                        break;
                    }
                }
                if (!candidate.isEmpty())
                    break;
            }
            if (!candidate.isEmpty())
                loaded = loadFile(candidate);

            if (loaded.isEmpty())
            {
                const QByteArray name = nameOrFile.toLocal8Bit();
                netsnmp_read_module(name.constData());

                if (which_module(name.constData()) >= 0)
                    loaded = nameOrFile;
            }
        }

        loading_ = false;

        return loaded;
    }

    QList<const MibModuleInfo *> Modules() const override
    {
        QList<const MibModuleInfo *> list;

        const QList<int> ids = AllModuleIds();
        for (int modid : ids)
        {
            if (const MibModuleInfo *module = InternModule(modid))
                list << module;
        }

        return list;
    }

    const MibModuleInfo *ModuleByName(const QString &name) const override
    {
        const QByteArray latin = name.toLatin1();
        const int modid = which_module(latin.constData());
        return modid < 0 ? nullptr : InternModule(modid);
    }

    const MibNodeInfo *NodeByName(const QString &name,
                                  const QString &module) const override
    {
        if (!initialised_)
            return nullptr;

        int modid = -1;
        if (!module.isEmpty())
        {
            const QByteArray latin = module.toLatin1();
            modid = which_module(latin.constData());
            if (modid < 0)
                return nullptr;
        }

        return Node(find_tree_node(name.toLatin1().constData(), modid));
    }

    const MibNodeInfo *NodeByOid(const QVector<quint32> &subids) const override
    {
        if (!initialised_ || subids.isEmpty())
            return nullptr;

        // net-snmp's own `oid` is a typedef, so the argument is called subids
        // to keep the two from colliding.
        QVector<oid> ids;
        ids.reserve(subids.size());
        for (quint32 sub : subids)
            ids.append(static_cast<oid>(sub));

        return Node(get_tree(ids.constData(), ids.size(), get_tree_head()));
    }

    const MibNodeInfo *Child(const MibNodeInfo *node) const override
    {
        if (!node)
            return nullptr;

        const QVector<const struct tree *> &kids = OrderedChildren(Raw(node));
        return kids.isEmpty() ? nullptr : Node(kids.first());
    }

    const MibNodeInfo *Sibling(const MibNodeInfo *node) const override
    {
        if (!node)
            return nullptr;

        BuildSiblingLinks(Raw(node)->parent);
        auto it = siblings_.constFind(Raw(node));
        return it == siblings_.constEnd() ? nullptr : Node(it.value());
    }

    const MibNodeInfo *Parent(const MibNodeInfo *node) const override
    {
        return node ? Node(Raw(node)->parent) : nullptr;
    }

    // net-snmp keeps only the outermost textual convention, with no chain back
    // to the type it is defined from. Nothing in the UI needs the chain: the
    // properties panel shows Name(), and the editor validates against Ranges()
    // and NamedNumbers().
    const MibTypeInfo *ParentType(const MibTypeInfo *) const override
    {
        return nullptr;
    }

    const MibNodeInfo *RelatedNode(const MibNodeInfo *node) const override
    {
        if (!node)
            return nullptr;

        const struct tree *raw = Raw(node);
        if (!raw->augments)
            return nullptr;

        return Node(find_tree_node(raw->augments, raw->modid));
    }

    QList<const MibNodeInfo *> IndexColumns(const MibNodeInfo *row) const override
    {
        QList<const MibNodeInfo *> columns;

        if (!row)
            return columns;

        const struct tree *raw = Raw(row);
        if (!raw->indexes)
            return columns;

        for (const struct index_list *il = raw->indexes; il; il = il->next)
        {
            // An index may name a column of another table (a foreign key), so
            // fall back to a global lookup when the module-scoped one fails.
            struct tree *column = find_tree_node(il->ilabel, raw->modid);
            if (!column)
                column = find_tree_node(il->ilabel, -1);

            if (const MibNodeInfo *interned = Node(column))
                columns << interned;
        }

        return columns;
    }

    bool IndexImplied(const MibNodeInfo *row) const override
    {
        if (!row)
            return false;

        for (const struct index_list *il = Raw(row)->indexes; il; il = il->next)
        {
            if (il->isimplied)
                return true;
        }

        return false;
    }

    QList<const MibNodeInfo *> ModuleNodes(const MibModuleInfo *module) const override
    {
        QList<const MibNodeInfo *> list;

        const auto *concrete = static_cast<const NetSnmpModuleInfo *>(module);
        if (!concrete)
            return list;

        for (const struct tree *raw : ModuleNodeTable().value(concrete->ModId()))
        {
            if (const MibNodeInfo *node = Node(raw))
                list << node;
        }

        return list;
    }

    ValueFormatting::View RenderValue(const MibValue &value,
                                      const MibTypeInfo *type) const override
    {
        // The wire type is the authority on how to *present* a number: an
        // Unsigned32 that the PDU carried as TIMETICKS is a duration, not a
        // count, and Counter32 and Gauge32 print identically but mean
        // different things to whoever reads the cell.
        const struct tree *raw =
            type ? static_cast<const NetSnmpTypeInfo *>(type)->raw() : nullptr;

        const u_char asn = raw ? ToAsnType(raw->type, raw->enums != nullptr)
                               : ToAsnTypeFromBase(value.type);

        // A BITS value arrives as octets; only the MIB knows the bit names.
        if (value.type == MibBaseType::Bits)
            return ValueFormatting::Bits(value.bytes, type);

        const QString units = type ? type->Units() : QString();

        switch (asn)
        {
        case ASN_INTEGER:
            return ValueFormatting::Integer(value.signedValue, type);

        case ASN_COUNTER:
        case ASN_COUNTER64:
            return ValueFormatting::Number(value.unsignedValue,
                                           ValueFormatting::Kind::Counter,
                                           units);

        // ASN_GAUGE and ASN_UNSIGNED share the tag 0x42, so one case.
        case ASN_GAUGE:
            return ValueFormatting::Number(value.unsignedValue,
                                           ValueFormatting::Kind::Gauge, units);

        case ASN_TIMETICKS:
            return ValueFormatting::Ticks(value.unsignedValue);

        case ASN_OBJECT_ID:
            return ValueFormatting::Oid(value.oid, RenderOidSymbolic(value.oid));

        case ASN_IPADDRESS:
            return ValueFormatting::Address(value.bytes);

        case ASN_OCTET_STR:
        case ASN_OPAQUE:
        default:
            break;
        }

        // Everything else is bytes, and the only question is whether they are
        // text. That question is answered in one place, from the bytes
        // themselves, instead of borrowing the compiler's "printable or hex"
        // fallback and losing the difference.
        const QString typeName = type ? type->Name() : QString();
        if (!typeName.isEmpty())
        {
            const ValueFormatting::View addressed =
                ValueFormatting::AddressForType(value.bytes, typeName);
            if (!addressed.pretty.isEmpty())
                return addressed;
        }

        const QString hint = FromChar(raw ? raw->hint : nullptr);
        const QString hinted = hint.isEmpty() ? QString() : HintedOctets(value.bytes, raw);

        return ValueFormatting::Octets(value.bytes, hint, hinted);
    }

    QString RenderOidSymbolic(const QVector<quint32> &subids) const override
    {
        if (!initialised_ || subids.isEmpty())
            return QString();

        QVector<oid> ids;
        ids.reserve(subids.size());
        for (quint32 sub : subids)
            ids.append(static_cast<oid>(sub));

        const struct tree *node =
            get_tree(ids.constData(), ids.size(), get_tree_head());

        QString numeric;
        for (int i = 0; i < ids.size(); i++)
        {
            if (i)
                numeric += QLatin1Char('.');
            numeric += QString::number(static_cast<quint32>(ids.at(i)));
        }

        if (!node || !node->label)
            return numeric;

        const QVector<quint32> base = OidOf(node);
        if (base.size() > subids.size())
            return numeric;

        QString suffix;
        for (int i = base.size(); i < subids.size(); i++)
        {
            suffix += QLatin1Char('.');
            suffix += QString::number(subids.at(i));
        }

        char module_name_buffer[256] = {};
        const char *module = module_name(node->modid, module_name_buffer);

        if (!module)
            return FromChar(node->label) + suffix;

        return FromChar(module) + QStringLiteral("::") +
               FromChar(node->label) + suffix;
    }

private:
    static u_char ToAsnTypeFromBase(MibBaseType type)
    {
        switch (type)
        {
        case MibBaseType::Integer32:
        case MibBaseType::Enum:          return ASN_INTEGER;
        case MibBaseType::OctetString:   return ASN_OCTET_STR;
        case MibBaseType::Unsigned32:    return ASN_UNSIGNED;
        case MibBaseType::Unsigned64:    return ASN_COUNTER64;
        case MibBaseType::Bits:          return ASN_OCTET_STR;
        case MibBaseType::ObjectIdentifier: return ASN_OBJECT_ID;
        case MibBaseType::Unknown:
        default:                         return ASN_NULL;
        }
    }

    void ApplyErrorLevel()
    {
        if (!initialised_)
            return;

        // net-snmp's own verbosity; the messages themselves are captured
        // through the log callback, not printed to stderr.
        switch (level_)
        {
        case MibErrorLevel::Errors:   snmp_set_mib_errors(1);
                                      snmp_set_mib_warnings(0); break;
        case MibErrorLevel::Warnings: snmp_set_mib_errors(1);
                                      snmp_set_mib_warnings(1); break;
        case MibErrorLevel::All:      snmp_set_mib_errors(1);
                                      snmp_set_mib_warnings(2); break;
        }
    }

    void OnLog(int priority, const char *message)
    {
        if (!message)
            return;

        // Outside MIB loading, net-snmp still speaks: rare but real
        // events where nothing else in the UI explains them. The one
        // that matters is the trap receiver dropping an authenticated
        // v3 notification -- net-snmp logs the digest mismatch as
        // "Authentication failed for <user>" (snmpusm.c) and nothing
        // reaches the trap callback for it. Route warning-and-worse to
        // the runtime sink; the request engine's own statuses never use
        // snmp_log, so this stays quiet in normal traffic.
        if (!loading_)
        {
            if (priority <= LOG_WARNING && runtime_log_)
                runtime_log_(QString::fromUtf8(message).trimmed());
            return;
        }

        if (!handler_)
            return;

        MibError error;
        error.path = loadingPath_;

        static const QRegularExpression line_re(
            QStringLiteral("line (\\d+)"));
        if (const auto m = line_re.match(QString::fromUtf8(message)); m.hasMatch())
            error.line = m.captured(1).toInt();

        // Bands the rest of the application relies on: 0-3 error, 4-5
        // warning, 6-9 informational (see MibError in mibbackend.h). net-snmp
        // speaks syslog priorities, which do not line up with them: mapping
        // LOG_WARNING to 2 would render every warning as an error in the MIB
        // editor. net-snmp's print_error() also logs genuine parse warnings
        // ("Warning: ...") at LOG_ERR, so the message prefix, not the
        // priority, is what keeps them out of the error band.
        QString messageText = QString::fromUtf8(message).trimmed();
        int severity = 6;
        if (priority <= LOG_ERR)
            severity = 0;
        else if (priority <= LOG_WARNING)
            severity = 4;
        if (severity < 4 && messageText.startsWith(QLatin1String("Warning: ")))
            severity = 4;

        error.severity = severity;
        if (!loadingParsePath_.isEmpty() &&
            loadingParsePath_ != loadingPath_)
            messageText.replace(loadingParsePath_, loadingPath_);
        error.message = messageText;
        Deliver(error);
    }

    void Deliver(MibError error)
    {
        // MibErrorLevel is the caller's filter, and it is applied here because
        // net-snmp has no equivalent notion.
        switch (level_)
        {
        case MibErrorLevel::Errors:
            if (error.severity > 3)
                return;
            break;
        case MibErrorLevel::Warnings:
            if (error.severity > 5)
                return;
            break;
        case MibErrorLevel::All:
        default:
            break;
        }

        if (error.severity <= 3)
            reportedError_ = true;
        handler_(error);
    }

    static int LogMessage(netsnmp_log_handler *log, int priority,
                          const char *message)
    {
        if (log->priority == priority)
            static_cast<NetSnmpBackend *>(log->magic)->OnLog(priority, message);
        return 1;
    }

    static const struct tree *Raw(const MibNodeInfo *node)
    {
        return static_cast<const NetSnmpNodeInfo *>(node)->raw();
    }

    // net-snmp prepends children, so child_list is in reverse declaration
    // order. Sorting by sub-identifier restores the OID order the tree view
    // expects.
    const QVector<const struct tree *> &OrderedChildren(const struct tree *parent) const
    {
        if (!parent)
        {
            static const QVector<const struct tree *> empty;
            return empty;
        }

        auto it = children_.constFind(parent);
        if (it != children_.constEnd())
            return it.value();

        QVector<const struct tree *> kids;
        for (const struct tree *child = parent->child_list; child;
             child = child->next_peer)
        {
            kids.append(child);
        }

        std::sort(kids.begin(), kids.end(),
                  [](const struct tree *a, const struct tree *b)
                  {
                      return a->subid < b->subid;
                  });

        return children_.insert(parent, kids).value();
    }

    void BuildSiblingLinks(const struct tree *parent) const
    {
        if (!parent || siblings_built_.contains(parent))
            return;

        siblings_built_.insert(parent);

        const QVector<const struct tree *> &kids = OrderedChildren(parent);
        for (int i = 0; i + 1 < kids.size(); i++)
            siblings_.insert(kids.at(i), kids.at(i + 1));
    }

    const MibNodeInfo *Node(const struct tree *raw) const
    {
        if (!raw)
            return nullptr;

        auto it = nodes_.constFind(raw);
        if (it != nodes_.constEnd())
            return it.value();

        auto *node = new NetSnmpNodeInfo(raw);
        nodes_.insert(raw, node);
        node->SetModule(InternModule(raw->modid));
        node->SetOtherModules(OtherModuleNames(raw));

        return node;
    }

    // net-snmp merges duplicate definitions and keeps every module that
    // defined the OID in module_list; [0] owns the node, the rest are the
    // historical or alternative definitions. Resolving them here keeps the
    // dependency on net-snmp's C structures inside the backend.
    QStringList OtherModuleNames(const struct tree *raw) const
    {
        QStringList names;
        if (!raw->module_list || raw->number_modules <= 0)
            return names;

        for (int i = 0; i < raw->number_modules; i++)
        {
            const int modid = raw->module_list[i];
            if (modid == raw->modid)
                continue;

            if (const MibModuleInfo *module = InternModule(modid))
            {
                if (!names.contains(module->Name()))
                    names << module->Name();
            }
        }

        return names;
    }

    const MibModuleInfo *InternModule(int modid) const
    {
        if (modid < 0)
            return nullptr;

        auto it = modules_.constFind(modid);
        if (it != modules_.constEnd())
            return it.value();

        const struct module *raw = find_module(modid);
        if (!raw)
            return nullptr;

        QString modulePath = FromChar(raw->file);
        const auto alias =
            path_aliases_.constFind(QDir::cleanPath(modulePath));
        if (alias != path_aliases_.constEnd())
            modulePath = alias.value();
        auto *module = new NetSnmpModuleInfo(
            modid, FromChar(raw->name), modulePath);
        modules_.insert(modid, module);

        QStringList imports;
        QSet<int> seen;
        for (int i = 0; i < raw->no_imports; i++)
        {
            const int imported = raw->imports[i].modid;
            if (imported == modid || seen.contains(imported))
                continue;

            seen.insert(imported);
            char buffer[256] = {};
            const char *name = module_name(imported, buffer);
            if (name)
                imports << FromChar(name);
        }
        module->SetImports(imports);

        // MODULE-IDENTITY is TYPE_MODID; that node also carries the module
        // description, which is where net-snmp keeps it.
        const QVector<const struct tree *> nodes =
            ModuleNodeTable().value(modid);
        for (const struct tree *candidate : nodes)
        {
            if (candidate->type != TYPE_MODID)
                continue;

            module->SetIdentity(Node(candidate));
            module->SetDescription(NormalizeText(candidate->description));
            break;
        }

        // Language was detected from the module's own declaration keywords
        // when the file was read, and that answer is the authoritative one: a
        // MODULE-IDENTITY *node* at the module's OID may belong to another
        // module (net-snmp links shared OIDs), which made RFC1269-MIB -- pure
        // SMIv1 -- look like SMIv2.
        if (module->Language().isEmpty() && module->Identity())
            module->SetLanguage(QStringLiteral("SMIv2"));
        else if (module->Language().isEmpty())
        {
            for (const struct tree *candidate : nodes)
            {
                if (candidate->type == TYPE_TRAPTYPE)
                {
                    module->SetLanguage(QStringLiteral("SMIv1"));
                    break;
                }
            }
        }

        return module;
    }

    // One breadth-first pass over the whole tree, grouped by module. Both
    // Modules() and ModuleNodes() need this, and rebuilding it per call would
    // make the Modules tab quadratic.
    const QHash<int, QVector<const struct tree *>> &ModuleNodeTable() const
    {
        if (module_nodes_built_)
            return module_nodes_;

        module_nodes_built_ = true;

        QVector<const struct tree *> stack;
        if (const struct tree *head = get_tree_head())
            stack.append(head);

        while (!stack.isEmpty())
        {
            const struct tree *node = stack.takeLast();

            if (node->modid >= 0)
                module_nodes_[node->modid].append(node);

            // An OID may be defined by several modules -- mib-2 is in both
            // RFC1213-MIB and SNMPv2-MIB, every SMIv1 base node is in both
            // RFC1155-SMI and its successor. net-snmp puts the last
            // definition in `modid` and the rest in `module_list`; without
            // this, nine modules (RFC1155-SMI, RFC-1212, RFC-1215, IPV6-TC,
            // ...) have no node of their own and never appear in the Modules
            // tab, even though LoadModule() reads them perfectly well.
            if (node->module_list)
            {
                for (int i = 0; i < node->number_modules; ++i)
                {
                    const int modid = node->module_list[i];
                    if (modid < 0 || modid == node->modid)
                        continue;

                    // module_list holds each module once per node, but guard
                    // anyway: a duplicate here duplicates a row in the tab.
                    const QVector<const struct tree *> &existing =
                        module_nodes_[modid];
                    if (!existing.contains(node))
                        module_nodes_[modid].append(node);
                }
            }

            for (const struct tree *child = node->child_list; child;
                 child = child->next_peer)
            {
                stack.append(child);
            }
        }

        return module_nodes_;
    }

    QList<int> AllModuleIds() const
    {
        QList<int> ids = ModuleNodeTable().keys();

        // Modules whose declarations are all types or macros -- SNMPv2-TC,
        // SNMPv2-CONF, RFC-1212, RFC-1215, IPV6-TC -- contribute no node to
        // the tree, so a node-derived scan cannot see them at all. net-snmp
        // offers no "list every module" call, but module ids are assigned
        // densely from 1 in read order, so probing past the highest id the
        // tree produced finds them. find_module() is a list walk and does not
        // allocate for an unknown id.
        int highest = 0;
        for (int id : ids)
            highest = qMax(highest, id);

        const int limit = qMin(highest + 128, 1 << 16);
        for (int id = 1; id <= limit; ++id)
        {
            if (!ids.contains(id) && find_module(id))
                ids.append(id);
        }

        // Module ids are assigned in load order, which is the order the
        // loaded-modules list has always shown.
        std::sort(ids.begin(), ids.end());
        return ids;
    }

    QString ModuleNameForFile(const QString &path) const
    {
        const QString cleaned =
            QDir::cleanPath(QFileInfo(path).absoluteFilePath());
        const QList<int> ids = AllModuleIds();

        // The file path the caller handed to read_mib() is what net-snmp
        // stores in the module record, so a string compare resolves it
        // without a canonicalFilePath() syscall per module (on Windows that
        // was tens of milliseconds per loaded module).
        for (int modid : ids)
        {
            const struct module *raw = find_module(modid);
            if (!raw || !raw->file)
                continue;

            const QString file = QDir::cleanPath(FromChar(raw->file));
            if (file.compare(cleaned, Qt::CaseInsensitive) == 0)
                return FromChar(raw->name);
        }

        // Fall back to canonical paths for symlinks, short names and mixed
        // separators net-snmp may have stored instead.
        const QString absolute = QFileInfo(path).canonicalFilePath();
        if (absolute.isEmpty())
            return QString();

        for (int modid : ids)
        {
            const struct module *raw = find_module(modid);
            if (!raw || !raw->file)
                continue;

            if (QFileInfo(FromChar(raw->file)).canonicalFilePath() == absolute)
                return FromChar(raw->name);
        }

        return QString();
    }

    ErrorHandler handler_;
    MibErrorLevel level_ = MibErrorLevel::Errors;
    bool initialised_ = false;
    bool loading_ = false;

    bool reportedError_ = false;
    std::function<void(const QString &)> runtime_log_;
    QString loadingPath_;
    QString loadingParsePath_;
    QHash<QString, QString> path_aliases_;
    QList<netsnmp_log_handler *> logHandlers_;
    QStringList paths_;

    mutable QHash<const struct tree *, NetSnmpNodeInfo *> nodes_;
    mutable QHash<int, NetSnmpModuleInfo *> modules_;
    mutable QHash<const struct tree *, QVector<const struct tree *>> children_;
    mutable QHash<const struct tree *, const struct tree *> siblings_;
    mutable QSet<const struct tree *> siblings_built_;
    mutable QHash<int, QVector<const struct tree *>> module_nodes_;
    mutable bool module_nodes_built_ = false;
};

NetSnmpBackend::NetSnmpBackend()
{
    // 5.9.4 and 5.9.5.2 compare pri_max in opposite directions. Register
    // exact priorities so each parser message reaches OnLog once on both.
    snmp_disable_stderrlog();
    for (int priority = LOG_EMERG; priority <= LOG_DEBUG; ++priority)
    {
        auto *log = netsnmp_register_loghandler(NETSNMP_LOGHANDLER_NONE, priority);
        if (log)
        {
            log->pri_max = priority;
            log->magic = this;
            log->handler = &NetSnmpBackend::LogMessage;
            logHandlers_.append(log);
        }
    }
}

NetSnmpBackend::~NetSnmpBackend()
{
    Shutdown();

    for (auto *log : logHandlers_)
    {
        netsnmp_disable_this_loghandler(log);
        netsnmp_remove_loghandler(log);
        // The struct itself is freed by net-snmp: init_snmp registers
        // atexit(snmp_shutdown), whose shutdown_log_manager() frees every
        // remaining registered handler. Removing here only unlinks.
    }
}

} // namespace

MibBackend *CreateNetSnmpBackend()
{
    return new NetSnmpBackend();
}
