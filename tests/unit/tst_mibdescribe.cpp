// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The object description, without a MIB compiler or a GUI.
//
// What matters here is not formatting but vocabulary: the words an operator
// sees for access, status and kind are part of the interface, and the pane
// must say "read-create" only when the agent would actually accept a create.

#include <QtTest>

#include "mibdescribe.h"

namespace
{

class FakeType : public MibTypeInfo
{
public:
    MibBaseType base = MibBaseType::OctetString;
    QString name;
    bool implicit = false;
    QVector<MibRange> ranges;
    QVector<MibNamedNumber> named;
    QString units;

    MibBaseType BaseType() const override { return base; }
    QString Name() const override { return name; }
    bool IsImplicit() const override { return implicit; }
    QVector<MibRange> Ranges() const override { return ranges; }
    QVector<MibNamedNumber> NamedNumbers() const override { return named; }
    QString Format() const override { return QString(); }
    QString Units() const override { return units; }
};

class FakeModule : public MibModuleInfo
{
public:
    QString Name() const override { return QStringLiteral("SNMPv2-MIB"); }
    QString Path() const override { return QString(); }
    QString Description() const override { return QString(); }
    QString Organization() const override { return QString(); }
    QString ContactInfo() const override { return QString(); }
    QString Language() const override { return QStringLiteral("SMIv2"); }
    QString LastRevision() const override { return QString(); }
    QStringList Imports() const override { return QStringList(); }
    const MibNodeInfo *Identity() const override { return nullptr; }
    QString Document() const override { return QStringLiteral("RFC 3418"); }
};

class FakeNode : public MibNodeInfo
{
public:
    QString name = QStringLiteral("sysDescr");
    QVector<quint32> subids{1, 3, 6, 1, 2, 1, 1, 1};
    MibKind kind = MibKind::Scalar;
    MibDecl decl = MibDecl::ObjectType;
    MibAccess access = MibAccess::ReadOnly;
    MibStatus status = MibStatus::Current;
    bool creatable = false;
    MibIndexKind indexKind = MibIndexKind::None;
    QString units;
    QString description;
    QString reference;
    QString defVal;
    FakeType type;
    bool hasType = true;
    FakeModule module;

    QString Name() const override { return name; }
    QVector<quint32> Subids() const override { return subids; }

    QString OidString() const override
    {
        QStringList parts;
        for (const quint32 sub : subids)
            parts << QString::number(sub);
        return parts.join(QLatin1Char('.'));
    }

    MibKind Kind() const override { return kind; }
    MibDecl Decl() const override { return decl; }
    MibAccess Access() const override { return access; }
    MibStatus Status() const override { return status; }
    bool RowCreatable() const override { return creatable; }
    MibIndexKind IndexKind() const override { return indexKind; }
    QString Units() const override { return units; }
    QString Description() const override { return description; }
    QString Reference() const override { return reference; }
    QString DefaultValue() const override { return defVal; }
    const MibTypeInfo *Type() const override { return hasType ? &type : nullptr; }
    const MibModuleInfo *Module() const override { return &module; }
};

}  // namespace

class TestMibDescribe : public QObject
{
    Q_OBJECT

private slots:
    void nullNodeIsInvalid();
    void scalarCarriesTheObjectTypeClauses();
    void textualConventionAndSize();
    void enumerationListsItsValues();
    void tableHasNoSyntax();
    void writableIsFlagged();
    void deprecatedIsFlagged();
    void notificationHasNoSyntaxButHasDescription();
    void proseReflowsButKeepsParagraphs();
};

void TestMibDescribe::nullNodeIsInvalid()
{
    const MibObjectDetails details = DescribeNode(nullptr);

    QVERIFY(!details.valid);
    QVERIFY(details.name.isEmpty());
    QVERIFY(!details.writable);
}

void TestMibDescribe::scalarCarriesTheObjectTypeClauses()
{
    FakeNode node;
    node.type.name = QStringLiteral("DisplayString");
    node.units = QStringLiteral("seconds");
    node.defVal = QStringLiteral("0");
    node.reference = QStringLiteral("RFC 3418");
    node.description = QStringLiteral("A textual description of the entity.");

    const MibObjectDetails details = DescribeNode(&node, nullptr);

    QVERIFY(details.valid);
    QCOMPARE(details.name, QStringLiteral("sysDescr"));
    QCOMPARE(details.oid, QStringLiteral("1.3.6.1.2.1.1.1"));
    QCOMPARE(details.module, QStringLiteral("SNMPv2-MIB"));
    QCOMPARE(details.kind, QStringLiteral("Scalar"));
    QCOMPARE(details.smiType, QStringLiteral("OBJECT-TYPE"));
    QCOMPARE(details.syntax, QStringLiteral("DisplayString"));
    QCOMPARE(details.baseType, QStringLiteral("OCTET STRING"));
    QCOMPARE(details.units, QStringLiteral("seconds"));
    QCOMPARE(details.access, QStringLiteral("read-only"));
    QCOMPARE(details.status, QStringLiteral("current"));
    QCOMPARE(details.defVal, QStringLiteral("0"));
    QCOMPARE(details.reference, QStringLiteral("RFC 3418"));
    QCOMPARE(details.description, QStringLiteral("A textual description of the entity."));
}

void TestMibDescribe::textualConventionAndSize()
{
    FakeNode node;
    node.type.name = QStringLiteral("DisplayString");
    node.type.ranges = {{0, 255}};

    // A size constraint is part of the SYNTAX clause and is what tells a user
    // whether a 300-character string will be refused. RFC 2578 writes SIZE as
    // a parenthesised constraint, and the base type is a separate fact the
    // pane shows on its own row -- not a parenthetical inside the clause.
    const MibObjectDetails details = DescribeNode(&node, nullptr);
    QCOMPARE(details.syntax, QStringLiteral("DisplayString (SIZE (0..255))"));
    QCOMPARE(details.baseType, QStringLiteral("OCTET STRING"));
}

void TestMibDescribe::enumerationListsItsValues()
{
    FakeNode node;
    node.type.base = MibBaseType::Enum;
    node.type.named = {{QStringLiteral("up"), 1}, {QStringLiteral("down"), 2}};
    node.access = MibAccess::ReadWrite;
    node.defVal = QStringLiteral("up");

    const MibObjectDetails details = DescribeNode(&node, nullptr);

    QCOMPARE(details.values, QStringLiteral("up(1), down(2)"));
    QCOMPARE(details.defVal, QStringLiteral("up"));
    QVERIFY(details.writable);
}

void TestMibDescribe::tableHasNoSyntax()
{
    FakeNode node;
    node.kind = MibKind::Table;
    node.access = MibAccess::NotAccessible;
    node.name = QStringLiteral("ifTable");

    const MibObjectDetails details = DescribeNode(&node, nullptr);

    QCOMPARE(details.kind, QStringLiteral("Table"));
    QVERIFY(details.syntax.isEmpty());
    QCOMPARE(details.access, QStringLiteral("not-accessible"));
    QVERIFY(!details.writable);
}

void TestMibDescribe::writableIsFlagged()
{
    FakeNode node;
    node.access = MibAccess::ReadWrite;

    QVERIFY(DescribeNode(&node, nullptr).writable);

    node.access = MibAccess::ReadOnly;
    QVERIFY(!DescribeNode(&node, nullptr).writable);
}

void TestMibDescribe::deprecatedIsFlagged()
{
    FakeNode node;
    node.status = MibStatus::Deprecated;

    const MibObjectDetails details = DescribeNode(&node, nullptr);

    QVERIFY(details.deprecated);
    QVERIFY(!details.obsolete);
    QCOMPARE(details.status, QStringLiteral("deprecated"));
}

void TestMibDescribe::notificationHasNoSyntaxButHasDescription()
{
    FakeNode node;
    node.kind = MibKind::Notification;
    node.decl = MibDecl::NotificationType;
    node.hasType = false;
    node.name = QStringLiteral("linkDown");
    node.description = QStringLiteral("A linkDown trap signifies...");

    const MibObjectDetails details = DescribeNode(&node, nullptr);

    QCOMPARE(details.kind, QStringLiteral("Notification"));
    QCOMPARE(details.smiType, QStringLiteral("NOTIFICATION-TYPE"));
    QVERIFY(details.syntax.isEmpty());
    QVERIFY(!details.writable);
    QVERIFY(!details.description.isEmpty());
}

void TestMibDescribe::proseReflowsButKeepsParagraphs()
{
    // A MIB DESCRIPTION is prose in a text file: its line breaks are the
    // author's editor width, not meaning. They must not survive into a pane of
    // a different width, but a blank line is a real paragraph break.
    const QString text = QStringLiteral(
        "An entry containing management information applicable to a\n"
        "particular interface.\n"
        "\n"
        "   Second paragraph, indented in the source.\n");

    QCOMPARE(ReflowProse(text),
             QStringLiteral("An entry containing management information applicable "
                            "to a particular interface.\n\n"
                            "Second paragraph, indented in the source."));

    // Empty and whitespace-only input stay empty rather than becoming a blank
    // paragraph.
    QCOMPARE(ReflowProse(QString()), QString());
    QCOMPARE(ReflowProse(QStringLiteral("   \n\n  ")), QString());
}

QTEST_GUILESS_MAIN(TestMibDescribe)
#include "tst_mibdescribe.moc"
