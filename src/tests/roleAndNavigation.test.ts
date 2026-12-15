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

import {
  allowedTabs,
  canLogDaily,
  getNavigation,
  isTabAllowed,
  resolveRole,
  getTabLabel,
} from '../utils/navigation';
import {
  clearAllLocalData,
  exportDataAsJSON,
  getStoredSettings,
  importDataFromJSON,
  loadSampleEvaluationData,
  saveSettings,
  withMigratedRole,
} from '../utils/storage';
import { DEFAULT_SETTINGS } from '../utils/storage';

describe('navigation by role', () => {
  it('treats a missing role as the wife (legacy data)', () => {
    expect(resolveRole(undefined)).toBe('isteri');
    expect(resolveRole('suami')).toBe('suami');
  });

  it('never lists the removed partner-notes tab', () => {
    for (const role of ['suami', 'isteri'] as const) {
      expect(allowedTabs(role)).not.toContain('pasangan' as never);
    }
  });

  it('every bottom-bar tab except Lagi is an allowed tab for that role', () => {
    for (const role of ['suami', 'isteri'] as const) {
      const nav = getNavigation(role);
      for (const tab of nav.primary.filter((t) => t !== 'lagi')) {
        expect(isTabAllowed(role, tab as never)).toBe(true);
      }
    }
  });

  it('blocks tabs that belong to the other role', () => {
    expect(isTabAllowed('suami', 'catat')).toBe(false);
    expect(isTabAllowed('suami', 'graf')).toBe(false);
    expect(isTabAllowed('isteri', 'panduan')).toBe(false);
    expect(isTabAllowed('suami', 'panduan')).toBe(true);
    expect(isTabAllowed('suami', 'situasi')).toBe(true);
    expect(isTabAllowed('isteri', 'situasi')).toBe(false);
    expect(isTabAllowed('suami', 'kalender')).toBe(true);
  });

  it('only the wife can log daily symptoms in this release', () => {
    expect(canLogDaily('isteri')).toBe(true);
    expect(canLogDaily(undefined)).toBe(true);
    expect(canLogDaily('suami')).toBe(false);
  });
});

describe('role in stored settings', () => {
  beforeEach(() => {
    clearAllLocalData();
  });

  it('a fresh install has no role, so onboarding asks for one', () => {
    expect(getStoredSettings().role).toBeUndefined();
  });

  it('legacy onboarded settings without a role become isteri', () => {
    const migrated = withMigratedRole({ ...DEFAULT_SETTINGS, hasCompletedOnboarding: true });
    expect(migrated.role).toBe('isteri');

    saveSettings({ ...DEFAULT_SETTINGS, hasCompletedOnboarding: true });
    expect(getStoredSettings().role).toBe('isteri');
  });

  it('an explicit role is kept', () => {
    saveSettings({ ...DEFAULT_SETTINGS, hasCompletedOnboarding: true, role: 'suami' });
    expect(getStoredSettings().role).toBe('suami');
  });

  it('sample data keeps the chosen role', () => {
    saveSettings({ ...DEFAULT_SETTINGS, hasCompletedOnboarding: true, role: 'suami' });
    expect(loadSampleEvaluationData().settings.role).toBe('suami');
  });

  it('round-trips the role through JSON export and import', () => {
    saveSettings({ ...DEFAULT_SETTINGS, hasCompletedOnboarding: true, role: 'suami' });
    const json = exportDataAsJSON();
    clearAllLocalData();
    const res = importDataFromJSON(json);
    expect(res.success).toBe(true);
    expect(getStoredSettings().role).toBe('suami');
  });

  it('ignores an invalid role in an imported file', () => {
    saveSettings({ ...DEFAULT_SETTINGS, hasCompletedOnboarding: true, role: 'isteri' });
    const data = JSON.parse(exportDataAsJSON());
    data.settings.role = 'admin';
    clearAllLocalData();
    expect(importDataFromJSON(JSON.stringify(data)).success).toBe(true);
    expect(getStoredSettings().role).toBe('isteri');
  });
});

describe('journey tab names', () => {
  it('names the husband tabs for the journey', () => {
    expect(getTabLabel('suami', 'hari-ini', 'Hari ini')).toBe('Perjalanan');
    expect(getTabLabel('suami', 'kalender', 'Kalendar')).toBe('Peta');
    expect(getTabLabel('suami', 'situasi', 'Situasi')).toBe('Catatan');
    expect(getTabLabel('suami', 'panduan', 'Panduan')).toBe('Bekal');
  });
  it('keeps the standard names for the wife and for legacy data', () => {
    expect(getTabLabel('isteri', 'hari-ini', 'Hari ini')).toBe('Hari ini');
    expect(getTabLabel(undefined, 'kalender', 'Kalendar')).toBe('Kalendar');
  });
});
