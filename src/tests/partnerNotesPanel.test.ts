import { describe, it, expect } from 'vitest';
import { getVisiblePartnerNotes } from '../utils/partnerNotes';
import type { PartnerNote } from '../types/cycle';

const note = (id: string, createdAt: string, shared: boolean): PartnerNote => ({
  id,
  date: '2026-12-01',
  author: 'suami',
  content: id,
  isSharedWithPartner: shared,
  category: 'penghargaan',
  createdAt,
  updatedAt: createdAt,
});

describe('getVisiblePartnerNotes', () => {
  const notes = [
    note('a', '2026-12-01T10:00:00Z', true),
    note('b', '2026-12-03T10:00:00Z', true),
    note('c', '2026-12-05T10:00:00Z', false),
    note('d', '2026-12-04T10:00:00Z', true),
  ];

  it('returns nothing when sharing consent is off', () => {
    expect(getVisiblePartnerNotes(notes, false, 2)).toEqual([]);
  });

  it('never returns notes that are not shared', () => {
    const ids = getVisiblePartnerNotes(notes, true, 10).map((n) => n.id);
    expect(ids).not.toContain('c');
  });

  it('returns the newest shared notes first, limited', () => {
    const ids = getVisiblePartnerNotes(notes, true, 2).map((n) => n.id);
    expect(ids).toEqual(['d', 'b']);
  });

  it('handles an empty list', () => {
    expect(getVisiblePartnerNotes([], true, 2)).toEqual([]);
  });

  it('does not mutate the input', () => {
    const copy = [...notes];
    getVisiblePartnerNotes(notes, true, 2);
    expect(notes).toEqual(copy);
  });
});
