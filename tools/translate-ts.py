#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 SnmpB contributors
# SPDX-License-Identifier: GPL-2.0-or-later
#
# Batch-translate the Qt l10n template through an OpenAI-compatible inference
# service. The output is a machine draft: every file it produces needs a
# fluent-speaker review before it ships (app/l10n/TRANSLATOR_HOWTO.md).
#
# Pipeline per language: DeepSeek-V4.1-Flash drafts each chunk, GLM-5.3
# reviews the draft against the source and returns corrections. A chunk
# that fails after retries keeps its draft (or stays unfinished), so one
# bad call cannot lose the run. Placeholders (%1, %2, %L1) are checked
# against the source; a mismatched chunk is re-asked, then left empty.
#
# Plural messages: a numerus="yes" message is expanded into one slot per
# numerus category of the target locale before translation, and the
# writer emits one <numerusform> per slot. The slot counts come from the
# same table ts-audit.py enforces; a refill that collapses them fails
# the audit.
#
# Usage: tools/translate-ts.py [--force] [lang ...]
# (default language list: all languages below). Without --force an existing
# locale file is updated in place and only unfinished messages are sent to
# the model; --force rebuilds the locale from the template.
# Reads app/l10n/snmpb_strings.ts or the existing locale file, writes the locale.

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

# Numerus categories per locale -- the same table ts-audit.py enforces.
# Chinese has no plural inflection; Ukrainian and Russian have three
# (one / few / many).
NPLURALS = {"uk_UA": 3, "ru_RU": 3, "zh_CN": 1}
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
        # Reasoning eats max_tokens (an inference quirk): a draft is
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


def expand(items, nplurals):
    """One translation slot per numerus category: a plural message
    becomes n copies of its source, a plain message one. Returns the
    flat slot list (source, message, form-index) the whole pipeline
    works on."""
    slots = []
    for src, msg in items:
        n = nplurals if msg.get("numerus") == "yes" else 1
        for form in range(n):
            slots.append((src, msg, form))
    return slots


def plural_groups(pairs):
    """Consecutive slots sharing one numerus message: the model must
    return one form per category for them, not n independent strings."""
    groups = []
    i = 0
    while i < len(pairs):
        msg = pairs[i][1]
        n = 1
        while (i + n < len(pairs) and pairs[i + n][1] is msg
               and msg.get("numerus") == "yes"):
            n += 1
        if n > 1:
            groups.append({"first": i, "count": n, "source": pairs[i][0]})
        i += n
    return groups


def translate(lang, pairs):
    srcs = [p[0] for p in pairs]
    payload = {"strings": srcs}
    groups = plural_groups(pairs)
    if groups:
        payload["plural_groups"] = groups
        payload["plural_instruction"] = (
            "Each entry in plural_groups spans count consecutive strings: "
            "they are the numerus forms of ONE message. Return exactly "
            "count strings for those positions, one per category in the "
            "language's canonical order (for example one / few / many), "
            "each keeping %n, differing by grammatical number.")
    user = json.dumps(payload, ensure_ascii=False)
    text = api(DRAFTER, [
        {"role": "system", "content": SYSTEM.format(language=LANGS[lang])},
        {"role": "user", "content": user},
    ], kwargs={"thinking": False, "reasoning_effort": "low"})
    return parse_json_array(text, len(srcs))


def review(lang, pairs, drafts):
    payload = {"pairs": [[p[0], d] for p, d in zip(pairs, drafts)]}
    groups = plural_groups(pairs)
    if groups:
        payload["plural_groups"] = groups
        payload["plural_instruction"] = (
            "Each entry in plural_groups spans count consecutive pairs: "
            "they are the numerus forms of ONE message. Keep exactly count "
            "distinct forms, one per category in the language's canonical "
            "order, each keeping %n.")
    user = json.dumps(payload, ensure_ascii=False)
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


def msg_needs_translation(msg, nplurals):
    tr = msg.find("translation")
    if tr is None:
        return True
    if tr.get("type") == "unfinished":
        return True
    if msg.get("numerus") == "yes":
        forms = tr.findall("numerusform")
        return (len(forms) != nplurals
                or any(not (f.text or "").strip() for f in forms))
    return not (tr.text or "").strip()


def main():
    force = "--force" in sys.argv[1:]
    langs = [a for a in sys.argv[1:] if not a.startswith("--")] or list(LANGS)
    template = "app/l10n/snmpb_strings.ts"

    for lang in langs:
        out = f"app/l10n/snmpb.{lang}.ts"
        incremental = os.path.exists(out) and not force
        source = out if incremental else template
        tree, items = load_template(source)
        nplurals = NPLURALS.get(lang, 2)
        all_slots = expand(items, nplurals)
        if incremental:
            slots = [s for s in all_slots
                     if msg_needs_translation(s[1], nplurals)]
        else:
            slots = all_slots
        print(f"{lang}: {len(items)} strings, {len(slots)} slots to translate",
              flush=True)
        if not slots:
            print(f"{lang}: nothing unfinished in {out}", flush=True)
            continue

        chunks = [slots[i:i + CHUNK] for i in range(0, len(slots), CHUNK)]
        results = [None] * len(chunks)
        with concurrent.futures.ThreadPoolExecutor(WORKERS) as ex:
            futs = {ex.submit(do_chunk, lang, c, template): k
                    for k, c in enumerate(chunks)}
            for f in concurrent.futures.as_completed(futs):
                results[futs[f]] = f.result()
                done = sum(1 for r in results if r is not None)
                print(f"{lang}: {done}/{len(chunks)} chunks", flush=True)

        # Start from the locale tree in incremental mode so locations and
        # reviewed translations stay untouched; --force starts from the
        # template. The slots reference the load-time tree; the file is
        # written from THIS re-parse, so the writer walks the written
        # tree's messages in order and consumes n slots per message --
        # one per numerus category.
        ltree = ET.parse(source)
        root = ltree.getroot()
        root.set("language", lang)
        flat = [d for c in results for d in (c or [])]
        k = 0
        filled = 0
        for msg in root.iter("message"):
            src = msg.findtext("source")
            if not src:
                continue
            n = nplurals if msg.get("numerus") == "yes" else 1
            if incremental and not msg_needs_translation(msg, nplurals):
                continue
            tr = msg.find("translation")
            if tr is None:
                tr = ET.SubElement(msg, "translation")
            texts = [flat[k + i] if k + i < len(flat) else None
                     for i in range(n)]
            k += n
            if all(texts):
                texts = [sanitize(src, t) for t in texts]
                # Plural messages carry <numerusform> children, not text;
                # lrelease rejects raw %n in a plain translation. One child
                # per numerus category, in the locale's canonical order.
                if msg.get("numerus") == "yes":
                    # The template carries one empty <numerusform>; drop
                    # it before writing this locale's forms, or the
                    # counts double up and lrelease misreads the message.
                    for old in tr.findall("numerusform"):
                        tr.remove(old)
                    for text in texts:
                        nf = ET.SubElement(tr, "numerusform")
                        nf.text = text
                    tr.text = None
                else:
                    tr.text = texts[0]
                tr.attrib.pop("type", None)
                filled += 1
            else:
                tr.set("type", "unfinished")
                if not tr.text:
                    tr.text = ""
        ltree.write(out, encoding="utf-8", xml_declaration=True)
        print(f"{lang}: wrote {out} ({filled} translated, {len(items)} messages)",
              flush=True)


if __name__ == "__main__":
    main()
