import React from 'react';
import { Calendar as CalendarIcon, Heart, Settings, SlidersHorizontal, Sparkles } from 'lucide-react';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { UserSettings } from '../../types/cycle';

interface HeaderProps {
  settings: UserSettings;
  onOpenSettings: () => void;
  onOpenQuickLog: () => void;
  isSampleData: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  onOpenSettings,
  onOpenQuickLog,
  isSampleData,
}) => {
  const todayStr = formatMalayDate(getTodayISO(), true);

  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#ECE4DB] px-4 py-3 transition-all">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#7A223B] flex items-center justify-center text-white shadow-xs">
            <Heart className="w-4 h-4 fill-current text-[#F9EFF2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-base font-semibold tracking-tight text-[#242120]">
                Teman Kitaran
              </span>
              {isSampleData && (
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#FAF0E6] text-[#8C5D39] border border-[#ECDCCB] font-medium">
                  Contoh
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#78716A] flex items-center gap-1">
              <span>{todayStr}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenQuickLog}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FAF0F3] text-[#7A223B] border border-[#EACCD6] hover:bg-[#F5E1E8] transition-colors"
            title="Catat Hari Ini"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Catat</span>
          </button>
          <button
            onClick={onOpenSettings}
            className="p-1.5 rounded-lg text-[#6E6760] hover:text-[#242120] hover:bg-[#F2ECE4] border border-transparent hover:border-[#E5DDD2] transition-colors"
            title="Tetapan & Privasi"
            aria-label="Buka Tetapan"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
