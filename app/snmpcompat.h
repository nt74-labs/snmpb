// SPDX-FileCopyrightText: 2026 Nikos Toutountzoglou
// SPDX-License-Identifier: GPL-2.0-or-later
#ifndef SNMPCOMPAT_H
#define SNMPCOMPAT_H

/*
 * Compile-time adaptation to the two snmp++ 4.0.x flavours in the wild.
 *
 * The published 4.0.2 tarball does not have Counter64::c64_to_ll() /
 * Counter64::ll_to_c64() (static helpers), while the newer 4.0.x snapshots that
 * distribution packages ship do.
 *
 * Pinning a vendor tarball would force us to patch it, which is exactly what we
 * do not want for reproducible AppImage/DMG/MSI builds. So detect the members
 * at compile time and fall back to an equivalent that exists in both.
 *
 * The detection lives in function templates on purpose: a plain `if constexpr`
 * in a non-template function still type-checks the discarded branch, so the
 * missing member would be an error even in the branch that is never taken.
 */

#include <type_traits>
#include <utility>

#include <snmp_pp/snmp_pp.h>
#include <snmp_pp/ctr64.h>

namespace snmpb
{

template <class...>
struct make_void { typedef void type; };

template <class... T>
using void_t = typename make_void<T...>::type;

template <class C, class = void>
struct has_ll_helpers : std::false_type {};

template <class C>
struct has_ll_helpers<C, void_t<
    decltype(C::c64_to_ll(std::declval<const C &>())),
    decltype(C::ll_to_c64(std::declval<const pp_uint64 &>()))>> : std::true_type {};

template <class C>
inline unsigned long long Counter64ToULL(const C &counter)
{
    if constexpr (has_ll_helpers<C>::value)
        return static_cast<unsigned long long>(C::c64_to_ll(counter));
    else
        return static_cast<unsigned long long>(static_cast<pp_uint64>(counter));
}

template <class C>
inline C ULLToCounter64(unsigned long long value)
{
    if constexpr (has_ll_helpers<C>::value)
        return C::ll_to_c64(static_cast<pp_uint64>(value));
    else
    {
        C counter;
        counter = static_cast<pp_uint64>(value);
        return counter;
    }
}

// The TCP client fix (patches/snmp++/0001-tcp-client-reconnect.patch) adds
// set_connect_timeout(). Detect it so the application still builds against an
// unpatched 4.0.2, where TCP keeps the library's blocking connect and the
// wrong-target reuse; the build script and ADR 0007 make the patch the
// supported configuration.
template <class T, class = void>
struct has_connect_timeout : std::false_type {};

template <class T>
struct has_connect_timeout<T, void_t<decltype(std::declval<T &>().set_connect_timeout(1u))>>
    : std::true_type {};

template <class T>
inline void SetConnectTimeout(T *mapping, unsigned int milliseconds)
{
    if constexpr (has_connect_timeout<T>::value)
        mapping->set_connect_timeout(milliseconds);
    else
    {
        (void)mapping;      // no timeout setter on this transport: nothing to tune
        (void)milliseconds;
    }
}

// The TCP receive-timeout fix (patches/snmp++/0011-tcp-receive-timeout.patch)
// adds set_receive_timeout(). Same detection pattern as the connect timeout:
// against an unpatched 4.0.2 the stalled-peer hang stays the library's
// behaviour, the supported configuration is the patch stack.
template <class T, class = void>
struct has_receive_timeout : std::false_type {};

template <class T>
struct has_receive_timeout<T, void_t<decltype(std::declval<T &>().set_receive_timeout(1u))>>
    : std::true_type {};

template <class T>
inline void SetReceiveTimeout(T *mapping, unsigned int milliseconds)
{
    if constexpr (has_receive_timeout<T>::value)
        mapping->set_receive_timeout(milliseconds);
    else
    {
        (void)mapping;      // no receive-timeout setter on this transport
        (void)milliseconds;
    }
}

} // namespace snmpb

#endif // SNMPCOMPAT_H
