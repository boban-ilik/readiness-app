# Plan: Strain score with a daily target (ships as 1.4)

**Saved:** 16 December 2026, after the /clarify interview. No mock yet; the mock is step 1.
**Goal:** win Whoop switchers. "Recovery, Sleep and Strain without a membership" becomes true for any watch that writes heart rate to Apple Health.
**Measure:** App Store product page views turning into downloads. Baseline as read in mid December 2026: 9 downloads from 53 product page views in 30 days. At that volume conversion cannot be read quickly; one good or bad week proves nothing. Sooner signals: whether users open the Strain detail, and whether evening opens appear.
**Honest position:** Strain is parity with Athlytic and Bevel, not a moat. Traffic is still the measured bottleneck, which is why the relaunch assets are part of this release.

## Decisions

1. Data: all-day heart rate from Apple Health, workouts included. Heart rate is already in the app's HealthKit read permissions, so no new permission prompt.
2. Any watch: Strain reads heart rate from Apple Health whichever watch wrote it, Garmin included. Changed on 18 December 2026 after step 0; the first version said Apple Watch first with a "coming" note for Garmin users. Our Garmin tables hold no all-day heart rate samples, but Garmin Connect writes them to Apple Health. A user whose watch writes no heart rate to Health sees a note on how to turn that on, in place of the ring.
3. Name and scale: Strain, 0 to 100, the same scale as readiness.
4. Free: today's Strain, the daily target range, 7 days of history. Pro: hour-by-hour curve, per-workout breakdown, longer history, coach commentary on Strain.
5. Placement: a second ring beside readiness showing progress toward the target. The training call gains the range, for example "Easy Day · aim for 20 to 35". This changes the top of Today approved in the 1.3 redesign (plans/app-redesign.md), so it needs a new approved mock.
6. Scope: full relaunch. Strain, new App Store screenshots led by the two rings, new subtitle and keywords, both Whoop articles updated to drop the "no strain score" limit, the website home page, and the age rating answers.

## Assumptions

1. The readiness formula stays unchanged. Yesterday's Strain does not feed today's score in 1.4.
2. The formula is time in heart rate zones, from the resting heart rate baseline and a maximum heart rate. The exact 0 to 100 mapping and the target range per training tier are fitted in step 0, not written in advance. "Aim for 20 to 35" is an illustration only.
3. The method is published on the score maths screen. No accuracy claims.
4. Strain recalculates when the app opens. No background refresh.

## Order of work

0. Feasibility test, no build. Boban exports his Apple Health data from the iPhone Health app. The heart rate records are parsed locally in a scratch folder and never committed. Measure readings per hour at rest and in workouts, then run the candidate formula over 7 to 14 days. This sets the mapping and the targets. If daytime readings are too sparse, stop and rethink before any screen exists.
   Result, 18 December 2026: run on Boban's export, 88 days. Every reading since 2020 comes from Garmin Connect, one every 2 minutes, 720 a day, full coverage on 86 of 88 days. The candidate formula (share of heart rate reserve above 30 percent, exponential weighting, saturating 0 to 100 curve) separates rest days, gym days and long days sensibly and tracks workout calories on 19 workout days (rank correlation 0.90). The scale is fitted to one person. Still needed before release: the same test on one Apple Watch wearer's export.
1. Mock, approved by Boban before any UI code: two rings at the top of Today in free and Pro variants, Today's plan with the target range on the training call, the Strain detail screen with the Pro lock on the hourly curve, the "turn on heart rate in Health" note for watches that write none.
2. Build, on `claude/garmin`:
   1. A new heart rate fetch for Strain, routed through `@services/healthSource` and read from Apple Health for every user, Garmin users included. The resting heart rate baseline keeps coming from the user's current source. The existing `fetchDaytimeAvgHR` in src/services/healthkit.ts starts at 6 am with a limit of 500 readings and cannot be reused.
   2. The Strain formula as a pure function with jest tests.
   3. A fallback for maximum heart rate, because age can be empty in the profile: observed maximum, or ask for age.
   4. Target logic per training tier (src/utils/training.ts), mirrored in supabase/functions/_shared with a parity test, because the coach will quote it.
   5. Per-day Strain keyed with `localDateStr`. Any new `@readiness/` key goes into src/services/storageKeys.ts.
   6. Today: second ring, target on the training call, Strain detail screen, Pro gates through ProGate.
   7. Coach and daily briefing get Strain context, Pro only.
   8. The method added to the score maths screen and the sources screen.
   9. Two analytics events: Strain detail opened, and Strain target reached.
   10. `npx tsc --noEmit`, eslint, `npx jest --ci --coverage`, `deno task test` all green.
3. TestFlight build. Boban checks free and Pro on a device across at least one training day and one rest day.
4. Relaunch:
   1. A proper USPTO search on the word "Strain" before any listing copy uses it. This gates the listing copy, not the build.
   2. New screenshots, subtitle and keywords.
   3. Both Whoop articles (whoop-alternatives, whoop-vs-apple-watch) get fresh refresh runs with an updated product facts file. Finished article runs are locked, so the blog files are not edited by hand.
   4. The website home page.
   5. Version 1.4.0 created in App Store Connect, then the four age rating answers applied and read back: Medical or Treatment Information infrequent, Alcohol references infrequent, Dating no, Shared Location no. Apple refused this change on 1.3.1 because the declaration is only editable while a new version is in preparation.

## Out of scope

The widget; the share card; a Watch app; Android; background refresh; Strain feeding the readiness score.

## Who does what

- Boban: the Health export, mock approval, device testing, edge function deploys, pushes to `main`, App Store submission.
- Needs Boban's yes at the time: the website deploy, the age rating write, any database change.

## Open

1. Where the 7 days of history live. Recommended: on the phone only for 1.4. A Supabase table would survive reinstalls but means a migration on the live database.
2. Whether Apple Watch heart rate is dense enough at rest and in workouts. Boban's export holds only Garmin data, so this is unverified until an Apple Watch wearer's export is tested. Garmin density is verified: one reading every 2 minutes.
3. Whether the word "Strain" is free to use in listing copy. A web search found Whoop brand marks but none for the word alone; that search is not conclusive.
4. The current stress estimate reads at most 500 heart rate readings from 6 am. On Garmin data that reaches about 22:40, so little is cut off. On Apple Watch a long workout may use up the cap and cut off the afternoon. Unverified. Noted, not changed.
5. The 13+ age rating that follows from the new answers, and whether it matters for the audience.
6. Raised heart rate without training. On Boban's data eight days with no logged workout score 64 to 92, six of them on 9 to 16 October 2026, and 8 December scores 45. The formula cannot tell illness, travel or an unlogged long day from training. Needs Boban's account of those days, then a rule.
7. A fully worn sedentary day scores 0, which can read as a bug. Needs a display decision in the mock.
8. Short efforts are under-sampled at one reading every 2 minutes; a 7 minute run gets three readings.
9. Whether Garmin Connect writes heart rate to Apple Health by default or only when the user turns it on. Unverified.
