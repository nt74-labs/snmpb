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
#include "agentprofile.h"
#include "varbindsdialog.h"
#include "tlssupport.h"
#include "devicesnapshot.h"

#include <QMap>

class QSocketNotifier;
// One in-flight operation's own state. The async
// callbacks used to read and write shared Agent members -- the operation
// OID, the request/object counters, the walk seed -- and the walk
// continuation re-read the profile combo box mid-walk; both made a
// running operation a slave of whatever the UI happened to be doing.
// A context is filled once, when the operation starts, and travels with
// the request as the engine's callback data. The Agent owns the heap
// objects in one list: an entry lives until its own callback ends the
// operation. That includes the SESSION_DESTROYED storm inside ~Agent:
// the list is still alive while ~Agent deletes the session, and the
// callbacks return early on `shutting_down` before touching anything.
struct OperationContext
{
    Agent *agent;   // the operation's owner; valid while the list holds this

    int iswalk = 0;  // 1: walk continuation -- scope check, seeding, summary
    QString root;    // what the operation asked for (the walk's subtree root)
    int timeout = 1; // the budget, for the timeout wording
    int retries = 0;
    int nonrepeaters = 0;      // walk start and continuation
    int maxrepetitions = 10;
    // A v1 profile has no GETBULK PDU: its walk steps GETNEXT instead
    // (the GUI walk pages GETBULK on v2c/v3).
    bool walkv1 = false;
    // Loading policy in force before a walk started (see Agent::WalkFrom),
    // restored when the walk ends; non-walk operations restore Default.
    MibModule::AutomaticLoadingPolicy policy =
        MibModule::AutomaticLoadingPolicy::Default;
    int requests = 0;
    int objects = 0;
    int totalRequests = 0;   // completed group members, for the summary
    int totalObjects = 0;
    int scoped = 0;        // 1: results-replace suppressed - a row refresh
                           // that patches the current run instead of a
                           // beginRun() clearing it (see RefreshOid)
    // Progress readout: when the operation last refreshed the status line, in
    // milliseconds since the epoch (0 before the first page). See
    // Agent::WalkProgressText.
    qint64 progress_ms = 0;
    // When the operation's first page arrived (0 until then), so the readout
    // can turn objects into a rate.
    qint64 started_ms = 0;
    // Who frees the context. An async operation's callback ends it
    // (EndOperation at the cleanup label); a synchronous caller that
    // renders pages through the callback in a loop -- the TCP/TLS walk --
    // keeps the context, reads the counters after each page and frees it
    // itself.
    bool own = true;
    QString walk_last_oid;  // continuation seed bookkeeping
    bool walk_last_valid = false;

    // Address group state: one profile may carry several comma-separated
    // addresses. The root operation cycles through them using groupTemplate
    // (the first target's transport/TLS/USM settings) and groupRequest.
    QStringList groupTargets;
    int groupIndex = 0;
    QString groupAgent;
    QString groupPort;
    SnmpB::EngineTarget groupTemplate;
    SnmpB::EnginePdu groupRequest;
    bool groupIsWalk = false;
    bool groupIsSet = false;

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

    QString row_entry;         // the row-entry OID the locator seeds on
    QString scope;             // row_entry plus the column the locator found
    QString row_seed;          // strict-advance guard for the locator rounds
    QString instance;          // the row under assembly's instance suffix

    QStringList column_oids;
    int version = 2;           // the proto ints (1/2/3); v1 fails a
                              // whole row PDU on one bad column
    QStringList row_oids;      // the row GET's per-column request OIDs
    QStringList cells;         // the row under assembly
    QStringList raws;
    QStringList cell_oids;
    QVector<int> cell_syntaxes;
    QVector<QByteArray> cell_raw;
    int cell_i = 0;            // v1 per-cell fallback position
    int rows = 0;
    QString stop_reason;       // empty: the walk ended normally

    explicit TableWalkContext(Agent *a) : OperationContext(a) {}
};

struct SnapshotContext : OperationContext
{
    QStringList roots;
    int rootIndex = 0;
    QString current;
    bool failed = false;
    QString error;
    QMap<QString, DeviceSnapshot::Entry> objects;
    DeviceSnapshot::Snapshot snapshot;

    explicit SnapshotContext(Agent *a) : OperationContext(a) {}
};



class Agent: public QObject
{
    Q_OBJECT
    
public:
    Agent(Snmpb *snmpb);
    ~Agent();
    // The seam engine (ADR 0010): the boot counter and the USM file
    // are its contract surface; the simulator's v3 sender reads the
    // app's engine identity bookkeeping through it.
    SnmpB::SnmpEngine *GetEngine() const { return engine; }
    bool GetStartupResult(QString &Err);
    void StartTrapTimer();
    void Init();
    // The persisted trap log keeps its sequence numbers across restarts.
    void EnsureTrapCount(unsigned int next);
    // Collects the curated standard groups (or the caller's roots) into a
    // JSON-ready snapshot. Runs asynchronously on the engine; SnapshotFinished
    // reports the result. Returns false when another operation is already
    // running or the profile cannot be used.
    bool TakeSnapshot(const QStringList &roots = QStringList());
    const DeviceSnapshot::Snapshot &LastSnapshot() const { return lastSnapshot_; }
    QString LastSnapshotError() const { return lastSnapshotError_; }
    // The engine-delivered events land here: the reply already
    // converted into the neutral shape, the failure wording the engine
    // chose in `detail` (stage 1b-ii-2). Returns true when a walk must
    // issue its next page; never on the engine path, which never continues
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
    // One line for a running walk or table walk: how much has arrived, how
    // fast, for how long, and how to stop. Empty when it is too soon to
    // refresh (the caller then leaves the status line alone). A subtree's size
    // is unknowable in advance -- a GETBULK page announces nothing -- so this
    // counts what came back instead of inventing a percentage.
    QString WalkProgressText(OperationContext *ctx, const QString &verb,
                             const QString &noun, qint64 done);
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
    // The neutral form, for rounds delivered through the engine seam:
    // the same wording, keyed on the delivery event, the engine's
    // wording in `detail`, the peer label from the bound target.
    QString TableFailureTextEngine(SnmpB::EngineEvent event,
                                   const QString &detail,
                                   const TableWalkContext *ctx);
    // The engine delivered a notification (or a rejected message): the
    // decode happened in the adapter, this renders the log row and
    // answers INFORMs (RFC 3417), window or not.
    void TrapDelivered(const SnmpB::EngineNotification &note);
    // Answers an INFORM with the RFC 3417 echo and the inform's request
    // id, on the socket it arrived on.
    bool AnswerInform(const SnmpB::EngineNotification &note,
                      QString *error);

    // Re-opens the notification sockets, e.g. after the trap port changed.
    void RestartTrapReceiver();
    // Persists and applies the user's choice (Tools -> Listen for Traps).
    // Closing releases the port without quitting, so another tool can take it.
    void SetTrapReceiverEnabled(bool enabled);
    // IsTrapReceiverEnabled is the persisted user intent (the menu checkmark);
    // IsTrapReceiverListening is the actual socket state after the last attempt.
    bool IsTrapReceiverEnabled() const;
    bool IsTrapReceiverListening() const;
    // Closes the sockets for a process handoff without changing the persisted
    // intent or the trap status; used before a language-switch restart.
    void ReleaseTrapReceiverForRestart();
    // "udp:162, udp6:162", or the reason reception is off.
    QString GetTrapReceiverStatus() const;

    // True when the current profile is a TLS/TSM one: the failure paths
    // say "the TLS connection" instead of a generic transport error.
    bool TlsProfileSelected() const;
    
    // The full rendering: pretty text plus the exact scalar, units and
    // a detail block for the inspector.
    static QString GetPrintableValue(const MibNodeInfo *node,
                                     const SnmpB::EngineVb *vb);

    // One synchronous GET for a single value (the watch list): the current
    // agent profile and protocol, the same Setup() every operation uses. On
    // success `view` carries the same rendering the result table would show
    // and the answer fields are filled; on failure `error` names the class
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
    // True while an asynchronous operation (query, walk, table view) is
    // in flight. Timer-driven polls and watches skip their round instead
    // of re-opening the shared session under it.
    bool HasActiveOperations() const { return !ops.empty(); }
    int SelectTableInstance(const QString& oid, QString& outinstance);

    static const MibNodeInfo *GetNodeFromOid(const QString &oid);

protected:
    // The single-GET path's setup, split like Setup/SetupForProfile: the
    // Ui form derives the current profile and protocol and keeps the
    // modal report the interactive paths expect; the core validates,
    // maps the profile onto the engine-neutral target and binds the
    // engine (stage 1b-ii-1). No dialogs in the core, because the caller
    // may be a timer driven poll.
    // `validate_oid` is false for the explicit-varbind requests: their OID
    // field is empty because each varbind names its own (SendRequest
    // validates those itself).
    bool SetupSingleUi(const QString &oid, SnmpB::EngineTarget *target,
                       QString *error, bool validate_oid = true);
    bool SetupSingle(AgentProfile *ap, int proto, const QString &oid,
                     SnmpB::EngineTarget *target, QString *error,
                     bool validate_oid = true);

    // The send/classify/render half shared by both single-GET paths,
    // carried by the engine's blocking round trip (stage 1b-ii-1). The
    // target is the bound one from SetupSingle.
    SingleResult SingleGet(const SnmpB::EngineTarget &target,
                           const QString &oid,
                           ValueFormatting::View *view, QString *error);
    // Chooses the stream mapping's connect bound for this target, if the
    // profile uses TCP or TLS. A no-op for UDP.

    // Installs TLSTM mappings for the profile's certificate material, once
    // per settings change. False means @p error says what to fix. The
    // implementation lives on the engine (stage 1b-ii-1); this wrapper
    // keeps the legacy request paths' call shape.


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
    void SendRequest(const QString &oid,
                      const QVector<SnmpB::EngineVb> *vbs, SnmpOp op,
                      bool scoped = false);
    // The neutral request PDU for one query operation: the command, the
    // varbinds (the GET family sends valueless ones named by the OID
    // text; the explicit-varbind forms keep theirs) and the GetBulk
    // page budget. Shared by the async send and the TLS blocking
    // render, so both branches send the same wire request.
    SnmpB::EnginePdu MakeRequestPdu(SnmpOp op, const QString &oid,
                                    const QVector<SnmpB::EngineVb> *vbs);
    // The noun ReportSendFailure names in the status line ("GET", "GETBULK").
    const char *RequestNoun(SnmpOp op) const;

    // True when @p oid names one object with nothing below it: an instance of
    // a scalar, or one cell of a table (a column with an index). GETNEXT
    // leaves such a subtree immediately, so a walk would show an empty table.
    // The walk paths answer with a GET instead and say why.
    bool WalkIsSingleObject(const QString &oid);


private:

    // The neutral form, for replies delivered through the engine seam;
    // synchronously.
    QueryResultEntry MakeResultEntry(const SnmpB::EngineVb &vb,
                                     const QString &errorText);

    // The MIB half of an entry, shared by MakeResultEntry and the
    // table-cell inspector (ShowCellDetails).
    void FillEntryMibDetails(QueryResultEntry *entry,
                             const MibNodeInfo *node,
                             const QString &oidString);

    // A v3 REPORT is not an answer: when authentication, privacy or the time
    // window fails, the engine completes the request with the agent's
    // usmStats* counter as the only varbind. Returns true (after setting the
    // rejection status) if @p pdu is one, so both query paths behave alike.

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
    // The neutral form, for replies delivered through the engine seam
    // (stage 1b-ii-2).
    ResponseGate GateResponseEngine(SnmpB::EngineEvent event,
                                    const SnmpB::EnginePdu &pdu,
                                    const QString &detail,
                                    QueryResultModel *results,
                                    const OperationContext &ctx);



    // Opens the notification sockets from the current preferences. Returns
    // false and fills error if one of them cannot be bound. allowElevation
    // lets the Linux AppImage ask for the administrator password for a
    // port below 1024; startup tries without prompting.
    bool StartTrapReceiver(QString *error, bool allowElevation = false);
    void AddRejectedTrap(const SnmpB::EngineNotification &note);

public slots:
    void WalkFrom(const QString& oid);
    void Get(const QString& oid);
    void GetNext(const QString& oid);
    void GetBulk(const QString& oid);
    // Multi-varbind operations: the list comes from the varbinds dialog
    // (12.4 step 4); the request carries it, the Agent holds no copy.
    void Get(const QVector<SnmpB::EngineVb> &vbs);
    void GetNext(const QVector<SnmpB::EngineVb> &vbs);
    void GetBulk(const QVector<SnmpB::EngineVb> &vbs);
    void Set(const QVector<SnmpB::EngineVb> &vbs);
    void GetFrom(const QString& oid, int op);
    void GetFromPromptInstance(const QString& oid, int op);
    void GetFromSelectInstance(const QString& oid, int op);

    // One-argument forms of GetFrom(), so a widget that only knows "read this
    // OID" can be connected straight to the operation it means.
    void GetOid(const QString& oid) { GetFrom(oid, 0); }
    void GetNextOid(const QString& oid) { GetFrom(oid, 1); }
    void GetBulkOid(const QString& oid) { GetFrom(oid, 2); }
    // A GET that stays inside the result set on screen: the reply updates
    // the row it belongs to (QueryResultModel deduplicates by OID) instead
    // of starting a new run that clears the walk the operator is reading.
    void RefreshOid(const QString& oid);
    // An inspector for a table-view cell: the entry is rebuilt from the
    // metadata the table walk stored, then handed to QueryView.
    void ShowCellDetails(const QString &oid, int syntax,
                         const QByteArray &raw, const QString &value,
                         bool present);
    void SetFrom(const QString& oid);
    // SET with the value editor prefilled. Used by the result row inspector:
    // the value on screen is the one the user is about to change.
    void SetFromValue(const QString& oid, int syntax, const QString& value);
    void SetRowStatus(const QString& oid, int value);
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
    void SnapshotFinished(bool ok);

private:
    Snmpb *s;
 
    // The engine (ADR 0010): the app's only wire layer, net-snmp behind
    // the seam, built by its adapter's factory.
    SnmpB::SnmpEngine *engine = nullptr;


    // The TLS mapping state lives on the engine (stage 1b-ii-1); the
    // RFC 5343 discovery cache stays here for the legacy request paths
    // until 1b-ii-2 moves them behind the interface.

    // Object descriptions already built for the current MIB set, keyed by the
    // object OID. A table walk asks for the same column once per row; the
    // DESCRIPTION and SYNTAX clauses are then shared by implicit sharing
    // instead of copied per entry. Cleared when the compiler's module set
    // changes (ModulesChanged), because a reload can change every answer.
    QHash<QString, MibObjectDetails> object_details;

    // Trap panel state (the receiver lives on the engine).
    bool trap_enabled_ = true;      // persisted user intent
    QString trap_error;
    unsigned int trapcount;
    // The in-flight operations. Each entry is owned here and freed by its
    // own callback (see OperationContext); a new operation appends, it
    // never resets what an older one still owns.
    std::vector<std::unique_ptr<OperationContext>> ops;
    OperationContext *NewOperation(int iswalk = 0);
    bool ContinueGroup(OperationContext *ctx);
    void StartGroupTarget(OperationContext *ctx, int next);
    void StartTableGroup(TableWalkContext *ctx, int next);
    void SnapshotResponseDelivered(SnmpB::EngineEvent event,
                                   const SnmpB::EnginePdu &pdu,
                                   const QString &detail, SnapshotContext *ctx);
    void SendSnapshotNext(SnapshotContext *ctx);
    void AdvanceSnapshotRoot(SnapshotContext *ctx);
    void FinishSnapshot(SnapshotContext *ctx);
    DeviceSnapshot::Snapshot lastSnapshot_;
    QString lastSnapshotError_;
    void EndOperation(OperationContext *ctx);

    QLineEdit *le;
    QString tinstresult;
 
    bool stop;

    // The varbinds dialog (12.4 step 4): the UI's multi-varbind list.
    // The MIB tree and the Tools menu reach it through the forwarders
    // above; the operations take its list as a parameter.
    VarbindsDialog *varbinds;
};

#endif /* AGENT_H */
