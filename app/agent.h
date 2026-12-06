// SPDX-FileCopyrightText: 2004-2011 Martin Jolicoeur
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef AGENT_H
#define AGENT_H

#include <memory>
#include <vector>

#include <QTimer>

#include "snmpb.h"
#include "mibview.h"
#include "mibmodule.h"
#include "mibbackend.h"
#include "valueformatter.h"
#include "querymodels.h"
#include "trap.h"
#include "mibselection.h"
#include "agentprofile.h"
#include "varbindsdialog.h"
#include "snmp_pp/snmp_pp.h"
#include "trapreceiver.h"
#include "tlssupport.h"
#include "snmpsession.h"
#include "snmpengine_snmpplusplus.h"

class QSocketNotifier;
// One in-flight operation's own state (roadmap 12.4 step 3). The async
// callbacks used to read and write shared Agent members -- the operation
// OID, the request/object counters, the walk seed -- and the walk
// continuation re-read the profile combo box mid-walk; both made a
// running operation a slave of whatever the UI happened to be doing.
// A context is filled once, when the operation starts, and travels with
// the request as the snmp++ callback data. The Agent owns the heap
// objects in one list: an entry lives until its own callback ends the
// operation. That includes the SESSION_DESTROYED storm inside ~Agent:
// the list is still alive while ~Agent deletes the session, and the
// callbacks return early on `shutting_down` before touching anything.
struct OperationContext
{
    Agent *agent;   // the operation's owner; valid while the list holds this

    int iswalk = 0;  // 1: walk continuation -- scope check, seeding, summary
    Oid root;        // what the operation asked for (the walk's subtree root)
    int timeout = 1; // the budget, for the timeout wording
    int retries = 0;
    int nonrepeaters = 0;      // walk start and continuation
    int maxrepetitions = 10;
    // Loading policy in force before a walk started (see Agent::WalkFrom),
    // restored when the walk ends; non-walk operations restore Default.
    MibModule::AutomaticLoadingPolicy policy =
        MibModule::AutomaticLoadingPolicy::Default;
    int requests = 0;
    int objects = 0;
    // Who frees the context. An async operation's callback ends it
    // (EndOperation at the cleanup label); a synchronous caller that
    // renders pages through the callback in a loop -- the TCP/TLS walk --
    // keeps the context, reads the counters after each page and frees it
    // itself.
    bool own = true;
    Oid walk_last_oid;      // continuation seed bookkeeping
    bool walk_last_valid = false;

    explicit OperationContext(Agent *a) : agent(a) {}
};

// The table view's staged walk (12.4 step 4c). The context carries the
// whole machine between callbacks: which round is due, the column scope
// the locator chose, the row under assembly. Columns are stored as
// strings, not node pointers -- a MIB reload mid-walk must not leave the
// machine holding MibNodeInfo pointers across event-loop turns.
struct TableWalkContext : OperationContext
{
    enum class State { Locator, Row, Cells, Cell };
    State state = State::Locator;

    Oid row_entry;             // the row-entry OID the locator seeds on
    Oid scope;                 // row_entry plus the column the locator found
    Oid row_seed;              // strict-advance guard for the locator rounds
    QString instance;          // the row under assembly's instance suffix

    QStringList column_oids;
    int version = version2c;   // v1 fails a whole row PDU on one bad column
    QStringList row_oids;      // the row GET's per-column request OIDs
    QStringList cells;         // the row under assembly
    QStringList raws;
    int cell_i = 0;            // v1 per-cell fallback position
    int rows = 0;
    QString stop_reason;       // empty: the walk ended normally

    explicit TableWalkContext(Agent *a) : OperationContext(a) {}
};



class Agent: public QObject
{
    Q_OBJECT
    
public:
    Agent(Snmpb *snmpb);
    ~Agent();
    bool GetStartupResult(QString &Err);
    void StartTrapTimer();
    void Init();
    void AsyncCallback(int reason, Pdu &pdu,
                       SnmpTarget &target, OperationContext *ctx);
    // The engine-delivered events land here: the reply already
    // converted into the neutral shape, the failure wording the engine
    // chose in `detail` (stage 1b-ii-2). Returns true when a walk must
    // issue its next page; the snmp++ caller reissues, the engine path
    // never continues.
    bool AsyncCallbackEngine(SnmpB::EngineEvent event,
                             const SnmpB::EnginePdu &pdu,
                             const QString &detail, OperationContext *ctx);
    // The SET renderer, neutral form (stage 1b-ii-3): the same loop and
    // wording as AsyncCallbackSet, for replies delivered through the
    // engine seam.
    void AsyncCallbackSetEngine(SnmpB::EngineEvent event,
                                const SnmpB::EnginePdu &pdu,
                                const QString &detail,
                                OperationContext *ctx);
    // The shared tail of a finished operation: the context dies (unless
    // the caller owns it), the pump re-derives, the loading policy goes
    // back.
    void CleanupOperation(OperationContext *ctx);
    // The engine-delivered events land here (stage 1b-ii-3): the
    // neutral body runs, and a walk that must continue issues its next
    // page through the seam.
    void EngineResponseDelivered(SnmpB::EngineEvent event,
                                 const SnmpB::EnginePdu &pdu,
                                 const QString &detail, void *cbdata);
    // The walk's next page: the seed the neutral body stored, the page
    // budget the context captured.
    void ContinueWalk(OperationContext *ctx);
    // The table view's staged walk (see TableWalkContext): one callback
    // per round, the state machine in the context. The rounds ride the
    // engine seam (stage 1b-ii-3b); the replies arrive as the neutral
    // PDU.
    void AsyncCallbackTableEngine(SnmpB::EngineEvent event,
                                  const SnmpB::EnginePdu &pdu,
                                  const QString &detail,
                                  TableWalkContext *ctx);
    // One table-walk round sent through the seam; false ends the walk.
    bool ContinueTable(TableWalkContext *ctx,
                       const SnmpB::EnginePdu &request,
                       const char *request_name);
    // The failure wording the results view uses (GateResponse), for the
    // table view's status line: a timeout names the budget and the agent,
    // a transport failure is named as a transport failure.
    QString TableFailureText(int reason, SnmpTarget &target,
                             const TableWalkContext *ctx);
    // The neutral form, for rounds delivered through the engine seam:
    // the same wording, keyed on the delivery event, the engine's
    // wording in `detail`, the peer label from the bound target.
    QString TableFailureTextEngine(SnmpB::EngineEvent event,
                                   const QString &detail,
                                   const TableWalkContext *ctx);
    // fd is the socket the notification arrived on, so an INFORM is answered
    // from the same address the sender expects (see TrapReceiver).
    void AsyncCallbackTrap(int reason, Pdu &pdu, SnmpTarget &target,
                           SnmpSocket fd);
    // Answers an INFORM from the socket it arrived on -- including the
    // INFORMs that arrive before the trap window exists; the sender's
    // retransmission timers cannot tell (RFC 3417).
    int AnswerInform(SnmpSocket fd, Pdu &pdu, SnmpTarget &target);
    void AsyncCallbackSet(int reason, Pdu &pdu, SnmpTarget &target,
                          OperationContext *ctx);

    // Re-opens the notification sockets, e.g. after the trap port changed.
    void RestartTrapReceiver();
    // Opens or closes them (Tools -> Trap Receiver). Closing releases the port
    // without quitting, so another tool can take it.
    void SetTrapReceiverEnabled(bool enabled);
    bool IsTrapReceiverEnabled() const;
    // "udp:162, udp6:162", or the reason reception is off.
    QString GetTrapReceiverStatus() const;
    
    // The full rendering: pretty text plus the exact scalar, units and
    // a detail block for the inspector.
    static ValueFormatting::View GetValueView(const MibNodeInfo *node,
                                              Vb *vb);
    static QString GetPrintableValue(const MibNodeInfo *node, Vb *vb);

    // One synchronous GET for a single value (the watch list): the current
    // agent profile and protocol, the same Setup() every operation uses. On
    // success `view` carries the same rendering the result table would show
    // and the answer is Answered; on failure the answer names the class of
    // failure and `error` is a cause-first sentence for the row's status
    // cell. The classes matter to the caller: a dead agent fails every
    // remaining request the same way, while an agent refusal is per-object.
    enum class SingleResult { Answered, AgentRefused, RequestFailed };
    SingleResult GetSingleValue(const QString &oid,
                                ValueFormatting::View *view, QString *error);

    // The same single GET against a *named* agent profile, for the polls:
    // an autonomous monitor must ask its own agents regardless of what the
    // Remote SNMP Agent box currently shows, and a timer-driven caller
    // cannot be shown dialogs, so every failure is a cause-first sentence.
    // The protocol comes from what the profile itself supports.
    SingleResult GetSingleValueForProfile(const QString &profile,
                                          const QString &oid,
                                          ValueFormatting::View *view,
                                          QString *error);
    void ConfigTargetFromSettings(snmp_version v,
                                  SnmpTarget *t, AgentProfile *ap);
    Oid ConfigPduFromSettings(snmp_version v, const QString& oid,
                              Pdu *p, AgentProfile *ap,
                              const QVector<Vb> *vbs = nullptr);
    
    inline USM *GetUSMObj() { return session->GetUSMObj(); }

    int SelectTableInstance(const QString& oid, QString& outinstance);

    static const MibNodeInfo *GetNodeFromOid(Oid &oid);

protected:
    // One request's owning handle. snmp++ types are not QObjects, so the
    // holder is std::unique_ptr -- no deleteLater, no parent -- and every
    // return between Setup() and the end of the caller frees both objects
    // by construction instead of a manual delete at each exit.
    struct Request
    {
        std::unique_ptr<SnmpTarget> target;
        std::unique_ptr<Pdu>        pdu;

        // The OID the request addresses: the walk's subtree root, the GET's
        // instance, the teaching rows' reference point. Owned by the request
        // (roadmap 12.4 step 2) and copied into the operation's context
        // when the operation starts (step 3).
        Oid oid;

        // The budget the profile gave this request, recorded where the
        // profile is at hand; GateResponse reads the Agent mirrors.
        int timeout = 1;
        int retries = 0;
    };

    int Setup(const QString& oid, Request *req,
              const QVector<Vb> *vbs = nullptr);

    // The UI-free core of Setup(): one explicit profile, one protocol
    // version, one OID; every failure lands in `error` as a cause-first
    // sentence with no dialogs. Setup() wraps it with the current UI
    // selection and a modal report; the polls call it directly.
    // The varbind list arrives as a parameter (12.4 step 2): the setup
    // reads no Agent state beyond the profile it is told to use. On
    // failure `req` is left untouched, both pointers null.
    bool SetupForProfile(AgentProfile *ap, int proto, const QString &oid,
                         const QVector<Vb> *vbs, Request *req,
                         QString *error);

    // The single-GET path's setup, split like Setup/SetupForProfile: the
    // Ui form derives the current profile and protocol and keeps the
    // modal report the interactive paths expect; the core validates,
    // maps the profile onto the engine-neutral target and binds the
    // engine (stage 1b-ii-1). No dialogs in the core, because the caller
    // may be a timer driven poll.
    bool SetupSingleUi(const QString &oid, SnmpB::EngineTarget *target,
                       QString *error);
    bool SetupSingle(AgentProfile *ap, int proto, const QString &oid,
                     SnmpB::EngineTarget *target, QString *error);

    // The send/classify/render half shared by both single-GET paths,
    // carried by the engine's blocking round trip (stage 1b-ii-1). The
    // target is the bound one from SetupSingle.
    SingleResult SingleGet(const SnmpB::EngineTarget &target,
                           const QString &oid,
                           ValueFormatting::View *view, QString *error);
    // Chooses the stream mapping's connect bound for this target, if the
    // profile uses TCP or TLS. A no-op for UDP and for an unpatched snmp++.
    void ConfigureTransport(AgentProfile *ap, const Address &target);

    // Installs TLSTM mappings for the profile's certificate material, once
    // per settings change. False means @p error says what to fix. The
    // implementation lives on the engine (stage 1b-ii-1); this wrapper
    // keeps the legacy request paths' call shape.
    bool ConfigureTls(AgentProfile *ap, QString *error);

    // Snmp::error_msg() plus the TLS transport's own reason when there is one.
    QString ErrorText(int status) const;
    // A stream transport that failed is dead forever in snmp++; called at
    // every send/response failure site so the next request can reconnect.
    void NoteTransportFailure(int status);

    // A send that snmp++ refused: the transport note, then the status line
    // of the query results. @p request is the request noun ("GET",
    // "next GETBULK"); @p status the snmp++ error code.
    void ReportSendFailure(QueryResultModel *results, const char *request,
                           int status);
    // The form for refusals that arrive as wording (the engine's send
    // failures), not as a status code.
    void ReportSendFailure(QueryResultModel *results, const char *request,
                           const QString &detail);
    // The dead-mapping reset keyed on the neutral delivery event (the
    // same guard and effect as NoteTransportFailure).
    void NoteTransportFailureEvent(SnmpB::EngineEvent event);

    // The four query operations. Their engine method, async callback and
    // response renderer differ per op; everything else in the send path is
    // one shared shape (SendRequest).
    enum class SnmpOp { Get, GetNext, GetBulk, Set };
    void SendRequest(const QString &oid, const QVector<Vb> *vbs, SnmpOp op);
    // The legacy send body: the TLS/TSM blocking render and SET, until
    // their slices move them behind the interface (stage 1b-ii-3).
    void SendRequestLegacy(const QString &oid, const QVector<Vb> *vbs,
                           SnmpOp op);

    // The snmp++ call of one query operation. The blocking overloads serve
    // the TLS/TSM path, the callback-carrying overloads the async path whose
    // responses arrive through the pump.
    int SendBlocking(Request &req, SnmpOp op);

    // The noun ReportSendFailure names in the status line ("GET", "GETBULK").
    const char *RequestNoun(SnmpOp op) const;

    // The last reason TLSTM recorded (handshake, certificate, socket).
    QString TlsLastError() const;

    // TLS/TSM requests run through the blocking engine calls for now. The
    // asynchronous v3 path correlates the response by a msgID that net-snmp's
    // TSM responses do not carry; see tests/tools/tls-probe. The app still
    // renders the reply through the same callback code.
    bool TlsProfileSelected() const;
    void WalkTls(const QString &oid);

    // True when @p oid names one object with nothing below it: an instance of
    // a scalar, or one cell of a table (a column with an index). GETNEXT
    // leaves such a subtree immediately, so a walk would show an empty table.
    // The walk paths answer with a GET instead and say why.
    bool WalkIsSingleObject(const QString &oid);

    // TSM has no engine-ID discovery of its own. When the profile does not
    // carry a context engine ID, ask the agent for snmpEngineID.0 once and
    // put the answer on the PDU. Cached per address:port.
    bool EnsureTlsContext(AgentProfile *ap, const Address &target, Pdu *pdu,
                          QString *error);
    bool DiscoverTlsEngineId(AgentProfile *ap, const Address &target,
                             QByteArray *engineId, QString *error);

private:

    // Renders one response varbind into a row of the results table.
    QueryResultEntry MakeResultEntry(Vb &vb, const QString &errorText);
    // The neutral form, for replies delivered through the engine seam;
    // the snmp++ form converts and delegates.
    QueryResultEntry MakeResultEntry(const SnmpB::EngineVb &vb,
                                     const QString &errorText);

    // A v3 REPORT is not an answer: when authentication, privacy or the time
    // window fails, snmp++ returns SNMP_CLASS_SUCCESS with the agent's
    // usmStats* counter as the only varbind. Returns true (after setting the
    // rejection status) if @p pdu is one, so both query paths behave alike.
    bool RejectReportPdu(Pdu &pdu, QueryResultModel *results);

    // The prologue AsyncCallback and AsyncCallbackSet share: both must first
    // classify the callback reason, reject a REPORT PDU (an agent's error
    // report, not an answer) and read the agent's error status before any
    // varbind is touched. Proceed keeps going; Cleanup (the status line is
    // already set) and End (a walk that legitimately left the subtree) are
    // the caller's exits.
    struct ResponseGate
    {
        enum Exit { Proceed, Cleanup, End };

        Exit exit = Proceed;
        int start_index = 0; // first varbind to take from the Pdu
        int pdu_error = 0;   // the agent's error status, 0 when none
        int pdu_index = 0;   // 1-based varbind the error status refers to
    };
    ResponseGate GateResponse(Pdu &pdu, QueryResultModel *results, int reason,
                              int iswalk, SnmpTarget &target,
                              const OperationContext &ctx);
    // The neutral form, for replies delivered through the engine seam
    // (stage 1b-ii-2).
    ResponseGate GateResponseEngine(SnmpB::EngineEvent event,
                                    const SnmpB::EnginePdu &pdu,
                                    const QString &detail,
                                    QueryResultModel *results,
                                    const OperationContext &ctx);

    // The sentence RejectReportPdu puts in the status line, for the paths that
    // have no QueryResultModel (the table view has its own model).
    QString ReportReason(Pdu &pdu) const;

    // True when a blocking-call status plus its PDU is a real agent answer.
    // A REPORT PDU is v3 engine/USM signalling, not an answer (snmp++
    // returns SNMP_CLASS_SUCCESS for an unhandled REPORT, see uxsnmp.cpp
    // "maxloops == 0"), and a status above the PDU error-status range is
    // an snmp++ MP/USM code (1400+) from a request that never got a
    // response PDU. Everything else -- 0, or 1..18 as the PDU's
    // error-status -- is an answer.
    static bool Answered(int status, const Pdu &pdu);

    // Opens the notification sockets from the current preferences. Returns
    // false and fills error if one of them cannot be bound.
    bool StartTrapReceiver(QString *error);
    void AddRejectedTrap(int status, const UdpAddress &from);

    static void TrapNotificationCallback(void *context, SnmpSocket fd,
                                         Pdu &pdu, SnmpTarget &target);
    static void TrapRejectCallback(void *context, int status,
                                   const UdpAddress &from);

public slots:
    void WalkFrom(const QString& oid);
    void Get(const QString& oid);
    void GetNext(const QString& oid);
    void GetBulk(const QString& oid);
    // Multi-varbind operations: the list comes from the varbinds dialog
    // (12.4 step 4); the request carries it, the Agent holds no copy.
    void Get(const QVector<Vb> &vbs);
    void GetNext(const QVector<Vb> &vbs);
    void GetBulk(const QVector<Vb> &vbs);
    void Set(const QVector<Vb> &vbs);
    void GetFrom(const QString& oid, int op);
    void GetFromPromptInstance(const QString& oid, int op);
    void GetFromSelectInstance(const QString& oid, int op);

    // One-argument forms of GetFrom(), so a widget that only knows "read this
    // OID" can be connected straight to the operation it means.
    void GetOid(const QString& oid) { GetFrom(oid, 0); }
    void GetNextOid(const QString& oid) { GetFrom(oid, 1); }
    void GetBulkOid(const QString& oid) { GetFrom(oid, 2); }
    void SetFrom(const QString& oid);
    // SET with the value editor prefilled. Used by the result row inspector:
    // the value on screen is the one the user is about to change.
    void SetFromValue(const QString& oid, int syntax, const QString& value);
    void Stop();
    void TableViewFrom(const QString& oid);
    // The varbinds dialog is owned here; the MIB tree and the Tools menu
    // reach it through these forwarders (12.4 step 4).
    void Varbinds();
    void VarbindsFrom(const QString& oid);
    void GetTypedTableInstance();
    void StopTimer();

protected slots:
    void ShowAgentSettings();
    void SelectAgentProfile(QString *prefprofile = nullptr, int prefproto = -1);
    void SelectAgentProto();
    void AgentProfileListChange();

signals:
    void StartWalk(bool);
    // The receiver was started, stopped, or failed to start. The menu action
    // and the trap panel heading follow this, so they cannot disagree with the
    // sockets that are actually open.
    void TrapReceiverChanged();

private:
    Snmpb *s;
    bool start_result;
    QString start_err;
 
    SnmpSession *session;
    // The engine behind the session (ADR 0010 stage 1): the pump and
    // lifecycle route through the interface, the wire pieces through
    // the transitional accessors until slices 1b-1d move them.
    SnmpB::SnmpPlusPlusEngine *engine = nullptr;

    // The snmp++ session behind the owning SnmpSession: the request
    // paths configure and call through it in place.
    inline SnmpbSession *Sess() const { return session->Sess(); }

    // The TLS mapping state lives on the engine (stage 1b-ii-1); the
    // RFC 5343 discovery cache stays here for the legacy request paths
    // until 1b-ii-2 moves them behind the interface.
    QHash<QString, QByteArray> tls_engine_ids;

    // Object descriptions already built for the current MIB set, keyed by the
    // object OID. A table walk asks for the same column once per row; the
    // DESCRIPTION and SYNTAX clauses are then shared by implicit sharing
    // instead of copied per entry. Cleared when the compiler's module set
    // changes (ModulesChanged), because a reload can change every answer.
    QHash<QString, MibObjectDetails> object_details;

    // Trap panel state (the receiver itself lives in SnmpSession).
    QString trap_error;
    unsigned int trapcount;
    // The in-flight operations. Each entry is owned here and freed by its
    // own callback (see OperationContext); a new operation appends, it
    // never resets what an older one still owns.
    std::vector<std::unique_ptr<OperationContext>> ops;
    OperationContext *NewOperation(const Request &req, int iswalk = 0);
    void EndOperation(OperationContext *ctx);
    TableWalkContext *NewTableOperation(const Request &req);

    QLineEdit *le;
    QString tinstresult;
 
    bool stop;

    // The varbinds dialog (12.4 step 4): the UI's multi-varbind list.
    // The MIB tree and the Tools menu reach it through the forwarders
    // above; the operations take its list as a parameter.
    VarbindsDialog *varbinds;
};

#endif /* AGENT_H */
