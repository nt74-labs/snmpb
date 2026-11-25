// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "miblint.h"

#include <QHash>
#include <QPair>
#include <QRegularExpression>
#include <QSet>
#include <QVector>

#include <algorithm>

namespace
{
// A line with comments removed and string contents blanked. Blanking rather
// than deleting keeps every column number intact, which is what lets an
// underline land on the token that caused the problem.
struct Masked
{
    QStringList raw;
    QStringList code;
    int unterminatedStringLine = 0;
};

Masked Mask(const QString &text)
{
    Masked masked;
    masked.raw = text.split(QLatin1Char('\n'));
    masked.code.reserve(masked.raw.size());

    bool inString = false;
    int stringLine = 0;

    for (int i = 0; i < masked.raw.size(); ++i)
    {
        const QString &line = masked.raw.at(i);
        QString out;
        out.reserve(line.size());

        for (int j = 0; j < line.size(); ++j)
        {
            const QChar c = line.at(j);

            if (inString)
            {
                if (c == QLatin1Char('"'))
                {
                    inString = false;
                    out += c;
                }
                else
                {
                    out += QLatin1Char(' ');
                }
                continue;
            }

            // ASN.1 comments run from "--" to the end of the line. Identifiers
            // like read-only contain a single hyphen, so a pair is required.
            if (c == QLatin1Char('-') && j + 1 < line.size() &&
                line.at(j + 1) == QLatin1Char('-'))
            {
                out += QString(line.size() - j, QLatin1Char(' '));
                break;
            }

            if (c == QLatin1Char('"'))
            {
                inString = true;
                stringLine = i + 1;
                out += c;
                continue;
            }

            out += c;
        }

        masked.code << out;
    }

    if (inString)
        masked.unterminatedStringLine = stringLine;

    return masked;
}

struct Definition
{
    QString name;
    QString keyword;    // OBJECT-TYPE, MODULE-IDENTITY, ...
    int line = 0;
};

struct Imports
{
    QStringList modules;
    QSet<QString> symbols;
    int line = 0;
    bool terminated = true;
};

MibLintIssue Issue(int line, int column, MibLintIssue::Severity severity,
                   const QString &message, int length = 0)
{
    MibLintIssue issue;
    issue.line = qMax(1, line);
    issue.column = qMax(1, column);
    issue.severity = severity;
    issue.message = message;
    issue.length = length;
    return issue;
}

// Every identifier at the left margin that starts a definition. Macros are
// listed because those are the definitions whose "::=" only appears many lines
// later, and they are exactly the ones a duplicate-name check must see.
const QRegularExpression &DefinitionRegex(void)
{
    static const QRegularExpression re(
        QStringLiteral("^(\\s*)([A-Za-z][A-Za-z0-9_-]*)\\s+"
                       "(OBJECT-TYPE|MODULE-IDENTITY|OBJECT-IDENTITY|"
                       "NOTIFICATION-TYPE|OBJECT-GROUP|NOTIFICATION-GROUP|"
                       "MODULE-COMPLIANCE|AGENT-CAPABILITIES|TRAP-TYPE|"
                       "TEXTUAL-CONVENTION)\\b"));
    return re;
}

const QRegularExpression &AssignmentRegex(void)
{
    static const QRegularExpression re(
        QStringLiteral("^(\\s*)([A-Za-z][A-Za-z0-9_-]*)\\s*::=\\s*(.*)$"));
    return re;
}

const QRegularExpression &OidAssignmentRegex(void)
{
    static const QRegularExpression re(
        QStringLiteral("^\\s*(?:[A-Za-z][A-Za-z0-9_-]*)\\s*::=\\s*\\{\\s*"
                       "([A-Za-z][A-Za-z0-9_-]*)\\s+(\\d+)\\s*\\}"));
    return re;
}

Imports ParseImports(const QStringList &code)
{
    Imports imports;

    int start = -1;
    for (int i = 0; i < code.size(); ++i)
    {
        if (code.at(i).contains(QLatin1String("IMPORTS")))
        {
            start = i;
            break;
        }
    }

    if (start < 0)
        return imports;

    imports.line = start + 1;

    // The clause ends at the first semicolon. SMI has no other statement that
    // can appear in the middle of it, so this is exact.
    QString block;
    int line = start;
    for (; line < code.size(); ++line)
    {
        block += code.at(line);
        block += QLatin1Char(' ');
        const int semi = code.at(line).indexOf(QLatin1Char(';'));
        if (semi >= 0)
            break;
    }

    if (line >= code.size())
        imports.terminated = false;

    // "<symbol>[, <symbol>]* FROM <module>", repeated. The symbol list is kept
    // because an OID parent is usually an imported symbol, and flagging an
    // import as undefined would be a false positive.
    static const QRegularExpression fromRe(
        QStringLiteral("([A-Za-z][A-Za-z0-9_-]*(?:\\s*,\\s*[A-Za-z][A-Za-z0-9_-]*)*)"
                       "\\s+FROM\\s+([A-Za-z][A-Za-z0-9_-]*)"));

    QRegularExpressionMatchIterator it = fromRe.globalMatch(block);
    while (it.hasNext())
    {
        const QRegularExpressionMatch match = it.next();

        if (!imports.modules.contains(match.captured(2)))
            imports.modules << match.captured(2);

        const QStringList names =
            match.captured(1).split(QLatin1Char(','), Qt::SkipEmptyParts);
        for (const QString &name : names)
            imports.symbols.insert(name.trimmed());
    }

    if (!imports.terminated)
        imports.modules.removeAll(QString());

    return imports;
}

} // namespace

const QHash<QString, QString> &MibLint::WellKnownRootOids(void)
{
    // The handful of names every MODULE-IDENTITY hangs off, and the OID each
    // resolves to without asking the compiler. The two exceptions a MIB may
    // reference unimported (ccitt, joint-iso-ccitt) resolve like the rest:
    // a root under them now indexes where it used to yield nothing.
    static const QHash<QString, QString> roots = {
        {QStringLiteral("iso"),              QStringLiteral("1")},
        {QStringLiteral("ccitt"),            QStringLiteral("0")},
        {QStringLiteral("joint-iso-ccitt"),  QStringLiteral("2")},
        {QStringLiteral("org"),              QStringLiteral("1.3")},
        {QStringLiteral("dod"),              QStringLiteral("1.3.6")},
        {QStringLiteral("internet"),         QStringLiteral("1.3.6.1")},
        {QStringLiteral("directory"),        QStringLiteral("1.3.6.1.1")},
        {QStringLiteral("mgmt"),             QStringLiteral("1.3.6.1.2")},
        {QStringLiteral("mib-2"),            QStringLiteral("1.3.6.1.2.1")},
        {QStringLiteral("transmission"),     QStringLiteral("1.3.6.1.2.1.10")},
        {QStringLiteral("experimental"),     QStringLiteral("1.3.6.1.3")},
        {QStringLiteral("private"),          QStringLiteral("1.3.6.1.4")},
        {QStringLiteral("enterprises"),      QStringLiteral("1.3.6.1.4.1")},
        {QStringLiteral("security"),         QStringLiteral("1.3.6.1.5")},
        {QStringLiteral("snmpV2"),           QStringLiteral("1.3.6.1.6")},
        {QStringLiteral("snmpDomains"),      QStringLiteral("1.3.6.1.6.1")},
        {QStringLiteral("snmpProxys"),       QStringLiteral("1.3.6.1.6.2")},
        {QStringLiteral("snmpModules"),      QStringLiteral("1.3.6.1.6.3")},
    };
    return roots;
}

bool MibLint::IsWellKnownRoot(const QString &name)
{
    return WellKnownRootOids().contains(name);
}

bool MibLint::IsBuiltinModule(const QString &name)
{
    return IsBuiltin(name).has_value();
}

bool MibLint::IsTypeOnlyModule(const QString &name)
{
    const std::optional<bool> builtin = IsBuiltin(name);
    return builtin.has_value() && builtin.value();
}

std::optional<bool> MibLint::IsBuiltin(const QString &name)
{
    // Modules net-snmp carries inside the binary (or always ships next to
    // it); importing any of them never needs a file in the library. The flag
    // marks the type-only ones, whose whole content is macro and type
    // definitions: they have no nodes by nature. One table feeds both
    // predicates so the linter ("does this import need a file?") and the
    // library ("is an empty tree for this module expected?") cannot drift.
    static const std::vector<std::pair<const char *, bool>> builtins = {
        {"SNMPv2-SMI", false},
        {"SNMPv2-TC", true},
        {"SNMPv2-CONF", true},
        {"SNMPv2-MIB", false},
        {"SNMPv2-TM", false},
        {"SNMPv2-USEC-MIB", false},
        {"SNMPv2-PARTY-MIB", false},
        {"SNMPv2-PROXY-MIB", false},
        {"RFC1155-SMI", false},
        {"RFC1158-MIB", false},
        {"RFC1213-MIB", false},
        {"RFC-1212", true},
        {"RFC-1215", true},
        {"RFC1065-SMI", false},
        {"RFC1066-MIB", false},
        {"SNMP-FRAMEWORK-MIB", false},
        {"SNMP-TARGET-MIB", false},
        {"SNMP-NOTIFICATION-MIB", false},
        {"SNMP-USER-BASED-SM-MIB", false},
        {"SNMP-VIEW-BASED-ACM-MIB", false},
        {"SNMP-MPD-MIB", false},
        {"IPV6-TC", true},
    };

    for (const auto &builtin : builtins)
        if (name == QLatin1String(builtin.first))
            return builtin.second;

    // The SNMPv2-* family predates the v2-MIB split; net-snmp answers for
    // every member of it.
    if (name.startsWith(QLatin1String("SNMPv2-")))
        return false;

    return std::nullopt;
}

QString MibLint::SeverityName(MibLintIssue::Severity severity)
{
    switch (severity)
    {
    case MibLintIssue::Error:   return QStringLiteral("error");
    case MibLintIssue::Warning: return QStringLiteral("warning");
    case MibLintIssue::Info:    return QStringLiteral("info");
    }

    return QStringLiteral("info");
}

QList<MibLintIssue> MibLint::Check(const QString &text,
                                   const QStringList &knownModules)
{
    QList<MibLintIssue> issues;

    if (text.trimmed().isEmpty())
        return issues;

    const Masked masked = Mask(text);
    const QStringList &code = masked.code;
    const QStringList &raw = masked.raw;

    // ---- 1. the module wrapper -------------------------------------------
    // Deliberately looser than MibDefinitionsRegex(): the linter has to
    // recognise a DEFINITIONS clause whose BEGIN is missing -- that absence
    // is one of the errors it reports.
    static const QRegularExpression definitionsRe(
        QStringLiteral("\\b([A-Za-z][A-Za-z0-9_-]*)\\s+(?:PIB-)?DEFINITIONS\\b"));
    static const QRegularExpression endRe(QStringLiteral("^\\s*END\\s*$"));

    bool haveDefinitions = false;
    bool haveEnd = false;

    for (const QString &line : code)
    {
        if (!haveDefinitions && definitionsRe.match(line).hasMatch())
            haveDefinitions = true;
        if (!haveEnd && endRe.match(line).hasMatch())
            haveEnd = true;
    }

    if (!haveDefinitions)
    {
        issues << Issue(1, 1, MibLintIssue::Error,
                        QObject::tr("\"%1 DEFINITIONS ::= BEGIN\" is missing: "
                                    "this is not a MIB module.")
                            .arg(QObject::tr("MODULE-NAME")));
    }

    if (!haveEnd)
    {
        issues << Issue(raw.size(), 1, MibLintIssue::Error,
                        QObject::tr("The module is not terminated: \"END\" is "
                                    "missing at the end of the file."));
    }

    if (masked.unterminatedStringLine > 0)
    {
        issues << Issue(masked.unterminatedStringLine, 1, MibLintIssue::Error,
                        QObject::tr("A quoted string is never closed. Everything "
                                    "after it is parsed as text."));
    }

    // ---- 2. balanced braces and parentheses ------------------------------
    struct Open
    {
        QChar what;
        int line;
        int column;
    };

    QVector<Open> braces;
    QVector<Open> parens;

    for (int i = 0; i < code.size(); ++i)
    {
        const QString &line = code.at(i);

        for (int j = 0; j < line.size(); ++j)
        {
            const QChar c = line.at(j);

            if (c == QLatin1Char('{'))
                braces.append({c, i + 1, j + 1});
            else if (c == QLatin1Char('('))
                parens.append({c, i + 1, j + 1});
            else if (c == QLatin1Char('}'))
            {
                if (braces.isEmpty())
                {
                    issues << Issue(i + 1, j + 1, MibLintIssue::Error,
                                    QObject::tr("Unmatched \"}\": no brace is "
                                                "open here."));
                }
                else
                    braces.removeLast();
            }
            else if (c == QLatin1Char(')'))
            {
                if (parens.isEmpty())
                {
                    issues << Issue(i + 1, j + 1, MibLintIssue::Error,
                                    QObject::tr("Unmatched \")\": no parenthesis "
                                                "is open here."));
                }
                else
                    parens.removeLast();
            }
        }
    }

    for (const Open &open : braces)
    {
        issues << Issue(open.line, open.column, MibLintIssue::Error,
                        QObject::tr("This \"{\" is never closed. The usual cause "
                                    "is a missing OID assignment or a stray brace "
                                    "in a DESCRIPTION."));
    }

    for (const Open &open : parens)
    {
        issues << Issue(open.line, open.column, MibLintIssue::Error,
                        QObject::tr("This \"(\" is never closed."));
    }

    // ---- 3. definitions, duplicates and OID wiring ------------------------
    const Imports imports = ParseImports(code);

    if (!imports.terminated)
    {
        issues << Issue(imports.line, 1, MibLintIssue::Error,
                        QObject::tr("The IMPORTS clause has no terminating \";\"."));
    }

    if (!knownModules.isEmpty())
    {
        for (const QString &module : imports.modules)
        {
            if (knownModules.contains(module) || IsBuiltinModule(module))
                continue;

            issues << Issue(imports.line, 1, MibLintIssue::Warning,
                            QObject::tr("Imports from \"%1\", which is not in the "
                                        "MIB library. Import it, or the module "
                                        "cannot compile.")
                                .arg(module));
        }
    }

    QHash<QString, Definition> definitions;
    QVector<Definition> objectTypes;

    for (int i = 0; i < code.size(); ++i)
    {
        const QString &line = code.at(i);

        QRegularExpressionMatch m = DefinitionRegex().match(line);
        if (m.hasMatch())
        {
            Definition def;
            def.name = m.captured(2);
            def.keyword = m.captured(3);
            def.line = i + 1;

            if (definitions.contains(def.name))
            {
                // RFC 2578 requires descriptors to be unique within a module,
                // but real vendor files repeat them -- PAN-COMMON-MIB defines
                // "index" five times at five OIDs -- and net-snmp accepts it.
                // Reporting that as an error would make every such file look
                // broken, so it is a note: the compiler is the authority on
                // whether it actually breaks.
                issues << Issue(def.line, m.capturedStart(2) + 1,
                                MibLintIssue::Info,
                                QObject::tr("\"%1\" is already defined on line %2.")
                                    .arg(def.name)
                                    .arg(definitions.value(def.name).line),
                                def.name.size());
            }
            else
                definitions.insert(def.name, def);

            if (def.keyword == QLatin1String("OBJECT-TYPE"))
            {
                objectTypes << def;

                if (!def.name.isEmpty() && def.name.at(0).isUpper())
                {
                    issues << Issue(def.line, m.capturedStart(2) + 1,
                                    MibLintIssue::Info,
                                    QObject::tr("Object names start with a "
                                                "lowercase letter by convention."),
                                    def.name.size());
                }
            }
            continue;
        }

        m = AssignmentRegex().match(line);
        if (m.hasMatch())
        {
            Definition def;
            def.name = m.captured(2);
            def.keyword = QStringLiteral("assignment");
            def.line = i + 1;

            if (definitions.contains(def.name))
            {
                issues << Issue(def.line, m.capturedStart(2) + 1,
                                MibLintIssue::Error,
                                QObject::tr("\"%1\" is already defined on line %2.")
                                    .arg(def.name)
                                    .arg(definitions.value(def.name).line),
                                def.name.size());
            }
            else
                definitions.insert(def.name, def);
        }
    }

    int identityCount = 0;
    for (const Definition &def : definitions)
    {
        if (def.keyword == QLatin1String("MODULE-IDENTITY"))
            ++identityCount;
    }

    if (identityCount > 1)
    {
        issues << Issue(1, 1, MibLintIssue::Warning,
                        QObject::tr("This file declares %1 MODULE-IDENTITY "
                                    "clauses; a module must have exactly one.")
                            .arg(identityCount));
    }

    QHash<QString, int> oidOwner;
    QSet<QString> definedNames;
    for (auto it = definitions.cbegin(); it != definitions.cend(); ++it)
        definedNames.insert(it.key());

    for (int i = 0; i < code.size(); ++i)
    {
        const QRegularExpressionMatch m = OidAssignmentRegex().match(code.at(i));
        if (!m.hasMatch())
            continue;

        const QString parent = m.captured(1);
        const QString subid = m.captured(2);

        if (!parent.isEmpty() && !definedNames.contains(parent) &&
            !imports.symbols.contains(parent) && !IsWellKnownRoot(parent))
        {
            issues << Issue(i + 1, m.capturedStart(1) + 1, MibLintIssue::Warning,
                            QObject::tr("\"%1\" is not defined in this module and "
                                        "not imported. Add it to the IMPORTS "
                                        "clause, or the OID cannot be resolved.")
                                .arg(parent),
                            parent.size());
        }

        const QString key = parent + QLatin1Char(' ') + subid;
        if (oidOwner.contains(key))
        {
            issues << Issue(i + 1, 1, MibLintIssue::Warning,
                            QObject::tr("This OID ({%1 %2}) is already assigned "
                                        "on line %3.")
                                .arg(parent, subid)
                                .arg(oidOwner.value(key)));
        }
        else
            oidOwner.insert(key, i + 1);
    }

    // ---- 4. OBJECT-TYPE bodies -------------------------------------------
    static const QRegularExpression syntaxRe(QStringLiteral("\\bSYNTAX\\b"));
    static const QRegularExpression accessRe(
        QStringLiteral("\\b(?:MAX-ACCESS|MIN-ACCESS|PIB-MIN-ACCESS|ACCESS)\\b"));
    static const QRegularExpression statusRe(QStringLiteral("\\bSTATUS\\b"));
    static const QRegularExpression assignEndRe(QStringLiteral("::="));

    for (const Definition &def : objectTypes)
    {
        // The body ends at the "::=" that assigns the OID; nothing else in a
        // definition can contain one.
        int end = def.line;
        for (; end <= code.size(); ++end)
        {
            if (assignEndRe.match(code.at(end - 1)).hasMatch())
                break;
        }
        end = qMin(end, code.size());

        bool haveSyntax = false;
        bool haveAccess = false;
        bool haveStatus = false;

        for (int i = def.line; i <= end; ++i)
        {
            const QString &line = code.at(i - 1);
            haveSyntax = haveSyntax || syntaxRe.match(line).hasMatch();
            haveAccess = haveAccess || accessRe.match(line).hasMatch();
            haveStatus = haveStatus || statusRe.match(line).hasMatch();
        }

        if (!haveSyntax)
        {
            issues << Issue(def.line, 1, MibLintIssue::Warning,
                            QObject::tr("OBJECT-TYPE \"%1\" has no SYNTAX clause.")
                                .arg(def.name));
        }

        if (!haveStatus)
        {
            issues << Issue(def.line, 1, MibLintIssue::Warning,
                            QObject::tr("OBJECT-TYPE \"%1\" has no STATUS clause.")
                                .arg(def.name));
        }

        if (!haveAccess)
        {
            issues << Issue(def.line, 1, MibLintIssue::Info,
                            QObject::tr("OBJECT-TYPE \"%1\" has no access clause "
                                        "(MAX-ACCESS in SMIv2, ACCESS in SMIv1).")
                                .arg(def.name));
        }
    }

    // ---- 5. keyword values -----------------------------------------------
    static const QRegularExpression accessValueRe(
        QStringLiteral("(?<![A-Za-z-])(?:MAX-ACCESS|MIN-ACCESS|PIB-MIN-ACCESS|ACCESS)"
                       "\\s+([A-Za-z][A-Za-z-]*)"));
    static const QRegularExpression statusValueRe(
        QStringLiteral("(?<![A-Za-z-])STATUS\\s+([A-Za-z][A-Za-z-]*)"));

    static const QSet<QString> accessValues = {
        QStringLiteral("not-accessible"),
        QStringLiteral("accessible-for-notify"),
        QStringLiteral("read-only"),
        QStringLiteral("read-write"),
        QStringLiteral("read-create"),
        QStringLiteral("write-only"),
    };

    static const QSet<QString> statusValues = {
        QStringLiteral("current"),
        QStringLiteral("deprecated"),
        QStringLiteral("obsolete"),
        QStringLiteral("mandatory"),
        QStringLiteral("optional"),
    };

    for (int i = 0; i < code.size(); ++i)
    {
        const QString &line = code.at(i);

        QRegularExpressionMatch m = accessValueRe.match(line);
        if (m.hasMatch() && !accessValues.contains(m.captured(1)))
        {
            issues << Issue(i + 1, m.capturedStart(1) + 1, MibLintIssue::Error,
                            QObject::tr("\"%1\" is not an access value. Use one of "
                                        "not-accessible, accessible-for-notify, "
                                        "read-only, read-write, read-create.")
                                .arg(m.captured(1)),
                            m.captured(1).size());
        }

        m = statusValueRe.match(line);
        if (m.hasMatch() && !statusValues.contains(m.captured(1)))
        {
            issues << Issue(i + 1, m.capturedStart(1) + 1, MibLintIssue::Error,
                            QObject::tr("\"%1\" is not a STATUS value. Use "
                                        "current, deprecated or obsolete.")
                                .arg(m.captured(1)),
                            m.captured(1).size());
        }

        // A comma before the closing brace of an enumeration is the single
        // most common hand-editing mistake, and it is fatal.
        static const QRegularExpression trailingComma(
            QStringLiteral(",\\s*\\}"));
        const QRegularExpressionMatch comma = trailingComma.match(line);
        if (comma.hasMatch())
        {
            issues << Issue(i + 1, comma.capturedStart() + 1, MibLintIssue::Error,
                            QObject::tr("Trailing comma before \"}\"."));
        }
    }

    // ---- 6. immutability of the wrapper ----------------------------------
    // A stray token after the last definition but before END is how a
    // truncated paste looks; it is also what makes net-snmp stop early.
    if (haveEnd)
    {
        for (int i = raw.size() - 1; i >= 0; --i)
        {
            const QString line = raw.at(i).trimmed();
            if (line.startsWith(QLatin1String("--")) || line.isEmpty())
                continue;
            if (!endRe.match(raw.at(i)).hasMatch())
            {
                issues << Issue(i + 1, 1, MibLintIssue::Warning,
                                QObject::tr("Text after \"END\". Everything here is "
                                            "ignored by the compiler."));
            }
            break;
        }
    }

    std::stable_sort(issues.begin(), issues.end(),
                     [](const MibLintIssue &a, const MibLintIssue &b)
    {
        if (a.line != b.line)
            return a.line < b.line;
        return a.column < b.column;
    });

    if (issues.size() > 200)
        issues = issues.mid(0, 200);

    return issues;
}

QString MibLint::Format(const QString &text)
{
    const QStringList raw = text.split(QLatin1Char('\n'));
    QStringList out;
    out.reserve(raw.size());

    // Clause keywords get one level of indentation even though they sit at
    // brace depth zero: that is the layout every RFC and every vendor file
    // uses, and it is what makes an OBJECT-TYPE body readable.
    static const QRegularExpression clauseRe(
        QStringLiteral("^(?:SYNTAX|MAX-ACCESS|MIN-ACCESS|ACCESS|STATUS|"
                       "DESCRIPTION|REFERENCE|INDEX|AUGMENTS|DEFVAL|UNITS|"
                       "DISPLAY-HINT|ORGANIZATION|CONTACT-INFO|LAST-UPDATED|"
                       "REVISION|OBJECTS|NOTIFICATIONS|VARIABLES|"
                       "MANDATORY-GROUPS|GROUP|OBJECT|MODULE|SUPPORTS|FROM|"
                       "INCLUDES|WRITE-SYNTAX|CREATION-REQUIRES|::=)"));

    int depth = 0;
    bool inString = false;
    bool inImports = false;

    for (int i = 0; i < raw.size(); ++i)
    {
        const QString &line = raw.at(i);

        // Inside a DESCRIPTION the leading spaces are content.
        if (inString)
        {
            out << line;
            for (int j = 0; j < line.size(); ++j)
            {
                if (line.at(j) == QLatin1Char('\\'))
                    ++j;
                else if (line.at(j) == QLatin1Char('"'))
                    inString = false;
            }
            continue;
        }

        const QString trimmed = line.trimmed();
        if (trimmed.isEmpty())
        {
            out << QString();
            continue;
        }

        int codeEnd = line.size();
        bool opensString = false;

        for (int j = 0; j < line.size(); ++j)
        {
            const QChar c = line.at(j);

            if (c == QLatin1Char('-') && j + 1 < line.size() &&
                line.at(j + 1) == QLatin1Char('-'))
            {
                codeEnd = j;
                break;
            }

            if (c == QLatin1Char('"'))
            {
                opensString = !opensString;
            }
        }

        const QString codePart = line.left(codeEnd);

        int leadingClosers = 0;
        for (const QChar c : trimmed)
        {
            if (c == QLatin1Char('}'))
                ++leadingClosers;
            else
                break;
        }

        if (inImports)
        {
            // The symbol list sits one level in and every FROM one more, which
            // is how RFC 2578 and every vendor file that took the trouble lay
            // an IMPORTS clause out.
            const int indent = trimmed.startsWith(QLatin1String("FROM")) ? 8 : 4;
            out << QString(indent, QLatin1Char(' ')) + trimmed;

            if (trimmed.contains(QLatin1Char(';')))
                inImports = false;

            continue;
        }

        if (trimmed.startsWith(QLatin1String("IMPORTS")))
            inImports = true;

        const int effective = qMax(0, depth - leadingClosers);

        // A clause sits one level in, and the quoted value of DESCRIPTION or
        // ORGANIZATION another: those strings are the reason a MIB reads like
        // a document rather than a table, and pulling them out to column 0
        // mangles the layout people actually read.
        const bool clause = clauseRe.match(trimmed).hasMatch();
        const bool quoted = trimmed.startsWith(QLatin1Char('"'));

        int indent = 4 * effective;
        if (effective == 0 && clause)
            indent += 4;
        if (effective == 0 && quoted)
            indent += 8;

        out << QString(indent, QLatin1Char(' ')) + trimmed;

        for (const QChar c : codePart)
        {
            if (c == QLatin1Char('{'))
                ++depth;
            else if (c == QLatin1Char('}'))
                depth = qMax(0, depth - 1);
        }

        // A quote that opens on this line and does not close on it carries
        // over to the next one.
        if (opensString)
            inString = true;
    }

    return out.join(QLatin1Char('\n'));
}
