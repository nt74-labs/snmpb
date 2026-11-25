// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// QSettings string-array helpers.
//
// A settings array holds one map per index; these wrap the two shapes the
// configuration code needs over and over -- read a stored list of strings,
// write one -- and carry the one non-obvious rule in a single place:
// QSettings never shrinks an array, so a write over a longer stored list
// must remove the key first, or the old tail stays and comes back on the
// next start-up.

#ifndef QSETTINGSARRAY_H
#define QSETTINGSARRAY_H

#include <QSettings>
#include <QString>
#include <QStringList>

// The non-empty strings under @p key's array, in stored order.
inline QStringList ReadStringArray(QSettings &settings, const QString &key,
                                   const QString &valueKey)
{
    QStringList values;
    const int size = settings.beginReadArray(key);
    for (int i = 0; i < size; ++i) {
        settings.setArrayIndex(i);
        const QString value = settings.value(valueKey).toString();
        if (!value.isEmpty())
            values << value;
    }
    settings.endArray();
    return values;
}

// Writes @p values as @p key's array. Removes the key first: a settings
// array never shrinks on its own, so writing a shorter list over a longer
// stored one would leave the old entries in place.
inline void WriteStringArray(QSettings &settings, const QString &key,
                             const QString &valueKey,
                             const QStringList &values)
{
    settings.remove(key);
    settings.beginWriteArray(key);
    for (int i = 0; i < values.size(); ++i) {
        settings.setArrayIndex(i);
        settings.setValue(valueKey, values[i]);
    }
    settings.endArray();
}

#endif // QSETTINGSARRAY_H
