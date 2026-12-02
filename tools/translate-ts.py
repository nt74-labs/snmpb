#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Batch-translate the Qt l10n template through the Clankers inference
# service. The output is a machine draft: every file it produces needs a
# fluent-speaker review before it ships (app/l10n/TRANSLATOR_HOWTO.md).
#
# Pipeline per language: DeepSeek-V4.1-Flash drafts each chunk, GLM-5.3
# reviews the draft against the source and returns corrections. A chunk
# that fails after retries keeps its draft (or stays unfinished), so one
# bad call cannot lose the run. Placeholders (%1, %2, %L1) are checked
# against the source; a mismatched chunk is re-asked, then left empty.
#
# Usage: tools/translate-ts.py [lang ...]   (default: all languages below)
# Reads app/l10n/snmpb_strings.ts, writes app/l10n/snmpb.<locale>.ts.

import concurrent.futures
import json
import html
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import os

# Endpoint and models come from the environment; the script ships with no
# default service, model or key (a committed endpoint is a leak and a
# dependency on one provider's uptime).
BASE = os.environ["SNMPB_TS_API"]
DRAFTER = os.environ["SNMPB_TS_DRAFTER"]
REVIEWER = os.environ["SNMPB_TS_REVIEWER"]
CHUNK = 40
WORKERS = 4

LANGS = {
    "uk_UA": "Ukrainian",
    "zh_CN": "Simplified Chinese (mainland)",
    "ru_RU": "Russian",
    "sv_SE": "Swedish",
    "el_GR": "Greek",
    "fr_FR": "French",
    "it_IT": "Italian",
    "es_ES": "Spanish (Spain)",
    "pt_PT": "Portuguese (Portugal)",
}

SYSTEM = (
    "You translate the user interface of SnmpB, a desktop SNMP MIB "
    "browser (network engineering tool). Translate into {language}. "
    "Rules: keep every placeholder (%1, %2, %L1, ...) exactly as-is and "
    "in a grammatical position; keep protocol terms and SMIv2 keywords "
    "(SNMP, OID, MIB, GETBULK, OBJECT-TYPE, USM, TLS, MD5, SHA-1, AES, "
    "engine ID, community name, timeout, retry) in their standard form "
    "for the target language; keep 'SnmpB' unchanged; keep newlines as "
    "\\n; use the concise register of desktop software, not marketing "
    "prose. Output strict JSON: {{\"t\": [\"...\", ...]}} with exactly "
    "as many strings as the input, in order, no numbering."
)

REVIEW = (
    "You review machine translations of the SnmpB user interface into "
    "{language}. For each numbered pair (source, draft): fix wrong or "
    "unnatural wording, broken grammar, mistranslated network terms, or "
    "a placeholder that moved into a position that breaks the sentence; "
    "keep correct drafts unchanged; never drop or add placeholders. "
    "Output strict JSON: {{\"t\": [\"...\", ...]}} with exactly as many "
    "strings as pairs, in order."
)


def api(model, messages, max_tokens=12000, kwargs=None):
    body = json.dumps({
        "model": model,
        "messages": messages,
        "max_tokens": max_tokens,
        # Reasoning eats max_tokens (the Clankers quirk): a draft is
        # mechanical, so its thinking is off; the reviewer reads at low.
        "chatTemplateKwargs": kwargs or {},
    }).encode()
    last = None
    for attempt in range(4):
        try:
            req = urllib.request.Request(
                BASE, data=body,
                headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=180) as r:
                data = json.load(r)
            return data["choices"][0]["message"]["content"]
        except Exception as e:                    # noqa: BLE001 — retry any
            last = e
            time.sleep(5 * (attempt + 1))
    raise RuntimeError(f"{model} failed after retries: {last}")


def parse_json_array(text, expected):
    # Models wrap JSON in prose or fences despite instructions; find the
    # outermost array.
    m = re.search(r"\{.*\}", text, re.S)
    if not m:
        raise ValueError("no JSON object in reply")
    obj = json.loads(m.group(0))
    arr = obj.get("t")
    if not isinstance(arr, list) or len(arr) != expected:
        raise ValueError(f"expected {expected} strings, got "
                         f"{len(arr) if isinstance(arr, list) else type(arr)}")
    return [str(x) for x in arr]


def placeholders(s):
    return sorted(re.findall(r"%L?\d+", s))


TAG_RE = re.compile(r"<[a-zA-Z/!][^>]*>")


def normalize_richtext(text):
    # Escape angle brackets that sit BETWEEN tags: those are displayed
    # characters (e.g. "Name <mail>"), not markup.
    parts = TAG_RE.split(text)
    tags = TAG_RE.findall(text)
    out = []
    for i, part in enumerate(parts):
        out.append(part.replace("<", "&lt;").replace(">", "&gt;"))
        if i < len(tags):
            out.append(tags[i])
    return "".join(out)


def sanitize(src, text):
    # Models tend to echo markup HTML-escaped inside their JSON strings
    # ("&lt;span ..."), which Qt then renders as visible code. Undo the
    # escaping when the source carries markup, or when the text itself
    # came back escaped.
    if re.search(r"<[a-zA-Z/][^>]*>", src) or "&lt;" in text or "&gt;" in text:
        for _ in range(3):
            new = html.unescape(text)
            if new == text:
                break
            text = new
    if TAG_RE.search(src):
        text = normalize_richtext(text)
    return text


def load_template(path):
    tree = ET.parse(path)
    items = []
    for ctx in tree.getroot().findall("context"):
        name = ctx.findtext("name")
        for msg in ctx.findall("message"):
            src = msg.findtext("source")
            if src:
                items.append((src, msg))
    return tree, items


def translate(lang, pairs):
    srcs = [p[0] for p in pairs]
    user = json.dumps({"strings": srcs}, ensure_ascii=False)
    text = api(DRAFTER, [
        {"role": "system", "content": SYSTEM.format(language=LANGS[lang])},
        {"role": "user", "content": user},
    ], kwargs={"thinking": False, "reasoning_effort": "low"})
    return parse_json_array(text, len(srcs))


def review(lang, pairs, drafts):
    user = json.dumps({"pairs": [[p[0], d] for p, d in zip(pairs, drafts)]},
                      ensure_ascii=False)
    text = api(REVIEWER, [
        {"role": "system", "content": REVIEW.format(language=LANGS[lang])},
        {"role": "user", "content": user},
    ], kwargs={"reasoning_effort": "low"})
    return parse_json_array(text, len(pairs))


def do_chunk(lang, pairs, template_path):
    srcs = [p[0] for p in pairs]
    try:
        drafts = translate(lang, pairs)
    except Exception as e:                        # noqa: BLE001 — keep going
        print(f"{lang}: draft failed: {e}", flush=True)
        return [None] * len(pairs)
    for _ in range(2):
        bad = [i for i, (s, d) in enumerate(zip(srcs, drafts))
               if d is not None and placeholders(s) != placeholders(d)]
        if not bad:
            break
        fix_user = json.dumps({
            "strings": [srcs[i] for i in bad],
            "note": "redo these; keep every %n placeholder"},
            ensure_ascii=False)
        try:
            fixed = parse_json_array(api(DRAFTER, [
                {"role": "system",
                 "content": SYSTEM.format(language=LANGS[lang])},
                {"role": "user", "content": fix_user}]), len(bad))
            for j, i in enumerate(bad):
                drafts[i] = fixed[j]
        except Exception as e:                    # noqa: BLE001
            print(f"{lang}: placeholder retry failed: {e}", flush=True)
            break
    try:
        # Review in half-chunks: the corrected pairs plus GLM's reasoning
        # must fit one reply.
        drafts = list(drafts)
        fixed = []
        for j in range(0, len(pairs), 20):
            fixed.extend(review(lang, pairs[j:j + 20], drafts[j:j + 20]))
        drafts = fixed
        for i, (s, d) in enumerate(zip(srcs, drafts)):
            if d is not None and placeholders(s) != placeholders(d):
                drafts[i] = None                  # reviewer broke it: draft?
    except Exception as e:                        # noqa: BLE001
        print(f"{lang}: review failed, keeping draft: {e}", flush=True)
    return drafts


def main():
    langs = sys.argv[1:] or list(LANGS)
    template = "app/l10n/snmpb_strings.ts"
    tree, items = load_template(template)
    print(f"{len(items)} strings, {len(items) // CHUNK + 1} chunks",
          flush=True)

    for lang in langs:
        chunks = [items[i:i + CHUNK] for i in range(0, len(items), CHUNK)]
        results = [None] * len(chunks)
        with concurrent.futures.ThreadPoolExecutor(WORKERS) as ex:
            futs = {ex.submit(do_chunk, lang, c, template): k
                    for k, c in enumerate(chunks)}
            for f in concurrent.futures.as_completed(futs):
                results[futs[f]] = f.result()
                done = sum(1 for r in results if r is not None)
                print(f"{lang}: {done}/{len(chunks)} chunks", flush=True)

        out = f"app/l10n/snmpb.{lang}.ts"
        # Start from the template so locations stay identical.
        ltree = ET.parse(template)
        root = ltree.getroot()
        root.set("language", lang)
        flat = [d for c in results for d in (c or [])]
        k = 0
        filled = 0
        for msg in root.iter("message"):
            if not msg.findtext("source"):
                continue
            tr = msg.find("translation")
            if tr is None:
                tr = ET.SubElement(msg, "translation")
            text = flat[k] if k < len(flat) else None
            k += 1
            src = msg.findtext("source") or ""
            if text:
                text = sanitize(src, text)
                # Plural messages carry <numerusform> children, not text;
                # lrelease rejects raw %n in a plain translation.
                if msg.get("numerus") == "yes":
                    nf = tr.find("numerusform")
                    if nf is None:
                        nf = ET.SubElement(tr, "numerusform")
                    nf.text = text
                    tr.text = None
                else:
                    tr.text = text
                tr.attrib.pop("type", None)
                filled += 1
            else:
                tr.set("type", "unfinished")
                if not tr.text:
                    tr.text = ""
        ltree.write(out, encoding="utf-8", xml_declaration=True)
        print(f"{lang}: wrote {out} ({filled}/{len(items)} translated)",
              flush=True)


if __name__ == "__main__":
    main()
