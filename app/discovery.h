// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef DISCOVERY_H
#define DISCOVERY_H

#include <qthread.h>
#include <atomic>

#include "snmpb.h"

#include "snmp_pp/snmp_pp.h"

class DiscoveryThread;

class DiscoverySnmp: public Snmp
{
public:
    DiscoverySnmp(int &status, const UdpAddress &addr);
    DiscoverySnmp(int &status,  const UdpAddress& addr_v4, const UdpAddress& addr_v6);
    void discover(const UdpAddress &start_addr, unsigned long long num_addr,
                  const int timeout_sec, const snmp_version version,
                  QString readcomm, QString secname, int seclevel, 
                  QString cxtname, QString ctxengineid, bool use_snmpv3_probe,
                  const std::atomic<bool> &aborting, DiscoveryThread* thread);
};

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
    unsigned long long num_addresses = 1;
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
    void Abort(void);

    // Both are called from discover() on the worker thread; they emit
    // queued signals to the GUI.
    void SendAgentInfo(Pdu pdu, UdpAddress a, snmp_version v);
    void Progress(void);

signals:
    void SendAgent(QStringList agent_info);
    void SignalStartStop(int isstart);
    void SignalProgress(int value);

protected:
    void run() override;

private:
    DiscoveryScan params;    // written before start(), read only in run()
    std::atomic<bool> aborting{false};
    int current_progress = 0;
};

class Discovery: public QObject
{
    Q_OBJECT
    
public:
    Discovery(Snmpb *snmpb);
    ~Discovery();

protected slots:
    void Discover(void);
    void Abort(void);
    void DisplayAgent(QStringList agent_info);
    void StartStop(int isstart);
    void DisplayProgress(int value);
    void ShowAgentSettings(void);
    void AgentProfileListChange(void);
    void ContextMenu ( const QPoint &pos );
    void AddAgentToProfiles(void);

private:
    Snmpb *s;
    DiscoveryThread *dt;
    QAction *addAgentAct;
};

#endif /* DISCOVERY_H */
