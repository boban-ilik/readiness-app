/**
 * Guards the convention in analytics.ts: product events hold no health values.
 *
 * Reads every track() / trackDaily() call in app/ and src/ and checks the
 * prop names against the list below. A new prop fails this test until it is
 * added here, which is the moment to ask whether it carries a reading, a
 * score, or anything derived from one. If it does, it does not belong in an
 * event.
 */

import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '../../..');

/**
 * Every prop name an event may carry. None of them is a reading or a score.
 * Two sit close to the line and are listed as they stand today, not as
 * settled: `pattern` and `kind` name a trend or an unusual day found in the
 * user's data.
 */
const ALLOWED_PROPS = new Set([
  'confidence', 'pro',                       // score_shown: data quality and plan, never the score
  'reason',                                  // insufficient_data
  'step', 'name',                            // onboarding_step
  'device', 'freq', 'digest', 'sex',         // onboarding_complete (profile choices)
  'cycle',                                   // purchase_success (billing cycle)
  'source', 'count', 'rating', 'pattern',    // coach
  'from', 'kind', 'mode', 'section', 'open', // navigation and layout
  'unit',                                    // water_logged (no amounts)
  'moment',                                  // rating_prompted
  'hasRhr', 'hasHrv', 'recovered',           // illness: whether a signal exists, never its value
]);

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '__tests__') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) sourceFiles(full, out);
    else if (/\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

/** The text between the braces of the props object in each track call. */
function propObjects(source: string): string[] {
  const found: string[] = [];
  const call = /\btrack(?:Daily)?\(\s*'[a-z_]+'\s*,\s*\{/g;
  while (call.exec(source)) {
    let depth = 1;
    let i = call.lastIndex;
    while (i < source.length && depth > 0) {
      if (source[i] === '{') depth++;
      else if (source[i] === '}') depth--;
      i++;
    }
    found.push(source.slice(call.lastIndex, i - 1));
  }
  return found;
}

/** Prop names in an object literal: `key: value` pairs and `shorthand` entries. */
function propNames(body: string): string[] {
  const names: string[] = [];
  let depth = 0;
  let part = '';
  for (const ch of body + ',') {
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (ch === ',' && depth === 0) {
      const name = part.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)/);
      if (name) names.push(name[1]);
      part = '';
    } else {
      part += ch;
    }
  }
  return names;
}

describe('analytics event props', () => {
  const files = [...sourceFiles(path.join(ROOT, 'app')), ...sourceFiles(path.join(ROOT, 'src'))]
    .filter(f => !f.endsWith(path.join('services', 'analytics.ts')));

  const used = new Map<string, string>();
  for (const file of files) {
    for (const body of propObjects(fs.readFileSync(file, 'utf8'))) {
      for (const name of propNames(body)) used.set(name, path.relative(ROOT, file));
    }
  }

  it('finds the track calls (the scan itself still works)', () => {
    expect(used.size).toBeGreaterThan(10);
    expect(used.has('confidence')).toBe(true);
  });

  it('sends only prop names that are on the reviewed list', () => {
    const unreviewed = [...used].filter(([name]) => !ALLOWED_PROPS.has(name))
      .map(([name, file]) => `${name} (${file})`);
    expect(unreviewed).toEqual([]);
  });

  it('never sends the readiness score or a reading with an event', () => {
    // cycleAdjusted: cycle settings stay on the device (privacy policy).
    for (const banned of ['score', 'hrv', 'rhr', 'heartRate', 'sleep', 'sleepDuration', 'steps', 'weight', 'cycleAdjusted']) {
      expect(used.has(banned)).toBe(false);
    }
  });
});
