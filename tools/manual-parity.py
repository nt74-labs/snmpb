#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Structural parity between the English manual and each locale.

A translation pass that swallowed a tag (the literal <object> bug),
dropped a list item (the missing test-agent nav entry) or lost a section
shows up here as a tag-count mismatch, not in a browser. <pre> and
<code> content is compared verbatim: only prose is translated; code
blocks, commands and identifiers must survive untouched.

Content checks beyond structure: an existing localized page whose prose
is still the English text has defeated the app's own fallback design
(English is the fallback for pages that do not exist; a copy masquerading
as a translation never lets the fallback happen), and a Greek, Russian,
Ukrainian or Chinese page whose prose carries none of its own script is
English text leaked in. Pages with almost no translatable prose are
exempt from both checks: there is nothing to translate and nothing to
leak.
"""
import glob
import os
import sys
from html.parser import HTMLParser

VERBATIM = ("pre", "code")


class Tally(HTMLParser):
    def __init__(self):
        # convert_charrefs=False so &lt; stays distinguishable from <:
        # the literal-object bug was exactly that confusion.
        super().__init__(convert_charrefs=False)
        self.tags = {}
        self.verbatim = []
        self.prose = []
        self._depth = 0

    def handle_starttag(self, tag, attrs):
        self.tags[tag] = self.tags.get(tag, 0) + 1
        if tag in VERBATIM:
            self._depth += 1

    def handle_endtag(self, tag):
        if tag in VERBATIM and self._depth:
            self._depth -= 1

    def handle_data(self, data):
        if self._depth:
            self.verbatim.append(data)
        else:
            self.prose.append(data)

    @property
    def prose_text(self):
        # Whitespace-insensitive comparison: the translation tools reflow
        # nothing, but copies and hand edits must not pass by padding.
        return " ".join("".join(self.prose).split())

def load(path):
    tally = Tally()
    with open(path, encoding="utf-8") as handle:
        tally.feed(handle.read())
    return tally


failed = False
for locale_dir in sorted(glob.glob("app/manual/l10n/*")):
    lang = os.path.basename(locale_dir)
    for page in sorted(glob.glob("app/manual/*.html")):
        name = os.path.basename(page)
        localized = os.path.join(locale_dir, name)
        if not os.path.exists(localized):
            print(f"{lang}: missing {name}")
            failed = True
            continue
        english, other = load(page), load(localized)
        if english.tags != other.tags:
            diff = {tag: (english.tags.get(tag, 0), other.tags.get(tag, 0))
                    for tag in set(english.tags) | set(other.tags)
                    if english.tags.get(tag, 0) != other.tags.get(tag, 0)}
            print(f"{lang}/{name}: tag counts differ {diff}")
            failed = True
        if english.verbatim != other.verbatim:
            print(f"{lang}/{name}: pre/code content differs from English")
            failed = True

        # Below the structural checks: the prose itself must be a
        # translation. Pages with almost no translatable text are exempt.
        en_prose = english.prose_text
        local_prose = other.prose_text
        if len(en_prose) >= 60:
            if local_prose == en_prose:
                print(f"{lang}/{name}: prose is identical to English "
                      "(untranslated copy; the app would have fallen "
                      "back to this page anyway)")
                failed = True
            script_ranges = {
                "el_GR": [(0x0370, 0x03FF), (0x1F00, 0x1FFF)],
                "ru_RU": [(0x0400, 0x04FF)],
                "uk_UA": [(0x0400, 0x04FF)],
                "zh_CN": [(0x4E00, 0x9FFF), (0x3400, 0x4DBF)],
            }
            if lang in script_ranges:
                has_script = any(
                    any(lo <= ord(c) <= hi for lo, hi in script_ranges[lang])
                    for c in local_prose)
                if not has_script:
                    print(f"{lang}/{name}: no {lang.split('_')[0]} "
                          "characters in the prose (English leaked in?)")
                    failed = True

print("manual parity:", "FAILED" if failed else "ok")
sys.exit(1 if failed else 0)
