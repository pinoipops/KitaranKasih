import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Heart,
  HelpCircle,
  Lightbulb,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CalculatedCycleStatus, DailyLog, PeriodEntry, PhaseDetails, UserSettings } from '../../types/cycle';
import { PhaseBadge } from '../common/PhaseBadge';
import { DisclaimerBox } from '../common/DisclaimerBox';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';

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
    return 'Dengar dengan tenang tanpa defensif, elakkan membuat andaian tentang perasaannya, dan tanyakan: "Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?"';
  }
  return phase.partnerTip;
};

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  status,
  settings,
  todayLog,
  periods,
  onOpenQuickLog,
  onNavigateToCalendar,
  onNavigateToGuide,
  onNavigateToSummary,
}) => {
  // Local daily husband action checklist state
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  const toggleAction = (id: string) => {
    setCompletedActions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const todayStr = formatMalayDate(getTodayISO(), true);

  // Daily action items tailored by phase
  const getPhaseChecklist = () => {
    switch (status.currentPhase) {
      case 'haid':
        return [
          { id: 'h1', text: 'Sediakan air suam atau minuman hangat kegemaran isteri.' },
          { id: 'h2', text: 'Ambil alih kerja rumah (basuh pinggan / urus kain) tanpa disuruh.' },
          { id: 'h3', text: 'Beri ruang rehat fizikal tanpa sebarang rasa bersalah.' },
        ];
      case 'folikular':
        return [
          { id: 'f1', text: 'Tanya khabar hari ini dengan senyuman dan fokus sepenuhnya.' },
          { id: 'f2', text: 'Rancang aktiviti santai bersama atau makan di luar.' },
          { id: 'f3', text: 'Beri kata semangat terhadap apa yang sedang beliau usahakan.' },
        ];
      case 'ovulasi_anggaran':
        return [
          { id: 'o1', text: 'Ucapkan kata penghargaan ikhlas atas peranan beliau dalam keluarga.' },
          { id: 'o2', text: 'Luangkan masa berbual santai tanpa gajet di tangan.' },
          { id: 'o3', text: 'Dengar ceritanya dengan minat dan sokongan padu.' },
        ];
      case 'luteal':
      default:
        return [
          { id: 'l1', text: 'Tanya dengan lembut: "Sayang rasa macam mana hari ini? Ada apa-apa yang abang boleh bantu ringankan?"' },
          { id: 'l2', text: 'Jika perbualan mula tegang, berhenti seketika dan sambung apabila kedua-duanya bersedia.' },
          { id: 'l3', text: 'Sediakan snek kesukaan atau bantu uruskan makan malam.' },
        ];
    }
  };

  const checklistItems = getPhaseChecklist();
  const completedCount = checklistItems.filter((i) => completedActions[i.id]).length;

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Top Banner / Cycle Status Card */}
      <div className="tk-card p-5 bg-gradient-to-br from-[#FFFDFB] to-[#FAF5F0] border-[#EAE1D5] relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#8A7968]">
              {settings.wifeName ? `Kitaran ${settings.wifeName}` : 'Status Kitaran'}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <h2 className="text-2xl font-serif font-bold text-[#242120]">
                {status.currentDayInCycle !== null
                  ? `Hari ke-${status.currentDayInCycle}`
                  : 'Belum Direkod'}
              </h2>
              {status.currentPhase && (
                <PhaseBadge phase={status.currentPhase} size="md" />
              )}
            </div>
          </div>

          <button
            onClick={onNavigateToCalendar}
            className="p-2 rounded-xl bg-white border border-[#E3D9CC] text-[#6E6459] hover:text-[#7A223B] hover:border-[#D9B5C0] transition-colors"
            title="Lihat Kalender"
          >
            <Calendar className="w-4 h-4" />
          </button>
        </div>

        {/* Next Period Prediction or Uncertainty Notice */}
        <div className="mt-4 pt-3 border-t border-[#EFE7DC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {status.daysUntilNextPeriod !== null ? (
            <div className="flex items-center gap-2 text-xs">
              <Clock className="w-4 h-4 text-[#7A223B]" />
              <span className="text-[#59524C]">
                Anggaran haid seterusnya:{' '}
                <strong className="text-[#242120]">
                  {status.daysUntilNextPeriod > 0
                    ? `${status.daysUntilNextPeriod} hari lagi`
                    : status.daysUntilNextPeriod === 0
                    ? 'Hari ini (anggaran)'
                    : `Melebihi anggaran ${Math.abs(status.daysUntilNextPeriod)} hari`}
                </strong>
                {status.estimatedNextPeriodStart && (
                  <span className="text-[#877E75]"> ({formatMalayDate(status.estimatedNextPeriodStart)})</span>
                )}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-[#8A7968]">
              <AlertCircle className="w-4 h-4 text-[#B58B57]" />
              <span>Belum cukup data untuk anggaran tarikh haid seterusnya.</span>
            </div>
          )}

          <button
            onClick={onNavigateToSummary}
            className="text-xs text-[#7A223B] font-medium hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Ringkasan kitaran</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Uncertainty Alert if applicable */}
        {status.isEstimateUncertain && status.uncertaintyReason && (
          <div className="mt-3 p-2.5 rounded-xl bg-[#FBF4EC] border border-[#ECD9C5] text-xs text-[#7A5A38] flex items-start gap-2">
            <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#B87A3E]" />
            <div>
              <p className="font-medium text-[#6B4B27]">Makluman Anggaran</p>
              <p className="text-[11px] leading-tight text-[#7D5B37] mt-0.5">
                {status.uncertaintyReason}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Possible Symptoms Card — Strictly general guidance */}
      <div className="tk-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#FAF0F3] text-[#7A223B]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-sm font-semibold text-[#242120]">
                Kemungkinan Gejala & Tenaga
              </h3>
              <p className="text-[11px] text-[#827A73]">
                Panduan Am — Pengalaman setiap individu berbeza
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#524D48] leading-relaxed">
          {status.phaseDetails
            ? status.phaseDetails.description
            : 'Setiap wanita mempunyai ritma dan reaksi badan yang berbeza sepanjang kitaran. Rekod pemerhatian sebenar untuk memahami corak individu.'}
        </p>

        <p className="text-[11px] text-[#7A726A] bg-[#FAF8F5] p-2.5 rounded-xl border border-[#EBE3D8] leading-relaxed">
          Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan beliau hari ini.
        </p>

        {/* Actual today log status if recorded */}
        <div className="pt-2 border-t border-[#F0EAE2] flex items-center justify-between">
          {todayLog ? (
            <div className="flex items-center gap-2 text-xs text-[#3E6B52]">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                Catatan hari ini direkodkan: Mood{' '}
                <strong className="capitalize">{todayLog.mood || 'Stabil'}</strong>, Tenaga{' '}
                <strong>{todayLog.energyLevel || 3}/5</strong>
              </span>
            </div>
          ) : (
            <div className="text-xs text-[#80776F] italic">
              Belum ada catatan pemerhatian untuk hari ini.
            </div>
          )}

          <button
            onClick={onOpenQuickLog}
            className="text-xs font-medium text-[#7A223B] bg-[#FAF0F3] hover:bg-[#F5E1E8] px-2.5 py-1 rounded-lg border border-[#EACCD6] transition-colors"
          >
            {todayLog ? 'Kemaskini' : '+ Catat Hari Ini'}
          </button>
        </div>
      </div>

      {/* Practical Action for Husband Card */}
      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB]">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#FAF3EE] text-[#965636]">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-sm font-semibold text-[#242120]">
              Tindakan Prihatin Suami Hari Ini
            </h3>
            <p className="text-[11px] text-[#80776F]">
              Berdasarkan fasa anggaran & empati harian
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#FAF6F2] border border-[#EAE1D5] text-xs text-[#5E5147] leading-relaxed">
          <p className="font-medium text-[#4A3C32]">
            {getPhasePartnerTip(status.phaseDetails)}
          </p>
        </div>

        {/* Daily Action Checklist */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#4A443E]">
              Senarai Semak Prihatin ({completedCount}/{checklistItems.length})
            </span>
            <button
              onClick={onNavigateToGuide}
              className="text-[#7A223B] text-[11px] hover:underline"
            >
              Lihat panduan frasa sokongan →
            </button>
          </div>

          <div className="space-y-1.5">
            {checklistItems.map((item) => {
              const isChecked = !!completedActions[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => toggleAction(item.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                    isChecked
                      ? 'bg-[#F2F7F4] border-[#CADDCF] text-[#2E4C3E]'
                      : 'bg-white border-[#EAE3DA] text-[#4A443F] hover:border-[#DDD4C7]'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isChecked ? (
                      <CheckCircle2 className="w-4 h-4 text-[#3E6B52]" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#B5ADA4]" />
                    )}
                  </div>
                  <span className={`text-xs ${isChecked ? 'line-through opacity-80' : ''}`}>
                    {item.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* General Disclaimer */}
      <DisclaimerBox />
    </div>
  );
};
