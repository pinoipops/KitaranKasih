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
  Heart,
} from 'lucide-react';
import { CalculatedCycleStatus, DailyLog, PeriodEntry, PhaseDetails, UserRole, UserSettings } from '../../types/cycle';
import { PhaseBadge } from '../common/PhaseBadge';
import { formatMalayDate } from '../../utils/dateUtils';
import type { Reminder } from '../../utils/patterns';

interface DashboardScreenProps {
  status: CalculatedCycleStatus;
  settings: UserSettings;
  todayLog?: DailyLog;
  periods: PeriodEntry[];
  onOpenQuickLog: () => void;
  canLog?: boolean;
  role?: UserRole;
  reminder?: Reminder | null;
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
  canLog = true,
  role = 'isteri',
  reminder = null,
  onNavigateToCalendar,
  onNavigateToGuide,
  onNavigateToSummary,
}) => {
  const isHusband = role === 'suami';
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  const toggleAction = (id: string) => {
    setCompletedActions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // For the wife: a short self-care list. General wellbeing tips only, not medical advice.
  const getSelfCareChecklist = () => {
    switch (status.currentPhase) {
      case 'haid':
        return [
          { id: 's-h1', text: 'Rehat secukupnya. Tuam hangat pada perut jika terasa selesa.' },
          { id: 's-h2', text: 'Minum air secukupnya dan makan makanan yang mengenyangkan.' },
          { id: 's-h3', text: 'Minta bantuan kerja rumah jika letih. Meminta bantuan itu wajar.' },
        ];
      case 'folikular':
        return [
          { id: 's-f1', text: 'Tenaga biasanya beransur pulih. Sesuai untuk senaman ringan.' },
          { id: 's-f2', text: 'Gunakan masa ini untuk urusan yang memerlukan fokus.' },
          { id: 's-f3', text: 'Catat tenaga dan mood untuk melihat corak anda sendiri.' },
        ];
      case 'ovulasi_anggaran':
        return [
          { id: 's-o1', text: 'Luangkan masa untuk perkara yang anda suka.' },
          { id: 's-o2', text: 'Catat mood dan tenaga hari ini. Fasa ini hanya anggaran.' },
          { id: 's-o3', text: 'Berbual dengan orang yang anda percayai jika ada yang terbuku.' },
        ];
      case 'luteal':
        return [
          { id: 's-l1', text: 'Beritahu orang rumah apa yang membantu: ruang, bantuan, atau sekadar didengar.' },
          { id: 's-l2', text: 'Tidur cukup dan kurangkan kafein jika rasa gelisah.' },
          { id: 's-l3', text: 'Jika perubahan mood yang teruk berulang setiap bulan, bincangkan dengan doktor.' },
        ];
      default:
        return [
          { id: 's-d1', text: 'Rekod tarikh mula haid terkini di Kalendar untuk mendapatkan anggaran fasa.' },
        ];
    }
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

  const checklistItems = isHusband ? getPhaseChecklist() : getSelfCareChecklist();
  const completedCount = checklistItems.filter((i) => completedActions[i.id]).length;

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      {reminder && (
        <div role="status" className="rounded-2xl border border-[#E3C7D0] bg-[#FEF2F5] p-4 space-y-1.5">
          <h3 className="text-sm font-serif font-semibold text-[#5C2B3B]">{reminder.title}</h3>
          <p className="text-xs text-[#5C2B3B] leading-relaxed">{reminder.message}</p>
          {reminder.hints.length > 0 && (
            <ul className="space-y-1">
              {reminder.hints.map((h) => (
                <li key={h} className="text-xs text-[#423D39] pl-3 relative before:content-['•'] before:absolute before:left-0">
                  {h}
                </li>
              ))}
            </ul>
          )}
          {reminder.caveat && <p className="text-[10.5px] text-[#80776F]">{reminder.caveat}</p>}
        </div>
      )}
      <div className="tk-card-elevated p-6 bg-gradient-to-br from-[#FFFDFB] to-[#EEF1EC] border-[#EAE1D5] relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#8A7968]">
              {isHusband ? (settings.wifeName ? `Kitaran ${settings.wifeName}` : 'Status Kitaran') : 'Kitaran anda'}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <h2 className="text-2xl font-serif font-bold text-[#262422]">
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
            className="p-2 rounded-xl bg-white border border-[#E3D9CC] text-[#6E6459] hover:text-[#8C4A5E] hover:border-[#D9B5C0] transition-colors"
            title="Lihat Kalendar"
          >
            <Calendar className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-[#E2E5DE] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {status.daysUntilNextPeriod !== null ? (
            <div className="flex items-center gap-2 text-xs">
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
            className="text-xs text-[#8C4A5E] font-medium hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Ringkasan kitaran</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {status.isEstimateUncertain && status.uncertaintyReason && (
          <div className="mt-3 p-2.5 rounded-2xl bg-[#FBF4EC] border border-[#ECD9C5] text-xs text-[#7A5A38] flex items-start gap-2">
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

      <div className="tk-card p-4 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#F7EDF0] text-[#8C4A5E]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-sm font-semibold text-[#262422]">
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
            : 'Setiap individu mempunyai ritma dan reaksi badan yang berbeza sepanjang kitaran. Rekod pemerhatian sebenar untuk memahami corak individu.'}
        </p>

        <p className="text-[11px] text-[#7A726A] bg-[#F8F7F4] p-2.5 rounded-xl border border-[#EBE3D8] leading-relaxed">
          {isHusband
            ? 'Fasa dalam kalendar ini ialah anggaran. Pengalaman setiap individu berbeza; tanyakan bagaimana keadaan hari ini.'
            : 'Fasa dalam kalendar ini ialah anggaran. Pengalaman anda mungkin berbeza daripada gambaran umum ini.'}
        </p>

        {canLog && (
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
            className="text-xs font-medium text-[#8C4A5E] bg-[#F7EDF0] hover:bg-[#F5E1E8] px-2.5 py-1 rounded-lg border border-[#E3C7D0] transition-colors"
          >
            {todayLog ? 'Kemaskini' : '+ Catat Hari Ini'}
          </button>
        </div>
        )}
      </div>

      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB] shadow-sm">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#FAF3EE] text-[#965636]">
            {isHusband ? <Lightbulb className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
          </div>
          <div>
            <h3 className="font-serif text-sm font-semibold text-[#262422]">
              {isHusband ? 'Tindakan Prihatin Suami Hari Ini' : 'Jaga Diri Hari Ini'}
            </h3>
            <p className="text-[11px] text-[#80776F]">
              {isHusband ? 'Berdasarkan fasa anggaran & empati harian' : 'Berdasarkan fasa anggaran'}
            </p>
          </div>
        </div>

        {isHusband && (
          <div className="p-3 rounded-xl bg-[#FAF6F2] border border-[#EAE1D5] text-xs text-[#5E5147] leading-relaxed">
            <p className="font-medium text-[#4A3C32]">
              {getPhasePartnerTip(status.phaseDetails)}
            </p>
          </div>
        )}

        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#4A443E]">
              {isHusband ? 'Senarai Semak Prihatin' : 'Senarai Semak'} ({completedCount}/{checklistItems.length})
            </span>
            {isHusband ? (
              <button
                onClick={onNavigateToGuide}
                className="text-[#8C4A5E] text-[11px] hover:underline"
              >
                Lihat panduan frasa sokongan →
              </button>
            ) : canLog ? (
              <button
                onClick={onOpenQuickLog}
                className="text-[#8C4A5E] text-[11px] hover:underline"
              >
                Catat di jurnal →
              </button>
            ) : null}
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
                      ? 'bg-[#F2F7F4] border-[#CADDCF] text-[#2E4C3E] shadow-sm'
                      : 'bg-white border-[#E2E5DE] text-[#4A443F] hover:border-[#DDD4C7] hover:shadow-sm'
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
    </div>
  );
};