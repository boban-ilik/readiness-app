/**
 * Utility helpers for the Readiness app.
 */

/**
 * Format a date as "Monday, March 9"
 */
export function formatDisplayDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Local calendar date as "YYYY-MM-DD".
 *
 * Every daily key in the app (score rows, caches, life events, cycle entries)
 * must use this rather than `toISOString().split('T')[0]`, which is the UTC
 * date: an evening in the Americas is already tomorrow in UTC, and the early
 * hours in Europe are still yesterday.
 */
export function localDateStr(date: Date = new Date()): string {
  const y  = date.getFullYear();
  const mo = String(date.getMonth() + 1).padStart(2, '0');
  const da = String(date.getDate()).padStart(2, '0');
  return `${y}-${mo}-${da}`;
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Round a number to a given number of decimal places.
 */
export function round(value: number, decimals = 0): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Convert minutes to a human-readable duration string.
 * e.g. 487 → "8h 7m"
 */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/**
 * Return the median of an array of numbers.
 * More robust than mean for physiological baselines (ignores sick-day spikes).
 */
export function computeMedian(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Math.round((sorted[mid - 1] + sorted[mid]) / 2)
    : sorted[mid];
}

/** One signal's normal for one person: where it usually sits and how far a day usually strays. */
export interface Normal {
  centre: number;
  /** Standard deviation of the same days; on the log scale when `relative` was asked for. */
  spread: number;
}

/**
 * A person's own normal for one signal, used by the readiness score.
 *
 * The centre is the plain median, so a typical day sits at it rather than
 * below it (the trimmed baselines further down put a typical day a few points
 * under). The spread is the standard deviation of the same days. With
 * `relative` it is measured on the log scale, which suits HRV: a 5 ms swing is
 * large at 20 ms and small at 90 ms, and Apple and Garmin report different
 * measures.
 *
 * Returns null with fewer than `minSamples` days, so the caller holds the
 * signal at neutral instead of judging it against a population.
 */
export function computeNormal(
  samples: number[],
  opts: { relative?: boolean; minSamples?: number } = {},
): Normal | null {
  const { relative = false, minSamples = 7 } = opts;
  const values = samples.filter(v => Number.isFinite(v) && (!relative || v > 0));
  if (values.length < minSamples || values.length < 2) return null;

  const xs   = relative ? values.map(v => Math.log(v)) : values;
  const mean = xs.reduce((sum, x) => sum + x, 0) / xs.length;
  const variance = xs.reduce((sum, x) => sum + (x - mean) ** 2, 0) / (xs.length - 1);
  return { centre: computeMedian(values), spread: Math.sqrt(variance) };
}

/**
 * Compute a personal RHR baseline from an array of daily values.
 * Uses the median of the lower 80% of samples (trims high-end outliers —
 * e.g. sick days or race-day spikes — without losing the full distribution).
 * Falls back to the population default when fewer than 7 samples exist.
 */
export function computeRHRBaseline(
  samples: number[],
  populationDefault = 60,
  minSamples = 7,
): number {
  if (samples.length < minSamples) return populationDefault; // not enough data yet

  // Sort ascending, take the lower 80% to exclude illness/hard-effort spikes
  const sorted = [...samples].sort((a, b) => a - b);
  const keep = Math.ceil(sorted.length * 0.8);
  return computeMedian(sorted.slice(0, keep));
}

/**
 * Compute a personal HRV baseline from an array of daily SDNN values (ms).
 *
 * Unlike RHR, a high HRV day is genuinely positive — not an outlier to trim.
 * The outliers we want to exclude are the LOW end: sick days, heavy training
 * blocks, jet lag, alcohol — all of which temporarily suppress HRV far below
 * your healthy resting state. So we keep the upper 80% (trim bottom 20%)
 * to get a clean picture of your true recovered baseline.
 *
 * Falls back to the population default (55 ms) with fewer than 7 samples.
 */
export function computeHRVBaseline(
  samples: number[],
  populationDefault = 55,
  minSamples = 7,
): number {
  if (samples.length < minSamples) return populationDefault; // not enough data yet

  // Sort ascending, skip the bottom 20% (low-HRV sick/stress outliers)
  const sorted = [...samples].sort((a, b) => a - b);
  const startIdx = Math.floor(sorted.length * 0.2);
  return computeMedian(sorted.slice(startIdx));
}
