import { describe, expect, it } from 'vitest';
import {
  calculateCycleHistory,
  calculateCycleStatus,
  getDayClassification,
  PHASE_CONFIG,
} from '../utils/cycleCalculator';
import { addDays, diffDays, isLeapYear, isValidISODate } from '../utils/dateUtils';
import { DEFAULT_SETTINGS } from '../utils/storage';
import { PeriodEntry } from '../types/cycle';

describe('Teman Kitaran — Date Utils & Leap Year', () => {
  it('correctly identifies leap years', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2026)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);
  });

  it('calculates calendar difference accurately across month boundaries', () => {
    expect(diffDays('2026-03-01', '2026-02-28')).toBe(1);
    expect(diffDays('2026-01-01', '2025-12-31')).toBe(1);
    expect(diffDays('2026-10-26', '2026-10-26')).toBe(0);
    expect(diffDays('2026-10-20', '2026-10-26')).toBe(-6);
  });

  it('validates ISO dates properly', () => {
    expect(isValidISODate('2026-02-28')).toBe(true);
    expect(isValidISODate('2026-02-29')).toBe(false); // Non-leap year
    expect(isValidISODate('2024-02-29')).toBe(true);  // Leap year
    expect(isValidISODate('invalid-date')).toBe(false);
    expect(isValidISODate('2026-13-01')).toBe(false);
  });
});

describe('Teman Kitaran — Cycle Calculations & Rules', () => {
  it('returns empty/uncertain state when no period records exist', () => {
    const status = calculateCycleStatus([], DEFAULT_SETTINGS, '2026-10-26');
    expect(status.currentDayInCycle).toBeNull();
    expect(status.currentPhase).toBeNull();
    expect(status.isEstimateUncertain).toBe(true);
    expect(status.recordedCycleCount).toBe(0);
  });

  it('accurately calculates day of cycle and phase for a recorded period', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-20', durationDays: 5 },
    ];
    // On day 1 (2026-10-20)
    const day1 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-20');
    expect(day1.currentDayInCycle).toBe(1);
    expect(day1.currentPhase).toBe('haid');

    // On day 5 (2026-10-24)
    const day5 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-24');
    expect(day5.currentDayInCycle).toBe(5);
    expect(day5.currentPhase).toBe('haid');

    // On day 8 (2026-10-27) - Follicular
    const day8 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-27');
    expect(day8.currentDayInCycle).toBe(8);
    expect(day8.currentPhase).toBe('folikular');

    // On day 14 (2026-11-02) - Estimated Ovulation (14 days before 28-day cycle)
    const day14 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-02');
    expect(day14.currentDayInCycle).toBe(14);
    expect(day14.currentPhase).toBe('ovulasi_anggaran');

    // On day 22 (2026-11-10) - Luteal
    const day22 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-10');
    expect(day22.currentDayInCycle).toBe(22);
    expect(day22.currentPhase).toBe('luteal');
  });

  it('STRICT REQUIREMENT: Does NOT present 3-cycle average unless at least 3 valid cycles exist', () => {
    // 1 recorded period = 0 completed cycles
    const summary1 = calculateCycleHistory([
      { id: '1', startDate: '2026-08-01' },
    ]);
    expect(summary1.canShowAverage).toBe(false);
    expect(summary1.averageCycleLength).toBeNull();

    // 2 recorded periods = 1 completed cycle
    const summary2 = calculateCycleHistory([
      { id: '1', startDate: '2026-08-01' },
      { id: '2', startDate: '2026-08-29' }, // 28 days
    ]);
    expect(summary2.canShowAverage).toBe(false);
    expect(summary2.averageCycleLength).toBeNull();
    expect(summary2.cycles.length).toBe(1);

    // 3 recorded periods = 2 completed cycles (still less than 3 complete intervals)
    const summary3 = calculateCycleHistory([
      { id: '1', startDate: '2026-07-01' },
      { id: '2', startDate: '2026-07-29' }, // 28 days
      { id: '3', startDate: '2026-08-27' }, // 29 days
    ]);
    expect(summary3.canShowAverage).toBe(false);
    expect(summary3.averageCycleLength).toBeNull();
    expect(summary3.cycles.length).toBe(2);

    // 4 recorded periods = 3 completed cycles! Now can show 3-cycle average!
    const summary4 = calculateCycleHistory([
      { id: '1', startDate: '2026-07-01' },
      { id: '2', startDate: '2026-07-29' }, // 28 days
      { id: '3', startDate: '2026-08-27' }, // 29 days
      { id: '4', startDate: '2026-09-24' }, // 28 days
    ]);
    expect(summary4.canShowAverage).toBe(true);
    expect(summary4.averageCycleLength).toBe(28); // round((28+29+28)/3) = 28
    expect(summary4.cycles.length).toBe(3);
  });

  it('correctly distinguishes recorded period vs estimated future period on calendar', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5, isEstimated: false },
    ];

    // Day 2026-10-02 is inside recorded period
    const recDay = getDayClassification('2026-10-02', entries, DEFAULT_SETTINGS);
    expect(recDay.isRecordedPeriod).toBe(true);
    expect(recDay.isEstimatedPeriod).toBe(false);

    // Day 2026-10-29 is estimated next period (10-01 + 28 days)
    const estDay = getDayClassification('2026-10-29', entries, DEFAULT_SETTINGS);
    expect(estDay.isRecordedPeriod).toBe(false);
    expect(estDay.isEstimatedPeriod).toBe(true);

    // Day 2026-10-15 is estimated follicular/ovulation, not period
    const midDay = getDayClassification('2026-10-15', entries, DEFAULT_SETTINGS);
    expect(midDay.isRecordedPeriod).toBe(false);
    expect(midDay.isEstimatedPeriod).toBe(false);
    expect(midDay.estimatedPhase).toBe('ovulasi_anggaran');
  });

  it('supports custom user-configured cycle lengths (e.g. 35 days vs 24 days)', () => {
    const customSettings = {
      ...DEFAULT_SETTINGS,
      defaultCycleLength: 35,
      estimatedLutealLength: 14,
    };
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
    ];
    const status = calculateCycleStatus(entries, customSettings, '2026-10-15');
    // On day 15 of 35-day cycle: still follicular (ovulation is day 35 - 14 = 21)
    expect(status.currentDayInCycle).toBe(15);
    expect(status.currentPhase).toBe('folikular');
    expect(status.estimatedNextPeriodStart).toBe('2026-11-05');
  });
});
