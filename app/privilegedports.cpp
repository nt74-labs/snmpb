// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "privilegedports.h"

#include <QByteArray>
#include <QCoreApplication>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QProcess>

#include <QStandardPaths>
#include <QTemporaryDir>
#include <QVector>

#ifdef Q_OS_LINUX
#include <cerrno>
#include <cstring>
#include <linux/magic.h>
#include <poll.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/statfs.h>
#include <sys/un.h>
#include <unistd.h>
#endif

namespace SnmpB
{
namespace PrivilegedPorts
{
namespace
{
QHash<QString, int> acquired;
}

bool ParseSpec(const QString &spec, bool *ipv6, unsigned short *port)
{
    bool isV6 = false;
    QString rest;
    if (spec.startsWith(QStringLiteral("udp6:")))
    {
        isV6 = true;
        rest = spec.mid(5);
    }
    else if (spec.startsWith(QStringLiteral("udp:")))
    {
        rest = spec.mid(4);
    }
    else
    {
        return false;
    }

    QString number = rest;
    const int colon = rest.lastIndexOf(QLatin1Char(':'));
    if (colon >= 0)
    {
        QString host = rest.left(colon);
        number = rest.mid(colon + 1);
        if (isV6)
        {
            if (host.size() < 3 || !host.startsWith(QLatin1Char('[')) ||
                !host.endsWith(QLatin1Char(']')))
                return false;
            host = host.mid(1, host.size() - 2);
        }
        else if (host.contains(QLatin1Char('[')) ||
                 host.contains(QLatin1Char(']')))
        {
            return false;
        }
        if (host.isEmpty())
            return false;
        for (const QChar c : host)
        {
            if (c.isSpace())
                return false;
        }
    }

    if (number.isEmpty() || number.size() > 5)
        return false;
    for (const QChar c : number)
    {
        if (c < QLatin1Char('0') || c > QLatin1Char('9'))
            return false;
    }
    bool ok = false;
    const uint value = number.toUInt(&ok);
    if (!ok || value == 0 || value > 65535)
        return false;

    if (ipv6)
        *ipv6 = isV6;
    if (port)
        *port = static_cast<unsigned short>(value);
    return true;
}

bool SpecIsPrivileged(const QString &spec)
{
    unsigned short port = 0;
    return ParseSpec(spec, nullptr, &port) && port < 1024;
}

QString HelperPath(QTemporaryDir *stage)
{
    Q_UNUSED(stage)
    const QString bundled =
        QDir(QCoreApplication::applicationDirPath())
            .filePath(QStringLiteral("snmpb-porthelper"));
#ifdef Q_OS_LINUX
    /* Root cannot reach a FUSE filesystem mounted by a normal user unless
     * it was mounted with allow_other, and the AppImage runtime mounts
     * without it: pkexec and sudo both fail the helper with "command not
     * found" while the invoking user sees the file fine. Stage a fresh
     * owner-only copy in a new temporary directory before every elevation;
     * a cached copy selected by file size would let another process
     * running as this user substitute the binary that root executes. */
    if (stage && stage->isValid() && QFileInfo(bundled).isExecutable())
    {
        const QString staged =
            stage->filePath(QStringLiteral("snmpb-porthelper"));
        if (QFile::copy(bundled, staged))
        {
            QFile::setPermissions(staged,
                                  QFile::ExeOwner | QFile::ReadOwner
                                      | QFile::WriteOwner);
            return staged;
        }
    }
#endif
    return bundled;
}

void CloseAll()
{
    for (auto it = acquired.cbegin(); it != acquired.cend(); ++it)
    {
#ifdef Q_OS_LINUX
        ::close(it.value());
#endif
    }
    acquired.clear();
}

QHash<QString, int> TakeAll()
{
    QHash<QString, int> taken = acquired;
    acquired.clear();
    return taken;
}

#ifdef Q_OS_LINUX

namespace
{
QString FindExecutableAny(const QString &name,
                          const QStringList &fallbacks)
{
    // Try the fixed system locations before PATH: the elevation tool
    // receives the administrator password on stdin, and a writable
    // directory early in PATH must not be able to supply a fake sudo.
    for (const QString &candidate : fallbacks)
    {
        if (QFileInfo(candidate).isExecutable())
            return candidate;
    }
    return QStandardPaths::findExecutable(name);
}

QString LastLine(const QByteArray &output)
{
    const QStringList lines =
        QString::fromLocal8Bit(output).trimmed().split(QLatin1Char('\n'),
                                                      Qt::SkipEmptyParts);
    return lines.isEmpty() ? QString() : lines.last().trimmed();
}

/* Wait for the helper to connect to our Unix socket, or for the
 * elevating process to end (the password dialog was dismissed, sudo
 * refused, no agent was available).  Polling (not QProcess signals)
 * avoids the race where a fast failure finishes before a nested event
 * loop connects its handlers. */
bool ReceiveHelperConnection(int listen_fd, QProcess &proc, int *conn_fd,
                             int *exit_code, QByteArray *proc_output)
{
    for (;;)
    {
        struct pollfd pfd;
        pfd.fd = listen_fd;
        pfd.events = POLLIN;
        pfd.revents = 0;
        if (::poll(&pfd, 1, 0) > 0 && (pfd.revents & POLLIN) != 0)
        {
            const int accepted =
                ::accept4(listen_fd, nullptr, nullptr, SOCK_CLOEXEC);
            if (accepted >= 0)
            {
                *conn_fd = accepted;
                return true;
            }
        }
        if (proc.waitForFinished(50))
        {
            // The helper may have connected and exited just before the
            // process ended; take one last look at the queue.
            pfd.revents = 0;
            if (::poll(&pfd, 1, 0) > 0 && (pfd.revents & POLLIN) != 0)
            {
                const int accepted =
                    ::accept4(listen_fd, nullptr, nullptr, SOCK_CLOEXEC);
                if (accepted >= 0)
                {
                    *conn_fd = accepted;
                    return true;
                }
            }
            *exit_code = proc.exitCode();
            *proc_output = proc.readAllStandardOutput();
            return false;
        }
    }
}

enum class AttemptKind
{
    Connected,
    Cancelled,
    Failed
};

struct Attempt
{
    AttemptKind kind = AttemptKind::Failed;
    int conn_fd = -1;
    int exit_code = -1;
    QByteArray output;
};

Attempt RunHelperProcess(const QString &program, const QStringList &args,
                         int listen_fd, const QByteArray &stdin_data,
                         bool write_stdin)
{
    Attempt attempt;
    QProcess proc;
    proc.setProcessChannelMode(QProcess::MergedChannels);
    proc.setProgram(program);
    proc.setArguments(args);
    proc.start();
    if (!proc.waitForStarted(5000))
    {
        attempt.output = proc.errorString().toLocal8Bit();
        return attempt;
    }
    if (write_stdin)
    {
        proc.write(stdin_data);
        proc.closeWriteChannel();
    }

    const bool connected = ReceiveHelperConnection(
        listen_fd, proc, &attempt.conn_fd, &attempt.exit_code,
        &attempt.output);
    if (connected)
    {
        if (!proc.waitForFinished(2000))
        {
            proc.kill();
            proc.waitForFinished(1000);
        }
        attempt.kind = AttemptKind::Connected;
        return attempt;
    }

    if (!proc.waitForFinished(2000))
    {
        proc.kill();
        proc.waitForFinished(1000);
    }
    attempt.output += proc.readAllStandardOutput();
    if (attempt.exit_code == 126)
        attempt.kind = AttemptKind::Cancelled;
    return attempt;
}

bool AdoptConnection(int conn_fd, const QStringList &privileged,
                     QString *error)
{
    struct ucred cred;
    socklen_t cred_len = sizeof(cred);
    if (::getsockopt(conn_fd, SOL_SOCKET, SO_PEERCRED, &cred, &cred_len) != 0
        || cred.uid != 0)
    {
        ::close(conn_fd);
        *error = QCoreApplication::translate("PrivilegedPorts", "The privileged-port helper did not run as root.");
        return false;
    }

    char buf[512] = {0};
    struct iovec iov;
    iov.iov_base = buf;
    iov.iov_len = sizeof(buf) - 1;
    char control[CMSG_SPACE(sizeof(int) * 8)];
    std::memset(control, 0, sizeof(control));
    struct msghdr msg;
    std::memset(&msg, 0, sizeof(msg));
    msg.msg_iov = &iov;
    msg.msg_iovlen = 1;
    msg.msg_control = control;
    msg.msg_controllen = sizeof(control);

    const ssize_t received = ::recvmsg(conn_fd, &msg, MSG_CMSG_CLOEXEC);
    ::close(conn_fd);
    if (received <= 0)
    {
        *error = QCoreApplication::translate("PrivilegedPorts", "The privileged-port helper closed the connection without "
                    "an answer.");
        return false;
    }
    buf[received] = '\0';

    QVector<int> fds;
    for (struct cmsghdr *cmsg = CMSG_FIRSTHDR(&msg); cmsg;
         cmsg = CMSG_NXTHDR(&msg, cmsg))
    {
        if (cmsg->cmsg_level != SOL_SOCKET || cmsg->cmsg_type != SCM_RIGHTS)
            continue;
        const int count = static_cast<int>(
            (cmsg->cmsg_len - CMSG_LEN(0)) / sizeof(int));
        const int *data =
            reinterpret_cast<const int *>(CMSG_DATA(cmsg));
        for (int i = 0; i < count; ++i)
            fds.append(data[i]);
    }

    const QString reply = QString::fromLocal8Bit(buf).trimmed();
    if (!reply.startsWith(QStringLiteral("OK")) ||
        fds.size() != privileged.size())
    {
        for (const int fd : fds)
            ::close(fd);
        if (reply.startsWith(QStringLiteral("ERR:")))
            *error = reply.mid(4);
        else
            *error = QCoreApplication::translate("PrivilegedPorts", "The privileged trap port could not be opened.");
        return false;
    }

    for (int i = 0; i < privileged.size(); ++i)
        acquired.insert(privileged.at(i), fds.at(i));
    return true;
}

}  // namespace

bool Acquire(const QStringList &specs, QString *error,
             const PasswordPrompt &askPassword)
{
    CloseAll();

    QStringList privileged;
    for (const QString &spec : specs)
    {
        if (SpecIsPrivileged(spec))
            privileged << spec;
    }
    if (privileged.isEmpty() || ::geteuid() == 0)
        return true;

    QTemporaryDir helper_stage;
    const QString helper = HelperPath(&helper_stage);
    if (!QFileInfo(helper).isExecutable())
    {
        *error = QCoreApplication::translate("PrivilegedPorts", "The privileged-port helper is missing from this "
                    "installation; set another trap port in Preferences, for "
                    "example 10162.");
        return false;
    }

    QString sock_dir = QStandardPaths::writableLocation(
        QStandardPaths::RuntimeLocation);
    if (sock_dir.isEmpty())
        sock_dir = QDir::tempPath();
    const QString sock_path =
        QDir(sock_dir).filePath(QStringLiteral("snmpb-%1.sock")
                                    .arg(QCoreApplication::applicationPid()));
    const QByteArray path_bytes = sock_path.toLocal8Bit();
    if (path_bytes.size() >=
        static_cast<int>(sizeof(static_cast<struct sockaddr_un *>(nullptr)
                                   ->sun_path)))
    {
        *error = QCoreApplication::translate("PrivilegedPorts", "The runtime directory path is too long for the "
                    "privileged-port helper; set another trap port in "
                    "Preferences, for example 10162.");
        return false;
    }

    ::unlink(path_bytes.constData());
    const int listen_fd =
        ::socket(AF_UNIX, SOCK_STREAM | SOCK_CLOEXEC, 0);
    if (listen_fd < 0)
    {
        *error = QCoreApplication::translate("PrivilegedPorts", "The privileged-port helper socket could not be created: "
                    "%1")
                     .arg(QString::fromLocal8Bit(std::strerror(errno)));
        return false;
    }
    struct sockaddr_un addr;
    std::memset(&addr, 0, sizeof(addr));
    addr.sun_family = AF_UNIX;
    std::memcpy(addr.sun_path, path_bytes.constData(),
                static_cast<size_t>(path_bytes.size()));
    if (::bind(listen_fd, reinterpret_cast<struct sockaddr *>(&addr),
               sizeof(addr)) != 0 ||
        ::chmod(path_bytes.constData(), 0600) != 0 ||
        ::listen(listen_fd, 1) != 0)
    {
        *error = QCoreApplication::translate("PrivilegedPorts", "The privileged-port helper socket could not be created: "
                    "%1")
                     .arg(QString::fromLocal8Bit(std::strerror(errno)));
        ::close(listen_fd);
        ::unlink(path_bytes.constData());
        return false;
    }

    struct ListenerCleanup
    {
        int fd;
        QByteArray path;
        ~ListenerCleanup()
        {
            ::close(fd);
            ::unlink(path.constData());
        }
    } cleanup{listen_fd, path_bytes};

    QString last_error;
    const QString pkexec = FindExecutableAny(
        QStringLiteral("pkexec"),
        {QStringLiteral("/usr/bin/pkexec"),
         QStringLiteral("/usr/sbin/pkexec"),
         QStringLiteral("/bin/pkexec"),
         QStringLiteral("/sbin/pkexec")});
    if (!pkexec.isEmpty())
    {
        // --disable-internal-agent: without a registered polkit agent
        // pkexec's own textual agent blocks on /dev/tty, which the GUI
        // cannot show (the menu action looks hung).  Fail fast there and
        // fall back to the sudo password dialog below.
        const QStringList args =
            QStringList() << QStringLiteral("--disable-internal-agent")
                          << helper << sock_path << privileged;
        Attempt attempt = RunHelperProcess(pkexec, args, listen_fd,
                                           QByteArray(), false);
        if (attempt.kind == AttemptKind::Connected)
            return AdoptConnection(attempt.conn_fd, privileged, error);
        if (attempt.exit_code == 126)
        {
            *error = QCoreApplication::translate("PrivilegedPorts", "Authentication was cancelled; the notification "
                        "receiver was not started on the privileged port.");
            return false;
        }
        last_error = LastLine(attempt.output);
    }

    // No usable polkit agent (or no pkexec): ask through sudo, with our
    // own password dialog fed over sudo's stdin.  Cached sudo credentials
    // are tried first so no dialog appears when sudo already has them.
    const QString sudo = FindExecutableAny(
        QStringLiteral("sudo"),
        {QStringLiteral("/usr/bin/sudo"), QStringLiteral("/bin/sudo"),
         QStringLiteral("/usr/sbin/sudo"), QStringLiteral("/sbin/sudo")});
    if (sudo.isEmpty())
    {
        *error = last_error.isEmpty()
                     ? QCoreApplication::translate("PrivilegedPorts", "No password prompt is available: pkexec has no "
                          "authentication agent and sudo was not found; set "
                          "another trap port in Preferences, for example "
                          "10162.")
                     : last_error;
        return false;
    }

    {
        const QStringList args =
            QStringList() << QStringLiteral("-n") << helper << sock_path
                          << privileged;
        Attempt attempt = RunHelperProcess(sudo, args, listen_fd,
                                           QByteArray(), false);
        if (attempt.kind == AttemptKind::Connected)
        {
            return AdoptConnection(attempt.conn_fd, privileged, error);
        }
    }

    const QString prompt =
        QCoreApplication::translate("PrivilegedPorts", "Enter your administrator password to let SnmpB listen on the "
           "privileged trap port.");
    bool ok = false;
    QString password;
    if (askPassword)
        password = askPassword(prompt, &ok);
    if (!askPassword || !ok)
    {
        *error = QCoreApplication::translate("PrivilegedPorts", "Authentication was cancelled; the notification receiver "
                    "was not started on the privileged port.");
        return false;
    }

    QByteArray stdin_data = password.toUtf8();
    stdin_data.append('\n');
    password.fill(QChar());
    const QStringList args =
        QStringList() << QStringLiteral("-S") << QStringLiteral("-p")
                      << QString() << QStringLiteral("--") << helper
                      << sock_path << privileged;
    Attempt attempt = RunHelperProcess(sudo, args, listen_fd, stdin_data,
                                       true);
    stdin_data.fill('\0');
    if (attempt.kind == AttemptKind::Connected)
    {
        return AdoptConnection(attempt.conn_fd, privileged, error);
    }

    const QString detail = LastLine(attempt.output);
    if (detail.isEmpty())
        *error = QCoreApplication::translate("PrivilegedPorts", "The administrator password could not be obtained; the "
                    "notification receiver was not started on the privileged "
                    "port.");
    else
        *error = QCoreApplication::translate("PrivilegedPorts", "The administrator password could not be obtained: %1")
                     .arg(detail);
    return false;
}

#else  // !Q_OS_LINUX

bool Acquire(const QStringList &specs, QString *error,
             const PasswordPrompt &askPassword)
{
    Q_UNUSED(specs)
    Q_UNUSED(askPassword)
    if (error)
        error->clear();
    return true;
}

#endif  // Q_OS_LINUX

}  // namespace PrivilegedPorts
}  // namespace SnmpB
