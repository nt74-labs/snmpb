// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#include <QFont>
#include <QGuiApplication>
#include <QPalette>
#include <QStringList>
#include <QTextDocument>
#include "mibhighlighter.h"

namespace
{
// One per-theme set for all seven syntax categories, so the editor stays
// readable on both a light and a dark base. Light keeps the Qt colors
// that pass WCAG AA on white (the audit confirmed darkBlue, blue,
// darkRed and darkGreen read clearly); the ones that fail -- darkYellow
// (4.2:1), red (4.0:1) and magenta (3.1:1) -- carry darker light-theme
// values. Dark values: lighter hues that keep every slot colour-distinct.
QColor SyntaxHue(const char *slot)
{
    const bool dark = QGuiApplication::palette()
                          .color(QPalette::Active, QPalette::Base)
                          .lightnessF() < 0.5;
    struct { const char *name; QColor light; QColor dark_value; } table[] = {
        { "reserved",  QColor(Qt::darkBlue),  QColor(0x7c, 0xab, 0xf7) },
        { "keyword",   QColor(0x66, 0x66, 0), QColor(0xff, 0xd9, 0x3)  },
        { "number",    QColor(Qt::darkRed),   QColor(0xff, 0x6b, 0x6b) },
        { "comment",   QColor(0xa4, 0x00, 0x22), QColor(0xff, 0x4d, 0x4d) },
        { "character", QColor(0x8b, 0x00, 0x8b), QColor(0xe5, 0x99, 0xf7) },
        { "enum",      QColor(Qt::blue),      QColor(0x56, 0xb4, 0xe9) },
        { "string",    QColor(Qt::darkGreen), QColor(0x4e, 0xcd, 0xc4) },
    };
    for (const auto &e : table)
        if (qstrcmp(e.name, slot) == 0)
            return dark ? e.dark_value : e.light;
    return QColor();
}
} // namespace


MibHighlighter::MibHighlighter(QTextDocument *parent): QSyntaxHighlighter(parent)
{
    MibHighlightingRule rule;

    reserved_word.setForeground(SyntaxHue("reserved"));
    reserved_word.setFontWeight(QFont::Bold);
    QStringList reserved_words;
    reserved_words 
        << "\\bACCESS\\b"
        << "\\bAGENT-CAPABILITIES\\b"
        << "\\bAPPLICATION\\b"
        << "\\bAUGMENTS\\b"
        << "\\bBEGIN\\b"
        << "\\bBITS\\b"
        << "\\bCONTACT-INFO\\b"
        << "\\bCREATION-REQUIRES\\b"
        << "\\bDEFINITIONS\\b"
        << "\\bDEFVAL\\b"
        << "\\bDESCRIPTION\\b"
        << "\\bDISPLAY-HINT\\b"
        << "\\bEND\\b"
        << "\\bENTERPRISE\\b"
        << "\\bEXTENDS\\b"
        << "\\bFROM\\b"
        << "\\bGROUP\\b"
        << "\\bIDENTIFIER\\b"
        << "\\bIMPLICIT\\b"
        << "\\bIMPLIED\\b"
        << "\\bIMPORTS\\b"
        << "\\bINCLUDES\\b"
        << "\\bINDEX\\b"
        << "\\bINSTALL-ERRORS\\b"
        << "\\bINTEGER\\b"
        << "\\bLAST-UPDATED\\b"
        << "\\bMANDATORY-GROUPS\\b"
        << "\\bMAX-ACCESS\\b"
        << "\\bMIN-ACCESS\\b"
        << "\\bMODULE\\b"
        << "\\bMODULE-COMPLIANCE\\b"
        << "\\bMODULE-IDENTITY\\b"
        << "\\bNOTIFICATION-GROUP\\b"
        << "\\bNOTIFICATION-TYPE\\b"
        << "\\bNOTIFICATIONS\\b"
        << "\\bOBJECT\\b"
        << "\\bOBJECT-GROUP\\b"
        << "\\bOBJECT-IDENTITY\\b"
        << "\\bOBJECT-TYPE\\b"
        << "\\bOBJECTS\\b"
        << "\\bOCTET\\b"
        << "\\bOF\\b"
        << "\\bORGANIZATION\\b"
        << "\\bPIB-ACCESS\\b"
        << "\\bPIB-DEFINITIONS\\b"
        << "\\bPIB-INDEX\\b"
        << "\\bPIB-MIN-ACCESS\\b"
        << "\\bPIB-REFERENCES\\b"
        << "\\bPIB-TAG\\b"
        << "\\bPOLICY-ACCESS\\b"
        << "\\bPRODUCT-RELEASE\\b"
        << "\\bREFERENCE\\b"
        << "\\bREVISION\\b"
        << "\\bSEQUENCE\\b"
        << "\\bSIZE\\b"
        << "\\bSTATUS\\b"
        << "\\bSTRING\\b"
        << "\\bSUBJECT-CATEGORIES\\b"
        << "\\bSUPPORTS\\b"
        << "\\bSYNTAX\\b"
        << "\\bTEXTUAL-CONVENTION\\b"
        << "\\bTRAP-TYPE\\b"
        << "\\bUNIQUENESS\\b"
        << "\\bUNITS\\b"
        << "\\bUNIVERSAL\\b"
        << "\\bVALUE\\b"
        << "\\bVARIABLES\\b"
        << "\\bVARIATION\\b"
        << "\\bWRITE-SYNTAX\\b";

    for (const QString &pattern : reserved_words)
    {
        rule.pattern = QRegularExpression(pattern);
        rule.format = reserved_word;
        rules.append(rule);
    }

    keyword.setForeground(SyntaxHue("keyword"));
    keyword.setFontWeight(QFont::Bold);
    QStringList keywords;
    keywords 
        << "\\baccessible-for-notify\\b"
        << "\\bCounter\\b"
        << "\\bCounter32\\b"
        << "\\bCounter64\\b"
        << "\\bcurrent\\b"
        << "\\bdeprecated\\b"
        << "\\bGauge\\b"
        << "\\bGauge32\\b"
        << "\\bInteger32\\b"
        << "\\bIpAddress\\b"
        << "\\bmandatory\\b"
        << "\\bNetworkAddress\\b"
        << "\\bnot-accessible\\b"
        << "\\bobsolete\\b"
        << "\\bOpaque\\b"
        << "\\boptional\\b"
        << "\\bread-create\\b"
        << "\\bread-only\\b"
        << "\\bread-write\\b"
        << "\\bTimeTicks\\b"
        << "\\bUnsigned32\\b"
        << "\\bwrite-only\\b"
        << "\\binstall\\b"
        << "\\binstall-notify\\b"
        << "\\bnotify\\b"
        << "\\breport-only\\b"
        << "\\bnot-implemented\\b"
        << "\\bReferenceId\\b"
        << "\\bTagId\\b"
        << "\\bTagReferenceId\\b"
        << "\\bInteger64\\b"
        << "\\bUnsigned64\\b";

    for (const QString &pattern : keywords)
    {
        rule.pattern = QRegularExpression(pattern);
        rule.format = keyword;
        rules.append(rule);
    }

    number.setForeground(SyntaxHue("number"));
    rule.pattern = QRegularExpression("\\b([1-9][0-9]*|0)\\b");
    rule.format = number;
    rules.append(rule);

    comment.setFontItalic(true);
    comment.setForeground(SyntaxHue("comment"));
    rule.pattern = QRegularExpression("--[^\n]*");
    rule.format = comment;
    rules.append(rule);

    character.setForeground(SyntaxHue("character"));
    rule.pattern = QRegularExpression("'.*'");
    rule.format = character;
    rules.append(rule);

    enumeration.setForeground(SyntaxHue("enum"));
    rule.pattern = QRegularExpression("\\b[A-Za-z0-9_]+(?=\\()");
    rule.format = enumeration;
    rules.append(rule);

    string.setForeground(SyntaxHue("string"));
    string_start = QString("\"");
    string_end = QString("\"");
}

void MibHighlighter::highlightBlock(const QString &text)
{
    for (const MibHighlightingRule &rule : rules)
    {
        const QRegularExpression &expression = rule.pattern;
        QRegularExpressionMatch m = expression.match(text);
        int index = m.hasMatch() ? m.capturedStart() : -1;

        while (index >= 0)
        {
            int length = m.capturedLength();
            setFormat(index, length, rule.format);
            m = expression.match(text, index + length);
            index = m.hasMatch() ? m.capturedStart() : -1;
        }
    }

    setCurrentBlockState(0);

    int start_index = 0, end_index = 0, offset = 0, string_length = 0;
    
    if (previousBlockState() != 1)
    {
        start_index = text.indexOf(string_start);
        offset = 1;
    }

    while (start_index >= 0)
    {
        end_index = text.indexOf(string_end, start_index + offset);

        if (end_index == -1)
        {
            setCurrentBlockState(1);
            string_length = text.length() - start_index;
        }
        else
        {
            string_length = end_index - start_index
                            + string_end.length();
        }

        setFormat(start_index, string_length, string);
        start_index = text.indexOf(string_start,
                                   start_index + string_length);

        if (previousBlockState() != 1) offset = 1;
        else
            if (currentBlockState() == 1) offset = 0;
    }
}

