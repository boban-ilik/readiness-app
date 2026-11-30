#!/usr/bin/env python3
"""Deterministic capture builder (no model involved).
Reads raw HTML fetched by curl on 2026-11-26, removes elements hidden from sighted
readers (class visuallyhidden / a11y / sr-only, aria-hidden=true, inline display:none),
then converts the chosen root element to Markdown-ish text with _extract-html-to-text.py.
usage: python3 _build-captures.py   (run from .runtime/sources)
"""
import importlib.util, re, sys, os, io, contextlib
from bs4 import BeautifulSoup

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("h2md", os.path.join(HERE, "_extract-html-to-text.py"))
h2md = importlib.util.module_from_spec(spec)
spec.loader.exec_module(h2md)

HIDDEN_CLASS = re.compile(r"(^|\s)(visuallyhidden|a11y|sr-only)(\s|$)")


def strip_hidden(soup):
    n = 0
    for el in list(soup.find_all(True)):
        if el.parent is None:
            continue
        cls = " ".join(el.get("class", []))
        style = (el.get("style") or "").replace(" ", "")
        if HIDDEN_CLASS.search(cls) or el.get("aria-hidden") == "true" or "display:none" in style:
            el.decompose()
            n += 1
    return n


def convert(raw, selector, keep_header=False):
    html = open(os.path.join(HERE, "raw", raw), encoding="utf-8", errors="replace").read()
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
    return text, removed


def cut(text, start=None, end=None):
    if start is not None:
        i = text.find(start)
        if i < 0:
            raise SystemExit("start marker not found: %r" % start)
        text = text[i:]
    if end is not None:
        j = text.find(end)
        if j < 0:
            raise SystemExit("end marker not found: %r" % end)
        text = text[:j]
    return text.strip()


def write(path, header, body):
    with open(os.path.join(HERE, path), "w", encoding="utf-8") as f:
        f.write("<!-- capture: %s -->\n\n%s\n" % (header, body))
    print("%-70s %6d words" % (path, len(body.split())))


COMMON = "fetched: 2026-11-26 by curl (Safari browser User-Agent), HTTP 200 | extraction: deterministic HTML-to-text (BeautifulSoup/lxml script _build-captures.py + _extract-html-to-text.py), no model summarisation; elements hidden from sighted readers (visuallyhidden, aria-hidden, display:none) removed before extraction (%d removed)"

JOBS = [
    # (out, raw, selector, title, url, publisher/date note, start, end, keep_header)
    ("apple-guide-sleep-score.md", "apple-guide-sleep-score.html", "#article-section",
     "Apple Watch User Guide: View your sleep score on Apple Watch",
     "https://support.apple.com/guide/watch/view-your-sleep-score-apded441a669/watchos",
     "publisher: Apple; canonical as served; og:locale en_US; guide version selector lists watchOS 27 and watchOS 26; no publication date on the page", None, None, False),
    ("apple-guide-sleep-score-watchos26.md", "apple-guide-sleep-score-v26.html", "#article-section",
     "Apple Watch User Guide (watchOS 26 edition): View your sleep score on Apple Watch",
     "https://support.apple.com/guide/watch/view-your-sleep-score-apded441a669/26/watchos/26",
     "publisher: Apple; watchOS 26 edition of the same guide page", None, None, False),
    ("apple-guide-sleep-score-watchos27.md", "apple-guide-sleep-score-v27.html", "#article-section",
     "Apple Watch User Guide (watchOS 27 edition): View your sleep score on Apple Watch",
     "https://support.apple.com/guide/watch/view-your-sleep-score-apded441a669/27/watchos/27",
     "publisher: Apple; watchOS 27 edition of the same guide page", None, None, False),
    ("apple-support-108906-sleep.md", "apple-support-108906.html", "#sections",
     "Apple Support 108906: Track your sleep on Apple Watch and use Sleep on iPhone",
     "https://support.apple.com/en-us/108906",
     "publisher: Apple; Published Date: September 14, 2026; digits directly after 'Set Up Sleep' and 'asleep.' are footnote markers", None, None, False),
    ("apple-guide-track-sleep.md", "apple-guide-track-sleep.html", "#article-section",
     "Apple Watch User Guide: Track your sleep on Apple Watch",
     "https://support.apple.com/guide/watch/track-your-sleep-crpxel1lvun9/watchos", "publisher: Apple", None, None, False),
    ("apple-guide-sleep-schedules.md", "apple-guide-sleep-schedules.html", "#article-section",
     "Apple Watch User Guide: Set up sleep schedules on Apple Watch",
     "https://support.apple.com/guide/watch/set-up-sleep-schedules-apd830528336/watchos", "publisher: Apple", None, None, False),
    ("apple-guide-vitals.md", "apple-guide-vitals.html", "#article-section",
     "Apple Watch User Guide: Vitals",
     "https://support.apple.com/guide/watch/vitals-apd15aa7ed96/watchos", "publisher: Apple", None, None, False),
    ("apple-iphone-guide-sleep-history.md", "apple-iphone-guide-sleep-history.html", "#article-section",
     "iPhone User Guide: View your sleep history in Health on iPhone",
     "https://support.apple.com/guide/iphone/view-your-sleep-history-iph72b370881/ios", "publisher: Apple", None, None, False),
    ("apple-iphone-guide-set-up-sleep.md", "apple-iphone-guide-set-up-sleep.html", "#article-section",
     "iPhone User Guide: Set up sleep in Health on iPhone",
     "https://support.apple.com/guide/iphone/set-up-sleep-iphaf56dceb4/ios", "publisher: Apple", None, None, False),
    ("apple-iphone-guide-edit-sleep-schedules.md", "apple-iphone-guide-sleep.html", "#article-section",
     "iPhone User Guide: Edit sleep schedules in Health on iPhone",
     "https://support.apple.com/guide/iphone/edit-sleep-schedules-iph304a683a0/ios", "publisher: Apple", None, None, False),
    ("apple-support-123075-ios26-updates.md", "apple-support-123075-ios26-updates.html", "#sections",
     "Apple Support 123075: About iOS 26 Updates",
     "https://support.apple.com/en-us/123075", "publisher: Apple", None, None, False),
    ("apple-newsroom-2025-09-series-11.md", "apple-newsroom-2025-09-series-11.html", "article",
     "Apple Newsroom press release, September 9, 2025: Apple debuts Apple Watch Series 11, featuring groundbreaking health insights",
     "https://www.apple.com/newsroom/2025/09/apple-debuts-apple-watch-series-11-featuring-groundbreaking-health-insights/",
     "publisher: Apple; the numbered footnotes are the visible list at the end of the release (a second, visually hidden copy inside the downloads block was removed)", None, None, False),
    ("apple-newsroom-2026-09-health.md", "apple-newsroom-2026-09-health.html", "article",
     "Apple Newsroom press release, September 2026: Apple advances health and fitness capabilities using Apple Intelligence",
     "https://www.apple.com/newsroom/2026/09/apple-advances-health-and-fitness-capabilities-using-apple-intelligence/",
     "publisher: Apple", None, None, False),
    ("apple-health-page.md", "apple-health-page.html", "main",
     "Apple Health marketing page (apple.com/health)",
     "https://www.apple.com/health/", "publisher: Apple; US page", None, None, False),
    ("macrumors-ios-26-2-sleep-score-ranges.md", "macrumors-26-2.html", "article",
     "MacRumors: iOS 26.2 and watchOS 26.2 Update Sleep Score Ranges",
     "https://www.macrumors.com/2025/11/04/watchos-26-2-updates-sleep-score-ranges/",
     "publisher: MacRumors; author Juli Clover; published Tuesday November 4, 2025 (JSON-LD datePublished 2025-11-04T18:44:03+00:00); secondary source", None, None, False),
    ("lifehacker-where-to-see-apple-watch-sleep-score.md", "lifehacker-where.html", "main",
     "Lifehacker: companion article linked from the ranking Lifehacker page (where to see the Apple Watch sleep score)",
     "https://lifehacker.com/health/where-to-see-apple-watch-sleep-score",
     "publisher: Lifehacker; author Beth Skwarecki; unranked lead, first-person", "# ", "![Illustrated headshot of Beth Skwarecki]", False),
    ("empirical-health-apple-watch-sleep-score.md", "empirical.html", "main",
     "Empirical Health: How to Get a Sleep Score on Your Apple Watch (position 9, excluded from the benchmark, kept as a SERP observation)",
     "https://www.empirical.health/blog/apple-watch-sleep-score/",
     "publisher: Empirical Health; author Brandon Ballinger; dated Jul 22, 2025", None, None, False),
    # competitor captures
    ("../competitors/apple-guide-view-your-sleep-score.md", "apple-guide-sleep-score.html", "#article-section",
     "Apple Watch User Guide: View your sleep score on Apple Watch (observed position 2)",
     "https://support.apple.com/guide/watch/view-your-sleep-score-apded441a669/watchos",
     "publisher: Apple; no publication date on the page; image alt text appears inside ![...] and is not Apple's visible wording", None, None, False),
    ("../competitors/livity-apple-sleep-score-explained.md", "livity.html", "main",
     "Livity blog: Apple Sleep Score Explained: What It Means and How to Improve It (observed position 7)",
     "https://livity-app.com/en/blog/apple-sleep-score-explained",
     "publisher: Livity (app vendor); author Martynas Narijauskas, Founder & iOS Developer, Livity; published February 26, 2026; last updated November 25, 2026 (page header and JSON-LD); the page <header> (tags, H1, dates, byline) is kept",
     None, "## Start Your Wellness Journey Today", True),
    ("../competitors/lifehacker-apples-new-sleep-score-comparison.md", "lifehacker.html", "main",
     "Lifehacker: There's Something Off About Apple's New Sleep Score (observed position 11)",
     "https://lifehacker.com/health/apples-new-sleep-score-comparison",
     "publisher: Lifehacker; author Beth Skwarecki, Senior Health Editor; published September 19, 2025 (JSON-LD datePublished and dateModified 2025-09-19T17:30:48+00:00); breadcrumb, share widget and the trailing 'More by Beth' list omitted; the chart is an image, its data points are not in the page text",
     "# There's Something Off", "![Illustrated headshot of Beth Skwarecki]", False),
]

for out, raw, sel, title, url, note, start, end, keep in JOBS:
    text, removed = convert(raw, sel, keep)
    text = cut(text, start, end)
    header = "%s | url: %s | %s | %s" % (title, url, COMMON % removed, note)
    write(out, header, text)
