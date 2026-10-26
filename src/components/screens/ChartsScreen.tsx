import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Calendar,
  ChevronDown,
  Info,
  Moon,
  Smile,
  Sparkles,
  Zap,
} from 'lucide-react';
import { DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import { addDays, diffDays, formatISODate, formatShortMalayDate, getTodayISO } from '../../utils/dateUtils';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface ChartsScreenProps {
  dailyLogs: DailyLog[];
  periods: PeriodEntry[];
  settings: UserSettings;
  isSampleData: boolean;
  onOpenQuickLog: () => void;
  onLoadSampleData: () => void;
  onClearSampleData: () => void;
}

type ChartTab = 'energy' | 'mood' | 'symptoms' | 'sleep';

export const ChartsScreen: React.FC<ChartsScreenProps> = ({
  dailyLogs,
  periods,
  settings,
  isSampleData,
  onOpenQuickLog,
  onLoadSampleData,
  onClearSampleData,
}) => {
  const [activeTab, setActiveTab] = useState<ChartTab>('energy');
  const [daysWindow, setDaysWindow] = useState<14 | 28>(14);

  const today = getTodayISO();

  // Generate date points for the window
  const datePoints: string[] = [];
  for (let i = daysWindow - 1; i >= 0; i--) {
    datePoints.push(addDays(today, -i));
  }

  // Map observations strictly from actual logs — do NOT fabricate
  const mappedPoints = datePoints.map((dateStr) => {
    const log = dailyLogs.find((l) => l.date === dateStr);
    return {
      date: dateStr,
      hasData: !!log,
      energy: log?.energyLevel ?? null,
      mood: log?.mood ?? null,
      symptoms: log?.physicalSymptoms ?? [],
      severity: log?.symptomSeverity ?? null,
      sleep: log?.sleepHours ?? null,
    };
  });

  const moodNumericMap: Record<string, number> = {
    letih: 1,
    cemas: 2,
    sensitif: 2,
    neutral: 3,
    tenang: 4,
    bersemangat: 5,
    gembira: 5,
  };

  const recordedDaysCount = mappedPoints.filter((p) => p.hasData).length;

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Sample Data Banner if active */}
      {isSampleData && (
        <div className="p-3 rounded-2xl bg-[#FFF6EB] border border-[#F0DCB8] text-xs text-[#8A561E] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C47D2B] shrink-0" />
            <div>
              <strong className="font-semibold">Mod Data Contoh (Ilustrasi Ujian)</strong>
              <p className="text-[11px] text-[#8C5D2A]">
                Data ini hanya untuk menilai visual graf prototaip.
              </p>
            </div>
          </div>
          <button
            onClick={onClearSampleData}
            className="text-[11px] px-2.5 py-1 bg-white text-[#7A223B] border border-[#E3C4CD] rounded-lg font-medium hover:bg-[#FAF0F3] transition-colors"
          >
            Padam Contoh
          </button>
        </div>
      )}

      {/* Header */}
      <div className="tk-card p-4 bg-white space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#7A223B] mb-0.5">
              <BarChart3 className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Graf Pemerhatian Harian
              </span>
            </div>
            <h2 className="text-xl font-serif font-bold text-[#242120]">
              Pola Gejala & Tenaga
            </h2>
            <p className="text-xs text-[#6B645D]">
              Hanya pemerhatian yang direkodkan dipaparkan. Tiada interpolasi atau rekaan data.
            </p>
          </div>

          <button
            onClick={onOpenQuickLog}
            className="px-2.5 py-1.5 rounded-xl bg-[#FAF0F3] text-[#7A223B] border border-[#EACCD6] text-xs font-medium hover:bg-[#F5E1E8] transition-colors"
          >
            + Catat Hari Ini
          </button>
        </div>

        {/* Window Selector & Data Counter */}
        <div className="flex items-center justify-between pt-2 border-t border-[#F0EAE2] text-xs">
          <span className="text-[#7A726A]">
            Direkod: <strong>{recordedDaysCount}</strong> daripada {daysWindow} hari
          </span>

          <div className="flex items-center bg-[#FAF8F5] p-0.5 rounded-lg border border-[#DDD5CB]">
            <button
              onClick={() => setDaysWindow(14)}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${
                daysWindow === 14 ? 'bg-[#7A223B] text-white font-medium' : 'text-[#6B645D]'
              }`}
            >
              14 Hari
            </button>
            <button
              onClick={() => setDaysWindow(28)}
              className={`px-2 py-0.5 rounded text-xs transition-colors ${
                daysWindow === 28 ? 'bg-[#7A223B] text-white font-medium' : 'text-[#6B645D]'
              }`}
            >
              28 Hari
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="grid grid-cols-4 gap-1 pt-1">
          <button
            onClick={() => setActiveTab('energy')}
            className={`py-2 px-1 text-center rounded-xl text-xs flex flex-col items-center gap-1 transition-all ${
              activeTab === 'energy'
                ? 'bg-[#FAF3EE] text-[#965636] font-semibold border border-[#ECD4C4]'
                : 'text-[#6B645D] hover:bg-[#F7F2EB]'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span className="text-[11px]">Tenaga</span>
          </button>

          <button
            onClick={() => setActiveTab('mood')}
            className={`py-2 px-1 text-center rounded-xl text-xs flex flex-col items-center gap-1 transition-all ${
              activeTab === 'mood'
                ? 'bg-[#F6F3F9] text-[#47325B] font-semibold border border-[#D7CCE3]'
                : 'text-[#6B645D] hover:bg-[#F7F2EB]'
            }`}
          >
            <Smile className="w-4 h-4" />
            <span className="text-[11px]">Mood</span>
          </button>

          <button
            onClick={() => setActiveTab('symptoms')}
            className={`py-2 px-1 text-center rounded-xl text-xs flex flex-col items-center gap-1 transition-all ${
              activeTab === 'symptoms'
                ? 'bg-[#FCF3F5] text-[#7A223B] font-semibold border border-[#E8CCD6]'
                : 'text-[#6B645D] hover:bg-[#F7F2EB]'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span className="text-[11px]">Gejala</span>
          </button>

          <button
            onClick={() => setActiveTab('sleep')}
            className={`py-2 px-1 text-center rounded-xl text-xs flex flex-col items-center gap-1 transition-all ${
              activeTab === 'sleep'
                ? 'bg-[#F2F7F4] text-[#2E4C3E] font-semibold border border-[#CADDCF]'
                : 'text-[#6B645D] hover:bg-[#F7F2EB]'
            }`}
          >
            <Moon className="w-4 h-4" />
            <span className="text-[11px]">Tidur</span>
          </button>
        </div>
      </div>

      {/* Main Chart Card */}
      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB]">
        <div className="flex items-center justify-between text-xs text-[#7A726A]">
          <span className="font-medium text-[#242120]">
            Skala: 1 (Rendah / Ringan) hingga 5 (Tinggi / Ketara)
          </span>
          <span className="text-[11px] italic text-[#8A837E]">
            Ruang kosong = tiada rekod
          </span>
        </div>

        {/* Chart Visualization Bars */}
        <div className="h-48 pt-6 pb-4 flex items-end justify-between gap-1 border-b border-[#F0EAE2] relative">
          {/* Y-axis guidelines */}
          <div className="absolute inset-x-0 top-6 border-b border-dashed border-[#EAE3DA] pointer-events-none" />
          <div className="absolute inset-x-0 top-1/2 border-b border-dashed border-[#EAE3DA] pointer-events-none" />

          {mappedPoints.map((pt, idx) => {
            let val: number | null = null;
            let barColor = 'bg-[#7A223B]';

            if (activeTab === 'energy') {
              val = pt.energy;
              barColor = 'bg-[#C97A52]';
            } else if (activeTab === 'mood') {
              val = pt.mood ? moodNumericMap[pt.mood] || 3 : null;
              barColor = 'bg-[#8E74A6]';
            } else if (activeTab === 'symptoms') {
              val = pt.severity;
              barColor = 'bg-[#7A223B]';
            } else if (activeTab === 'sleep') {
              // Normalize sleep 4-10 hours to 1-5 scale
              val = pt.sleep ? Math.min(5, Math.max(1, Math.round((pt.sleep / 10) * 5))) : null;
              barColor = 'bg-[#4A6B5B]';
            }

            const heightPct = val !== null ? `${(val / 5) * 100}%` : '0%';

            return (
              <div
                key={pt.date}
                className="flex-1 flex flex-col items-center justify-end h-full group relative"
              >
                {/* Tooltip on hover */}
                {pt.hasData && (
                  <div className="absolute -top-9 z-20 hidden group-hover:flex flex-col items-center bg-[#242120] text-white text-[10px] py-1 px-2 rounded shadow-md whitespace-nowrap pointer-events-none">
                    <span>{formatShortMalayDate(pt.date)}</span>
                    <span className="font-semibold">
                      {activeTab === 'energy' && `Tenaga: ${pt.energy}/5`}
                      {activeTab === 'mood' && `Mood: ${pt.mood}`}
                      {activeTab === 'symptoms' && `Keterukan: ${pt.severity}/5`}
                      {activeTab === 'sleep' && `Tidur: ${pt.sleep} jam`}
                    </span>
                  </div>
                )}

                {/* Actual Bar or Missing Marker */}
                {val !== null ? (
                  <div
                    style={{ height: heightPct }}
                    className={`w-full max-w-[14px] rounded-t-sm transition-all duration-300 ${barColor} group-hover:brightness-110`}
                  />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E5DDD2] mb-1" title="Tiada catatan" />
                )}
              </div>
            );
          })}
        </div>

        {/* X-axis date labels */}
        <div className="flex justify-between text-[10px] text-[#8C847D] pt-1">
          <span>{formatShortMalayDate(mappedPoints[0].date)}</span>
          <span>{formatShortMalayDate(mappedPoints[Math.floor(mappedPoints.length / 2)].date)}</span>
          <span>Hari Ini ({formatShortMalayDate(today)})</span>
        </div>

        {/* Empty state guidance when no data recorded */}
        {recordedDaysCount === 0 && (
          <div className="p-4 rounded-xl bg-[#FAF6F2] border border-[#EAE1D5] text-center space-y-2">
            <p className="text-xs text-[#6B5E53] font-medium">
              Belum ada data pemerhatian untuk tempoh ini.
            </p>
            <p className="text-[11px] text-[#8A7E73]">
              Graf ini tidak akan memalsukan atau menginterpolasi data tanpa rekod sebenar.
            </p>
            {!isSampleData && (
              <button
                onClick={onLoadSampleData}
                className="inline-flex items-center gap-1.5 text-xs text-[#7A223B] font-medium bg-[#FAF0F3] px-3 py-1.5 rounded-lg border border-[#E8CCD6] hover:bg-[#F5E1E8] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Muat Data Contoh Ilustrasi (Untuk Semakan)</span>
              </button>
            )}
          </div>
        )}
      </div>

      <DisclaimerBox compact />
    </div>
  );
};
