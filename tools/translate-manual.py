#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
"""Translate the built-in manual (app/manual/*.html) into every locale
that app/l10n carries, reusing the model pair and placeholder discipline
of translate-ts.py.

Text nodes and translatable attributes (alt, title) are extracted with
their markup context, translated in page-sized chunks, and reassembled;
tags, href targets and image sources pass through untouched. Output:
app/manual/l10n/<locale>/<page>.html, one images/ directory per locale
(existing pages are skipped unless --force is passed)
filled by tools/help-shots.sh runs (SNMPB_SHOTS).
"""
import html.parser
import importlib.util
import json
import re
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANUAL = ROOT / "app" / "manual"
OUT = MANUAL / "l10n"
# Tags whose content is not prose: code, pre and their contents stay as-is.
VERBATIM = {"code", "pre"}
ATTRS = {"alt", "title"}

spec = importlib.util.spec_from_file_location(
    "tts", ROOT / "tools" / "translate-ts.py")
tts = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tts)


class Extractor(html.parser.HTMLParser):
    """Splits a page into (translatable text | verbatim markup) segments."""

    def __init__(self):
        # convert_charrefs=False: an entity must survive the round trip.
        # With decoding on, "&lt;object&gt;" arrived in handle_data as a
        # literal "<object>", was emitted as plain text and came back as a
        # real <object> tag in the translated page -- which the browser
        # then swallowed. Entities are re-emitted verbatim instead.
        super().__init__(convert_charrefs=False)
        self.parts = []          # list of (kind, text); kind: t|v
        self.skip_depth = 0
        self.skip_tag = None

    def handle_starttag(self, tag, attrs):
        if self.skip_depth:
            self.skip_depth += 1
            self.parts.append(("v", self.get_starttag_text()))
            return
        if tag in VERBATIM:
            self.skip_depth = 1
            self.skip_tag = tag
        text = self.get_starttag_text()
        # Translatable attributes are pulled out of the verbatim tag and
        # re-emitted after their translated value; otherwise the original
        # (English) value would win the duplicate-attribute fight.
        for name, value in attrs:
            if name in ATTRS and value:
                text = re.sub(r'\s+%s="[^"]*"' % name, "", text)
                # The stripped tag still ends with '>': emit the tag
                # open, the translated attribute, then the close, or the
                # value lands outside the element as bare text.
                close = ">" if text.endswith(">") else ""
                if close:
                    text = text[:-1]
                self.parts.append(("v", text))
                self.parts.append(("a", name))
                self.parts.append(("t", value))
                # The attribute's closing quote rides with the tag close:
                # without it the value swallows ">" and the parser reads
                # the rest of the page as one unterminated tag.
                self.parts.append(("v", '">' if close else '"'))
                return
        self.parts.append(("v", text))

    def handle_endtag(self, tag):
        if self.skip_depth:
            self.parts.append(("v", "</%s>" % tag))
            if tag == self.skip_tag:
                self.skip_depth = 0
                self.skip_tag = None
            return
        self.parts.append(("v", "</%s>" % tag))

    def handle_data(self, data):
        if self.skip_depth or not data.strip():
            self.parts.append(("v", data))
        else:
            self.parts.append(("t", data))

    def handle_comment(self, data):
        self.parts.append(("v", "<!--%s-->" % data))
    def handle_entityref(self, name):
        self.parts.append(("v" if self.skip_depth else "t", "&%s;" % name))

    def handle_charref(self, name):
        self.parts.append(("v" if self.skip_depth else "t", "&#%s;" % name))


    def handle_decl(self, decl):
        self.parts.append(("v", "<!%s>" % decl))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)


def translate_page(lang, page):
    src = (MANUAL / page).read_text(encoding="utf-8")
    ex = Extractor()
    ex.feed(src)
    ex.close()
    idx = [i for i, (k, _) in enumerate(ex.parts) if k in ("t", "a")]
    texts = [ex.parts[i][1] for i in idx if ex.parts[i][0] == "t"]
    if not texts:
        return None
    # Translate in chunks of ~30 strings; keep a per-chunk retry loop.
    out_texts = list(texts)
    import os
    chunk_size = int(os.environ.get('SNMPB_MANUAL_CHUNK', '10'))
    for c in range(0, len(texts), chunk_size):
        chunk = texts[c:c + chunk_size]
        user = json.dumps({"strings": chunk}, ensure_ascii=False)
        drafts = None
        for attempt in range(3):
            try:
                r = tts.api(tts.DRAFTER, [
                    {"role": "system",
                     "content": tts.SYSTEM.format(language=tts.LANGS[lang])},
                    {"role": "user", "content": user}],
                    kwargs={"thinking": False, "reasoning_effort": "low"})
                drafts = tts.parse_json_array(r, len(chunk))
                break
            except Exception as e:                    # noqa: BLE001
                print(page, lang, "draft retry:", e, flush=True)
                time.sleep(5)
        if drafts is None:
            print(page, lang, ": chunk %d failed, keeping English" % c,
                  flush=True)
            continue
        try:
            r = tts.api(tts.REVIEWER, [
                {"role": "system",
                 "content": tts.REVIEW.format(language=tts.LANGS[lang])},
                {"role": "user", "content": json.dumps(
                    {"pairs": list(zip(chunk, drafts))}, ensure_ascii=False)}],
                kwargs={"reasoning_effort": "low"})
            drafts = tts.parse_json_array(r, len(chunk))
        except Exception as e:                        # noqa: BLE001
            print(page, lang, ": review failed, keeping drafts:", e,
                  flush=True)
        for i, d in enumerate(drafts):
            if d:
                out_texts[c + i] = d
    # Reassemble: walk the part list, substituting translated texts in order.
    out = []
    k = 0
    for kind, text in ex.parts:
        if kind == "v":
            out.append(text)
        elif kind == "a":
            out.append(" %s=\"" % text)
        else:
            out.append(out_texts[k])
            k += 1
    result = "".join(out)
    result = result.replace('<html lang="en">',
                            '<html lang="%s">' % lang.split("_")[0])
    return result


def main():
    force = "--force" in sys.argv[1:]
    langs = [a for a in sys.argv[1:] if not a.startswith("--")] \
        or sorted(tts.LANGS)
    pages = sorted(p.name for p in MANUAL.glob("*.html"))
    for lang in langs:
        for page in pages:
            out_dir = OUT / lang
            out_dir.mkdir(parents=True, exist_ok=True)
            out_path = out_dir / page
            if out_path.exists() and not force:
                print(lang, page, "exists, skipping (use --force to rewrite)",
                      flush=True)
                continue
            translated = translate_page(lang, page)
            if translated is None:
                print(lang, page, ": nothing translatable", flush=True)
                continue
            out_path.write_text(translated, encoding="utf-8")
            print(lang, page, "written", flush=True)


if __name__ == "__main__":
    main()
