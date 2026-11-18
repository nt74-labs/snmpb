#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Regenerate the SnmpB icon artefacts from app/images/snmpb.svg.

    tools/make-icons.py

The SVG is the only master.  This script produces the three raster forms the
platforms need -- macOS .icns, Windows .ico and a PNG set -- so that a change
to the master is one command away from every package.

Requires rsvg-convert (librsvg) and iconutil (macOS).  Both are build-time
tools only; nothing here is needed to build SnmpB itself.
"""

import struct
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MASTER = ROOT / "app" / "images" / "snmpb.svg"
IMAGES = MASTER.parent

# The only plain PNG the build consumes: snmpb.qrc loads it for the window
# icon and the Linux install puts it in hicolor/512x512.  512 keeps the window
# icon crisp on a Retina display without shipping a ladder of loose copies --
# the scalable SVG covers every other size, and the platform archives carry
# their own frames.
PNG_SIZE = 512

# macOS wants a full ladder up to 1024 (512@2x); anything less looks soft in
# the Dock on a Retina display.
ICNS_SIZES = (
    ("icon_16x16.png", 16),
    ("icon_16x16@2x.png", 32),
    ("icon_32x32.png", 32),
    ("icon_32x32@2x.png", 64),
    ("icon_128x128.png", 128),
    ("icon_128x128@2x.png", 256),
    ("icon_256x256.png", 256),
    ("icon_256x256@2x.png", 512),
    ("icon_512x512.png", 512),
    ("icon_512x512@2x.png", 1024),
)

ICO_SIZES = (16, 24, 32, 48, 64, 128, 256)


def render(size, out):
    subprocess.run(
        ["rsvg-convert", "-w", str(size), "-h", str(size), str(MASTER), "-o", str(out)],
        check=True,
    )


def build_icns(tmp):
    iconset = tmp / "snmpb.iconset"
    iconset.mkdir()
    for name, size in ICNS_SIZES:
        render(size, iconset / name)
    subprocess.run(
        ["iconutil", "-c", "icns", str(iconset), "-o", str(IMAGES / "snmpb.icns")],
        check=True,
    )


def build_ico(tmp):
    """Pack PNG frames into an .ico without needing Pillow or ImageMagick.

    Every entry is stored PNG-compressed, which Vista and later accept; the
    256 px frame must carry width/height 0 in the directory, per the format.
    """
    blobs = []
    for size in ICO_SIZES:
        path = tmp / f"ico-{size}.png"
        render(size, path)
        blobs.append((size, path.read_bytes()))

    header = struct.pack("<HHH", 0, 1, len(blobs))
    offset = len(header) + 16 * len(blobs)
    entries = b""
    for size, data in blobs:
        dim = 0 if size >= 256 else size
        entries += struct.pack("<BBBBHHII", dim, dim, 0, 0, 1, 32, len(data), offset)
        offset += len(data)

    (IMAGES / "snmpb.ico").write_bytes(header + entries + b"".join(d for _, d in blobs))


def build_png():
    render(PNG_SIZE, IMAGES / "snmpb.png")


def main():
    if not MASTER.exists():
        sys.exit(f"missing master icon: {MASTER}")

    build_png()
    with tempfile.TemporaryDirectory() as tmp:
        build_icns(Path(tmp))
        build_ico(Path(tmp))

    print("wrote snmpb.png, snmpb.icns, snmpb.ico")


if __name__ == "__main__":
    main()
