#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Audit every semantic color the app paints against both theme bases.

Parses the per-theme token values from the sources (detailstyle.cpp,
mibicons.cpp, timeserieschart.cpp), computes WCAG 2.2 contrast ratios
against the theme base (SC 1.4.3 text at 4.5:1; SC 1.4.11 non-text at
3:1), and fails when a token drops below its bar. Also greps for
hardcoded semantic colors outside the token module, so a fix cannot
sil regress with a stray QColor literal.

Usage: run from the repository root (no arguments, no build needed).
"""
import io
import re
import sys

# WCAG 2.2 relative luminance
def luminance(rgb):
    def lin(c):
        c /= 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = rgb
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

def contrast(rgb1, rgb2):
    l1 = luminance(rgb1)
    l2 = luminance(rgb2)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)

# Theme bases: the backgrounds semantic colors sit on.
LIGHT_BASE = (0xff, 0xff, 0xff)   # the app's default light base
DARK_BASE = (0x1d, 0x1d, 0x1d)    # the common dark GQTK/KDE base

# WCAG thresholds
TEXT_MIN = 4.5   # SC 1.4.3 text contrast
NONTTEXT_MIN = 3.0  # SC 1.4.11 non-text contrast

# Parse per-theme QColor pairs from a C++ source block. The pattern:
#   return dark ? QColor(r, g, b) : QColor(r, g, b);
# captures (dark_rgb, light_rgb) as tuples.
QCOLOR_PAIR = re.compile(
    r'return\s+dark\s*\?\s*QColor\((0x[0-9a-fA-F]+),\s*(0x[0-9a-fA-F]+),\s*(0x[0-9a-fA-F]+)\)'
    r'\s*:\s*QColor\((0x[0-9a-fA-F]+),\s*(0x[0-9a-fA-F]+),\s*(0x[0-9a-fA-F]+)\)')

def parse_color_pairs(path):
    """Yield (function_or_context, dark_rgb, light_rgb) from a .cpp file."""
    src = io.open(path, encoding="utf-8").read()
    # Walk backwards from each match to find the enclosing function name
    results = []
    for m in QCOLOR_PAIR.finditer(src):
        dark_rgb = tuple(int(v, 16) for v in m.group(1, 2, 3))
        light_rgb = tuple(int(v, 16) for v in m.group(4, 5, 6))
        # Find the function name before this return
        before = src[:m.start()]
        fn_match = re.findall(r'QColor\s+(\w+)\s*\(', before)
        name = fn_match[-1] if fn_match else "unknown"
        results.append((name, dark_rgb, light_rgb))
    return results

def parse_palette(path, varname):
    """Parse a const QColor array from a .cpp file."""
    src = io.open(path, encoding="utf-8").read()
    pattern = re.compile(
        r'const\s+QColor\s+' + varname + r'\[8\]\s*=\s*\{(.*?)\};',
        re.S)
    m = pattern.search(src)
    if not m:
        return []
    colors = []
    for cm in re.finditer(
            r'QColor\((0x[0-9a-fA-F]+),\s*(0x[0-9a-fA-F]+),\s*(0x[0-9a-fA-F]+)\)',
            m.group(1)):
        colors.append(tuple(int(v, 16) for v in cm.group(1, 2, 3)))
    return colors

def check_token(name, dark_rgb, light_rgb, threshold, is_text=True):
    """Check both theme values against their base. Returns problem list."""
    problems = []
    kind = "text" if is_text else "non-text"
    dc = contrast(dark_rgb, DARK_BASE)
    lc = contrast(light_rgb, LIGHT_BASE)
    if dc < threshold:
        problems.append(f"{name}: dark value {dark_rgb} is {dc:.2f}:1 "
                        f"against the dark base (needs {threshold}:1, {kind})")
    if lc < threshold:
        problems.append(f"{name}: light value {light_rgb} is {lc:.2f}:1 "
                        f"against the light base (needs {threshold}:1, {kind})")
    return problems

# Known hardcoded semantic hex values that should live in the token
# module. Any of these appearing outside detailstyle.cpp is a regression.
STRAY_SEMANTIC = {
    "#b71c1c": "error red",
    "#2e7d32": "ok green",
    "#d93025": "error red",
    "#b26a00": "warning orange",
    "#1a73e8": "info blue",
}

def check_stray_colors():
    """Grep app sources for hardcoded semantic colors outside the tokens."""
    import glob
    problems = []
    for path in sorted(glob.glob("app/*.cpp")):
        if "detailstyle" in path:
            continue
        for n, line in enumerate(
                io.open(path, encoding="utf-8", errors="replace").read()
                .splitlines(), 1):
            for hexval, meaning in STRAY_SEMANTIC.items():
                if hexval in line and "return" not in line.split("//")[0]:
                    problems.append(f"{path}:{n}: hardcoded {meaning} "
                                    f"{hexval} outside the token module")
    return problems

def main():
    problems = []

    # 1. detailstyle.cpp text tokens (4.5:1)
    for name, dark_rgb, light_rgb in parse_color_pairs("app/detailstyle.cpp"):
        # Diff* functions are row-background tints, not text colors; the
        # text that sits on them inherits the theme's own contrast. They
        # carry a text marker (+, -, ~) so the tint is never the only
        # signal, and their readability depends on the text-on-tint pair
        # rather than the tint-on-base pair alone.
        if name.startswith("Diff"):
            continue
        problems.extend(check_token(name, dark_rgb, light_rgb, TEXT_MIN,
                                    is_text=True))

    # 2. mibicons.cpp KindHue non-text tokens (3:1)
    for name, dark_rgb, light_rgb in parse_color_pairs("app/mibicons.cpp"):
        problems.extend(check_token(name, dark_rgb, light_rgb, NONTTEXT_MIN,
                                    is_text=False))

    # 3. timeserieschart.cpp palettes (non-text, 3:1)
    light_pal = parse_palette("app/timeserieschart.cpp", "kPaletteLight")
    dark_pal = parse_palette("app/timeserieschart.cpp", "kPaletteDark")
    names = ["orange", "sky blue", "bluish green", "vermilion",
             "reddish purple", "yellow", "blue", "grey"]
    for i, (lc, dc) in enumerate(zip(light_pal, dark_pal)):
        problems.extend(
            check_token(f"chart series {names[i]}", dc, lc, NONTTEXT_MIN,
                        is_text=False))

    # 4. Stray hardcoded semantic colors
    problems.extend(check_stray_colors())

    print("color audit:", "FAILED" if problems else "ok")
    for p in problems:
        print("  -", p)
    return 1 if problems else 0

if __name__ == "__main__":
    sys.exit(main())
