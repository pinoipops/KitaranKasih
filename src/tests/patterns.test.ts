import { describe, expect, it } from 'vitest';
import { analyzePatterns, describePattern, getUpcomingReminder } from '../utils/patterns';
import type { CalculatedCycleStatus, CyclePhase, HusbandNote, SituationTag } from '../types/cycle';

const note = (
  i: number,
  date: string,
  phase: CyclePhase | null,
  tags: SituationTag[]
): HusbandNote => ({
  id: 'n' + i,
  date,
  text: 'x',
  tags,
  cycleDay: 3,
  phase,
  createdAt: date + 'T10:00:00.000Z',
});

const status = (d: number | null, uncertain = false): CalculatedCycleStatus => ({
  currentDayInCycle: 25,
  currentPhase: 'luteal',
  phaseDetails: null,
  daysUntilNextPeriod: d,
  estimatedNextPeriodStart: null,
  lastPeriodStart: null,
  isEstimateUncertain: uncertain,
  recordedCycleCount: 3,
});

const lutealScolding = [
  note(1, '2026-09-24', 'luteal', ['ditegur']),
  note(2, '2026-10-22', 'luteal', ['ditegur', 'kerja_rumah']),
  note(3, '2026-11-19', 'luteal', ['ditegur']),
];

describe('analyzePatterns', () => {
  it('finds nothing for no notes', () => {
    expect(analyzePatterns([])).toEqual([]);
  });

  it('does not call two notes a pattern', () => {
    const p = analyzePatterns(lutealScolding.slice(0, 2)).find((x) => x.tag === 'ditegur');
    expect(p?.total).toBe(2);
    expect(p?.isPattern).toBe(false);
  });

  it('calls three notes on different days in one phase a pattern', () => {
    const p = analyzePatterns(lutealScolding).find((x) => x.tag === 'ditegur');
    expect(p?.isPattern).toBe(true);
    expect(p?.dominantPhase).toBe('luteal');
    expect(describePattern(p!)).toContain('3 kali');
  });

  it('does not call notes on the same day a pattern', () => {
    const same = [1, 2, 3].map((i) => note(i, '2026-10-22', 'luteal', ['ditegur']));
    expect(analyzePatterns(same)[0].isPattern).toBe(false);
  });

  it('does not call evenly spread notes a pattern', () => {
    const spread = [
      note(1, '2026-09-01', 'haid', ['kata_kata']),
      note(2, '2026-09-10', 'folikular', ['kata_kata']),
      note(3, '2026-09-20', 'luteal', ['kata_kata']),
    ];
    expect(analyzePatterns(spread)[0].isPattern).toBe(false);
  });

  it('does not call three notes inside one cycle a pattern', () => {
    const oneCycle = [
      note(1, '2026-10-24', 'luteal', ['ditegur']),
      note(2, '2026-10-25', 'luteal', ['ditegur']),
      note(3, '2026-10-26', 'luteal', ['ditegur']),
    ];
    const p = analyzePatterns(oneCycle)[0];
    expect(p.spanDays).toBe(2);
    expect(p.isPattern).toBe(false);
  });

  it('ignores notes without a phase when judging dominance', () => {
    const noPhase = [1, 2, 3].map((i) => note(i, `2026-10-0${i}`, null, ['senyap']));
    expect(analyzePatterns(noPhase)[0].isPattern).toBe(false);
  });
});

describe('getUpcomingReminder', () => {
  it('is off when the setting is off', () => {
    expect(getUpcomingReminder(status(1), lutealScolding, false)).toBeNull();
  });

  it('only appears within two days of the expected period', () => {
    expect(getUpcomingReminder(status(5), [], true)).toBeNull();
    expect(getUpcomingReminder(status(3), [], true)).toBeNull();
    expect(getUpcomingReminder(status(2), [], true)?.title).toBe('Haid dijangka dalam 2 hari');
    expect(getUpcomingReminder(status(1), [], true)?.title).toBe('Haid dijangka esok');
    expect(getUpcomingReminder(status(0), [], true)?.title).toBe('Haid dijangka hari ini');
  });

  it('is silent when the period is overdue or unknown', () => {
    expect(getUpcomingReminder(status(-1), [], true)).toBeNull();
    expect(getUpcomingReminder(status(null), [], true)).toBeNull();
  });

  it('gives generic advice without history and tailored hints with a pattern', () => {
    expect(getUpcomingReminder(status(1), [], true)?.hints).toEqual([]);
    const r = getUpcomingReminder(status(1), lutealScolding, true);
    expect(r?.hints.length).toBeGreaterThan(0);
  });

  it('warns when the date is only an estimate', () => {
    expect(getUpcomingReminder(status(1, true), [], true)?.caveat).not.toBeNull();
    expect(getUpcomingReminder(status(1, false), [], true)?.caveat).toBeNull();
  });
});
