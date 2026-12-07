import React from 'react';
import { Calendar, Heart, Settings, Sparkles } from 'lucide-react';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { UserSettings } from '../../types/cycle';

interface HeaderProps {
  settings: UserSettings;
  onOpenSettings: () => void;
  onOpenQuickLog: () => void;
  onOpenCalendar: () => void;
  isSampleData: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  settings: _settings,
  onOpenSettings,
  onOpenQuickLog,
  onOpenCalendar,
  isSampleData,
}) => {
  const todayStr = formatMalayDate(getTodayISO(), true);

  return (
    <header className="sticky top-0 z-30 h-[66px] flex items-center bg-[#F8F7F4]/90 backdrop-blur-md border-b border-[#E2E5DE] px-4 transition-all shadow-sm">
      <div className="max-w-md w-full mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 shrink-0 max-[400px]:hidden rounded-xl bg-[#8C4A5E] flex items-center justify-center text-white shadow-sm">
            <Heart className="w-4 h-4 fill-current text-[#F9EFF2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-brand text-xl leading-tight text-[#8C4A5E]">
                KitaranKasih
              </span>
              {isSampleData && (
                <span className="text-xs px-1.5 py-0.2 rounded bg-[#FAF0E6] text-[#8C5D39] border border-[#ECDCCB] font-medium">
                  Contoh
                </span>
              )}
            </div>
            <p className="text-xs text-[#6B645D] whitespace-nowrap">
              <span>Hari ini {todayStr}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCalendar}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-[#6E6760] hover:text-[#8C4A5E] hover:bg-[#EEF1EC] border border-transparent hover:border-[#E5DDD2] transition-colors"
            title="Lihat Kalendar"
            aria-label="Lihat Kalendar"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenQuickLog}
            className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-[13px] font-medium bg-[#F7EDF0] text-[#8C4A5E] border border-[#E3C7D0] hover:bg-[#F5E1E8] transition-colors"
            title="Jurnal Hari Ini"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Jurnal</span>
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-[#6E6760] hover:text-[#262422] hover:bg-[#EEF1EC] border border-transparent hover:border-[#E5DDD2] transition-colors"
            title="Tetapan & Privasi"
            aria-label="Buka Tetapan"
          >
            <Settings className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
