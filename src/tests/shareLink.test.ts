import { describe, expect, it } from 'vitest';
import { PartnerNote, PeriodEntry, UserSettings } from '../types/cycle';
import { DEFAULT_SETTINGS } from '../utils/storage';
import {
  buildShareUrl,
  buildSnapshot,
  encodeSnapshot,
  parseShareHash,
  snapshotToData,
} from '../utils/shareLink';
import { pickForDay } from '../utils/dailyPick';

const settings: UserSettings = { ...DEFAULT_SETTINGS, wifeName: 'Aisyah', husbandName: 'Hafiz', partnerSharingConsent: true };
const periods: PeriodEntry[] = [
  { id: 'a', startDate: '2026-10-01', durationDays: 5 },
  { id: 'b', startDate: '2026-11-01' },
];
const note = (over: Partial<PartnerNote>): PartnerNote => ({
  id: 'n',
  date: '2026-12-07',
  author: 'isteri',
  content: 'Tolong basuh pinggan',
  isSharedWithPartner: true,
  category: 'keperluan_hari_ini',
  createdAt: '2026-12-07',
  updatedAt: '2026-12-07',
  ...over,
});

describe('share link', () => {
  it('round-trips the snapshot through a URL hash', () => {
    const snap = buildSnapshot(settings, periods, [note({})], '2026-12-08');
    const url = buildShareUrl('https://example.com/app?x=1#old', snap);
    expect(url.startsWith('https://example.com/app?x=1#kongsi=')).toBe(true);

    const back = parseShareHash(new URL(url).hash);
    expect(back).toEqual(snap);

    const data = snapshotToData(back!);
    expect(data.settings.wifeName).toBe('Aisyah');
    expect(data.periods.map((p) => p.startDate)).toEqual(['2026-10-01', '2026-11-01']);
    expect(data.notes[0].content).toBe('Tolong basuh pinggan');
  });

  it('includes only notes she shared, and none without consent', () => {
    const notes = [
      note({ id: '1' }),
      note({ id: '2', isSharedWithPartner: false, content: 'rahsia' }),
      note({ id: '3', author: 'suami', content: 'dari suami' }),
    ];
    const withConsent = buildSnapshot(settings, periods, notes, '2026-12-08');
    expect(withConsent.n).toHaveLength(1);
    expect(JSON.stringify(withConsent)).not.toContain('rahsia');

    const noConsent = buildSnapshot({ ...settings, partnerSharingConsent: false }, periods, notes, '2026-12-08');
    expect(noConsent.n).toHaveLength(0);
  });

  it('rejects garbage, wrong versions and bad dates', () => {
    expect(parseShareHash('')).toBeNull();
    expect(parseShareHash('#other=1')).toBeNull();
    expect(parseShareHash('#kongsi=%%%')).toBeNull();
    expect(parseShareHash('#kongsi=e30')).toBeNull(); // {}
    const snap = buildSnapshot(settings, periods, [], '2026-12-08');
    const bad = encodeSnapshot({ ...snap, p: [['2026-13-45']] });
    expect(parseShareHash(`#kongsi=${bad}`)).toBeNull();
  });

  it('clamps out-of-range numbers and long names', () => {
    const snap = buildSnapshot(settings, periods, [], '2026-12-08');
    const wild = encodeSnapshot({ ...snap, cl: 9999, pd: -4, ll: 0, w: 'x'.repeat(500) });
    const parsed = parseShareHash(`#kongsi=${wild}`)!;
    expect(parsed.cl).toBe(60);
    expect(parsed.pd).toBe(1);
    expect(parsed.ll).toBe(7);
    expect(parsed.w).toHaveLength(60);
  });
});

describe('daily pick', () => {
  it('is stable within a day and covers the list across days', () => {
    const items = ['a', 'b', 'c', 'd'];
    expect(pickForDay(items, '2026-12-08')).toBe(pickForDay(items, '2026-12-08'));
    const seen = new Set(['2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11'].map((d) => pickForDay(items, d)));
    expect(seen.size).toBe(4);
    expect(pickForDay([], '2026-12-08')).toBeUndefined();
  });
});
