import { PartnerNote, PeriodEntry, UserSettings } from '../types/cycle';
import { isValidISODate } from './dateUtils';

/**
 * A read-only copy of what the wife chooses to share, packed into the part of a
 * link after "#". Browsers never send that part to a server, so no backend is
 * needed and nothing is stored online. The daily log is never included.
 */
export interface ShareSnapshot {
  v: 1;
  /** Created on (ISO date). */
  c: string;
  w: string;
  h: string;
  cl: number;
  pd: number;
  ll: number;
  /** Periods: [startDate, durationDays?] */
  p: Array<[string, number?]>;
  /** Shared notes: [date, category, content] */
  n: Array<[string, PartnerNote['category'], string]>;
}

const HASH_KEY = 'kongsi=';
const MAX_PERIODS = 60;
const MAX_NOTES = 20;
const CATEGORIES: ReadonlyArray<PartnerNote['category']> = [
  'penghargaan',
  'keperluan_hari_ini',
  'refleksi_bersama',
  'peribadi',
];

const toBase64Url = (bytes: Uint8Array): string => {
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromBase64Url = (text: string): Uint8Array => {
  const b64 = text.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
};

export function buildSnapshot(
  settings: UserSettings,
  periods: PeriodEntry[],
  notes: PartnerNote[],
  today: string
): ShareSnapshot {
  const sortedPeriods = [...periods]
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(-MAX_PERIODS);
  const sharedNotes = settings.partnerSharingConsent
    ? notes
        .filter((n) => n.author === 'isteri' && n.isSharedWithPartner)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, MAX_NOTES)
    : [];

  return {
    v: 1,
    c: today,
    w: settings.wifeName,
    h: settings.husbandName,
    cl: settings.defaultCycleLength,
    pd: settings.defaultPeriodDuration,
    ll: settings.estimatedLutealLength,
    p: sortedPeriods.map((p) => (p.durationDays ? [p.startDate, p.durationDays] : [p.startDate])),
    n: sharedNotes.map((n) => [n.date, n.category, n.content.slice(0, 500)]),
  };
}

export function encodeSnapshot(snapshot: ShareSnapshot): string {
  return toBase64Url(new TextEncoder().encode(JSON.stringify(snapshot)));
}

export function buildShareUrl(baseUrl: string, snapshot: ShareSnapshot): string {
  return `${baseUrl.split('#')[0]}#${HASH_KEY}${encodeSnapshot(snapshot)}`;
}

const clamp = (val: unknown, min: number, max: number, fallback: number): number => {
  const n = Number(val);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
};

const cleanName = (val: unknown, fallback: string): string =>
  typeof val === 'string' && val.trim() ? val.trim().slice(0, 60) : fallback;

/** Reads a share link's "#..." part. Returns null for anything that is not a valid, safe snapshot. */
export function parseShareHash(hash: string): ShareSnapshot | null {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!raw.startsWith(HASH_KEY)) return null;
  try {
    const data: unknown = JSON.parse(new TextDecoder().decode(fromBase64Url(raw.slice(HASH_KEY.length))));
    if (!data || typeof data !== 'object' || (data as { v?: unknown }).v !== 1) return null;
    const d = data as Record<string, unknown>;
    if (typeof d.c !== 'string' || !isValidISODate(d.c) || !Array.isArray(d.p) || !Array.isArray(d.n)) {
      return null;
    }

    const p: ShareSnapshot['p'] = [];
    for (const item of d.p.slice(0, MAX_PERIODS)) {
      if (!Array.isArray(item) || typeof item[0] !== 'string' || !isValidISODate(item[0])) return null;
      p.push(item[1] === undefined ? [item[0]] : [item[0], clamp(item[1], 1, 20, 5)]);
    }

    const n: ShareSnapshot['n'] = [];
    for (const item of d.n.slice(0, MAX_NOTES)) {
      if (
        !Array.isArray(item) ||
        typeof item[0] !== 'string' ||
        !isValidISODate(item[0]) ||
        !CATEGORIES.includes(item[1]) ||
        typeof item[2] !== 'string'
      ) {
        return null;
      }
      n.push([item[0], item[1], item[2].slice(0, 500)]);
    }

    return {
      v: 1,
      c: d.c,
      w: cleanName(d.w, 'Pasangan A'),
      h: cleanName(d.h, 'Pasangan B'),
      cl: clamp(d.cl, 18, 60, 28),
      pd: clamp(d.pd, 1, 15, 5),
      ll: clamp(d.ll, 7, 21, 14),
      p,
      n,
    };
  } catch {
    return null;
  }
}

/** Rebuilds app types from a snapshot, so the normal cycle engine can read it. */
export function snapshotToData(s: ShareSnapshot): {
  settings: UserSettings;
  periods: PeriodEntry[];
  notes: PartnerNote[];
} {
  return {
    settings: {
      wifeName: s.w,
      husbandName: s.h,
      defaultCycleLength: s.cl,
      defaultPeriodDuration: s.pd,
      estimatedLutealLength: s.ll,
      hasCompletedOnboarding: true,
      showSampleDataNotification: false,
      partnerSharingConsent: true,
    },
    periods: s.p.map(([startDate, durationDays], i) => ({
      id: `shared-${i}`,
      startDate,
      durationDays,
    })),
    notes: s.n.map(([date, category, content], i) => ({
      id: `shared-note-${i}`,
      date,
      author: 'isteri' as const,
      content,
      isSharedWithPartner: true,
      category,
      createdAt: s.c,
      updatedAt: s.c,
    })),
  };
}
