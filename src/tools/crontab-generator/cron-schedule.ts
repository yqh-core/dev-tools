export interface CronField {
  values: number[];
  wildcard: boolean;
}

export interface ParsedCron {
  minute: CronField;
  hour: CronField;
  dayOfMonth: CronField;
  month: CronField;
  dayOfWeek: CronField;
}

export interface CronParseResult {
  valid: boolean;
  fields?: ParsedCron;
  error?: string;
  errorField?: number;
}

const FIELD_DEFINITIONS = [
  { name: 'Minute', min: 0, max: 59 },
  { name: 'Hour', min: 0, max: 23 },
  { name: 'Day of month', min: 1, max: 31 },
  { name: 'Month', min: 1, max: 12 },
  { name: 'Day of week', min: 0, max: 7 },
] as const;

function parseInteger(value: string): number | undefined {
  if (!/^\d+$/.test(value)) {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : undefined;
}

function parseField(
  expression: string,
  min: number,
  max: number,
  allowSundayAlias = false,
): CronField | undefined {
  if (!expression) {
    return undefined;
  }

  const values = new Set<number>();
  const segments = expression.split(',');
  if (segments.some(segment => !segment)) {
    return undefined;
  }

  for (const segment of segments) {
    const parts = segment.split('/');
    if (parts.length > 2) {
      return undefined;
    }

    const base = parts[0];
    const step = parts.length === 2 ? parseInteger(parts[1]) : 1;
    if (step === undefined || step < 1) {
      return undefined;
    }

    let start: number;
    let end: number;
    if (base === '*') {
      start = min;
      end = max;
    }
    else if (base.includes('-')) {
      const range = base.split('-');
      if (range.length !== 2) {
        return undefined;
      }
      const rangeStart = parseInteger(range[0]);
      const rangeEnd = parseInteger(range[1]);
      if (rangeStart === undefined || rangeEnd === undefined
        || rangeStart < min || rangeEnd > max || rangeStart > rangeEnd) {
        return undefined;
      }
      start = rangeStart;
      end = rangeEnd;
    }
    else {
      const single = parseInteger(base);
      if (single === undefined || single < min || single > max) {
        return undefined;
      }
      start = single;
      end = parts.length === 2 ? max : single;
    }

    if (start < min || end > max) {
      return undefined;
    }

    for (let value = start; value <= end; value += step) {
      values.add(allowSundayAlias && value === 7 ? 0 : value);
    }
  }

  return {
    values: [...values].sort((a, b) => a - b),
    wildcard: expression === '*' || expression === '*/1',
  };
}

export function parseCronExpression(expression: string): CronParseResult {
  const tokens = expression.trim().split(/\s+/);
  if (tokens.length !== 5 || tokens.some(token => !token)) {
    return {
      valid: false,
      error: 'Expected five fields: minute hour day-of-month month day-of-week.',
    };
  }

  const parsed = tokens.map((token, index) => {
    const definition = FIELD_DEFINITIONS[index];
    return parseField(token, definition.min, definition.max, index === 4);
  });

  const invalidIndex = parsed.findIndex(field => !field);
  if (invalidIndex !== -1) {
    const definition = FIELD_DEFINITIONS[invalidIndex];
    return {
      valid: false,
      errorField: invalidIndex,
      error: `${definition.name} field must use values from ${definition.min} to ${definition.max}, with valid lists, ranges or positive steps.`,
    };
  }

  return {
    valid: true,
    fields: {
      minute: parsed[0]!,
      hour: parsed[1]!,
      dayOfMonth: parsed[2]!,
      month: parsed[3]!,
      dayOfWeek: parsed[4]!,
    },
  };
}

function zonedParts(
  date: Date,
  formatter: Intl.DateTimeFormat,
): { year: number; month: number; day: number; hour: number; minute: number } {
  const parts = Object.fromEntries(formatter.formatToParts(date).map(part => [part.type, part.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
  };
}

function offsetAt(timestamp: number, formatter: Intl.DateTimeFormat): number {
  const parts = zonedParts(new Date(timestamp), formatter);
  const localAsUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  return Math.round((localAsUtc - timestamp) / 60_000);
}

function localTimeCandidates(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  offsets: Set<number>,
  formatter: Intl.DateTimeFormat,
): number[] {
  const wallClockAsUtc = Date.UTC(year, month - 1, day, hour, minute);
  const matches = new Set<number>();

  for (const offset of offsets) {
    const timestamp = wallClockAsUtc - offset * 60_000;
    const local = zonedParts(new Date(timestamp), formatter);
    if (local.year === year && local.month === month && local.day === day
      && local.hour === hour && local.minute === minute) {
      matches.add(timestamp);
    }
  }

  return [...matches].sort((a, b) => a - b);
}

function matchesCalendarDate(fields: ParsedCron, year: number, month: number, day: number): boolean {
  if (!fields.month.values.includes(month)) {
    return false;
  }

  const dayOfWeek = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const dayOfMonthMatches = fields.dayOfMonth.values.includes(day);
  const dayOfWeekMatches = fields.dayOfWeek.values.includes(dayOfWeek);

  if (fields.dayOfMonth.wildcard && fields.dayOfWeek.wildcard) {
    return true;
  }
  if (fields.dayOfMonth.wildcard) {
    return dayOfWeekMatches;
  }
  if (fields.dayOfWeek.wildcard) {
    return dayOfMonthMatches;
  }
  return dayOfMonthMatches || dayOfWeekMatches;
}

/**
 * Calculates upcoming wall-clock occurrences without executing or transmitting the schedule.
 * Ambiguous fall-back times can map to two UTC instants; nonexistent spring-forward times map to none.
 */
export function getNextCronRuns(
  expression: string,
  timeZone: string,
  after: Date = new Date(),
  limit = 5,
  maxDays = 366 * 8,
): Date[] {
  const parsed = parseCronExpression(expression);
  if (!parsed.valid || !parsed.fields || limit < 1) {
    return [];
  }

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const start = zonedParts(after, formatter);
  const firstDate = Date.UTC(start.year, start.month - 1, start.day);
  const afterTime = after.getTime();
  const results: number[] = [];

  for (let dayOffset = 0; dayOffset < maxDays; dayOffset += 1) {
    const date = new Date(firstDate + dayOffset * 86_400_000);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();

    if (!matchesCalendarDate(parsed.fields, year, month, day)) {
      continue;
    }

    // Sampling around the local date captures both offsets on a daylight-saving transition day.
    const anchor = Date.UTC(year, month - 1, day, 12);
    const offsets = new Set([
      offsetAt(anchor - 36 * 3_600_000, formatter),
      offsetAt(anchor, formatter),
      offsetAt(anchor + 36 * 3_600_000, formatter),
    ]);
    const dailyMatches = new Set<number>();

    for (const hour of parsed.fields.hour.values) {
      for (const minute of parsed.fields.minute.values) {
        for (const timestamp of localTimeCandidates(year, month, day, hour, minute, offsets, formatter)) {
          if (timestamp > afterTime) {
            dailyMatches.add(timestamp);
          }
        }
      }
    }

    results.push(...[...dailyMatches].sort((a, b) => a - b));
    if (results.length >= limit) {
      return results.slice(0, limit).map(timestamp => new Date(timestamp));
    }
  }

  return results.slice(0, limit).map(timestamp => new Date(timestamp));
}
