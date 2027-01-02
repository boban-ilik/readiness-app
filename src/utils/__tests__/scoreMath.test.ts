import { buildScoreMath, n1 } from '../scoreMath';
import { explainReadiness, type ScoringNormals } from '../readiness';
import type { HealthData } from '@/types/index';

const base: HealthData = {
  date: '2026-09-23', hrv: 61, restingHeartRate: 52,
  sleepDuration: 480, deepSleep: 96, remSleep: 120, sleepEfficiency: null,
  stressScore: null, daytimeAvgHR: null, steps: null, activeCalories: null, exerciseMinutes: null,
};

const OWN: ScoringNormals = { hrvSpread: 0.2, rhrSpread: 4, sleep: { deepPct: 0.18, remPct: 0.22, efficiency: null } };

function build(data: HealthData, hrvB = 58, rhrB = 54, extra: Partial<Parameters<typeof buildScoreMath>[0]> = {}, normals: ScoringNormals = OWN) {
  return buildScoreMath({
    explanation: explainReadiness(data, hrvB, rhrB, normals),
    hrvBaseline: hrvB, rhrBaseline: rhrB, hrvBaselineAllMonth: hrvB, rhrBaselineAllMonth: rhrB,
    cycle: null, uncorrectedScore: null, ...extra,
  });
}

describe('buildScoreMath', () => {
  it('ends the total line on the real score', () => {
    const e = explainReadiness(base, 58, 54, OWN);
    const total = build(base).find(s => s.key === 'total')!;
    expect(total.result).toBe(e.score);
    expect(total.lines[1]).toContain(`rounded to ${e.score}.`);
  });

  it('explains a missing stage honestly', () => {
    const sleep = build({ ...base, deepSleep: null, remSleep: null }).find(s => s.key === 'sleep')!;
    expect(sleep.result).toBe(100);
    expect(sleep.lines.join(' ')).toContain("didn't record deep sleep, REM, time in bed");
  });

  it('uses the neutral wording when a component has no data', () => {
    const s = build({ ...base, hrv: null, restingHeartRate: null, sleepDuration: null });
    expect(s.find(x => x.key === 'recovery')!.lines[0]).toContain('neutral 60');
    expect(s.find(x => x.key === 'sleep')!.lines[0]).toContain('neutral 60');
  });

  it('prints the same arithmetic the score used (1.3.2)', () => {
    const e = explainReadiness(base, 58, 54, OWN);
    const rec = build(base).find(x => x.key === 'recovery')!.lines.join(' ');
    expect(rec).toContain(`60 + ${e.recovery.hrv!.z > 0 ? '+' : ''}${n1(e.recovery.hrv!.z)} × 20 = ${n1(e.recovery.hrv!.score)}.`);
    expect(rec).toContain(`÷ 4 = +0.5. 60 + +0.5 × 20 = 70.`);   // 2 bpm below, 4 bpm spread
    expect(rec).not.toMatch(/50 \+|× 3 =|15 ms/);
    const stress = build(base).find(x => x.key === 'stress')!.lines.join(' ');
    expect(stress).toContain(`× 15 = ${n1(e.stress.score)}.`);
  });

  it('says a signal is still being learned instead of showing maths it did not use (1.3.2)', () => {
    const s = build(base, 55, 60, {}, {});
    const rec = s.find(x => x.key === 'recovery')!.lines.join(' ');
    expect(rec).toContain('needs 7 days of your own readings');
    expect(rec).toContain('sits at 60 for now');
    expect(rec).not.toContain('× 20');
    expect(s.find(x => x.key === 'stress')!.lines.join(' ')).toContain('sits at 60 for now');
  });

  it('does not call the minimum swing the person\'s own (1.3.2)', () => {
    const steady = build(base, 58, 54, {}, { hrvSpread: 0.02, rhrSpread: 1 }).find(x => x.key === 'recovery')!.lines.join(' ');
    expect(steady).toContain('Your nights vary very little, so a minimum swing of about');
    expect(steady).toContain('a minimum swing of about 3 bpm is used');
    expect(steady).not.toContain('usually swing by');
    expect(build(base).find(x => x.key === 'recovery')!.lines.join(' ')).toContain('Your own nights usually swing by about');
  });

  it('names whose target a sleep stage was compared with (1.3.2)', () => {
    const own = build(base).find(x => x.key === 'sleep')!.lines.join(' ');
    expect(own).toContain('against your usual 18%');
    expect(own).toContain('against your usual 22%');
    const fixed = build(base, 58, 54, {}, { hrvSpread: 0.2, rhrSpread: 4 }).find(x => x.key === 'sleep')!.lines.join(' ');
    expect(fixed).toContain('against a 20% target');
    expect(fixed).toContain('Until there are 7 nights of your own');
  });

  it('describes the cycle correction and the uncorrected score', () => {
    const s = build(base, 50, 57, {
      hrvBaselineAllMonth: 58, rhrBaselineAllMonth: 54, uncorrectedScore: 71,
      cycle: { status: 'active', phase: 'luteal', completedCycles: 3, hrvSamples: 11, rhrSamples: 12, hrv: 50, rhr: 57 },
    });
    const text = s.find(x => x.key === 'cycle')!.lines.join(' ');
    expect(text).toContain('luteal nights from earlier cycles: 50 ms from 11 nights, instead of 58 ms');
    expect(text).toContain('score would be 71');
  });

  it('never uses an em dash', () => {
    const all = build(base).concat(build({ ...base, hrv: null, daytimeAvgHR: 70 }), build(base, 55, 60, {}, {})).flatMap(s => [s.title, ...s.lines]).join('\n');
    expect(all).not.toMatch(/—/);
  });

  it('formats one decimal', () => {
    expect(n1(31.46)).toBe('31.5');
    expect(n1(9)).toBe('9');
  });
});
