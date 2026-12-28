#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Audit the translation catalogs.

Failure shapes that have already shipped or nearly shipped:

  * lupdate expands a plural message into one <numerusform> per plural
    category of the locale, and an edit or a refill that stopped halfway
    leaves empty forms or unfinished strings behind;
  * a new UI string lands in the source tree and the template, but the
    localized catalogs are never updated, so the locales silently show
    English (the 2.0.3 discovery strings landed this way).

This audit fails the suite when:

  * a localized catalog lacks a message that the template carries, or
    still carries one the template dropped;
  * every plural message carries exactly nplurals forms for its locale,
    none empty;
  * no unfinished translation remains.

The English reference catalog (snmpb_strings.ts) is intentionally
all-unfinished and is not audited for translation content.
"""
import glob
import sys
import xml.etree.ElementTree as ET

NPLURALS = {"uk_UA": 3, "ru_RU": 3, "zh_CN": 1}
TEMPLATE = "app/l10n/snmpb_strings.ts"


def message_keys(path):
    tree = ET.parse(path)
    keys = set()
    for ctx in tree.getroot().iter("context"):
        context = ctx.findtext("name") or ""
        for msg in ctx.iter("message"):
            keys.add((context, msg.findtext("source") or ""))
    return keys


failed = False
template_keys = message_keys(TEMPLATE)
for path in sorted(glob.glob("app/l10n/snmpb.*_*.ts")):
    lang = path.split(".")[-2]
    n = NPLURALS.get(lang, 2)
    keys = message_keys(path)
    missing = template_keys - keys
    extra = keys - template_keys
    for context, source in sorted(missing):
        print(f"{path}: missing message [{context}] {source[:60]!r}")
        failed = True
    for context, source in sorted(extra):
        print(f"{path}: obsolete message [{context}] {source[:60]!r}")
        failed = True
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



# --- Menu mnemonic audit ---------------------------------------------------
#
# Qt shows an accelerator only when a translated menu item carries an
# ampersand, and two items in the same menu must not claim the same
# letter (Qt matches case-insensitively).  The defects are silent: the
# menu still opens, one item just stops reacting to its key.  So the
# audit derives the menu layout from mainw.ui and, for every localized
# catalog, checks that each item whose English source has a mnemonic
# also has one in the translation, and that no two items of one menu
# collide (case-folded).

def _mnemonic_letters(text):
    # Single & before a character; && is an escaped literal ampersand.
    letters = []
    i = 0
    while i < len(text):
        if text[i] == "&":
            if i + 1 < len(text) and text[i + 1] != "&" and text[i + 1].strip():
                letters.append(text[i + 1].casefold())
            i += 2
            continue
        i += 1
    return letters


def check_mnemonics():
    bad = False
    ui = ET.parse("app/mainw.ui")
    menu_actions = {}
    for widget in ui.iter("widget"):
        if widget.get("class") != "QMenu":
            continue
        acts = [a.get("name") for a in widget.iter("addaction")
                if (a.get("name") or "").startswith("action")]
        menu_actions[widget.get("name")] = acts
    action_source = {}
    for action in ui.iter("action"):
        text = action.find("property[@name='text']/string")
        if text is not None:
            action_source[action.get("name")] = text.text or ""

    for path in sorted(glob.glob("app/l10n/snmpb.*_*.ts")):
        tree = ET.parse(path)
        translated = {}
        for msg in tree.getroot().iter("message"):
            tr = msg.find("translation")
            if tr is not None and tr.text:
                translated[msg.findtext("source") or ""] = tr.text
        for menu, acts in sorted(menu_actions.items()):
            used = {}
            for act in acts:
                source = action_source.get(act)
                if not source:
                    continue
                tr = translated.get(source)
                if tr is None:
                    continue
                en = _mnemonic_letters(source)
                loc = _mnemonic_letters(tr)
                if en and not loc:
                    print(f"{path}: [{menu}] no mnemonic for "
                          f"{act} ({source[:40]!r})")
                    bad = True
                for letter in loc:
                    used.setdefault(letter, []).append(act)
            for letter, acts_seen in sorted(used.items()):
                if len(acts_seen) > 1:
                    print(f"{path}: [{menu}] duplicate mnemonic "
                          f"'{letter}': {acts_seen}")
                    bad = True
    return bad


mnemonic_failed = check_mnemonics()
print("mnemonic audit:", "FAILED" if mnemonic_failed else "ok")
print("l10n audit:", "FAILED" if (failed or mnemonic_failed) else "ok")
sys.exit(1 if (failed or mnemonic_failed) else 0)
