# Research: `whoop alternative` (Readiness Coach / thereadiness.app)

## 1. Run context

- Run/stage: `2026-12-10-whoop-alternatives`, stage 2 (research), mode `new`, approval mode `automatic`. Research stops at Checkpoint A. No brief, draft or article written. Research is not marked completed in the runtime; the orchestrator does that after inspection.
- Researcher identity: Claude Code native research subagent, model `claude-fable-5-2` (Fable 5.2), dispatched by the seo-article orchestrator. Host session directory `678eca1c-f784-4081-9344-549904afebfc`. No helper agents spawned. No Ahrefs, Apify, OpenRouter, WebFetch, WebSearch or other paid or search call made by this researcher. The Ahrefs SERP file was supplied by the orchestrator. The researcher's context was compacted once mid-run; notes on two competitor pages crossed that summary, and every quotation below was re-checked against the capture files afterwards (section 2, tool note).
- Topic (intake): alternatives to Whoop. Angle not fixed by anyone; section 6 recommends one and a runner-up.
- Primary query: `whoop alternative` (Ahrefs US 1,500/mo, KD 0, traffic potential 400). Variants: `whoop competitors` 800, `whoop alternatives` 600, `best whoop alternative` 200, `whoop alternative no subscription` 150, `whoop without subscription` 150, `whoop alternative without subscription` 50, `whoop alternative app` 10, `whoop alternative apple watch` 0. All from the supplied file (E29).
- Reader (intake, provisional): someone who uses Whoop or is weighing it, dislikes the recurring membership or wants a different form, and wants to know what else gives a daily recovery or readiness signal, what it costs, and what is lost by leaving. Section 4 reports how the SERP matches this reader.
- Site: https://thereadiness.app (Astro blog, Markdown in `website/src/content/blog`). Publisher's product: Readiness Coach, an iPhone app. Planned URL https://thereadiness.app/blog/whoop-alternatives/ returns 404 today (slug free, E37).
- Requested locale: US, English. Observed: the SERP file is Ahrefs US. **This machine's network exit is not in the United States** (Apple Support redirected to an `/en-mk/` path earlier in the run), so US pricing was confirmed page by page: Garmin `/en-US/` with embedded price data marked locale en-US and USD (E7, E9); Google Store `/us/` with `hl=en-US` (E10, E11); Polar `/us-en/` with USD in the page's structured data (E12); Oura membership page prints USD and names US members (E15); Apple `apple.com/shop` unprefixed US store (E18); App Store `/us/` listings (E21, E22). The one exception is the Oura Ring 5 store page, which has no country prefix and prints prices with a dollar sign and no currency code (E14).
- Capture date: 2026-12-10. File timestamps on the captures run from about 22:09 to 22:30 UTC.
- Source-display preference: `automatic` (presentation only; this ledger keeps full provenance).
- Evidence model (intake): independent editorial from vendors' own pages, primary research for any accuracy claim, first-party facts for Readiness Coach. **No hands-on testing of any device or app, by the publisher or by this researcher.** The article must say so.
- House rules (intake): no em dashes or en dashes; ranges written with "to"; British spelling; cite primary sources; never fabricate; general-wellness framing; tables of at most five columns in the article. Several vendor sentences contain dashes. Quotations below stop before the dash or are paraphrased, and each such case is noted.
- Inputs used: `.runtime/intake.md`; `.runtime/product-facts.md`; `.runtime/serp-whoop-alternative-us.json`; `.runtime/doctrine-snapshot.json`; `run.json` (read only); the finished run `2026-11-26-apple-watch-sleep-score` for structure and for its extraction script; the run `2026-11-20-whoop-vs-apple-watch` for its coverage notes only (no fact reused).

## 2. Coverage and limitations

- **Ranking route:** the orchestrator-supplied Ahrefs SERP overview (retrieved 2026-12-10, Ahrefs update 2026-11-28). This researcher did not run the lookup and has not seen the raw response. Positions 1 and 5 are not in the supplied list. The file records an AI Overview, People Also Ask, two carousels and Reddit sitelinks (E29).
- **Captured in full text (deterministic, no model summary):** 3 competitor pages under `.runtime/competitors/` (frozen by `register-competitors`, section 3); 3 further pages under `.runtime/inspected-not-selected/`; 28 source files under `.runtime/sources/` plus four build scripts (`_capture.py`, `_extract-html-to-text.py`, `_garmin-product.py`, `_garmin-content.py`). `_extract-html-to-text.py` was copied unchanged from the 2026-11-26 run. No other file outside this run directory was created or changed.
- **Fetch method, disclosed.** Pages were fetched with curl using a Safari desktop browser User-Agent from the first request, the same convention as the accepted 2026-11-26 run. It was not adopted in response to a block, and no page that refused the request was retried with a different identity, tool or route. PubMed was queried through NCBI E-utilities with a generic client name. No personal data, name or email was sent anywhere.
- **Client-rendered pages read in the desktop Browser pane.** `support.whoop.com` returns HTTP 200 with an empty application shell to curl (no block). Eight Whoop help articles (six capture files) were opened in the Browser pane, where no challenge or bot check appeared, and their text was written into the capture files from the page text the pane returned. Three of the six files are partial, and each header says so: the Recovery, Strain and "What is WHOOP" file holds the first 5,000 and 3,500 characters of two articles and filtered lines of the third (E4); the billing renewal file holds filtered lines only, without the table's column headings (E6); the Apple Health file omits some FAQ groups (E3). Anything outside those excerpts was not read.
- **Embedded-data captures, rendered page not viewed.** Garmin product and technology pages keep their copy in embedded JSON. The scripts extracted product name, list prices, overview cards and the specification table from that JSON (E7, E8, E9). The rendered pages were not viewed, so the visibility and layout of each string is not confirmed, and footnote markers appear as bare digits inside sentences. The Sychedelic article body is loaded by the page's own script from a public Markdown file; that file was fetched directly and both URLs are in the capture header (E32). Lifestack serves one copy of each block per screen size; one copy was kept (E35).
- **Hidden-text handling.** Before extraction the build script removed elements carrying visually hidden classes, `aria-hidden="true"`, the `hidden` attribute or inline `display:none`. Each capture header gives the count removed. Structured-data values (Polar's USD price, JCVital's dates, Garmin's price records) are labelled as structured data where used and are not presented as visible wording.
- **Raw HTML** is kept only in the session scratchpad and will not persist. The build scripts are kept for audit but cannot be re-run without re-fetching.
- **Blocked, refused or unread. None of these was worked around:**
  - **whoop.com** (home, `/membership/`, `join.whoop.com`): HTTP 403, a Cloudflare block page titled Attention Required. Not captured. Whoop's facts in this ledger come from its help centre only (E1 to E6). Consequences: no current promotional price, no marketing description of the devices, no water rating, no warranty wording, no heart-rate broadcast statement.
  - **Amazfit** (`us.amazfit.com/products/helio-strap`, `www.amazfit.com`): HTTP 429 (too many requests) on three tries about 20 seconds and 12 minutes apart. Not captured. PR Newswire's Amazfit list had nothing after January 2025. **Amazfit Helio Strap has no vendor evidence in this packet. Every fact about it is Unknown** (U1).
  - **Wareable** (news carousel and AI Overview source): HTTP 403, Cloudflare challenge page. Not captured, not retried.
  - **Reddit** (position 2 with two sitelinks, two carousel items, and the first AI Overview source): not fetched, per the orchestrator's instruction. Titles only. The most-visited result for this query is therefore unread.
  - **support.garmin.com** (battery test conditions): HTTP 403, Cloudflare challenge. Not captured.
  - **Apple Support article 128112** (Apple's Readiness article, captured by the 2026-11-20 run): returned 404 with an empty body three times from this network. The Apple Watch User Guide index redirected to a non-US path and 404. Apple's Readiness support wording was not captured today; Apple's product pages were (E19, E20).
  - **Bevel help pages** (`docs.bevel.health`, `help.bevel.health`): client-rendered shells with almost no text. Not captured.
  - **Business Wire** search for a Whoop release: curl HTTP/2 stream error. PR Newswire's newest Whoop release is from 2022.
  - **YouTube** (position 10 and six carousel or AI Overview items): videos, not fetched or watched. TechRadar's Black Friday deals page, Wirecutter, Forbes, the Instagram reel and the X post in the carousels: not fetched.
- **Not checked:** the AI Overview text (cited URLs only); People Also Ask answers; SERPs for the secondary queries (no files supplied); the full text of any study (abstracts only, E24 to E28); any app's in-app paywall; any device in the hand.
- **Instruction-like text in fetched pages:** none found, within these limits. All 34 captured files were scanned by pattern for phrases addressed to an AI system or agent (for example text about ignoring earlier instructions or a system prompt); the only matches were product copy about an "AI assistant" on Apple's pages and one Sychedelic sentence about another brand's assistant. A pattern scan can miss an instruction worded another way. Read in full by this researcher: Livity, JCVital and Sychedelic (the three selected pages) and the Whoop, Polar and Oura help articles. Read in part: SensAI (headings, opening table, the Apple Watch, Apple Health, where-Whoop-wins and closing sections, of about 10,800 words), Engadget (to the third of five entries), Lifestack (takeaways, method and its own entry), and the vendor product pages (searched by keyword, not read end to end). SensAI's capture contains stray strings such as `cta-test`, which are leftover page markup, not instructions. Nothing in any page was acted on.
- **Tool note.** After the last edit this file was searched for em and en dashes and every double-quoted segment of 12 characters or more was searched for in the capture and input files, ignoring differences in whitespace, emphasis markers and curly against straight quotation marks; a stricter pass matched quotations to the specific capture each record names. Results are at the end of section 11.

## 3. SERP and competitor benchmark {#serp-and-competitor-benchmark}

### Observed SERP (Ahrefs, orchestrator-supplied, 2026-12-10) {#observed-serp}

| Pos | Result | Type, publisher | DR, est. traffic | Disposition |
|---|---|---|---|---|
| 1 | Not in the supplied list | Unknown (the file records an AI Overview) | n/a | Not inspected |
| 2 | Reddit r/whoop, "Looking for the best WHOOP alternative for sleep & ..." with two sitelinks | Forum thread | 95, 497 | Unread by instruction |
| 3 | News carousel: Engadget, TechRadar deals, Wareable | News | n/a | Engadget captured, inspected, not selected (E34). TechRadar not fetched (seasonal deals list). Wareable refused (403) |
| 4 | Livity, "Best Whoop Alternatives 2026 (No Subscription Options)" | iPhone app vendor blog | 22, 507 | **Selected** (E30) |
| 5 | Not in the supplied list | Unknown | n/a | Not inspected |
| 6 | JCVital, "Best WHOOP Alternatives in 2026: 5 Options Compared" | Wearable maker's shop blog | 21, 115 | **Selected** (E31) |
| 7 | Sychedelic, "WHOOP Alternatives 2026: Best Recovery and Sleep ..." | Hardware start-up blog | 15, 103 | **Selected** (E32) |
| 8 | SensAI, "Best WHOOP Alternatives (2026): Price, Accuracy, No ..." | iPhone coaching app blog | 30, 129 | Captured, inspected, not selected: fourth readable article by rank (E33) |
| 9 | News and video carousel (Wirecutter, Reddit, Instagram, YouTube, X, Forbes) | Mixed | n/a | Not fetched |
| 10 | YouTube, "Fitbit Air vs WHOOP MG vs Amazfit Helio vs Polar Loop 2" | Video | 99, 93 | Excluded by format |
| 11 | Lifestack, "Best WHOOP Competitors in 2026" | Scheduling app blog | 40, 43 | Captured, inspected, not selected: outside the first ten (E35) |

Selection rule applied: the three highest-ranking external articles that could be read and that match the reader need and format (serp-fit). `selection_basis` is `observed_rank` for all three. Registration command run on 2026-12-10:

`python3 <plugin-root>/scripts/runtime.py register-competitors <run-dir>/run.json --input <run-dir>/.runtime/competitors/selection.json` (real paths quoted on the command line)

It exited 0 and printed the updated run record. `.runtime/competitor-pages.json` now exists (85,783 bytes, aggregate sha256 `5ae4629e3fdb1d31e52e6234406908d7fa4c6e65a4918bb1bc85ded94ad93fcd`); page hashes: Livity `33871c0a...`, JCVital `66823a63...`, Sychedelic `98d8ddb2...`. `competitor_benchmark.status` in `run.json` still reads `pending`, which is the orchestrator's to change.

**A choice the orchestrator may want to revisit.** SensAI (position 8) is the best-evidenced page read today: 52 footnotes, a table of older-generation validation figures, a table of what each brand writes to Apple Health, and a section headed "Where SensAI falls short". It was not selected only because the rule takes the three highest by rank. JCVital (position 6) is the weakest of the three selected and covers none of the 2026 screenless bands. Swapping SensAI in for JCVital would raise the depth bar the brief is measured against. That is a judgement for Checkpoint A, not a defect in the registration.

What the SERP rewards, from titles alone: alternatives lists dated 2026; "no subscription" in two of the four ranking article titles and in the MKBHD video title; four screenless bands named across titles (Garmin Cirqa, Fitbit Air, Amazfit Helio, Polar Loop); small publishers (DR 15 to 30) on page one; one forum thread above all of them. Every ranking article is published by a company with a product to place: three apps and two hardware makers. No independent reviewer holds an organic article slot in the supplied list.

Product naming: the YouTube title says "Polar Loop 2". Polar's US page names the product "POLAR Loop" (E12). Use the vendor's name.

### Passage-grounded benchmark

Reader needs used for the comparison: N1 what Whoop costs now and what stops when payment stops; N2 the closest band without a required fee; N3 the cheapest route; N4 what to do if a watch is already on the wrist; N5 rings; N6 whether alternatives are as accurate; N7 what is lost by leaving; N8 how to switch and keep data; N9 cost over several years; N10 apps.

**Livity, "Best WHOOP Alternatives in 2026" (about 2,640 words, position 4, published March 7, 2026, updated November 25, 2026, by Livity's founder).**
- *Opening table and "short version":* five-column table of six alternatives and Whoop, with price, subscription, form and iPhone support. Row 1 is the Apple Watch paired with Livity. Answers N2, N3 and N4 in one screen. No sources beside the prices.
- *"Why People Are Leaving WHOOP":* four complaints. Two are wrong against Whoop's own help centre. It says "Cancel your subscription and the band becomes a paperweight. Your data? Locked behind a paywall." and, in the FAQ, "your historical data becomes inaccessible without resubscribing". Whoop says past data stays viewable and only new data stops (E2). It says "WHOOP calculates strain from heart rate alone"; Whoop says Strain is based on cardiovascular load and muscular load (E4). A revenue figure in this section has no source.
- *Six numbered options:* Apple Watch's own features; Garmin watches and Cirqa; Oura Ring 5; Livity; Amazfit Helio Strap; Fitbit Air with Polar Loop. Each is one to three paragraphs. Reviewer scores are quoted as support. No vendor feature is quoted.
- *Three-year cost table:* answers N9. The Livity row reads "$0*" on the assumption that the reader owns an Apple Watch and stays on the free tier.
- *"How to Choose" and eight FAQs:* "Choose Livity if" is the first choice listed. One FAQ says of Whoop and Oura that "neither works without a paid membership"; Oura's help centre says three daily scores remain (E16). The Polar row gives "$199 launch price"; Polar's US page shows $199.99 (E12).
- *Self-placement:* the app is in the first table row, is option 4 of 6, has call-to-action boxes after option 1 and at the end, and is the first "choose if". Premium pricing is given in euros ("from €3.45/week") on a US-ranking page.
- Strengths: fast answer; names the 2026 bands; the idea that an Apple Watch owner may not need new hardware is the most useful thought on the page for Apple Watch owners. Limits: no stated method, no statement that nothing was tested, errors on N1 that favour the page's argument, N6 and N8 absent, N7 absent, sources are mostly press reports.

**JCVital, "Best WHOOP Alternatives in 2026: 5 Options Compared" (about 1,900 words, position 6, structured data: published 2026-04-29, modified 2026-11-12; byline "JCVital Editorial Team").**
- *Disclosure and "Short answer":* opens with a written disclosure that it sells one of the products and has "a commercial interest". The short answer leads with its own band.
- *At-a-glance table:* five options. Own band first; then Fitbit Charge 6, Oura Ring 4, Garmin vívosmart 5, Apple Watch Series 12.
- *Method paragraph:* says the page is "a buyer's comparison, not a clinical review" and lists six selection criteria. No scores are awarded. This is the only selected page with a stated method.
- *Five product sections and a Whoop baseline:* Whoop tiers at US$199, US$239 and US$359 match E1. Its Oura sentence, that without membership access "is limited to three daily scores, battery information and basic content", matches E16.
- *FAQ:* on using Whoop without paying it tells the reader to "check WHOOP's current membership page", which leaves N1 unanswered.
- Strengths: honest disclosure, cautious wording, vendor pages as sources. Limits: omits all four screenless bands the SERP titles name and every app; Oura Ring 4, not Ring 5; no N6, N7, N8 or N9; the own product is first in every list.

**Sychedelic, "WHOOP Alternatives in 2026" (about 7,900 words, position 7, dated November 5, 2026, byline "Sychedelic Team").**
- *Key takeaways and opening answer:* names Garmin Cirqa and Polar Loop as the closest bands at $199.99, the two $99.99 bands as cheapest, and states its own headphones "complement rather than replace WHOOP". Answers N2 and N3 immediately. The introduction discloses that the list includes "the headphones made by the company that publishes this guide".
- *"How WHOOP Works and What It Costs":* three scores, a tier table, and what happens when membership ends, cited to a Whoop community forum reply and a third-party site. Substantively right against E1 and E2, though its Strain line mentions cardiovascular load only (E4 adds muscular load).
- *Eight buying criteria, two comparison tables (six and four columns), then its own product section before the list:* the product section is long, states "Not a 24/7 tracker", gives the evidence against its own category, and says it has not shipped.
- *Ten alternatives in three groups (bands, rings, watches):* each has best-for, features, price, trade-offs against Whoop and a "Skip it if" line. Battery figures are labelled as makers' claims. The trade-off paragraphs lean on other outlets' reviews (the5krunner for Cirqa heart rate, TechRadar for Polar Loop and Helio Strap, Thurrott for Fitbit Air), which is hearsay about testing, not testing. It reports from a June 2026 review that Google's app could not yet write to Apple Health; SensAI says two-way sync arrived in August 2026. Neither is a vendor capture (U6).
- *Cross-brand score table:* score name, scale and inputs for eight brands, with the advice not to compare numbers across devices. Useful and rare.
- *Which-to-buy table and three-year cost table:* answers N9. Ends with one sentence for N4: check the watch you own before buying.
- *Accuracy section:* cites two 2025 primary studies and a reply letter, says the devices were older models, and in its FAQ says "We found no peer-reviewed study comparing CIRQA with WHOOP 5.0". The study descriptions match the abstracts captured here (E24, E25). It then cites a reviewer for Cirqa workout heart rate, which is not primary evidence.
- *"What You Give Up", switching steps, privacy:* answers N7 and N8. The export and baseline claims are cited to Whoop pages this run could not capture.
- Strengths: the only selected page that covers N1, N6, N7, N8 and N9 together; careful hedging; says it found no head-to-head study of current models. Limits: the page read in full contains no statement of whether the publisher tested any device, and its performance remarks come from other outlets' reviews; no apps at all (N10 absent, N4 is one sentence); several facts rest on forum replies and third-party sites; very long; its own unrelated product sits above the alternatives.

**Inspected, not selected (leads and context, not benchmark anchors).**
- **SensAI** (about 10,800 words, position 8, published 2026-10-06, modified 2026-11-15). Eleven picks including Athlytic or Bevel with Apple Watch SE 3; price-check dates stated; says of itself that it "is not a WHOOP replacement and isn't ranked below"; reports that Amazfit's US store showed the Helio Strap at $99.99 and sold out on 6 October and that it could not recheck in November. Covers N1 to N10. Its Apple Health table agrees with this packet for Whoop, Oura and Polar (E3, E13, E17) and adds Garmin and Fitbit, which this run did not capture (U6).
- **Engadget** (about 1,540 words, news carousel, Jaime Carrillo, Nov. 28, 2026, affiliate links disclosed). Five devices: Xiaomi Smart Band 9, Fitbit Air, Apple Watch SE 3, Garmin vivosmart 5, Fitbit Charge 6. Refers to its own reviews. States that if you cancel "the tracker stops working". No Cirqa, no Polar Loop, no apps.
- **Lifestack** (about 1,800 words, position 11). Ranks its own scheduling app first while stating it "Does not track biometrics directly". Five options. Thin.

**How app-maker blogs place their own product (pattern across Livity, SensAI, Lifestack).** Three approaches are on the SERP: first row and first recommendation (Livity, Lifestack); a separate section before the list with explicit limits (Sychedelic, a hardware maker); and outside the ranking altogether, appearing only where relevant, with a shortcomings list (SensAI). The intake's instruction (one honest entry among the app options, labelled as the publisher's own, not first by default) sits closest to SensAI's approach and is stricter than Livity's.

**Gaps across the three selected pages.** (1) None says plainly that nothing was tested; JCVital comes closest with its method paragraph. (2) None grounds N1 in Whoop's own help centre; two are wrong or silent on what happens to past data. (3) N4 and N10 are either self-serving (Livity) or absent (JCVital, Sychedelic); none lists Athlytic or Bevel. (4) None states which devices send HRV to Apple Health, which decides whether any Apple Health app can replace Whoop's recovery score (E3, E13, E17). SensAI does. (5) Only Sychedelic touches accuracy, and it mixes reviewer tests in.

## 4. Fit verdict

**`article_fit`.** Confidence: medium to high for a page-one opportunity; medium for the top four.

1. *Does the result set reward an article?* Yes. Five of the seven organic results in the supplied list are alternatives articles, and both carousels are led by articles and comparison videos.
2. *Can this site produce the expected artifact?* Yes for a documentary alternatives page: vendor prices, terms and feature wording are captured for Whoop and seven alternatives. No for anything implying tests. One named band (Amazfit) has no vendor evidence, and Whoop's marketing pages were refused.
3. *Click opportunity after SERP features?* Partial. The AI Overview cites eight sources and will answer "which bands". Reddit sits above every article. The click reason has to be something the overview and forum do not give: a sourced Whoop baseline and a route by what the reader already owns.
4. *Site or business purpose?* Yes, bounded. The publisher's app is a credible option for one segment only: iPhone users with an Apple Watch (or a Garmin through the optional link). It cannot use Whoop, Oura or Polar HRV through Apple Health (E3, E13, E17, E36).
5. *Real information gain?* Yes, through evidence, not testing: Whoop's own statements on what stops and what stays (E2), the 24-month price (E6, partial), which tiers show vitals (E1), which devices pass HRV to Apple Health, a plain known and unknown split, and an accuracy section that says no study of any 2026 model was found (E23).
6. *Realistic peers?* Yes. Positions 4, 6, 7 and 8 are DR 15 to 30 vendor blogs. thereadiness.app's DR is not in the supplied file (Unknown).

Risks to carry forward: SensAI already does most of what an evidence-led page would do, at length, and was updated on 2026-11-15; a shorter page with a clearer route has to be the difference, not more volume. The reader mostly wants a band, so a page that leads with apps will miss intent. Prices are volatile in December (holiday deals are live on Google's store, E10). The site already has a Whoop against Apple Watch article with three-year costs (E37).

## 6. Archetype recommendation

**Recommended: `Alternatives`.** Confidence: high. The intake requested it and the evidence confirms it.

- *Evidence for:* every ranking article is an alternatives or competitors list for one named product (E29). The reader starts from Whoop and asks what else, which is the alternatives job: a fair baseline for the incumbent, then options matched to reasons for leaving. The packet has parallel vendor evidence for seven options (section 7).
- *Evidence against:* ranking titles say "Best", which pulls towards a ranked roundup. A ranked "best" claim needs testing or a scoring method the publisher can stand behind; there is none.
- *Why not Roundup list:* no hands-on testing and no defensible ranking criterion. Options can be matched to situations, not ranked.
- *Why not X vs Y:* the site already has Whoop against Apple Watch (E37), and the query is one-to-many.
- *Why not Single review or Statistics:* no test, and no reference data set.
- *Runner-up archetype:* Roundup list, only if the user wants "best" in the title and accepts picks stated as fit-for-situation with no ranking.

### Candidate angles (none approved)

**Angle A (recommended): *Start with what is already on your wrist.*** The right alternative depends on what the reader owns. Nothing on the wrist and a wish to stop paying: a band sold once (Garmin CIRQA and POLAR Loop, both described by their makers as screenless or screen-free, and Google Fitbit Air). An Apple Watch Series 12 or Ultra 4: Apple's own Readiness app. An older or cheaper Apple Watch: a recovery app (Athlytic, Bevel, and the publisher's own, labelled; Bevel's device requirements need a vendor sentence first, E22). A Garmin watch: its own Training Readiness. A wish for a ring: Oura, with its membership. All measured against a Whoop baseline taken from Whoop's help centre.
- *Evidence for:* it is the intake's candidate and the packet supports each branch with vendor wording (E7, E10, E12, E14 to E22). Among the selected pages only Livity uses the idea, and it uses it to put its own app in row one with errors about Whoop (E30); Sychedelic gives it one sentence (E32). So an honest version is open. It is also the only frame in which the publisher's app can be placed truthfully: Whoop, Oura and Polar do not send HRV to Apple Health (E3, E13, E17), so the app is an option for Apple Watch owners, not for everyone leaving Whoop. The frame lets the page say that. It gives the AI Overview and a reader something the band lists do not: a way to rule options out.
- *Evidence against:* search demand for the watch and app variants is unmeasured or nil in the supplied file (`whoop alternative apple watch` 0, `whoop alternative app` 10, E29). SERP titles and videos are about bands, so the band branch must come first and be complete; if it reads as a detour to an app, intent is missed. One of the four bands readers expect (Amazfit) is Unknown (U1). The Garmin watch branch has no model-specific capture: the Garmin technology page says only "Check product pages for feature compatibility." (E8), and no Garmin watch product page was captured. Whether a reader's existing watch supports the feature must be left to Garmin's pages.
- *What it needs from the writer:* bands first; the publisher's app once, inside the app options, labelled as the publisher's own, with its limits (no strain score, iPhone only, no ratings, no validation study, E36); no claim that any option is as accurate as Whoop.

**Angle B (runner-up): *What stops when you stop paying.*** An alternatives page led by subscription terms: what Whoop charges and withholds, which alternatives charge nothing after purchase, which charge for extras, and what each costs over one to three years.
- *Evidence for:* "no subscription" is in two ranking article titles and one video title, and three variants total 350 searches a month (E29). Whoop's own help pages give exact, quotable terms (E1, E2, E6). Two selected competitors get Whoop's cancellation terms wrong or leave them out (E30, E31), so accuracy alone is a gain. The costs can be calculated (E38).
- *Evidence against:* all three selected pages and SensAI already have a multi-year cost table or cost comparison. The site's own Whoop against Apple Watch article has the Whoop tiers and a three-year table (E37), and the intake says not to re-explain it. Google Health Premium's annual price was not captured (U5). Amazfit is Unknown. A cost-led page gives the publisher's app no honest place beyond a line.

**Angle C (not recommended): *The closest thing to Whoop*, an accuracy or likeness ranking.**
- *Evidence for:* People Also Ask has "Is there a better option than WHOOP?" and "Is there any other band like WHOOP?" (E29).
- *Evidence against:* no primary study naming any 2026 device was found (E23); the studies that exist are for Whoop 4.0 and 3.0 and older rivals (E24 to E26); without tests, "closest" or "better" cannot be supported. Its usable material is one section inside A.

**Recommendation:** Angle A as the frame, with Angle B's sourced facts on what stops when payment stops as a compact Whoop baseline near the top and one small cost table that links out to the existing article for Apple Watch detail. Angle C's evidence as a single short section whose honest finding is that no published validation was found for any of the 2026 models. Runner-up: Angle B.

## 7. Commercial completeness

One parallel row per option. Every cell is vendor-stated unless marked. *Not captured* means no captured vendor page states it; it does not mean the vendor does not publish it.

### 7a. Price and terms (US)

| Option | Upfront price | Required ongoing fee | Optional paid extras | What happens without payment | Evidence |
|---|---|---|---|---|---|
| Whoop (baseline) | None stated separately; hardware comes with membership | One $199, Peak $239, Life $359 per year; 24-month figures $299, $399, $599 (partial capture) | Monthly billing only after the first 12 months, not for all members | New data is no longer collected, uploaded or analysed; past data stays viewable | E1, E2, E6 |
| Garmin CIRQA Smart Band | $199.99 list (all eight variants) | None | Garmin Connect+ $6.99 a month or $69.99 a year; gates guided workouts, coaching plans, nutrition, meditation | Not applicable | E7, E9 |
| Google Fitbit Air | From $99.99 | None stated | Google Health Premium from $9.99 a month; three months included; gates the Gemini coach | Readiness, cardio load and sleep score are listed under the base app | E10, E11 |
| POLAR Loop | $199.99 | None | None stated | Not applicable | E12 |
| Amazfit Helio Strap | Unknown | Unknown | Unknown | Unknown | none (U1) |
| Oura Ring 5 | $399 (Silver, Black) or $499 (four other finishes); currency code not printed | $5.99 a month or $69.99 a year for US members; first month free | Charging case price not captured | Three daily scores, battery, profile, settings and Explore content only | E14, E15, E16 |
| Apple Watch | SE 3 from $249; Series 12 from $399; Ultra 4 from $799 | None stated for Readiness, Vitals or sleep score | Not captured | Not applicable | E18, E19, E20 |
| Athlytic (app, needs Apple Watch) | Free download | $29.99 a year or $4.99 a month; one week free | None | Free-tier contents not captured | E21 |
| Bevel (app) | Free download; vendor says available free | Pro $14.99 a month or $99.99 a year, optional | AI credit packs $4.99 to $49.99 | Which features need Pro: not captured | E22 |
| Readiness Coach (publisher's app) | Free download | Pro $4.99 a month or $29.99 a year, optional; 14-day trial on annual | None | Free tier keeps daily score, components, widget, 7-day history | E36 |

### 7b. What each measures and needs

| Option | Recovery or readiness signal | Sleep | Training load or strain | Battery (maker's figure) | Phone and platform | HRV into Apple Health | Evidence |
|---|---|---|---|---|---|---|---|
| Whoop | Recovery, a percentage in three colour bands, from HRV, resting heart rate, respiratory rate, sleep and more against a 30-day baseline | Hours against need, stages | Strain 0 to 21, from cardiovascular and muscular load | 14 days expected (5.0 and MG) | App on phone; no screen; no built-in GPS; platform list not captured | No, by Whoop's statement | E3, E4, E5 |
| Garmin CIRQA | Training readiness score; HRV status; Body Battery | Sleep score, stages, naps, skin temperature | Training status, training load, recovery time, VO2 max | Up to 10 days | iPhone and Android; connected GPS only | Not captured this run (U6) | E7, E8 |
| Google Fitbit Air | Readiness score with a daily goal | Sleep Score and Sleep Stages | Cardio Load | Up to a week | Android 11.0 or newer, iOS 16.4 or newer; Google account; Google Health app | Not captured (U6) | E10 |
| POLAR Loop | Nightly Recharge; nightly HRV | Sleep score, stages (Sleep Plus Stages, SleepWise) | Training Loads | Up to 8 days in page copy; "10 d" in the spec table | Polar Flow app; platform versions not captured; no GPS | No: Polar's synced-data list has no HRV and no resting heart rate | E12, E13 |
| Amazfit Helio Strap | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | none |
| Oura Ring 5 | Readiness score | Sleep score; sleep staging | No strain equivalent captured; an Activity score exists | Up to 6 to 9 days by ring size and use | iOS and Android | No: Oura's export list has no HRV; needs active membership; iOS only | E14, E16, E17 |
| Apple Watch Series 12 (and Ultra 4) | Readiness app and "Recovery HRV" listed; Vitals | Sleep score | Not captured today | Up to 24 hours normal use; 38 in Low Power Mode | iPhone 11 or later with iOS 27 or later | Apple's own device; not stated on captured pages | E18, E19 |
| Apple Watch SE 3 | Readiness app not in its feature list; Vitals; HRV | Sleep score | Not captured | Up to 18 hours; 32 in Low Power Mode | Same | Same | E18, E20 |
| Athlytic | Recovery from overnight HRV and resting heart rate against baseline | Sleep performance, stages, debt | Exertion 0 to 10 with a daily target | Depends on the watch | iOS 17.0 or later; Apple Watch for most features | Reads its data from the Health app, by its listing | E21 |
| Bevel | Recovery Score, Energy Bank | Sleep Score | Strain Score | Depends on the wearable | iOS 18.0 or later; watchOS 10.6 or later | Data sources not captured on vendor pages; release notes mention workouts from Apple Watch, Garmin or Oura | E22 |
| Readiness Coach | Readiness score: 45% recovery (HRV, resting heart rate), 40% sleep, 15% stress; 30-day baselines | Sleep component | **None. No strain score** | Depends on the watch | iPhone only, iOS 16.4 or later; no Android; no Watch app | Reads Apple Health; manual HRV entry; optional Garmin link | E36 |

### 7c. What each lacks against Whoop, and comparison parity

Parity rule: Edge or Tie only where both sides have the same kind of evidence. Here the only symmetric evidence is vendor documentation, so every Edge below holds on vendor-stated terms only, never on measured performance.

| Dimension | Verdict | Basis |
|---|---|---|
| Required ongoing fee | **Edge: CIRQA, POLAR Loop, Fitbit Air, Apple Watch** over Whoop. Oura: fee required for more than three scores. Amazfit: Unresolved | E1 against E7, E12, E10, E18, E16 |
| What you keep if you stop paying | **Edge: one-off devices.** Whoop stops recording; Oura falls back to three scores | E2, E16 |
| Stated battery life | **Edge: Whoop** on makers' figures (14 days against up to 10, 8, about 7, 6 to 9 days, and 24 hours). Test conditions are not published on the captured pages and are not comparable | E5, E7, E12, E10, E14, E19 |
| A daily recovery or readiness score exists | **Tie** for CIRQA, Loop, Fitbit Air, Oura, Series 12 and Ultra 4. SE 3: none built in | E4, E7, E10, E12, E16, E19, E20 |
| Accuracy of that score or its inputs | **Unresolved** for every pairing. No study naming a current model was found in a bounded PubMed search | E23 to E27 |
| Strain or load coaching | **Unresolved.** Whoop's Strain counts cardiovascular and muscular load on a 0 to 21 scale. Garmin, Polar and Fitbit publish load features under other names with no stated equivalence. Oura: none captured. Readiness Coach: none | E4, E7, E12, E10, E36 |
| Heart health extras (ECG, blood pressure insights, rhythm alerts) | Whoop Life lists them; Apple Watch Series 12 lists an ECG app and hypertension notifications. For the three bands and Oura: **not captured**, so Unresolved | E1, E19 |
| Screen and GPS | Whoop, CIRQA and Loop have no screen by their makers' statements. Fitbit Air: **not stated on the captured Google page** (Engadget says it "doesn't have a distracting screen", a lead; U7). CIRQA uses the phone's GPS; Loop has none; Whoop's sensor has none. Apple Watch has a display | E4, E7, E12, E19, E34 |
| Sharing HRV with Apple Health apps | **Tie at "no"** for Whoop, Oura and Polar by their own documents. Garmin and Fitbit: Unresolved this run | E3, E17, E13 |

### 7d. Trials, promotions, required tier and evidence model

| Option | Trial or promotion captured | Tier needed for the recovery score | Evidence model in this packet |
|---|---|---|---|
| Whoop | 1-month trial and 30-day return described in the cancellation article; current promotions Unknown (whoop.com refused) | One, the lowest tier, whose feature cell begins "Core fitness and recovery insights, Strain & Sleep tracking" (E1) | Vendor help centre, three files partial |
| Garmin CIRQA | None on the page; Connect+ has a free trial of uncaptured length | None | Vendor product page data; rendered page not viewed |
| Google Fitbit Air | Three months of Premium included; a holiday deal on a special edition only | None, by Interpretation of the feature table | Vendor store page |
| POLAR Loop | None captured | None | Vendor product page and support article |
| Amazfit Helio Strap | Unknown | Unknown | None |
| Oura Ring 5 | First month of membership free | The Readiness score shows without membership; detail needs it | Vendor store, membership and help pages |
| Apple Watch | Not captured | Series 12 or Ultra 4 hardware for the Readiness app | Vendor product and store pages |
| Athlytic | One week free | Subscription, as far as captured | App Store listing and vendor site |
| Bevel | None captured | Unknown | App Store listing and vendor home page |
| Readiness Coach | 7 days of full Pro on new accounts; 14-day trial on annual | Free tier | First-party product facts |

Nothing in this table or the three above rests on a test.

Per option, what it lacks against Whoop on captured evidence: **CIRQA**: 10 days against 14; several coaching features sit behind Connect+ (E7). **Fitbit Air**: about a week of battery; the coach needs Premium after three months; needs a Google account (E10). **POLAR Loop**: 8 days in the copy; no heart-rate broadcast (Polar's FAQ says it does not "support broadcasting to external devices") and no GPS (E12). **Oura Ring 5**: a membership is still needed for anything beyond three scores; no strain feature captured (E16). **Apple Watch**: charging about daily; the Readiness app is listed for Series 12 and Ultra 4, not SE 3 (E19, E20). **Athlytic**: no hardware; needs an Apple Watch or another wearable that writes HRV to Apple Health (E21). **Bevel**: no hardware; which wearables it needs was not captured (E22). **Readiness Coach**: no strain score, no hardware, iPhone only, no ratings yet and no validation study (E36).

Claim-scope ceiling for the whole section: according to each maker's US page on 10 December 2026. No statement about how any device performs.

## 8. Evidence ledger

All captures were made on 2026-12-10 (`retrieved_at`). Paths are relative to `.runtime/`. Status words follow the doctrine: Observed, Attributed, Calculated, Interpretation, Unknown.

### Whoop (help centre only; whoop.com refused)

**E1** `source` WHOOP Support, "Membership Pricing" (article dated Nov 13, 2026)
- source_url: https://support.whoop.com/s/article/Membership-Pricing?language=en_US. Capture: `sources/whoop-support-membership-pricing.md` (Browser pane, complete). method: official help documentation. support: direct. confidence: high for list prices; promotions unknown.
- Quotes:
  - WHOOP One price cell: "In United States, Mexico, Canada, the EU, or the UK: $199 per year". Outside those regions the cell reads "$149 first year, then $199 renewal." with a "Certified Pre-Owned 4.0 Sensor".
  - Hardware in the listed regions: "5.0 Sensor, Obsidian SuperKnit band, and a Wireless PowerPac" (the cell is cut at that point in the page text returned).
  - Peak row: $239, "Everything in One + Health Monitor, Stress Monitor, Healthspan (WHOOP Age & Pace of Aging)". Life row: $359, "5.0 Medical Grade Sensor".
  - Feature table: "Health Monitor (tracks key vitals like HRV, RHR, Respiratory Rate)" is crossed for One and ticked for Peak and Life. "Daily Blood Pressure Insights" and "On-demand ECG readings" are ticked for Life only.
  - "WHOOP One does not include Health Monitor, Stress Monitor, or Heart Screener features."
  - Monthly: "WHOOP One: $25/month WHOOP Peak: $30/month WHOOP Life: $40/month" and "Month to Month subscriptions are no longer available as a standard signup option but remain accessible in select renewal scenarios".
  - "Monthly billing is available to members who have completed their 12-month commitment. Monthly membership is not available to all members and may vary based on location."
  - "New members can select a 24-month membership when signing up."
- Limit: whether a One member can see a nightly HRV figure anywhere in the app is not stated. The table says the Health Monitor view is not included; Recovery itself uses HRV (E4). Do not write that Whoop One hides HRV.

**E2** `source` WHOOP Support, "Canceling Your Membership" (Nov 12, 2026)
- https://support.whoop.com/s/article/Canceling-Your-Membership?language=en_US. Capture: `sources/whoop-support-canceling-membership.md` (Browser pane, complete). support: direct. confidence: high.
- Quotes: "Once your membership has ended, WHOOP will no longer collect, upload, or analyze your biometric data." "Yes, you will be able to view your past data, but new data will not be recorded after cancellation." "You can continue using WHOOP and collecting data until the last day of your membership term." "The commitment period remains 12 months." Pause: "Select the duration (up to 3 months)." Trial: "you must initiate a return within the 1-month trial period" and "A $110 restocking fee applies if the hardware is not returned."
- A 30-day return for a refund is described in a table headed "Within 30 Days of Receipt".

**E3** `source` WHOOP Support, "Apple Health Integration" (Nov 26, 2026)
- https://support.whoop.com/s/article/Apple-Health-Integration?language=en_US. Capture: `sources/whoop-support-apple-health-integration.md` (Browser pane; some FAQ groups omitted, stated in the header). support: direct. confidence: high.
- Quotes: "Apple Health uses SDNN (Standard Deviation of Normal-to-Normal) for HRV, while WHOOP calculates RMSSD (root mean square of successive differences). WHOOP does not export HRV data to Apple Health at this time." Exported items listed include "Resting Heart Rate (RHR)", "Respiratory Rate", "Blood Oxygen (SpO2)", sleep, heart rate during activities, workouts and steps.

**E4** `source` WHOOP Support, Recovery, Strain and "What is WHOOP" basics (PARTIAL)
- Capture: `sources/whoop-support-recovery-strain-basics.md` (Browser pane; Recovery first 5,000 characters, article dated Sep 11, 2025; Strain first 3,500 characters, dated Nov 30, 2026; basics article filtered lines only). URLs: https://support.whoop.com/s/article/WHOOP-Recovery?language=en_US ; https://support.whoop.com/s/article/WHOOP-Strain?language=en_US ; https://support.whoop.com/s/article/WHOOP-Basics?language=en_US. support: direct for what is quoted. confidence: medium, because the rest of each article was not read.
- Quotes: "High Recovery (Green, 67% or above)"; "Moderate Recovery (Yellow, 34-66%)" (printed with a hyphen; write "34 to 66%"). On HRV: "One of the two biggest contributors to Recovery. WHOOP compares your current HRV to your 30-day baseline". "Strain is a personalized, non-linear score from 0 to 21". "WHOOP measures Strain based on cardiovascular load and muscular load." "WHOOP 5.0 and WHOOP MG are designed for continuous wear without screen interference." "the sensor itself does not have a built-in GPS."
- The basics lines list Recovery inputs including HRV, skin temperature, "Blood Oxygen Saturation (SpO₂), and Menstrual Cycle Phase (when applicable)".

**E5** `source` WHOOP Support, sensor battery troubleshooting (Aug 28, 2025)
- https://support.whoop.com/s/article/Sensor-Battery-Drains-Too-Quickly?language=en_US (found through the help centre's own search). Capture: `sources/whoop-support-sensor-battery.md` (Browser pane, complete). support: direct. confidence: medium. It is a troubleshooting article, not a specification page.
- Quotes: "WHOOP 4.0: Expected battery life is 5 days." "WHOOP 5.0 & MG: Expected battery life is 14 days."
- Note: competitors write "14+ days" (E31, E32). That wording was not captured from Whoop. Write it as 14 days expected.

**E6** `source` WHOOP Support, "Billing Renewal Cycle & Timeline" (PARTIAL, Nov 12, 2026)
- https://support.whoop.com/s/article/Billing-Renewal-Cycle-Timeline?language=en_US. Capture: `sources/whoop-support-billing-renewal-excerpts.md` (filtered lines; table headings not returned). support: partial. confidence: medium.
- Quotes: "The renewal pricing for 12 & 24 month memberships are:" followed by rows reading WHOOP One $199 and $299, WHOOP Peak $239 and $399, WHOOP Life $359 and $599. "Annual memberships renew every 12 months, while eligible 24-month memberships renew every 24 months."
- Interpretation: the second figure in each row is the 24-month price. The column headings were not captured, and the page calls these renewal prices; whether a new member pays the same at sign-up is Unknown (U3).

### Garmin

**E7** `source` Garmin US, CIRQA Smart Band product page
- https://www.garmin.com/en-US/p/1989182/ (found from the Garmin home page navigation, not a guessed address). Capture: `sources/garmin-cirqa-product.md` (embedded page data; rendered page not viewed). support: direct. confidence: high for price and listed features; medium for presentation.
- Structured data: eight variants, each list price $199.99 USD, no sale price.
- Quotes: "Health and fitness tracker, NO SUBSCRIPTION REQUIRED". "as well as fitness features with no subscription required." (the sentence begins by calling it a discreet, screenless smart band; a footnote digit sits mid-sentence in the capture). "Up to 10 days of battery life between charges". "WORKS WITH THE GARMIN CONNECT ™ APP; NO SUBSCRIPTION REQUIRED". Training readiness card: "Wake up and get a readiness score based on your sleep quality, recovery and more, so you can determine whether to go hard or take it easy." HRV status card: "Gain a better understanding of your overall health, recovery and training performance while you sleep." Wear: "on your wrist or with an upper arm band (sold separately)". Broadcast: "Broadcast heart rate from your CIRQA Smart Band to compatible Garmin devices". Connect+: "With an optional Garmin Connect+ plan" for live activities, coach plans, nutrition tracking and AI insights; meditation and breathwork cards say "(requires a Garmin Connect+ plan)".
- Spec table: "Smartphone compatibility" iPhone, Android; "Battery life" up to 10 days; GPS speed and distance "yes (connected GPS)"; HRV status, recovery time, smart wake alarm ticked.
- Disclaimer: "This is not a medical device and is not intended for diagnosing or monitoring any medical condition".
- Battery test conditions: not captured (support.garmin.com refused).

**E8** `source` Garmin Technology pages: Training Readiness, Body Battery, HRV Status
- https://www.garmin.com/en-US/garmin-technology/running-science/physiological-measurements/training-readiness/ ; https://www.garmin.com/en-US/garmin-technology/health-science/body-battery/ ; https://www.garmin.com/en-US/garmin-technology/health-science/hrv-status/. Captures: `sources/garmin-tech-training-readiness.md`, `sources/garmin-tech-body-battery.md`, `sources/garmin-tech-hrv-status.md` (embedded page data). support: direct. confidence: high.
- Quotes: "The primary drivers behind your training readiness assessment are how well you slept last night and residual recovery demands of recent activities." "Your training readiness is classified from poor to prime with low, moderate, and high in between." "Check product pages for feature compatibility." Body Battery: "The Body Battery feature works by continuously analyzing combinations of heart rate, heart rate variability (HRV) and movement data while you wear your device." HRV status: the page says a wearer must "routinely wear your Garmin device overnight for around three weeks before HRV status becomes fully active."

**E9** `source` Garmin US, Garmin Connect+ product page
- https://www.garmin.com/en-US/p/1565777/. Capture: `sources/garmin-connect-plus.md`. Structured data: Annual Plan $69.99 USD, Monthly Plan $6.99 USD. Quote: "Try Garmin Connect+ now for free" (footnoted for first-time subscribers; trial length not captured).

### Google Fitbit Air

**E10** `source` Google Store US, Google Fitbit Air
- https://store.google.com/us/product/google_fitbit_air?hl=en-US. Capture: `sources/google-store-fitbit-air.md`. support: direct. confidence: high for price and listed features.
- Quotes: "From $99.99" (the page adds a four-payment option of $25.00). "Comfortable 24/7 tracking, powerful sensors, and up to a week of battery." "Google Fitbit Air measures your Cardio Load and Readiness score, then gives you a daily goal that helps you perform your best." Metrics: "heart rate variability, breathing rate, skin temperature variation, and resting heart rate". "Start strong with 3 months of Google Health Premium on us." Coach: "Included in a Google Health Premium membership." Requirements: "Android 11.0 or newer Apple iOS 16.4 or newer" and "A Google account is required to set up and pair your Google Fitbit Air".
- The page's comparison of the free Google Health app and Premium lists readiness, cardio load and sleep score under the base app's "Features when paired with a Pixel Watch or Fitbit device". Interpretation: the Readiness score does not need Premium. The page does not say so in one sentence.
- A holiday deal on the page applies to a special edition, not the standard band. Prices may move in December.

**E11** `source` Google Store US, Google Health Premium
- https://store.google.com/us/product/google_health_premium?hl=en-US. Capture: `sources/google-store-health-premium.md`. Quote: "Starting at $9.99/month". Annual price: not captured (U5).

### Polar

**E12** `source` Polar US, POLAR Loop product page
- https://www.polar.com/us-en/loop. Capture: `sources/polar-loop-product.md`. support: direct. confidence: high. Visible price $199.99; the page's structured data gives USD.
- Quotes: "POLAR Loop is a screen-free, subscription-free fitness band that helps you sleep better, recover smarter, and stay active" (sentence continues after a dash). "No monthly fees. No locked features. Full access to every feature from day one." "With up to 8 days on a single charge and 4 weeks of onboard memory". Nightly Recharge: "Combines your sleep score with heart rate, HRV, and breathing data to calculate your overnight recovery". "Tracks heart rate variability as you sleep". Training Loads: "Shows the strain each session puts on your body versus your tolerance". "Polar Loop does not have built-in GPS."
- Contradiction inside the page: the copy says up to 8 days; the specification table lists "Smartwatch mode: **10 d**". Use the 8-day figure and note the table.
- Accuracy wording on the page: "Lab-tested. Peer-reviewed. Real-world proven." No study is named beside it in the capture. Not usable as accuracy evidence.
- The product is named POLAR Loop on the page. A FAQ mentions a separate business product, Polar 360.

**E13** `source` Polar Support, "Connecting Polar Flow with Apple Health"
- https://support.polar.com/en/support/connecting_polar_flow_with_apple_health (linked from the Loop page FAQ; Polar Global English). Capture: `sources/polar-support-apple-health.md`. support: direct. confidence: high.
- Quotes: "You can only sync data from Polar Flow app to Apple Health." Synced list: Active Energy, "Heart rate: heart rate during workouts. Note! Continuous heart rate is not synced.", Resting Energy, Sleep Analysis, Steps, Weight, Workouts. **No HRV and no resting heart rate in the list.**

### Oura

**E14** `source` Oura, Oura Ring 5 store page
- https://ouraring.com/store/rings/oura-ring-5. Capture: `sources/oura-ring-5-product.md`. support: direct for features; partial for US price (no currency code or country on the page; fetched from outside the US). confidence: medium for price.
- Finishes and prices as printed: Silver $399, Black $399; Gold, Deep Rose, Stealth and Brushed Silver $499. Battery: "One charge lasts up to 6-9 days of battery life, depending on ring size and usage" (hyphen as printed; write "6 to 9 days"). "Available on iOS and Android".
- Accuracy claims on the page: "Rebuilt for greater accuracy", a 99% heart rate figure and a 95% sleep staging figure, footnoted to Oura's own blog and to the paper in E27. Not usable for Ring 5 (see E27).

**E15** `source` Oura, membership page
- https://ouraring.com/membership. Capture: `sources/oura-membership.md`. support: direct. confidence: high.
- Quotes: "A comprehensive view of your health for just $5.99 USD/month. New members get their first month free." The footnote gives $69.99 USD a year before tax for US members.

**E16** `source` Oura Help, "Oura Membership"
- https://support.ouraring.com/hc/en-us/articles/4409086524819-Oura-Membership. Capture: `sources/oura-support-membership.md`. support: direct. confidence: high.
- Quotes: "Without an active membership, you'll only be able to see your three daily Oura scores (Readiness, Activity, and Sleep), ring battery, basic profile information, app settings, and the Explore content." "Oura Membership only applies to Gen3 and newer."

**E17** `source` Oura Help, "Apple Health Integration" (last updated December 2, 2026)
- https://support.ouraring.com/hc/en-us/articles/360025438734-Apple-Health-Integration. Capture: `sources/oura-support-apple-health.md`. support: direct. confidence: high.
- Available for Gen3 or later with active membership, iOS only. Exported list: Active Energy, "Heart Rate: in one-minute intervals", Height, Mindful Minutes, "Respiratory Rate: average nighttime respiratory rate", Sleep (duration, start, end, stages), Steps, Weight, Workout Routes, Workouts. **No HRV in the list.**

### Apple

**E18** `source` Apple US store, Apple Watch buy page
- https://www.apple.com/shop/buy-watch/apple-watch. Capture: `sources/apple-store-buy-watch.md`. support: direct. confidence: high.
- Series 12 "From $399"; Ultra 4 "From $799"; SE 3 "From $249". "Apple Watch Ultra 4, Apple Watch Series 12, and Apple Watch SE 3 require an iPhone 11 or later with iOS 27 or later."

**E19** `source` Apple, Apple Watch Series 12 product page
- https://www.apple.com/apple-watch-series-12/. Capture: `sources/apple-watch-series-12.md`. support: direct. confidence: high.
- Quotes: "Should you rest or put yourself to the test? Now a personal readiness score lets you know." "Your score is determined each morning by analyzing your recent activity, vitals, and sleep" (sentence continues after a dash). Feature list: "Readiness app", "Recovery HRV", "Hypertension notifications", "ECG app", "Sleep score". "Up to 24 hours of normal use" and "Up to 38 hours in Low Power Mode".
- Apple's accuracy line, "the most accurate heart rate sensing in a wearable", is footnoted on Apple's page; the footnote was not examined and the claim is not used.
- Apple's Readiness support article was not captured today (section 2). For how the score works, link the site's existing articles (section 9).

**E20** `source` Apple, Apple Watch SE 3 product page
- https://www.apple.com/apple-watch-se-3/. Capture: `sources/apple-watch-se-3.md`. support: direct for what is listed; partial for the absence. confidence: medium to high.
- SE 3 list includes "Sleep score", Vitals app, "Up to 18 hours of normal use" and "Up to 32 hours in Low Power Mode". The Series 12 comparison column on the same page lists "Readiness app" and "Recovery HRV"; the SE 3 list does not. Negative claim status: `not listed on the captured page`. Apple's compare page, which SensAI reports as saying "Not available" (E33, lead), was fetched but not converted to a capture.

### Apps

**E21** `source` Athlytic: US App Store listing and vendor site
- https://apps.apple.com/us/app/athlytic-fitness-recovery/id1543571755 ; https://athlyticapp.com/. Captures: `sources/appstore-athlytic.md`, `sources/athlytic-site-home.md`, `sources/athlytic-site-support.md`. support: direct. confidence: high.
- In-app purchases: "Athlytic Pro (Yearly) $29.99 Athlytic Pro (Monthly) $4.99". Site: "$29.99 / year or $4.99 / month 7-day free trial." Listing: "Athlytic reads your overnight HRV and resting heart rate against your own baseline and tells you how recovered you are. On Apple Watch Series 12 and Ultra 4, Recovery uses Apple's new Recovery HRV." "Your cardiovascular load is tracked 24/7 and scored 0 to 10." "An Apple Watch is needed for most features, since HRV and resting heart rate come from the watch. Some third-party wearables that write HRV to Apple Health also work." "Requires iOS 17.0 or later." Site: "Your Apple Health data never leaves your Apple devices."
- Whether anything works without subscribing: not captured.

**E22** `source` Bevel: US App Store listing and vendor site
- https://apps.apple.com/us/app/bevel-ai-health-coach/id6456176249 ; https://www.bevel.health/. Captures: `sources/appstore-bevel.md`, `sources/bevel-site-home.md`. support: direct. confidence: high for prices; low for the free and Pro split.
- In-app purchases: "Bevel Pro - Monthly $14.99 Bevel Pro - Annual $99.99", plus credit packs. "Bevel is available for free with the option to upgrade to Bevel Pro with an auto-renewing subscription." "Strain Score: Measure how hard your body is working throughout the day." "Requires iOS 18.0 or later." Apple Watch: "Requires watchOS 10.6 or later." Site: "Get started with Bevel for free today."
- Release notes on the listing mention "the workout source, such as Apple Watch, Garmin, or Oura". Where Bevel reads its data from, which scores need Pro, and which wearables it supports: not captured (help pages are client-rendered shells; the site's "Works with" strip is images).

### Accuracy: primary studies

**E23** `observation` PubMed search log, 2026-12-10 (negative finding)
- Route: NCBI E-utilities. Capture: `sources/pubmed-searches-and-abstracts-2026-12-10.txt` (round 1 log, abstracts, round 2 log, titles, round 2 abstracts).
- **Round 1 is not relied on.** It used exact phrases in title and abstract. Every zero came back with PubMed's warning that the quoted phrase was not in its phrase index, and one of those phrases, "Oura Gen 4", does occur in the abstract of a record PubMed holds (E24). So an exact-phrase zero does not show the words are absent.
- **Round 2 (relied on)** combined single words and indexed phrases with AND. Three positive controls ran first and each returned the known record: Oura with "Generation 4" returned PMID 40834291; Whoop with 4.0 returned 16 records including 40834291 and 40303381; Apple Watch with "Series 8" and polysomnography returned 4 including 40303381.
- Round 2 results, title and abstract fields: Cirqa 0 (also 0 in all fields). Amazfit with Helio 0; Helio with strap 0. Whoop with MG 0. Oura with "Ring 5", "Generation 5" or "Gen 5" 0. Apple Watch with "Series 12" 0; with "Series 11" 0. Athlytic 0 (all fields). Bevel with app or wearable and recovery or heart rate variability 0.
- Round 2 queries that returned records, with what the titles and abstracts show: Whoop with 5.0, 3 records, none about a Whoop 5.0 (one used the "WHOOP Strap 2.0 device", one a "fitness tracker (WHOOP 4.0)", and one is a 1994 paper on pertussis). Fitbit with Air in 2025 to 2026, 8 records, all about air pollution, air quality or unrelated topics by title. Polar with Loop in 2025 to 2026, 123 records; the first 12 titles are chemistry, materials, microbiology and robotics papers. Polar with 360 and a wearable term, 17 records; none of the 12 titles listed concerns a Polar 360 band. Apple Watch with Ultra in 2026, 2 records, a case report and a signal-processing paper. Amazfit with validation terms, 4 records dated 2020 to 2024. Whoop in 2026, 29 records, and Oura in 2026 with validation terms, 14 records: the first 12 titles of each were listed and nine abstracts that looked like device studies were read. The devices those abstracts name are Oura Ring Gen 3 or third generation (three records), an Oura Ring with no generation given (three records), Fitbit Charge 6, Fitbit Inspire 3, Fitbit Sense 2, Garmin Vivosmart 5, Garmin Vivoactive 5, Apple Watch SE with no generation given, Google Pixel Watch 2, Polar Ignite 3, Polar Pacer, Xiaomi Watch 2, WHOOP Strap 2.0 and WHOOP 4.0. None names a device in section 7.
- Status of the negative claim: `not found in what was searched`. Bounds: one database; title and abstract fields; one date; for the three broad queries only the first 12 titles were listed, so records beyond those were not seen (17 of 29 for Whoop in 2026, 2 of 14 for Oura, 111 of 123 for Polar with Loop). Google Scholar, preprint servers, conference abstracts, full texts and vendor white papers were not searched. Write that no published validation study naming any of these 2026 models was found in a PubMed search on 10 December 2026, not that none exists.

**E24** `source` Dial et al., Physiological Reports 2025;13(16):e70527 (abstract)
- doi 10.14814/phy2.70527, PMID 40834291, https://pubmed.ncbi.nlm.nih.gov/40834291/. Abstract in the E23 capture. support: direct for the devices named; none for current models. confidence: medium (abstract only).
- Devices and generations: "Garmin Fenix 6, Oura Generation 3, Oura Generation 4, Polar Grit X Pro, & Whoop 4.0", nocturnal resting heart rate and HRV against ECG. "Thirteen healthy adults (6 females)" and 536 nights. HRV concordance: Oura Gen 4 0.99, Oura Gen 3 0.97, WHOOP 0.94, Garmin 0.87, Polar 0.82. The authors declare no competing interests.
- Scope ceiling: thirteen people; older hardware; none of the devices in section 7 except by brand. Whoop 4.0 is not the sensor shipped to US members now (E1).

**E25** `source` Schyvens et al., Sleep Advances 2025;6(2):zpaf021 (abstract)
- doi 10.1093/sleepadvances/zpaf021, PMID 40303381, https://pubmed.ncbi.nlm.nih.gov/40303381/. Abstract in the E23 capture.
- Devices: "Fitbit Charge 5, Fitbit Sense, Withings Scanwatch, Garmin Vivosmart 4, Whoop 4.0, and the Apple Watch Series 8" against polysomnography; 62 adults, one night. "The Cohen's kappa coefficients of the wearable devices ranged from 0.21 to 0.53, indicating fair to moderate agreement with PSG."

**E26** `source` Miller, Sargent, Roach, Sensors 2022;22(16):6317 (abstract)
- doi 10.3390/s22166317, PMID 36016077, https://pubmed.ncbi.nlm.nih.gov/36016077/. Abstract in the E23 capture.
- Devices: "Apple Watch S6, Garmin Forerunner 245 Music, Polar Vantage V, Oura Ring Generation 2, WHOOP 3.0 and Somfit"; 53 adults, one laboratory night. Conclusion in the abstract: "all six devices require improvement for the assessment of specific sleep stages". Conflict statement: the authors' group "receives support for research (i.e., funding, equipment) from WHOOP Inc. However, WHOOP was not involved in the design, conduct or reporting of this study."

**E27** `source` Altini and Kinnunen, Sensors 2021;21(13):4302 (abstract; the paper Oura's Ring 5 page footnotes)
- doi 10.3390/s21134302, PMID 34201861, https://pubmed.ncbi.nlm.nih.gov/34201861/ (address formed from the PMID in the record). Abstract appended to the E23 capture.
- The abstract describes "physiological data from a wearable ring" from 106 individuals and reports 96% two-stage and 79% four-stage accuracy for the full model. **It names no ring generation**, was published in 2021, and both authors are tied to Oura ("H.K. is employed by Oura Health, M.A. is an advisor at Oura Health."). It cannot support an accuracy claim for Ring 5.

**E28** `source` Lee et al., J Clin Sleep Med 2025;21(3):573-582 (abstract, meta-analysis)
- doi 10.5664/jcsm.11460, PMID 39484805. Abstract in the E23 capture. 24 studies of wrist-worn sleep trackers against polysomnography, searched to March 2024; significant differences in total sleep time, sleep efficiency, sleep latency and wake after sleep onset. Background only: device generations are not listed in the abstract.

Summary for the writer: the only primary evidence found concerns Whoop 3.0 and 4.0, Oura Gen 2 to Gen 4, and older Garmin, Polar, Fitbit and Apple models. Nothing found names Whoop 5.0 or MG, CIRQA, Fitbit Air, POLAR Loop, Helio Strap, Oura Ring 5, Series 12, or any of the three apps. No reviewer test is admitted as accuracy evidence.

### SERP, competitors and leads

**E29** `site_observation` Supplied Ahrefs SERP file. `serp-whoop-alternative-us.json`, orchestrator, retrieved 2026-12-10, Ahrefs update 2026-11-28. Positions, DR, traffic estimates, keyword metrics, People Also Ask questions and AI Overview source URLs as tabulated in sections 1 and 3. Not independently re-run.

**E30** `source` Livity. https://livity-app.com/en/blog/best-whoop-alternatives. Capture: `competitors/livity-best-whoop-alternatives.md` (frozen). Benchmark and quotes in section 3. Its prices for Amazfit ($99.99 in its comparison table) and its Fitbit and Garmin subscription notes are **leads only**; it gives Google Health Premium as $9.99 a month or $99.99 a year.

**E31** `source` JCVital. https://jcvital.com/blogs/wearable-guides-comparisons/best-whoop-alternatives-with-ecg-features-2026-tested-compared. Capture: `competitors/jcvital-best-whoop-alternatives.md` (frozen). The URL slug contains "tested-compared" while the page says it is not a tested review.

**E32** `source` Sychedelic. https://sychedelic.com/blogs/whoop-alternatives (body from https://prelaunch.sychedelic.in/content/blogs/whoop-alternatives.md). Capture: `competitors/sychedelic-whoop-alternatives.md` (frozen). Leads only: Helio Strap $99.99, "Up to 10 days", launched June 2025 and listed out of stock in June 2026; Fitbit Air water resistance and seven-night wait for a first Readiness score; Whoop data export steps; Whoop water rating; Whoop selling the band separately in some markets; Cirqa battery with overnight blood oxygen on; a reply letter to E24 by Whoop-affiliated authors (not captured).

**E33** `source` SensAI (inspected, not selected). https://www.sensai.fit/blog/best-whoop-alternatives-2026. Capture: `inspected-not-selected/sensai-best-whoop-alternatives-2026.md`. Leads only: Helio Strap $99.99 and sold out on 6 October 2026; Google Health Premium "$99 a year" (Engadget and Livity say $99.99, E34 and E30: the leads disagree); Garmin Connect and Google Health write no HRV to Apple Health; Apple's compare page marks Readiness as not available on SE 3; Apple Watch writes HRV to Apple Health.

**E34** `source` Engadget (inspected, not selected). https://www.engadget.com/2328180/whoop-alternatives-worth-considering-health-fitness-tracking/. Capture: `inspected-not-selected/engadget-5-whoop-alternatives.md`.

**E35** `source` Lifestack (inspected, not selected). https://lifestack.ai/blog/whoop-competitors. Capture: `inspected-not-selected/lifestack-whoop-competitors.md`.

### Publisher's product and site

**E36** `source` Readiness Coach, first-party facts
- `.runtime/product-facts.md` (orchestrator, frozen for this run). method: first-party record. support: direct. confidence: high. Only these facts may be used:
- App Store name Readiness Coach: HRV Score; version 1.3.1, live since 2026-11-30; iPhone only, iOS 16.4 or later; no Android; no Watch app. App Store link https://apps.apple.com/app/id6760478506 (once).
- Reads overnight HRV, resting heart rate, sleep, steps and workouts from Apple Health; manual HRV entry; an optional direct Garmin link (not to be led with).
- Score: 45% recovery (HRV 60%, resting heart rate 40%), 40% sleep, 15% stress; 30-day baselines; 7-day calibration.
- Does not use wrist temperature, respiratory rate or blood oxygen. No hardware. **No strain score; not a like-for-like replacement for Whoop Strain.**
- Free tier: daily score, components, widget, manual HRV, streaks, 7-day history, 3 coach questions a week, one free briefing a week. New accounts get 7 days of full Pro. Pro is $4.99 a month or $29.99 a year, with a 14-day trial on annual, from 1 December 2026. No lifetime plan to mention.
- AI features send metrics to Anthropic's Claude. 0 App Store ratings. No validation study.
- Compatibility boundary set by the product facts and confirmed by this packet: do not say it works with Whoop, Oura or Polar data. All three vendors' Apple Health export lists omit HRV (E3, E17, E13). Fitbit: not captured (U6); say nothing. Garmin: the optional direct link exists; Garmin's Apple Health behaviour was not captured this run and is covered by an existing article (section 9).

**E37** `site_observation` thereadiness.app, 2026-12-10
- All thirteen inventory URLs returned HTTP 200. https://thereadiness.app/blog/whoop-alternatives/ returned 404 (slug free). Twelve Markdown files exist in `website/src/content/blog`.
- Overlap read from the repo: `whoop-vs-apple-watch.md` already carries the three Whoop tiers at $199, $239 and $359, the monthly-billing rule, a three-year cost table for Whoop tiers against SE 3, Series 12 and Ultra 4, and which Apple Watch models list the Readiness app. `apple-watch-readiness-older-watches.md` covers options for watches without Apple's Readiness. `garmin-hrv-apple-health.md` states that Garmin Connect does not write HRV to Apple Health and describes the direct link. These should be linked, not repeated.

**E38** `calculation` Costs over one, two and three years, list prices, before tax (Calculated)
- Whoop, annual renewals at list (E1): One $199, $398, $597. Peak $239, $478, $717. Life $359, $718, $1,077. If the 24-month figures in E6 apply: One $299 for two years against $398; Peak $399 against $478; Life $599 against $718.
- CIRQA $199.99 and POLAR Loop $199.99 at every horizon (E7, E12). With Connect+ on annual billing, CIRQA is $269.98, $339.97, $409.96 (E9); Connect+ is optional.
- Fitbit Air $99.99 at every horizon (E10). With Premium at $9.99 a month after the three included months: year one $99.99 + 9 x $9.99 = $189.90. Later years need the annual price (U5).
- Oura Ring 5 from $399 (E14) plus membership (E15). Annual billing: $468.99 after one payment, $538.98 after two, $608.97 after three; with the free first month, three payments cover 37 months. Monthly billing for year one: $399 + 11 x $5.99 = $464.89.
- Apple Watch SE 3 $249 plus Athlytic at $29.99 a year: $278.99, $308.98, $338.97 (E18, E21). Plus Bevel Pro at $99.99 a year: $348.99, $448.98, $548.97 (E22). Plus Readiness Coach Pro at $29.99 a year: $278.99, $308.98, $338.97; $249 on the free tier (E36). Series 12 from $399 with Apple's own Readiness and no fee stated (E18, E19).
- Break-even: a $199.99 band costs 99 cents more than the first year of Whoop One and nothing after.
- Assumptions: list prices on 2026-12-10, no promotions, no tax, no replacement hardware, no accessories.

### Contradictions and negative-claim audit

- **C1, what happens to Whoop data after cancelling.** Whoop: past data viewable, new data stops (E2). Livity: data inaccessible without resubscribing (E30). Engadget: "the tracker stops working" (E34), which fits Whoop's statement that data is no longer collected. Use Whoop's wording. Do not write "paperweight".
- **C2, Whoop battery.** Whoop help centre: 14 days expected (E5). Competitors: "14+ days" (E31, E32, E33), probably from whoop.com, which was refused. Use E5.
- **C3, POLAR Loop battery.** 8 days in copy, "10 d" in the spec table, same page (E12).
- **C4, Oura without membership.** Oura: three scores remain (E16). Livity: does not work without membership (E30). Use Oura.
- **C5, Google Health Premium annual price.** $99 (SensAI) against $99.99 (Engadget, Livity). None is a vendor capture. Unknown (U5).
- **C6, product names.** "Polar Loop 2" in a video title against "POLAR Loop" on Polar's page (E12). "Cirqa" in competitor copy against "CIRQA" on Garmin's page (E7).
- **Negative claims and their status:** Whoop does not export HRV to Apple Health: vendor statement (E3). Oura and Polar do not export HRV to Apple Health: `not in the vendor's published list` (E17, E13), which is strong but is an absence from a list. SE 3 has no Readiness app: `not listed on the captured page` (E20). No validation study for 2026 models: `not found in what was searched` (E23). POLAR Loop has no subscription: vendor statement (E12). CIRQA needs no subscription: vendor statement, with named features that do need Connect+ (E7). Fitbit Air's Readiness needs no subscription: Interpretation from a feature table (E10). Oura has no strain feature: `not captured`, do not assert; write that none is listed on the pages read.
- **Universal and superlative claims checked:** the statement that every ranking article is published by a company with a product to place is limited to the five organic articles in the supplied list. The statement that only Sychedelic covers accuracy is limited to the three selected pages. Edge verdicts in section 7 are limited to vendor-stated terms.

## 9. Site and internal-link inventory

Inventory supplied by the intake; all destinations verified live today (E37). This is an inventory with honest-fit notes, not final placement. Each at most once.

| Destination | Topic | Where it could honestly fit | Fit | Caveat |
|---|---|---|---|---|
| https://thereadiness.app/blog/whoop-vs-apple-watch/ | Whoop against Apple Watch, three-year costs | The Apple Watch branch, and beside the small cost table, in place of repeating the tier-by-tier comparison | Strong | It holds the same Whoop prices; link, do not rebuild its table |
| https://thereadiness.app/blog/apple-watch-readiness-older-watches/ | Which watches get Apple's Readiness; options for the rest | The sentence saying Series 12 and Ultra 4 list the Readiness app and SE 3 does not | Strong | This run did not capture Apple's support article; lean on this page for the detail |
| https://thereadiness.app/blog/garmin-hrv-apple-health/ | Garmin HRV and Apple Health | The Garmin branch, where the reader asks whether Garmin data reaches iPhone apps | Strong | This run did not re-verify the Garmin behaviour (U6); the link carries the claim |
| https://thereadiness.app/blog/what-is-a-readiness-score/ | The app's model and weights | At the publisher's app entry, as the explanation of how its score is built | Strong, once | Publisher's own model; label it |
| https://thereadiness.app/blog/garmin-body-battery-explained/ | Body Battery and Training Readiness | Where CIRQA's or a Garmin watch's scores are named | Moderate to strong | Intake says not to re-explain; one link |
| https://thereadiness.app/blog/apple-watch-sleep-score/ | Apple's sleep score | Where Apple Watch sleep tracking is listed as an input | Moderate | Only if sleep score is mentioned |
| https://thereadiness.app/blog/what-is-a-good-hrv/ | HRV ranges and what each brand reports | The point that scores and HRV numbers do not carry across brands when switching | Moderate | One of the HRV links at most |
| https://thereadiness.app/blog/why-is-my-hrv-so-low/ | Why HRV reads differently by device | Alternative to the previous row for the point that a new device gives a different number | Moderate | Do not use both |
| https://thereadiness.app/blog/hrv-training/ | Daily HRV decision protocol | A reader who used Whoop Recovery to decide training and wants a method that works on any device | Moderate | Only if the article has a passage on what to do with the number |
| https://thereadiness.app/blog/signs-of-overtraining/ | What a watch can and cannot see | The what-you-lose passage on strain coaching | Weak to moderate | Likely omit |
| https://thereadiness.app/tools/hrv-by-age/ | HRV by age checker | A reader checking a first HRV reading on a new device | Weak | Likely omit |
| https://thereadiness.app/blog/how-much-sleep-for-recovery/ | Sleep need | Tangential to choosing a device | Weak | Likely omit |
| https://thereadiness.app/blog/how-to-increase-hrv/ | Raising HRV | Tangential | None to weak | Omit |

Not link targets: `/privacy/`, `/support/`. Self-link to avoid: the planned URL. App Store link: once, at the publisher's app entry. No orphan, redirect or duplicate issues are visible from these checks; no crawl data was supplied.

## 10. Unknowns and research gaps

- **U1. Amazfit Helio Strap: everything.** Price, subscription terms, battery, features, platform, Apple Health behaviour. Vendor pages returned 429 three times. Competitor figures ($99.99, no subscription, up to 10 days) are leads; SensAI reports it sold out on the US store in October. The article can name it as an option readers will see elsewhere and say the publisher could not confirm its details from Amazfit, or omit it. It cannot state its price or features as fact.
- **U2. Whoop's marketing pages.** Current promotional prices, device descriptions, water rating, warranty, heart-rate broadcast, the trial offer as sold, phone requirements. whoop.com refused. The help centre is the only source.
- **U3. Whoop's 24-month sign-up price** and the column headings of the renewal table (E6).
- **U4. Battery test conditions** for every device. All figures are makers' headline claims.
- **U5. Google Health Premium's annual price** and whether any Fitbit Air metric beyond the coach needs Premium (E10, E11, C5).
- **U6. Whether Garmin Connect and Google Health write HRV to Apple Health.** Not captured this run. SensAI says neither does (lead); the site's own Garmin article says Garmin does not (E37).
- **U7. Fitbit Air details not on the captured Google page:** whether it has a screen (searches of the capture for screen and display wording found nothing; competitors and Engadget describe it as screenless), water rating, exact battery days ("up to a week" is the vendor wording), and the wait before a first Readiness score. The writer needs a vendor sentence, or an attributed one, before calling it screenless.
- **U8. Free-tier contents of Athlytic and Bevel**, and Bevel's supported wearables.
- **U9. Oura Ring 5 US price confirmation** (page without currency code, non-US network) and the charging case price.
- **U10. Accuracy of any current model.** Not found in a bounded PubMed search (E23: one database, title and abstract, part of the result lists unread). Full texts of E24 to E28 were not read.
- **U11. Garmin watches as an alternative.** No Garmin watch product page was captured, so which models have Training Readiness is Unknown here; Garmin says to check product pages (E8).
- **U12. Apple's Readiness support article wording today** (404 from this network).
- **U13. What Reddit readers actually ask and recommend.** Unread; the top result for the query.
- **U14. The site's Domain Rating.** Not in the supplied file.
- **Volatile facts:** every price (December deals are live); Whoop's regional terms; Google's Premium bundle; Athlytic and Bevel pricing; the App Store facts for the publisher's app. Recheck at publication.
- **What would close the largest gaps, for the user to supply if wanted:** the saved text of Whoop's membership or join page as shown to a US visitor, and the saved text of Amazfit's US Helio Strap page. Both refused automated requests; a person opening them in a normal browser and saving the page text into `.runtime/sources/` would turn U1 and U2 from Unknown into quotable evidence. Not required to proceed.

## 11. Checkpoint A handoff

- **Fit verdict:** `article_fit`, medium to high confidence for page one. Dominant intent: find a Whoop replacement without the recurring membership, with a secondary interest in what is lost by leaving.
- **Recommended archetype:** `Alternatives` (confirms the intake). Runner-up archetype: Roundup list, not recommended without testing.
- **Recommended angle:** A, start with what is already on your wrist, bands first, with a sourced Whoop baseline (what it costs, what stops, what stays) near the top and a short accuracy section. Runner-up: B, what stops when you stop paying (subscription terms and cost over time). C (closest or most accurate) not recommended.
- **Competitors:** 3 selected by observed rank and frozen: Livity (4), JCVital (6), Sychedelic (7). Inspected and not selected: SensAI (8), Engadget (news carousel), Lifestack (11). Unread or refused: Reddit (2), Wareable. `register-competitors` exited 0; aggregate hash in section 3. Option flagged: swap SensAI in for JCVital.
- **Products with captured vendor evidence:** Whoop (help centre only), Garmin CIRQA Smart Band and Connect+, Google Fitbit Air and Google Health Premium (monthly price only), POLAR Loop, Oura Ring 5 and membership, Apple Watch Series 12, SE 3 and prices for Ultra 4, Athlytic, Bevel, Readiness Coach (first-party). **Left Unknown:** Amazfit Helio Strap entirely; Garmin watches by model; Whoop marketing-page facts.
- **Material Unknowns:** U1, U2, U5, U6, U10, U11, U13.
- **Proposed boundary for the next stage:** vendor facts only from E1 to E22, worded as in this ledger and dated 10 December 2026; costs only from E38 with its assumptions; accuracy only from E23 to E27, with device generations named and the finding stated as "not found"; no reviewer scores; no statement that any option matches Whoop's accuracy; Whoop cancellation described in Whoop's words (E2); the publisher's app once, among the app options, labelled, with its limits and the compatibility boundary in E36; Amazfit either omitted or named with an explicit "could not confirm"; a plain sentence that nothing was tested.
- **Publication candidates (strongest public links):** Whoop's pricing and cancellation articles (E1, E2); Whoop's Apple Health article (E3); Garmin's CIRQA page (E7); Google Store Fitbit Air (E10); Polar's Loop page and Apple Health article (E12, E13); Oura's membership help article and Apple Health article (E16, E17); Apple's Series 12 page and buy page (E18, E19); the Athlytic and Bevel App Store listings (E21, E22); Dial 2025 and Schyvens 2025 on PubMed (E24, E25).
- **Allowed choices:** accept Alternatives with Angle A; accept Alternatives with Angle B; ask for more evidence first (U1 and U2 are the most valuable additions); swap a competitor; or stop.
- **Needed from the orchestrator or user:** the angle decision; whether to keep JCVital or swap in SensAI as the third benchmark page; whether to omit Amazfit or name it with a caveat; whether the user will supply the two saved pages in section 10.
- **Verification record for this file (run after the last edit):** no em or en dash in the file. 190 double-quoted segments of 12 characters or more were searched for in the files under `.runtime/` (captures, intake, product facts, SERP file) and all were found. A stricter pass matched each quotation inside an evidence record (E1 to E36, 137 segments) against only the capture files that record names, and each quotation in the six benchmark write-ups (29 segments) against only that page's capture: one exception, the words "Not available" in E20, which the text attributes to SensAI (E33) and which are in SensAI's capture. Every URL in the file was matched to a capture header or input file, except the PubMed address in E27, which is formed from the PMID in the captured record. The three registered competitor captures were not modified after registration (their sha256 values still match `run.json`).
- **What this check does not show:** that a quotation is in context, that a paraphrase is fair, or that anything outside the quoted wording is right. Unquoted statements about vendor pages were written from keyword searches of the captures, not from end-to-end reading of every product page.

## 12. Orchestrator addendum (2026-12-10, after the researcher's handoff)

The orchestrator read four vendor pages in a normal browser after the researcher's curl requests were refused or could not show the rendered page. No challenge or bot check appeared on any of them and none was bypassed. This addendum supersedes the Amazfit rows in section 7 (7a to 7d), U1 and U2, and the E5 note on battery wording. Everything else stands.

**E39** `source` Amazfit US store, Helio Strap product page
- source_url: https://us.amazfit.com/products/helio-strap. Capture: `sources/amazfit-helio-strap-product.md` (browser, 2026-12-10; a transcription, see its header). method: vendor product page. support: direct. confidence: high for price and stated terms on the capture date.
- Quotes: "No screen. No noise. Just your body's data." Price shown: "$99.99". "Only ships to US and Canada." "No subscription fees". "Up to 10 days of battery life with typical use." "Use it as a recovery wearable to monitor sleep, HRV, and recovery signals, as a live heart rate source for compatible smartwatches". "Access core insights, personalized guidance, and long term performance tracking through the free Zepp App, with no required monthly subscription." FAQ: "Helio Strap works with both iPhone and Android devices through the Zepp App." FAQ on sync: "shared with supported fitness platforms, including: Strava, TrainingPeaks, adidas Running, Runna, komoot, Relive, Apple Health and more."
- A second model is listed on the same page: Helio Strap Pro at "$199.99", "Up to 11 days", with muscle-load analysis, which the $99.99 strap does not have.
- Limits: the page names no recovery or readiness score and gives no score scale, so the Helio Strap stays OUT of the "a daily recovery or readiness score exists" tie in 7c; say that Amazfit's page describes recovery signals and recovery analysis in the Zepp app. The page does not say which data types reach Apple Health, so HRV into Apple Health is Unknown. Amazfit frames the strap as a complement to a watch: "The Tracker You Can Wear When Your Watch Comes Off." and "It complements a smartwatch by extending tracking when a watch is charging, not being worn, or impractical during certain activities." Do not cite the store's star rating or review count. Availability can change; SensAI reported it sold out in October (lead), and it showed an Add to cart button today.

**E40** `source` WHOOP US, membership page
- source_url: https://www.whoop.com/us/en/membership/. Capture: `sources/whoop-membership-page.md` (browser, 2026-12-10; a transcription, see its header). method: vendor marketing page. support: direct. confidence: high for list prices on the capture date.
- Quotes: "Available at $199/yr", "Available at $239/yr", "Available at $359/yr" for One, Peak and Life, matching E1. "WHOOP 5.0 with 14+ day battery" and "WHOOP MG with 14+ day battery". "Sleep, Strain, & Recovery insights" is on the One card. "Each WHOOP membership includes our most advanced wearable technology, 24/7 health insights, and personalized coaching to help you build lasting habits." "Get a 1-month free trial of Peak membership with a certified pre-owned WHOOP 5.0 device". "Lifetime warranty".
- Effect on E5: Whoop's own page now supports "14+ day battery" for the 5.0 and MG. Either wording is sourced: 14 days expected (E5) or 14+ days (E40).
- Limits: the page gives no monthly price and no 24-month price, so U3 stays open; use the 24-month figures only as E6 allows, or leave them out. FAQ answers were not captured. Water rating, heart-rate broadcast and phone requirements are still not captured.

**E41** `source` Garmin CIRQA Smart Band page, rendered view (verification of E7)
- source_url: https://www.garmin.com/en-US/p/1989182/. Read in a browser on 2026-12-10; element text only, no new capture file. The rendered page shows "$199.99 USD", "Health and fitness tracker, NO SUBSCRIPTION REQUIRED", "WORKS WITH THE GARMIN CONNECT APP; NO SUBSCRIPTION REQUIRED", "SCREENLESS DESIGN WITH ALL-DAY COMFORT", "Up to 10 days of battery life between charges" and a line beginning "Wake up and get a readiness score based on your sleep quali" (cut by the reader). So the E7 wording taken from embedded page data is visible to a reader.

**E42** `source` Oura Ring 5 store page, rendered view (partial verification for U9)
- source_url: https://ouraring.com/store/rings/oura-ring-5. Read in a browser on 2026-12-10 from a network outside the US. The page shows "$399" for Silver and Black and "$499" for the other finishes, with a dollar sign and no country or currency label. U9 stays open in part: write the ring price as shown on Oura's store with a dollar sign, read on 10 December 2026, and do not call it a confirmed US price. The membership price is confirmed as US by Oura's own wording (E15: "$5.99 USD/month or $69.99 USD/annually before tax for US members").

**Corrections to section 3.** In the supplied SERP file, position 1 is the AI Overview and position 5 is the People Also Ask block (four questions, listed in the file). Neither is an article.

**Section 7 rows that change.** Amazfit Helio Strap: $99.99, no required subscription, up to 10 days, iPhone and Android through the Zepp app, no screen, no named recovery score on the page (E39). In 7c it joins the "no required ongoing fee" edge over Whoop and stays out of the daily-score tie.

**Checks rerun on this addendum.** No em or en dash. Every quotation above is present in the named capture file or, for E41 and E42, was read from the rendered page as stated.
