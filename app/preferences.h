// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef PREFERENCES_H
#define PREFERENCES_H

#include "snmpb.h"
#include "ui_preferences.h"
#include <qdialog.h>
#include <qtreewidget.h>
#include <qsettings.h>

// Everything the preferences dialog can change in memory. The search path is
// deliberately not here: it is applied by Save() through the module layer, and
// a rejected dialog never reaches that code.
struct PreferencesState
{
    bool horizontalsplit = false;
    int trapport4 = 162;
    int trapport6 = 162;
    bool enableipv4 = true;
    bool enableipv6 = true;
    bool expandtrapbinding = false;
    bool showagentname = false;
    int automaticloading = 2;
};

class Preferences: public QObject
{
    Q_OBJECT
    
public:
    Preferences(Snmpb *snmpb);
    ~Preferences();
    void Init(void);
    void Execute(void);
    bool Save();
    int GetTrapPort4();
    int GetTrapPort6();
    bool GetEnableIPv4();
    bool GetEnableIPv6();
    bool ShouldListenStdTrapPort4();
    bool ShouldListenStdTrapPort6();
    bool GetExpandTrapBinding(void);
    bool GetShowAgentName(void);
    int GetAutomaticLoading(void);
    void SaveCurrentProfile(QString &name, int proto);
    int GetCurrentProfile(QString &name);

public slots:
    void SetEnableIPv4(bool checked);
    void SetEnableIPv6(bool checked);

    static void RestoreWindowGeometry(QMainWindow&);
    static void SaveWindowGeometry(const QMainWindow&);

protected slots:
    void SelectedPreferences( QTreeWidgetItem * item, QTreeWidgetItem * old);
    void SetHorizontalSplit(bool checked);
    void SetTrapPort();
    void SetTrapPort6();
    void SetExpandTrapBinding(bool checked);
    void SetShowAgentName(bool checked);
    void SelectAutomaticLoading();
    void MibPathAdd();
    void MibPathDelete();
    void MibPathReset();
    void MibPathRefresh();
    void MibPreloadsReset();

private:
    // True when at least one configured MIB directory still exists on disk.
    bool MibPathsUsable(void) const;

    // Fills the path list from `paths`; used by both the live refresh and the
    // dialog-local "Reset to defaults", which must not touch the loader until
    // the user accepts.
    void ShowSearchPaths(const QStringList &paths);

    PreferencesState Snapshot(void) const;
    void Restore(const PreferencesState &state);

    Snmpb *s;
    Ui_Preferences *p;
    QDialog *pw;

    QTreeWidgetItem *transport;
    QTreeWidgetItem *mibtree;
    QTreeWidgetItem *modules;
    QTreeWidgetItem *traps;

    bool horizontalsplit;
    int trapport4;
    int trapport6;
    bool enableipv4;
    bool enableipv6;
    bool expandtrapbinding;
    bool showagentname;
    int automaticloading;
    QString curprofile;
    int curproto;
};

#endif /* PREFERENCES_H */
