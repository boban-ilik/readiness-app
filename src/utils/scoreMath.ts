/**
 * Plain-language working for the "How today's score was calculated" screen.
 *
 * Built only from ScoreExplanation, the same object the score itself comes
 * from, so the screen can never describe a different calculation from the
 * one that produced the number. No em dashes in any string (house rule).
 */

import { isStandInBaseline, type ScoreExplanation } from './readiness';
import type { PhaseBaselineResult } from './cycleBaselines';
import type { CyclePhase } from './cyclePhase';

export interface MathSection {
  key:     'total' | 'recovery' | 'sleep' | 'stress' | 'baselines' | 'cycle';
  title:   string;
  /** e.g. "45% of your score" */
  weight?: string;
  /** Rounded component result, shown large */
  result?: number;
  lines:   string[];
}

export interface MathInput {
  explanation:         ScoreExplanation;
  hrvBaseline:         number;
  rhrBaseline:         number;
  hrvBaselineAllMonth: number;
  rhrBaselineAllMonth: number;
  cycle:               PhaseBaselineResult | null;
  uncorrectedScore:    number | null;
}

const PHASE_NAMES: Record<CyclePhase, string> = {
  menstrual:   'menstrual',
  follicular:  'follicular',
  ovulatory:   'ovulatory',
  luteal:      'luteal',
  late_luteal: 'late luteal',
};

/** One decimal, trailing ".0" dropped: 31.5, 9, -0.2 */
export function n1(v: number): string {
  const r = Math.round(v * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

function signed(v: number): string {
  const s = n1(v);
  return v > 0 ? `+${s}` : s;
}

function hm(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function pct(v: number): string {
  return `${Math.round(v * 100)}%`;
}

export function buildScoreMath(input: MathInput): MathSection[] {
  const e = input.explanation;
  const w = e.weights;
  const sections: MathSection[] = [];

  // ── Total ────────────────────────────────────────────────────────────────
  const rTerm = e.recovery.score * w.recovery;
  const sTerm = e.sleep.score * w.sleep;
  const tTerm = e.stress.score * w.stress;
  sections.push({
    key: 'total',
    title: 'Your score',
    result: e.score,
    lines: [
      `Recovery ${n1(e.recovery.score)} × ${pct(w.recovery)} + Sleep ${n1(e.sleep.score)} × ${pct(w.sleep)} + Stress ${n1(e.stress.score)} × ${pct(w.stress)}`,
      `= ${n1(rTerm)} + ${n1(sTerm)} + ${n1(tTerm)} = ${n1(e.raw)}, rounded to ${e.score}.`,
    ],
  });

  // ── Recovery ─────────────────────────────────────────────────────────────
  const rec = e.recovery;
  const { centre, slope, stressSlope } = e.scale;
  const LEARNING = `The app needs 7 days of your own readings before it compares a day with your normal, so this part sits at ${centre} for now.`;
  const recLines: string[] = [];
  if (rec.hrv) {
    if (rec.hrv.held || rec.hrv.spread === null) {
      recLines.push(`Heart rate variability: ${n1(rec.hrv.value)} ms. ${LEARNING}`);
    } else {
      const ratio = (rec.hrv.value / rec.hrv.baseline - 1) * 100;
      const dir = ratio > 0 ? `${n1(ratio)}% above` : ratio < 0 ? `${n1(-ratio)}% below` : 'level with';
      recLines.push(
        `Heart rate variability: ${n1(rec.hrv.value)} ms, ${dir} your ${n1(rec.hrv.baseline)} ms baseline.`,
        `${rec.hrv.floored ? 'Your nights vary very little, so a minimum swing of' : 'Your own nights usually swing by'} about ${n1((Math.exp(rec.hrv.spread) - 1) * 100)}%${rec.hrv.floored ? ' is used' : ''}, which makes last night ${signed(rec.hrv.z)} swings from your normal. ${centre} + ${signed(rec.hrv.z)} × ${slope} = ${n1(rec.hrv.score)}.`,
      );
    }
  }
  if (rec.rhr) {
    if (rec.rhr.held || rec.rhr.spread === null) {
      recLines.push(`Resting heart rate: ${n1(rec.rhr.value)} bpm. ${LEARNING}`);
    } else {
      const d = rec.rhr.delta;
      const dir = d > 0 ? `${n1(d)} bpm below` : d < 0 ? `${n1(-d)} bpm above` : 'level with';
      recLines.push(
        `Resting heart rate: ${n1(rec.rhr.value)} bpm, ${dir} your ${n1(rec.rhr.baseline)} bpm baseline.`,
        `${rec.rhr.floored ? 'Your days vary very little, so a minimum swing of' : 'Your own days usually swing by'} about ${n1(rec.rhr.spread)} bpm${rec.rhr.floored ? ' is used' : ''}. Lower is better: ${signed(d)} ÷ ${n1(rec.rhr.spread)} = ${signed(rec.rhr.z)}. ${centre} + ${signed(rec.rhr.z)} × ${slope} = ${n1(rec.rhr.score)}.`,
      );
    }
  }
  if (rec.method === 'blend') {
    recLines.push(`Heart rate variability counts for 60% and resting heart rate for 40%: ${n1(rec.hrv!.score)} × 0.6 + ${n1(rec.rhr!.score)} × 0.4 = ${n1(rec.score)}.`);
  } else if (rec.method === 'hrv') {
    recLines.push('No resting heart rate today, so Recovery is the heart rate variability score on its own.');
  } else if (rec.method === 'rhr') {
    recLines.push('No heart rate variability today, so Recovery is the resting heart rate score on its own. Entering HRV by hand on Today adds it.');
  } else {
    recLines.push(`No heart rate variability or resting heart rate today, so Recovery sits at a neutral ${centre} instead of guessing.`);
  }
  sections.push({ key: 'recovery', title: 'Recovery', weight: `${pct(w.recovery)} of your score`, result: Math.round(rec.score), lines: recLines });

  // ── Sleep ────────────────────────────────────────────────────────────────
  const sl = e.sleep;
  const slLines: string[] = [];
  if (!sl.parts) {
    slLines.push(`No sleep recorded last night, so Sleep sits at a neutral ${centre}.`);
  } else {
    for (const p of sl.parts) {
      if (p.key === 'duration') {
        slLines.push(p.value >= p.target
          ? `Time asleep: ${hm(p.value)}, at or above the ${hm(p.target)} target, so 100. Weight 50%.`
          : `Time asleep: ${hm(p.value)} of the ${hm(p.target)} target: ${hm(p.value)} ÷ ${hm(p.target)} × 100 = ${n1(p.score)}. Weight 50%.`);
      } else if (p.key === 'deep') {
        slLines.push(p.own
          ? `Deep sleep: ${n1(p.value)}% of the night against your usual ${n1(p.target)}%. Matching your usual earns 80, more earns the rest: ${n1(p.score)}. Weight 20%.`
          : `Deep sleep: ${n1(p.value)}% of the night against a ${n1(p.target)}% target. Hitting the target earns 80, more earns the rest: ${n1(p.score)}. Weight 20%.`);
      } else if (p.key === 'rem') {
        slLines.push(p.own
          ? `REM sleep: ${n1(p.value)}% of the night against your usual ${n1(p.target)}%: ${n1(p.score)}. Weight 20%.`
          : `REM sleep: ${n1(p.value)}% of the night against a ${n1(p.target)}% target: ${n1(p.score)}. Weight 20%.`);
      } else {
        slLines.push(p.own
          ? `Efficiency: ${n1(p.value)}% of time in bed asleep against your usual ${n1(p.target)}%: ${n1(p.score)}. Weight 10%.`
          : `Efficiency: ${n1(p.value)}% of time in bed asleep against a ${n1(p.target)}% target: ${n1(p.score)}. Weight 10%.`);
      }
    }
    if (sl.parts.some(p => p.key !== 'duration' && !p.own)) {
      slLines.push('Until there are 7 nights of your own, deep sleep, REM and efficiency are compared with fixed targets. After that they are compared with your own usual night.');
    }
    const missing = (['deep', 'rem', 'efficiency'] as const).filter(k => !sl.parts!.some(p => p.key === k));
    if (missing.length > 0) {
      const names = missing.map(k => (k === 'deep' ? 'deep sleep' : k === 'rem' ? 'REM' : 'time in bed'));
      slLines.push(`Your watch didn't record ${names.join(', ')}. Those parts are left out and the rest are rebalanced, so you aren't marked down for what it can't measure.`);
    }
    const sum = sl.parts.map(p => `${n1(p.score)} × ${p.weight}`).join(' + ');
    slLines.push(sl.parts.length === 1
      ? `Sleep = ${n1(sl.score)}.`
      : `(${sum}) ÷ ${n1(sl.totalWeight)} = ${n1(sl.score)}.`);
  }
  sections.push({ key: 'sleep', title: 'Sleep', weight: `${pct(w.sleep)} of your score`, result: Math.round(sl.score), lines: slLines });

  // ── Stress ───────────────────────────────────────────────────────────────
  const st = e.stress;
  const stLines: string[] = [];
  if (st.tier === 'device' && st.deviceStress !== undefined) {
    stLines.push(`Your device reported a stress level of ${n1(st.deviceStress)}. Low stress is good for readiness, so it is inverted: 100 − ${n1(st.deviceStress)} = ${n1(st.score)}.`);
  } else if (st.tier === 'hrv' && st.hrv) {
    stLines.push(...(st.hrv.held
      ? [`Read from overnight heart rate variability. ${LEARNING}`]
      : [
          'Read from overnight heart rate variability, the same comparison as in Recovery with a gentler slope.',
          `${centre} + ${signed(st.hrv.z)} × ${stressSlope} = ${n1(st.score)}.`,
        ]));
  } else if (st.tier === 'daytime_hr' && st.daytimeHR) {
    const el = st.daytimeHR.elevation;
    stLines.push(
      `No overnight heart rate variability, so daytime heart rate is used. Today it averaged ${n1(st.daytimeHR.value)} bpm, ${n1(el)} bpm above your ${n1(st.daytimeHR.rhrBaseline)} bpm resting baseline.`,
      `An ordinary day runs about 15 bpm above resting. 75 − (${n1(el)} − 15) × 2.5 = ${n1(75 - (el - 15) * 2.5)}, kept between 20 and 90: ${n1(st.score)}.`,
    );
  } else {
    stLines.push(`No stress signal today, so Stress sits at a neutral ${centre} rather than penalising you for data you don't have.`);
  }
  sections.push({ key: 'stress', title: 'Stress', weight: `${pct(w.stress)} of your score`, result: Math.round(st.score), lines: stLines });

  // ── Baselines ────────────────────────────────────────────────────────────
  const hrvStandIn = isStandInBaseline('hrv', input.hrvBaselineAllMonth);
  const rhrStandIn = isStandInBaseline('rhr', input.rhrBaselineAllMonth);
  const blLines = [
    `Heart rate variability: ${hrvStandIn ? 'not enough days yet' : `${n1(input.hrvBaselineAllMonth)} ms`}. Resting heart rate: ${rhrStandIn ? 'not enough days yet' : `${n1(input.rhrBaselineAllMonth)} bpm`}.`,
    'Each is the middle value of your last 30 days, so an ordinary day sits right at it. Days inside a Sick episode are left out. How far a day moves your score depends on how much your own days usually vary.',
  ];
  if (hrvStandIn || rhrStandIn) {
    blLines.push(`A baseline needs 7 days of data (from your watch, or heart rate variability you enter yourself). Until then that part of Recovery sits at ${centre} instead of being compared with a typical person.`);
  }
  sections.push({ key: 'baselines', title: 'Your baselines', lines: blLines });

  // ── Cycle ────────────────────────────────────────────────────────────────
  const c = input.cycle;
  if (c) {
    const phase = c.phase ? PHASE_NAMES[c.phase] : null;
    const cyLines: string[] = [];
    if (c.status === 'active' && phase) {
      cyLines.push(`Today is in your ${phase} phase. Heart rate variability often dips and resting heart rate often rises in parts of the cycle, which an all-month baseline would read as poor recovery.`);
      if (c.hrv !== null) cyLines.push(`Heart rate variability was compared with your own ${phase} nights from earlier cycles: ${n1(c.hrv)} ms from ${c.hrvSamples} nights, instead of ${n1(input.hrvBaselineAllMonth)} ms.`);
      if (c.rhr !== null) cyLines.push(`Resting heart rate was compared with your ${phase} days: ${n1(c.rhr)} bpm from ${c.rhrSamples} days, instead of ${n1(input.rhrBaselineAllMonth)} bpm.`);
      if (input.uncorrectedScore !== null) cyLines.push(`Against the all-month baselines your score would be ${input.uncorrectedScore}.`);
      cyLines.push('The adjustment is capped (heart rate variability within 25%, resting heart rate within 8 bpm of the all-month value) so a few unusual nights can\'t swing it.');
    } else {
      cyLines.push(
        'Collecting. Once two complete cycles are logged and your watch has at least 5 nights from the current phase, today is compared with the same phase of earlier cycles instead of the whole month.',
        `So far: ${c.completedCycles} complete ${c.completedCycles === 1 ? 'cycle' : 'cycles'}${phase ? `, ${c.hrvSamples} ${c.hrvSamples === 1 ? 'night' : 'nights'} of heart rate variability from the ${phase} phase` : ''}.`,
      );
    }
    sections.push({ key: 'cycle', title: 'Cycle adjustment', lines: cyLines });
  }

  return sections;
}
