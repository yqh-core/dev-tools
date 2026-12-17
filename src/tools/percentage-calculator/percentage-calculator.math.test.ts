import { describe, expect, it } from 'vitest';
import {
  calculateBatchPartToWhole,
  calculateBatchPercentageAdjustment,
  calculatePartToWhole,
  calculatePercentOf,
  calculatePercentageAdjustment,
  calculatePercentageChange,
  calculatePercentageDifference,
} from './percentage-calculator.math';

describe('stable percentage arithmetic', () => {
  it('preserves ordinary results for the existing percentage operations', () => {
    expect(calculatePercentOf(15, 80)).toBe(12);
    expect(calculatePercentOf(123, 456)).toBe(560.88);
    expect(calculatePartToWhole(30, 120)).toBe(25);
    expect(calculatePartToWhole(123, 456)).toBe(26.973684210526315);
    expect(calculateBatchPartToWhole(123, 456)).toBe(26.973684210526315);
    expect(calculatePercentageChange(80, 92)).toBe(15);
    expect(calculatePercentageDifference(100, 150)).toBe(40);
    expect(calculatePercentageDifference(0, 0)).toBeNull();
  });

  it('avoids underflow in percent-of and part-to-whole calculations', () => {
    const tinyPercent = calculatePercentOf(1e-322, 1e5);
    expect(tinyPercent).toBeGreaterThan(0);
    expect(tinyPercent).toBeLessThan(1e-318);
    expect(calculatePartToWhole(1e-322, 50)).toBe(2e-322);
    expect(Number.isNaN(calculatePartToWhole(1, 0))).toBe(true);
  });

  it('avoids overflow in percentage change and symmetric difference', () => {
    expect(calculatePercentageChange(1e308, -1e308)).toBe(-200);
    expect(calculatePercentageDifference(1.7e308, -1.7e308)).toBe(200);
    expect(calculatePercentageDifference(5e-324, 0)).toBe(200);
  });

  it('preserves the primary UI adjustment formula and the batch adjustment output', () => {
    expect(calculatePercentageAdjustment(80, 15)).toEqual({ increase: 92, decrease: 68 });
    expect(calculateBatchPercentageAdjustment(100, 15)).toEqual({ increase: 115, decrease: 85 });
    expect(calculateBatchPercentageAdjustment(1e155, 1e155)).toEqual({
      increase: 1e308,
      decrease: -1e308,
    });
  });
});
