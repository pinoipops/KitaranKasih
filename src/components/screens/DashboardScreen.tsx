import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  HelpCircle,
  Heart,
} from 'lucide-react';
import { CalculatedCycleStatus, CyclePhase, DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import { WIFE_HOME } from '../../content/wifeHome';
import { PHASE_CONFIG } from '../../utils/cycleCalculator';
import { formatMalayDate } from '../../utils/dateUtils';

interface DashboardScreenProps {
  status: CalculatedCycleStatus;
  settings: UserSettings;
  todayLog?: DailyLog;
  periods: PeriodEntry[];
  onOpenQuickLog: () => void;
  canLog?: boolean;
  onNavigateToCalendar: () => void;
  onNavigateToSummary: () => void;
}

const PHASE_ORDER: CyclePhase[] = ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'];
const PHASE_NAME: Record<CyclePhase, string> = {
  haid: 'Haid',
  folikular: 'Folikular',
  ovulasi_anggaran: 'Ovulasi',
  luteal: 'Luteal',
};
const DEFAULT_NAMES = ['', 'Isteri', 'Pasangan A'];

/** The wife's own home screen: how she is today, one way to ask for help, and small self-care steps. */
export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  status,
  settings,
  todayLog,
  periods: _periods,
  onOpenQuickLog,
  canLog = true,
  onNavigateToCalendar,
  onNavigateToSummary,
}) => {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const toggleDone = (id: string) => setDone((p) => ({ ...p, [id]: !p[id] }));
  const toggleOpen = (id: string) => setOpen((p) => ({ ...p, [id]: !p[id] }));

  const name = (settings.wifeName ?? '').trim();
  const heading = DEFAULT_NAMES.includes(name) ? 'Hari ini untuk anda' : `Hari ini untuk ${name}`;
  const phase = status.currentPhase;
  const cfg = phase ? PHASE_CONFIG[phase] : null;
  const content = phase ? WIFE_HOME[phase] : null;
  const phaseIndex = phase ? PHASE_ORDER.indexOf(phase) : -1;

  const days = status.daysUntilNextPeriod;
  const nextText =
    days === null
      ? null
      : days > 0
        ? `${days} hari lagi`
        : days === 0
          ? 'Hari ini (anggaran)'
          : `Melebihi anggaran ${Math.abs(days)} hari`;

  const steps = content?.selfCare.map((s, i) => ({ id: `w${i}`, ...s })) ?? [];
  const doneCount = steps.filter((s) => done[s.id]).length;

  if (!phase || !cfg || !content) {
    return (
      <div className="space-y-4 pb-4 px-4 pt-4">
        <div className="tk-card-elevated p-6 text-center space-y-3 bg-[#FFFDFB]">
          <div className="mx-auto w-11 h-11 rounded-full bg-[#F7EDF0] text-[#8C4A5E] flex items-center justify-center">
            <Calendar className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-xl font-bold text-[#262422]">Mulakan dengan satu tarikh</h2>
          <p className="text-xs text-[#5C5652] leading-relaxed">
            Masukkan tarikh mula haid terakhir anda di Kalendar. Dengan itu aplikasi boleh menganggar fasa kitaran dan
            menunjukkan cara menjaga diri yang sesuai hari ini.
          </p>
          <button
            type="button"
            onClick={onNavigateToCalendar}
            className="w-full py-2.5 rounded-xl bg-[#8C4A5E] text-white text-xs font-semibold hover:bg-[#753B4D]"
          >
            Masukkan tarikh di Kalendar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <section
        className="rounded-3xl p-5 border space-y-3"
        style={{ background: cfg.bgColor, borderColor: cfg.borderColor }}
        aria-label="Keadaan hari ini"
      >
        <div className="flex items-start justify-between gap-2">
          <p className="text-[11px] font-medium tracking-wide" style={{ color: cfg.textColor }}>
            {heading}
          </p>
          <button
            type="button"
            onClick={onNavigateToCalendar}
            className="p-1.5 rounded-lg bg-white/70 border border-[#E3D9CC] text-[#6E6459] hover:text-[#8C4A5E]"
            title="Lihat Kalendar"
            aria-label="Lihat Kalendar"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold" style={{ color: cfg.textColor }}>
            Fasa {PHASE_NAME[phase]}
          </h2>
          <p className="text-xs mt-1" style={{ color: cfg.textColor }}>
            Hari ke-{status.currentDayInCycle} kitaran (jangkaan), mengikut anggaran di kalendar.
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[#262422]">{content.headline}</p>

        <ol className="grid grid-cols-4 gap-1.5" aria-label="Fasa kitaran">
          {PHASE_ORDER.map((p, i) => {
            const c = PHASE_CONFIG[p];
            const reached = i <= phaseIndex;
            return (
              <li key={p} aria-current={p === phase ? 'step' : undefined} className="space-y-1">
                <div className="h-1.5 rounded-full" style={{ background: reached ? c.accentColor : 'rgba(0,0,0,0.08)' }} />
                <span className={`block text-[10px] ${p === phase ? 'font-semibold text-[#262422]' : 'text-[#6E6760]'}`}>
                  {PHASE_NAME[p]}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="pt-2 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {nextText ? (
            <p className="flex items-center gap-1.5 text-xs text-[#4A443F]">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                Haid seterusnya: <strong className="text-[#262422]">{nextText}</strong>
                {status.estimatedNextPeriodStart && (
                  <span className="text-[#6E6760]"> ({formatMalayDate(status.estimatedNextPeriodStart)})</span>
                )}
              </span>
            </p>
          ) : (
            <p className="flex items-center gap-1.5 text-xs text-[#6E6760]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#B58B57]" aria-hidden="true" />
              <span>Belum cukup data untuk menganggar haid seterusnya.</span>
            </p>
          )}
          <button
            type="button"
            onClick={onNavigateToSummary}
            className="text-xs text-[#8C4A5E] font-medium hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Ringkasan kitaran</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        {days !== null && days < -5 && (
          <p role="note" className="text-xs text-[#5C4A2B] bg-[#FBF5E8] border border-[#E8D9B5] rounded-xl p-3 leading-relaxed">
            Haid anda lewat beberapa hari daripada anggaran. Tekanan, keletihan atau perubahan rutin boleh mempengaruhi
            tarikhnya, dan kehamilan juga satu kemungkinan. Pertimbangkan ujian kehamilan atau rujuk klinik jika perlu.
          </p>
        )}

        {status.isEstimateUncertain && status.uncertaintyReason && (
          <div className="p-2.5 rounded-2xl bg-[#FBF4EC] border border-[#ECD9C5] text-xs text-[#7A5A38] flex items-start gap-2">
            <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#B87A3E]" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#6B4B27]">Makluman anggaran</p>
              <p className="text-[11px] leading-snug text-[#7D5B37] mt-0.5">{status.uncertaintyReason}</p>
            </div>
          </div>
        )}
      </section>

      <section className="tk-card p-4 bg-white space-y-2">
        <h3 className="font-serif text-sm font-semibold text-[#262422]">Cara meminta bantuan</h3>
        <p className="font-serif text-base italic leading-snug text-[#8C4A5E]">"{content.ask}"</p>
        <p className="text-[10.5px] text-[#80776F]">Ubah mengikut cara anda berdua bercakap.</p>
      </section>

      <section className="tk-card p-4 bg-[#FFFDFB] space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#FAF3EE] text-[#965636]">
            <Heart className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-sm font-semibold text-[#262422]">Jaga diri hari ini</h3>
            <p className="text-[11px] text-[#80776F]">
              Panduan am mengikut fasa anggaran ({doneCount}/{steps.length})
            </p>
          </div>
        </div>

        <ul className="space-y-1.5">
          {steps.map((s) => {
            const on = !!done[s.id];
            const isOpen = !!open[s.id];
            return (
              <li
                key={s.id}
                className={`rounded-xl border transition-colors ${
                  on ? 'bg-[#F2F7F4] border-[#CADDCF] text-[#2E4C3E]' : 'bg-white border-[#E2E5DE] text-[#4A443F]'
                }`}
              >
                <div className="flex items-start gap-1">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={on ? `Batal tanda: ${s.title}` : `Tandakan selesai: ${s.title}`}
                    onClick={() => toggleDone(s.id)}
                    className="p-2.5 pr-1.5"
                  >
                    {on ? (
                      <CheckCircle2 className="w-4 h-4 text-[#3E6B52]" aria-hidden="true" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#B5ADA4]" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleOpen(s.id)}
                    className="flex-1 text-left py-2.5 pr-2.5 flex items-start gap-2"
                  >
                    <span className={`flex-1 text-xs ${on ? 'line-through opacity-80' : ''}`}>{s.title}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 text-[#80776F] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                {isOpen && <p className="px-3 pb-3 pl-9 text-[11.5px] leading-relaxed text-[#4A443F]">{s.detail}</p>}
              </li>
            );
          })}
        </ul>
        <p className="text-[10.5px] text-[#80776F]">
          Pengalaman setiap wanita berbeza. Ini bukan nasihat perubatan.
        </p>
      </section>

      {canLog && (
        <section className="tk-card p-4 bg-white flex items-center justify-between gap-3">
          {todayLog ? (
            <div className="flex items-center gap-2 text-xs text-[#3E6B52]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Catatan hari ini direkodkan: mood <strong className="capitalize">{todayLog.mood || 'stabil'}</strong>,
                tenaga <strong>{todayLog.energyLevel || 3}/5</strong>
              </span>
            </div>
          ) : (
            <p className="text-xs text-[#4A443F]">Bagaimana keadaan anda hari ini? Catatan ringkas membantu anda melihat corak.</p>
          )}
          <button
            type="button"
            onClick={onOpenQuickLog}
            className="shrink-0 text-xs font-medium text-white bg-[#8C4A5E] hover:bg-[#753B4D] px-3 py-2 rounded-xl"
          >
            {todayLog ? 'Kemaskini' : 'Catat hari ini'}
          </button>
        </section>
      )}
    </div>
  );
};
