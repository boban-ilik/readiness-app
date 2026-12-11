#!/usr/bin/env python3
"""Deterministic extractor for Garmin product pages (no model involved).
Garmin product pages carry their content in an embedded `GarminAppBootstrap` JSON object that the page
script renders. This script reads that object from the raw HTML fetched by curl and writes: product name,
list price, and the Overview, In the Box and Specs tabs. Overview content is stored as custom elements
(<pc-...>) whose text lives in attributes (title, description, button-text ...); those attribute values are
printed in document order. Image alt text is printed inside ![...] and is not visible wording.
usage: python3 _garmin-product.py <raw.html> <out.md> <header text>
"""
import sys, json, re, html as htmlmod, importlib.util, os
from bs4 import BeautifulSoup, Tag, NavigableString
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("h2md", os.path.join(HERE, "_extract-html-to-text.py"))
h2md = importlib.util.module_from_spec(spec); spec.loader.exec_module(h2md)
TEXT_ATTRS = ["eyebrow", "heading", "header", "title", "subtitle", "sub-title", "description", "copy", "text", "content", "button-text", "disclaimer", "caption", "label"]

def clean(s):
    s = htmlmod.unescape(s)
    t = BeautifulSoup(s, "lxml").get_text(" ")
    return re.sub(r"\s+", " ", t).strip()

def overview(content):
    soup = BeautifulSoup(content, "lxml")
    out = []
    def rec(node):
        for c in node.children:
            if isinstance(c, NavigableString):
                t = re.sub(r"\s+", " ", str(c)).strip()
                if t and c.parent.name not in ("script", "style"):
                    out.append(t)
            elif isinstance(c, Tag):
                if c.name in ("script", "style"):
                    continue
                if c.name.startswith("pc-") or "-" in c.name:
                    vals = []
                    for a in TEXT_ATTRS:
                        if c.get(a):
                            v = clean(c.get(a))
                            if v:
                                vals.append((a, v))
                    if vals:
                        out.append("[%s] " % c.name + " | ".join("%s: %s" % (a, v) for a, v in vals))
                    alt = c.get("alt") or c.get("image-alt")
                    if alt:
                        out.append("![%s]()" % clean(alt))
                rec(c)
    rec(soup.body or soup)
    return "\n\n".join(out)

def table_html(content):
    # Garmin marks a supported feature with an empty <td class="yes"> (drawn as a tick) and an unsupported one with class "no"
    content = re.sub(r'<td class="yes">\s*</td>', '<td>yes (tick)</td>', content)
    content = re.sub(r'<td class="no">\s*</td>', '<td>no (cross)</td>', content)
    soup = BeautifulSoup(content, "lxml")
    lines = []
    h2md.walk(soup.body or soup, lines)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()

def main():
    raw, outp, header = sys.argv[1:4]
    h = open(raw, encoding="utf-8", errors="replace").read()
    i = h.find("var GarminAppBootstrap = ") + len("var GarminAppBootstrap = ")
    d, _ = json.JSONDecoder().raw_decode(h[i:])
    first = list(d["skus"].keys())[0]
    sk = d["skus"][first]
    parts = []
    parts.append("# %s" % sk["productName"])
    parts.append("Meta description (not visible on the page): %s" % d["seoAttributes"].get("description"))
    parts.append("## Variants and list prices (embedded price data, locale %s, store %s)" % (d.get("locale"), d.get("storeCode")))
    for pn, v in d["skus"].items():
        lp = v["price"].get("listPrice") or {}
        sp = v["price"].get("salePrice")
        parts.append("- %s | part %s | list price %s | sale price %s | subscription flag: %s" % (v.get("pvName"), pn, lp.get("formattedPrice"), (sp or {}).get("formattedPrice") if sp else "none", v.get("subscription")))
    for ems in d.get("productEmsList") or []:
        if ems.get("tooltip"):
            parts.append("Size note: " + clean(ems["tooltip"]))
    tabs = sk["tabs"]
    parts.append("## Tab: %s" % tabs["overviewTab"]["title"])
    parts.append(overview(tabs["overviewTab"]["content"]))
    if tabs.get("inTheBoxTab") and tabs["inTheBoxTab"].get("content"):
        parts.append("## Tab: %s" % tabs["inTheBoxTab"]["title"])
        parts.append(table_html(tabs["inTheBoxTab"]["content"]))
    if tabs.get("specsTab") and tabs["specsTab"].get("content"):
        parts.append("## Tab: %s" % tabs["specsTab"]["title"])
        parts.append(table_html(tabs["specsTab"]["content"]))
    body = "\n\n".join(p for p in parts if p)
    with open(outp, "w", encoding="utf-8") as f:
        f.write("<!-- capture: %s | extraction: deterministic, from the page's embedded GarminAppBootstrap JSON (script _garmin-product.py), no model summarisation; the rendered page was not viewed, so layout and visibility of each string are not confirmed -->\n\n%s\n" % (header, body))
    print(os.path.basename(outp), len(body.split()), "words")

main()
