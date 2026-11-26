# Brief: "apple watch sleep score"

Archetype: Custom, source-grounded feature explainer (Checkpoint A) · Sources: sparse inline links · All sources read 2026-11-26; product facts 2026-11-20 and 2026-11-26.

## 1. Reader contract

**Reader.** A US Apple Watch owner who sees a sleep score each morning. Some train regularly.

**Goal.** Know what the number is made of, what counts as good, why it can read high after a flat night, how far to trust it, and what it says about recovery.

**Assumed knowledge.** Can open the Sleep app. May not know HRV, polysomnography or how a watch detects sleep.

**Explain on first use.** Polysomnography (the overnight lab reference test); HRV in one clause. Replace "WASO", "sensitivity" and "specificity" with "time awake after falling asleep", "share of true sleep labelled sleep", "share of true wake labelled wake".

**Observable success.** The reader can (1) name the three components and their points, (2) place their score in Apple's band, (3) give three reasons a high score can follow a poor-feeling night, (4) say what has been tested (sleep and wake detection) and what has not (the score), (5) name what else to check before hard training.

**Why Custom.** Apple documents the two-step procedure (not How-to), nothing was tested (not a review), and "get 100" thresholds are unpublished.

## 2. Intent, angle, scope

Primary `apple watch sleep score`; secondary: good score, accuracy, how calculated, not showing. Intent: understand the number, doubt it, and (a few) operate it. Job: decide how much weight the number deserves, including for training.

**Angle (approved): "It grades your sleep habits, not your recovery."** All 100 points go to how long, how regular and how unbroken sleep was, as the watch estimates them.

**Where the evidence narrows the angle.**
1. "Habits" means sleep behaviour, not a long-run average. Only the 30 consistency points span 13 nights; Apple says the score is "based on your previous night's sleep" (E2).
2. "Not your recovery" is this site's Interpretation; label it. On Series 12 and Ultra 4 the score feeds Apple's Readiness (E10), and Apple says the breakdown helps make sleep "more restorative" (E1). Write "not a recovery read on its own", never "unrelated to recovery".
3. Stages: the C1 wording only. Never assert the score is inflated, generous or wrong (U1).
4. "The watch can miss time awake" is an inference from Series 8, epoch-level data: modest gaps, measured before the 2025 algorithm.
5. "A good score" has only Apple's labels behind it (U9).

**Exclusions.** Improvement tips; any "how to get 100" method beyond naming the components; thresholds; the sleep goal as duration target; FAQ block; other brands' scores; non-Apple devices and past years (U6); naps and short nights (U3); the AASM 7-hour figure and how Readiness works (link instead); a per-model table; E15, E16b, U11; unread Reddit, forums, videos; medical claims.

## 3. Claim and evidence plan

Quotes are verbatim from research.md, read 2026-11-26. Paraphrase where a source has a dash or minus sign.

|Claim|ID|Wording to rely on|Handling|
|---|---|---|---|
|Calculation|E1|"Your sleep score is calculated based on estimates of sleep duration (50 points), bedtime consistency (30 points), and interruptions (20 points)."|Keep "estimates". Sums to 100 (E25)|
|What each considers|E1|"Bedtime consistency considers when you fell asleep during the last 13 nights. Interruptions considers how often you wake up and how long you stay awake during your sleep."|Not E2's "quality and duration"|
|Models, versions|E3|"Sleep score is available with watchOS 26 for Apple Watch Series 6 or later, Apple Watch SE (2nd generation) or later, and all Apple Watch Ultra models, paired with iPhone 11 or later, running iOS 26."|Launch footnote, September 2025. E4 agrees today; never quote E4|
|Sleep tracking needs|E2, E7|"Make sure you charge your Apple Watch to at least 30% before bed with Sleep Tracking on Apple Watch enabled." "Wear your Apple Watch to sleep for at least 1 hour."|Stated for sleep tracking, not for a score; say so|
|Stages, heart rate, HRV (C1)|E1, E5, E25|"Apple's published point breakdown gives all 100 points to three components and lists none for sleep stages, although its marketing pages name stage time among the factors that influence sleep quality."|Ledger wording; adapt lightly. Apple's phrase (E5): "time spent in each sleep stage". "Lists no points for"; never "ignores", "not counted" or "counted"|
|Development claim|E3|"Over 5 million nights of sleep data from the Apple Heart and Movement Study were used to develop and test the scoring algorithms."|Press release; no method, result or paper|
|Validation of the score|E12, E5, E6|No study of the score in PubMed; Apple's health page links papers for other features, none for this; Apple's sleep paper omits it|"Not found in what was searched", never "none exists"|
|Apple's sleep and wake detection|E6, E25|"The median values were 96.8 percent for sensitivity and 78.9 percent for specificity, compared with the median values of 97.9 percent and 75.0 percent, respectively, for the original algorithm."|Updated October 2025; not peer reviewed. Calculated: about 21% of true wake labelled sleep. Medians per night, not minutes|
|Robbins 2024|E13|Table 3, plus: 35 adults enrolled; sleep duration similar to polysomnography|"This research was funded by Oura Ring Inc."|
|Schyvens 2025|E14|Table 3, plus: 62 adults enrolled; 52.15% of true wake labelled wake|Funder: Flanders Innovation & Entrepreneurship. C3: give this 52% and Apple's 75% and 79% separately, each sourced; never average|
|Band change|E9|MacRumors, 4 November 2025: iOS 26.2 and watchOS 26.2 raised the thresholds (High from 70 to 81) and renamed "Excellent" to "Very High"|One or two prose sentences, attributed; add that Apple's own note was not found. Never "Apple said"|
|Stages as quality markers|E17a|National Sleep Foundation panel, 2017: "less or no consensus regarding sleep architecture" as a marker of good sleep quality|One sentence; abstract only; not Apple's stated reason|
|Readiness; diagnosis boundary|E10, E17b|Apple's readiness feature analyses recent activity, vitals and sleep score. AASM, 2018: consumer sleep technology cannot diagnose or treat sleep disorders|Paraphrase both|

**What Apple has not published, on the pages read 2026-11-26. State it; do not fill it.**
- How points are earned in any component (U2). The in-app info screen was not seen.
- Any minimum sleep length, nap handling or wait before a first score (U3).
- Any validation of the score (U5); which models its accuracy paper tested (U7).
- Its own note of the 26.2 band change (U4); the guidance documents behind the scoring (U8); a typical score (U9).
- Also bounded: no independent study found covers Series 9 or later, any SE or Ultra, or the watchOS 26 algorithm.

**Competitor claims not to repeat as fact.**
- Livity (E20): duration compared with "your sleep goal"; "the full 50 points"; "It replaced the older time-in-bed approach"; stages not factored in; "solid accuracy for total sleep time"; a 14-day average "in the Health app".
- Lifehacker (E21): "almost always higher" as general fact; its band tally; scores from any device; its World Sleep Society paraphrase.
- MacRumors (E9): its reason for the change; five or six restless hours earning High; "all Apple Watch models that support watchOS 26".

## 4. Benchmark

Frozen set: Apple's sleep score guide (position 2), Livity (7), Lifehacker (11).

**Reader needs served.** Build and bands (Apple, Livity); good score, low after 8 hours, improving, missing score (Livity); whether the number is too kind (Lifehacker).

**Shared coverage kept.** Scale, components with points, bands, the 13-night window, where the score shows, what sleep tracking needs, the Readiness link. "Read runs of days, not single nights" stays only as a labelled editorial rule.

**Omitted.** Improvement tips (thresholds unpublished, so tips would be invented). "Low after 8 hours" as a section (one sentence in H2 1). Viewing steps (Apple has them). Cross-device comparison (no data).

**Supported contribution.** Clearer explanation and stronger evidence: three bounded reasons a high score can follow a poor-feeling night; Apple's detection figures and two independent studies with device, funder and limits; the no-validation finding; published against unpublished; Apple's stage inconsistency; what the score omits for a reader who trains.

## 5. Headline, description, outline

**Headline promise.** What the number is built from, what Apple's breakdown leaves out, and how far to trust it.

**Title options.**
1. Apple Watch sleep score: what it counts and what it leaves out (recommended)
2. Apple Watch sleep score explained: how it is calculated and how far to trust it
3. Apple Watch sleep score: it grades your sleep habits, not your recovery

**Meta description draft.** The Apple Watch sleep score gives 50 points for duration, 30 for bedtime consistency and 20 for interruptions. See what it leaves out and how far to trust it.

Frontmatter exactly: title, description, pubDate: 2026-11-26.

**Opening move (no heading).** A supported tension: a high score on a morning that feels flat. Early payoff in the first screen (E1): the 50, 30 and 20 split, and no points listed for sleep stages, heart rate or HRV. One basis sentence: Apple's documentation and published studies, read 26 November 2026; no watch was tested. No app name here.

**Outline.**

1. **H2: How the Apple Watch sleep score is calculated** (E1, E2, E25; U2). Components, the 13-night look-back, Table 1. For "how to get 100": name the components, say the rest is unpublished, stop.
2. **H2: What counts as a good sleep score on Apple Watch** (E1, E9; U9, U4). Table 2; Apple's labels are the only published yardstick; the band change, attributed.
3. **H2: Which Apple Watch models show a sleep score** (E3, E2, E7; U3). Apple's wording; sleep-tracking needs labelled as such. Under 130 words.
4. **H2: Why a high score can follow a night that felt poor** (C1). Labelled as this site's reading.
   - **H3: 30 points describe your last 13 bedtimes** (E1). When you fell asleep, not how rested you are.
   - **H3: No points are listed for sleep stages, heart rate or HRV** (E1, E5, E17a, E25). C1 wording; the NSF sentence.
   - **H3: The watch can count quiet time awake as sleep** (E6). Short; hands over to H2 5.
5. **H2: Is the Apple Watch sleep score accurate?** (E12, E3, E5, E6, E13, E14, E25; C3, U5, U7). Lead with the answer: no validation of the score was found; sleep and wake detection has been tested. Table 3. The two wake figures, unreconciled. As inference: missed wake adds to duration and reduces interruptions. Optional Lifehacker sentence, attributed (one person, September 2025, earlier bands), never as evidence.
6. **H2: What the sleep score leaves out for recovery** (E10, E23, E17b). Apple's Readiness uses the score on Series 12 and Ultra 4; alone, the breakdown lists nothing for HRV or resting heart rate. Editorial rule: read the breakdown, watch runs of days, add a recovery signal before hard training. The Readiness Coach paragraph. Close: a tracker does not diagnose; persistent tiredness is for a doctor.

## 6. Tables

Cells are final wording.

**Table 1 (H2 1).** Caption: "Apple's published breakdown, from its sleep score guide, read 26 November 2026. Not published means not on the Apple pages read." E1; last column U2.

|Component|Points|What Apple says it considers|How points are earned|
|---|---|---|---|
|Sleep duration|50|An estimate of how long you slept|Not published|
|Bedtime consistency|30|When you fell asleep during the last 13 nights|Not published|
|Interruptions|20|How often you wake up and how long you stay awake|Not published|

**Table 2 (H2 2).** Caption: "From Apple's sleep score guide, read 26 November 2026." E1. Apple prints the top band as "96+"; never "96 to 100".

|Apple's label|Score|
|---|---|
|Very Low|0 to 40|
|Low|41 to 60|
|OK|61 to 80|
|High|81 to 95|
|Very High|96 and above|

**Table 3 (H2 5).** Caption: "Each study compared the watch with polysomnography. None tested the sleep score." E6, E13, E14. Study names link to their sources.

|Study|Watch tested|Who and how|What it found|Limits|
|---|---|---|---|---|
|Apple, Estimating Sleep Stages from Apple Watch (updated October 2025)|Models not stated|299 nights from 166 people; Apple's own test|2025 algorithm: 96.8% of true sleep labelled sleep and 78.9% of true wake labelled wake (medians)|Run by Apple; not peer reviewed|
|Robbins and others, Sensors, 2024|Series 8|29 healthy adults; one lab night|Time awake after falling asleep under-counted by 10 minutes|Funded by Oura; software before the 2025 update|
|Schyvens and others, Sleep Advances, 2025|Series 8|20 adults, some with suspected sleep apnoea; one lab night|Total sleep over-counted by 19.6 minutes; time awake after falling asleep under-counted by 21.2 minutes|Funded by Flanders Innovation & Entrepreneurship; small sample; software before the 2025 update|

## 7. The publisher's app

Once, in one paragraph in H2 6, from E23 and product-facts.md only. Name it as this site's own app in the sentence that introduces it, and say there that nothing, the app included, was tested hands-on. App Store link once: https://apps.apple.com/app/id6760478506

**Say.** Readiness Coach is an iPhone app that reads Apple Health. Its readiness score is 45% recovery (HRV against a personal 30-day baseline, plus resting heart rate), 40% sleep, 15% stress. It works out its own sleep component from the watch's sleep data. General wellness app, not a medical device. No prices, no "free".

**Limits to state there.** No clinical validation of its score exists. Its sleep inputs are the watch's own estimates. Its sleep component has no bedtime-consistency term; Apple's score has one.

**Must not claim.** That it reads, shows, replaces or improves Apple's sleep score. Better accuracy than Apple. That Apple scores against 7 hours. Recovery HRV (it reads SDNN). Anything outside the Say list.

## 8. Links

**Internal, each once.**

|URL|Anchor context|
|---|---|
|https://thereadiness.app/blog/how-much-sleep-for-recovery/|H2 1, at the unpublished duration target: how much sleep adults are advised to get. Must not imply Apple uses that figure|
|https://thereadiness.app/blog/apple-watch-readiness-older-watches/|H2 6: which watches get Apple's Readiness|
|https://thereadiness.app/blog/what-is-a-good-hrv/|H2 6: HRV as a recovery signal|
|https://thereadiness.app/blog/what-is-a-readiness-score/|H2 6, app paragraph: how its score is weighted|

**Visible external citations, once each.** E1 (opening or H2 1); E9 (H2 2); E3, E2 (H2 3); E5 (H2 4); E6, E13, E14 (Table 3); E10 (H2 6). URLs from research.md only. The ledger has no URL for E17a or E17b: name paper and year, unlinked, unless the orchestrator supplies a verified URL. Describe the PubMed search (E12) with its date. Do not link Livity.

## 9. AI-visibility notes

Full entity names on first use in each section. The point split, the bands, the no-validation finding (what was searched, when), each study's device and finding, and the unpublished list each stand alone with date and source. Uncertainty stays visible and dated.

## 10. House rules and acceptance checks

- No em dashes or en dashes anywhere, including quotes, captions and tables. Ranges use "to". No minus signs.
- British spelling outside direct quotations; no American-spelled quote in a table cell.
- No hands-on language. General-wellness framing; no medical claims.
- **Length: 1,500 to 1,900 words of prose, plus three tables.** Livity runs about 1,450; this adds an evidence section and drops the tips.
- Checks: (a) "inflated", "generous" and "wrong" never appear in the article's own voice; (b) every negative claim is bounded to what was read or searched; (c) every accuracy figure carries device, sample and funder, and none is said to test the score.
