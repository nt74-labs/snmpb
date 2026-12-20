// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef DISCOVERY_H
#define DISCOVERY_H

#include <QThread>
#include <QHash>
#include <atomic>
#include "discoverywire.h"

#include "snmpb.h"

#include "snmpengine.h"

class DiscoveryThread;

/* Everything a scan needs, copied out of the GUI on the thread that owns
   the widgets and the profile manager. Discovery::Discover fills this in
   and calls SetScan() before start(); QThread::start() publishes those
   writes to the worker. run() reads this struct and nothing else: touching
   GUI-owned state from the worker thread is undefined under Qt's threading
   rules. */
struct DiscoveryScan
{
    bool local_broadcast = true;
    QString from_address;
    QString port;
    QString read_comm;
    QString sec_name;
    int sec_level = 0;
    QString context_name;
    QString context_engine_id;
    bool use_v1 = false;
    bool use_v2c = false;
    bool use_v3 = false;
    bool use_v3_probe = false;
    bool ipv4_enabled = true;
    bool ipv6_enabled = false;
    int wait_time = 1;
    unsigned long long num_addresses = 1;   // a typed-in range; a
                                            // "Local subnet(s)" scan takes
                                            // its addresses from
                                            // DiscoveryTargets instead
    QVector<SnmpB::EngineUsmUser> users;   // the profile store's v3 rows,
                                          // copied on the GUI thread for
                                           // the v3 real probes
};

class DiscoveryThread: public QThread
{
    Q_OBJECT

public:
    DiscoveryThread(QObject *parent);
    ~DiscoveryThread() override = default;

    // GUI thread only, before start().
    void SetScan(const DiscoveryScan &scan)
    {
        params = scan;
        // Authoritative reset: the worker never writes the flag, so an
        // abort click from a previous scan cannot leak into this one.
        aborting = false;
    }

    // GUI thread, while the scan runs: one atomic store; see the
    // definition in discovery.cpp for why this is the only shared state.
    void Abort();

    // Both run on the worker thread; they emit queued signals to the
    // GUI. SendAgentInfo is a plain method, not a slot on purpose: the
    // worker calls it directly.
    void SendAgentInfo(const DiscoveryWire::Reply &reply,
                       const QString &address, int passVersion,
                       quint16 port);
    void Progress();

signals:
    void SendAgent(QStringList agent_info);
    void SignalStartStop(int isstart);
    void SignalProgress(int value);
    // The pass the worker is in, shown next to the percentage.
    void SignalPhase(const QString &text);
    // A line for the Log tab (the scan has no message box of its own).
    void SignalLog(const QString &text);
    // The end of every scan, however it ended: the passes that ran, the
    // passes whose requests could not be sent, whether Abort ended it, and
    // an error text when the scan could not run at all.
    void SignalFinished(int passes_total, int passes_not_sent, bool aborted,
                        const QString &error);

protected:
    void run() override;

private:
    DiscoveryScan params;    // written before start(), read only in run()
    std::atomic<bool> aborting{false};
    int current_progress = 0;
    int reqid_ = 0;          // the probes' request ids (worker thread)
};

class Discovery: public QObject
{
    Q_OBJECT
    
public:
    Discovery(Snmpb *snmpb);
    ~Discovery();

protected slots:
    void Discover();
    void Abort();
    void DisplayAgent(QStringList agent_info);
    void StartStop(int isstart);
    void DisplayProgress(int value);
    void DisplayPhase(const QString &text);
    void LogMessage(const QString &text);
    void ScanFinished(int passes_total, int passes_not_sent, bool aborted,
                      const QString &error);
    void ShowAgentSettings();
    void AgentProfileListChange();
    void ContextMenu ( const QPoint &pos );
    void AddAgentToProfiles();

private:
    Snmpb *s;
    DiscoveryThread *dt;
    QAction *addAgentAct;
};

#endif /* DISCOVERY_H */
