import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { CalculatedCycleStatus, DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import { PhaseBadge } from '../common/PhaseBadge';
import { BackupNudge } from '../common/BackupNudge';
import { describeConfidence } from '../../utils/confidence';
import { CycleTimelineChart } from '../common/CycleTimelineChart';
import { buildCycleTimeline, calculateCycleHistory, PHASE_CONFIG } from '../../utils/cycleCalculator';
import { formatMalayDate, formatShortMalayDate, getTodayISO } from '../../utils/dateUtils';

interface DashboardScreenProps {
  status: CalculatedCycleStatus;
  settings: UserSettings;
  todayLog?: DailyLog;
  periods: PeriodEntry[];
  onSaveLog: (log: DailyLog) => void;
  onNavigateToGuide: () => void;
  onNavigateToSummary: () => void;
  onNavigateToCalendar: () => void;
  today: string;
  isSampleData: boolean;
  recordCount: number;
}

/** "Fasa Ovulasi (Anggaran)" → "Fasa Ovulasi*": the footnote carries the caveat. */
const markedPhaseLabel = (label: string) => `${label.replace(/\s*\(Anggaran\)/, '')}*`;

const daysLabel = (days: number) =>
  days > 0 ? `${days} hari lagi` : days === 0 ? 'Hari ini' : `Lewat ${Math.abs(days)} hari`;

interface QuickNoteProps {
  todayLog?: DailyLog;
  onSaveLog: (log: DailyLog) => void;
}

/** A single field for jotting something down today. It adds to today's log without touching the rest of it. */
const QuickNote: React.FC<QuickNoteProps> = ({ todayLog, onSaveLog }) => {
  const [text, setText] = useState(todayLog?.personalNotes ?? '');
  const hasSavedNote = !!todayLog?.personalNotes;
  const unchanged = text.trim() === (todayLog?.personalNotes ?? '').trim();

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed && !hasSavedNote) return;
    onSaveLog({
      physicalSymptoms: [],
      ...todayLog,
      date: todayLog?.date ?? getTodayISO(),
      author: todayLog?.author ?? 'isteri',
      personalNotes: trimmed || undefined,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <form onSubmit={save} className="tk-card p-5 bg-white space-y-3" aria-labelledby="quick-note">
      <div>
        <h3 id="quick-note" className="font-serif text-xl leading-tight text-[#262422]">
          Ada apa-apa nak dicatat?
        </h3>
        <p className="text-xs text-[#5C564F] mt-1">Disimpan di peranti ini sahaja.</p>
      </div>

      <label htmlFor="quick-note-text" className="sr-only">
        Catatan hari ini
      </label>
      <textarea
        id="quick-note-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        maxLength={500}
        placeholder="cth. Rasa penat petang tadi, tidur lewat semalam"
        className="w-full px-3.5 py-3 bg-[#F8F7F4] rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] placeholder:text-[#8A837E] resize-none focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
      />

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-[#5C564F]" aria-live="polite">
          {hasSavedNote && unchanged ? (
            <span className="inline-flex items-center gap-1 text-[#2E5A43] font-medium">
              <Check className="w-3.5 h-3.5" aria-hidden="true" /> Disimpan
            </span>
          ) : (
            `${text.length}/500`
          )}
        </span>
        <button
          type="submit"
          disabled={unchanged}
          className="text-[13px] font-semibold px-4 py-2.5 rounded-xl bg-[#8C4A5E] text-white hover:bg-[#753B4D] disabled:bg-[#D9C3CA] disabled:cursor-not-allowed transition-colors"
        >
          {hasSavedNote ? 'Kemas kini' : 'Simpan'}
        </button>
      </div>
    </form>
  );
};

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  status,
  settings,
  todayLog,
  periods,
  onSaveLog,
  onNavigateToGuide,
  onNavigateToSummary,
  onNavigateToCalendar,
  today,
  isSampleData,
  recordCount,
}) => {
  const latestPeriod = status.lastPeriodStart
    ? periods.find((p) => p.startDate === status.lastPeriodStart)
    : undefined;
  const periodDuration = latestPeriod?.durationDays || settings.defaultPeriodDuration;
  const timeline = buildCycleTimeline(status, periodDuration, settings.estimatedLutealLength);

  const completedCycles = calculateCycleHistory(periods, settings.defaultPeriodDuration).cycles.length;
  const confidence = describeConfidence(completedCycles);

  const nextPhase =
    timeline?.nextPhase && timeline.nextPhase.phase !== 'haid' ? timeline.nextPhase : null;

  return (
    <div className="space-y-5 pb-4 px-4 pt-3">
      <section className="tk-card-elevated p-5 sm:p-6 bg-white" aria-labelledby="cycle-today">
        <div className="min-w-0">
          <p className="text-sm text-[#5C564F] mb-1.5">
            {settings.wifeName ? `Kitaran ${settings.wifeName}` : 'Status Kitaran'}
          </p>
          <h2 id="cycle-today" className="text-4xl font-serif text-[#262422] leading-none">
            {status.currentDayInCycle !== null ? `Hari ke-${status.currentDayInCycle}` : 'Belum Direkod'}
          </h2>
          {status.currentPhase && status.phaseDetails && (
            <div className="mt-3 flex flex-wrap items-start gap-x-3 gap-y-2">
              <PhaseBadge
                phase={status.currentPhase}
                size="md"
                label={markedPhaseLabel(status.phaseDetails.label)}
                className="shrink-0"
              />
              <p className="flex-1 min-w-[14rem] text-[13px] text-[#4A443F] leading-snug">
                {status.phaseDetails.description}
              </p>
            </div>
          )}
        </div>

        {timeline ? (
          <>
            <div className="mt-6">
              <CycleTimelineChart timeline={timeline} />
            </div>

            <div
              className={`mt-5 pt-5 border-t border-[#EEF1EC] grid gap-5 ${
                nextPhase ? 'sm:grid-cols-2 sm:divide-x sm:divide-[#EEF1EC]' : ''
              }`}
            >
              {nextPhase && (
                <div className="sm:pr-5">
                  <p className="text-sm text-[#5C564F]">Fasa seterusnya</p>
                  <p className="font-serif text-2xl leading-tight text-[#262422] mt-1">
                    {markedPhaseLabel(PHASE_CONFIG[nextPhase.phase].label)}
                  </p>
                  <p className="text-sm text-[#5C564F] mt-1.5">
                    Bermula {formatShortMalayDate(nextPhase.startDate)}
                    <span className="text-[#262422] font-semibold">
                      {' '}
                      · {daysLabel(nextPhase.daysUntil)}
                    </span>
                  </p>
                </div>
              )}

              <div className={nextPhase ? 'sm:pl-5' : ''}>
                <p className="text-sm text-[#5C564F]">
                  Kitaran haid seterusnya mungkin bermula pada
                </p>
                <p className="font-serif text-2xl leading-tight text-[#262422] mt-1">
                  {formatMalayDate(timeline.nextPeriodDate)}*
                </p>
                <p className="text-sm text-[#262422] font-semibold mt-1.5">
                  {daysLabel(timeline.daysUntilNextPeriod)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C564F]">
              <span
                className={`px-2.5 py-1 rounded-full border font-medium ${
                  confidence.tone === 'good'
                    ? 'bg-[#F2F7F4] text-[#2E4C3E] border-[#C8DBD1]'
                    : 'bg-[#FAF3EE] text-[#7A4B2A] border-[#ECD4C4]'
                }`}
              >
                Keyakinan jangkaan: {confidence.label}
              </span>
              <span>{confidence.detail}</span>
              {confidence.tone !== 'good' && (
                <button
                  type="button"
                  onClick={onNavigateToCalendar}
                  className="text-[#8C4A5E] font-medium hover:underline py-1"
                >
                  Rekod haid di Kalendar
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="mt-5 space-y-3">
            <div className="flex items-start gap-2.5 text-sm text-[#5C564F]">
              <AlertCircle className="w-[18px] h-[18px] shrink-0 mt-0.5 text-[#B58B57]" aria-hidden="true" />
              <span>Belum cukup data untuk menunjukkan kitaran. Catat tarikh mula haid terkini untuk bermula.</span>
            </div>
            <button
              type="button"
              onClick={onNavigateToCalendar}
              className="min-h-11 px-4 rounded-xl bg-[#8C4A5E] text-white text-sm font-semibold hover:bg-[#753B4D] transition-colors inline-flex items-center gap-2"
            >
              <span>Catat tarikh haid di Kalendar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {status.isEstimateUncertain && status.uncertaintyReason && (
          <div className="mt-5 p-3.5 rounded-xl bg-[#FBF4EC] text-[#7A5A38] flex items-start gap-2.5">
            <HelpCircle className="w-[18px] h-[18px] shrink-0 mt-0.5 text-[#B87A3E]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#6B4B27]">Catatan*</p>
              <p className="text-[13px] leading-snug text-[#6E4F2E] mt-0.5">{status.uncertaintyReason}</p>
            </div>
          </div>
        )}

        {timeline && (
          <button
            type="button"
            onClick={onNavigateToSummary}
            className="mt-4 text-[13px] text-[#8C4A5E] font-medium hover:underline inline-flex items-center gap-1 py-1"
          >
            <span>Ringkasan kitaran</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </section>

      <QuickNote key={todayLog?.personalNotes ?? 'none'} todayLog={todayLog} onSaveLog={onSaveLog} />

      <BackupNudge recordCount={recordCount} isSampleData={isSampleData} today={today} />

      <button
        type="button"
        onClick={onNavigateToGuide}
        className="tk-card tk-card-interactive w-full p-4 flex items-center gap-3 text-left bg-[#FFFDFB]"
      >
        <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#FAF3EE] text-[#965636]">
          <Lightbulb className="w-[18px] h-[18px]" aria-hidden="true" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-serif text-lg leading-tight text-[#262422]">
            Tindakan Prihatin Suami Hari Ini
          </span>
          <span className="block text-xs text-[#5C564F] mt-0.5">
            Senarai semak dan contoh ayat ada di Panduan
          </span>
        </span>
        <ArrowRight className="w-4 h-4 shrink-0 text-[#8C4A5E]" aria-hidden="true" />
      </button>

      <p className="text-xs text-[#5C564F] leading-relaxed px-1">
        * Berdasarkan kalendar dan purata, bukan ujian. Setiap orang berbeza, jadi tanyalah khabarnya hari ini.
      </p>
    </div>
  );
};
