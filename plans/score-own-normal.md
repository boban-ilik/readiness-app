# Plan: score against your own normal (ships as 1.3.2)

**Saved:** 29 December 2026, after the /clarify interview. No code written yet.
**Goal:** a day at the user's own normal reads Good to Go at any age or HRV level. Peak Ready means clearly better than their usual.
**Why now:** one lapsed user replied that the score could never be good for him. The code agreed with him on the math, and a build is already owed for the analytics fix (commit `1a8fde4`).
**Honest position:** this is a correctness fix, not the retention lever. 19 of 29 real users saw Good to Go or better in their first week and most still left. It helps the next installs and makes the score honest. It will not bring back the people who left.

## What is wrong today

1. A normal day cannot score high. HRV and resting heart rate at the user's own baseline score 50, and the baselines are trimmed medians, so a typical day lands about 3 points lower still. The total is roughly 30 plus 0.4 times the sleep score, which caps near 69. Peak Ready starts above 80.
2. The HRV spread is fixed at 15 ms for every user (src/utils/readiness.ts).
3. Deep sleep, REM and efficiency are scored against fixed targets (20%, 25%, 85%) at any age.
4. With under 7 days of data the user is judged against stand-ins of 55 ms and 60 bpm.
5. Measured on real scores, own accounts excluded: 5 of 127 scores reached Peak Ready. Of 11 users with three or more scores, 8 never reached it.

## Decisions

1. Scope: recovery and sleep stages are judged against the user's own normal. Sleep length stays against 7 hours. Age is not used; the user's own baseline already contains it.
2. Normal day: recovery and HRV-based stress score 60 at normal, which puts a normal day at about 69, Good to Go. Target for Peak Ready is roughly 1 day in 5.
3. Past scores: History recalculates on the phone. Saved scores without a version stamp are ignored there, not deleted. New scores are saved with a version stamp. The weekly trend and weekly report show a one-time step.
4. Under 7 days of data: recovery and stress hold at the normal value and the screen says the app is still learning the user's normal. Sleep length still moves the score.
5. Release: a small release with the scoring fix, the waiting analytics fix and three new log items (app version, notification permission, notification opens). Docs and the site articles that describe the math are updated.
6. Training tiers: the cutoffs stay as they are (86, 71, 56, 41, 26). A normal day stays Steady Training Day. The server picks the tier from the score the phone sends (supabase/functions/_shared/coaching.ts), so unchanged cutoffs keep 1.3.1 and the new build both correct.
7. Bands and labels stay as they are.

## Assumptions

1. Baseline is the plain median of the last 30 days, in place of the trimmed medians. Illness days stay excluded.
2. Spread is the user's own, with a floor. Step 0 chose a relative spread (standard deviation of the log of HRV), tested on one Garmin wearer only. Whether it also suits Apple Watch (SDNN) is unverified. Step 0 could not set the floor values; they are set conservatively in step 1 and covered by tests.
3. Sleep stage targets become the user's own typical deep, REM and efficiency over 30 nights. The fixed targets remain the fallback under 7 nights. The scoring shape stays: hitting the target earns 80.
4. Garmin's own stress score and the daytime heart rate tier are left alone. A normal day there already reads about 75.
5. With cycle tracking on, the phase baseline still replaces the centre. The spread stays the user's overall one.
6. The neutral value for a missing signal moves from 50 to 60, so a day with gaps does not score below a normal day.
7. Version number 1.3.2.

## Evidence so far

Replay on Boban's own Health export, run locally, 467 days from August 2025 to December 2026. Resting heart rate and sleep only, because the export holds no HRV. Stress was held at the normal value.

| Formula | Normal day | Moderate | Good to Go | Peak Ready |
|---|---|---|---|---|
| Current | 59 | 53% | 44% | 0.2% |
| Own normal, centre 60 | 69 | 21% | 59% | 18% |
| Own normal, centre 65 | 72 | 17% | 55% | 27% |
| Own normal, centre 70 | 75 | 10% | 55% | 34% |

Training tier shares on the same replay, current formula against centre 60: Easy 30% to 11%, Steady 59% to 42%, Strong 9% to 37%, Push Hard 0% to 9%.

Limits: one person, Garmin data, no HRV, and the night grouping approximates the app's. The live database cannot fill the gap: only 2 real users have 5 or more days of HRV. Both vary by more than 15 ms, so the claim that low HRV flattens the score is unproven and may be backwards for them.

## Order of work

0. Prove it on HRV before any code.
   - Data: Boban's own Garmin HRV through a dev build, plus one Apple Watch wearer's export if one can be borrowed. Parsed locally in a scratch folder, never committed.
   - Pass line: Peak Ready on 10% to 25% of days, Push Hard under 12%, Moderate or lower on 10% to 30%.
   - If it fails: adjust the spread or the centre and rerun. No code ships on a failed replay.
   - Output: the spread type and the floor values.
   - Result, 29 December 2026: run on Boban's own Garmin rows, 49 scoreable days from 1 November to 29 December, with HRV, resting heart rate, sleep and Garmin stress. Six own-normal variants were replayed, each with Garmin stress and again with HRV-based stress as an Apple Watch user would get.

     | Formula | Normal day | Moderate or lower | Peak Ready | Push Hard | Verdict |
     |---|---|---|---|---|---|
     | Current | 61 | 49% | 2% | 0% | the problem |
     | Own spread in ms, robust (MAD) | 69 | 18% | 20% | 16% | fails |
     | Own spread in ms, standard deviation | 70 | 16% | 20% | 10% | fails with HRV stress (14%) |
     | Relative spread, robust (MAD) | 69 | 20% | 18% | 12% | fails, just |
     | Relative spread, standard deviation | 70 | 18% | 16% | 6% | passes both ways |

     The winner is a relative spread: the standard deviation of the log of HRV over the 30-day window, and the plain standard deviation for resting heart rate. With HRV-based stress it gives Peak Ready 20% and Push Hard 8%. The same method on the 467-day heart rate and sleep replay gives a normal day of 69, Peak Ready 18% and Push Hard 8%.
   - Verdict: pass with conditions. Build with the relative standard deviation.
   - Still unproven: the floors never came into play, because his spread is wide; they only matter for a very steady person and there is no such data. Apple Watch HRV is untested. 49 days means one day is 2%, so a pass and a fail here are two to five days apart. The replay is a script that follows the formulas, not the app's own code.
   - Finding: his night-to-night HRV spread is close to the fixed 15 ms the app uses today. For him the fixed spread was not the problem; the trimmed baselines, the centre of 50 and the fixed sleep targets were.
   - Moved: the Apple Watch export becomes a check before release, not before coding.
1. Formula.
   - src/utils/index.ts: `computeHRVBaseline` and `computeRHRBaseline` return a plain median, plus a spread.
   - src/utils/readiness.ts: centre 60, personal spread, neutral 60, sleep stage targets passed in, the under-7-days hold.
   - src/hooks/useHealthData.ts: baseline caches gain a spread; a cache without one is recalculated. A new loader for sleep stage targets reads sleep history through `@services/healthSource`.
   - src/services/storageKeys.ts: any new per-user key goes in `USER_SCOPED_KEYS`.
2. Screens that quote the math.
   - src/utils/breakdown.ts: the Typical band (43 to 58) moves to a band around 60, with its comment. Copy that names the fixed sleep targets.
   - src/utils/scoreMath.ts: the "50 + z × 20" lines, the fixed sleep targets, the stand-in sentence.
   - The "still learning your normal" wording in place of "a typical 55 ms".
   - Forecast, notifications, nutrition and coach starters keep their cutoffs. Each is checked to read sensibly at a normal day of 69.
3. History.
   - src/services/scoreSync.ts: write `algorithm_version` with each saved score.
   - src/hooks/useHistoryData.ts: a saved row wins only when it carries the current version.
   - Known mixing, accepted: weekly trend, streak, today context, pattern analysis and the weekly report (client and server) read saved scores and show a one-time step.
4. Server.
   - Tier table unchanged, so the parity test in src/utils/__tests__/coaching.test.ts stays green.
   - Audit the coach and briefing prompts for wording that names the stand-in or a fixed target. Any edge function deploy is Boban's step.
5. Three new logs.
   - App version on every event, notification permission once a day, notification opens.
   - New prop names go on the allow-list in src/services/__tests__/analyticsProps.test.ts. No health values.
   - Check that the privacy policy wording covers them. Any change and deploy needs Boban's word.
6. Words outside the app.
   - docs/HOW_THE_SCORE_WORKS.md and docs/ANDROID_FLUTTER_SPEC.md.
   - The site articles that quote the math. Which ones is not checked yet. Deploy only when Boban says so.
   - What's New: one plain line that scores are now judged against your own normal. No em dashes.
7. Checks.
   - A replay fixture asserting band shares, new formula cases, the tier parity test, the storage key test.
   - `npx tsc --noEmit`, `npx eslint . --ext .ts,.tsx`, `npx jest --ci --coverage`, `deno task test`.
   - Simulator: Today, breakdown, score math and History, each looked at.
8. Release, Boban's steps.
   - TestFlight on his phone, the submit, the push to main and the tag.
   - The age rating answers, once the version exists and he says go.

## Risks

1. Training advice gets more permissive. Step 0 caps Push Hard under 12% of days. The illness cap is unchanged.
2. A user with chronically poor sleep stages scores 80 on them at their own poor normal. Sleep length stays absolute, which keeps the 7 hour guideline in the score.
3. A very steady user could swing wildly on a small change. The spread floor exists for this.
4. Existing users see a jump on update day in the trend and the weekly report.

## Success criteria

1. Step 0 passes on HRV data from both Garmin and Apple Watch, or the plan is revised. Garmin passed on 29 December 2026. Apple Watch is still owed before release.
2. All checks in step 7 pass.
3. After release, an aggregate count of version-stamped scores shows Peak Ready on 10% to 25% of scores.

## Unresolved

1. Whether an Apple Watch export can be borrowed before release.
2. The floor values for the spread, which no data so far can test.
3. Which site articles quote numbers that change.
4. The exit rule question (28 February 2027) is still unanswered and is not part of this plan.
