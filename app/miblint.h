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

#include <QList>
#include <QString>
#include <QStringList>

struct MibLintIssue
{
    enum Severity { Error = 0, Warning = 1, Info = 2 };

    int line = 1;       // 1-based, as the compiler and the status bar count
    int column = 1;     // 1-based
    int length = 0;     // characters to underline; 0 means to end of line
    Severity severity = Error;
    QString message;
    QString rule;       // stable id, for a future "ignore this rule"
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

    // The roots every MIB may reference without importing anything.
    static bool IsWellKnownRoot(const QString &name);

    // The modules net-snmp always has, whether or not a file exists.
    static bool IsBuiltinModule(const QString &name);
};

#endif // MIBLINT_H
