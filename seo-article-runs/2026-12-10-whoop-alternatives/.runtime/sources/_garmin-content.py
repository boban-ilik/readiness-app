#!/usr/bin/env python3
"""Deterministic extractor for Garmin Technology and Garmin Connect+ pages (no model involved).
These pages carry their body in an embedded `var content = {...}` JSON object (Contentful entries) that the
page script renders. This script prints, in document order, every text field under `pageContent`
whose field name is content, text, title, heading, header, copy, body, subhead or kickerText (internal names, descriptions, ids, alt text and navigation link labels are skipped). The rendered page was not viewed.
usage: python3 _garmin-content.py <raw.html> <out.md> <header text>
"""
import sys, json, re, os
SKIP_KEYS = {"internalName", "sys", "metadata", "startDate", "endDate", "id", "contentType", "locale", "space", "environment"}
TEXT_KEYS_ORDER = None

def main():
    raw, outp, header = sys.argv[1:4]
    h = open(raw, encoding="utf-8", errors="replace").read()
    m = re.search(r"var content = ", h)
    d, _ = json.JSONDecoder().raw_decode(h[m.end():])
    out = []
    seen = set()
    def rec(o, key=None):
        if isinstance(o, dict):
            for k, v in o.items():
                if k in SKIP_KEYS:
                    continue
                rec(v, k)
        elif isinstance(o, list):
            for v in o:
                rec(v, key)
        elif isinstance(o, str):
            s = o.strip()
            if not s or re.match(r"^(https?:)?//\S+$", s) or re.match(r"^[\w./-]+\.(jpg|png|svg|webp|mp4)$", s):
                return
            if len(s) < 3 or re.match(r"^[A-Za-z0-9_-]{15,}$", s):
                return
            if key not in ("content", "text", "title", "heading", "header", "copy", "body", "subhead", "kickerText"):
                return
            line = "[%s] %s" % (key, s)
            if line in seen:
                return
            seen.add(line)
            out.append(line)
    rec(d.get("pageContent", d))
    body = "\n\n".join(out)
    with open(outp, "w", encoding="utf-8") as f:
        f.write("<!-- capture: %s | extraction: deterministic, text fields of the page's embedded `var content` JSON under pageContent, each prefixed with its field name in [brackets] (script _garmin-content.py), no model summarisation; the rendered page was not viewed, so layout and visibility of each string are not confirmed -->\n\n%s\n" % (header, body))
    print(os.path.basename(outp), len(body.split()), "words")
main()
