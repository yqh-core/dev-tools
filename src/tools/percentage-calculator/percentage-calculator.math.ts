/**
 * Stable arithmetic for percentage operations.
 *
 * The formulas are algebraically equivalent, but the operation order matters
 * for IEEE-754 numbers: an early multiply, divide or subtraction can overflow
 * or underflow even when the final percentage is representable.
 */
export function calculatePercentOf(percent: number, whole: number): number {
  // Keep the established operation order whenever the intermediate fraction
  // remains non-zero; only fall back when division by 100 underflows to zero.
  const fraction = percent / 100;
  return fraction === 0
    ? percent * (whole / 100)
    : fraction * whole;
}

export function calculatePartToWhole(part: number, whole: number): number {
  if (whole === 0) {
    return Number.NaN;
  }

  // Preserve the established ratio-first result for ordinary inputs.
  // If that ratio underflows to zero, scale the denominator before dividing.
  const ratio = part / whole;
  return ratio === 0
    ? part / (whole / 100)
    : ratio * 100;
}

export function calculatePercentageChange(previous: number, current: number): number {
  if (previous === 0) {
    return Number.NaN;
  }

  const difference = current - previous;
  // Keep the direct formula for ordinary inputs. If subtraction overflows,
  // calculate the equivalent relative ratio without forming current - previous.
  const relativeChange = Number.isFinite(difference)
    ? difference / previous
    : current / previous - 1;
  return relativeChange * 100;
}

export function calculatePercentageDifference(first: number, second: number): number | null {
  const averageMagnitude = (Math.abs(first) + Math.abs(second)) / 2;
  const difference = Math.abs(first - second);

  if (averageMagnitude > 0 && Number.isFinite(averageMagnitude) && Number.isFinite(difference)) {
    return difference / averageMagnitude * 100;
  }

  const scale = Math.max(Math.abs(first), Math.abs(second));
  if (scale === 0) {
    return null;
  }

  // Normalizing by the larger magnitude keeps both numerator and denominator
  // in a small finite range, including subnormal values and opposite extremes.
  const normalizedFirst = first / scale;
  const normalizedSecond = second / scale;
  const normalizedAverage = (Math.abs(normalizedFirst) + Math.abs(normalizedSecond)) / 2;
  return Math.abs(normalizedFirst - normalizedSecond) / normalizedAverage * 100;
}

export function calculatePercentageAdjustment(
  value: number,
  percentage: number,
): { increase: number; decrease: number } {
  // Match the existing primary UI formula and its established rounding.
  return {
    increase: value * (1 + percentage / 100),
    decrease: value * (1 - percentage / 100),
  };
}

/**
 * Batch mode historically used one shared delta. Preserve that ordinary-range
 * output, but fall back to direct final-value formulas if the delta product
 * overflows even though the requested increase/decrease results are finite.
 */
export function calculateBatchPercentageAdjustment(
  value: number,
  percentage: number,
): { increase: number; decrease: number } {
  const product = value * percentage;
  if (Number.isFinite(product)) {
    const delta = product / 100;
    return {
      increase: value + delta,
      decrease: value - delta,
    };
  }

  return calculatePercentageAdjustment(value, percentage);
}
