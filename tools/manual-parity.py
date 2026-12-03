#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Structural parity between the English manual and each locale.

A translation pass that swallowed a tag (the literal <object> bug),
dropped a list item (the missing test-agent nav entry) or lost a section
shows up here as a tag-count mismatch, not in a browser. <pre> and
<code> content is compared verbatim: only prose is translated; code
blocks, commands and identifiers must survive untouched.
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

print("manual parity:", "FAILED" if failed else "ok")
sys.exit(1 if failed else 0)
