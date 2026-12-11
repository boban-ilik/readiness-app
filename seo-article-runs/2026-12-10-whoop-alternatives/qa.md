# QA: Whoop alternatives (run 2026-12-10-whoop-alternatives)

## 1. Final status

**Pass.** The Alternatives checks are met, including the Whoop baseline and stay path (E1, E2, E4, E40). The publisher's app is one labelled entry, alphabetical among three apps, with its limits and no "cheapest" claim (E36).

Route: writer and editor are host-native subagents, model unknown. Source mode: automatic.

Length: 2,249 words of visible text (body without frontmatter, link URLs and table pipes; the draft is 2,300 by the same count). `wc -w` gives 2,374 against 2,425.

## 2. Material claim, route or citation exceptions

- **Apple Watch Ultra 4 and the Readiness app (closed by the orchestrator).** The run's captures show "Readiness app" only in Series 12 lists (E19, E20). On 11 December 2026 the orchestrator read https://www.apple.com/apple-watch-ultra-4/ in a browser: the page lists "Readiness app" and says a new personal readiness score tells you whether to rest. The claim stands.
- **Amazfit 30-day returns.** Supported by the capture file `sources/amazfit-helio-strap-product.md` (a badge), not by E39's text. Worded as what the product page lists, with no conditions.
- **Narrowed or corrected at edit.**
  - The opening claimed "no required subscription" for all four bands. Google's page never says so outright (E10), so it now reads "none lists a required subscription".
  - "An iPhone app can only score recovery from the data a device hands to Apple Health" was a universal the packet does not support: Bevel's data source is unknown (E22) and Readiness Coach has manual entry and a Garmin link (E36). It is now scoped to Athlytic and Readiness Coach (E21, E36), and the consequence names only Whoop, Oura and POLAR Loop (E3, E17, E13).
  - Whoop monthly billing: the quote is verbatim (E1); the tail now reads "not available to all members", as the source does.
  - Shortlist cells: Oura's fee cell says what remains without membership (E16) and its battery reads "Up to 6 to 9 days" (E14). The SE 3 app cell is scoped to annual plans, because Bevel billed monthly costs more than $99.99 a year (E22).
  - The PubMed bound now states that only the first 12 titles of the three broadest queries were read (E23).
- **Cut for length.** The Whoop trial return rule (E2), Garmin's readiness drivers (E8), Athlytic's iOS requirement (E21) and one repeat of the stay list.
- The lifetime warranty wording (E40), the Oura arithmetic (E38) and the Garmin, Google and Polar sentence (E7, E10, E12) hold as written.

## 3. Mechanical result

`runtime.py qa` passed: 24 links, none repeated and no self-link; headings, table rows, numbers, dates, entities and URLs unchanged between the edited file and `article.md`.

## 4. Reader-visible limitations

- Nothing was tested hands-on, and the article says so. No accuracy claim is made for any 2026 model (E23 to E25).
- The Oura Ring 5 price is given as shown with a dollar sign, not as a confirmed US price (E14, E42).
- Fitbit Air: screen not stated, and the Readiness score without Premium is an interpretation of Google's feature table (E10).
- Bevel's free and Pro split and its data source are unknown (E22).
- No Whoop data-export step is given. One benchmark page has one (E32); no Whoop export page was captured.
- Prices were read on 10 December 2026; recheck at publication.
