import React from 'react';
import {
  CalculatedCycleStatus,
  DailyLog,
  PartnerNote,
  PeriodEntry,
  UserSettings,
} from '../../types/cycle';
import { calculateCycleHistory } from '../../utils/cycleCalculator';
import { formatShortMalayDate, getTodayISO } from '../../utils/dateUtils';
import { getVisiblePartnerNotes } from '../../utils/partnerNotes';
import { MiniCalendar } from './MiniCalendar';

interface RightPanelProps {
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  partnerNotes: PartnerNote[];
  settings: UserSettings;
  status: CalculatedCycleStatus;
  onNavigateToCalendar: () => void;
  onOpenQuickLog: () => void;
}

const MOOD_EMOJI: Record<string, string> = {
  tenang: '🌿',
  gembira: '✨',
  bersemangat: '⚡',
  neutral: '☁️',
  sensitif: '🕊️',
  letih: '🥀',
  cemas: '🌧️',
};

const MOOD_LABEL: Record<string, string> = {
  tenang: 'Tenang',
  gembira: 'Ceria',
  bersemangat: 'Bersemangat',
  neutral: 'Biasa',
  sensitif: 'Sensitif',
  letih: 'Letih',
  cemas: 'Gelisah',
};

const SYMPTOM_LABEL: Record<string, string> = {
  tiada: 'Tiada gejala',
  senggugut: 'Senggugut',
  kembung: 'Kembung',
  sakit_kepala: 'Sakit kepala',
  sakit_pinggang: 'Sakit pinggang',
  lenguh_badan: 'Lenguh badan',
  lembut_payudara: 'Sensitiviti dada',
  jerawat: 'Perubahan kulit',
};

const card = 'bg-white rounded-2xl border border-[#E2E5DE] p-3.5';
const cardTitle = 'font-serif text-[13px] font-semibold text-[#262422]';

export const RightPanel: React.FC<RightPanelProps> = ({
  periods,
  dailyLogs,
  partnerNotes,
  settings,
  status,
  onNavigateToCalendar,
  onOpenQuickLog,
}) => {
  const today = getTodayISO();
  const todayLog =
    dailyLogs.find((l) => l.date === today && l.author === 'isteri') ||
    dailyLogs.find((l) => l.date === today);

  const notes = getVisiblePartnerNotes(partnerNotes, settings.partnerSharingConsent, 2);
  const history = calculateCycleHistory(periods, settings.defaultPeriodDuration);
  const hasAverage = history.averageCycleLength !== null;

  const stats: Array<{ label: string; value: string }> = [
    {
      label: 'Purata Kitaran',
      value: `${history.averageCycleLength ?? settings.defaultCycleLength} hari${hasAverage ? '' : '*'}`,
    },
    {
      label: 'Purata Aliran',
      value: `${history.averagePeriodDuration ?? settings.defaultPeriodDuration} hari`,
    },
    { label: 'Kitaran Direkod', value: `${status.recordedCycleCount} rekod` },
    { label: 'Hari Log', value: `${dailyLogs.length} hari` },
  ];

  return (
    <aside
      aria-label="Ringkasan sisi"
      style={{
        width: '300px',
        background: '#F8F7F4',
        borderLeft: '1px solid #E2E5DE',
        gridRow: '2',
        gridColumn: '3',
      }}
      className="overflow-y-auto px-4 py-5 flex flex-col gap-4"
    >
      {/* Mini calendar */}
      <section className={card}>
        <MiniCalendar
          periods={periods}
          dailyLogs={dailyLogs}
          settings={settings}
          onNavigateToCalendar={onNavigateToCalendar}
        />
      </section>

      {/* Today's log */}
      <section className={card}>
        <h3 className={`${cardTitle} mb-2.5`}>Log Hari Ini</h3>
        {todayLog ? (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-lg" aria-hidden="true">
                {todayLog.mood ? (MOOD_EMOJI[todayLog.mood] ?? '🌿') : '🌿'}
              </span>
              <span className="text-[13px] font-medium text-[#262422]">
                {todayLog.mood ? (MOOD_LABEL[todayLog.mood] ?? todayLog.mood) : 'Mood tidak dicatat'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#5C5854]">
              <span className="flex items-center gap-1.5">
                Tenaga
                <span
                  className="flex gap-0.5"
                  role="img"
                  aria-label={`Tenaga ${todayLog.energyLevel ?? 0} daripada 5`}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: n <= (todayLog.energyLevel ?? 0) ? '#8C4A5E' : '#E2E5DE' }}
                    />
                  ))}
                </span>
              </span>
              {todayLog.sleepHours ? <span>Tidur {todayLog.sleepHours} jam</span> : null}
            </div>
            <div className="flex flex-wrap gap-1">
              {todayLog.physicalSymptoms.map((s) => (
                <span
                  key={s}
                  className="text-[10.5px] px-2 py-0.5 rounded-full bg-[#FEF2F5] text-[#8C4A5E] border border-[#E3C7D0]"
                >
                  {SYMPTOM_LABEL[s] ?? s}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-2">
            <p className="text-[12px] text-[#7A726A] mb-2">Belum ada catatan hari ini</p>
            <button
              onClick={onOpenQuickLog}
              className="text-[12px] font-semibold text-[#8C4A5E] hover:text-[#753B4D] bg-transparent border-0 cursor-pointer"
            >
              Catat Sekarang →
            </button>
          </div>
        )}
      </section>

      {/* Partner notes */}
      <section className={card}>
        <h3 className={`${cardTitle} mb-2.5`}>Nota Pasangan</h3>
        {notes.length === 0 ? (
          <p className="text-[12px] text-[#7A726A]">Belum ada nota pasangan</p>
        ) : (
          <ul className="space-y-2.5">
            {notes.map((n) => {
              const name = n.author === 'suami' ? settings.husbandName : settings.wifeName;
              return (
                <li key={n.id} className="flex gap-2">
                  <span
                    className="w-6 h-6 shrink-0 rounded-full bg-[#8C4A5E] text-white text-[11px] font-bold flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {(name || '?').charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#7A726A]">
                      {name} · {formatShortMalayDate(n.date)}
                    </div>
                    <p className="text-[12px] italic text-[#4A4440] line-clamp-2">{n.content}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Stats */}
      <section className={card}>
        <h3 className={`${cardTitle} mb-2.5`}>Statistik Kitaran</h3>
        <div className="grid grid-cols-2 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-[#F8F7F4] border border-[#E2E5DE] p-2.5">
              <div className="text-[10px] text-[#7A726A]">{s.label}</div>
              <div className="text-[13px] font-semibold text-[#262422]">{s.value}</div>
            </div>
          ))}
        </div>
        {!hasAverage && (
          <p className="text-[10px] text-[#7A726A] mt-2">
            * Purata belum tersedia (&lt; 3 kitaran) — menggunakan tetapan rujukan.
          </p>
        )}
      </section>
    </aside>
  );
};
