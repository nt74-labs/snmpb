// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The MIB linter: the checks an editor can run on every keystroke.
//
// "Always syntactically correct" is not something a text editor can deliver,
// and pretending otherwise is how people learn to distrust the squiggles. What
// it can do is three separate things, and this file is the first of them:
//
//   1. structural lint (here)   -- cheap, no compiler, runs while you type
//   2. compile on save          -- net-snmp, authoritative, mibeditor.cpp
//   3. format on demand         -- normalises indentation, also here
//
// The split matters because the compiler is a global, one-shot parser: it
// cannot be re-run on every keystroke, and re-reading a module it already
// parsed is a no-op (which is why an already-imported module used to look
// "Pending" forever). So the compiler stays the final word on save, and the
// linter covers the time in between.
//
// Every rule below is written to *not* fire on legal vendor MIBs. A false
// positive costs more than a missed check: the compiler still reports the real
// errors, and the linter is only useful while the user trusts it.
#ifndef MIBLINT_H
#define MIBLINT_H

#include <QHash>
#include <QList>
#include <QRegularExpression>
#include <QString>
#include <QStringList>

#include <optional>
#include <utility>
#include <vector>

// The module header of a SMIv2/SMIv1 MIB file, "MODULE-NAME DEFINITIONS ::=
// BEGIN", with the module name as captured group 1. The MIB index probe and
// the editor's file-name suggestion parse the same header, so they use the
// same pattern; a change here is a change to what both recognise as a MIB.
inline const QRegularExpression &MibDefinitionsRegex(void)
{
    static const QRegularExpression re(
        QStringLiteral("\\b([A-Za-z][A-Za-z0-9_-]*)\\s+(?:PIB-)?DEFINITIONS\\s*"
                       "(?:AUTOMATIC\\s+TAGS\\s*)?::=\\s*BEGIN"));
    return re;
}

struct MibLintIssue
{
    enum Severity { Error = 0, Warning = 1, Info = 2 };

    int line = 1;       // 1-based, as the compiler and the status bar count
    int column = 1;     // 1-based
    int length = 0;     // characters to underline; 0 means to end of line
    Severity severity = Error;
    QString message;
};

class MibLint
{
public:
    // `knownModules` is the set of module names the library can resolve
    // (MibIndex plus the modules built into net-snmp). Pass an empty list to
    // skip the cross-module checks -- useful when linting a file the user has
    // not imported yet.
    static QList<MibLintIssue> Check(const QString &text,
                                     const QStringList &knownModules);

    // Re-indent the document. Lines inside a quoted string are left alone:
    // their leading spaces are part of the DESCRIPTION text, and moving them
    // would silently change what the module says.
    static QString Format(const QString &text);

    static QString SeverityName(MibLintIssue::Severity severity);
    // The roots every MIB may reference without importing anything, with
    // the OID of the root's parent arc. WellKnownRootOids() is the one table:
    // IsWellKnownRoot() answers the linter's question ("this name needs no
    // import"), and the module library resolves an unresolvable parent
    // symbol through it, so the two uses cannot drift apart.
    static bool IsWellKnownRoot(const QString &name);
    static const QHash<QString, QString> &WellKnownRootOids(void);

    // Modules net-snmp answers for by itself (inside the binary, or always
    // shipped next to it): importing one never needs a file in the library.
    // IsTypeOnlyModule marks the ones whose whole content is macro and type
    // definitions: they have no nodes by nature, so the library accepts an
    // empty tree for them. One table behind both answers (IsBuiltin).
    static bool IsBuiltinModule(const QString &name);
    static bool IsTypeOnlyModule(const QString &name);

    // The shared builtin table: name, and whether it is type-only. Empty for
    // a name that is neither.
    static std::optional<bool> IsBuiltin(const QString &name);
};

#endif // MIBLINT_H
