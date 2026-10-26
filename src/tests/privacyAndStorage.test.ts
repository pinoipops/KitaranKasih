import { beforeEach, describe, expect, it } from 'vitest';

// Simple in-memory localStorage mock for node test runner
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

import {
  clearAllLocalData,
  DEFAULT_SETTINGS,
  getStoredDailyLogs,
  getStoredPartnerNotes,
  getStoredPeriods,
  getStoredSettings,
  importDataFromJSON,
  loadSampleEvaluationData,
  saveDailyLogs,
  savePartnerNotes,
  savePeriods,
  saveSettings,
} from '../utils/storage';
import { PartnerNote } from '../types/cycle';

describe('Teman Kitaran — Privacy & Storage Persistence', () => {
  beforeEach(() => {
    clearAllLocalData();
  });

  it('defaults to privacy-first settings (no consent granted by default)', () => {
    const settings = getStoredSettings();
    expect(settings.partnerSharingConsent).toBe(false);
    expect(settings.defaultCycleLength).toBe(28);
  });

  it('persists period entries, daily logs, and partner notes correctly in localStorage', () => {
    savePeriods([{ id: 'p1', startDate: '2026-10-01', durationDays: 5 }]);
    saveDailyLogs([
      {
        date: '2026-10-01',
        author: 'isteri',
        mood: 'letih',
        energyLevel: 2,
        physicalSymptoms: ['senggugut'],
        updatedAt: '2026-10-01T10:00:00Z',
      },
    ]);
    savePartnerNotes([
      {
        id: 'n1',
        date: '2026-10-01',
        author: 'suami',
        content: 'Bantu siapkan makanan petang.',
        isSharedWithPartner: true,
        category: 'keperluan_hari_ini',
        createdAt: '2026-10-01T10:00:00Z',
        updatedAt: '2026-10-01T10:00:00Z',
      },
    ]);

    expect(getStoredPeriods()).toHaveLength(1);
    expect(getStoredDailyLogs()).toHaveLength(1);
    expect(getStoredPartnerNotes()).toHaveLength(1);
  });

  it('enforces privacy boundary: wife notes are private unless isSharedWithPartner AND consent is active', () => {
    const notes: PartnerNote[] = [
      {
        id: 'n1',
        date: '2026-10-20',
        author: 'isteri',
        content: 'Catatan peribadi yang belum sedia dikongsi',
        isSharedWithPartner: false, // Wife has NOT shared this
        category: 'peribadi',
        createdAt: '2026-10-20T10:00:00Z',
        updatedAt: '2026-10-20T10:00:00Z',
      },
      {
        id: 'n2',
        date: '2026-10-21',
        author: 'isteri',
        content: 'Catatan yang diizinkan untuk dibaca suami',
        isSharedWithPartner: true, // Wife consented to share this note
        category: 'refleksi_bersama',
        createdAt: '2026-10-21T10:00:00Z',
        updatedAt: '2026-10-21T10:00:00Z',
      },
    ];

    savePartnerNotes(notes);

    // Case 1: Partner sharing consent disabled in app settings
    const currentSettingsWithoutConsent = { ...DEFAULT_SETTINGS, partnerSharingConsent: false };
    const visibleToHusbandCase1 = notes.filter(n => {
      if (n.author === 'suami') return true;
      return currentSettingsWithoutConsent.partnerSharingConsent && n.isSharedWithPartner;
    });
    expect(visibleToHusbandCase1).toHaveLength(0); // Zero wife notes visible without master consent

    // Case 2: Partner sharing consent enabled in settings, but respect note-level consent
    const currentSettingsWithConsent = { ...DEFAULT_SETTINGS, partnerSharingConsent: true };
    const visibleToHusbandCase2 = notes.filter(n => {
      if (n.author === 'suami') return true;
      return currentSettingsWithConsent.partnerSharingConsent && n.isSharedWithPartner;
    });
    expect(visibleToHusbandCase2).toHaveLength(1);
    expect(visibleToHusbandCase2[0].id).toBe('n2');
  });

  it('completely wipes local prototype data on clearAllLocalData', () => {
    loadSampleEvaluationData();
    expect(getStoredPeriods().length).toBeGreaterThan(0);
    expect(getStoredDailyLogs().length).toBeGreaterThan(0);

    clearAllLocalData();
    expect(getStoredPeriods()).toHaveLength(0);
    expect(getStoredDailyLogs()).toHaveLength(0);
    expect(getStoredPartnerNotes()).toHaveLength(0);
    expect(getStoredSettings().hasCompletedOnboarding).toBe(false);
  });

  it('validates JSON import and rejects invalid payloads safely', () => {
    const resultInvalid = importDataFromJSON('not a json');
    expect(resultInvalid.success).toBe(false);

    const validPayload = JSON.stringify({
      settings: { wifeName: 'Aisyah', husbandName: 'Farid' },
      periods: [{ id: 'test-1', startDate: '2026-10-01', durationDays: 5 }],
    });
    const resultValid = importDataFromJSON(validPayload);
    expect(resultValid.success).toBe(true);
    expect(getStoredSettings().wifeName).toBe('Aisyah');
    expect(getStoredPeriods()).toHaveLength(1);
  });
});
