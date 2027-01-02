/**
 * Readiness Score Algorithm
 *
 * Score = (Recovery × 0.45) + (Sleep × 0.40) + (Stress × 0.15)
 *
 * Each component is scored 0–100, then weighted and summed.
 * Life-event tags are context for the coach; they do not change the score.
 *
 * Since 1.3.2 the score judges a person against their own normal
 * (plans/score-own-normal.md): a night exactly at their usual HRV and resting
 * heart rate scores SCORE_CENTRE, and how far a night moves the score depends
 * on how much their own nights vary. Sleep stages are compared with their own
 * typical night. Until there are 7 days of a signal it is held at the centre
 * rather than compared with a population.
 */

import { clamp } from '@utils/index';
import type { HealthData, ReadinessScore } from '@/types/index';

/**
 * The score a signal earns when it sits exactly at the person's own normal,
 * and what a component with no data at all falls back to. At 60 a normal day
 * with ordinary sleep totals about 69 ("Good to Go"), and a day with a missing
 * signal does not score below a normal one.
 */
export const SCORE_CENTRE = 60;
/** Points a recovery signal moves per one of the person's own spreads. */
export const SCORE_SLOPE  = 20;
/** The same for the HRV-based stress tier, deliberately gentler. */
export const STRESS_SLOPE = 15;

/**
 * Smallest spread the score will use, so a very steady person does not swing
 * on measurement noise. HRV arrives in whole milliseconds, so the HRV floor
 * has an absolute part too: without it one millisecond at a 20 ms baseline
 * would be worth about 4 points of the total.
 */
export const SPREAD_FLOOR = {
  HRV_RELATIVE:    0.10,  // log scale, about 10%
  HRV_ABSOLUTE_MS: 5,
  RHR_BPM:         3,
};

// ─── Stand-in values (shown in copy when no personal baseline exists yet) ─────
// These no longer feed the score: a signal without a personal normal is held
// at SCORE_CENTRE.

export const DEFAULTS = {
  HRV_BASELINE: 55,       // ms — population average
  RHR_BASELINE: 60,       // bpm
  // 7h, matching the AASM / Sleep Research Society joint consensus that adults
  // need seven or more hours. This was 8h, which scored people as deficient
  // while they were meeting the actual health guideline.
  // https://jcsm.aasm.org/doi/10.5664/jcsm.4950
  OPTIMAL_SLEEP: 420,     // minutes (7h)
  MIN_SLEEP: 300,         // minutes (5h) — floor for scoring
  // Stage targets used only until the person has 7 nights of their own.
  OPTIMAL_DEEP_PCT: 0.20, // 20% of total sleep
  OPTIMAL_REM_PCT: 0.25,  // 25% of total sleep
  OPTIMAL_EFFICIENCY: 85, // % of time in bed asleep
};

/** Lowest stage share a personal target may take, so a near-zero typical can't divide the score away. */
const MIN_STAGE_TARGET = 0.05;

// ─── Personal normals (inputs) ────────────────────────────────────────────────

/** A person's own typical night. A null field means "not enough nights yet": the fixed target stands in. */
export interface SleepNormals {
  /** Share of the night, 0 to 1 */
  deepPct:    number | null;
  /** Share of the night, 0 to 1 */
  remPct:     number | null;
  /** Percent of time in bed asleep */
  efficiency: number | null;
}

/**
 * How much this person's own nights vary, and their typical sleep.
 * A spread that is null or missing means there is no personal normal for that
 * signal yet (under 7 days, or the history could not be read): the signal is
 * held at SCORE_CENTRE. The flag is explicit so a real 55 ms baseline is never
 * mistaken for the stand-in.
 */
export interface ScoringNormals {
  /** Standard deviation of ln(HRV) over the baseline window */
  hrvSpread?: number | null;
  /** Standard deviation of resting heart rate, bpm */
  rhrSpread?: number | null;
  sleep?:     SleepNormals | null;
}

/** Typical deep, REM and efficiency from recent nights; each needs `minNights` nights that measured it. */
export function computeSleepNormals(
  nights: { duration: number; deep: number | null; rem: number | null; efficiency: number | null }[],
  minNights = 7,
): SleepNormals {
  const usable = nights.filter(n => n.duration > 0);
  const typical = (values: number[]): number | null => {
    if (values.length < minNights) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
  };
  return {
    deepPct:    typical(usable.filter(n => n.deep !== null).map(n => (n.deep as number) / n.duration)),
    remPct:     typical(usable.filter(n => n.rem  !== null).map(n => (n.rem  as number) / n.duration)),
    efficiency: typical(usable.filter(n => n.efficiency !== null).map(n => n.efficiency as number)),
  };
}

/**
 * Daytime-HR stress proxy (Tier 3). Waking average HR minus resting HR for
 * an ordinary day; the copy and the score both treat this as "typical".
 * Elevation up to LOW is a calm day, up to HIGH is moderate, above is
 * elevated. Shared with the breakdown copy so the words match the number.
 */
export const STRESS_TYPICAL_ELEVATION = 15;
export const STRESS_ELEVATION_LOW     = 12;
export const STRESS_ELEVATION_HIGH    = 22;

// ─── Explanation types ────────────────────────────────────────────────────────
// Every intermediate value the score is built from. calculateReadiness() is a
// thin wrapper over explainReadiness(), so the "How today's score was
// calculated" screen shows exactly the numbers the score used.

export interface RecoveryExplanation {
  /**
   * `spread` is on the log scale (0.12 is about 12%) and already floored;
   * `floored` says the minimum was used because their own nights vary less.
   * `held` is true when there is no personal normal yet: spread is null, z is
   * 0 and the score is the centre.
   */
  hrv: { value: number; baseline: number; spread: number | null; floored: boolean; z: number; score: number; held: boolean } | null;
  /** `delta` is baseline minus value (positive = lower than usual = good); `spread` is bpm, floored. */
  rhr: { value: number; baseline: number; delta: number; spread: number | null; floored: boolean; z: number; score: number; held: boolean } | null;
  /** 'blend' = 60% HRV + 40% RHR; 'hrv' / 'rhr' = the only signal; 'neutral' = neither */
  method: 'blend' | 'hrv' | 'rhr' | 'neutral';
  score: number;
}

export interface SleepPart {
  key:    'duration' | 'deep' | 'rem' | 'efficiency';
  /** minutes for duration, percent for the others */
  value:  number;
  target: number;
  score:  number;
  weight: number;
  /** True when the target is this person's own typical night rather than the fixed one. */
  own:    boolean;
}

export interface SleepExplanation {
  /** null when there is no sleep data (score is the neutral SCORE_CENTRE) */
  parts:       SleepPart[] | null;
  totalWeight: number;
  score:       number;
}

export interface StressExplanation {
  tier:  'device' | 'hrv' | 'daytime_hr' | 'neutral';
  deviceStress?: number;
  hrv?:          { value: number; baseline: number; z: number; held: boolean };
  daytimeHR?:    { value: number; rhrBaseline: number; elevation: number };
  score: number;
}

export interface ScoreExplanation {
  recovery: RecoveryExplanation;
  sleep:    SleepExplanation;
  stress:   StressExplanation;
  weights:  { recovery: number; sleep: number; stress: number };
  /** The constants the numbers above were built with, so the maths screen cannot drift from them. */
  scale:    { centre: number; slope: number; stressSlope: number };
  raw:      number;
  score:    number;
}

export const COMPONENT_WEIGHTS = { recovery: 0.45, sleep: 0.40, stress: 0.15 } as const;

// ─── Recovery component (45%) ─────────────────────────────────────────────────

function explainRecovery(
  hrv: number | null,
  rhr: number | null,
  hrvBaseline = DEFAULTS.HRV_BASELINE,
  rhrBaseline = DEFAULTS.RHR_BASELINE,
  normals: ScoringNormals = {},
): RecoveryExplanation {
  // HRV: how far last night sits from the person's own normal, in units of
  // their own night-to-night spread, on the log scale. Higher → better.
  const hrvPart = hrv !== null && hrv > 0
    ? (() => {
        const own = normals.hrvSpread;
        if (own == null || !(hrvBaseline > 0)) {
          return { value: hrv, baseline: hrvBaseline, spread: null, floored: false, z: 0, score: SCORE_CENTRE, held: true };
        }
        const spread = Math.max(own, SPREAD_FLOOR.HRV_RELATIVE, Math.log(1 + SPREAD_FLOOR.HRV_ABSOLUTE_MS / hrvBaseline));
        const z = Math.log(hrv / hrvBaseline) / spread;
        return { value: hrv, baseline: hrvBaseline, spread, floored: spread > own, z, score: clamp(SCORE_CENTRE + z * SCORE_SLOPE, 0, 100), held: false };
      })()
    : null;

  // Resting heart rate: lower than the person's normal → better recovery.
  const rhrPart = rhr !== null
    ? (() => {
        const delta = rhrBaseline - rhr; // positive = lower than baseline = good
        const own = normals.rhrSpread;
        if (own == null) {
          return { value: rhr, baseline: rhrBaseline, delta, spread: null, floored: false, z: 0, score: SCORE_CENTRE, held: true };
        }
        const spread = Math.max(own, SPREAD_FLOOR.RHR_BPM);
        const z = delta / spread;
        return { value: rhr, baseline: rhrBaseline, delta, spread, floored: spread > own, z, score: clamp(SCORE_CENTRE + z * SCORE_SLOPE, 0, 100), held: false };
      })()
    : null;

  if (hrvPart && rhrPart) {
    // Weight HRV more heavily than RHR (60/40 within recovery component)
    return { hrv: hrvPart, rhr: rhrPart, method: 'blend', score: clamp(hrvPart.score * 0.6 + rhrPart.score * 0.4, 0, 100) };
  }
  if (hrvPart) return { hrv: hrvPart, rhr: null, method: 'hrv', score: hrvPart.score };
  if (rhrPart) return { hrv: null, rhr: rhrPart, method: 'rhr', score: rhrPart.score };
  return { hrv: null, rhr: null, method: 'neutral', score: SCORE_CENTRE }; // neutral when no data
}

// ─── Sleep component (40%) ────────────────────────────────────────────────────

function explainSleep(
  duration: number | null,
  deep: number | null,
  rem: number | null,
  efficiency: number | null,
  own: SleepNormals | null = null,
): SleepExplanation {
  if (duration === null) return { parts: null, totalWeight: 0, score: SCORE_CENTRE };

  // Sub-scores are weighted, not averaged: duration is the dominant term and
  // the one users can most directly act on. Weights are renormalised over
  // whatever the device actually reported, so a watch that only tracks total
  // sleep time isn't penalised for the stages it can't measure (the sleep
  // parser reports unmeasured stages as null, see utils/sleepSamples.ts).
  const parts: SleepPart[] = [];

  // Duration — 50% of the sleep component. The only part still judged against
  // a fixed target: seven hours is a health guideline, not a personal habit.
  parts.push({
    key: 'duration', value: duration, target: DEFAULTS.OPTIMAL_SLEEP, weight: 0.5, own: false,
    score: duration >= DEFAULTS.OPTIMAL_SLEEP ? 100 : clamp((duration / DEFAULTS.OPTIMAL_SLEEP) * 100, 0, 100),
  });

  // Stages and efficiency are compared with the person's own typical night.
  // Matching it earns 80; the fixed targets stand in until 7 nights exist.
  const deepTarget = own?.deepPct != null ? Math.max(own.deepPct, MIN_STAGE_TARGET) : DEFAULTS.OPTIMAL_DEEP_PCT;
  const remTarget  = own?.remPct  != null ? Math.max(own.remPct,  MIN_STAGE_TARGET) : DEFAULTS.OPTIMAL_REM_PCT;
  const effOwn     = own?.efficiency != null && own.efficiency > 0;
  const effTarget  = effOwn ? (own!.efficiency as number) : DEFAULTS.OPTIMAL_EFFICIENCY;

  // Deep sleep — 20%
  if (deep !== null && duration > 0) {
    const deepPct = deep / duration;
    parts.push({
      key: 'deep', value: deepPct * 100, target: deepTarget * 100, weight: 0.2, own: own?.deepPct != null,
      score: clamp((deepPct / deepTarget) * 80, 0, 100),
    });
  }

  // REM — 20%
  if (rem !== null && duration > 0) {
    const remPct = rem / duration;
    parts.push({
      key: 'rem', value: remPct * 100, target: remTarget * 100, weight: 0.2, own: own?.remPct != null,
      score: clamp((remPct / remTarget) * 80, 0, 100),
    });
  }

  // Efficiency — 10%
  if (efficiency !== null) {
    parts.push({
      key: 'efficiency', value: efficiency, target: effTarget, weight: 0.1, own: effOwn,
      score: clamp((efficiency / effTarget) * 80, 0, 100),
    });
  }

  const totalWeight = parts.reduce((sum, p) => sum + p.weight, 0);
  const weighted    = parts.reduce((sum, p) => sum + p.score * p.weight, 0);

  return { parts, totalWeight, score: clamp(weighted / totalWeight, 0, 100) };
}

// ─── Stress component (15%) ───────────────────────────────────────────────────

function explainStress(
  stressScore:  number | null,
  hrvPart:      RecoveryExplanation['hrv'],
  daytimeAvgHR: number | null,
  rhrBaseline:  number,
  rhrPersonal:  boolean,
): StressExplanation {
  // Tier 1: Garmin proprietary stress score (0 = calm, 100 = high stress)
  if (stressScore !== null) {
    return { tier: 'device', deviceStress: stressScore, score: clamp(100 - stressScore, 0, 100) };
  }

  // Tier 2: overnight HRV proxy — Apple Watch, or Garmin when it syncs. The
  // same comparison with the person's own normal as Recovery, gentler slope.
  if (hrvPart) {
    return {
      tier: 'hrv',
      hrv: { value: hrvPart.value, baseline: hrvPart.baseline, z: hrvPart.z, held: hrvPart.held },
      score: hrvPart.held ? SCORE_CENTRE : clamp(SCORE_CENTRE + hrvPart.z * STRESS_SLOPE, 0, 100),
    };
  }

  // Tier 3: Daytime HR elevation proxy — works with any device that syncs HR
  // to Apple Health (including Garmin). An elevated average HR during waking
  // rest periods above the personal RHR baseline signals physiological stress.
  // It needs that personal baseline: against the 60 bpm stand-in the elevation
  // would say more about the person's fitness than about their day.
  if (daytimeAvgHR !== null && rhrPersonal && rhrBaseline > 0) {
    const elevation = daytimeAvgHR - rhrBaseline;
    // Waking-hours HR sits well above resting HR for everyone: walking,
    // stairs, meals and coffee put an ordinary day 10–20 bpm over RHR, so
    // the scale is centred there rather than at zero elevation (which
    // scored every Garmin user's normal day as "very high stress").
    //   elevation ≤ 9 bpm  → ~90 (calm day)
    //   elevation 15 bpm   →  75 (typical)
    //   elevation 25 bpm   →  50 (moderate)
    //   elevation ≥ 37 bpm →  20 (elevated)
    return {
      tier: 'daytime_hr',
      daytimeHR: { value: daytimeAvgHR, rhrBaseline, elevation },
      score: clamp(75 - (elevation - STRESS_TYPICAL_ELEVATION) * 2.5, 20, 90),
    };
  }

  return { tier: 'neutral', score: SCORE_CENTRE }; // neutral — no stress signal at all
}

// ─── Data quality ─────────────────────────────────────────────────────────────

export type DataConfidence = 'high' | 'medium' | 'low';

export interface DataQuality {
  hasHRV:         boolean;
  hasRHR:         boolean;
  hasSleep:       boolean;
  /** True when there is not enough overnight data to produce a meaningful score. */
  isInsufficient: boolean;
  confidence:     DataConfidence;
  /** Human-readable list of absent sensors, e.g. ['HRV', 'sleep'] */
  missingSignals: string[];
  /** One-line message shown in the confidence banner. Null when confidence is high. */
  warningMessage: string | null;
  /**
   * True when a recovery signal was measured today but is held at the centre
   * because the person has under 7 days of it: the app is still learning
   * their normal.
   */
  learningNormal: boolean;
}

function assessDataQuality(data: HealthData, recovery: RecoveryExplanation): DataQuality {
  const hasHRV   = data.hrv !== null;
  const hasRHR   = data.restingHeartRate !== null;
  const hasSleep = data.sleepDuration !== null;

  const missingSignals: string[] = [];
  if (!hasHRV)   missingSignals.push('HRV');
  if (!hasRHR)   missingSignals.push('resting heart rate');
  if (!hasSleep) missingSignals.push('sleep');

  // Confidence tiers:
  //   high   — HRV (primary recovery signal) + sleep both present
  //   medium — one recovery signal OR sleep present, but not both
  //   low    — no Apple Watch data at all (all signals defaulted to 50)
  let confidence: DataConfidence;
  if (hasHRV && hasSleep) {
    confidence = 'high';
  } else if ((hasHRV || hasRHR) && hasSleep) {
    confidence = 'medium';
  } else if (hasSleep || hasHRV || hasRHR) {
    confidence = 'medium';
  } else {
    confidence = 'low';
  }

  // Phrased as the next step rather than a fault. Missing wearable data is the
  // normal state on day one, and reading it as an error makes a working app
  // look broken to new users.
  // Deliberately device-agnostic. Garmin, Whoop, Polar and Oura don't write
  // HRV to Apple Health, so telling those users to wear an Apple Watch is
  // advice they can't act on — they can enter HRV by hand instead.
  let warningMessage: string | null = null;
  if (confidence === 'low') {
    warningMessage = 'No overnight data from your watch yet, so this is an estimate. Open your watch\'s app to sync, then pull down here to refresh.';
  } else if (confidence === 'medium') {
    if (!hasHRV && !hasRHR) {
      warningMessage = 'Sleep is tracked. Wear your watch snugly overnight to add heart rate, or tap to enter HRV yourself.';
    } else if (!hasSleep && !hasRHR && data.hrvSource === 'manual') {
      // Only a typed-in HRV: nothing was tracked, so don't claim it was. And
      // while that HRV is held, don't claim the score uses it either.
      warningMessage = recovery.hrv?.held
        ? 'Your HRV is saved. After 7 days of it the app knows your normal and it starts moving your score. Wear a watch to bed to add sleep and resting heart rate.'
        : 'This score uses the HRV you entered. Wear a watch to bed to add sleep and resting heart rate, most of your score.';
    } else if (!hasSleep) {
      warningMessage = 'Heart rate is tracked. Wear your watch to bed to add sleep, the largest part of your score.';
    } else if (!hasHRV) {
      warningMessage = 'Add your overnight HRV to sharpen this score. It\'s the strongest recovery signal we read. Tap to enter it.';
    }
  }

  // A numeric fallback score is useful for partial data, but it is misleading
  // when every overnight signal is absent. Keep that state explicit so the UI
  // can ask the user to sync rather than presenting an invented number.
  const isInsufficient = !hasHRV && !hasRHR && !hasSleep;

  const learningNormal = !!(recovery.hrv?.held || recovery.rhr?.held);

  return { hasHRV, hasRHR, hasSleep, isInsufficient, confidence, missingSignals, warningMessage, learningNormal };
}

// ─── Main scorer ──────────────────────────────────────────────────────────────

export interface ReadinessResult {
  score: number;
  components: {
    recovery: number;
    sleep: number;
    stress: number;
  };
  healthData:  HealthData;
  dataQuality: DataQuality;
}

/**
 * @param hrvBaseline the centre HRV is compared with (the person's median, or
 *                    their cycle-phase median); only used when `normals.hrvSpread` is set
 * @param rhrBaseline the same for resting heart rate
 * @param normals     the person's own spreads and typical sleep. Left out, every
 *                    recovery signal is held at SCORE_CENTRE and sleep stages use
 *                    the fixed targets.
 */
export function explainReadiness(
  healthData: HealthData,
  hrvBaseline?: number,
  rhrBaseline?: number,
  normals: ScoringNormals = {},
): ScoreExplanation {
  const recovery = explainRecovery(healthData.hrv, healthData.restingHeartRate, hrvBaseline, rhrBaseline, normals);
  const sleep    = explainSleep(healthData.sleepDuration, healthData.deepSleep, healthData.remSleep, healthData.sleepEfficiency, normals.sleep ?? null);
  const stress   = explainStress(
    healthData.stressScore,
    recovery.hrv,
    healthData.daytimeAvgHR ?? null,
    rhrBaseline ?? DEFAULTS.RHR_BASELINE,
    normals.rhrSpread != null,
  );

  const w   = COMPONENT_WEIGHTS;
  const raw = recovery.score * w.recovery + sleep.score * w.sleep + stress.score * w.stress;
  return {
    recovery, sleep, stress, weights: { ...w },
    scale: { centre: SCORE_CENTRE, slope: SCORE_SLOPE, stressSlope: STRESS_SLOPE },
    raw, score: Math.round(clamp(raw, 0, 100)),
  };
}

// Whether the last computed baseline came from 7+ days of the user's own
// data. Set by the baseline loader. Without it the only test is "equals the
// stand-in value", which wrongly says "typical" to someone whose real resting
// heart rate baseline is exactly 60.
const knownPersonal: { hrv?: boolean; rhr?: boolean } = {};

export function setBaselineSource(kind: 'hrv' | 'rhr', personal: boolean | undefined): void {
  knownPersonal[kind] = personal;
}

/** True while a baseline is still the stand-in used before 7 days of data exist. */
export function isStandInBaseline(kind: 'hrv' | 'rhr', value: number): boolean {
  if (knownPersonal[kind] === true) return false;
  return value === (kind === 'hrv' ? DEFAULTS.HRV_BASELINE : DEFAULTS.RHR_BASELINE);
}

/**
 * "your 62 ms baseline", or "a typical 55 ms" while the baseline is the
 * stand-in: the app must not call a population default "yours".
 */
export function baselinePhrase(kind: 'hrv' | 'rhr', value: number, shown: string | number = value): string {
  const unit = kind === 'hrv' ? 'ms' : 'bpm';
  return isStandInBaseline(kind, value) ? `a typical ${shown} ${unit}` : `your ${shown} ${unit} baseline`;
}

export function calculateReadiness(
  healthData: HealthData,
  hrvBaseline?: number,
  rhrBaseline?: number,
  normals: ScoringNormals = {},
): ReadinessResult {
  const e = explainReadiness(healthData, hrvBaseline, rhrBaseline, normals);
  return {
    score: e.score,
    components: {
      recovery: Math.round(e.recovery.score),
      sleep:    Math.round(e.sleep.score),
      stress:   Math.round(e.stress.score),
    },
    healthData,
    dataQuality: assessDataQuality(healthData, e.recovery),
  };
}
