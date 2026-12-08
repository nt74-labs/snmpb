// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef MIBSELECTION_H
#define MIBSELECTION_H

#include <QValidator>
#include <QDialog>
#include <QDialogButtonBox>
#include <QRegularExpression>

#include "snmpb.h"
#include "mibbackend.h"
#include "snmpengine.h"

// Which controls the caller needs for its operation: the SET button
// (operations that send to an agent), the value editor, and/or the type
// picker. Combinations are built with the | operator.
enum class MibSelectionFlag
{
    None  = 0x0,
    Set   = 0x1,
    Value = 0x2,
    Type  = 0x4,
};

Q_DECLARE_FLAGS(MibSelectionFlags, MibSelectionFlag)
Q_DECLARE_OPERATORS_FOR_FLAGS(MibSelectionFlags)

// Validates the integer forms a SET operation may carry: signed Integer32,
// and the unsigned Counter32/Unsigned32/Gauge32 when @p is_unsigned is set.
class IntValidator: public QValidator
{
public:
    IntValidator(bool is_unsigned, QObject *parent = nullptr): QValidator(parent)
    {
        is_uint = is_unsigned;
    }

    // -2147483648 .. 4294967295
    State validate (QString& input, int& pos) const
    {
        QRegularExpression r("\\-?\\d{0,10}");
        QRegularExpressionMatch m = r.match(input);
        const bool full_match = m.hasMatch() && m.capturedStart() == 0 &&
                                m.capturedLength() == input.size();
        if (full_match)
        {
            bool ok;
            if (is_uint == true)
            {
                unsigned int uval = input.toUInt(&ok);
                if ( ((ok == true) && (uval <= 4294967295U)) || 
                     ((ok == false) && (!input.size())) )
                    return Acceptable;
                else
                    return Invalid;
            }
            else
            {
                int val = input.toInt(&ok);
                if ( ((ok == true) && (val >= (-2147483647-1)) && 
                                      (val <= 2147483647)) || 
                     ((ok == false) && (!input.size() || (input.size() == 1))) )
                    return Acceptable;
                else
                    return Invalid;
            }
        }
        else
        {
            if (m.hasMatch() && m.capturedLength() == input.size())
                return Intermediate;
            else
            {
                pos = input.size();
                return Invalid;
            }
        }
    }

private:
    bool is_uint;
};

// Validates Counter64, the one value that does not fit the 32-bit validator.
class UInt64Validator: public QValidator
{
public:
    UInt64Validator(QObject *parent = nullptr): QValidator(parent) {}

    State validate (QString& input, int& pos) const
    {
        QRegularExpression r("\\-?\\d{0,20}");
        QRegularExpressionMatch m = r.match(input);
        const bool full_match = m.hasMatch() && m.capturedStart() == 0 &&
                                m.capturedLength() == input.size();
        if (full_match)
        {
            bool ok;
            unsigned long long uval = input.toULongLong(&ok);
            if ( ((ok == true) && (uval <= 0xFFFFFFFFFFFFFFFFULL)) || 
                 ((ok == false) && (!input.size())) )
                return Acceptable;
            else
                return Invalid;
        }
        else
        {
            if (m.hasMatch() && m.capturedLength() == input.size())
                return Intermediate;
            else
            {
                pos = input.size();
                return Invalid;
            }
        }
    }
};

class MibSelection: public QObject
{
    Q_OBJECT
    
public:
    MibSelection(Snmpb *snmpb, QWidget *parent, QString title,
                 MibSelectionFlags _flags);
    ~MibSelection();

    bool run(const QString& init_oid = "", 
             int init_syntax = -1, const QString& init_val = "");
    void bgrun(const QString& oid);

    const SnmpB::EngineVb *GetVarbind();
    QString GetSyntaxLabel();
    int GetSyntaxCode();
    QString GetOid();
    QString GetValue();
    QString GetName();
    const MibNodeInfo *GetNode();

public slots:
    void GetValueCb(int index);
    void GetValueLe();
    void GetOidLe();
    void GetSelectedOid(const QString& oid);
    void GetSyntaxCb(int index);
    void OKButtonPressed();

protected:
    void SetOidInfoType(const QString& oid);
    void SetValueWidget();
    void SetSyntax(int st = -1);

private:
    Snmpb *s;

    SnmpB::EngineVb evb;
    const MibTypeInfo *type;  
    QString syntax;
    const MibNodeInfo *node;

    QGridLayout *gl;
    QLabel *oidlabel;
    QLabel *syntaxlabel;
    QLabel *vallabel;
    QLabel *infolabel;
    QDialogButtonBox *box;
    QDialog *dprompt; 
    QComboBox *val_cb;
    QComboBox *syntax_cb;
    QLineEdit *val_le;
    QLineEdit *oid_le;
    BasicMibView *bmv;
 
    QString result_string;
    QString result_oid;
    int     result_syntax;

    MibSelectionFlags flags;

    IntValidator *validator;
    UInt64Validator *validator64;
};

#endif /* MIBSELECTION_H */
