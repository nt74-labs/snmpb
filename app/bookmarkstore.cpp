// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "bookmarkstore.h"

#include <QSettings>

QString BookmarkStore::add(const QString &name, const QString &oid,
                           const QString &profile)
{
    if (oid.trimmed().isEmpty())
        return QObject::tr("The OID is empty. Select an object or type an "
                           "OID, then bookmark it again.");

    for (const Bookmark &entry : m_entries)
    {
        if ((entry.oid == oid.trimmed()) && (entry.profile == profile))
        {
            return QObject::tr("%1 is already bookmarked as \"%2\" for this "
                               "agent. Remove that bookmark or choose a "
                               "different agent.")
                .arg(oid.trimmed(), entry.name);
        }
    }

    Bookmark entry;
    entry.name = name.trimmed().isEmpty() ? oid.trimmed() : name.trimmed();
    entry.oid = oid.trimmed();
    entry.profile = profile;
    m_entries.append(entry);
    return QString();
}

void BookmarkStore::remove(int row)
{
    if ((row < 0) || (row >= m_entries.size()))
        return;
    m_entries.removeAt(row);
}

void BookmarkStore::rename(int row, const QString &name)
{
    if ((row < 0) || (row >= m_entries.size()))
        return;
    const QString trimmed = name.trimmed();
    if (!trimmed.isEmpty())
        m_entries[row].name = trimmed;
}

void BookmarkStore::setEntries(const QVector<Bookmark> &entries)
{
    m_entries = entries;
}

void BookmarkStore::load(QSettings &settings)
{
    m_entries.clear();
    const int count = settings.beginReadArray(QStringLiteral("bookmarks"));
    for (int i = 0; i < count; i++)
    {
        settings.setArrayIndex(i);
        Bookmark entry;
        entry.name = settings.value(QStringLiteral("name")).toString();
        entry.oid = settings.value(QStringLiteral("oid")).toString();
        entry.profile = settings.value(QStringLiteral("profile")).toString();
        if (!entry.oid.isEmpty())
            m_entries.append(entry);
    }
    settings.endArray();
}

void BookmarkStore::save(QSettings &settings)
{
    settings.remove(QStringLiteral("bookmarks"));
    settings.beginWriteArray(QStringLiteral("bookmarks"), m_entries.size());
    for (int i = 0; i < m_entries.size(); i++)
    {
        settings.setArrayIndex(i);
        settings.setValue(QStringLiteral("name"), m_entries.at(i).name);
        settings.setValue(QStringLiteral("oid"), m_entries.at(i).oid);
        settings.setValue(QStringLiteral("profile"), m_entries.at(i).profile);
    }
    settings.endArray();
}
