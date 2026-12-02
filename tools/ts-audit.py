#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Audit the translation catalogs.

Two failure shapes have already shipped once each: lupdate expands a
plural message into one <numerusform> per plural category of the locale,
and an edit or a refill that stopped halfway leaves empty forms or
unfinished strings behind - invisible until one locale renders the wrong
plural at runtime. This audit fails the suite instead:

  * every plural message carries exactly nplurals forms for its locale,
    none empty;
  * no unfinished translation remains.

The English reference catalog (snmpb_strings.ts) is intentionally
all-unfinished and is not audited.
"""
import glob
import sys
import xml.etree.ElementTree as ET

NPLURALS = {"uk_UA": 3, "ru_RU": 3, "zh_CN": 1}

failed = False
for path in sorted(glob.glob("app/l10n/snmpb.*_*.ts")):
    lang = path.split(".")[-2]
    n = NPLURALS.get(lang, 2)
    tree = ET.parse(path)
    for ctx in tree.getroot().iter("context"):
        for msg in ctx.iter("message"):
            tr = msg.find("translation")
            if tr is None:
                continue
            source = (msg.find("source").text or "")[:40]
            if msg.get("numerus"):
                forms = tr.findall("numerusform")
                if len(forms) != n:
                    print(f"{path}: plural {source!r} has {len(forms)} "
                          f"forms, expected {n}")
                    failed = True
                for form in forms:
                    if not (form.text or "").strip():
                        print(f"{path}: empty plural form in {source!r}")
                        failed = True
            elif tr.get("type") == "unfinished":
                print(f"{path}: unfinished translation for {source!r}")
                failed = True

print("l10n audit:", "FAILED" if failed else "ok")
sys.exit(1 if failed else 0)
