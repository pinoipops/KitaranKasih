import React from 'react';
import {
  Activity,
  Calendar,
  GitCompare,
  HeartHandshake,
  History,
  LayoutDashboard,
  Lightbulb,
  Settings,
} from 'lucide-react';
import { UserSettings } from '../../types/cycle';
import { ActiveTab } from './BottomNav';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  settings: UserSettings;
  isSampleData: boolean;
  recordedCycleCount: number;
}

interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.ElementType;
}

const PRIMARY_NAV: NavItem[] = [
  { id: 'hari-ini',  label: 'Hari Ini',    icon: LayoutDashboard },
  { id: 'kalender',  label: 'Kalendar',    icon: Calendar },
  { id: 'graf',      label: 'Graf Gejala', icon: Activity },
];

const SUPPORT_NAV: NavItem[] = [
  { id: 'panduan',  label: 'Panduan Suami',    icon: Lightbulb },
  { id: 'pasangan', label: 'Catatan Pasangan', icon: HeartHandshake },
];

const ANALYTICS_NAV: NavItem[] = [
  { id: 'ringkasan',    label: 'Ringkasan Kitaran',    icon: History },
  { id: 'perbandingan', label: 'Perbandingan Kitaran', icon: GitCompare },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  settings,
  isSampleData,
  recordedCycleCount,
}) => {
  const wifeInitial = (settings.wifeName || 'S')[0].toUpperCase();

  return (
    <aside
      style={{
        gridRow: '1 / -1',
        width: '220px',
        background: '#1A0D08',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        borderRight: '1px solid rgba(255,255,255,.06)',
        flexShrink: 0,
      }}
    >
      {/* Brand */}
      <div
        style={{
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '0 16px',
          borderBottom: '1px solid rgba(255,255,255,.06)',
          flexShrink: 0,
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            background: '#7A223B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 4C9 4 7 6.5 7 9C7 13 12 17 12 17C12 17 17 13 17 9C17 6.5 15 4 12 4Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="rgba(255,255,255,.18)"
            />
            <circle cx="12" cy="9.5" r="2.3" fill="white" />
          </svg>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              fontFamily: "'Newsreader', serif",
              fontSize: '14px',
              fontWeight: 600,
              color: '#F5EDE8',
              letterSpacing: '-.1px',
            }}
          >
            KitaranKasih
          </span>
          {isSampleData && (
            <span
              style={{
                fontSize: '9px',
                fontWeight: 700,
                padding: '1px 5px',
                borderRadius: '4px',
                background: 'rgba(255,200,100,.15)',
                color: '#F0C070',
                border: '1px solid rgba(255,200,100,.2)',
              }}
            >
              Contoh
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '10px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1px',
        }}
      >
        <NavSection label="UTAMA" items={PRIMARY_NAV} activeTab={activeTab} onSelectTab={onSelectTab} />
        <NavSection label="SOKONGAN" items={SUPPORT_NAV} activeTab={activeTab} onSelectTab={onSelectTab} />
        <NavSection label="ANALITIK" items={ANALYTICS_NAV} activeTab={activeTab} onSelectTab={onSelectTab} />

        {/* Tetapan at bottom of nav */}
        <div style={{ marginTop: '6px', borderTop: '1px solid rgba(255,255,255,.06)', paddingTop: '8px' }}>
          <SidebarNavItem
            id="tetapan"
            label="Tetapan & Privasi"
            icon={Settings}
            isActive={activeTab === 'tetapan'}
            onSelect={onSelectTab}
          />
        </div>
      </nav>

      {/* Footer — couple card */}
      <div
        style={{
          padding: '10px 8px',
          borderTop: '1px solid rgba(255,255,255,.06)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 10px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,.04)',
          }}
        >
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: '#7A223B',
              color: 'white',
              fontSize: '11px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {wifeInitial}
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,.75)', lineHeight: 1.3 }}>
              {settings.wifeName} &amp; {settings.husbandName}
            </div>
            <div style={{ fontSize: '10px', color: '#8C7268' }}>
              {recordedCycleCount} kitaran direkodkan
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

/* ── Sub-components ── */

function NavSection({
  label,
  items,
  activeTab,
  onSelectTab,
}: {
  label: string;
  items: NavItem[];
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}) {
  return (
    <div style={{ marginBottom: '4px' }}>
      <div
        style={{
          fontSize: '9.5px',
          fontWeight: 700,
          color: '#8C7268',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          padding: '8px 10px 4px',
        }}
      >
        {label}
      </div>
      {items.map((item) => (
        <SidebarNavItem
          key={item.id}
          id={item.id}
          label={item.label}
          icon={item.icon}
          isActive={activeTab === item.id}
          onSelect={onSelectTab}
        />
      ))}
    </div>
  );
}

function SidebarNavItem({
  id,
  label,
  icon: Icon,
  isActive,
  onSelect,
}: {
  id: ActiveTab;
  label: string;
  icon: React.ElementType;
  isActive: boolean;
  onSelect: (tab: ActiveTab) => void;
}) {
  return (
    <button
      onClick={() => onSelect(id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '9px',
        width: '100%',
        padding: '8px 10px',
        borderRadius: '7px',
        background: isActive ? 'rgba(122,34,59,.30)' : 'transparent',
        color: isActive ? '#F5EDE8' : 'rgba(255,255,255,.45)',
        fontSize: '12.5px',
        fontWeight: isActive ? 600 : 500,
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        position: 'relative',
        transition: 'all .12s',
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,.07)';
          (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,.8)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
          (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,.45)';
        }
      }}
    >
      {/* Active left border */}
      {isActive && (
        <span
          style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            width: '3px',
            height: '18px',
            background: '#9E324E',
            borderRadius: '0 2px 2px 0',
          }}
        />
      )}
      <Icon
        style={{
          width: '15px',
          height: '15px',
          flexShrink: 0,
          opacity: isActive ? 1 : 0.8,
        }}
      />
      {label}
    </button>
  );
}
