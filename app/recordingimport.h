// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

// Import a recorded walk/table export into the agent-simulator view.
// Accepts SnmpB's CSV export (RFC 4180, with or without the raw-value
// twin columns) and snapshot/result JSON. The parser is widget-free.

#ifndef RECORDINGIMPORT_H
#define RECORDINGIMPORT_H

#include <QByteArray>
#include <QString>
#include <QVector>

namespace RecordingImport
{

struct Value
{
    QString oid;
    QString type;   // canonical type name accepted by the simulator
    QString value;
};

bool ParseCsv(const QByteArray &data, QVector<Value> *values, QString *error);
bool ParseJson(const QByteArray &data, QVector<Value> *values, QString *error);
bool LoadFile(const QString &path, QVector<Value> *values, QString *error);
QString CanonicalType(const QString &type);

}  // namespace RecordingImport

#endif  // RECORDINGIMPORT_H
