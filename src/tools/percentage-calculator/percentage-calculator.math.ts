/**
 * Stable arithmetic for percentage operations.
 *
 * The formulas are algebraically equivalent, but the operation order matters
 * for IEEE-754 numbers: an early multiply, divide or subtraction can overflow
 * or underflow even when the final percentage is representable.
 */
export function calculatePercentOf(percent: number, whole: number): number {
  // Divide the larger magnitude first so the intermediate product is bounded.
  return Math.abs(percent) >= Math.abs(whole)
    ? (percent / 100) * whole
    : percent * (whole / 100);
}

export function calculatePartToWhole(part: number, whole: number): number {
  if (whole === 0) {
    return Number.NaN;
  }

  // Scaling the denominator first avoids overflowing 100 * part. If the
  // denominator is so small that /100 underflows to zero, use the ratio first.
  const scaledWhole = whole / 100;
  return scaledWhole === 0
    ? (part / whole) * 100
    : part / scaledWhole;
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
  // Preserve the original operation order for ordinary finite products so
  // familiar results (for example 100 + 15%) do not gain a rounding artifact.
  // If the shared delta multiplication overflows, calculate each final value
  // directly: those results may still fit in the supported Number range.
  const product = value * percentage;
  if (Number.isFinite(product)) {
    const delta = product / 100;
    return {
      increase: value + delta,
      decrease: value - delta,
    };
  }

  return {
    increase: value * (1 + percentage / 100),
    decrease: value * (1 - percentage / 100),
  };
}
