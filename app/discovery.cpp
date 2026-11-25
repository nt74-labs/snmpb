// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
/*
    Copyright (C) 2004-2011 Martin Jolicoeur (snmpb1@gmail.com) 

    This file is part of the SnmpB project 
    (http://sourceforge.net/projects/snmpb)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/
#include <qmessagebox.h>
#include <QContextMenuEvent>
#include <memory>

#include "discovery.h"
#include "preferences.h"
#include "agent.h"
#include "uimetrics.h"
#include "snmp_pp/snmp_pp.h"
#include "snmp_pp/snmpmsg.h"

#define DISC_SNMP_V1  "V1"
#define DISC_SNMP_V2C "V2c"
#define DISC_SNMP_V3  "V3"

/* Conversion routines to/from bytes array to integer value for IP addresses */
#define IPV4_FROM_UCHAR(array, integer)                         \
    do {                                                        \
        for (int _a = 4; _a > 0; _a--)                          \
            integer |= (unsigned int)array[_a-1] << ((4-_a)*8); \
    } while(0)

#define IPV6_FROM_UCHAR(array, hillint, lollint)                      \
    do {                                                              \
        for (int _a = 8; _a > 0; _a--)                                \
        {                                                             \
            hillint |= (unsigned long long)array[_a-1] << ((8-_a)*8); \
            lollint |= (unsigned long long)array[_a+7] << ((8-_a)*8); \
        }                                                             \
    } while(0)

#define IPV4_TO_UCHAR(array, integer)                     \
    do {                                                  \
        for (int _a = 4; _a > 0; _a--)                    \
            array[_a-1] = (integer >> ((4-_a)*8)) & 0xFF; \
    } while(0)

#define IPV6_TO_UCHAR(array, hillint, lollint)            \
    do {                                                  \
        for (int _a = 8; _a > 0; _a--)                    \
        {                                                 \
            array[_a-1] = (hillint >> ((8-_a)*8)) & 0xFF; \
            array[_a+7] = (lollint >> ((8-_a)*8)) & 0xFF; \
        }                                                 \
    } while(0)

/* Internal SNMP++ routine (signature changed in snmp++ 4.x: Address& plus
   version/community out-parameters) */
extern int receive_snmp_response(SnmpSocket sock, Snmp &snmp_session,
                                 Pdu &pdu, Address &fromaddress,
                                 OctetStr &engine_id, snmp_version &version,
                                 OctetStr &community_name,
                                 bool process_msg = true);

static unsigned char snmpv3_broadcast_message[] =
{
    0x30, 0x3a,
    0x02, 0x01, 0x03,             // Version: 3
    0x30, 0x0f,                   // global header length 15
    0x02, 0x03, 0x01, 0x00, 0x00, // message id
    0x02, 0x02, 0x10, 0x00,       // message max size
    0x04, 0x01, 0x04,             // flags (reportable set)
    0x02, 0x01, 0x03,             // security model USM
    0x04, 0x10,                   // security params
    0x30, 0x0e,
    0x04, 0x00,                   // no engine id
    0x02, 0x01, 0x00,             // boots 0
    0x02, 0x01, 0x00,             // time 0
    0x04, 0x00,                   // no user name
    0x04, 0x00,                   // no auth par
    0x04, 0x00,                   // no priv par
    0x30, 0x12,
    0x04, 0x00,                   // no context engine id
    0x04, 0x00,                   // no context name
    0xa0, 0x0c,                   // GET PDU
    0x02, 0x02, 0x34, 0x26,       // request id
    0x02, 0x01, 0x00,             // error status no error
    0x02, 0x01, 0x00,             // error index 0
    0x30, 0x00                    // no data
};

static const char *info_oids[] =
{
    "1.3.6.1.2.1.1.1.0", // Description
    "1.3.6.1.2.1.1.3.0", // Uptime
    "1.3.6.1.2.1.1.4.0", // Contact
    "1.3.6.1.2.1.1.5.0", // Name
    "1.3.6.1.2.1.1.6.0"  // Location
};

Discovery::Discovery(Snmpb *snmpb)
{
    s = snmpb;

    connect( s->MainUI()->DiscoveryButton,
             &QPushButton::clicked, this, &Discovery::Discover );
    connect( s->MainUI()->DiscoveryAbortButton,
             &QPushButton::clicked, this, &Discovery::Abort );
    connect( s->MainUI()->DiscoveryAgentSettings,
             &QPushButton::clicked, this, &Discovery::ShowAgentSettings );
    connect( s->APManagerObj(), &AgentProfileManager::AgentProfileListChanged,
             this, &Discovery::AgentProfileListChange );

    // Fill-in the list of agent profiles from profiles manager
    AgentProfileListChange();

    // Create the discovery thread (not started). Its emits come from the
    // worker while its slots run here, and the receiver lives on the GUI
    // thread, so the connections deliver queued: no GUI state is ever
    // touched from the worker.
    dt = new DiscoveryThread(this);

    connect( dt, &DiscoveryThread::SendAgent,
             this, &Discovery::DisplayAgent );
    connect( dt, &DiscoveryThread::SignalStartStop,
             this, &Discovery::StartStop );
    connect( dt, &DiscoveryThread::SignalProgress,
             this, &Discovery::DisplayProgress );

    // Create context menu actions
    s->MainUI()->DiscoveryOutput->setContextMenuPolicy (Qt::CustomContextMenu);
    connect( s->MainUI()->DiscoveryOutput,
             &QWidget::customContextMenuRequested,
             this, &Discovery::ContextMenu );
    addAgentAct = new QAction(tr("&Add agent(s) to profile list"), this);
    connect( addAgentAct, &QAction::triggered, this, &Discovery::AddAgentToProfiles );

    // Same grid rule as the query and trap tables: measured short columns, the
    // system description elastic. A discovered name and address are useless
    // when the default 100 px clips them.
    QStringList discoveries;
    discoveries << QStringLiteral("proxmox01")
                << QStringLiteral("255.255.255.255:65535")
                << QStringLiteral("SNMPv1/SNMPv2c/SNMPv3")
                << QStringLiteral("365 days, 23:59:59")
                << QStringLiteral("IT Operations")
                << QStringLiteral("Rack 12, Datacenter A")
                << QString();                    // System Description: elastic
    UiMetrics::SizeColumns(s->MainUI()->DiscoveryOutput->header(),
                           discoveries, 6);
}

void Discovery::ShowAgentSettings(void)
{
     s->APManagerObj()->SetSelectedAgent(s->MainUI()->DiscoveryAgentProfile->currentText()); 
     s->APManagerObj()->Execute();
}

void Discovery::AgentProfileListChange(void)
{
    QString cap = s->MainUI()->DiscoveryAgentProfile->currentText();
    s->MainUI()->DiscoveryAgentProfile->clear();
    s->MainUI()->DiscoveryAgentProfile->addItems(s->APManagerObj()->GetAgentsList());
    if (cap.isEmpty() == false)
    {
        int idx = s->MainUI()->DiscoveryAgentProfile->findText(cap);
        s->MainUI()->DiscoveryAgentProfile->setCurrentIndex(idx>0?idx:0);
    }
}

// The snmp++ session is deliberately NOT built here. run() creates it on
// the thread that uses it and destroys it before returning, so no snmp++
// object ever crosses a thread boundary in either direction -- and the two
// UDP sockets exist only while a scan is in flight, not for the whole
// application lifetime.
DiscoveryThread::DiscoveryThread(QObject *parent):QThread(parent)
{
}

void DiscoveryThread::SendAgentInfo(Pdu pdu, UdpAddress a, snmp_version v)
{
    QStringList agent_info;
    QString name;
    QString address;
    QString protocol;
    QString uptime;
    QString contact;
    QString location;
    QString description;

    Vb vb;

    // A v3 discovery probe is answered with a REPORT when there is no valid
    // user yet; that is the expected path here, but its single varbind is a
    // usmStats counter, not sysDescr. Parsing it as agent identity produced
    // nonsense, and reading past the varbind list handed the switch below a Vb
    // left over from the previous iteration.
    const int vbs = (pdu.get_type() == sNMP_PDU_REPORT) ? 0 : pdu.get_vb_count();

    for (int k = 0; k < 5 && k < vbs; k++)
    {
        pdu.get_vb(vb, k);
        if (k == 1)
        {
            unsigned long time = 0;
            vb.get_value(time);
            TimeTicks ut(time);
            uptime = ut.get_printable(); 
        }
        else
        {
            static unsigned char buf[5000];
            unsigned long len = 0;
            // get_value() leaves len untouched on failure, and a failed
            // conversion used to write buf[len] at an uninitialized offset.
            if (vb.get_value(buf, len, 5000) != 0)
                len = 0;
            if (len >= sizeof(buf))
                len = sizeof(buf) - 1;
            buf[len] = '\0';
            switch(k)
            {
                case 0: description = (const char*)buf; break;
                case 2: contact = (const char*)buf; break;
                case 3: name = (const char*)buf; break;
                case 4: location = (const char*)buf; break;
                default: break;
            }
        }
    }

    address = a.get_printable();
    protocol = (v == version3)?DISC_SNMP_V3: 
               ((v == version2c)?DISC_SNMP_V2C:DISC_SNMP_V1);

    agent_info.clear();
    agent_info << name << address << protocol << uptime 
               << contact << location << description;

    emit SendAgent(agent_info);
}

void DiscoveryThread::Progress(void)
{
    emit SignalProgress(++current_progress);
}

// GUI thread only, while the scan runs. This is the one piece of state
// shared with the worker, and the atomic is what keeps the click race-free
// (audit A4: it used to be a plain bool written here while run() polled
// it). The worker never clears it, so one click ends every remaining
// protocol and transport pass.
void DiscoveryThread::Abort(void)
{
    aborting = true;
}

DiscoverySnmp::DiscoverySnmp(int &status, const UdpAddress &addr)
    :Snmp(status, addr)
{
}

DiscoverySnmp::DiscoverySnmp(int &status, const UdpAddress& addr_v4, 
    const UdpAddress& addr_v6):Snmp(status, addr_v4, addr_v6)
{
}

void DiscoverySnmp::discover(const UdpAddress &start_addr, unsigned long long num_addr,
                             const int timeout_sec, const snmp_version version,
                             QString readcomm, QString secname, int seclevel, 
                             QString ctxname, QString ctxengineid, 
                             bool use_snmpv3_probe,
                             const std::atomic<bool> &aborting,
                             DiscoveryThread* thread)
{
    unsigned char *message = NULL;
    int message_length = 0;
    unsigned int sock;
    SnmpMessage *snmpmsg = NULL;
    Pdu pdu;
    OctetStr get_community;
    unsigned long long hicuraddr = 0, locuraddr = 0;
    unsigned int curaddr = 0;

    // Prepare pdu
    if ((version != version3) || (use_snmpv3_probe == false))
    {
        Vb vb;

        for (int k = 0; k < 5; k++)
        { 
            vb.set_oid(Oid(info_oids[k]));
            pdu += vb;
        }

        pdu.set_error_index(0);            // set error index to none
        pdu.set_type(sNMP_PDU_GET);        // set pdu type

        if (version != version3)
        {
            get_community = readcomm.toLatin1().data();
        }
        else
        {
            // set the security level to use
            if (seclevel == 0/*"noAuthNoPriv"*/)
                pdu.set_security_level(SNMP_SECURITY_LEVEL_NOAUTH_NOPRIV);
            else if (seclevel == 1/*"authNoPriv"*/)
                pdu.set_security_level(SNMP_SECURITY_LEVEL_AUTH_NOPRIV);
            else
                pdu.set_security_level(SNMP_SECURITY_LEVEL_AUTH_PRIV);

            pdu.set_context_name(ctxname.toLatin1().data());
            pdu.set_context_engine_id(ctxengineid.toLatin1().data());
        }
    }

    // Send probe packets
    UdpAddress cur_address = start_addr;

    // First, convert the address to incrementable integer(s)
    if (cur_address.get_ip_version() == Address::version_ipv4)
    {
        sock = iv_snmp_session;
        IPV4_FROM_UCHAR(cur_address, curaddr);
    }
    else
    {
        sock = iv_snmp_session_ipv6;
        IPV6_FROM_UCHAR(cur_address, hicuraddr, locuraddr);
    }

    for(unsigned long long j = 0; j < num_addr; j++)
    {
        if (version != version3)
        {
            pdu.set_request_id(MyMakeReqId()); // determine request id to use

            snmpmsg = new SnmpMessage();
            if (snmpmsg->load(pdu, get_community, version) != SNMP_CLASS_SUCCESS)
                goto next_addr;

            message        = snmpmsg->data();
            message_length = snmpmsg->len();
        }
        else
        {
            if (use_snmpv3_probe == true)
            {
                unsigned short v3reqid = MyMakeReqId();
                message = (unsigned char *)snmpv3_broadcast_message;
                message_length = sizeof(snmpv3_broadcast_message);
                message[50] = v3reqid >> 8;
                message[51] = v3reqid & 0xFF;
            }
            else
            {
                OctetStr engine_id;
                pdu.set_request_id(MyMakeReqId()); // determine request id to use
                v3MP::I->get_from_engine_id_table(engine_id, 
                                                  cur_address.get_printable());

                snmpmsg = new SnmpMessage();
                if (snmpmsg->loadv3( v3MP::I, pdu, engine_id,
                                     OctetStr(secname.toLatin1().data()),
                                     SNMP_SECURITY_MODEL_USM,
                                     version) != SNMP_CLASS_SUCCESS)
                    goto next_addr;

                message        = snmpmsg->data();
                message_length = snmpmsg->len();
            }
        }

        if (send_raw_data(message, message_length, cur_address) < 0)
        {
            if (snmpmsg) delete snmpmsg;
            return;
        }

next_addr:
        if (snmpmsg)
        {
            delete snmpmsg;
            snmpmsg = NULL;
        }

        // Increment the address according to transport protocol version
        if (cur_address.get_ip_version() == Address::version_ipv4)
        {
            curaddr++;
            IPV4_TO_UCHAR(cur_address, curaddr);
        }
        else
        {
            if (locuraddr == 0xFFFFFFFFFFFFFFFFULL) // locuraddr overflow
                hicuraddr++;
            locuraddr++;
            IPV6_TO_UCHAR(cur_address, hicuraddr, locuraddr);
        }

        if (aborting == true)
            return;
    }

    // Now wait for the responses
    Pdu in_pdu;
    fd_set readfds;
    int nfound = 0;
    struct timeval fd_timeout;
    msec end_time;

    end_time += 1000;
    int num_sec = 1;

    lock();
    do
    {
new_loop:
        FD_ZERO(&readfds);
        FD_SET(sock, &readfds);

        end_time.GetDeltaFromNow(fd_timeout);

        nfound = select((int)(sock + 1), &readfds, NULL, NULL, &fd_timeout);

        if ((nfound > 0) && (FD_ISSET(sock, &readfds)))
        {
            // Received a message
            UdpAddress from;
            OctetStr engine_id;
            OctetStr community;
            snmp_version recv_version = version;
            int res = receive_snmp_response(sock, *this, in_pdu, from,
                                            engine_id, recv_version, community,
                                            true);

            if((res == SNMPv3_MP_UNKNOWN_PDU_HANDLERS) || // SNMPv3
               (res == SNMP_CLASS_SUCCESS)) // SNMPv1 or SNMPv2c
                thread->SendAgentInfo(in_pdu, from, version);
        }

        if (aborting == true)
        {
            unlock();
            return;
        }

        // A second as elapsed, show progress
        if ((fd_timeout.tv_sec == 0) && (fd_timeout.tv_usec == 0))
        {
            thread->Progress();
            if (num_sec < timeout_sec)
            {
                end_time += 1000;
                num_sec++;
                goto new_loop;
            }
        }

    } while ((fd_timeout.tv_sec > 0) || (fd_timeout.tv_usec > 0));
    unlock();
}

void DiscoveryThread::run(void)
{
    // Only the snapshot is touched here: the widgets and the profile
    // manager belong to the GUI thread, and reading them from the worker
    // was undefined behaviour under Qt's threading rules (audit A4).
    const DiscoveryScan &sp = params;

    // The session is built on the thread that will use it and dies with
    // the scope. snmp++ is internally thread-safe, but an object created
    // on one thread and used on another has a lifetime spanning both, so
    // it does not get one.
    int status = SNMP_CLASS_SUCCESS;
    std::unique_ptr<DiscoverySnmp> snmp;

    if (sp.ipv4_enabled && sp.ipv6_enabled)
        snmp = std::make_unique<DiscoverySnmp>(status, UdpAddress("0.0.0.0"),
                                               UdpAddress("::"));
    else if (sp.ipv4_enabled)
        snmp = std::make_unique<DiscoverySnmp>(status, UdpAddress("0.0.0.0"));
    else if (sp.ipv6_enabled)
        snmp = std::make_unique<DiscoverySnmp>(status, UdpAddress("::"));

    // Without a usable session there is nothing to report and no
    // StartStop is emitted: the GUI stays in its idle state, so the user
    // can fix the transport preferences and try again.
    if (!snmp || (status != SNMP_CLASS_SUCCESS))
        return;

    emit SignalStartStop(1);

    current_progress = 0;

    for (int t = 0; t < 2; t++) // for all transports
    {
        QString address_str;

        if (sp.local_broadcast)
        {
            if ((t == 0) && (sp.ipv4_enabled == true))
                address_str = "255.255.255.255/";
            else if ((t == 1) && (sp.ipv6_enabled == true))
                address_str = "ff02::1/";
            else 
                continue;
            address_str += sp.port;
        }
        else
        {
            address_str = sp.from_address + "/" + sp.port;

            Address::version_type v = 
                UdpAddress(address_str.toLatin1().data()).get_ip_version(); 
            if (!(((t == 0) && (v == Address::version_ipv4) && (sp.ipv4_enabled == true)) ||
                  ((t == 1) && (v == Address::version_ipv6) && (sp.ipv6_enabled == true))))
                continue;
        }

        UdpAddress start_address(address_str.toLatin1().data());

        for (int i = 0; i < 3; i++) // For all SNMP protocols
        {
            snmp_version cur_version = version1;

            switch(i)
            {
                case 0:
                    if (sp.use_v1 == false)
                        continue;
                    cur_version  = version1;
                    break;
                case 1:
                    if (sp.use_v2c == false)
                        continue;
                    cur_version  = version2c;
                    break;
                case 2:
                    if (sp.use_v3 == false)
                        continue;
                    cur_version  = version3;
                    break;
                default:
                    break;
            }

            snmp->discover(start_address, sp.num_addresses, 
                    sp.wait_time, cur_version, sp.read_comm, 
                    sp.sec_name, sp.sec_level, 
                    sp.context_name, sp.context_engine_id, 
                    sp.use_v3_probe, aborting, this);
            if (aborting == true) goto discover_end;
        }
    }

discover_end:
    emit SignalStartStop(0);
}

void Discovery::DisplayAgent(QStringList agent_info)
{
    // Check if the agent already exists in the list
    QList<QTreeWidgetItem *> laddr = 
        s->MainUI()->DiscoveryOutput->findItems(agent_info[1], 
                                                Qt::MatchExactly, 1);

    // If it exists, add the new supported protocol to its list.
    if (!laddr.isEmpty())
    {
        if (!((agent_info[2] == DISC_SNMP_V1) && 
              strstr(laddr[0]->text(2).toLatin1().data(), DISC_SNMP_V1)) && 
            !((agent_info[2] == DISC_SNMP_V2C) && 
              strstr(laddr[0]->text(2).toLatin1().data(), DISC_SNMP_V2C)) && 
            !((agent_info[2] == DISC_SNMP_V3) && 
              strstr(laddr[0]->text(2).toLatin1().data(), DISC_SNMP_V3)))
        laddr[0]->setText(2,  laddr[0]->text(2) + "/" + agent_info[2]);
    }
    else
    {
        // Else add the new agent to the list, as is.
        QTreeWidgetItem *val = new QTreeWidgetItem(s->MainUI()->DiscoveryOutput,
                                                   agent_info);
        s->MainUI()->DiscoveryOutput->addTopLevelItem(val);
    }
}

void Discovery::StartStop(int isstart)
{
    if (isstart)
    {
        s->MainUI()->DiscoveryButton->setEnabled(false);
        s->MainUI()->DiscoveryAbortButton->setEnabled(true);
    }
    else
    {
        s->MainUI()->DiscoveryButton->setEnabled(true);
        s->MainUI()->DiscoveryAbortButton->setEnabled(false);
    }
}

void Discovery::DisplayProgress(int value)
{
    s->MainUI()->DiscoveryProgress->setValue(value);
}

void Discovery::Abort(void)
{
    dt->Abort();
}

void Discovery::ContextMenu ( const QPoint &pos )
{    
    QMenu menu(tr("Actions"), s->MainUI()->DiscoveryOutput);

    menu.addAction(addAgentAct);

    menu.exec(s->MainUI()->DiscoveryOutput->mapToGlobal(pos));
}

void Discovery::AddAgentToProfiles(void)
{
    const QList<QTreeWidgetItem *> item_list =
                             s->MainUI()->DiscoveryOutput->selectedItems();

    for (int i = 0; i < item_list.size(); i++)
    {
        // Column 1 is "address/port", filled from what the agent answered.
        // The 2.0 code copied it into a 52-byte stack buffer with strcpy and
        // strtok, so an agent answering with a long sysAddress overflowed the
        // stack (audit A1); a row without a "/" even handed strstr's NULL+1
        // to a QString constructor. One indexOf/mid pair keeps the exact
        // semantics -- address before the first slash, port everything after
        // it -- with no ceiling and no null arithmetic.
        const QString endpoint = item_list[i]->text(1);
        const int slash = endpoint.indexOf(QLatin1Char('/'));
        const QString address = (slash >= 0) ? endpoint.left(slash)
                                             : endpoint;
        const QString port = (slash >= 0) ? endpoint.mid(slash + 1)
                                          : QString();
        const QString protocols = item_list[i]->text(2);

        s->APManagerObj()->Add(item_list[i]->text(0).isEmpty()?
                               address:item_list[i]->text(0),
                               address,
                               port,
                               protocols.contains(QLatin1String(DISC_SNMP_V1)),
                               protocols.contains(QLatin1String(DISC_SNMP_V2C)),
                               protocols.contains(QLatin1String(DISC_SNMP_V3)),
                               s->MainUI()->DiscoveryAgentProfile->currentText());
    }
}


Discovery::~Discovery()
{
    // A scan in flight must be stopped and joined before its session object
    // is freed: deleting a running QThread is undefined, and the session
    // behind it is touched from run().
    if (dt->isRunning())
    {
        dt->Abort();
        dt->wait();
    }
    delete dt;
}

void Discovery::Discover(void)
{
    int num_transport = 0;

    // Everything the worker needs is read here, on the thread that owns the
    // widgets and the profile manager, and handed over as a value snapshot:
    // run() must not reach into either from the worker thread (audit A4).
    DiscoveryScan scan;

    scan.use_v1  = s->MainUI()->DiscoveryV1->isChecked();
    scan.use_v2c = s->MainUI()->DiscoveryV2c->isChecked();
    scan.use_v3  = s->MainUI()->DiscoveryV3->isChecked();
    scan.use_v3_probe = s->MainUI()->DiscoverySNMPv3Probe->isChecked();
    scan.ipv4_enabled = s->PreferencesObj()->GetEnableIPv4();
    scan.ipv6_enabled = s->PreferencesObj()->GetEnableIPv6();
    scan.wait_time = s->MainUI()->DiscoveryWaitTime->value();
    scan.local_broadcast = s->MainUI()->DiscoveryLocal->isChecked();
    scan.from_address = s->MainUI()->DiscoveryFrom->text();

    if (!scan.use_v1 && !scan.use_v2c && !scan.use_v3)
        return;

    // The profile lookup used to happen inside run(), on the worker.
    AgentProfile *ap = s->APManagerObj()->GetAgentProfile(
        s->MainUI()->DiscoveryAgentProfile->currentText());

    if (!ap)
    {
        QMessageBox::critical(nullptr,
                              tr("Agent profile"),
                              tr("Select a valid agent profile before "
                                 "starting a discovery"),
                              QMessageBox::Ok);
        return;
    }

    scan.port = ap->GetPort();
    scan.read_comm = ap->GetReadComm();
    scan.sec_name = ap->GetSecName();
    scan.sec_level = ap->GetSecLevel();
    scan.context_name = ap->GetContextName();
    scan.context_engine_id = ap->GetContextEngineID();

    s->MainUI()->DiscoveryProgress->reset();
    s->MainUI()->DiscoveryOutput->clear();

    if (scan.local_broadcast)
    {
        if (scan.ipv4_enabled) num_transport++;
        if (scan.ipv6_enabled) num_transport++;
        scan.num_addresses = 1;
    }
    else
    {
        IpAddress addr_from(scan.from_address.toLatin1().data());
        IpAddress addr_to(s->MainUI()->DiscoveryTo->text().toLatin1().data());

        // From must be a valid IP address
        if (!addr_from.valid() || (addr_from[0] == 0))
        {
            QMessageBox::critical(nullptr,
                                  tr("\"From\" address"),
                                  tr("Invalid Address: %1")
                                    .arg(s->MainUI()->DiscoveryFrom->text()),
                                  QMessageBox::Ok);
            return;
        }

        // To must be a valid IP address
        if (!addr_to.valid() || (addr_to[0] == 0))
        {
            QMessageBox::critical(nullptr,
                                  tr("\"To\" address"),
                                  tr("Invalid Address: %1")
                                    .arg(s->MainUI()->DiscoveryTo->text()),
                                  QMessageBox::Ok);
            return;
        }

        Address::version_type vfrom = addr_from.get_ip_version();
        Address::version_type vto = addr_to.get_ip_version();

        // IP versions must match
        if (vfrom != vto) 
        {
            QMessageBox::critical(nullptr,
                                  tr("IP version mismatch"),
                                  tr("IP address version mismatch: %1 -> %2")
                                    .arg(vfrom==Address::version_ipv4?"IPv4":"IPv6")
                                    .arg(vto==Address::version_ipv4?"IPv4":"IPv6"),
                                  QMessageBox::Ok);
            return;
        }

        // Do checks based on IP version and compute the number of addresses
        if (vfrom == Address::version_ipv4)
        {
            unsigned int from = 0, to = 0;

            if (scan.ipv4_enabled == false)
            {
                QMessageBox::critical(nullptr,
                                      tr("IP transport"),
                                      tr("IPv4 address specified but transport is "
                                         "unavailable (see Options menu->Preferences->Transport)"),
                                      QMessageBox::Ok);
                return;
            }

            IPV4_FROM_UCHAR(addr_from, from);
            IPV4_FROM_UCHAR(addr_to, to);

            if (from <= to)
                scan.num_addresses = to - from + 1;
            else
            {
                QMessageBox::critical(nullptr,
                                      tr("Invalid address range"),
                                      tr("'To address' must be greater than 'From address'"),
                                      QMessageBox::Ok);
                return;
            }
        }
        else
        if (vfrom == Address::version_ipv6)
        {
            unsigned long long lofrom = 0, hifrom = 0, loto = 0, hito = 0;

            if (scan.ipv6_enabled == false)
            {
                QMessageBox::critical(nullptr,
                                      tr("IP transport"),
                                      tr("IPv6 address specified but transport is "
                                         "unavailable (see Options menu->Preferences->Transport)"),
                                      QMessageBox::Ok);
                return;
            }

            IPV6_FROM_UCHAR(addr_from, hifrom, lofrom);
            IPV6_FROM_UCHAR(addr_to, hito, loto);

            if (((hito - hifrom) == 0) && (lofrom <= loto))
                scan.num_addresses = loto - lofrom + 1;
            else if (((hito - hifrom) == 1) && (lofrom > loto))
                scan.num_addresses = ~lofrom + loto + 1;
            else
            {
                QMessageBox::critical(nullptr,
                                      tr("Invalid address range"),
                                      tr("'To address' must be greater than 'From"
                                         " address' with a range no larger than 2^64 addresses"),
                                      QMessageBox::Ok);
                return;
            }
        }
        else
        {
            QMessageBox::critical(nullptr,
                                  tr("Transport"),
                                  tr("Unsupported transport type"),
                                  QMessageBox::Ok);
            return;
        }

        num_transport = 1;
    }

    // Progress ticks arrive once per second of the wait phase, for every
    // enabled protocol on every enabled transport: the range counts those
    // protocol passes, not the number of addresses probed.
    const int num_proto = (scan.use_v1?1:0)+(scan.use_v2c?1:0)+(scan.use_v3?1:0);

    s->MainUI()->DiscoveryProgress->setRange(0, 
        num_transport*num_proto*scan.wait_time);

    dt->SetScan(scan);
    dt->start();
}

