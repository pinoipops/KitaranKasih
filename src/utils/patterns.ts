import type {
  CalculatedCycleStatus,
  CyclePhase,
  HusbandNote,
  SituationTag,
} from '../types/cycle';
import { getPreventionHint, getTagLabel } from '../content/situationGuidance';

const PHASES: CyclePhase[] = ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'];

const PHASE_NAME: Record<CyclePhase, string> = {
  haid: 'fasa haid',
  folikular: 'fasa folikular',
  ovulasi_anggaran: 'fasa ovulasi',
  luteal: 'fasa sebelum haid (luteal)',
};

/** A tag needs at least this many notes on different days before it is called a pattern. */
export const MIN_PATTERN_NOTES = 3;
/** Notes of a tag must span at least this many days (roughly one cycle phase to the next) to count as a pattern. */
export const MIN_PATTERN_SPAN_DAYS = 14;
/** Share of a tag's notes that must fall in one phase. */
export const MIN_PATTERN_SHARE = 0.6;
/** Reminder window: this many days before the expected period (0 = the expected day itself). */
export const REMINDER_DAYS_BEFORE = 2;

export interface TagPattern {
  tag: SituationTag;
  total: number;
  distinctDays: number;
  spanDays: number;
  byPhase: Record<CyclePhase, number>;
  dominantPhase: CyclePhase | null;
  dominantShare: number;
  isPattern: boolean;
}

export function analyzePatterns(notes: HusbandNote[]): TagPattern[] {
  const map = new Map<SituationTag, { total: number; days: Set<string>; byPhase: Record<CyclePhase, number> }>();
  const dayMs = 24 * 60 * 60 * 1000;
  for (const n of notes) {
    for (const tag of n.tags) {
      let e = map.get(tag);
      if (!e) {
        e = { total: 0, days: new Set(), byPhase: { haid: 0, folikular: 0, ovulasi_anggaran: 0, luteal: 0 } };
        map.set(tag, e);
      }
      e.total += 1;
      e.days.add(n.date);
      if (n.phase) e.byPhase[n.phase] += 1;
    }
  }

  const out: TagPattern[] = [];
  for (const [tag, e] of map) {
    const withPhase = PHASES.reduce((sum, p) => sum + e.byPhase[p], 0);
    let dominantPhase: CyclePhase | null = null;
    let best = 0;
    for (const p of PHASES) {
      if (e.byPhase[p] > best) {
        best = e.byPhase[p];
        dominantPhase = p;
      }
    }
    const times = [...e.days].map((d) => Date.parse(d + 'T00:00:00Z')).filter((n) => !Number.isNaN(n));
    const spanDays = times.length > 1 ? Math.round((Math.max(...times) - Math.min(...times)) / dayMs) : 0;
    const dominantShare = withPhase > 0 ? best / withPhase : 0;
    out.push({
      tag,
      total: e.total,
      distinctDays: e.days.size,
      spanDays,
      byPhase: e.byPhase,
      dominantPhase,
      dominantShare,
      isPattern:
        e.days.size >= MIN_PATTERN_NOTES &&
        spanDays >= MIN_PATTERN_SPAN_DAYS &&
        withPhase >= MIN_PATTERN_NOTES &&
        dominantShare >= MIN_PATTERN_SHARE,
    });
  }
  return out.sort((a, b) => b.total - a.total || a.tag.localeCompare(b.tag));
}

export function describePattern(p: TagPattern): string {
  const label = getTagLabel(p.tag);
  if (p.isPattern && p.dominantPhase) {
    return `"${label}" dicatat ${p.total} kali, ${p.byPhase[p.dominantPhase]} daripadanya semasa ${PHASE_NAME[p.dominantPhase]}.`;
  }
  return `"${label}" dicatat ${p.total} kali. Belum cukup data untuk melihat corak.`;
}

export interface Reminder {
  daysUntil: number;
  title: string;
  message: string;
  hints: string[];
  caveat: string | null;
}

/**
 * In-app reminder shown only in the days just before the expected period.
 * It is an estimate: with fewer than three recorded cycles the date can be off.
 */
export function getUpcomingReminder(
  status: CalculatedCycleStatus,
  notes: HusbandNote[],
  enabled: boolean
): Reminder | null {
  if (!enabled) return null;
  const d = status.daysUntilNextPeriod;
  if (d === null || d < 0 || d > REMINDER_DAYS_BEFORE) return null;

  const when = d === 0 ? 'dijangka hari ini' : d === 1 ? 'dijangka esok' : `dijangka dalam ${d} hari`;

  const patterns = analyzePatterns(notes).filter(
    (p) => p.isPattern && (p.dominantPhase === 'luteal' || p.dominantPhase === 'haid')
  );
  const hints = patterns.slice(0, 3).map((p) => getPreventionHint(p.tag));

  return {
    daysUntil: d,
    title: `Haid ${when}`,
    message:
      hints.length > 0
        ? 'Berdasarkan catatan anda, ini yang selalu menjadi isu pada waktu begini. Lakukan lebih awal, sebelum dia perlu menyebutnya.'
        : 'Beberapa hari ini tenaga dan kesabaran mungkin lebih rendah. Ringankan beban rumah dan tanya apa yang boleh dibantu.',
    hints,
    caveat: status.isEstimateUncertain
      ? 'Ini anggaran sahaja. Tarikh sebenar mungkin berbeza beberapa hari.'
      : null,
  };
}
