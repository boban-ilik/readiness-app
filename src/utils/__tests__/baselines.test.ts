import { computeMedian, computeRHRBaseline, computeHRVBaseline, computeNormal } from '@utils/index';

describe('computeMedian', () => {
  it('returns 0 for an empty array', () => {
    expect(computeMedian([])).toBe(0);
  });

  it('returns the single value', () => {
    expect(computeMedian([42])).toBe(42);
  });

  it('returns the middle value for an odd count', () => {
    expect(computeMedian([1, 2, 3])).toBe(2);
  });

  it('averages the two middle values for an even count, rounded', () => {
    expect(computeMedian([1, 2, 3, 4])).toBe(3); // round((2 + 3) / 2)
  });

  it('sorts before taking the median', () => {
    expect(computeMedian([10, 1, 3])).toBe(3);
  });
});

describe('computeRHRBaseline', () => {
  it('falls back to the population default with fewer than 7 samples', () => {
    expect(computeRHRBaseline([60, 62, 64, 66, 68, 70])).toBe(60);
  });

  it('honours a custom population default', () => {
    expect(computeRHRBaseline([60], 64)).toBe(64);
  });

  it('honours a custom minimum sample count', () => {
    expect(computeRHRBaseline([60, 61, 62], 60, 3)).toBe(61); // median of all 3
  });

  it('trims the top 20% (high-effort / sick spikes) before the median', () => {
    // 8 samples -> keep ceil(8 * 0.8) = 7 lowest; the 200 spike is dropped.
    expect(computeRHRBaseline([55, 55, 55, 55, 55, 55, 55, 200])).toBe(55);
  });

  it('returns the median of the lower 80%', () => {
    // sorted [50,52,54,56,58,60,100] -> keep 6 -> median of [50..60] = 55
    expect(computeRHRBaseline([50, 52, 54, 56, 58, 60, 100])).toBe(55);
  });

  it('does not mutate the input array', () => {
    const samples = [60, 55, 65, 50, 70, 58, 62];
    const copy = [...samples];
    computeRHRBaseline(samples);
    expect(samples).toEqual(copy);
  });
});

describe('computeHRVBaseline', () => {
  it('falls back to the population default with fewer than 7 samples', () => {
    expect(computeHRVBaseline([50, 52, 54, 56, 58, 60])).toBe(55);
  });

  it('honours a custom population default', () => {
    expect(computeHRVBaseline([50], 60)).toBe(60);
  });

  it('trims the bottom 20% (sick / alcohol / overtraining lows) before the median', () => {
    // 8 samples -> skip floor(8 * 0.2) = 1 lowest; the 20 is dropped.
    expect(computeHRVBaseline([20, 60, 60, 60, 60, 60, 60, 60])).toBe(60);
  });

  it('returns the median of the upper 80%', () => {
    // sorted [40,50,55,60,65,70,75] -> skip 1 -> median of [50..75] = 63
    expect(computeHRVBaseline([40, 50, 55, 60, 65, 70, 75])).toBe(63);
  });

  it('does not mutate the input array', () => {
    const samples = [60, 55, 65, 50, 70, 58, 62];
    const copy = [...samples];
    computeHRVBaseline(samples);
    expect(samples).toEqual(copy);
  });
});

describe('computeNormal (1.3.2, what the score is built on)', () => {
  it('is null with fewer than 7 days, so the score holds the signal instead of using a stand-in', () => {
    expect(computeNormal([60, 62, 64, 66, 68, 70])).toBeNull();
    expect(computeNormal([])).toBeNull();
  });

  it('centres on the plain median, so a typical day sits at it and not below', () => {
    // The trimmed baseline of the same days is 63; the plain median is 60.
    const days = [40, 50, 55, 60, 65, 70, 75];
    expect(computeNormal(days)!.centre).toBe(60);
    expect(computeHRVBaseline(days)).toBe(63);
  });

  it('measures the spread as the standard deviation of the same days', () => {
    // mean 60, squared deviations 28 × ... : [54,56,58,60,62,64,66] → variance 112 / 6
    expect(computeNormal([54, 56, 58, 60, 62, 64, 66])!.spread).toBeCloseTo(Math.sqrt(112 / 6));
  });

  it('measures it on the log scale when relative, so the same swing in percent gives the same spread', () => {
    const low  = [18, 20, 22, 20, 18, 22, 20];
    const high = low.map(v => v * 4);
    expect(computeNormal(low, { relative: true })!.spread).toBeCloseTo(computeNormal(high, { relative: true })!.spread);
    expect(computeNormal(high, { relative: true })!.centre).toBe(80);
  });

  it('with one wild night in a short window keeps the centre and widens the spread', () => {
    // The median ignores the 80; the spread does not, which flattens the score
    // for a while rather than letting one odd night set a tight normal.
    const steady  = computeNormal([40, 41, 39, 40, 42, 40, 41], { relative: true })!;
    const outlier = computeNormal([40, 41, 39, 40, 42, 40, 80], { relative: true })!;
    expect(outlier.centre).toBe(40);
    expect(outlier.spread).toBeGreaterThan(steady.spread * 5);
  });

  it('ignores values that cannot be real readings', () => {
    expect(computeNormal([50, 52, 54, 56, 58, 60, 62, 0, NaN], { relative: true })!.centre).toBe(56);
  });

  it('does not mutate the input array', () => {
    const samples = [60, 55, 65, 50, 70, 58, 62];
    const copy = [...samples];
    computeNormal(samples);
    expect(samples).toEqual(copy);
  });
});
