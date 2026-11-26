# QA: apple-watch-sleep-score (2026-11-26)

## 1. Final status

**Pass.**

Route: writer aecb2910f7d3d9e3a, editor a337c8697dfbd4116, both native claude-fable-5-2, distinct subagents. Guided run with one user stop: the user chose the topic and approved the angle and competitor set at Checkpoint A on 2026-11-26, and asked for the run to go straight through to live after that; the orchestrator accepted the outline at Checkpoint B under that instruction. Source presentation automatic: sparse inline links, each used once. Doctrine: bundled snapshot. The prose pass changed two sentences, both to remove a misreading ("A night light on deep sleep", and one long sentence split). No fact, number, link, heading, quote or table cell changed.

## 2. Claim, route and citation exceptions

- **Quotes checked for visibility.** The orchestrator opened Apple's sleep score guide, its sleep tracking article, apple.com/health and the September 2025 press release in the user's Chrome on 2026-11-26 and confirmed every quoted sentence is visible text. The "Over 5 million nights" sentence appears twice on the press release, once visibly and once in a hidden duplicate.
- **Table 3 departs from the brief** in all three rows, each change verified by the editor against the captures: Apple's paper is "no peer review stated", both independent results gain "On average", and Schyvens' 20 participants are described as from a mixed group.
- **Negative findings are bounded.** "No published test of the score was found" rests on one PubMed search plus Apple's health page and sleep paper; 11 of 16 PubMed validation records were not read, and preprints were not searched. The article says so.
- **The earlier band thresholds** rest on MacRumors alone and are attributed to it.
- **Abstract only:** the National Sleep Foundation panel (2017) and the AASM position statement (2018); both are named, unlinked.
- **Left in without a capture:** the one-clause HRV definition, the gloss that sleep architecture covers sleep stages, and "software before the 2025 update" (inferred from study dates).
- **Inference is labelled** where the article reasons that wake counted as sleep would add to duration and reduce interruptions.
- **Scope held:** the article never says in its own voice that the score is inflated, generous or wrong; "lists no points for" throughout; no improvement tips; no "how to get 100" method. The publisher's app appears once, named as the site's own, with no price and with its limits stated; its two claims about the sleep component were checked against src/utils/readiness.ts.
- **Benchmark:** no material exception.

## 3. Mechanical result

`runtime.py qa edited-before-humanize.md article.md --site-url https://thereadiness.app/blog/apple-watch-sleep-score/`: passed, no reasons. Zero em dashes, en dashes or minus signs. Frontmatter exactly title, description, pubDate: 2026-11-26. No H1. 14 links, none repeated, all returning HTTP 200 on 2026-11-26.

## 4. Reader-visible limitations

- Nothing was tested hands-on. The in-app info screen for the score was not seen.
- No independent study read covers Series 9 or later, any SE or Ultra, or the watchOS 26 algorithm.
- One sentence in the calculation section says "those pages" where "the Apple pages read" is meant.
- Reddit, forum and video results were not read.
- Prose is about 1,780 words plus three tables, inside the brief's range.
