import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  HelpCircle,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { CalculatedCycleStatus, DailyLog, PeriodEntry, PhaseDetails, UserSettings } from '../../types/cycle';
import { PhaseBadge } from '../common/PhaseBadge';
import { formatMalayDate } from '../../utils/dateUtils';

interface DashboardScreenProps {
  status: CalculatedCycleStatus;
  settings: UserSettings;
  todayLog?: DailyLog;
  periods: PeriodEntry[];
  onOpenQuickLog: () => void;
  onNavigateToCalendar: () => void;
  onNavigateToGuide: () => void;
  onNavigateToSummary: () => void;
}

const getPhasePartnerTip = (phase: PhaseDetails | null): string => {
  if (!phase) {
    return 'Tanyakan khabar dengan lemah-lembut, dengarkan tanpa terburu-buru memberi penyelesaian, dan tunjukkan kehadiran anda.';
  }
  if (phase.key === 'luteal') {
    return 'Dengar dengan tenang tanpa defensif, elakkan membuat andaian tentang perasaannya, dan tanyakan: "Apa khabar hari ini? Ada apa-apa yang boleh dibantu ringankan?"';
  }
  return phase.partnerTip;
};

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  status,
  settings,
  todayLog,
  periods: _periods,
  onOpenQuickLog,
  onNavigateToCalendar,
  onNavigateToGuide,
  onNavigateToSummary,
}) => {
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  const toggleAction = (id: string) => {
    setCompletedActions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getPhaseChecklist = () => {
    switch (status.currentPhase) {
      case 'haid':
        return [
          { id: 'h1', text: 'Sediakan air suam atau minuman hangat yang menenangkan.' },
          { id: 'h2', text: 'Ambil alih kerja rumah (basuh pinggan / urus kain) tanpa disuruh.' },
          { id: 'h3', text: 'Beri ruang rehat fizikal tanpa sebarang rasa bersalah.' },
        ];
      case 'folikular':
        return [
          { id: 'f1', text: 'Tanya khabar hari ini dengan senyuman dan fokus sepenuhnya.' },
          { id: 'f2', text: 'Rancang aktiviti santai bersama atau makan di luar.' },
          { id: 'f3', text: 'Beri kata semangat terhadap apa yang sedang diusahakan.' },
        ];
      case 'ovulasi_anggaran':
        return [
          { id: 'o1', text: 'Ucapkan kata penghargaan ikhlas atas peranan dalam keluarga.' },
          { id: 'o2', text: 'Luangkan masa berbual santai tanpa gajet di tangan.' },
          { id: 'o3', text: 'Dengar cerita dengan minat dan sokongan padu.' },
        ];
      case 'luteal':
      default:
        return [
          { id: 'l1', text: 'Tanya dengan lembut: "Apa khabar hari ini? Ada apa-apa yang boleh dibantu ringankan?"' },
          { id: 'l2', text: 'Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.' },
          { id: 'l3', text: 'Sediakan snek kegemaran atau bantu uruskan makan malam.' },
        ];
    }
  };

  const checklistItems = getPhaseChecklist();
  const completedCount = checklistItems.filter((i) => completedActions[i.id]).length;

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="tk-card-elevated p-6 bg-gradient-to-br from-[#FFFDFB] to-[#EEF1EC] border-[#EAE1D5] relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h2 className="text-3xl font-serif text-[#262422] leading-none">
                {status.currentDayInCycle !== null
                  ? `Hari ke-${status.currentDayInCycle}`
                  : 'Belum Direkod'}
              </h2>
              {status.currentPhase && (
                <PhaseBadge phase={status.currentPhase} size="md" />
              )}
            </div>
            <p className="text-sm text-[#6B6259] mt-2">
              {settings.wifeName ? `Kitaran ${settings.wifeName}` : 'Status Kitaran'}
            </p>
          </div>

          <button
            onClick={onNavigateToCalendar}
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-white border border-[#E3D9CC] text-[#6E6459] hover:text-[#8C4A5E] hover:border-[#D9B5C0] transition-colors"
            title="Lihat Kalendar"
            aria-label="Lihat Kalendar"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-[#E2E5DE] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {status.daysUntilNextPeriod !== null ? (
            <div className="flex items-center gap-2 text-[13px]">
              <Clock className="w-4 h-4 text-[#8C4A5E]" />
              <span className="text-[#59524C]">
                Anggaran haid seterusnya:{' '}
                <strong className="text-[#262422]">
                  {status.daysUntilNextPeriod > 0
                    ? `${status.daysUntilNextPeriod} hari lagi`
                    : status.daysUntilNextPeriod === 0
                    ? 'Hari ini (anggaran)'
                    : `Melebihi anggaran ${Math.abs(status.daysUntilNextPeriod)} hari`}
                </strong>
                {status.estimatedNextPeriodStart && (
                  <span className="text-[#6B6259]"> ({formatMalayDate(status.estimatedNextPeriodStart)})</span>
                )}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-[13px] text-[#6B6259]">
              <AlertCircle className="w-4 h-4 text-[#B58B57]" />
              <span>Belum cukup data untuk anggaran tarikh haid seterusnya.</span>
            </div>
          )}

          <button
            onClick={onNavigateToSummary}
            className="text-[13px] text-[#8C4A5E] font-medium hover:underline flex items-center gap-1 self-start sm:self-auto py-1 whitespace-nowrap"
          >
            <span>Ringkasan kitaran</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {status.isEstimateUncertain && status.uncertaintyReason && (
          <div className="mt-3 p-3 rounded-xl bg-[#FBF4EC] border border-[#ECD9C5] text-[13px] text-[#7A5A38] flex items-start gap-2">
            <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#B87A3E]" />
            <div>
              <p className="font-medium text-[#6B4B27]">Makluman Anggaran</p>
              <p className="text-xs leading-snug text-[#7D5B37] mt-0.5">
                {status.uncertaintyReason}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="tk-card p-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#F7EDF0] text-[#8C4A5E]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg leading-tight text-[#262422]">
                Kemungkinan Gejala & Tenaga
              </h3>
              <p className="text-xs text-[#6B6259]">
                Panduan Am — Pengalaman setiap individu berbeza
              </p>
            </div>
          </div>
        </div>

        <p className="text-[13px] text-[#524D48] leading-relaxed">
          {status.phaseDetails
            ? status.phaseDetails.description
            : 'Setiap individu mempunyai ritma dan reaksi badan yang berbeza sepanjang kitaran. Rekod pemerhatian sebenar untuk memahami corak individu.'}
        </p>

        <p className="text-xs text-[#6B6259] bg-[#F8F7F4] p-3 rounded-xl leading-relaxed">
          Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan hari ini.
        </p>

        <div className="pt-3 border-t border-[#F0EAE2] flex items-center justify-between gap-3">
          {todayLog ? (
            <div className="flex items-center gap-2 text-[13px] text-[#3E6B52]">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                Catatan hari ini direkodkan: Mood{' '}
                <strong className="capitalize">{todayLog.mood || 'Stabil'}</strong>, Tenaga{' '}
                <strong>{todayLog.energyLevel || 3}/5</strong>
              </span>
            </div>
          ) : (
            <div className="text-[13px] text-[#6B6259] italic">
              Belum ada catatan pemerhatian untuk hari ini.
            </div>
          )}

          <button
            onClick={onOpenQuickLog}
            className="text-[13px] font-medium text-[#8C4A5E] bg-[#F7EDF0] hover:bg-[#F5E1E8] px-3 py-2 rounded-lg shrink-0 border border-[#E3C7D0] transition-colors"
          >
            {todayLog ? 'Kemaskini' : '+ Catat Hari Ini'}
          </button>
        </div>
      </div>

      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB] shadow-sm">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#FAF3EE] text-[#965636]">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-lg leading-tight text-[#262422]">
              Tindakan Prihatin Suami Hari Ini
            </h3>
            <p className="text-xs text-[#6B6259]">
              Berdasarkan fasa anggaran & empati harian
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#FAF6F2] text-[13px] text-[#5E5147] leading-relaxed">
          <p className="font-medium text-[#4A3C32]">
            {getPhasePartnerTip(status.phaseDetails)}
          </p>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px]">
            <span className="font-medium text-[#4A443E]">
              Senarai Semak Prihatin ({completedCount}/{checklistItems.length})
            </span>
            <button
              onClick={onNavigateToGuide}
              className="text-[#8C4A5E] text-xs hover:underline py-1"
            >
              Lihat panduan frasa sokongan →
            </button>
          </div>

          <div className="divide-y divide-[#EEF1EC]">
            {checklistItems.map((item) => {
              const isChecked = !!completedActions[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => toggleAction(item.id)}
                  aria-pressed={isChecked}
                  className={`w-full text-left px-1 py-3 rounded-lg transition-colors flex items-start gap-3 ${
                    isChecked
                      ? 'text-[#2E4C3E]'
                      : 'text-[#4A443F] hover:bg-[#F8F7F4]'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isChecked ? (
                      <CheckCircle2 className="w-[18px] h-[18px] text-[#3E6B52]" aria-hidden="true" />
                    ) : (
                      <Circle className="w-[18px] h-[18px] text-[#9A9189]" aria-hidden="true" />
                    )}
                  </div>
                  <span className={`text-[13px] leading-snug ${isChecked ? 'line-through opacity-75' : ''}`}>
                    {item.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};