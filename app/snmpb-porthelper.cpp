/* SPDX-FileCopyrightText: 2026 SnmpB contributors
 * SPDX-License-Identifier: GPL-2.0-or-later
 *
 * The privileged trap-port helper: run as root by the GUI (through pkexec,
 * or through sudo when no polkit agent answers) when the notification
 * receiver is enabled on a port below 1024.  It binds
 * the requested UDP sockets as root, hands the descriptors back over a
 * Unix socket owned by the invoking user, and exits.  No long-lived
 * root process, no shell, no arbitrary operations: the argument grammar
 * is "udp:<port>", "udp:<addr>:<port>", "udp6:<port>" or
 * "udp6:[<addr>]:<port>" with 1 <= port <= 1023.
 */

#ifndef _GNU_SOURCE
#define _GNU_SOURCE
#endif
#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <netinet/in.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/un.h>
#include <unistd.h>

enum
{
    MAX_SPECS = 2
};

typedef struct
{
    int family;
    unsigned short port;
    int has_host;
    struct in_addr v4;
    struct in6_addr v6;
} Spec;

static int parse_spec(const char *text, Spec *out)
{
    const char *rest = NULL;
    int family = AF_INET;

    if (strncmp(text, "udp6:", 5) == 0)
    {
        family = AF_INET6;
        rest = text + 5;
    }
    else if (strncmp(text, "udp:", 4) == 0)
    {
        rest = text + 4;
    }
    else
    {
        return 0;
    }

    memset(out, 0, sizeof(*out));
    out->family = family;

    const char *last_colon = strrchr(rest, ':');
    const char *number = rest;
    if (last_colon != NULL)
    {
        const size_t host_len = (size_t)(last_colon - rest);
        char host[80];
        if (host_len == 0 || host_len >= sizeof(host))
            return 0;
        if (family == AF_INET6)
        {
            if (host_len < 4 || rest[0] != '[' || rest[host_len - 1] != ']')
                return 0;
            const size_t addr_len = host_len - 2;
            memcpy(host, rest + 1, addr_len);
            host[addr_len] = '\0';
            if (inet_pton(AF_INET6, host, &out->v6) != 1)
                return 0;
        }
        else
        {
            memcpy(host, rest, host_len);
            host[host_len] = '\0';
            if (inet_pton(AF_INET, host, &out->v4) != 1)
                return 0;
        }
        out->has_host = 1;
        number = last_colon + 1;
    }

    if (number[0] == '\0' || strlen(number) > 4)
        return 0;
    for (const char *p = number; *p; ++p)
    {
        if (*p < '0' || *p > '9')
            return 0;
    }
    const unsigned long port = strtoul(number, NULL, 10);
    if (port < 1 || port > 1023)
        return 0;

    out->port = (unsigned short)port;
    return 1;
}

static int send_error(int fd, const char *message)
{
    char buf[320];
    snprintf(buf, sizeof(buf), "ERR:%s", message);
    const size_t len = strlen(buf);
    return send(fd, buf, len, 0) >= 0;
}

static int send_ok(int fd, const int *fds, int count)
{
    char payload[2] = {'O', 'K'};
    char control[CMSG_SPACE(sizeof(int) * MAX_SPECS)];
    memset(control, 0, sizeof(control));

    struct iovec iov;
    iov.iov_base = payload;
    iov.iov_len = sizeof(payload);

    struct msghdr msg;
    memset(&msg, 0, sizeof(msg));
    msg.msg_iov = &iov;
    msg.msg_iovlen = 1;
    msg.msg_control = control;
    msg.msg_controllen = CMSG_SPACE(sizeof(int) * (size_t)count);

    struct cmsghdr *cmsg = CMSG_FIRSTHDR(&msg);
    cmsg->cmsg_level = SOL_SOCKET;
    cmsg->cmsg_type = SCM_RIGHTS;
    cmsg->cmsg_len = CMSG_LEN(sizeof(int) * (size_t)count);
    memcpy(CMSG_DATA(cmsg), fds, sizeof(int) * (size_t)count);

    return sendmsg(fd, &msg, 0) == (ssize_t)sizeof(payload);
}

static int parse_uid(const char *text, uid_t *uid)
{
    if (!text || text[0] == '\0' || strlen(text) > 10)
        return 0;
    for (const char *p = text; *p; ++p)
    {
        if (*p < '0' || *p > '9')
            return 0;
    }
    errno = 0;
    const unsigned long value = strtoul(text, NULL, 10);
    if (errno != 0 || value > 0x7fffffffUL)
        return 0;
    *uid = (uid_t)value;
    return 1;
}

int main(int argc, char **argv)
{
    if (argc < 3 || argc > 2 + MAX_SPECS)
    {
        fprintf(stderr, "usage: snmpb-porthelper SOCKET udp:PORT|udp:ADDR:PORT|udp6:PORT|udp6:[ADDR]:PORT...\n");
        return 2;
    }

    Spec specs[MAX_SPECS];
    const int spec_count = argc - 2;
    for (int i = 0; i < spec_count; ++i)
    {
        if (!parse_spec(argv[2 + i], &specs[i]))
        {
            fprintf(stderr, "snmpb-porthelper: invalid listener spec '%s'\n",
                    argv[2 + i]);
            return 2;
        }
        for (int j = 0; j < i; ++j)
        {
            if (specs[j].family == specs[i].family)
            {
                fprintf(stderr, "snmpb-porthelper: duplicate address family\n");
                return 2;
            }
        }
    }

    const char *sock_path = argv[1];
    if (strlen(sock_path) >= sizeof(((struct sockaddr_un *)0)->sun_path))
    {
        fprintf(stderr, "snmpb-porthelper: socket path is too long\n");
        return 2;
    }

    uid_t caller_uid = 0;
    /* The elevating parent vouches for the invoking user: pkexec exports
     * PKEXEC_UID, sudo exports SUDO_UID.  Both are accepted so the GUI's
     * sudo fallback (its own password dialog, used when no polkit agent
     * answers) gets the same socket-ownership proof the pkexec path gets;
     * without this, sudo runs the helper, the helper exits 2, and the
     * correctly typed password can never work. */
    if (!parse_uid(getenv("PKEXEC_UID"), &caller_uid)
        && !parse_uid(getenv("SUDO_UID"), &caller_uid))
    {
        fprintf(stderr, "snmpb-porthelper: neither PKEXEC_UID nor SUDO_UID "
                        "is set\n");
        return 2;
    }

    struct stat st;
    if (lstat(sock_path, &st) != 0 || !S_ISSOCK(st.st_mode) ||
        st.st_uid != caller_uid || (st.st_mode & (S_IWGRP | S_IWOTH)) != 0)
    {
        fprintf(stderr, "snmpb-porthelper: socket path is not owned by the "
                        "invoking user\n");
        return 3;
    }

    const int sock = socket(AF_UNIX, SOCK_STREAM | SOCK_CLOEXEC, 0);
    if (sock < 0)
    {
        fprintf(stderr, "snmpb-porthelper: socket: %s\n", strerror(errno));
        return 3;
    }

    struct sockaddr_un addr;
    memset(&addr, 0, sizeof(addr));
    addr.sun_family = AF_UNIX;
    memcpy(addr.sun_path, sock_path, strlen(sock_path));
    if (connect(sock, (struct sockaddr *)&addr, sizeof(addr)) != 0)
    {
        fprintf(stderr, "snmpb-porthelper: connect: %s\n", strerror(errno));
        close(sock);
        return 3;
    }

    struct ucred peer;
    socklen_t peer_len = sizeof(peer);
    if (getsockopt(sock, SOL_SOCKET, SO_PEERCRED, &peer, &peer_len) != 0 ||
        peer.uid != caller_uid)
    {
        send_error(sock, "the socket peer does not match the invoking user");
        close(sock);
        return 3;
    }

    int fds[MAX_SPECS];
    int fd_count = 0;
    for (int i = 0; i < spec_count; ++i)
    {
        const int fd = socket(specs[i].family, SOCK_DGRAM | SOCK_CLOEXEC, 0);
        if (fd < 0)
        {
            char err[200];
            snprintf(err, sizeof(err), "socket %s: %s", argv[2 + i],
                     strerror(errno));
            send_error(sock, err);
            for (int j = 0; j < fd_count; ++j)
                close(fds[j]);
            close(sock);
            return 1;
        }

        if (specs[i].family == AF_INET6)
        {
            const int one = 1;
            setsockopt(fd, IPPROTO_IPV6, IPV6_V6ONLY, &one, sizeof(one));
        }

        struct sockaddr_storage bound;
        memset(&bound, 0, sizeof(bound));
        socklen_t bound_len = 0;
        if (specs[i].family == AF_INET6)
        {
            struct sockaddr_in6 *a6 = (struct sockaddr_in6 *)&bound;
            a6->sin6_family = AF_INET6;
            a6->sin6_port = htons(specs[i].port);
            a6->sin6_addr = specs[i].has_host ? specs[i].v6 : in6addr_any;
            bound_len = sizeof(*a6);
        }
        else
        {
            struct sockaddr_in *a4 = (struct sockaddr_in *)&bound;
            a4->sin_family = AF_INET;
            a4->sin_port = htons(specs[i].port);
            if (specs[i].has_host)
                a4->sin_addr = specs[i].v4;
            else
                a4->sin_addr.s_addr = htonl(INADDR_ANY);
            bound_len = sizeof(*a4);
        }

        if (bind(fd, (struct sockaddr *)&bound, bound_len) != 0)
        {
            char err[200];
            snprintf(err, sizeof(err), "cannot bind %s: %s", argv[2 + i],
                     strerror(errno));
            close(fd);
            send_error(sock, err);
            for (int j = 0; j < fd_count; ++j)
                close(fds[j]);
            close(sock);
            return 1;
        }
        fds[fd_count++] = fd;
    }

    const int sent = send_ok(sock, fds, fd_count);
    for (int i = 0; i < fd_count; ++i)
        close(fds[i]);
    close(sock);
    if (!sent)
    {
        fprintf(stderr, "snmpb-porthelper: could not hand the sockets back\n");
        return 1;
    }
    return 0;
}
