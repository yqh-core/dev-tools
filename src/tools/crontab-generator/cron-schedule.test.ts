import { describe, expect, it } from 'vitest';
import { getNextCronRuns, parseCronExpression } from './cron-schedule';

describe('parseCronExpression', () => {
  it('accepts five-field Unix expressions with numeric lists, ranges and steps', () => {
    const parsed = parseCronExpression('*/5 9-17 1,15 * 1-5');
    expect(parsed.valid).toBe(true);
    expect(parsed.fields?.minute.values).toEqual([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    expect(parsed.fields?.hour.values).toEqual([9, 10, 11, 12, 13, 14, 15, 16, 17]);
    expect(parsed.fields?.dayOfMonth.values).toEqual([1, 15]);
    expect(parsed.fields?.dayOfWeek.values).toEqual([1, 2, 3, 4, 5]);
  });

  it('accepts English month and weekday names', () => {
    const parsed = parseCronExpression('0 9 * JAN-MAR MON-FRI');
    expect(parsed.valid).toBe(true);
    expect(parsed.fields?.month.values).toEqual([1, 2, 3]);
    expect(parsed.fields?.dayOfWeek.values).toEqual([1, 2, 3, 4, 5]);
    expect(parseCronExpression('0 9 * JAN,MAR MON,WED').valid).toBe(true);
  });

  it('expands supported standard aliases and treats @reboot as event-based', () => {
    const monthly = parseCronExpression('@monthly');
    expect(monthly.valid).toBe(true);
    expect(monthly.macro).toBe('@monthly');
    expect(monthly.normalizedExpression).toBe('0 0 1 * *');
    expect(parseCronExpression('@annually').normalizedExpression).toBe('0 0 1 1 *');
    expect(parseCronExpression('@midnight').normalizedExpression).toBe('0 0 * * *');
    expect(parseCronExpression('@reboot')).toMatchObject({ valid: true, macro: '@reboot' });
    expect(parseCronExpression('@every-minute').valid).toBe(false);
  });

  it('rejects six-field seconds dialects and malformed field counts', () => {
    expect(parseCronExpression('0 */5 * * * *').valid).toBe(false);
    expect(parseCronExpression('*/5 * * *').valid).toBe(false);
    expect(parseCronExpression('*/0 * * * *').valid).toBe(false);
  });

  it('treats a unit step over the full field as unrestricted', () => {
    expect(parseCronExpression('0 9 */1 * 1').fields?.dayOfMonth.wildcard).toBe(true);
  });

  it('accepts Sunday as either 0 or 7', () => {
    expect(parseCronExpression('0 9 * * 7').fields?.dayOfWeek.values).toEqual([0]);
    expect(parseCronExpression('0 9 * * 1-7').fields?.dayOfWeek.values).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it('rejects out-of-range values and descending ranges', () => {
    expect(parseCronExpression('60 * * * *').valid).toBe(false);
    expect(parseCronExpression('0 24 * * *').valid).toBe(false);
    expect(parseCronExpression('0 9 20-2 * *').valid).toBe(false);
  });
});

describe('getNextCronRuns', () => {
  it('returns deterministic next-five UTC occurrences', () => {
    const after = new Date('2026-06-01T00:02:00.000Z');
    const runs = getNextCronRuns('*/15 * * * *', 'UTC', after, 5);
    expect(runs.map(run => run.toISOString())).toEqual([
      '2026-06-01T00:15:00.000Z',
      '2026-06-01T00:30:00.000Z',
      '2026-06-01T00:45:00.000Z',
      '2026-06-01T01:00:00.000Z',
      '2026-06-01T01:15:00.000Z',
    ]);
  });

  it('uses Unix DOM/DOW OR semantics when both calendar fields are restricted', () => {
    const after = new Date('2026-06-02T00:00:00.000Z');
    const runs = getNextCronRuns('0 9 1 * 1', 'UTC', after, 5);
    expect(runs.map(run => run.toISOString())).toEqual([
      '2026-06-08T09:00:00.000Z',
      '2026-06-15T09:00:00.000Z',
      '2026-06-22T09:00:00.000Z',
      '2026-06-29T09:00:00.000Z',
      '2026-07-01T09:00:00.000Z',
    ]);
  });

  it('supports month and weekday aliases when calculating occurrences', () => {
    const after = new Date('2026-06-01T00:00:00.000Z');
    const runs = getNextCronRuns('0 9 * JUL MON', 'UTC', after, 2);
    expect(runs.map(run => run.toISOString())).toEqual([
      '2026-07-06T09:00:00.000Z',
      '2026-07-13T09:00:00.000Z',
    ]);
  });

  it('expands @monthly and does not invent wall-clock runs for @reboot', () => {
    const after = new Date('2026-06-02T00:00:00.000Z');
    const runs = getNextCronRuns('@monthly', 'UTC', after, 2);
    expect(runs.map(run => run.toISOString())).toEqual([
      '2026-07-01T00:00:00.000Z',
      '2026-08-01T00:00:00.000Z',
    ]);
    expect(getNextCronRuns('@reboot', 'UTC', after, 2)).toEqual([]);
  });

  it('skips a nonexistent local time when daylight saving time starts', () => {
    const after = new Date('2026-03-28T02:00:00.000Z');
    const runs = getNextCronRuns('30 2 * * *', 'Europe/Paris', after, 1);
    expect(runs[0]?.toISOString()).toBe('2026-03-30T00:30:00.000Z');
  });

  it('returns both UTC instants for an ambiguous fall-back wall-clock time', () => {
    const after = new Date('2026-10-24T23:00:00.000Z');
    const runs = getNextCronRuns('30 2 * * *', 'Europe/Paris', after, 3);
    expect(runs.map(run => run.toISOString())).toEqual([
      '2026-10-25T00:30:00.000Z',
      '2026-10-25T01:30:00.000Z',
      '2026-10-26T01:30:00.000Z',
    ]);
  });

  it('returns five leap-day occurrences across the extended preview horizon', () => {
    const after = new Date('2026-03-01T00:00:00.000Z');
    const runs = getNextCronRuns('0 0 29 2 *', 'UTC', after, 5);
    expect(runs.map(run => run.toISOString())).toEqual([
      '2028-02-29T00:00:00.000Z',
      '2032-02-29T00:00:00.000Z',
      '2036-02-29T00:00:00.000Z',
      '2040-02-29T00:00:00.000Z',
      '2044-02-29T00:00:00.000Z',
    ]);
  });

  it('returns no future occurrence for an impossible calendar date within the search horizon', () => {
    const after = new Date('2026-01-01T00:00:00.000Z');
    expect(getNextCronRuns('0 0 31 2 *', 'UTC', after, 5)).toEqual([]);
  });
});
