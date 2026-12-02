export interface CronField {
  values: number[],
  wildcard: boolean
}

export interface ParsedCron {
  minute: CronField,
  hour: CronField,
  dayOfMonth: CronField,
  month: CronField,
  dayOfWeek: CronField
}

export interface CronParseResult {
  valid: boolean,
  fields?: ParsedCron,
  normalizedExpression?: string,
  macro?: string,
  error?: string,
  errorField?: number
}

const FIELD_DEFINITIONS = [
  { name: 'Minute', min: 0, max: 59 },
  { name: 'Hour', min: 0, max: 23 },
  { name: 'Day of month', min: 1, max: 31 },
  { name: 'Month', min: 1, max: 12 },
  { name: 'Day of week', min: 0, max: 7 },
] as const;

const MONTH_ALIASES: Record<string, number> = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
};

const DAY_OF_WEEK_ALIASES: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

const CRON_MACROS: Record<string, string> = {
  '@yearly': '0 0 1 1 *',
  '@annually': '0 0 1 1 *',
  '@monthly': '0 0 1 * *',
  '@weekly': '0 0 * * 0',
  '@daily': '0 0 * * *',
  '@midnight': '0 0 * * *',
  '@hourly': '0 * * * *',
};

function parseInteger(value: string): number | undefined {
  if (!/^\d+$/.test(value)) {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : undefined;
}

function parseValue(
  value: string,
  min: number,
  max: number,
  aliases: Record<string, number>,
): number | undefined {
  const numeric = parseInteger(value);
  const parsed = numeric ?? aliases[value.toLowerCase()];
  if (parsed === undefined || parsed < min || parsed > max) {
    return undefined;
  }
  return parsed;
}

function parseField(
  expression: string,
  min: number,
  max: number,
  aliases: Record<string, number> = {},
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
      const rangeStart = parseValue(range[0], min, max, aliases);
      const rangeEnd = parseValue(range[1], min, max, aliases);
      if (rangeStart === undefined || rangeEnd === undefined || rangeStart > rangeEnd) {
        return undefined;
      }
      start = rangeStart;
      end = rangeEnd;
    }
    else {
      const single = parseValue(base, min, max, aliases);
      if (single === undefined) {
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
  const raw = expression.trim();
  const macro = raw.toLowerCase();

  if (macro === '@reboot') {
    return { valid: true, macro: '@reboot' };
  }

  const expanded = CRON_MACROS[macro];
  const normalizedExpression = expanded || raw;
  const tokens = normalizedExpression.split(/\s+/);
  if (tokens.length !== 5 || tokens.some(token => !token)) {
    return {
      valid: false,
      error: 'Expected five fields: minute hour day-of-month month day-of-week.',
    };
  }

  const parsed = [
    parseField(tokens[0], 0, 59),
    parseField(tokens[1], 0, 23),
    parseField(tokens[2], 1, 31),
    parseField(tokens[3], 1, 12, MONTH_ALIASES),
    parseField(tokens[4], 0, 7, DAY_OF_WEEK_ALIASES, true),
  ];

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
    normalizedExpression,
    macro: expanded ? macro : undefined,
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
  maxDays = 366 * 40,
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
