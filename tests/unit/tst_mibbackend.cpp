// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// MibBackend contract tests.
//
// These do not test net-snmp as such: they pin the answers SnmpB needs from
// its MIB compiler, against a real MIB tree. The file was written against
// libsmi and had to keep passing unchanged when net-snmp replaced it -- that
// was the parity proof ADR 0001 asked for, and it is why the assertions talk
// about MIB semantics rather than about any one library's structures.

#include <QtTest>

#include <QDir>
#include <QSet>
#include <QTemporaryDir>

#include <algorithm>
#include <functional>

#include "mibbackend.h"
#include "mibdescribe.h"
#include "mibverify.h"
#include "valueformatter.h"

namespace
{

// The shipped tree, as Preferences configures it: one directory per MIB
// family, because that is how the files are laid out.
QStringList MibSearchPaths()
{
    QStringList paths;
    QDir root(QStringLiteral(SNMPB_TEST_MIB_DIR));

    const QStringList subdirs =
        root.entryList(QDir::Dirs | QDir::NoDotAndDotDot, QDir::Name);
    for (const QString &sub : subdirs)
        paths << root.filePath(sub);

    return paths;
}

QString Subids(const MibNodeInfo *node)
{
    QStringList parts;
    for (quint32 sub : node->Subids())
        parts << QString::number(sub);
    return parts.join(QLatin1Char('.'));
}

} // namespace

class TestMibBackend : public QObject
{
    Q_OBJECT

private slots:
    void initTestCase();
    void cleanupTestCase();

    void backendIdentifiesItself();

    void nodeLookupByName();
    void nodeLookupIsModuleQualified();
    void nodeLookupByInstanceOid();
    void nodeLookupOfUnknownOidIsEmpty();

    void childrenAndSiblingsTerminate();
    void fullTreeWalkTerminates();
    void parentOfColumnIsRow();

    void kindAndDeclOfScalar();
    void kindOfTableRowColumn();
    void indexColumnsOfRow();

    void typeOfIntegerColumn();
    void typeOfUnsignedRangeBoundsRecoverTheSignWrap();
    void typeOfEnumerationHasNamedNumbers();
    void typeOfTextualConventionResolvesName();
    void defaultValueOfObjectType();

    // The SYNTAX clause as SMI defines it, and the module/document pair the
    // details pane shows. These are the answers a comparison with another
    // browser turns on.
    void syntaxOfObjectTypes();
    void writeOnlyAccessIsMapped();
    void tablesAndRowsCarryTheirSequenceType();
    void moduleNamesItsDocument();
    void duplicateDefinitionsAreReported();
    void loadCollidingModulesEmitsWarning();
    void columnDerivesItsIndexFromTheRow();

    // The parse diagnostics contract: a file the compiler cannot turn into a
    // module must not fail silently, and a legal file must not produce noise.
    void loadOfBrokenFileReportsParseDiagnostics();
    void loadOfCleanFileReportsNoDiagnostics();
    void verifyReadsEditsAndKeepsLiveNodes();

    void renderOctetString();
    void renderEnumeration();
    void renderCounter64();
    void renderInteger();
    void renderHostileDisplayHint();
    void renderInetAddressTypes();
    void secondModuleKeepsItsNodes();

    void moduleMetadata();
    void moduleImportsAreDistinct();
    void everyNodeKnowsItsModule();

    // net-snmp's own documentation notes there is "no provision for freeing the
    // MIB tree"; this backend does free it on every Preferences change, so the
    // cycle is pinned here rather than assumed safe.
    void restartIsRepeatable();

private:
    MibBackend *mib = nullptr;
};

void TestMibBackend::initTestCase()
{
    mib = Mib();
    QVERIFY(mib);

    const QStringList paths = MibSearchPaths();
    QVERIFY2(!paths.isEmpty(), "MIBDIRS empty: check SNMPB_TEST_MIB_DIR");

    QVERIFY(mib->Init(paths));

    // Failures are silent otherwise, and a MIB compiler that cannot find its
    // imports is the single most likely reason a backend test fails.
    mib->SetErrorHandler([](const MibError &error)
    {
        qWarning("MIB %s:%d [%d] %s", qPrintable(error.path), error.line,
                 error.severity, qPrintable(error.message));
    });
    mib->SetErrorLevel(MibErrorLevel::All);

    // Two modules are enough to exercise imports, tables and textual
    // conventions without making the test slow.
    QVERIFY2(!mib->LoadModule(QStringLiteral("IF-MIB")).isEmpty(),
             qPrintable(paths.join(QLatin1Char(':'))));
    QVERIFY(!mib->LoadModule(QStringLiteral("SNMPv2-MIB")).isEmpty());

    // RFC1213-MIB is the SMIv1 MIB-II module. Loading it beside SNMPv2-MIB is
    // what makes "the same OID is defined twice" testable: the compiler keeps
    // the first definition and records the other module.
    QVERIFY(!mib->LoadModule(QStringLiteral("RFC1213-MIB")).isEmpty());
}

void TestMibBackend::cleanupTestCase()
{
    mib->Shutdown();
}

void TestMibBackend::backendIdentifiesItself()
{
    QVERIFY(!mib->Name().isEmpty());
    QVERIFY(!mib->Version().isEmpty());
    QVERIFY(!mib->Homepage().isEmpty());
}

void TestMibBackend::nodeLookupByName()
{
    const MibNodeInfo *node = mib->NodeByName(QStringLiteral("ifDescr"));
    QVERIFY(node);
    QCOMPARE(node->Name(), QStringLiteral("ifDescr"));
    QCOMPARE(Subids(node), QStringLiteral("1.3.6.1.2.1.2.2.1.2"));
    QCOMPARE(node->OidString(), QStringLiteral("1.3.6.1.2.1.2.2.1.2"));
}

void TestMibBackend::nodeLookupIsModuleQualified()
{
    QVERIFY(mib->NodeByName(QStringLiteral("ifDescr"), QStringLiteral("IF-MIB")));
    QVERIFY(!mib->NodeByName(QStringLiteral("ifDescr"),
                             QStringLiteral("SNMPv2-MIB")));
}

void TestMibBackend::nodeLookupByInstanceOid()
{
    // An instance OID must resolve to the object that defines it; the log and
    // the trap export both depend on this.
    const MibNodeInfo *node =
        mib->NodeByOid({1, 3, 6, 1, 2, 1, 2, 2, 1, 2, 7});
    QVERIFY(node);
    QCOMPARE(node->Name(), QStringLiteral("ifDescr"));
}

void TestMibBackend::nodeLookupOfUnknownOidIsEmpty()
{
    // Nothing in the tree below 1.3.6.1.4.1.999999.1 -- but note that any
    // prefix that *does* exist wins, so use a path that cannot resolve.
    const MibNodeInfo *node = mib->NodeByOid({9, 9, 9, 9, 9, 9});
    QVERIFY(!node);
}

void TestMibBackend::childrenAndSiblingsTerminate()
{
    const MibNodeInfo *root = mib->NodeByName(QStringLiteral("iso"));
    QVERIFY(root);
    QVERIFY(mib->Child(root));

    // A cycle or a runaway sibling list would hang the tree view, so bound it.
    int count = 0;
    for (const MibNodeInfo *child = mib->Child(root);
         child && count < 1000;
         child = mib->Sibling(child))
    {
        QVERIFY(mib->Parent(child) == root);
        count++;
    }

    QVERIFY(count > 0);
    QVERIFY(count < 1000);
}

// PopulateSubTree() recurses the whole reachable tree for every view. A cycle
// in child or sibling links would hang the GUI, so walk it here with a budget
// and a depth cap.
void TestMibBackend::fullTreeWalkTerminates()
{
    const MibNodeInfo *root = mib->NodeByName(QStringLiteral("iso"));
    QVERIFY(root);

    int budget = 200000;
    int visited = 0;

    std::function<bool(const MibNodeInfo *, int)> walk =
        [&](const MibNodeInfo *node, int depth) -> bool
        {
            if (!node || depth > 64 || --budget <= 0)
                return budget > 0;

            visited++;

            for (const MibNodeInfo *child = mib->Child(node);
                 child;
                 child = mib->Sibling(child))
            {
                if (!walk(child, depth + 1))
                    return false;
            }

            return true;
        };

    QVERIFY(walk(root, 0));
    // The tree must contain something beyond the root, or the tree view is
    // empty for a reason the backend should not be hiding.
    QVERIFY(visited > 10);
}

void TestMibBackend::parentOfColumnIsRow()
{
    const MibNodeInfo *column = mib->NodeByName(QStringLiteral("ifDescr"));
    const MibNodeInfo *row = mib->Parent(column);

    QVERIFY(row);
    QCOMPARE(row->Name(), QStringLiteral("ifEntry"));
    QCOMPARE(mib->Parent(row)->Name(), QStringLiteral("ifTable"));
}

void TestMibBackend::kindAndDeclOfScalar()
{
    const MibNodeInfo *node = mib->NodeByName(QStringLiteral("sysDescr"));
    QVERIFY(node);
    QCOMPARE(node->Kind(), MibKind::Scalar);
    QCOMPARE(node->Decl(), MibDecl::ObjectType);
    QCOMPARE(node->Access(), MibAccess::ReadOnly);
}

void TestMibBackend::kindOfTableRowColumn()
{
    QCOMPARE(mib->NodeByName(QStringLiteral("ifTable"))->Kind(), MibKind::Table);
    QCOMPARE(mib->NodeByName(QStringLiteral("ifEntry"))->Kind(), MibKind::Row);
    QCOMPARE(mib->NodeByName(QStringLiteral("ifDescr"))->Kind(), MibKind::Column);
}

void TestMibBackend::indexColumnsOfRow()
{
    const MibNodeInfo *row = mib->NodeByName(QStringLiteral("ifEntry"));
    QVERIFY(row);
    QCOMPARE(row->IndexKind(), MibIndexKind::Index);

    const QList<const MibNodeInfo *> columns = mib->IndexColumns(row);
    QCOMPARE(columns.size(), 1);
    QCOMPARE(columns.first()->Name(), QStringLiteral("ifIndex"));
    QVERIFY(!mib->IndexImplied(row));
}

void TestMibBackend::typeOfIntegerColumn()
{
    const MibNodeInfo *node = mib->NodeByName(QStringLiteral("ifIndex"));
    QVERIFY(node);

    const MibTypeInfo *type = node->Type();
    QVERIFY(type);
    QCOMPARE(type->BaseType(), MibBaseType::Integer32);

    // InterfaceIndex is a textual convention over Integer32.
    QCOMPARE(type->Name(), QStringLiteral("InterfaceIndex"));
    QVERIFY(type->IsImplicit() == false);
}

void TestMibBackend::typeOfUnsignedRangeBoundsRecoverTheSignWrap()
{
    // net-snmp parses range bounds with strtoul into `int` fields
    // (snmplib/parse.c parse_ranges), so Unsigned32 (0..4294967295)
    // arrives sign-wrapped as {0, -1}; net-snmp's own display path
    // recasts (print_range_value), and so must the backend. This is
    // the shape the MediaKind vendor MIBs use (Uint32), and without
    // the recast the Set dialog rejects every value for such an OID.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("snmpb-urange.mib"));
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
    file.write(
        "SNMPB-URANGE-TEST-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises, OBJECT-TYPE FROM RFC1155-SMI;\n"
        "snmpbDword OBJECT-TYPE\n"
        "    SYNTAX Unsigned32 (0..4294967295)\n"
        "    MAX-ACCESS read-write\n"
        "    STATUS current\n"
        "    DESCRIPTION \"full-width unsigned range\"\n"
        "    ::= { enterprises 99907 }\n"
        "snmpbSigned OBJECT-TYPE\n"
        "    SYNTAX Integer32 (-5..20)\n"
        "    MAX-ACCESS read-write\n"
        "    STATUS current\n"
        "    DESCRIPTION \"negative signed range\"\n"
        "    ::= { enterprises 99908 }\n"
        "END\n");
    file.close();

    const QString loaded = mib->LoadModule(path);
    QCOMPARE(loaded, QStringLiteral("SNMPB-URANGE-TEST-MIB"));

    const MibNodeInfo *dword =
        mib->NodeByName(QStringLiteral("snmpbDword"), loaded);
    QVERIFY(dword);
    const QVector<MibRange> unsignedRange = dword->Type()->Ranges();
    QCOMPARE(unsignedRange.size(), 1);
    QCOMPARE(unsignedRange.at(0).min, Q_INT64_C(0));
    QCOMPARE(unsignedRange.at(0).max, Q_INT64_C(4294967295));

    // Integer-family bounds keep their sign: the recast must not turn a
    // real signed value into a large unsigned one.
    const MibNodeInfo *signedNode =
        mib->NodeByName(QStringLiteral("snmpbSigned"), loaded);
    QVERIFY(signedNode);
    const QVector<MibRange> signedRange = signedNode->Type()->Ranges();
    QCOMPARE(signedRange.size(), 1);
    QCOMPARE(signedRange.at(0).min, Q_INT64_C(-5));
    QCOMPARE(signedRange.at(0).max, Q_INT64_C(20));
}

void TestMibBackend::typeOfEnumerationHasNamedNumbers()
{
    const MibNodeInfo *node = mib->NodeByName(QStringLiteral("ifAdminStatus"));
    QVERIFY(node);

    const MibTypeInfo *type = node->Type();
    QVERIFY(type);
    QCOMPARE(type->BaseType(), MibBaseType::Enum);

    const QVector<MibNamedNumber> values = type->NamedNumbers();
    QCOMPARE(values.size(), 3);
    QCOMPARE(values.at(0).name, QStringLiteral("up"));
    QCOMPARE(values.at(0).value, 1);
    QCOMPARE(values.at(1).name, QStringLiteral("down"));
    QCOMPARE(values.at(2).name, QStringLiteral("testing"));
}

void TestMibBackend::typeOfTextualConventionResolvesName()
{
    const MibNodeInfo *node = mib->NodeByName(QStringLiteral("ifDescr"));
    QVERIFY(node);

    const MibTypeInfo *type = node->Type();
    QVERIFY(type);
    QCOMPARE(type->BaseType(), MibBaseType::OctetString);

    // ifDescr's SYNTAX is an anonymous OCTET STRING (SIZE (0..255)); the
    // implicit type has no name, and the named type it derives from does.
    if (type->IsImplicit())
    {
        const MibTypeInfo *parent = mib->ParentType(type);
        QVERIFY(parent);
        QVERIFY(!parent->Name().isEmpty());
    }
    else
    {
        QVERIFY(!type->Name().isEmpty());
    }
}

void TestMibBackend::defaultValueOfObjectType()
{
    // IF-MIB declares `DEFVAL { up }` for ifAdminStatus. The details pane shows
    // that clause beside ACCESS and STATUS, so the accessor has to return the
    // MIB's text, not a re-rendered number.
    const MibNodeInfo *node = mib->NodeByName(QStringLiteral("ifAdminStatus"));
    QVERIFY(node);

    // net-snmp 5.9 parses DEFVAL into `struct node` and never copies it onto
    // `struct tree`, which is the handle this backend exposes; upstream does
    // the copy only on master. So the contract is "the MIB's text when the
    // compiler reports it, empty otherwise", never a re-rendered guess.
    const QString defVal = node->DefaultValue();
    QVERIFY2(defVal.isEmpty() || defVal == QStringLiteral("up"),
             qPrintable(defVal));

    // A node with no DEFVAL says so by returning an empty string, which the
    // pane renders as an em dash rather than as "0" or "none".
    const MibNodeInfo *descr = mib->NodeByName(QStringLiteral("sysDescr"));
    QVERIFY(descr);
    QVERIFY(descr->DefaultValue().isEmpty());
}

void TestMibBackend::syntaxOfObjectTypes()
{
    // A textual convention with a size constraint: SIZE is a string
    // constraint, written parenthesised, and the base type is a separate fact.
    const MibNodeInfo *descr = mib->NodeByName(QStringLiteral("sysDescr"));
    QVERIFY(descr);
    const MibObjectDetails descrDetails = DescribeNode(descr, mib);
    QCOMPARE(descrDetails.syntax, QStringLiteral("DisplayString (SIZE (0..255))"));
    QCOMPARE(descrDetails.baseType, QStringLiteral("OCTET STRING"));

    // An integer range is a plain parenthesised constraint. The old renderer
    // said "Integer32 (INTEGER), SIZE 0..127", which is not SMI: SIZE cannot
    // apply to an integer, and Integer32 is not a convention over INTEGER.
    const MibNodeInfo *services = mib->NodeByName(QStringLiteral("sysServices"));
    QVERIFY(services);
    const MibObjectDetails servicesDetails = DescribeNode(services, mib);
    QCOMPARE(servicesDetails.syntax, QStringLiteral("Integer32 (0..127)"));
    QVERIFY(servicesDetails.baseType.isEmpty());

    // A plain application type stays bare: Gauge32 is not "Gauge32 over
    // Unsigned32" in the module.
    const MibNodeInfo *speed = mib->NodeByName(QStringLiteral("ifSpeed"));
    QVERIFY(speed);
    QCOMPARE(DescribeNode(speed, mib).syntax, QStringLiteral("Gauge32"));

    // A textual convention with a range: the convention first, the constraint
    // in the SMI form.
    const MibNodeInfo *index = mib->NodeByName(QStringLiteral("ifIndex"));
    QVERIFY(index);
    const MibObjectDetails indexDetails = DescribeNode(index, mib);
    QCOMPARE(indexDetails.syntax,
             QStringLiteral("InterfaceIndex (1..2147483647)"));
    QCOMPARE(indexDetails.baseType, QStringLiteral("Integer32"));

    // An enumeration keeps the base clause in SYNTAX and its named numbers in
    // the VALUES row, so a long list does not have to be elided in one cell.
    const MibNodeInfo *admin = mib->NodeByName(QStringLiteral("ifAdminStatus"));
    QVERIFY(admin);
    const MibObjectDetails adminDetails = DescribeNode(admin, mib);
    QCOMPARE(adminDetails.syntax, QStringLiteral("INTEGER"));
    QCOMPARE(adminDetails.values,
             QStringLiteral("up(1), down(2), testing(3)"));
}

void TestMibBackend::writeOnlyAccessIsMapped()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("snmpb-writeonly.mib"));
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
    file.write(
        "SNMPB-WRITEONLY-TEST-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises, OBJECT-TYPE FROM RFC1155-SMI;\n"
        "snmpbWriteOnly OBJECT-TYPE\n"
        "    SYNTAX INTEGER\n"
        "    ACCESS write-only\n"
        "    STATUS mandatory\n"
        "    DESCRIPTION \"write-only probe\"\n"
        "    ::= { enterprises 99906 }\n"
        "END\n");
    file.close();

    const QString loaded = mib->LoadModule(path);
    QCOMPARE(loaded, QStringLiteral("SNMPB-WRITEONLY-TEST-MIB"));
    const MibNodeInfo *node =
        mib->NodeByName(QStringLiteral("snmpbWriteOnly"), loaded);
    QVERIFY(node);
    QCOMPARE(node->Access(), MibAccess::WriteOnly);

    const MibObjectDetails details = DescribeNode(node, mib);
    QCOMPARE(details.access, QStringLiteral("write-only"));
    QVERIFY(details.writable);
}

void TestMibBackend::tablesAndRowsCarryTheirSequenceType()
{
    // A table's SYNTAX is "SEQUENCE OF <entry type>"; a row's is the entry
    // type itself. net-snmp discards SEQUENCE declarations, so the renderer
    // derives both rather than reading them back.
    const MibNodeInfo *table = mib->NodeByName(QStringLiteral("ifTable"));
    QVERIFY(table);
    QCOMPARE(DescribeNode(table, mib).syntax,
             QStringLiteral("SEQUENCE OF IfEntry"));

    const MibNodeInfo *entry = mib->NodeByName(QStringLiteral("ifEntry"));
    QVERIFY(entry);
    QCOMPARE(DescribeNode(entry, mib).syntax, QStringLiteral("IfEntry"));

    const MibNodeInfo *orTable = mib->NodeByName(QStringLiteral("sysORTable"));
    QVERIFY(orTable);
    QCOMPARE(DescribeNode(orTable, mib).syntax,
             QStringLiteral("SEQUENCE OF SysOREntry"));

    // TimeStamp is a TC over TimeTicks; net-snmp flattens the parent to the
    // ASN.1 floor (Unsigned32). "Unsigned32" would be the wrong answer to
    // "what is this built on", so no base-type row is shown. The inspector
    // still names the wire type (TimeTicks).
    const MibNodeInfo *orChange = mib->NodeByName(QStringLiteral("sysORLastChange"));
    QVERIFY(orChange);
    QCOMPARE(DescribeNode(orChange, mib).syntax, QStringLiteral("TimeStamp"));
    QVERIFY(DescribeNode(orChange, mib).baseType.isEmpty());
}

void TestMibBackend::moduleNamesItsDocument()
{
    // A module name and an RFC number are different facts. Both are shown,
    // because two browsers can legitimately resolve an OID to different
    // modules while agreeing on the object.
    const MibNodeInfo *descr = mib->NodeByName(QStringLiteral("sysDescr"));
    QVERIFY(descr);
    QVERIFY(descr->Module());
    QCOMPARE(descr->Module()->Name(), QStringLiteral("SNMPv2-MIB"));
    QCOMPARE(descr->Module()->Document(), QStringLiteral("RFC 3418"));

    const MibNodeInfo *table = mib->NodeByName(QStringLiteral("ifTable"));
    QVERIFY(table);
    QVERIFY(table->Module());
    QCOMPARE(table->Module()->Name(), QStringLiteral("IF-MIB"));
    QCOMPARE(table->Module()->Document(), QStringLiteral("RFC 2863"));
}

void TestMibBackend::duplicateDefinitionsAreReported()
{
    // sysDescr is defined by both RFC1213-MIB and SNMPv2-MIB. The compiler
    // keeps the module it parsed first (SNMPv2-MIB here) and records the other
    // one; the details pane shows it as "Also defined by". This is why
    // iReasoning can print RFC1213-MIB for the same object without either
    // tool being wrong about the OID.
    const MibNodeInfo *descr = mib->NodeByName(QStringLiteral("sysDescr"));
    QVERIFY(descr);
    QVERIFY2(descr->OtherModules().contains(QStringLiteral("RFC1213-MIB")),
             qPrintable(descr->OtherModules().join(QStringLiteral(", "))));

    const MibNodeInfo *descrDetails = mib->NodeByName(QStringLiteral("sysContact"));
    QVERIFY(descrDetails);
    QVERIFY(descrDetails->OtherModules().contains(QStringLiteral("RFC1213-MIB")));
}

void TestMibBackend::columnDerivesItsIndexFromTheRow()
{
    // SMI puts INDEX on the row. A column still has a key, and the details
    // pane shows it, marked as derived rather than invented as a clause.
    const MibNodeInfo *column = mib->NodeByName(QStringLiteral("ifDescr"));
    QVERIFY(column);
    const MibObjectDetails details = DescribeNode(column, mib);
    QCOMPARE(details.indexes, QStringLiteral("ifIndex"));
    QVERIFY(details.indexesDerived);

    const MibNodeInfo *row = mib->NodeByName(QStringLiteral("ifEntry"));
    QVERIFY(row);
    const MibObjectDetails rowDetails = DescribeNode(row, mib);
    QCOMPARE(rowDetails.indexes, QStringLiteral("ifIndex"));
    QVERIFY(!rowDetails.indexesDerived);
}

void TestMibBackend::loadOfBrokenFileReportsParseDiagnostics()
{
    // A mangled sub-identifier, the typo class a real editing session
    // produces: the token stream is legal enough that the file passes every
    // structural check, and only the compiler can reject it. The backend must
    // not swallow that rejection: "0 errors" on a file no MIB tool can use is
    // the false all-clear this contract exists to prevent.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("snmpb-broken.mib"));
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
    file.write(
        "SNMPB-BROKEN-TEST-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises FROM SNMPv2-SMI;\n"
        "snmpbBrokenObject OBJECT-IDENTITY\n"
        "    STATUS  current\n"
        "    DESCRIPTION \"broken sub-identifier probe\"\n"
        "    ::= { enterpris (TYPED)e 99999 }\n"
        "END\n");
    file.close();

    QList<MibError> seen;
    mib->SetErrorHandler([&seen](const MibError &error)
    { seen << error; });
    mib->SetErrorLevel(MibErrorLevel::All);

    mib->LoadModule(path);

    QVERIFY2(!seen.isEmpty(),
             "loading a file the compiler rejects produced no diagnostic");
    for (const MibError &error : seen)
    {
        QVERIFY2(error.severity <= 3,
                 qPrintable(QStringLiteral("severity %1: %2")
                                .arg(error.severity)
                                .arg(error.message)));
        QVERIFY2(!error.message.isEmpty(), "empty diagnostic message");
    }

    // Restore the handler the other tests rely on: initTestCase installed a
    // logging one, and the silence it papers over would be the failure above.
    mib->SetErrorHandler([](const MibError &error)
    {
        qWarning("MIB %s:%d [%d] %s", qPrintable(error.path), error.line,
                 error.severity, qPrintable(error.message));
    });
    mib->SetErrorLevel(MibErrorLevel::All);
}

void TestMibBackend::loadOfCleanFileReportsNoDiagnostics()
{
    // The other half of the contract: a legal module must load without a
    // single diagnostic. A linter that cries wolf trains its user to ignore
    // it, so the capture path may not invent errors to justify itself.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("snmpb-clean.mib"));
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
    file.write(
        "SNMPB-CLEAN-TEST-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises FROM SNMPv2-SMI;\n"
        "snmpbCleanObject OBJECT-IDENTITY\n"
        "    STATUS  current\n"
        "    DESCRIPTION \"clean load probe\"\n"
        "    ::= { enterprises 99998 }\n"
        "END\n");
    file.close();

    QList<MibError> seen;
    mib->SetErrorHandler([&seen](const MibError &error)
    { seen << error; });
    mib->SetErrorLevel(MibErrorLevel::All);

    const QString loaded = mib->LoadModule(path);

    QVERIFY2(loaded == QStringLiteral("SNMPB-CLEAN-TEST-MIB"),
             qPrintable(loaded));
    QVERIFY2(seen.isEmpty(),
             qPrintable(seen.isEmpty()
                            ? QString()
                            : seen.first().message));

    mib->SetErrorHandler([](const MibError &error)
    {
        qWarning("MIB %s:%d [%d] %s", qPrintable(error.path), error.line,
                 error.severity, qPrintable(error.message));
    });
    mib->SetErrorLevel(MibErrorLevel::All);
}

void TestMibBackend::verifyReadsEditsAndKeepsLiveNodes()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("edited module.mib"));
    const QString module = QStringLiteral("SNMPB-EDIT-MIB");
    const QByteArray header = "SNMPB-EDIT-MIB DEFINITIONS ::= BEGIN\n";
    const QByteArray definition = "snmpbEdited OBJECT IDENTIFIER ::= { iso 345 }\n";
    QFile file(path);
    auto save = [&](const QByteArray &body) {
        const QByteArray contents = header + body + "END\n";
        if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate))
            return false;
        const bool ok = file.write(contents) == contents.size() && file.flush();
        file.close();
        return ok;
    };

    QVERIFY(save(definition));
    QCOMPARE(mib->LoadModule(path), module);
    const auto *node = mib->NodeByName(QStringLiteral("snmpbEdited"), module);
    QVERIFY(node);

    QList<MibError> seen;
    auto verify = [&]() {
        seen.clear();
        VerifyMibFile(QStringLiteral(SNMPB_TEST_APPLICATION), path,
            {dir.path()}, [&seen](const MibError &error) { seen << error; });
    };
    verify();
    QVERIFY(seen.isEmpty());

    QVERIFY(save("snmpbEdited OBJECT IDENTIFIER ::= { iso (TYPO) }\n"));
    verify();
    QVERIFY(std::any_of(seen.cbegin(), seen.cend(), [&](const MibError &error) {
        return error.severity == 0 && error.line == 2 && error.path == path;
    }));
    QCOMPARE(mib->NodeByName(QStringLiteral("snmpbEdited"), module), node);

    // Two labels on one OID produce a warning without a parse error.
    QVERIFY(save(definition + "snmpbAlias OBJECT IDENTIFIER ::= { iso 345 }\n"));
    verify();
    QCOMPARE(seen.size(), 1);
    QCOMPARE(seen.first().severity, 4);
    QVERIFY(save(definition));
    verify();
    QVERIFY(seen.isEmpty());

    // A quoted string beyond net-snmp's token limit is a print_error warning:
    // those arrive at LOG_ERR with a "Warning: " prefix, and the mapping in
    // OnLog must keep them in the warning band.
    {
        const QByteArray longText(5000, 'x');
        const QByteArray body = "snmpbLong OBJECT-TYPE\n"
            "    SYNTAX Integer32\n"
            "    MAX-ACCESS read-only\n"
            "    STATUS current\n"
            "    DESCRIPTION \"" + longText + "\"\n"
            "    ::= { iso 347 }\n";
        QVERIFY(save(body));
        verify();
        QVERIFY(std::any_of(seen.cbegin(), seen.cend(), [&](const MibError &error) {
            return error.severity == 4 &&
                   error.message.startsWith(QStringLiteral("Warning: string too long"));
        }));
        QVERIFY(save(definition));
        verify();
        QVERIFY(seen.isEmpty());
    }
}

void TestMibBackend::renderOctetString()
{
    const MibNodeInfo *node = mib->NodeByName(QStringLiteral("sysDescr"));
    const MibTypeInfo *type = node->Type();

    MibValue value;
    value.type = MibBaseType::OctetString;
    value.bytes = QByteArray("SnmpB test agent");

    const auto view = mib->RenderValue(value, type);
    QCOMPARE(view.pretty, QStringLiteral("SnmpB test agent"));
    QCOMPARE(view.raw, QString::fromLatin1(value.bytes.toHex()));
    QCOMPARE(view.kind, ValueFormatting::Kind::Text);
}

void TestMibBackend::renderEnumeration()
{
    const MibTypeInfo *type = mib->NodeByName(QStringLiteral("ifAdminStatus"))->Type();

    MibValue value;
    value.type = MibBaseType::Enum;
    value.signedValue = 2;

    // The label, and the number it came from: a reader needs both, and the
    // raw one is what a SET would send back.
    const auto view = mib->RenderValue(value, type);
    QCOMPARE(view.pretty, QStringLiteral("down (2)"));
    QCOMPARE(view.raw, QStringLiteral("2"));
    QCOMPARE(view.kind, ValueFormatting::Kind::Enumerated);
}

void TestMibBackend::renderCounter64()
{
    MibValue value;
    value.type = MibBaseType::Unsigned64;
    value.unsignedValue = 18446744073709551615ULL;

    // No type at all: the value still has to print, with no 64-bit loss.
    const auto view = mib->RenderValue(value, nullptr);
    QCOMPARE(view.pretty, QStringLiteral("18446744073709551615"));
    QCOMPARE(view.raw, QStringLiteral("18446744073709551615"));
    QCOMPARE(view.kind, ValueFormatting::Kind::Counter);
}

void TestMibBackend::renderInteger()
{
    const MibTypeInfo *type = mib->NodeByName(QStringLiteral("ifIndex"))->Type();

    MibValue value;
    value.type = MibBaseType::Integer32;
    value.signedValue = 7;

    const auto view = mib->RenderValue(value, type);
    QCOMPARE(view.pretty, QStringLiteral("7"));
    QCOMPARE(view.raw, QStringLiteral("7"));
}

void TestMibBackend::renderHostileDisplayHint()
{
    // A hostile vendor MIB can carry DISPLAY-HINT "99999999x": net-snmp's
    // printer reads `width` bytes without a bound check. The backend has
    // to reject the hint and pad short values so the printer stays inside
    // the buffer (this test is run under ASan).
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("snmpb-hint.mib"));
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
    file.write(
        "SNMPB-HINT-TEST-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises, OBJECT-TYPE FROM SNMPv2-SMI\n"
        "        TEXTUAL-CONVENTION FROM SNMPv2-TC;\n"
        "SnmpbHostileHint ::= TEXTUAL-CONVENTION\n"
        "    DISPLAY-HINT \"99999999x\"\n"
        "    STATUS current\n"
        "    DESCRIPTION \"hostile hint\"\n"
        "    SYNTAX OCTET STRING (SIZE (0..64))\n"
        "snmpbHostileHint OBJECT-TYPE\n"
        "    SYNTAX SnmpbHostileHint\n"
        "    MAX-ACCESS read-only\n"
        "    STATUS current\n"
        "    DESCRIPTION \"node with hostile hint\"\n"
        "    ::= { enterprises 99903 }\n"
        "SnmpbShortHint ::= TEXTUAL-CONVENTION\n"
        "    DISPLAY-HINT \"4x\"\n"
        "    STATUS current\n"
        "    DESCRIPTION \"short hint\"\n"
        "    SYNTAX OCTET STRING (SIZE (0..64))\n"
        "snmpbShortHint OBJECT-TYPE\n"
        "    SYNTAX SnmpbShortHint\n"
        "    MAX-ACCESS read-only\n"
        "    STATUS current\n"
        "    DESCRIPTION \"node with short hint\"\n"
        "    ::= { enterprises 99904 }\n"
        "END\n");
    file.close();

    const QString loaded = mib->LoadModule(path);
    QCOMPARE(loaded, QStringLiteral("SNMPB-HINT-TEST-MIB"));

    MibValue value;
    value.type = MibBaseType::OctetString;
    value.bytes = QByteArray("\x01\x02\x03", 3);

    const MibNodeInfo *hostile =
        mib->NodeByName(QStringLiteral("snmpbHostileHint"), loaded);
    QVERIFY(hostile);
    const auto hostileView = mib->RenderValue(value, hostile->Type());
    QVERIFY(!hostileView.pretty.isEmpty());

    value.bytes = QByteArray("\xab\xcd", 2);
    const MibNodeInfo *shortHint =
        mib->NodeByName(QStringLiteral("snmpbShortHint"), loaded);
    QVERIFY(shortHint);
    const auto shortView = mib->RenderValue(value, shortHint->Type());
    QVERIFY2(shortView.pretty.contains(QStringLiteral("abcd"),
                                       Qt::CaseInsensitive),
             qPrintable(shortView.pretty));
}

void TestMibBackend::renderInetAddressTypes()
{
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString path = dir.filePath(QStringLiteral("snmpb-v6.mib"));
    QFile file(path);
    QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
    file.write(
        "SNMPB-V6-TEST-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises, OBJECT-TYPE FROM SNMPv2-SMI\n"
        "        TEXTUAL-CONVENTION FROM SNMPv2-TC;\n"
        "InetAddressIPv6 ::= TEXTUAL-CONVENTION\n"
        "    DISPLAY-HINT \"2x:2x:2x:2x:2x:2x:2x:2x\"\n"
        "    STATUS current\n"
        "    DESCRIPTION \"v6\"\n"
        "    SYNTAX OCTET STRING (SIZE (16))\n"
        "snmpbV6 OBJECT-TYPE\n"
        "    SYNTAX InetAddressIPv6\n"
        "    MAX-ACCESS read-only\n"
        "    STATUS current\n"
        "    DESCRIPTION \"v6 object\"\n"
        "    ::= { enterprises 99905 }\n"
        "END\n");
    file.close();

    const QString loaded = mib->LoadModule(path);
    QCOMPARE(loaded, QStringLiteral("SNMPB-V6-TEST-MIB"));

    const MibNodeInfo *node =
        mib->NodeByName(QStringLiteral("snmpbV6"), loaded);
    QVERIFY(node);
    QCOMPARE(node->Type()->Name(), QStringLiteral("InetAddressIPv6"));

    MibValue value;
    value.type = MibBaseType::OctetString;
    value.bytes = QByteArray::fromHex("20010db8000000000000000000000001");
    const auto view = mib->RenderValue(value, node->Type());
    QCOMPARE(view.pretty, QStringLiteral("2001:db8::1"));
    QCOMPARE(view.raw, QStringLiteral("20010db8000000000000000000000001"));
    QCOMPARE(view.kind, ValueFormatting::Kind::Address);
}

void TestMibBackend::secondModuleKeepsItsNodes()
{
    // ModuleNodes() used to be built once, while the first module was
    // loading; every module loaded afterwards came back with no nodes,
    // identity or description, cached forever.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString first = dir.filePath(QStringLiteral("snmpb-first.mib"));
    const QString second = dir.filePath(QStringLiteral("snmpb-second.mib"));
    {
        QFile file(first);
        QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
        file.write(
            "SNMPB-FIRST-TEST-MIB DEFINITIONS ::= BEGIN\n"
            "IMPORTS enterprises FROM SNMPv2-SMI;\n"
            "snmpbFirst OBJECT IDENTIFIER ::= { enterprises 99901 }\n"
            "END\n");
    }
    {
        QFile file(second);
        QVERIFY(file.open(QIODevice::WriteOnly | QIODevice::Text));
        file.write(
            "SNMPB-SECOND-TEST-MIB DEFINITIONS ::= BEGIN\n"
            "IMPORTS enterprises FROM SNMPv2-SMI;\n"
            "snmpbSecond OBJECT IDENTIFIER ::= { enterprises 99902 }\n"
            "END\n");
    }

    QCOMPARE(mib->LoadModule(first), QStringLiteral("SNMPB-FIRST-TEST-MIB"));
    QCOMPARE(mib->LoadModule(second), QStringLiteral("SNMPB-SECOND-TEST-MIB"));

    const MibModuleInfo *module =
        mib->ModuleByName(QStringLiteral("SNMPB-SECOND-TEST-MIB"));
    QVERIFY(module);
    QVERIFY2(!mib->ModuleNodes(module).isEmpty(),
             "the module loaded second has no nodes (stale module cache)");
}

void TestMibBackend::moduleMetadata()
{
    const MibModuleInfo *module = mib->ModuleByName(QStringLiteral("IF-MIB"));
    QVERIFY(module);

    QCOMPARE(module->Name(), QStringLiteral("IF-MIB"));
    QCOMPARE(module->Language(), QStringLiteral("SMIv2"));
    QVERIFY(!module->Description().isEmpty());
    QVERIFY(module->Path().contains(QStringLiteral("IF-MIB")));

    const MibNodeInfo *identity = module->Identity();
    QVERIFY(identity);
    QCOMPARE(identity->Name(), QStringLiteral("ifMIB"));
}

void TestMibBackend::moduleImportsAreDistinct()
{
    const MibModuleInfo *module = mib->ModuleByName(QStringLiteral("IF-MIB"));
    QVERIFY(module);

    const QStringList imports = module->Imports();
    QVERIFY(imports.contains(QStringLiteral("SNMPv2-SMI")));
    QCOMPARE(imports.size(), QSet<QString>(imports.begin(), imports.end()).size());
}

void TestMibBackend::everyNodeKnowsItsModule()
{
    const MibModuleInfo *module = mib->ModuleByName(QStringLiteral("IF-MIB"));
    QVERIFY(module);

    const QList<const MibNodeInfo *> nodes = mib->ModuleNodes(module);
    QVERIFY(nodes.size() > 50);

    for (const MibNodeInfo *node : nodes)
        QVERIFY(node->Module() == module);
}

void TestMibBackend::restartIsRepeatable()
{
    // net-snmp's documentation says there is "no provision for freeing the MIB
    // tree", and SnmpB frees it whenever the MIB path list changes. Ten cycles
    // prove the init/shutdown pair neither accumulates state nor loses the tree.
    //
    // The first cycle is the baseline rather than the pre-restart snapshot: an
    // add_mibdir() scan indexes every file in a directory once, and a restart
    // re-registers the same directory without rescanning it, so Modules()
    // legitimately reports fewer entries until the modules are parsed. Nodes
    // and parsed modules must be identical from cycle to cycle, which is what
    // the comparisons below check.
    int modules_after = -1;
    int nodes_after = -1;

    for (int cycle = 0; cycle < 10; ++cycle)
    {
        mib->Restart();

        QVERIFY(!mib->LoadModule(QStringLiteral("IF-MIB")).isEmpty());
        QVERIFY(!mib->LoadModule(QStringLiteral("SNMPv2-MIB")).isEmpty());

        const MibModuleInfo *module = mib->ModuleByName(QStringLiteral("IF-MIB"));
        QVERIFY(module);

        const int nodes = mib->ModuleNodes(module).size();
        const int modules = mib->Modules().size();
        QVERIFY2(nodes > 50, qPrintable(QString::number(nodes)));
        QVERIFY2(modules > 2, qPrintable(QString::number(modules)));

        if (cycle == 0)
        {
            modules_after = modules;
            nodes_after = nodes;
        }

        QCOMPARE(modules, modules_after);
        QCOMPARE(nodes, nodes_after);

        const MibNodeInfo *node = mib->NodeByName(QStringLiteral("ifDescr"));
        QVERIFY(node);
        QCOMPARE(node->Name(), QStringLiteral("ifDescr"));
        QCOMPARE(mib->NodeByOid({1, 3, 6, 1, 2, 1, 2, 2, 1, 2, 7}), node);

        // The sibling cache is keyed by `struct tree` pointers. A restart that
        // forgets to clear its "already built" marker leaves every node without
        // siblings, which shows up as a tree with one child per level.
        QVERIFY(mib->Sibling(node));
    }
}


void TestMibBackend::loadCollidingModulesEmitsWarning()
{
    // Two modules both register a different label at the same OID.
    // net-snmp links both nodes as same-subid siblings but shows only
    // one in the tree, and it emits no diagnostic when the claims come
    // from different modules -- only the same-file case gets its own
    // "is both A and B" warning. The backend's post-load scan must
    // report the cross-module conflict itself.
    QTemporaryDir dir;
    QVERIFY(dir.isValid());
    const QString first = dir.filePath(QStringLiteral("col-a.mib"));
    const QString second = dir.filePath(QStringLiteral("col-b.mib"));

    QFile f1(first);
    QVERIFY(f1.open(QIODevice::WriteOnly | QIODevice::Text));
    f1.write(
        "SNMPB-COL-A-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises, OBJECT IDENTIFIER FROM RFC1155-SMI;\n"
        "colRoot OBJECT IDENTIFIER ::= { enterprises 99991 }\n"
        "colA OBJECT IDENTIFIER ::= { colRoot 1 }\n"
        "END\n");
    f1.close();

    QFile f2(second);
    QVERIFY(f2.open(QIODevice::WriteOnly | QIODevice::Text));
    f2.write(
        "SNMPB-COL-B-MIB DEFINITIONS ::= BEGIN\n"
        "IMPORTS enterprises, OBJECT IDENTIFIER FROM RFC1155-SMI;\n"
        "colAlt OBJECT IDENTIFIER ::= { enterprises 99991 }\n"
        "colB OBJECT IDENTIFIER ::= { colAlt 1 }\n"
        "END\n");
    f2.close();

    QCOMPARE(mib->LoadModule(first),
             QStringLiteral("SNMPB-COL-A-MIB"));

    QVector<MibError> delivered;
    mib->SetErrorHandler(
        [&delivered](const MibError &error) { delivered.append(error); });

    QCOMPARE(mib->LoadModule(second),
             QStringLiteral("SNMPB-COL-B-MIB"));

    // The load of col-b must deliver a warning naming both claimants
    // (col-b's colAlt and the existing colRoot from col-a).
    bool hasCollision = false;
    for (const MibError &e : delivered)
    {
        if (e.path == second && e.severity >= 4 &&
            e.message.contains(QLatin1String("already claimed by")) &&
            e.message.contains(QLatin1String("colAlt")) &&
            e.message.contains(QLatin1String("colRoot")))
            hasCollision = true;
    }
    QVERIFY2(hasCollision,
             "no module-collision warning delivered; the backend's "
             "post-load scan should report that col-b's colAlt "
             "declaration conflicts with col-a's colRoot claim on "
             "enterprises.99991");

    mib->SetErrorHandler({});
}
QTEST_GUILESS_MAIN(TestMibBackend)
#include "tst_mibbackend.moc"
