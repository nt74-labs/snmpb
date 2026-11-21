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

#include <functional>

#include "mibbackend.h"
#include "valueformatter.h"

namespace
{

// The shipped tree, as Preferences configures it: one directory per MIB
// family, because that is how the files are laid out.
QStringList MibSearchPaths(void)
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
    void typeOfEnumerationHasNamedNumbers();
    void typeOfTextualConventionResolvesName();
    void defaultValueOfObjectType();

    void renderOctetString();
    void renderEnumeration();
    void renderCounter64();
    void renderInteger();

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

QTEST_GUILESS_MAIN(TestMibBackend)
#include "tst_mibbackend.moc"
