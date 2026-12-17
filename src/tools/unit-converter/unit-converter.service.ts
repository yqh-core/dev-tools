/**
 * Unit conversion data and standards.
 * Linear categories convert through one reference unit. Temperature is affine.
 * Category and unit IDs are stable across locales and are never translated.
 */
export const CATEGORIES = [
  'Length',
  'Area',
  'Volume',
  'Mass',
  'Speed',
  'Time',
  'Data storage',
  'Power',
  'Pressure',
  'Angle',
  'Energy',
  'Force',
  'Density',
  'Temperature',
] as const;

export type Category = typeof CATEGORIES[number];

export const CATEGORY_LABEL_KEYS: Record<Category, string> = {
  'Length': 'length',
  'Area': 'area',
  'Volume': 'volume',
  'Mass': 'mass',
  'Speed': 'speed',
  'Time': 'time',
  'Data storage': 'dataStorage',
  'Power': 'power',
  'Pressure': 'pressure',
  'Angle': 'angle',
  'Energy': 'energy',
  'Force': 'force',
  'Density': 'density',
  'Temperature': 'temperature',
};

export const UNIT_LABEL_KEYS: Record<Category, Record<string, string>> = {
  'Length': {
    'km': 'kilometer',
    'm': 'meter',
    'dm': 'decimeter',
    'cm': 'centimeter',
    'mm': 'millimeter',
    'µm': 'micrometer',
    'mi': 'mile',
    'yd': 'yard',
    'ft': 'foot',
    'in': 'inch',
    'nmi': 'nauticalMile',
    'li (Chinese)': 'chineseLi',
    'chi (Chinese)': 'chineseChi',
    'cun (Chinese)': 'chineseCun',
  },
  'Area': {
    'km²': 'squareKilometer',
    'ha': 'hectare',
    'm²': 'squareMeter',
    'dm²': 'squareDecimeter',
    'cm²': 'squareCentimeter',
    'mu (Chinese)': 'chineseMu',
    'ac': 'acre',
    'ft²': 'squareFoot',
    'mi²': 'squareMile',
  },
  'Volume': {
    'm³': 'cubicMeter',
    'L': 'liter',
    'dL': 'deciliter',
    'mL': 'milliliter',
    'cm³': 'cubicCentimeter',
    'gal (US)': 'usGallon',
    'gal (UK)': 'imperialGallon',
    'ft³': 'cubicFoot',
    'in³': 'cubicInch',
  },
  'Mass': {
    't': 'metricTonne',
    'kg': 'kilogram',
    'g': 'gram',
    'mg': 'milligram',
    'jin (Chinese)': 'chineseJin',
    'liang (Chinese)': 'chineseLiang',
    'lb': 'pound',
    'oz': 'ounce',
    'st': 'stone',
  },
  'Speed': {
    'm/s': 'meterPerSecond',
    'km/h': 'kilometerPerHour',
    'mph': 'milePerHour',
    'ft/s': 'footPerSecond',
    'kn': 'knot',
    'Mach': 'mach',
  },
  'Time': {
    'ms': 'millisecond',
    's': 'second',
    'min': 'minute',
    'h': 'hour',
    'day': 'day',
    'week': 'week',
    'month (30d)': 'thirtyDayMonth',
    'year (365d)': 'threeHundredSixtyFiveDayYear',
  },
  'Data storage': {
    bit: 'bit',
    B: 'byte',
    kB: 'kilobyteSI',
    MB: 'megabyteSI',
    GB: 'gigabyteSI',
    TB: 'terabyteSI',
    PB: 'petabyteSI',
    KiB: 'kibibyte',
    MiB: 'mebibyte',
    GiB: 'gibibyte',
    TiB: 'tebibyte',
    PiB: 'pebibyte',
  },
  'Power': {
    'W': 'watt',
    'kW': 'kilowatt',
    'MW': 'megawatt',
    'PS (metric hp)': 'metricHorsepower',
    'hp (imperial)': 'imperialHorsepower',
    'cal/s': 'caloriePerSecond',
  },
  'Pressure': {
    Pa: 'pascal',
    kPa: 'kilopascal',
    MPa: 'megapascal',
    bar: 'bar',
    atm: 'atmosphere',
    mmHg: 'millimeterOfMercury',
    psi: 'poundPerSquareInch',
  },
  'Angle': {
    '°': 'degree',
    'rad': 'radian',
    '′': 'arcminute',
    '″': 'arcsecond',
    'grad': 'gradian',
    'turn': 'turn',
  },
  'Energy': {
    MJ: 'megajoule',
    kJ: 'kilojoule',
    J: 'joule',
    cal: 'calorie',
    kcal: 'kilocalorie',
    Wh: 'wattHour',
    kWh: 'kilowattHour',
    BTU: 'britishThermalUnit',
    eV: 'electronvolt',
  },
  'Force': {
    MN: 'meganewton',
    kN: 'kilonewton',
    N: 'newton',
    dyn: 'dyne',
    kgf: 'kilogramForce',
    lbf: 'poundForce',
    ozf: 'ounceForce',
  },
  'Density': {
    'kg/m³': 'kilogramPerCubicMeter',
    'g/cm³': 'gramPerCubicCentimeter',
    'kg/L': 'kilogramPerLiter',
    'g/mL': 'gramPerMilliliter',
    'g/m³': 'gramPerCubicMeter',
    'lb/ft³': 'poundPerCubicFoot',
    'lb/gal (US)': 'poundPerUsGallon',
  },
  'Temperature': {
    Celsius: 'celsius',
    Fahrenheit: 'fahrenheit',
    Kelvin: 'kelvin',
  },
};

export const CATEGORY_BASE_UNITS: Record<Category, string> = {
  'Length': 'm',
  'Area': 'm²',
  'Volume': 'L',
  'Mass': 'kg',
  'Speed': 'm/s',
  'Time': 's',
  'Data storage': 'B',
  'Power': 'W',
  'Pressure': 'Pa',
  'Angle': '°',
  'Energy': 'J',
  'Force': 'N',
  'Density': 'kg/m³',
  'Temperature': 'Celsius',
};

export const TEMP_UNITS = ['Celsius', 'Fahrenheit', 'Kelvin'] as const;
export type TemperatureUnit = typeof TEMP_UNITS[number];

const TEMPERATURE_SYMBOLS: Record<TemperatureUnit, string> = {
  Celsius: '°C',
  Fahrenheit: '°F',
  Kelvin: 'K',
};

export function unitSymbol(category: Category, unit: string): string {
  if (category === 'Temperature' && Object.prototype.hasOwnProperty.call(TEMPERATURE_SYMBOLS, unit)) {
    return TEMPERATURE_SYMBOLS[unit as TemperatureUnit];
  }
  return unit;
}

/** Factors are reference units represented by one unit of the named measure. */
export const FACTORS: Record<string, Record<string, number>> = {
  'Length': {
    'km': 1000,
    'm': 1,
    'dm': 0.1,
    'cm': 0.01,
    'mm': 0.001,
    'µm': 1e-6,
    'mi': 1609.344,
    'yd': 0.9144,
    'ft': 0.3048,
    'in': 0.0254,
    'nmi': 1852,
    'li (Chinese)': 500,
    'chi (Chinese)': 1 / 3,
    'cun (Chinese)': 1 / 30,
  },
  'Area': {
    'km²': 1e6,
    'ha': 1e4,
    'm²': 1,
    'dm²': 0.01,
    'cm²': 1e-4,
    'mu (Chinese)': 666.6666666667,
    'ac': 4046.8564224,
    'ft²': 0.09290304,
    'mi²': 2589988.110336,
  },
  'Volume': {
    'm³': 1000,
    'L': 1,
    'dL': 0.1,
    'mL': 0.001,
    'cm³': 0.001,
    'gal (US)': 3.785411784,
    'gal (UK)': 4.54609,
    'ft³': 28.316846592,
    'in³': 0.016387064,
  },
  'Mass': {
    't': 1000,
    'kg': 1,
    'g': 0.001,
    'mg': 1e-6,
    'jin (Chinese)': 0.5,
    'liang (Chinese)': 0.05,
    'lb': 0.45359237,
    'oz': 0.028349523125,
    'st': 6.35029318,
  },
  'Speed': {
    'm/s': 1,
    'km/h': 1 / 3.6,
    'mph': 0.44704,
    'ft/s': 0.3048,
    'kn': 0.5144444444,
    'Mach': 340.29,
  },
  'Time': {
    'ms': 0.001,
    's': 1,
    'min': 60,
    'h': 3600,
    'day': 86400,
    'week': 604800,
    'month (30d)': 2592000,
    'year (365d)': 31536000,
  },
  'Data storage': {
    bit: 0.125,
    B: 1,
    // SI decimal prefixes: kB = 10^3 B, MB = 10^6 B, and so on.
    kB: 1e3,
    MB: 1e6,
    GB: 1e9,
    TB: 1e12,
    PB: 1e15,
    // IEC binary prefixes: KiB = 2^10 B, MiB = 2^20 B, and so on.
    KiB: 2 ** 10,
    MiB: 2 ** 20,
    GiB: 2 ** 30,
    TiB: 2 ** 40,
    PiB: 2 ** 50,
  },
  'Power': {
    'W': 1,
    'kW': 1000,
    'MW': 1e6,
    'PS (metric hp)': 735.49875,
    'hp (imperial)': 745.6998715823,
    'cal/s': 4.184,
  },
  'Pressure': {
    Pa: 1,
    kPa: 1000,
    MPa: 1e6,
    bar: 1e5,
    atm: 101325,
    mmHg: 133.322387415,
    psi: 6896.551724137931,
  },
  'Angle': {
    '°': 1,
    'rad': 57.29577951308232,
    '′': 1 / 60,
    '″': 1 / 3600,
    'grad': 0.9,
    'turn': 360,
  },
  'Energy': {
    MJ: 1e6,
    kJ: 1000,
    J: 1,
    cal: 4.184,
    kcal: 4184,
    Wh: 3600,
    kWh: 3.6e6,
    BTU: 1055.05585262,
    eV: 1.602176634e-19,
  },
  'Force': {
    MN: 1e6,
    kN: 1000,
    N: 1,
    dyn: 1e-5,
    kgf: 9.80665,
    lbf: 4.4482216152605,
    ozf: 0.2780138509,
  },
  'Density': {
    'kg/m³': 1,
    'g/cm³': 1000,
    'kg/L': 1000,
    'g/mL': 1000,
    'g/m³': 0.001,
    'lb/ft³': 16.01846337,
    'lb/gal (US)': 119.8264273,
  },
};

export function unitsOf(category: Category): string[] {
  return category === 'Temperature' ? [...TEMP_UNITS] : Object.keys(FACTORS[category]);
}

export function toCelsius(value: number, unit: TemperatureUnit): number {
  if (unit === 'Fahrenheit') {
    return (value - 32) * (5 / 9);
  }
  if (unit === 'Kelvin') {
    return value - 273.15;
  }
  return value;
}

export function fromCelsius(value: number, unit: TemperatureUnit): number {
  if (unit === 'Fahrenheit') {
    return value * (9 / 5) + 32;
  }
  if (unit === 'Kelvin') {
    return value + 273.15;
  }
  return value;
}

export function convertRow(category: Category, value: number, fromUnit: string): Record<string, number> {
  if (!Number.isFinite(value)) {
    return {};
  }
  if (category === 'Temperature') {
    if (!TEMP_UNITS.includes(fromUnit as TemperatureUnit)) {
      throw new RangeError(['Unsupported Temperature unit:', fromUnit].join(' '));
    }
    const celsius = toCelsius(value, fromUnit as TemperatureUnit);
    return Object.fromEntries(TEMP_UNITS.map(unit => [unit, fromCelsius(celsius, unit)]));
  }
  const factors = FACTORS[category];
  if (!Object.prototype.hasOwnProperty.call(factors, fromUnit)) {
    throw new RangeError(['Unsupported', category, 'unit:', fromUnit].join(' '));
  }
  const sourceFactor = factors[fromUnit];
  // Convert each result directly from the source unit instead of materializing
  // the reference quantity. A finite source value can overflow in that
  // intermediate multiplication even when the requested result is representable.
  return Object.fromEntries(Object.entries(factors).map(([unit, factor]) => [
    unit,
    value * (sourceFactor / factor),
  ]));
}
