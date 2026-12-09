import { describe, expect, it } from 'vitest';
import { addDays } from '../utils/dateUtils';
import { BACKUP_INTERVAL_DAYS, shouldShowBackupNudge } from '../utils/backup';
import { describeConfidence } from '../utils/confidence';
import { buildDailyReminderICS } from '../utils/reminderIcs';

const today = '2026-12-08';
const base = { recordCount: 10, isSampleData: false, lastBackupDate: null, snoozedUntil: null, today };

describe('backup nudge', () => {
  it('shows when there is data and no backup yet', () => {
    expect(shouldShowBackupNudge(base)).toBe(true);
  });

  it('stays quiet for an empty app and for sample data', () => {
    expect(shouldShowBackupNudge({ ...base, recordCount: 2 })).toBe(false);
    expect(shouldShowBackupNudge({ ...base, isSampleData: true })).toBe(false);
  });

  it('rests after a recent backup and returns after the interval', () => {
    const recent = addDays(today, -(BACKUP_INTERVAL_DAYS - 1));
    const old = addDays(today, -BACKUP_INTERVAL_DAYS);
    expect(shouldShowBackupNudge({ ...base, lastBackupDate: recent })).toBe(false);
    expect(shouldShowBackupNudge({ ...base, lastBackupDate: old })).toBe(true);
  });

  it('respects the snooze date', () => {
    expect(shouldShowBackupNudge({ ...base, snoozedUntil: addDays(today, 3) })).toBe(false);
    expect(shouldShowBackupNudge({ ...base, snoozedUntil: today })).toBe(true);
  });
});

describe('estimate confidence', () => {
  it('rises with completed cycles', () => {
    expect(describeConfidence(0)).toMatchObject({ label: 'Rendah', tone: 'low' });
    expect(describeConfidence(1)).toMatchObject({ label: 'Rendah', tone: 'low' });
    expect(describeConfidence(2)).toMatchObject({ label: 'Sederhana', tone: 'low' });
    expect(describeConfidence(3)).toMatchObject({ label: 'Baik', tone: 'good' });
    expect(describeConfidence(5).detail).toContain('5 kitaran');
  });
});

describe('daily reminder calendar file', () => {
  const ics = buildDailyReminderICS('2026-12-09', 8, new Date('2026-12-08T01:02:03Z'));

  it('is a valid daily-repeating event with CRLF line endings', () => {
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('RRULE:FREQ=DAILY');
    expect(ics).toContain('DTSTART:20261209T080000');
    expect(ics).toContain('DTSTAMP:20261208T010203Z');
    expect(ics).toContain('BEGIN:VALARM');
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
  });

  it('escapes commas and semicolons and keeps personal names out', () => {
    expect(ics).toContain('Dijangka sahaja\\, bukan nasihat perubatan.');
    expect(ics).not.toMatch(/Pasangan A|Pasangan B/);
  });

  it('clamps the hour into a valid range', () => {
    expect(buildDailyReminderICS('2026-12-09', 99)).toContain('T230000');
  });
});
