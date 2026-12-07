import React from 'react';
import { Calendar, Plus, Settings } from 'lucide-react';
import { UserSettings } from '../../types/cycle';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { ActiveTab } from './BottomNav';

interface TopBarProps {
  activeTab: ActiveTab;
  settings: UserSettings;
  isSampleData: boolean;
  onOpenQuickLog: () => void;
  onOpenCalendar: () => void;
  onOpenSettings: () => void;
}

const TAB_TITLES: Record<ActiveTab, string> = {
  'hari-ini':     'Hari Ini',
  'kalender':     'Kalendar',
  'graf':         'Graf Gejala',
  // 'catat' is the daily journal (Jurnal), matching the header button
  'panduan':      'Panduan Empati Suami',
  'catat':        'Jurnal Harian',
  'ringkasan':    'Ringkasan Kitaran',
  'perbandingan': 'Perbandingan Kitaran',
  'pasangan':     'Catatan Pasangan',
  'tetapan':      'Tetapan & Privasi',
};

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  settings: _settings,
  isSampleData,
  onOpenQuickLog,
  onOpenCalendar,
  onOpenSettings,
}) => {
  const todayStr = formatMalayDate(getTodayISO(), true);
  const screenTitle = TAB_TITLES[activeTab] ?? 'KitaranKasih';

  return (
    <header
      style={{
        gridColumn: '2 / -1',
        height: '56px',
        background: '#F8F7F4',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: '16px',
        borderBottom: '1px solid #E2E5DE',
        flexShrink: 0,
      }}
    >
      {/* Left — date + title */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ fontSize: '11px', color: '#7A726A', fontWeight: 500 }}>
            {/* The "Hari Ini" title already says it on that tab, so don't repeat it. */}
            {activeTab === 'hari-ini' ? todayStr : `Hari ini ${todayStr}`}
          </div>
          {isSampleData && (
            <span
              style={{
                fontSize: '9.5px',
                fontWeight: 700,
                padding: '1px 6px',
                borderRadius: '4px',
                background: '#FFF6EB',
                color: '#8A561E',
                border: '1px solid #F0DCB8',
              }}
            >
              Data Contoh
            </span>
          )}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '22px',
            fontWeight: 400,
            color: '#262422',
            letterSpacing: 0,
            lineHeight: 1.15,
          }}
        >
          {screenTitle}
        </div>
      </div>

      {/* Right — actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={onOpenCalendar}
          aria-label="Lihat Kalendar"
          title="Lihat Kalendar"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            background: '#FFFFFF',
            border: '1px solid #E2E5DE',
            color: '#5C5854',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all .12s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = '#EEF1EC';
            (e.currentTarget as HTMLButtonElement).style.color = '#262422';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = '#FFFFFF';
            (e.currentTarget as HTMLButtonElement).style.color = '#5C5854';
          }}
        >
          <Calendar style={{ width: '15px', height: '15px' }} />
        </button>

        <button
          onClick={onOpenSettings}
          aria-label="Tetapan"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            background: '#FFFFFF',
            border: '1px solid #E2E5DE',
            color: '#5C5854',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all .12s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = '#EEF1EC';
            (e.currentTarget as HTMLButtonElement).style.color = '#262422';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = '#FFFFFF';
            (e.currentTarget as HTMLButtonElement).style.color = '#5C5854';
          }}
        >
          <Settings style={{ width: '15px', height: '15px' }} />
        </button>

        <button
          onClick={onOpenQuickLog}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '8px',
            background: '#8C4A5E',
            color: 'white',
            fontSize: '12.5px',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            transition: 'background .12s',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#753B4D'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#8C4A5E'; }}
        >
          <Plus style={{ width: '14px', height: '14px' }} />
          Jurnal Hari Ini
        </button>
      </div>
    </header>
  );
};
