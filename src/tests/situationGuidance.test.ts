import { beforeEach, describe, expect, it } from 'vitest';

class LocalStorageMock {
  private store: Record<string, string> = {};
  getItem(key: string) { return this.store[key] || null; }
  setItem(key: string, value: string) { this.store[key] = String(value); }
  removeItem(key: string) { delete this.store[key]; }
  clear() { this.store = {}; }
}

if (typeof globalThis.localStorage === 'undefined') {
  (globalThis as unknown as { localStorage: LocalStorageMock }).localStorage = new LocalStorageMock();
}

import { detectSafetyNotice, resolveGuidance, suggestTags } from '../content/situationGuidance';
import {
  clearAllLocalData,
  exportDataAsJSON,
  getStoredHusbandNotes,
  importDataFromJSON,
  saveHusbandNotes,
} from '../utils/storage';
import type { HusbandNote } from '../types/cycle';

const EXAMPLE =
  'haid hari ke 3, mood dia masih belum ok. Kena leteran pulak td pasal lambat bersihkan tandas kucing.';

describe('suggestTags', () => {
  it('suggests chores and scolding for the example from the product brief', () => {
    const tags = suggestTags(EXAMPLE);
    expect(tags).toContain('kerja_rumah');
    expect(tags).toContain('ditegur');
  });

  it('returns nothing for unrelated text', () => {
    expect(suggestTags('hari ini cuaca baik')).toEqual([]);
  });
});

describe('detectSafetyNotice', () => {
  it('is quiet for the ordinary example', () => {
    expect(detectSafetyNotice(EXAMPLE)).toBeNull();
  });

  it('flags violence wording as a safety matter', () => {
    expect(detectSafetyNotice('saya hampir tampar dia tadi')?.level).toBe('keselamatan');
  });

  it('flags self-harm wording and lists emergency contacts', () => {
    const n = detectSafetyNotice('dia cakap nak mati');
    expect(n?.level).toBe('kesihatan_mental');
    expect(n?.contacts).toContain('Kecemasan: 999');
  });

  it('prefers the mental-health notice when both appear', () => {
    expect(detectSafetyNotice('dia tampar meja lepas tu cakap bunuh diri')?.level).toBe('kesihatan_mental');
  });
});

describe('resolveGuidance', () => {
  it('mentions the cycle day and phase', () => {
    const g = resolveGuidance({ phase: 'haid', cycleDay: 3, tags: ['kerja_rumah', 'ditegur'] });
    expect(g.contextLine).toContain('Hari ke-3');
    expect(g.steps.length).toBeGreaterThan(0);
    expect(g.phrases.length).toBeGreaterThan(0);
    expect(g.prevent.length).toBeGreaterThan(0);
  });

  it('falls back to general guidance without phase or tags', () => {
    const g = resolveGuidance({ phase: null, cycleDay: null, tags: [] });
    expect(g.phaseNote).toBeNull();
    expect(g.steps.length).toBeGreaterThan(0);
    expect(g.phrases).toEqual([]);
  });

  it('never tells the husband to dismiss a complaint because of the phase', () => {
    for (const phase of ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'] as const) {
      const g = resolveGuidance({ phase, cycleDay: 5, tags: ['ditegur'] });
      const all = [g.patience, ...g.steps, ...g.phrases].join(' ').toLowerCase();
      expect(all.includes('abaikan')).toBe(false);
      expect(all.includes('tangguhkan teguran')).toBe(false);
    }
  });

  it('removes duplicates and caps lists', () => {
    const g = resolveGuidance({
      phase: 'luteal',
      cycleDay: 24,
      tags: ['kerja_rumah', 'ditegur', 'kata_kata', 'masa_bersama', 'letih_sakit', 'senyap'],
    });
    expect(new Set(g.steps).size).toBe(g.steps.length);
    expect(g.steps.length).toBeLessThanOrEqual(5);
    expect(g.phrases.length).toBeLessThanOrEqual(5);
  });
});

describe('husband notes storage', () => {
  beforeEach(() => {
    clearAllLocalData();
  });

  const note: HusbandNote = {
    id: 'hn-1',
    date: '2026-11-23',
    text: EXAMPLE,
    tags: ['kerja_rumah', 'ditegur'],
    cycleDay: 3,
    phase: 'haid',
    createdAt: '2026-11-23T10:00:00.000Z',
  };

  it('persists and clears', () => {
    saveHusbandNotes([note]);
    expect(getStoredHusbandNotes()).toEqual([note]);
    clearAllLocalData();
    expect(getStoredHusbandNotes()).toEqual([]);
  });

  it('survives export and import', () => {
    saveHusbandNotes([note]);
    const json = exportDataAsJSON();
    clearAllLocalData();
    expect(importDataFromJSON(json).success).toBe(true);
    expect(getStoredHusbandNotes()).toEqual([note]);
  });

  it('rejects a malformed husbandNotes block and drops unknown tags', () => {
    expect(importDataFromJSON(JSON.stringify({ husbandNotes: 'x' })).success).toBe(false);
    const bad = { ...note, tags: ['kerja_rumah', 'sesuka_hati'] };
    expect(importDataFromJSON(JSON.stringify({ husbandNotes: [bad] })).success).toBe(true);
    expect(getStoredHusbandNotes()[0].tags).toEqual(['kerja_rumah']);
  });
});

describe('safety detection refinements', () => {
  it('does not treat cooking as violence', () => {
    expect(detectSafetyNotice('Tolong tumbuk sambal belacan untuk makan malam')).toBeNull();
  });
  it('still flags real violence and extra words', () => {
    expect(detectSafetyNotice('dia kata saya tumbuk dia')?.level).toBe('keselamatan');
    expect(detectSafetyNotice('saya sepak pintu dan halau dia')?.level).toBe('keselamatan');
  });
  it('flags English and slang self-harm wording', () => {
    expect(detectSafetyNotice('dia cakap suicide')?.level).toBe('kesihatan_mental');
    expect(detectSafetyNotice('dia ugut nak telan ubat')?.level).toBe('kesihatan_mental');
  });
  it('does not match inside longer words', () => {
    expect(detectSafetyNotice('pukulan angin kuat malam tadi')).toBeNull();
  });
  it('lists Talian HEAL for mental-health notices', () => {
    expect(detectSafetyNotice('nak mati')?.contacts.join(' ')).toContain('15555');
  });
});
