// SPDX-FileCopyrightText: 2026 SnmpB contributors
// SPDX-License-Identifier: GPL-2.0-or-later

#include "privilegedports.h"

#include <QByteArray>
#include <QVector>

#include <QCoreApplication>
#include <QDir>
#include <QEventLoop>
#include <QFileInfo>
#include <QProcess>
#include <QSocketNotifier>
#include <QStandardPaths>

#ifdef Q_OS_LINUX
#include <cerrno>
#include <cstring>
#include <sys/socket.h>
#include <sys/stat.h>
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
    QString number;
    if (spec.startsWith(QStringLiteral("udp6:")))
    {
        isV6 = true;
        number = spec.mid(5);
    }
    else if (spec.startsWith(QStringLiteral("udp:")))
    {
        number = spec.mid(4);
    }
    else
    {
        return false;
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

QString HelperPath()
{
    return QDir(QCoreApplication::applicationDirPath())
        .filePath(QStringLiteral("snmpb-porthelper"));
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
QString Tr(const char *text)
{
    return QCoreApplication::translate("PrivilegedPorts", text);
}

/* Wait for the helper to connect to our Unix socket, or for the pkexec
 * process to end (the password dialog was dismissed or refused).  The
 * nested event loop keeps the desktop responsive while the polkit agent
 * shows its own dialog. */
bool ReceiveHelperConnection(int listen_fd, QProcess &proc, int *conn_fd,
                             int *exit_code, QByteArray *proc_output)
{
    QEventLoop loop;
    int accepted = -1;
    bool proc_finished = false;

    QSocketNotifier notifier(listen_fd, QSocketNotifier::Read);
    QObject::connect(&notifier, &QSocketNotifier::activated, &loop,
                     [&]()
                     {
                         accepted = ::accept4(listen_fd, nullptr, nullptr,
                                              SOCK_CLOEXEC);
                         if (accepted >= 0)
                             loop.quit();
                     });
    QObject::connect(&proc, &QProcess::finished, &loop,
                     [&](int code, QProcess::ExitStatus)
                     {
                         if (accepted < 0)
                             accepted = ::accept4(listen_fd, nullptr, nullptr,
                                                  SOCK_CLOEXEC);
                         proc_finished = true;
                         *exit_code = code;
                         loop.quit();
                     });
    QObject::connect(&proc, &QProcess::errorOccurred, &loop,
                     [&](QProcess::ProcessError)
                     {
                         if (accepted < 0)
                             accepted = ::accept4(listen_fd, nullptr, nullptr,
                                                  SOCK_CLOEXEC);
                         proc_finished = true;
                         loop.quit();
                     });

    loop.exec();
    *conn_fd = accepted;
    if (proc_finished)
        *proc_output = proc.readAllStandardOutput();
    return accepted >= 0;
}


bool PkexecMessage(int exit_code, const QByteArray &output, QString *error)
{
    if (exit_code == 126)
    {
        *error = Tr("Authentication was cancelled; the notification "
                    "receiver was not started on the privileged port.");
        return true;
    }
    if (exit_code == 127)
    {
        *error = Tr("The administrator password could not be obtained; the "
                    "notification receiver was not started on the privileged "
                    "port.");
        return true;
    }
    const QString text = QString::fromLocal8Bit(output).trimmed();
    if (!text.isEmpty())
    {
        *error = Tr("The privileged trap port could not be opened: %1")
                     .arg(text);
        return true;
    }
    return false;
}

}  // namespace

bool Acquire(const QStringList &specs, QString *error)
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

    const QString helper = HelperPath();
    if (!QFileInfo(helper).isExecutable())
    {
        *error = Tr("The privileged-port helper is missing from this "
                    "installation; set another trap port in Preferences, for "
                    "example 10162.");
        return false;
    }
    const QString pkexec = QStandardPaths::findExecutable(
        QStringLiteral("pkexec"));
    if (pkexec.isEmpty())
    {
        *error = Tr("pkexec is not available, so the privileged trap port "
                    "cannot be opened; set another trap port in Preferences, "
                    "for example 10162.");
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
        *error = Tr("The runtime directory path is too long for the "
                    "privileged-port helper; set another trap port in "
                    "Preferences, for example 10162.");
        return false;
    }

    ::unlink(path_bytes.constData());
    const int listen_fd =
        ::socket(AF_UNIX, SOCK_STREAM | SOCK_CLOEXEC, 0);
    if (listen_fd < 0)
    {
        *error = Tr("The privileged-port helper socket could not be created: "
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
        *error = Tr("The privileged-port helper socket could not be created: "
                    "%1")
                     .arg(QString::fromLocal8Bit(std::strerror(errno)));
        ::close(listen_fd);
        ::unlink(path_bytes.constData());
        return false;
    }

    QProcess proc;
    proc.setProcessChannelMode(QProcess::MergedChannels);
    proc.setProgram(pkexec);
    proc.setArguments(QStringList() << helper << sock_path << privileged);
    proc.start();
    if (!proc.waitForStarted(5000))
    {
        *error = Tr("pkexec could not be started: %1").arg(proc.errorString());
        ::close(listen_fd);
        ::unlink(path_bytes.constData());
        return false;
    }

    int conn_fd = -1;
    int exit_code = -1;
    QByteArray proc_output;
    const bool connected = ReceiveHelperConnection(
        listen_fd, proc, &conn_fd, &exit_code, &proc_output);
    ::close(listen_fd);
    ::unlink(path_bytes.constData());

    if (!connected)
    {
        if (!proc.waitForFinished(2000))
            proc.kill();
        proc_output += proc.readAllStandardOutput();
        if (!PkexecMessage(exit_code, proc_output, error))
            *error = Tr("The privileged-port helper did not start; set "
                        "another trap port in Preferences, for example "
                        "10162.");
        return false;
    }

    struct ucred cred;
    socklen_t cred_len = sizeof(cred);
    if (::getsockopt(conn_fd, SOL_SOCKET, SO_PEERCRED, &cred, &cred_len) != 0
        || cred.uid != 0)
    {
        ::close(conn_fd);
        *error = Tr("The privileged-port helper did not run as root.");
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
    if (received <= 0)
    {
        ::close(conn_fd);
        proc.waitForFinished(2000);
        *error = Tr("The privileged-port helper closed the connection without "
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
    ::close(conn_fd);
    proc.waitForFinished(2000);

    const QString reply = QString::fromLocal8Bit(buf).trimmed();
    if (!reply.startsWith(QStringLiteral("OK")) ||
        fds.size() != privileged.size())
    {
        for (const int fd : fds)
            ::close(fd);
        if (reply.startsWith(QStringLiteral("ERR:")))
            *error = reply.mid(4);
        else
            *error = Tr("The privileged trap port could not be opened.");
        return false;
    }

    for (int i = 0; i < privileged.size(); ++i)
        acquired.insert(privileged.at(i), fds.at(i));
    return true;
}

#else  // !Q_OS_LINUX

bool Acquire(const QStringList &specs, QString *error)
{
    Q_UNUSED(specs)
    if (error)
        error->clear();
    return true;
}

#endif  // Q_OS_LINUX

}  // namespace PrivilegedPorts
}  // namespace SnmpB
