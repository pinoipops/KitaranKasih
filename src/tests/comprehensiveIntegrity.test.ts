import { describe, expect, it } from 'vitest';
import {
  calculateCycleHistory,
  calculateCycleStatus,
  getDayClassification,
} from '../utils/cycleCalculator';
import {
  addDays,
  diffDays,
  formatMalayDate,
  formatShortMalayDate,
  getDaysInMonth,
  isLeapYear,
  isValidISODate,
} from '../utils/dateUtils';
import { DEFAULT_SETTINGS } from '../utils/storage';
import { PeriodEntry, UserSettings } from '../types/cycle';

describe('Comprehensive Verification — Month Transitions & Date Boundaries', () => {
  it('correctly handles month end and leap day for February 2024 vs 2026', () => {
    expect(getDaysInMonth(2024, 1)).toBe(29); // Feb 2024 (Leap year)
    expect(getDaysInMonth(2026, 1)).toBe(28); // Feb 2026 (Common year)
    expect(getDaysInMonth(2026, 0)).toBe(31); // Jan 2026
    expect(getDaysInMonth(2026, 3)).toBe(30); // Apr 2026

    // Transitions across leap day
    expect(addDays('2024-02-28', 1)).toBe('2024-02-29');
    expect(addDays('2024-02-29', 1)).toBe('2024-03-01');

    // Transitions across common year end of Feb
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01');

    // Year boundary transition
    expect(addDays('2025-12-31', 1)).toBe('2026-01-01');
    expect(diffDays('2026-01-01', '2025-12-31')).toBe(1);
  });

  it('rejects invalid, malformed, or out-of-range date inputs safely', () => {
    expect(isValidISODate('')).toBe(false);
    expect(isValidISODate('2026-02-30')).toBe(false);
    expect(isValidISODate('2026-11-31')).toBe(false); // Nov only has 30 days
    expect(isValidISODate('random-text')).toBe(false);
    expect(isValidISODate('2026/05/12')).toBe(false); // Must be hyphenated ISO
  });

  it('formats Malay date representations cleanly', () => {
    expect(formatShortMalayDate('2026-10-26')).toBe('26 Okt');
    expect(formatMalayDate('2026-10-26')).toBe('26 Oktober 2026');
    expect(formatMalayDate('')).toBe('');
  });
});

describe('Comprehensive Verification — Cycle Lengths & Variations', () => {
  it('handles very short cycles (e.g. 21 days) and long cycles (e.g. 40 days)', () => {
    const shortSettings: UserSettings = {
      ...DEFAULT_SETTINGS,
      defaultCycleLength: 21,
      estimatedLutealLength: 10,
    };

    const longSettings: UserSettings = {
      ...DEFAULT_SETTINGS,
      defaultCycleLength: 40,
      estimatedLutealLength: 14,
    };

    const period: PeriodEntry[] = [
      { id: 'p1', startDate: '2026-10-01', durationDays: 4 },
    ];

    const shortStatus = calculateCycleStatus(period, shortSettings, '2026-10-01');
    expect(shortStatus.estimatedNextPeriodStart).toBe('2026-10-22'); // 10-01 + 21 days

    const longStatus = calculateCycleStatus(period, longSettings, '2026-10-01');
    expect(longStatus.estimatedNextPeriodStart).toBe('2026-11-10'); // 10-01 + 40 days
  });

  it('handles empty historical records without exceptions or NaN values', () => {
    const summary = calculateCycleHistory([], 5);
    expect(summary.totalRecordedCycles).toBe(0);
    expect(summary.canShowAverage).toBe(false);
    expect(summary.averageCycleLength).toBeNull();
    expect(summary.shortestCycle).toBeNull();
    expect(summary.longestCycle).toBeNull();
    expect(summary.averagePeriodDuration).toBeNull();

    const status = calculateCycleStatus([], DEFAULT_SETTINGS, '2026-10-26');
    expect(status.currentDayInCycle).toBeNull();
    expect(status.currentPhase).toBeNull();
    expect(status.daysUntilNextPeriod).toBeNull();
    expect(status.isEstimateUncertain).toBe(true);
  });
});

describe('Comprehensive Verification — Graph & Data Integrity', () => {
  it('updates cycle calculations accurately when a period entry is modified or deleted', () => {
    let periods: PeriodEntry[] = [
      { id: 'p1', startDate: '2026-08-01', durationDays: 5 },
      { id: 'p2', startDate: '2026-08-29', durationDays: 5 }, // 28d
      { id: 'p3', startDate: '2026-09-26', durationDays: 5 }, // 28d
      { id: 'p4', startDate: '2026-10-24', durationDays: 5 }, // 28d
    ];

    let summary = calculateCycleHistory(periods, 5);
    expect(summary.canShowAverage).toBe(true);
    expect(summary.cycles).toHaveLength(3);
    expect(summary.averageCycleLength).toBe(28);

    // Editing p4 from 10-24 to 10-26 (cycle 3 becomes 30 days)
    periods = periods.map(p => p.id === 'p4' ? { ...p, startDate: '2026-10-26' } : p);
    summary = calculateCycleHistory(periods, 5);
    expect(summary.cycles[2].cycleLength).toBe(30);
    expect(summary.averageCycleLength).toBe(29); // round((28+28+30)/3) = 29

    // Deleting p4: now only 2 completed cycles remain, 3-cycle average MUST be suppressed!
    periods = periods.filter(p => p.id !== 'p4');
    summary = calculateCycleHistory(periods, 5);
    expect(summary.canShowAverage).toBe(false);
    expect(summary.averageCycleLength).toBeNull();
    expect(summary.cycles).toHaveLength(2);
  });
});
