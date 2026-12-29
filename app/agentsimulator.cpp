// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later
//
// The Tools menu's agent simulator: sockets, knobs, counters. The responder
// lives in agentsimresponder.cpp (see agentsimulator.h for what the tool is
// for).

#include "agentsimulator.h"
#include "windowpolicy.h"

#include <QCheckBox>
#include <QCoreApplication>
#include <QProcess>
#include <QInputDialog>
#include <QSettings>
#include <QSignalBlocker>
#include <QComboBox>
#include <QGroupBox>
#include <QElapsedTimer>
#include <QFile>
#include <QHostAddress>
#include <QPointer>
#include <QLineEdit>
#include <QUdpSocket>
#include <QFileDialog>
#include <QFormLayout>
#include <QFrame>
#include <QHBoxLayout>
#include <QLabel>
#include <QPlainTextEdit>
#include <QPushButton>
#include <QSpinBox>
#include <QTcpServer>
#include <QTcpSocket>
#include <QRandomGenerator>
#include <QTimer>
#include <QVBoxLayout>
#include <QWidget>

#include <algorithm>

#include <QtNetwork/QSslCertificate>
#include <QtNetwork/QSslConfiguration>
#include <QtNetwork/QSslKey>
#include <QtNetwork/QSslSocket>

// The responder's wire half lives in agentsimresponderwire.cpp: the
// two stacks' headers cannot share a translation unit
// (variable_list/snmp_pdu/snmp_callback collide), and this TU includes
// agent.h, which drags the app's engine types in. The USM combo's rows
// come from the USM manager (EngineUserNames/EngineUsmTable).

#include "agentsimresponder.h"
#include "agentsimresponderwire.h"
#include "detailstyle.h"
#include "engineid.h"
#include "mibmodule.h"
#include "netsnmp_runtime.h"
#include "usmprofile.h"
#include "agent.h"
namespace
{
// The defaults behind the dialog's knobs. 10161 needs no privilege and
// does not collide with the rig's real agents on 161.
const char *kCommunity = "public";
const quint16 kPort = 10161;

// A TCP server that upgrades every accepted socket to TLS with the
// configured identity. QSslServer (Qt 6.4+) does the same, but it
// delivered the encrypted connection non-deterministically on the test
// rig (the handshake completed while newConnection() never fired), so
// the listener uses the explicit incomingConnection path instead.
class TlsListener : public QTcpServer
{
public:
    explicit TlsListener(QObject *parent = nullptr)
        : QTcpServer(parent) {}
    QSslConfiguration cfg;

protected:
    void incomingConnection(qintptr descriptor) override
    {
        auto *socket = new QSslSocket(this);
        if (!socket->setSocketDescriptor(descriptor))
        {
            delete socket;
            return;
        }
        socket->setSslConfiguration(cfg);
        addPendingConnection(socket);
        socket->startServerEncryption();
    }
};
}

// ---------------------------------------------------------------------------
// The dialog: sockets, knobs, counters.
// ---------------------------------------------------------------------------

AgentSimulatorDialog::AgentSimulatorDialog(Snmpb *snmpb, QWidget *parent,
                                           bool sender_only)
    : QDialog(parent),
      s_(snmpb),
      sender_only_(sender_only)
{
    // Named for the F1 focus map and the manual screenshot hook; a
    // programmatic dialog has no .ui file to set it. Sender-only mode is the
    // Tools -> Trap Sender entry point: the same sender section, no responder
    // ports.
    setObjectName(sender_only_ ? QStringLiteral("TrapSenderDialog")
                               : QStringLiteral("AgentSimulatorDialog"));
    setWindowTitle(sender_only_ ? tr("SNMP Trap Sender")
                                : tr("SnmpB Agent Simulator"));
    WindowPolicy::MakeTool(this);
    setSizeGripEnabled(true);

    auto *form = new QFormLayout;
    rows_ = new QSpinBox(this);
    rows_->setRange(1, 1000);
    rows_->setValue(50);
    form->addRow(tr("Table rows"), rows_);
    // A randomized range, not one fixed value (iReasoning's simulator
    // uses the same idea): a constant delay is a degenerate test. Two
    // spins in ONE row keep the dialog's height down.
    delay_min_ = new QSpinBox(this);
    delay_min_->setRange(0, 10000);
    delay_min_->setValue(0);
    delay_min_->setSuffix(tr(" ms"));
    delay_max_ = new QSpinBox(this);
    delay_max_->setRange(0, 10000);
    delay_max_->setValue(0);
    delay_max_->setSuffix(tr(" ms"));
    auto *delay_row = new QWidget(this);
    auto *delay_lay = new QHBoxLayout(delay_row);
    delay_lay->setContentsMargins(0, 0, 0, 0);
    delay_lay->addWidget(delay_min_);
    delay_lay->addWidget(new QLabel(tr("to"), this));
    delay_lay->addWidget(delay_max_);
    form->addRow(tr("Answer delay range"), delay_row);
    bulk_cap_ = new QSpinBox(this);
    bulk_cap_->setRange(1, 500);
    bulk_cap_->setValue(100);
    form->addRow(tr("GETBULK response cap (varbinds)"), bulk_cap_);
    // One port per listener: three independent knobs read better than
    // a shared field that silently moves two listeners, and the same
    // port number stays legal for UDP and TCP (different IP protocols).
    udp_port_ = new QSpinBox(this);
    udp_port_->setRange(1, 65535);
    udp_port_->setValue(kPort);
    tcp_port_ = new QSpinBox(this);
    tcp_port_->setRange(1, 65535);
    tcp_port_->setValue(kPort);
    // UDP and TCP in one row (three transport rows doubled the dialog's
    // height without adding knobs); one port per listener stays true -
    // the same port number is legal for UDP and TCP (different IP
    // protocols).
    auto *ports_row = new QWidget(this);
    auto *ports_lay = new QHBoxLayout(ports_row);
    ports_lay->setContentsMargins(0, 0, 0, 0);
    ports_lay->addWidget(new QLabel(tr("UDP"), this));
    ports_lay->addWidget(udp_port_);
    ports_lay->addSpacing(9);
    ports_lay->addWidget(new QLabel(tr("TCP"), this));
    ports_lay->addWidget(tcp_port_);
    form->addRow(tr("Ports"), ports_row);
    // Same one-row idea for the transport toggles.
    udp_on_ = new QCheckBox(tr("Listen on UDP"), this);
    udp_on_->setChecked(true);
    tcp_on_ = new QCheckBox(tr("Listen on TCP"), this);
    tcp_on_->setChecked(true);
    tls_on_ = new QCheckBox(tr("Listen on TLS (SNMP over TLS)"), this);
    auto *transports_row = new QWidget(this);
    auto *transports_lay = new QHBoxLayout(transports_row);
    transports_lay->setContentsMargins(0, 0, 0, 0);
    transports_lay->addWidget(udp_on_);
    transports_lay->addWidget(tcp_on_);
    transports_lay->addWidget(tls_on_);
    // One knob for all three listeners: the same port number serves
    // both stacks (RFC 3417), so a per-transport IPv6 split would be
    // three checkboxes that are always toggled together anyway.
    v6_on_ = new QCheckBox(tr("IPv6"), this);
    transports_lay->addWidget(v6_on_);
    form->addRow(tr("Transports"), transports_row);
    // 10162, not the RFC 6353 port 10161: the TCP listener defaults to
    // the same port number, and two TCP-based listeners cannot share it.
    // Move TLS to 10161 when TCP is off.
    tls_port_ = new QSpinBox(this);
    tls_port_->setRange(1, 65535);
    tls_port_->setValue(10162);
    form->addRow(tr("TLS port"), tls_port_);
    // The server identity: clients validate this certificate against
    // their trust anchor (RFC 6353 s5.3.1 server identity).
    tls_cert_ = new QLineEdit(this);
    tls_key_ = new QLineEdit(this);
    tls_pass_ = new QLineEdit(this);
    tls_pass_->setEchoMode(QLineEdit::Password);
    tls_ca_ = new QLineEdit(this);
    auto *cert_pick = new QHBoxLayout;
    cert_pick->addWidget(tls_cert_);
    QPushButton *browse = new QPushButton(tr("..."), this);
    browse->setToolTip(tr("PEM certificate file"));
    cert_pick->addWidget(browse);
    connect(browse, &QPushButton::clicked, this, [this]
    {
        const QString f = QFileDialog::getOpenFileName(
            this, tr("Server certificate (PEM)"), tls_cert_->text(),
            tr("Certificates (*.pem *.crt *.cer);;All files (*)"));
        if (!f.isEmpty())
            tls_cert_->setText(f);
    });
    form->addRow(tr("Server certificate"), cert_pick);
    auto *key_pick = new QHBoxLayout;
    key_pick->addWidget(tls_key_);
    browse = new QPushButton(tr("..."), this);
    browse->setToolTip(tr("PEM private key file"));
    key_pick->addWidget(browse);
    connect(browse, &QPushButton::clicked, this, [this]
    {
        const QString f = QFileDialog::getOpenFileName(
            this, tr("Server private key (PEM)"), tls_key_->text(),
            tr("Private keys (*.pem *.key);;All files (*)"));
        if (!f.isEmpty())
            tls_key_->setText(f);
    });
    form->addRow(tr("Server key"), key_pick);
    form->addRow(tr("Key passphrase"), tls_pass_);
    auto *ca_pick = new QHBoxLayout;
    ca_pick->addWidget(tls_ca_);
    browse = new QPushButton(tr("..."), this);
    browse->setToolTip(tr("PEM CA bundle used to verify client "
                          "certificates"));
    ca_pick->addWidget(browse);
    connect(browse, &QPushButton::clicked, this, [this]
    {
        const QString f = QFileDialog::getOpenFileName(
            this, tr("Client CA bundle (PEM)"), tls_ca_->text(),
            tr("Certificate bundles (*.pem *.crt *.cer);;All files (*)"));
        if (!f.isEmpty())
            tls_ca_->setText(f);
    });
    form->addRow(tr("Client CA bundle"), ca_pick);
    tls_require_client_ = new QCheckBox(
        tr("Require a client certificate"), this);
    form->addRow(QString(), tls_require_client_);
    community_ = new QLineEdit(kCommunity, this);
    community_->setMaxLength(255);   // RFC 3584: snmpCommunityName 1..255
    form->addRow(tr("Community"), community_);
    connect(udp_port_, &QSpinBox::valueChanged, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tcp_port_, &QSpinBox::valueChanged, this,
            &AgentSimulatorDialog::RestartListener);
    // The community is re-read per request, but the LED and the RFC 3584
    // byte check live in RestartListener: re-evaluate on edits too.
    connect(community_, &QLineEdit::textChanged, this,
            &AgentSimulatorDialog::RestartListener);
    connect(udp_on_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tcp_on_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tls_on_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    connect(v6_on_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tls_port_, &QSpinBox::valueChanged, this,
            &AgentSimulatorDialog::RestartListener);
    connect(tls_require_client_, &QCheckBox::toggled, this,
            &AgentSimulatorDialog::RestartListener);
    // Certificate material is reloaded on every restart, so edits to
    // the paths re-evaluate the TLS listener too.
    for (QLineEdit *field : {tls_cert_, tls_key_, tls_pass_, tls_ca_})
        connect(field, &QLineEdit::textChanged, this,
                &AgentSimulatorDialog::RestartListener);
    dropEvery_ = new QSpinBox(this);
    dropEvery_->setRange(0, 100);
    dropEvery_->setValue(0);
    dropEvery_->setSpecialValueText(tr("never"));
    form->addRow(tr("Drop every Nth request"), dropEvery_);
    truncate_ = new QCheckBox(tr("Send only half of each answer"), this);
    form->addRow(tr("Faults"), truncate_);
    hook_get_ = new QCheckBox(tr("Trap on GET"), this);
    hook_set_ = new QCheckBox(tr("Trap on SET"), this);
    auto *hooks_row = new QWidget(this);
    auto *hooks_lay = new QHBoxLayout(hooks_row);
    hooks_lay->setContentsMargins(0, 0, 0, 0);
    hooks_lay->addWidget(hook_get_);
    hooks_lay->addWidget(hook_set_);
    form->addRow(tr("Trap hooks"), hooks_row);

    status_ = new QLabel(this);
    // Per-transport colouring: a rich-text label lets the working
    // transports stay green while only the broken one is red.
    status_->setTextFormat(Qt::RichText);
    counters_ = new QLabel(this);
    events_ = new QPlainTextEdit(this);
    events_->setFrameShape(QFrame::NoFrame);
    events_->setReadOnly(true);
    events_->setMaximumBlockCount(200);
    // The expands-by-default plain-text view is what pushed the old
    // stack past the screen edge; cap it so the strip stays a strip.
    events_->setMaximumHeight(120);

    auto *close = new QPushButton(tr("Close"), this);
    // QDialog makes every child button autoDefault, so pressing Enter
    // anywhere in the dialog (finishing a community edit, committing a
    // spinbox value) would close the agent. The Close button must be an
    // explicit click, never an accidental Enter.
    close->setAutoDefault(false);
    close->setDefault(false);
    close->setToolTip(tr("Closing this window stops the agent and "
                         "releases the ports."));
    connect(close, &QPushButton::clicked, this, &QDialog::close);

    auto *run_scenario = new QPushButton(tr("Run Scenario…"), this);
    run_scenario->setAutoDefault(false);
    run_scenario->setDefault(false);
    run_scenario->setToolTip(tr("Run a deterministic simulator scenario JSON"));
    connect(run_scenario, &QPushButton::clicked, this, [this] {
        const QString file = QFileDialog::getOpenFileName(
            this, tr("Select Simulator Scenario"), QString(),
            tr("Scenario JSON (*.json)"));
        if (file.isEmpty())
            return;
        events_->appendPlainText(tr("Running scenario %1").arg(file));
        QProcess process(this);
        process.setProcessChannelMode(QProcess::MergedChannels);
        process.start(QCoreApplication::applicationFilePath(),
                      {QStringLiteral("--cli"), QStringLiteral("simulate"),
                       QStringLiteral("--file"), file, QStringLiteral("--json")});
        if (!process.waitForStarted(5000))
        {
            events_->appendPlainText(tr("Could not start scenario: %1")
                                         .arg(process.errorString()));
            return;
        }
        if (!process.waitForFinished(120000))
        {
            process.kill();
            process.waitForFinished(1000);
            events_->appendPlainText(tr("Scenario timed out."));
            return;
        }
        const QString output = QString::fromLocal8Bit(process.readAll()).trimmed();
        if (!output.isEmpty())
            events_->appendPlainText(output);
        events_->appendPlainText(tr("Scenario finished with status %1")
                                     .arg(process.exitCode()));
    });
    // --- The "Sends traps" section (ADR 0010 stage 2) ---------------
    // The destination and the credentials read like the agent profile
    // editor's; the notification presets carry the RFC 2578 standard
    // traps on both engines' wire shapes; the fault knobs mirror the
    // responder's wording. The session is net-snmp's.
    auto *send_form = new QFormLayout;
    send_host_ = new QLineEdit(QStringLiteral("127.0.0.1"), this);
    auto *dest_row = new QWidget(this);
    auto *dest_lay = new QHBoxLayout(dest_row);
    dest_lay->setContentsMargins(0, 0, 0, 0);
    dest_lay->addWidget(send_host_);
    dest_lay->addWidget(new QLabel(tr(":"), this));
    send_port_ = new QSpinBox(this);
    send_port_->setRange(1, 65535);
    send_port_->setValue(162);
    dest_lay->addWidget(send_port_);
    send_form->addRow(tr("Destination"), dest_row);
    send_version_ = new QComboBox(this);
    send_version_->addItem(QStringLiteral("v1"));
    send_version_->addItem(QStringLiteral("v2c"));
    send_version_->addItem(QStringLiteral("v3"));
    send_version_->setCurrentIndex(1);
    send_form->addRow(tr("Version"), send_version_);
    send_saved_ = new QComboBox(this);
    send_saved_->setToolTip(tr("Saved presets do not store the community "
                               "or passphrases."));
    auto *saved_row = new QWidget(this);
    auto *saved_lay = new QHBoxLayout(saved_row);
    saved_lay->setContentsMargins(0, 0, 0, 0);
    saved_lay->addWidget(send_saved_, 1);
    auto *save_saved = new QPushButton(
        QCoreApplication::translate("QObject", "Save"), this);
    auto *delete_saved = new QPushButton(
        QCoreApplication::translate("MibLibrary", "Delete"), this);
    save_saved->setAutoDefault(false);
    delete_saved->setAutoDefault(false);
    saved_lay->addWidget(save_saved);
    saved_lay->addWidget(delete_saved);
    send_form->addRow(tr("Saved presets"), saved_row);
    connect(send_saved_, QOverload<int>::of(&QComboBox::currentIndexChanged),
            this, [this](int index) { ApplySavedPreset(index); });
    connect(save_saved, &QPushButton::clicked, this,
            &AgentSimulatorDialog::SaveSavedPreset);
    connect(delete_saved, &QPushButton::clicked, this,
            &AgentSimulatorDialog::DeleteSavedPreset);
    send_community_ = new QLineEdit(kCommunity, this);
    send_community_->setMaxLength(255);
    send_form->addRow(tr("Community"), send_community_);
    send_usm_ = new QComboBox(this);
    send_form->addRow(tr("USM user"), send_usm_);
    send_level_ = new QComboBox(this);
    send_level_->addItem(tr("noAuthNoPriv"));
    send_level_->addItem(tr("authNoPriv"));
    send_level_->addItem(tr("authPriv"));
    send_form->addRow(tr("Security level"), send_level_);
    send_preset_ = new QComboBox(this);
    send_preset_->addItem(tr("coldStart"));
    send_preset_->addItem(tr("warmStart"));
    send_preset_->addItem(tr("linkDown"));
    send_preset_->addItem(tr("linkUp"));
    send_preset_->addItem(tr("authenticationFailure"));
    send_preset_->addItem(tr("egpNeighborLoss"));
    send_preset_->addItem(tr("Custom"));
    send_form->addRow(tr("Notification"), send_preset_);
    send_oid_ = new QLineEdit(this);
    send_oid_->setToolTip(tr("Numeric dotted OID, or a name from the "
                             "loaded MIBs."));
    send_form->addRow(tr("Trap OID"), send_oid_);
    send_specific_ = new QSpinBox(this);
    send_specific_->setRange(0, 2147483647);
    send_form->addRow(tr("Specific code (v1 custom)"), send_specific_);
    send_enterprise_ = new QLineEdit(this);
    send_enterprise_->setPlaceholderText(tr("empty: the library's "
                                            "default enterprise"));
    send_form->addRow(tr("Enterprise OID (v1)"), send_enterprise_);
    send_inform_ = new QCheckBox(tr("Request acknowledgement (inform)"),
                                 this);
    send_form->addRow(QString(), send_inform_);
    send_timeout_ = new QSpinBox(this);
    send_timeout_->setRange(1, 300);
    send_timeout_->setValue(5);
    send_form->addRow(QCoreApplication::translate("AgentProfile",
                                                  "Timeout (sec)"),
                      send_timeout_);
    send_retries_ = new QSpinBox(this);
    send_retries_->setRange(0, 100);
    send_retries_->setValue(2);
    send_form->addRow(QCoreApplication::translate("AgentProfile", "Retries"),
                      send_retries_);
    send_payload_ = new QPlainTextEdit(this);
    send_payload_->setFrameShape(QFrame::NoFrame);
    send_payload_->setMaximumHeight(72);
    send_payload_->setPlaceholderText(
        QStringLiteral("1.3.6.1.2.1.1.5.0=s:edge-router"));
    send_payload_->setToolTip(tr(
        "One varbind per line, OID=type:value. Types: i integer, u "
        "unsigned, s string, x hex, d decimal hex, o object id, t "
        "timeticks, a address, b bits, U counter64. The OID is numeric "
        "or a name from the loaded MIBs."));
    send_form->addRow(tr("Payload varbinds"), send_payload_);
    send_count_ = new QSpinBox(this);
    send_count_->setRange(1, 10000);
    send_count_->setValue(1);
    send_form->addRow(tr("Count"), send_count_);
    // The same delay wording the responder uses: a randomized range,
    // not one fixed value.
    send_delay_min_ = new QSpinBox(this);
    send_delay_min_->setRange(0, 10000);
    send_delay_min_->setValue(0);
    send_delay_min_->setSuffix(tr(" ms"));
    send_delay_max_ = new QSpinBox(this);
    send_delay_max_->setRange(0, 10000);
    send_delay_max_->setValue(0);
    send_delay_max_->setSuffix(tr(" ms"));
    auto *send_delay_row = new QWidget(this);
    auto *send_delay_lay = new QHBoxLayout(send_delay_row);
    send_delay_lay->setContentsMargins(0, 0, 0, 0);
    send_delay_lay->addWidget(send_delay_min_);
    send_delay_lay->addWidget(new QLabel(tr("to"), this));
    send_delay_lay->addWidget(send_delay_max_);
    send_form->addRow(tr("Notification delay range"), send_delay_row);
    send_drop_ = new QSpinBox(this);
    send_drop_->setRange(0, 100);
    send_drop_->setValue(0);
    send_drop_->setSpecialValueText(tr("never"));
    send_form->addRow(tr("Drop every Nth notification"), send_drop_);
    send_button_ = new QPushButton(tr("Send"), this);
    send_button_->setAutoDefault(false);
    send_button_->setDefault(false);
    send_form->addRow(QString(), send_button_);

    auto *send_group = new QGroupBox(tr("Sends traps"), this);
    send_group->setLayout(send_form);

    send_pump_ = new QTimer(this);
    send_pump_->setInterval(50);
    connect(send_pump_, &QTimer::timeout, this,
            &AgentSimulatorDialog::PumpTick);
    connect(send_button_, &QPushButton::clicked, this,
            &AgentSimulatorDialog::SendClicked);
    connect(send_version_, &QComboBox::currentIndexChanged, this, [this](int)
    {
        // v3 speaks USM; v1/v2c speak community. The USM list refills
        // when it becomes visible: the user may have edited the table
        // in the USM profiles dialog since.
        const bool v3 = send_version_->currentIndex() == 2;
        send_community_->setVisible(!v3);
        send_usm_->setVisible(v3);
        send_level_->setVisible(v3);
        if (v3)
            FillUsmUsers();
    });
    connect(send_preset_, &QComboBox::currentIndexChanged, this, [this](int)
    {
        // The standard presets carry the RFC 2578 trap numbers: the
        // field shows the snmpTrapOID value they map to; Custom keeps
        // whatever the user typed.
        if (send_preset_->currentIndex() < 0)
            return;
        const AgentSim::PresetFields fields = AgentSim::PresetFieldsFor(
            static_cast<AgentSim::Preset>(send_preset_->currentIndex()),
            send_oid_->text(), send_specific_->value());
        if (send_preset_->currentIndex() <
            static_cast<int>(AgentSim::Preset::Custom))
            send_oid_->setText(fields.notifyOid);
    });
    connect(send_usm_, &QComboBox::currentIndexChanged, this, [this](int)
    {
        // The security level starts at what the selected user can do;
        // the user may lower it (raising it past the user's protocols
        // fails at send time).
        for (const auto &row : s_->UPManagerObj()->EngineUsmTable())
        {
            if (row.name != send_usm_->currentText())
                continue;
            const bool auth = row.authproto != 0;
            const bool priv = row.privproto != 0;
            send_level_->setCurrentIndex(auth ? (priv ? 2 : 1) : 0);
            break;
        }
    });
    send_version_->currentIndexChanged(send_version_->currentIndex());
    send_preset_->currentIndexChanged(send_preset_->currentIndex());

    // Two columns, not one tall stack: the responder's knobs on the
    // left, the notification sender on the right, and the shared
    // status/log strip under both. The single-column stack stood
    // ~1000px tall, which does not fit a VM's RDP window; trading
    // height for width is the whole point of this assembly.
    auto *answer_group = new QGroupBox(tr("Answers queries"), this);
    answer_group->setLayout(form);
    auto *columns = new QHBoxLayout;
    columns->addWidget(answer_group, 1);
    columns->addWidget(send_group, 1);
    auto *layout = new QVBoxLayout(this);
    layout->addLayout(columns);
    layout->addWidget(status_);
    layout->addWidget(counters_);
    layout->addWidget(events_);
    auto *bottom = new QHBoxLayout;
    bottom->addStretch(1);
    bottom->addWidget(run_scenario);
    bottom->addWidget(close);
    layout->addLayout(bottom);
    if (sender_only_)
    {
        answer_group->setVisible(false);
        status_->setVisible(false);
        counters_->setVisible(false);
        close->setToolTip(QString());
        run_scenario->setVisible(false);
    }

    // Changing the row count rebuilds the view; the knobs apply live.
    connect(rows_, &QSpinBox::valueChanged, this, [this](int v)
            { view_ = AgentSim::BuildView(v); });

    uptime_.start();
    view_ = AgentSim::BuildView(rows_->value());

    udp_ = new QUdpSocket(this);
    connect(udp_, &QUdpSocket::readyRead, this, &AgentSimulatorDialog::ReadUdp);
    tcp_ = new QTcpServer(this);
    connect(tcp_, &QTcpServer::newConnection, this,
            &AgentSimulatorDialog::AcceptTcp);
    tls_ = new TlsListener(this);
    connect(tls_, &QTcpServer::newConnection, this,
            &AgentSimulatorDialog::AcceptTls);
    // The IPv6 twins share the read/accept handlers: the wire protocol
    // and the framing are address-family-blind (RFC 3417 s3).
    udp6_ = new QUdpSocket(this);
    connect(udp6_, &QUdpSocket::readyRead, this,
            &AgentSimulatorDialog::ReadUdp);
    tcp6_ = new QTcpServer(this);
    connect(tcp6_, &QTcpServer::newConnection, this,
            &AgentSimulatorDialog::AcceptTcp);
    tls6_ = new TlsListener(this);
    connect(tls6_, &QTcpServer::newConnection, this,
            &AgentSimulatorDialog::AcceptTls);
    if (!sender_only_)
        RestartListener();
    LoadSavedPresets();
}

void AgentSimulatorDialog::SetTlsFixture(bool on, const QString &cert,
                                    const QString &key)
{
    tls_on_->setChecked(on);
    tls_cert_->setText(cert);
    tls_key_->setText(key);
}

void AgentSimulatorDialog::SetFixturePorts(int udp, int tcp, int tls)
{
    if (udp > 0)
        udp_port_->setValue(udp);
    if (tcp > 0)
        tcp_port_->setValue(tcp);
    if (tls > 0)
        tls_port_->setValue(tls);
}

void AgentSimulatorDialog::RestartListener()
{
    udp_->close();
    tcp_->close();
    tls_->close();
    udp6_->close();
    tcp6_->close();
    tls6_->close();
    // The maxLength above counts QChars, but the wire (and AgentProfile's
    // SetComm) count UTF-8 octets: a 255-character non-ASCII community
    // would exceed RFC 3584's bound. The red LED names the real limit.
    const QString community = community_->text();
    if (community.isEmpty())
    {
        status_->setStyleSheet(QString("color: %1; font-weight: bold;")
                                   .arg(DetailStyle::Error(palette()).name()));
        status_->setText(tr("Not listening: the community must not be "
                            "empty (RFC 3584 bounds it at 1..255)."));
        return;
    }
    if (community.toUtf8().size() > 255)
    {
        status_->setStyleSheet(QString("color: %1; font-weight: bold;")
                                   .arg(DetailStyle::Error(palette()).name()));
        status_->setText(tr("Not listening: the community is %1 bytes on"
                            " the wire, over RFC 3584's 255 (non-ASCII"
                            " characters count more than one byte"
                            " each).").arg(community.toUtf8().size()));
        return;
    }
    const quint16 udp = static_cast<quint16>(udp_port_->value());
    const quint16 tcp = static_cast<quint16>(tcp_port_->value());
    const quint16 tls = static_cast<quint16>(tls_port_->value());

    // TLS runs over TCP, so the two TCP-based listeners cannot share a
    // port number. The OS would reject the second bind anyway; naming
    // the conflict beats a generic "bind failed". UDP may legally share
    // its port number with both: different IP protocol.
    QString tls_state;
    const bool tls_port_conflict = tls_on_->isChecked() &&
        tcp_on_->isChecked() && tcp == tls;
    if (tls_on_->isChecked() && !tls_port_conflict)
        tls_state = TlsBind(tls_, QHostAddress::AnyIPv4);

    const bool udp_ok = udp_on_->isChecked() &&
                        udp_->bind(QHostAddress::AnyIPv4, udp);
    const bool tcp_ok = tcp_on_->isChecked() &&
                        tcp_->listen(QHostAddress::AnyIPv4, tcp);
    const bool tls_ok = tls_on_->isChecked() && !tls_port_conflict &&
                        tls_state.isEmpty();

    // The IPv6 twins bind the same port numbers on the other stack;
    // each keeps its own LED part so a failed ::1 bind does not dim
    // the working IPv4 listeners. An explicit AnyIPv6 bind (V6ONLY)
    // coexists with the IPv4 bind on every platform, Windows included.
    const bool v6 = v6_on_->isChecked();
    QString tls6_state;
    bool udp6_ok = false;
    bool tcp6_ok = false;
    bool tls6_ok = false;
    if (v6)
    {
        if (udp_on_->isChecked())
            udp6_ok = udp6_->bind(QHostAddress::AnyIPv6, udp);
        if (tcp_on_->isChecked())
            tcp6_ok = tcp6_->listen(QHostAddress::AnyIPv6, tcp);
        if (tls_on_->isChecked() && !tls_port_conflict)
        {
            tls6_state = TlsBind(tls6_, QHostAddress::AnyIPv6);
            tls6_ok = tls6_state.isEmpty();
        }
    }

    // The status row is the agent's LED: every enabled transport is
    // listed with its port, green when bound, red with the reason when
    // not -- so a conflict never hides the transports that do work.
    const QColor ok_color = DetailStyle::OkText(palette());
    const QColor err_color = DetailStyle::Error(palette());
    const auto span = [&ok_color, &err_color](bool ok, const QString &text)
    {
        return QStringLiteral("<span style=\"color:%1;\">%2</span>")
            .arg((ok ? ok_color : err_color).name(), text.toHtmlEscaped());
    };
    QStringList parts;
    if (udp_on_->isChecked())
        parts << (udp_ok
            ? span(true, tr("udp port %1").arg(udp))
            : span(false, tr("udp port %1: %2")
                             .arg(udp).arg(udp_->errorString())));
    if (tcp_on_->isChecked())
        parts << (tcp_ok
            ? span(true, tr("tcp port %1").arg(tcp))
            : span(false, tr("tcp port %1: %2")
                             .arg(tcp).arg(tcp_->errorString())));
    if (tls_on_->isChecked())
    {
        if (tls_port_conflict)
            parts << span(false, tr("tls port %1: TCP and TLS are both "
                "TCP-based and cannot share this port; give one of them "
                "another port").arg(tls));
        else
            parts << (tls_ok
                ? span(true, tr("tls port %1").arg(tls))
                : span(false, tr("tls port %1: %2")
                                 .arg(tls).arg(tls_state)));
    }
    if (v6 && udp_on_->isChecked())
        parts << (udp6_ok
            ? span(true, tr("udp6 port %1").arg(udp))
            : span(false, tr("udp6 port %1: %2")
                              .arg(udp).arg(udp6_->errorString())));
    if (v6 && tcp_on_->isChecked())
        parts << (tcp6_ok
            ? span(true, tr("tcp6 port %1").arg(tcp))
            : span(false, tr("tcp6 port %1: %2")
                              .arg(tcp).arg(tcp6_->errorString())));
    if (v6 && tls_on_->isChecked())
    {
        if (tls_port_conflict)
            ;   // the IPv4 TLS part above already names the conflict
        else
            parts << (tls6_ok
                ? span(true, tr("tls6 port %1").arg(tls))
                : span(false, tr("tls6 port %1: %2")
                                 .arg(tls).arg(tls6_state)));
    }
    if (parts.isEmpty())
    {
        // Every transport checkbox is off: nothing is listening, and the
        // all-ok computation below would call that success.
        status_->setStyleSheet(QString("color: %1; font-weight: bold;")
                                   .arg(DetailStyle::Error(palette()).name()));
        status_->setText(tr("Not listening: no transport is enabled."));
        MirrorToFixtureLog(status_->text());
        return;
    }
    const bool all_ok = (!udp_on_->isChecked() || udp_ok) &&
                        (!tcp_on_->isChecked() || tcp_ok) &&
                        (!tls_on_->isChecked() || tls_ok) &&
                        (!v6 || !udp_on_->isChecked() || udp6_ok) &&
                        (!v6 || !tcp_on_->isChecked() || tcp6_ok) &&
                        (!v6 || !tls_on_->isChecked() || tls6_ok);
    status_->setStyleSheet(all_ok
        ? QString("color: %1; font-weight: bold;")
              .arg(DetailStyle::OkText(palette()).name())
        : "font-weight: bold;");
    status_->setText(tr("Listening on %1, community \"%2\"")
                         .arg(parts.join(", "))
                         .arg(community_->text().toHtmlEscaped()));
    // The mirrored fixture log must not carry the community: the file is
    // world-readable by default. The GUI LED keeps showing it.
    MirrorToFixtureLog(tr("Listening on %1").arg(parts.join(", ")));
    if (!udp_ok && udp_on_->isChecked())
        Count(tr("Cannot listen on udp:%1: %2")
                  .arg(udp).arg(udp_->errorString()));
    if (!tcp_ok && tcp_on_->isChecked())
        Count(tr("Cannot listen on tcp:%1: %2")
                  .arg(tcp).arg(tcp_->errorString()));
    if (tls_port_conflict)
        Count(tr("Cannot listen on tls:%1: the port is in use by the "
                 "TCP listener").arg(tls));
}

// The Close button's tooltip promises "closing this window stops the
// agent and releases the ports", and macOS honoured that promise
// because its audit never left the dialog open -- but nothing in the
// code did: QDialog::close() only hides, the dialog object stays
// alive as a member of Snmpb, and the sockets kept UDP+TCP bound and
// answering with the dialog invisible (Linux audit bug B3). Hiding
// covers every close path (the button, the window manager, Alt+F4);
// re-showing rebinds through RestartListener below.
void AgentSimulatorDialog::hideEvent(QHideEvent *)
{
    if (sender_only_)
    {
        CloseSendSession();
        return;
    }
    udp_->close();
    tcp_->close();
    tls_->close();
    udp6_->close();
    tcp6_->close();
    tls6_->close();
    // already-accepted connections alive; close those too (their
    // disconnected -> deleteLater wiring cleans them up), and drop the
    // per-peer buffers the reads keyed by socket.
    const auto sockets = findChildren<QTcpSocket *>();
    for (QTcpSocket *socket : sockets)
        socket->close();
    tcp_buf_.clear();
    CloseHookSession();
    status_->setStyleSheet(QString("color: %1; font-weight: bold;")
                                   .arg(DetailStyle::Error(palette()).name()));
    status_->setText(tr("Not listening: the dialog is closed; the "
                        "ports are released."));
}

// A hidden dialog stopped its listeners (above); re-showing restarts
// them with the knobs as they now stand. The constructor's initial
// RestartListener already bound once -- this second pass just closes
// and rebinds, which is cheap and keeps one code path.
void AgentSimulatorDialog::showEvent(QShowEvent *)
{
    if (!sender_only_)
        RestartListener();
}

// Loads the certificate material and binds the TLS listener. Returns an
// empty string on success, otherwise the reason (shown in the LED).
QString AgentSimulatorDialog::TlsBind(QTcpServer *listener,
                                      QHostAddress bind_address)
{
    QFile cert_file(tls_cert_->text());
    if (tls_cert_->text().isEmpty() || !cert_file.open(QIODevice::ReadOnly))
        return tr("certificate file not readable");
    const QSslCertificate cert(&cert_file, QSsl::Pem);
    if (cert.isNull())
        return tr("certificate is not a valid PEM certificate");

    QFile key_file(tls_key_->text());
    if (tls_key_->text().isEmpty() || !key_file.open(QIODevice::ReadOnly))
        return tr("key file not readable");
    const QSslKey key(&key_file, QSsl::Rsa, QSsl::Pem,
                      QSsl::PrivateKey, tls_pass_->text().toUtf8());
    QSslKey any_key;
    if (key.isNull())
    {
        // The first parse assumed RSA; EC keys are the common modern
        // alternative. One retry, not a format matrix.
        key_file.seek(0);
        any_key = QSslKey(&key_file, QSsl::Ec, QSsl::Pem,
                          QSsl::PrivateKey, tls_pass_->text().toUtf8());
        if (any_key.isNull())
            return tr("key is not a readable PEM key (wrong passphrase?)");
    }

    QSslConfiguration cfg = QSslConfiguration::defaultConfiguration();
    cfg.setLocalCertificateChain({cert});
    cfg.setPrivateKey(key.isNull() ? any_key : key);
    if (!tls_ca_->text().isEmpty())
    {
        QFile ca_file(tls_ca_->text());
        if (!ca_file.open(QIODevice::ReadOnly))
            return tr("client CA file not readable");
        const auto cas = QSslCertificate::fromDevice(&ca_file, QSsl::Pem);
        if (cas.isEmpty())
            return tr("client CA file holds no PEM certificates");
        cfg.setCaCertificates(cas);
        // QueryPeer asks for a client certificate but accepts its
        // absence; only the explicit checkbox turns absence into a
        // handshake failure.
        cfg.setPeerVerifyMode(tls_require_client_->isChecked()
                                  ? QSslSocket::VerifyPeer
                                  : QSslSocket::QueryPeer);
    }
    else if (tls_require_client_->isChecked())
        return tr("a client CA bundle is needed to verify client "
                  "certificates");
    cfg.setPeerVerifyDepth(4);
    static_cast<TlsListener *>(listener)->cfg = cfg;

    if (!listener->listen(bind_address,
                          static_cast<quint16>(tls_port_->value())))
        return listener->errorString();
    Count(tr("TLS listening on port %1").arg(tls_port_->value()));
    return {};
}

void AgentSimulatorDialog::AcceptTls()
{
    // Sockets are queued at TCP accept; the handshake then runs
    // asynchronously and the encrypted() signal opens the data path.
    // Like AcceptTcp, the sender is the listening server (IPv4 or the
    // IPv6 twin), so the same handler serves both stacks.
    auto *server = qobject_cast<QTcpServer *>(sender());
    if (!server)
        return;
    while (server->hasPendingConnections())
    {
        QSslSocket *socket =
            qobject_cast<QSslSocket *>(server->nextPendingConnection());
        if (!socket)
            continue;
        connect(socket, &QSslSocket::encrypted, this, [this, socket]
        {
            Count(tr("TLS connection from %1:%2")
                      .arg(socket->peerAddress().toString())
                      .arg(socket->peerPort()));
        });
        // Verification failures are fatal by default; log them so a
        // refused client has a visible reason.
        connect(socket, &QSslSocket::sslErrors, this,
                [this, socket](const QList<QSslError> &errors)
        {
            for (const QSslError &e : errors)
                Count(tr("TLS %1:%2: %3")
                          .arg(socket->peerAddress().toString())
                          .arg(socket->peerPort()).arg(e.errorString()));
        });
        connect(socket, &QObject::destroyed, this, &AgentSimulatorDialog::TcpGone);
        connect(socket, &QTcpSocket::disconnected, socket,
                &QObject::deleteLater);
        connect(socket, &QTcpSocket::readyRead, this,
                &AgentSimulatorDialog::ReadTcp);
    }
}

void AgentSimulatorDialog::MirrorToFixtureLog(const QString &line)
{
    // Automated-verification hook (SNMPB_TEST_AGENT family): mirror log
    // and status lines to a file so a harness reads results without
    // screen scraping.
    const QByteArray log_path = qgetenv("SNMPB_TEST_AGENT_LOG");
    if (log_path.isEmpty())
        return;
    QFile log(QString::fromLocal8Bit(log_path));
    if (log.open(QIODevice::WriteOnly | QIODevice::Append
                 | QIODevice::Text))
    {
        log.write(line.toUtf8());
        log.write("\n");
    }
}

void AgentSimulatorDialog::Count(const QString &line)
{
    events_->appendPlainText(line);
    MirrorToFixtureLog(line);
    counters_->setText(tr("Requests: %1, answered: %2, dropped: %3")
                           .arg(requests_)
                           .arg(answers_)
                           .arg(requests_ - answers_));
}

void AgentSimulatorDialog::ReadUdp()
{
    // The IPv4 and IPv6 sockets share this handler: the sender is the
    // socket whose datagrams are pending (the wire protocol is
    // address-family-blind, RFC 3417 s3).
    auto *socket = qobject_cast<QUdpSocket *>(sender());
    if (!socket)
        return;
    while (socket->hasPendingDatagrams())
    {
        QByteArray datagram;
        datagram.resize(int(socket->pendingDatagramSize()));
        QHostAddress from;
        quint16 port = 0;
        socket->readDatagram(datagram.data(), datagram.size(), &from, &port);
        Handle(datagram, [socket, from, port](const QByteArray &answer)
               { socket->writeDatagram(answer, from, port); });
    }
}

void AgentSimulatorDialog::AcceptTcp()
{
    auto *server = qobject_cast<QTcpServer *>(sender());
    if (!server)
        return;
    while (server->hasPendingConnections())
    {
        QTcpSocket *socket = server->nextPendingConnection();
        connect(socket, &QObject::destroyed, this, &AgentSimulatorDialog::TcpGone);
        connect(socket, &QTcpSocket::disconnected, socket,
                &QObject::deleteLater);
        connect(socket, &QTcpSocket::readyRead, this,
                &AgentSimulatorDialog::ReadTcp);
    }
}

void AgentSimulatorDialog::ReadTcp()
{
    auto *socket = qobject_cast<QTcpSocket *>(sender());
    if (!socket)
        return;
    tcp_buf_[socket] += socket->readAll();

    // SNMP over TCP is one BER message per segment with no framing bytes
    // (RFC 3417 s3): peel complete messages off the buffer. The framing
    // rules live in AgentSim::NextTcpMessage (unit-tested without
    // sockets); this half only owns the socket reactions.
    QByteArray &buf = tcp_buf_[socket];
    for (;;)
    {
        QByteArray message;
        AgentSim::FrameError error;
        int bad_tag = 0;
        quint64 bad_length = 0;
        const AgentSim::Frame verdict =
            AgentSim::NextTcpMessage(buf, &message, &error,
                                           &bad_tag, &bad_length);
        if (verdict == AgentSim::Frame::NeedMore)
            break;
        if (verdict == AgentSim::Frame::Fatal)
        {
            if (error == AgentSim::FrameError::BadHeader)
                Count(tr("tcp: malformed BER header, connection closed"));
            else
                Count(tr("tcp: not an SNMP message (tag %1, length %2), "
                         "connection closed").arg(bad_tag).arg(bad_length));
            buf.clear();
            socket->close();
            return;
        }
        // QPointer: the delayed-answer path below may outlive the socket
        // (the peer can disconnect while the fault delay runs); a raw
        // capture wrote into freed memory.
        QPointer<QTcpSocket> peer(socket);
        Handle(message, [peer](const QByteArray &answer)
               { if (peer) peer->write(answer); });
    }
}

void AgentSimulatorDialog::TcpGone(QObject *socket)
{
    tcp_buf_.remove(static_cast<QIODevice *>(socket));
}

void AgentSimulatorDialog::Handle(const QByteArray &datagram,
                             const std::function<void(const QByteArray &)>
                                 &send)
{
    requests_++;

    // The decode, the community check, the answer and its encoding are
    // the wire half's (agentsimresponderwire.cpp); this half owns the
    // counters, the log and the send scheduling.
    QByteArray answer;
    QString log;
    bool answered = false;
    AgentSim::HookEvent hook = AgentSim::HookEvent::None;
    AgentSimResponderWire::HandleRequest(
        datagram, view_, quint64(uptime_.elapsed() / 10),
        bulk_cap_->value(), community_->text(), dropEvery_->value(),
        truncate_->isChecked(), requests_, &answer, &log, &answered,
        AgentSimResponderWire::V3Context(), &hook);
    if (!log.isEmpty())
        Count(log);
    if (answer.isEmpty())
        return;

    answers_ += answered ? 1 : 0;
    if (answered && hook != AgentSim::HookEvent::None)
    {
        const bool enabled = hook == AgentSim::HookEvent::Get
            ? hook_get_->isChecked() : hook_set_->isChecked();
        if (enabled)
            SendHookTrap(hook);
    }

    int ms = delay_min_->value();
    if (delay_max_->value() > ms)
        ms = QRandomGenerator::global()->bounded(ms, delay_max_->value() + 1);
    if (ms > 0)
    {
        QTimer::singleShot(ms, this, [send, answer]() { send(answer); });
        return;
    }
    send(answer);
}

AgentSimulatorDialog::~AgentSimulatorDialog()
{
    CloseSendSession();
    CloseHookSession();
}

bool AgentSimulatorDialog::EnsureHookSession(
    const AgentSim::NotificationSpec &spec, QString *error)
{
    if (hook_session_ok_ && hook_spec_ == spec)
        return true;
    CloseHookSession();
    hook_session_ = AgentSimWire::OpenSendSession(spec, nullptr, nullptr,
                                                   error);
    if (!hook_session_)
        return false;
    hook_spec_ = spec;
    hook_session_ok_ = true;
    return true;
}

void AgentSimulatorDialog::CloseHookSession()
{
    if (hook_session_)
        AgentSimWire::CloseSendSession(hook_session_);
    hook_session_ = nullptr;
    hook_session_ok_ = false;
}

bool AgentSimulatorDialog::SendHookTrap(AgentSim::HookEvent event)
{
    const QString kind = event == AgentSim::HookEvent::Get
        ? QStringLiteral("GET") : QStringLiteral("SET");
    AgentSim::NotificationSpec spec;
    QString error;
    if (!BuildSendSpec(&spec, &error))
    {
        Count(tr("Hook: trap on %1 failed: %2").arg(kind, error));
        return false;
    }
    // A hook always emits a trap; an inform would wait for an
    // acknowledgement the responder path does not carry.
    spec.inform = false;
    spec.uptimeCs = uptime_.elapsed() / 10;
    if (!EnsureHookSession(spec, &error))
    {
        Count(tr("Hook: trap on %1 failed: %2").arg(kind, error));
        return false;
    }
    QString build_error;
    struct snmp_pdu *pdu = AgentSim::BuildPdu(spec, &build_error);
    if (!pdu)
    {
        Count(tr("Hook: trap on %1 failed: %2").arg(kind, build_error));
        return false;
    }
    QString send_error;
    if (!AgentSimWire::SendPdu(hook_session_, pdu, &send_error))
    {
        Count(tr("Hook: trap on %1 failed: %2").arg(kind, send_error));
        return false;
    }
    Count(tr("Hook: trap on %1 sent").arg(kind));
    return true;
}

// --- The "Sends traps" section (ADR 0010 stage 2) --------------------


// The app's USM table as the combo's rows. The table is the same one
// the trap receiver authenticates from, so a v3 self-test (send from
// this dialog, receive in the Trap Log) exercises one user record.
void AgentSimulatorDialog::FillUsmUsers()
{
    send_usm_->clear();
    const QStringList names = s_->UPManagerObj()->EngineUserNames();
    for (const QString &name : names)
        send_usm_->addItem(name);
}

// The app's USM table's protocol ints (the historical value space the
// dialogs keep) map onto the sender model's neutral enums; the wire
// layer turns those into net-snmp's OIDs.
AgentSim::AuthProto AgentSimulatorDialog::ToAuthProto(int libProto)
{
    // The store's protocol ints (see USMProfileState): 0 none, then
    // MD5, SHA-1 and the SHA-2 family in strength order.
    switch (libProto)
    {
    case 1:  return AgentSim::AuthProto::Md5;
    case 2:  return AgentSim::AuthProto::Sha1;
    case 3:  return AgentSim::AuthProto::Sha224;
    case 4:  return AgentSim::AuthProto::Sha256;
    case 5:  return AgentSim::AuthProto::Sha384;
    case 6:  return AgentSim::AuthProto::Sha512;
    default: return AgentSim::AuthProto::None;
    }
}

AgentSim::PrivProto AgentSimulatorDialog::ToPrivProto(int libProto)
{
    // The store's ints again: 0 none, 1 DES, then 3DES/IDEA (which the
    // sender model has no form for), then the AES keysizes.
    switch (libProto)
    {
    case 1:  return AgentSim::PrivProto::Des;
    case 4:  return AgentSim::PrivProto::Aes128;
    case 5:  return AgentSim::PrivProto::Aes192;
    case 6:  return AgentSim::PrivProto::Aes256;
    default: return AgentSim::PrivProto::None;
    }
}

// The widgets as a NotificationSpec. The OID fields take what the
// address bar takes (numeric dotted form or a name from the loaded
// MIBs) and resolve to numeric form before anything goes on the wire.
bool AgentSimulatorDialog::BuildSendSpec(AgentSim::NotificationSpec *spec,
                                         QString *error)
{
    switch (send_version_->currentIndex())
    {
    case 0:  spec->version = AgentSim::NotificationVersion::V1;  break;
    case 1:  spec->version = AgentSim::NotificationVersion::V2c; break;
    default: spec->version = AgentSim::NotificationVersion::V3;  break;
    }
    spec->inform = send_inform_->isChecked();
    spec->host = send_host_->text().trimmed();
    spec->port = static_cast<unsigned short>(send_port_->value());

    // The notification: the field is the truth on v2c/v3; on v1 the
    // preset decides the generic/specific pair and the field is the
    // reference display.
    const AgentSim::PresetFields fields = AgentSim::PresetFieldsFor(
        static_cast<AgentSim::Preset>(send_preset_->currentIndex()),
        send_oid_->text(), send_specific_->value());
    spec->generic = fields.generic;
    spec->specific = fields.specific;
    const QString notifyOid =
        s_->MibModuleObj()->ResolveOid(send_oid_->text());
    if (notifyOid.isEmpty())
    {
        *error = tr("The trap OID %1 is neither numeric dotted form nor "
                    "a name in the loaded MIBs.").arg(send_oid_->text());
        return false;
    }
    spec->notifyOid = notifyOid;

    const QString enterprise =
        s_->MibModuleObj()->ResolveOid(send_enterprise_->text());
    if (!send_enterprise_->text().trimmed().isEmpty() && enterprise.isEmpty())
    {
        *error = tr("The enterprise OID %1 is neither numeric dotted "
                    "form nor a name in the loaded MIBs.")
                     .arg(send_enterprise_->text());
        return false;
    }
    spec->enterprise = enterprise;

    if (spec->version == AgentSim::NotificationVersion::V3)
    {
        spec->securityName = send_usm_->currentText();
        spec->securityLevel = send_level_->currentIndex() + 1;
        // The user's material from the app's USM table: the same
        // record the receiver authenticates from.
        // The user's material from the app's USM table (the plain rows
        // the USM manager reads): the same record the receiver
        // authenticates from.
        const auto rows = s_->UPManagerObj()->EngineUsmTable();
        const auto row = std::find_if(rows.cbegin(), rows.cend(),
                                      [&spec](const auto &candidate)
                                      { return candidate.name ==
                                               spec->securityName; });
        if (row == rows.cend())
        {
            *error = tr("The USM user %1 is not in the application's "
                        "user table (USM Profiles).").arg(spec->securityName);
            return false;
        }
        spec->authProto = ToAuthProto(row->authproto);
        spec->privProto = ToPrivProto(row->privproto);
        spec->authPassphrase = QString::fromUtf8(
            row->authpass.constData(), row->authpass.size());
        spec->privPassphrase = QString::fromUtf8(
            row->privpass.constData(), row->privpass.size());
        // The engine identity is the application's own (RFC 3411: an
        // engine retains it; the boot counter keys to it). The engine
        // seam owns the counter file's format.
        if (!spec->inform)
        {
            // Traps are sender-authoritative; an INFORM is receiver-
            // authoritative and must run RFC 5343 discovery instead.
            spec->engineId = SnmpBEngineId::LoadOrCreate();
            QString boots_error;
            spec->boots = qMax(1u, s_->AgentObj()->GetEngine()->BootCounterLoad(
                                       s_->GetBootCounterConfigFile(),
                                       spec->engineId, &boots_error));
            spec->seconds = uptime_.elapsed() / 1000;
        }
    }
    else
        spec->community = send_community_->text();

    spec->uptimeCs = uptime_.elapsed() / 10;

    // The payload: one varbind per line, OID=type:value, the same type
    // letters snmp_add_var parses.
    const QStringList lines =
        send_payload_->toPlainText().split(QLatin1Char('\n'),
                                           Qt::SkipEmptyParts);
    for (const QString &line : lines)
    {
        const int eq = line.indexOf(QLatin1Char('='));
        const int colon = line.indexOf(QLatin1Char(':'), eq + 1);
        if (eq <= 0 || colon <= eq + 1)
        {
            *error = tr("The payload line %1 is not OID=type:value.")
                         .arg(line.trimmed());
            return false;
        }
        AgentSim::Varbind vb;
        vb.oid = s_->MibModuleObj()->ResolveOid(line.left(eq));
        vb.type = line.mid(eq + 1, colon - eq - 1).at(0).toLatin1();
        vb.value = line.mid(colon + 1);
        if (vb.oid.isEmpty())
        {
            *error = tr("The payload OID %1 is neither numeric dotted "
                        "form nor a name in the loaded MIBs.")
                         .arg(line.left(eq).trimmed());
            return false;
        }
        spec->payload.append(vb);
    }

    spec->dropEveryNth = send_drop_->value();
    spec->timeoutSecs = send_timeout_->value();
    spec->retries = send_retries_->value();
    return true;
}

// The sender session: opened for the destination/credential set the
// last build produced, kept for the dialog's lifetime, pumped while
// visible. A changed spec reopens it (snmp_open copies what it needs;
// the fill's own allocations are freed here).
bool AgentSimulatorDialog::EnsureSendSession(
    const AgentSim::NotificationSpec &spec, QString *error)
{
    if (send_session_ok_ && send_spec_ == spec)
        return true;
    CloseSendSession();

    // The net-snmp registry carries the standard skeleton out of the
    // application's own MIB directories (the same files the Library
    // tab parses), the way a stock MIB tool's standard set works.
    send_session_ = AgentSimWire::OpenSendSession(
        spec, this, &AgentSimulatorDialog::SendEventTrampoline, error);
    if (!send_session_)
        return false;
    send_spec_ = spec;
    send_session_ok_ = true;
    send_pump_->start();
    return true;
}

void AgentSimulatorDialog::CloseSendSession()
{
    if (send_session_)
        AgentSimWire::CloseSendSession(send_session_);
    send_session_ = nullptr;
    send_session_ok_ = false;
    send_pump_->stop();
}

void AgentSimulatorDialog::SendEventTrampoline(void *magic,
                                               AgentSimWire::SendEvent event,
                                               int reqid)
{
    auto *self = static_cast<AgentSimulatorDialog *>(magic);
    if (!self)
        return;
    switch (event)
    {
    case AgentSimWire::SendEvent::Acknowledged:
        self->Count(tr("Inform request %1 acknowledged").arg(reqid));
        break;
    case AgentSimWire::SendEvent::TimedOut:
        self->Count(tr("Inform request %1 timed out").arg(reqid));
        break;
    case AgentSimWire::SendEvent::SendFailed:
        self->Count(tr("Inform request %1 could not be sent").arg(reqid));
        break;
    case AgentSimWire::SendEvent::Other:
        break;
    }
}

void AgentSimulatorDialog::SendClicked()
{
    if (sending_)
    {
        // A second click stops the burst; nothing is destroyed, the
        // next tick just sees the flag and the summary is written.
        sending_ = false;
        send_button_->setText(tr("Send"));
        return;
    }

    AgentSim::NotificationSpec spec;
    QString error;
    if (!BuildSendSpec(&spec, &error) ||
        !EnsureSendSession(spec, &error))
    {
        Count(tr("Cannot send: %1").arg(error));
        return;
    }

    sending_ = true;
    send_seq_ = 0;
    send_sent_ = 0;
    send_dropped_ = 0;
    send_button_->setText(tr("Stop"));
    SendTick();
}

void AgentSimulatorDialog::SendTick()
{
    if (!sending_)
        return;
    if (send_seq_ >= send_count_->value())
    {
        FinishSending(tr("Burst finished: %1 sent, %2 dropped of %3")
                          .arg(send_sent_)
                          .arg(send_dropped_)
                          .arg(send_count_->value()));
        return;
    }

    const int seq = ++send_seq_;
    if (!AgentSim::ShouldSend(seq, send_drop_->value()))
    {
        send_dropped_++;
        Count(tr("Notification %1: dropped on purpose").arg(seq));
        QTimer::singleShot(0, this, &AgentSimulatorDialog::SendTick);
        return;
    }

    // The uptime is per send (the receiver's sysUpTime display reads
    // it); the session stays as it was opened.
    AgentSim::NotificationSpec spec = send_spec_;
    spec.uptimeCs = uptime_.elapsed() / 10;
    QString error;
    struct snmp_pdu *pdu = AgentSim::BuildPdu(spec, &error);
    if (!pdu)
    {
        Count(tr("Notification %1: could not be built: %2")
                  .arg(seq).arg(error));
        FinishSending(tr("Burst aborted after %1 sent, %2 dropped")
                          .arg(send_sent_).arg(send_dropped_));
        return;
    }
    QString send_error;
    if (!AgentSimWire::SendPdu(send_session_, pdu, &send_error))
    {
        Count(tr("Notification %1: send failed: %2")
                  .arg(seq).arg(send_error));
    }
    else
    {
        send_sent_++;
        Count(tr("Notification %1 of %2: %3 sent to %4:%5")
                  .arg(seq)
                  .arg(send_count_->value())
                  .arg(spec.inform ? QStringLiteral("inform")
                                   : QStringLiteral("trap"))
                  .arg(send_spec_.host)
                  .arg(send_spec_.port));
    }
    QTimer::singleShot(0, this, &AgentSimulatorDialog::SendTick);
}

void AgentSimulatorDialog::PumpTick()
{
    if (send_session_)
        NetSnmpRuntime::Pump();
}

void AgentSimulatorDialog::FinishSending(const QString &summary)
{
    sending_ = false;
    send_button_->setText(tr("Send"));
    Count(summary);
}

void AgentSimulatorDialog::PrefillNotification(const QString &oid)
{
    if (oid.isEmpty())
        return;
    send_preset_->setCurrentIndex(static_cast<int>(AgentSim::Preset::Custom));
    send_oid_->setText(oid);
    send_oid_->setFocus();
    send_oid_->selectAll();
}

void AgentSimulatorDialog::LoadSavedPresets()
{
    saved_presets_.clear();
    QSettings settings;
    const int count = settings.beginReadArray(QStringLiteral("trapSenderPresets"));
    for (int i = 0; i < count; i++)
    {
        settings.setArrayIndex(i);
        SenderPreset p;
        p.name = settings.value(QStringLiteral("name")).toString();
        p.host = settings.value(QStringLiteral("host")).toString();
        p.port = settings.value(QStringLiteral("port"), 162).toInt();
        p.version = settings.value(QStringLiteral("version"), 1).toInt();
        p.usm = settings.value(QStringLiteral("usm")).toString();
        p.level = settings.value(QStringLiteral("level")).toInt();
        p.preset = settings.value(QStringLiteral("preset"), 6).toInt();
        p.oid = settings.value(QStringLiteral("oid")).toString();
        p.specific = settings.value(QStringLiteral("specific")).toInt();
        p.enterprise = settings.value(QStringLiteral("enterprise")).toString();
        p.inform = settings.value(QStringLiteral("inform"), false).toBool();
        p.payload = settings.value(QStringLiteral("payload")).toString();
        p.timeout = settings.value(QStringLiteral("timeout"), 5).toInt();
        p.retries = settings.value(QStringLiteral("retries"), 2).toInt();
        if (!p.name.isEmpty())
            saved_presets_.append(p);
    }
    settings.endArray();
    FillSavedPresets();
}

void AgentSimulatorDialog::FillSavedPresets()
{
    const QSignalBlocker block(send_saved_);
    send_saved_->clear();
    for (const SenderPreset &p : saved_presets_)
        send_saved_->addItem(p.name);
    send_saved_->setCurrentIndex(-1);
}

void AgentSimulatorDialog::PersistSavedPresets() const
{
    QSettings settings;
    settings.remove(QStringLiteral("trapSenderPresets"));
    settings.beginWriteArray(QStringLiteral("trapSenderPresets"),
                             saved_presets_.size());
    for (int i = 0; i < saved_presets_.size(); i++)
    {
        const SenderPreset &p = saved_presets_.at(i);
        settings.setArrayIndex(i);
        settings.setValue(QStringLiteral("name"), p.name);
        settings.setValue(QStringLiteral("host"), p.host);
        settings.setValue(QStringLiteral("port"), p.port);
        settings.setValue(QStringLiteral("version"), p.version);
        settings.setValue(QStringLiteral("usm"), p.usm);
        settings.setValue(QStringLiteral("level"), p.level);
        settings.setValue(QStringLiteral("preset"), p.preset);
        settings.setValue(QStringLiteral("oid"), p.oid);
        settings.setValue(QStringLiteral("specific"), p.specific);
        settings.setValue(QStringLiteral("enterprise"), p.enterprise);
        settings.setValue(QStringLiteral("inform"), p.inform);
        settings.setValue(QStringLiteral("payload"), p.payload);
        settings.setValue(QStringLiteral("timeout"), p.timeout);
        settings.setValue(QStringLiteral("retries"), p.retries);
    }
    settings.endArray();
}

void AgentSimulatorDialog::ApplySavedPreset(int index)
{
    if (index < 0 || index >= saved_presets_.size())
        return;
    const SenderPreset &p = saved_presets_.at(index);
    send_host_->setText(p.host);
    send_port_->setValue(p.port);
    send_version_->setCurrentIndex(p.version);
    if (p.version == 2)
    {
        FillUsmUsers();
        const int usm = send_usm_->findText(p.usm);
        if (usm >= 0)
            send_usm_->setCurrentIndex(usm);
        send_level_->setCurrentIndex(p.level);
    }
    send_preset_->setCurrentIndex(p.preset);
    send_oid_->setText(p.oid);
    send_specific_->setValue(p.specific);
    send_enterprise_->setText(p.enterprise);
    send_inform_->setChecked(p.inform);
    send_payload_->setPlainText(p.payload);
    send_timeout_->setValue(p.timeout);
    send_retries_->setValue(p.retries);
}

void AgentSimulatorDialog::SaveSavedPreset()
{
    bool ok = false;
    const QString name = QInputDialog::getText(
        this, tr("Saved presets"), tr("Preset name"), QLineEdit::Normal,
        send_saved_->currentText(), &ok).trimmed();
    if (!ok || name.isEmpty())
        return;

    SenderPreset p;
    p.name = name;
    p.host = send_host_->text().trimmed();
    p.port = send_port_->value();
    p.version = send_version_->currentIndex();
    p.usm = send_usm_->currentText();
    p.level = send_level_->currentIndex();
    p.preset = send_preset_->currentIndex();
    p.oid = send_oid_->text().trimmed();
    p.specific = send_specific_->value();
    p.enterprise = send_enterprise_->text().trimmed();
    p.inform = send_inform_->isChecked();
    p.payload = send_payload_->toPlainText();
    p.timeout = send_timeout_->value();
    p.retries = send_retries_->value();

    bool replaced = false;
    for (SenderPreset &existing : saved_presets_)
    {
        if (existing.name == name)
        {
            existing = p;
            replaced = true;
            break;
        }
    }
    if (!replaced)
        saved_presets_.append(p);
    PersistSavedPresets();
    FillSavedPresets();
    const int index = send_saved_->findText(name);
    if (index >= 0)
        send_saved_->setCurrentIndex(index);
}

void AgentSimulatorDialog::DeleteSavedPreset()
{
    const int index = send_saved_->currentIndex();
    if (index < 0 || index >= saved_presets_.size())
        return;
    saved_presets_.removeAt(index);
    PersistSavedPresets();
    FillSavedPresets();
}
