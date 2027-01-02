import {
  calculateReadiness, explainReadiness, computeSleepNormals,
  STRESS_TYPICAL_ELEVATION, SCORE_CENTRE, type ScoringNormals,
} from '@utils/readiness';
import type { HealthData } from '@/types/index';

function makeHealthData(overrides: Partial<HealthData> = {}): HealthData {
  return {
    date: '2026-07-27',
    hrv: null,
    restingHeartRate: null,
    sleepDuration: null,
    deepSleep: null,
    remSleep: null,
    sleepEfficiency: null,
    stressScore: null,
    daytimeAvgHR: null,
    steps: null,
    activeCalories: null,
    exerciseMinutes: null,
    ...overrides,
  };
}

// A person whose nights usually swing by about 20% in HRV and 4 bpm in
// resting heart rate. Passing spreads is what marks a baseline as their own.
const OWN: ScoringNormals = { hrvSpread: 0.2, rhrSpread: 4 };

describe('calculateReadiness', () => {
  it('returns the neutral centre when no data is available', () => {
    const result = calculateReadiness(makeHealthData());
    expect(SCORE_CENTRE).toBe(60);
    expect(result.score).toBe(60);
    expect(result.components).toEqual({ recovery: 60, sleep: 60, stress: 60 });
  });

  it('scores a night at the person\'s own normal as Good to Go, not Moderate', () => {
    // HRV and RHR exactly at their own baseline → recovery and stress 60.
    const result = calculateReadiness(
      makeHealthData({
        hrv: 55,
        restingHeartRate: 60,
        sleepDuration: 480,
        deepSleep: 96,   // 20%
        remSleep: 120,   // 25%
        sleepEfficiency: 95,
      }),
      55, 60, OWN,
    );
    expect(result.components.recovery).toBe(60);
    expect(result.components.stress).toBe(60);
    expect(result.components.sleep).toBeGreaterThan(85);
    expect(result.score).toBeGreaterThan(65);
    expect(result.score).toBeLessThanOrEqual(80);
  });

  it('scores the same at-normal night the same whatever the level of the baseline', () => {
    // The complaint this formula answers: a low HRV that is normal for the
    // person must not read lower than a high HRV that is normal for another.
    const night = { sleepDuration: 450 };
    const low  = calculateReadiness(makeHealthData({ ...night, hrv: 22, restingHeartRate: 66 }), 22, 66, OWN);
    const high = calculateReadiness(makeHealthData({ ...night, hrv: 95, restingHeartRate: 48 }), 95, 48, OWN);
    expect(low.score).toBe(high.score);
    expect(low.components.recovery).toBe(60);
  });

  it('produces a high score for excellent recovery and sleep', () => {
    const result = calculateReadiness(
      makeHealthData({
        hrv: 90,               // well above baseline
        restingHeartRate: 50,  // well below baseline
        sleepDuration: 500,
        deepSleep: 110,
        remSleep: 130,
        sleepEfficiency: 95,
      }),
      55, 60, OWN,
    );
    expect(result.score).toBeGreaterThanOrEqual(85);
  });

  it('produces a low score for poor recovery and short sleep', () => {
    const result = calculateReadiness(
      makeHealthData({
        hrv: 25,               // far below baseline
        restingHeartRate: 75,  // elevated
        sleepDuration: 240,    // 4h
        deepSleep: 20,
        remSleep: 30,
        sleepEfficiency: 60,
      }),
      55, 60, OWN,
    );
    expect(result.score).toBeLessThan(40);
  });

  it('always returns a score within 0–100, rounded to an integer', () => {
    const extremes = [
      makeHealthData({ hrv: 200, restingHeartRate: 30, sleepDuration: 900, sleepEfficiency: 100 }),
      makeHealthData({ hrv: 1, restingHeartRate: 120, sleepDuration: 30, sleepEfficiency: 10 }),
    ];
    for (const data of extremes) {
      const { score } = calculateReadiness(data, 55, 60, OWN);
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
      expect(Number.isInteger(score)).toBe(true);
    }
  });

  describe('with no personal normal yet (under 7 days)', () => {
    it('holds recovery and stress at the centre whatever the reading', () => {
      // No spreads passed: nothing is compared with the 55 ms / 60 bpm stand-ins.
      for (const [hrv, restingHeartRate] of [[18, 82], [55, 60], [140, 42]]) {
        const r = calculateReadiness(makeHealthData({ hrv, restingHeartRate, sleepDuration: 480 }));
        expect(r.components.recovery).toBe(60);
        expect(r.components.stress).toBe(60);
        expect(r.dataQuality.learningNormal).toBe(true);
      }
    });

    it('records the hold in the explanation', () => {
      const e = explainReadiness(makeHealthData({ hrv: 30, restingHeartRate: 70 }));
      expect(e.recovery.hrv).toMatchObject({ held: true, spread: null, z: 0, score: 60 });
      expect(e.recovery.rhr).toMatchObject({ held: true, spread: null, z: 0, score: 60 });
      expect(e.stress.hrv?.held).toBe(true);
    });

    it('holds each signal on its own', () => {
      // Resting heart rate has a normal of its own, HRV does not yet.
      const e = explainReadiness(makeHealthData({ hrv: 30, restingHeartRate: 56 }), 55, 60, { rhrSpread: 4 });
      expect(e.recovery.hrv?.held).toBe(true);
      expect(e.recovery.rhr).toMatchObject({ held: false, z: 1, score: 80 });
      expect(e.recovery.score).toBeCloseTo(60 * 0.6 + 80 * 0.4);
    });

    it('does not mistake a real 55 ms baseline for the stand-in', () => {
      const r = calculateReadiness(makeHealthData({ hrv: 70, restingHeartRate: 60 }), 55, 60, OWN);
      expect(r.components.recovery).toBeGreaterThan(60);
      expect(r.dataQuality.learningNormal).toBe(false);
    });

    it('still lets sleep length move the score', () => {
      const long  = calculateReadiness(makeHealthData({ hrv: 40, sleepDuration: 480 }));
      const short = calculateReadiness(makeHealthData({ hrv: 40, sleepDuration: 300 }));
      expect(long.score).toBeGreaterThan(short.score);
    });
  });

  describe('the person\'s own spread', () => {
    it('moves the score one slope per spread, on the log scale for HRV', () => {
      // 55 × e^0.2 is one spread above a 55 ms baseline for this person.
      const e = explainReadiness(makeHealthData({ hrv: 55 * Math.exp(0.2), restingHeartRate: 52 }), 55, 60, OWN);
      expect(e.recovery.hrv?.z).toBeCloseTo(1);
      expect(e.recovery.hrv?.score).toBeCloseTo(80);
      expect(e.recovery.rhr?.z).toBeCloseTo(2);      // 8 bpm below, 4 bpm spread
      expect(e.recovery.rhr?.score).toBeCloseTo(100);
      expect(e.scale).toEqual({ centre: 60, slope: 20, stressSlope: 15 });
    });

    it('moves a steady person more than a variable one for the same night', () => {
      const night = makeHealthData({ hrv: 60, restingHeartRate: 60 });
      const steady   = calculateReadiness(night, 50, 60, { hrvSpread: 0.12, rhrSpread: 4 });
      const variable = calculateReadiness(night, 50, 60, { hrvSpread: 0.35, rhrSpread: 4 });
      expect(steady.components.recovery).toBeGreaterThan(variable.components.recovery);
    });

    it('floors the spread so a very steady low-HRV person does not swing on a millisecond or two', () => {
      // Baseline 20 ms, nights that barely vary. HRV arrives in whole ms.
      const steady: ScoringNormals = { hrvSpread: 0.03, rhrSpread: 1 };
      const at = (hrv: number) => calculateReadiness(makeHealthData({ hrv, restingHeartRate: 64, sleepDuration: 450 }), 20, 64, steady).score;
      expect(Math.abs(at(21) - at(20))).toBeLessThanOrEqual(2);
      expect(Math.abs(at(22) - at(20))).toBeLessThanOrEqual(4);
      expect(Math.abs(at(18) - at(20))).toBeLessThanOrEqual(4);
      // The absolute part of the floor is what does it at this level: 5 ms.
      const e = explainReadiness(makeHealthData({ hrv: 22 }), 20, 64, steady);
      expect(e.recovery.hrv?.spread).toBeCloseTo(Math.log(1.25));
    });

    it('uses the relative floor at a high baseline and a 3 bpm floor for resting heart rate', () => {
      const e = explainReadiness(makeHealthData({ hrv: 110, restingHeartRate: 57 }), 100, 60, { hrvSpread: 0.02, rhrSpread: 1 });
      expect(e.recovery.hrv?.spread).toBeCloseTo(0.10);
      expect(e.recovery.rhr?.spread).toBe(3);
      expect(e.recovery.rhr?.score).toBeCloseTo(80);
    });
  });

  it('higher HRV never lowers the score (monotonicity)', () => {
    let previous = -1;
    for (const hrv of [30, 45, 55, 70, 90]) {
      const { score } = calculateReadiness(
        makeHealthData({ hrv, restingHeartRate: 60, sleepDuration: 480 }), 55, 60, OWN,
      );
      expect(score).toBeGreaterThanOrEqual(previous);
      previous = score;
    }
  });

  it('longer sleep never lowers the score (monotonicity)', () => {
    let previous = -1;
    for (const sleepDuration of [240, 330, 420, 480, 540]) {
      const { score } = calculateReadiness(
        makeHealthData({ hrv: 55, restingHeartRate: 60, sleepDuration })
      );
      expect(score).toBeGreaterThanOrEqual(previous);
      previous = score;
    }
  });

  describe('sleep component weighting', () => {
    // Duration 480 → 100, deep 20% → 80, REM 25% → 80, efficiency 85% → 80.
    // Weighted 50/20/20/10 gives 90; a flat average of the same four
    // sub-scores would give 85, so this pins the weighting itself.
    it('weights duration at 50% rather than averaging the sub-scores', () => {
      const { components } = calculateReadiness(
        makeHealthData({
          sleepDuration: 480,
          deepSleep: 96,
          remSleep: 120,
          sleepEfficiency: 85,
        })
      );
      expect(components.sleep).toBe(90);
    });

    it('renormalises the weights when only duration is available', () => {
      // 420 min is OPTIMAL_SLEEP — the AASM/SRS seven-hour guideline. Pinning
      // the target here means moving it again fails loudly rather than silently
      // re-scoring every night in the app.
      const full = calculateReadiness(makeHealthData({ sleepDuration: 420 }));
      expect(full.components.sleep).toBe(100);

      const half = calculateReadiness(makeHealthData({ sleepDuration: 210 }));
      expect(half.components.sleep).toBe(50);
    });

    it('lets poor duration outweigh excellent sleep stages', () => {
      // 3.5h sleep (duration 50) with perfect stage percentages and efficiency.
      const { components } = calculateReadiness(
        makeHealthData({
          sleepDuration: 210,
          deepSleep: 42,      // 20% — on target
          remSleep: 52.5,     // 25% — on target
          sleepEfficiency: 85,
        })
      );
      // Weighted: 50*0.5 + 80*0.2 + 80*0.2 + 80*0.1 = 65
      expect(components.sleep).toBe(65);
    });
  });

  describe('sleep stages against the person\'s own typical night', () => {
    // 8% deep, 18% REM, 80% efficiency: low against the fixed targets, normal for this person.
    const night = makeHealthData({ sleepDuration: 500, deepSleep: 40, remSleep: 90, sleepEfficiency: 80 });
    const own: ScoringNormals = { sleep: { deepPct: 0.08, remPct: 0.18, efficiency: 80 } };

    it('earns 80 per stage for matching their own usual', () => {
      const e = explainReadiness(night, undefined, undefined, own);
      for (const key of ['deep', 'rem', 'efficiency'] as const) {
        expect(e.sleep.parts!.find(p => p.key === key)).toMatchObject({ score: 80, own: true });
      }
      expect(e.sleep.score).toBeCloseTo(90);
    });

    it('scores the same night lower against the fixed targets', () => {
      const fixed = explainReadiness(night);
      expect(fixed.sleep.parts!.find(p => p.key === 'deep')).toMatchObject({ target: 20, own: false });
      expect(fixed.sleep.score).toBeLessThan(80);
    });

    it('keeps sleep length against seven hours whatever their habit', () => {
      const e = explainReadiness(makeHealthData({ sleepDuration: 330 }), undefined, undefined, own);
      expect(e.sleep.parts!.find(p => p.key === 'duration')).toMatchObject({ target: 420, own: false });
      expect(e.sleep.score).toBeCloseTo((330 / 420) * 100);
    });

    it('falls back to the fixed target for a stage without enough nights', () => {
      const e = explainReadiness(night, undefined, undefined, { sleep: { deepPct: 0.08, remPct: null, efficiency: null } });
      expect(e.sleep.parts!.find(p => p.key === 'deep')!.own).toBe(true);
      expect(e.sleep.parts!.find(p => p.key === 'rem')).toMatchObject({ target: 25, own: false });
      expect(e.sleep.parts!.find(p => p.key === 'efficiency')).toMatchObject({ target: 85, own: false });
    });

    it('never lets a near-zero typical stage divide the score away', () => {
      const e = explainReadiness(night, undefined, undefined, { sleep: { deepPct: 0.001, remPct: 0.18, efficiency: 80 } });
      expect(e.sleep.parts!.find(p => p.key === 'deep')!.target).toBe(5);
    });
  });

  describe('computeSleepNormals', () => {
    const nightOf = (deep: number | null, rem: number | null, efficiency: number | null) => ({ duration: 400, deep, rem, efficiency });

    it('is the median of the nights that measured each stage', () => {
      const nights = [40, 36, 44, 32, 48, 40, 400].map(d => nightOf(d, 80, 90));
      const n = computeSleepNormals(nights);
      expect(n.deepPct).toBeCloseTo(0.1);   // median 40 of 400, the 400 outlier ignored
      expect(n.remPct).toBeCloseTo(0.2);
      expect(n.efficiency).toBe(90);
    });

    it('is null for a stage with under 7 nights', () => {
      const nights = [...Array(7).fill(nightOf(null, 80, null)), ...Array(3).fill(nightOf(40, 80, 90))];
      const n = computeSleepNormals(nights);
      expect(n.deepPct).toBeNull();
      expect(n.efficiency).toBeNull();
      expect(n.remPct).toBeCloseTo(0.2);
    });
  });

  describe('stress component tiers', () => {
    it('tier 1: inverts the Garmin stress score', () => {
      const calm = calculateReadiness(makeHealthData({ stressScore: 10 }));
      const stressed = calculateReadiness(makeHealthData({ stressScore: 90 }));
      expect(calm.components.stress).toBe(90);
      expect(stressed.components.stress).toBe(10);
    });

    it('tier 2: falls back to HRV when no Garmin stress score', () => {
      const result = calculateReadiness(makeHealthData({ hrv: 55 }), 55, 60, OWN);
      expect(result.components.stress).toBe(60); // at their own normal → centre
      const above = calculateReadiness(makeHealthData({ hrv: 55 * Math.exp(0.2) }), 55, 60, OWN);
      expect(above.components.stress).toBe(75);  // one spread above, 15 points
    });

    it('tier 3: needs a resting heart rate baseline of their own', () => {
      // Against the 60 bpm stand-in the elevation would measure fitness, not the day.
      const e = explainReadiness(makeHealthData({ daytimeAvgHR: 95 }), undefined, 60);
      expect(e.stress).toMatchObject({ tier: 'neutral', score: 60 });
    });

    it('tier 3: falls back to daytime HR elevation when no HRV', () => {
      const calm = calculateReadiness(
        makeHealthData({ daytimeAvgHR: 61 }), undefined, 60, OWN
      );
      const elevated = calculateReadiness(
        makeHealthData({ daytimeAvgHR: 80 }), undefined, 60, OWN
      );
      expect(calm.components.stress).toBeGreaterThan(elevated.components.stress);
      // Tier 3 is clamped to 20–90
      expect(elevated.components.stress).toBeGreaterThanOrEqual(20);
      expect(calm.components.stress).toBeLessThanOrEqual(90);
    });
  });

  describe('data quality assessment', () => {
    it('is high confidence with HRV and sleep', () => {
      const result = calculateReadiness(
        makeHealthData({ hrv: 55, sleepDuration: 480 })
      );
      expect(result.dataQuality.confidence).toBe('high');
      expect(result.dataQuality.warningMessage).toBeNull();
    });

    it('is medium confidence with only partial signals', () => {
      const sleepOnly = calculateReadiness(makeHealthData({ sleepDuration: 480 }));
      expect(sleepOnly.dataQuality.confidence).toBe('medium');
      expect(sleepOnly.dataQuality.warningMessage).toContain('heart rate');

      const hrOnly = calculateReadiness(makeHealthData({ hrv: 55, restingHeartRate: 60 }));
      expect(hrOnly.dataQuality.confidence).toBe('medium');
      expect(hrOnly.dataQuality.warningMessage).toContain('sleep');
    });

    it('is low confidence with no signals, listing everything missing', () => {
      const result = calculateReadiness(makeHealthData());
      expect(result.dataQuality.confidence).toBe('low');
      expect(result.dataQuality.missingSignals).toEqual([
        'HRV',
        'resting heart rate',
        'sleep',
      ]);
      expect(result.dataQuality.warningMessage).toContain('estimate');
    });
  });

  describe('Tier-3 stress proxy (daytime HR, no HRV)', () => {
    // Pins the scale so an ordinary waking day is not scored as very high
    // stress. rhrBaseline 54; daytime HR is the only stress signal.
    const cases: Array<[elevation: number, expected: number, label: string]> = [
      [5,  90, 'calm day clamps at the ceiling'],
      [STRESS_TYPICAL_ELEVATION, 75, 'typical elevation scores 75'],
      [25, 50, 'moderate elevation scores 50'],
      [40, 20, 'large elevation clamps at the floor'],
    ];
    it.each(cases)('elevation +%i bpm → stress %i (%s)', (elevation, expected) => {
      const result = calculateReadiness(
        makeHealthData({ daytimeAvgHR: 54 + elevation, restingHeartRate: 54 }),
        55,
        54,
        OWN,
      );
      expect(result.components.stress).toBe(expected);
    });

    it('scores the demo data (+13 bpm) as calm, not elevated', () => {
      const result = calculateReadiness(makeHealthData({ daytimeAvgHR: 67 }), 55, 54, OWN);
      expect(result.components.stress).toBeGreaterThanOrEqual(75);
    });
  });
});
