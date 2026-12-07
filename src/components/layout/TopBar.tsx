import React from 'react';
import { Plus, Settings } from 'lucide-react';
import { UserSettings } from '../../types/cycle';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { ActiveTab } from './BottomNav';

interface TopBarProps {
  activeTab: ActiveTab;
  settings: UserSettings;
  isSampleData: boolean;
  onOpenQuickLog: () => void;
  onOpenSettings: () => void;
}

const TAB_TITLES: Record<ActiveTab, string> = {
  'hari-ini':     'Hari Ini',
  'kalender':     'Kalendar',
  'graf':         'Graf Gejala',
  'panduan':      'Panduan Empati Suami',
  'catat':        'Catat Pemerhatian',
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
  onOpenSettings,
}) => {
  const todayStr = formatMalayDate(getTodayISO(), true);
  const screenTitle = TAB_TITLES[activeTab] ?? 'KitaranKasih';

  return (
    <header
      style={{
        gridColumn: '2 / -1',
        height: '56px',
        background: '#FAF8F5',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: '16px',
        borderBottom: '1px solid #EAE3DA',
        boxShadow: '0 1px 3px rgba(45,40,36,0.06)',
        flexShrink: 0,
      }}
    >
      {/* Left — date + title */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ fontSize: '11px', color: '#7A726A', fontWeight: 500 }}>
            {todayStr}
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
            fontFamily: "'Newsreader', serif",
            fontSize: '17px',
            fontWeight: 600,
            color: '#242120',
            letterSpacing: '-.2px',
            lineHeight: 1.2,
          }}
        >
          {screenTitle}
        </div>
      </div>

      {/* Right — actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={onOpenSettings}
          aria-label="Tetapan"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            background: 'transparent',
            border: '1px solid #EAE3DA',
            color: '#7A726A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all .12s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = '#F2ECE4';
            (e.currentTarget as HTMLButtonElement).style.color = '#242120';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            (e.currentTarget as HTMLButtonElement).style.color = '#7A726A';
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
            background: '#7A223B',
            color: 'white',
            fontSize: '12.5px',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            transition: 'background .12s',
            boxShadow: '0 1px 3px rgba(122,34,59,0.15)',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#5E182C'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#7A223B'; }}
        >
          <Plus style={{ width: '14px', height: '14px' }} />
          Catat Hari Ini
        </button>
      </div>
    </header>
  );
};
