#!/usr/bin/env python3
"""Deterministic capture builder (no model involved), run 2026-12-10-whoop-alternatives.
Reads raw HTML fetched by curl, removes elements hidden from sighted readers
(class visuallyhidden / visually-hidden / a11y / sr-only / hidden attr, aria-hidden=true,
inline display:none), then converts the chosen root element to Markdown-ish text with
_extract-html-to-text.py.
usage: python3 _capture.py <raw.html> <out.md> <css-selector> <header text> [--keep-header] [--start MARK] [--end MARK]
"""
import importlib.util, re, sys, os
from bs4 import BeautifulSoup

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("h2md", os.path.join(HERE, "_extract-html-to-text.py"))
h2md = importlib.util.module_from_spec(spec)
spec.loader.exec_module(h2md)

HIDDEN_CLASS = re.compile(r"(^|\s)(visuallyhidden|visually-hidden|a11y|sr-only|screen-reader-text)(\s|$)")


def strip_hidden(soup):
    n = 0
    for el in list(soup.find_all(True)):
        if el.parent is None or el.attrs is None:
            continue
        cls = " ".join(el.get("class", []))
        style = (el.get("style") or "").replace(" ", "")
        if HIDDEN_CLASS.search(cls) or el.get("aria-hidden") == "true" or "display:none" in style or el.has_attr("hidden"):
            el.decompose()
            n += 1
    return n


def main():
    a = sys.argv[1:]
    raw, out, selector, header = a[0], a[1], a[2], a[3]
    keep_header = "--keep-header" in a
    start = a[a.index("--start") + 1] if "--start" in a else None
    end = a[a.index("--end") + 1] if "--end" in a else None
    html = open(raw, encoding="utf-8", errors="replace").read()
    soup = BeautifulSoup(html, "lxml")
    removed = strip_hidden(soup)
    root = soup.select(selector)
    if not root:
        raise SystemExit("selector not found: %s in %s" % (selector, raw))
    root = root[0]
    if keep_header:
        for h in root.find_all("header"):
            h.name = "div"
    lines = []
    h2md.walk(root, lines)
    text = "\n".join(lines)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    if start:
        i = text.find(start)
        if i < 0:
            raise SystemExit("start marker not found: %r" % start)
        text = text[i:]
    if end:
        j = text.find(end)
        if j < 0:
            raise SystemExit("end marker not found: %r" % end)
        text = text[:j]
    text = text.strip()
    hdr = header + " | extraction: deterministic HTML-to-text (BeautifulSoup/lxml, _capture.py + _extract-html-to-text.py), no model summarisation; elements hidden from sighted readers (visually hidden classes, aria-hidden, hidden attribute, inline display:none) removed before extraction (%d removed)" % removed
    with open(out, "w", encoding="utf-8") as f:
        f.write("<!-- capture: %s -->\n\n%s\n" % (hdr, text))
    print("%-60s %6d words" % (os.path.basename(out), len(text.split())))


if __name__ == "__main__":
    main()
