import { describe, expect, it } from 'vitest';
import {
  CATEGORIES, CATEGORY_BASE_UNITS, FACTORS, TEMP_UNITS, UNIT_LABEL_KEYS,
  convertRow, fromCelsius, toCelsius, unitSymbol, unitsOf,
} from './unit-converter.service';

const rows = (category: typeof CATEGORIES[number], value: number, from: string) => convertRow(category, value, from);

describe('unit-converter category and unit registry', () => {
  it('exposes fourteen categories and stable label keys for every unit', () => {
    expect(CATEGORIES).toHaveLength(14);
    expect(Object.keys(CATEGORY_BASE_UNITS).sort()).toEqual([...CATEGORIES].sort());
    for (const category of CATEGORIES) {
      expect(UNIT_LABEL_KEYS[category]).toBeDefined();
      expect(Object.keys(UNIT_LABEL_KEYS[category]).sort()).toEqual([...unitsOf(category)].sort());
      expect(unitsOf(category)).toContain(CATEGORY_BASE_UNITS[category]);
    }
  });

  it('keeps one reference factor equal to 1 in every linear category', () => {
    for (const category of CATEGORIES) {
      if (category === 'Temperature') {
        expect(FACTORS[category]).toBeUndefined();
        continue;
      }
      expect(Object.values(FACTORS[category]).filter(value => value === 1), category).toHaveLength(1);
      expect(FACTORS[category][CATEGORY_BASE_UNITS[category]]).toBe(1);
    }
  });

  it('rejects unsupported source units and returns no results for non-finite input', () => {
    expect(() => rows('Length', 1, 'kg')).toThrow(RangeError);
    expect(() => rows('Temperature', 1, 'kg')).toThrow(RangeError);
    expect(rows('Length', Number.NaN, 'm')).toEqual({});
  });
});

describe('Length and Chinese customary units', () => {
  it('uses metre-based factors and preserves existing imperial values', () => {
    const result = rows('Length', 1, 'km');
    expect(result.m).toBe(1000);
    expect(result.in).toBeCloseTo(39370.07874, 4);
    expect(rows('Length', 1, 'in').m).toBeCloseTo(0.0254, 10);
    expect(rows('Length', 1, 'nmi').km).toBeCloseTo(1.852, 6);
  });

  it('preserves modern mainland Chinese customary definitions', () => {
    expect(rows('Length', 3, 'chi (Chinese)').m).toBeCloseTo(1, 9);
    expect(rows('Length', 2, 'li (Chinese)').km).toBe(1);
    expect(rows('Length', 3, 'cun (Chinese)').m).toBeCloseTo(0.1, 10);
    expect(rows('Area', 1, 'mu (Chinese)')['m²']).toBeCloseTo(666.6666666667, 8);
    expect(rows('Mass', 1, 'jin (Chinese)').kg).toBe(0.5);
    expect(rows('Mass', 1, 'liang (Chinese)').kg).toBe(0.05);
  });
});

describe('Data storage SI decimal and IEC binary prefixes', () => {
  it('uses decimal powers for SI symbols', () => {
    expect(rows('Data storage', 1, 'B').bit).toBe(8);
    expect(rows('Data storage', 8, 'bit').B).toBe(1);
    expect(rows('Data storage', 1, 'kB').B).toBe(1000);
    expect(rows('Data storage', 1, 'MB').B).toBe(1_000_000);
    expect(rows('Data storage', 1, 'GB').B).toBe(1_000_000_000);
  });

  it('uses powers of 1024 only for IEC symbols', () => {
    expect(rows('Data storage', 1, 'KiB').B).toBe(1024);
    expect(rows('Data storage', 1, 'MiB').B).toBe(1_048_576);
    expect(rows('Data storage', 1, 'GiB').B).toBe(1_073_741_824);
    expect(rows('Data storage', 1, 'TiB').B).toBe(1_099_511_627_776);
    expect(rows('Data storage', 1, 'PiB').B).toBe(1_125_899_906_842_624);
  });

  it('shows the MB/MiB difference and round-trips within floating-point precision', () => {
    expect(rows('Data storage', 1, 'MiB').MB).toBeCloseTo(1.048576, 12);
    expect(rows('Data storage', 1, 'MB').MiB).toBeCloseTo(0.95367431640625, 12);
    const valueInMB = rows('Data storage', 1.5, 'MiB').MB;
    expect(rows('Data storage', valueInMB, 'MB').MiB).toBeCloseTo(1.5, 12);
  });
});

describe('Other physical dimensions', () => {
  it('covers area, volume, mass, speed and fixed-duration time', () => {
    expect(rows('Area', 1, 'ha')['m²']).toBe(10_000);
    expect(rows('Volume', 1, 'm³').L).toBe(1000);
    expect(rows('Mass', 1, 't').kg).toBe(1000);
    expect(rows('Speed', 36, 'km/h')['m/s']).toBe(10);
    expect(rows('Time', 1, 'week').day).toBe(7);
    expect(rows('Time', 1, 'month (30d)').day).toBe(30);
    expect(rows('Time', 1, 'year (365d)').day).toBe(365);
  });

  it('covers power, pressure, angle, energy, force and density', () => {
    expect(rows('Power', 1, 'kW').W).toBe(1000);
    expect(rows('Pressure', 1, 'atm').kPa).toBeCloseTo(101.325, 6);
    expect(rows('Pressure', 1, 'atm').mmHg).toBeCloseTo(760, 3);
    expect(rows('Angle', 1, 'turn')['°']).toBe(360);
    expect(rows('Angle', 180, '°').rad).toBeCloseTo(Math.PI, 12);
    expect(rows('Energy', 1, 'kWh').MJ).toBeCloseTo(3.6, 9);
    expect(rows('Energy', 1, 'kcal').J).toBe(4184);
    expect(rows('Force', 1, 'kgf').N).toBeCloseTo(9.80665, 6);
    expect(rows('Force', 1, 'lbf').N).toBeCloseTo(4.4482216152605, 10);
    expect(rows('Density', 1, 'g/cm³')['kg/m³']).toBe(1000);
    expect(rows('Density', 1, 'lb/ft³')['kg/m³']).toBeCloseTo(16.01846337, 6);
  });

  it('does not equate mass and force', () => {
    expect(rows('Mass', 1, 'kg')).not.toHaveProperty('N');
    expect(rows('Force', 1, 'N')).not.toHaveProperty('kg');
  });
});

describe('Linear conversions near numeric limits', () => {
  it('avoids overflowing a reference-unit intermediate when the result is representable', () => {
    const result = rows('Length', Number.MAX_VALUE, 'km');

    expect(result.km).toBe(Number.MAX_VALUE);
    expect(Number.isFinite(result.mi)).toBe(true);
    expect(result.mi).toBe(Number.MAX_VALUE * (1000 / 1609.344));
    expect(Number.isFinite(result.m)).toBe(false);
  });
});

describe('Temperature affine conversion', () => {
  it('keeps offsets and temperature symbols separate from linear factors', () => {
    expect(rows('Temperature', 0, 'Celsius').Fahrenheit).toBe(32);
    expect(rows('Temperature', 0, 'Celsius').Kelvin).toBe(273.15);
    expect(rows('Temperature', 100, 'Celsius').Fahrenheit).toBe(212);
    expect(unitSymbol('Temperature', 'Celsius')).toBe('°C');
    expect(unitSymbol('Temperature', 'Fahrenheit')).toBe('°F');
    for (const unit of TEMP_UNITS) {
      expect(fromCelsius(toCelsius(36.6, unit), unit)).toBeCloseTo(36.6, 9);
    }
  });
  it('avoids intermediate overflow for finite Fahrenheit values near the numeric limit', () => {
    const fahrenheit = Number.MAX_VALUE;
    const celsius = toCelsius(fahrenheit, 'Fahrenheit');

    expect(Number.isFinite(celsius)).toBe(true);
    expect(celsius).toBe(fahrenheit * (5 / 9));

    const result = rows('Temperature', fahrenheit, 'Fahrenheit');
    expect(result.Celsius).toBe(celsius);
    expect(result.Fahrenheit).toBe(fahrenheit);
    expect(Number.isFinite(result.Kelvin)).toBe(true);
  });
});
