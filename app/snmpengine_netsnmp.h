// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPENGINE_NETSNMP_H
#define SNMPENGINE_NETSNMP_H

#include "snmpengine.h"
#include "netsnmptrapreceive.h"

#include <QMap>

#include <memory>

struct snmp_pdu;
struct snmp_session;

namespace SnmpB {

/* Adapter #2: the net-snmp wire layer behind the SnmpEngine contract
 * (ADR 0010 stage 5). One open session per bound target
 * (snmp_open/snmp_synch_response for the blocking path, snmp_send and
 * the pump-delivered callback for the async one); the listener side
 * delegates to the stage-3 receiver. Widget-free and unit-tested; the
 * golden-walk parity test drives both adapters against the same agent
 * and compares. */
class NetSnmpEngine final : public QObject, public SnmpEngine
{
    Q_OBJECT

public:
    explicit NetSnmpEngine(QObject *parent = nullptr);
    ~NetSnmpEngine() override;

    void Pump() override;
    void RearmPump() override;
    bool EnsureTlsMappings(const TlsSettings &settings, int timeout,
                           QString *error) override;
    void ResetTlsMappings() override;

    /* The engine's own wake-up: the app drives nothing per-engine, so
     * the timer inside pumps this session's socket (the sess-opened
     * sessions are not in the library's global select set) and runs
     * the request deadlines. The receiver's listeners pump themselves
     * through the library's global set. */
    QTimer pump_;
    void SuspendDeadline() override;
    bool ShuttingDown() const override;

    bool Open(const EngineTarget &target, QString *error) override;
    void Close() override;
    EngineStatus SendBlocking(const EnginePdu &request,
                              EnginePdu *response,
                              QString *statusText) override;
    bool SendAsync(const EnginePdu &request, ResponseFn callback,
                   void *cbdata, QString *error) override;
    QString TargetLabel() const override;

    bool Listen(const QStringList &specs,
                const QVector<EngineUsmUser> &users, TrapFn callback,
                void *cbdata, QString *error) override;
    void Unlisten() override;
    bool IsListening() const override;
    QString ListenerDescribe() const override;
    bool ReplyInform(const EnginePdu &reply, const QString &address,
                     unsigned short port, QString *error) override;

    bool LocalEngineId(const QByteArray &engineId, unsigned int boots,
                       QString *error) override;
    unsigned int BootCounterLoad(const QString &path,
                                 const QByteArray &engineId,
                                 QString *error) override;
    bool BootCounterSave(const QString &path, const QByteArray &engineId,
                         unsigned int boots, QString *error) override;
    bool SeedUsers(const QString &path, QString *error) override;

private:
    /* The session's callback: one delivery per outstanding request -
     * response, timeout, or the shutdown storm. The per-request
     * contexts live in the map (net-snmp's callback magic is
     * session-level). */
    static int SessionCallback(int op, struct snmp_session *session,
                               int reqid, struct snmp_pdu *pdu,
                               void *magic);

    void CloseSession(EngineEvent pending_event = EngineEvent::Failure);

    EngineTarget bound_;
    bool has_target_ = false;
    bool shutting_down_ = false;
    bool deadlines_suspended_ = false;
    bool connection_lost_ = false;   // the stream peer closed (DISCONNECT)
    void *session_ = nullptr;   // the open target session (the sess API)
    QVector<EngineUsmUser> users_;   // the request side reads these

    /* The outstanding async requests: the caller's callback and context
     * keyed by request id. */
    struct Pending
    {
        ResponseFn fn;
        void *cbdata = nullptr;
    };
    QMap<int, Pending> pending_;

    /* The listener side (stages 3a/3b), owned. */
    std::unique_ptr<NetSnmpTrapReceiver> receiver_;
};

}  // namespace SnmpB

#endif  // SNMPENGINE_NETSNMP_H
