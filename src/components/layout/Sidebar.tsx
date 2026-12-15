import React from 'react';
import {
  Activity,
  BookOpen,
  Calendar,
  Edit2,
  GitCompare,
  History,
  LayoutDashboard,
  MessageCircle,
  Settings,
} from 'lucide-react';
import { UserRole, UserSettings } from '../../types/cycle';
import { resolveRole } from '../../utils/navigation';
import { ActiveTab } from './BottomNav';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  settings: UserSettings;
  role?: UserRole;
  isSampleData: boolean;
  recordedCycleCount: number;
}

interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.ElementType;
}

const HOME: NavItem = { id: 'hari-ini', label: 'Hari Ini', icon: LayoutDashboard };
const CALENDAR: NavItem = { id: 'kalender', label: 'Kalendar', icon: Calendar };
const HUSBAND_HOME_ITEM: NavItem = { id: 'hari-ini', label: 'Perjalanan', icon: LayoutDashboard };
const HUSBAND_MAP_ITEM: NavItem = { id: 'kalender', label: 'Peta', icon: Calendar };

const SECTIONS: Record<UserRole, Array<{ label: string; items: NavItem[] }>> = {
  suami: [
    {
      label: 'UTAMA',
      items: [HUSBAND_HOME_ITEM, HUSBAND_MAP_ITEM, { id: 'situasi', label: 'Catatan', icon: MessageCircle }],
    },
    { label: 'BEKAL', items: [{ id: 'panduan', label: 'Bekal', icon: BookOpen }] },
  ],
  isteri: [
    {
      label: 'UTAMA',
      items: [
        HOME,
        CALENDAR,
        { id: 'catat', label: 'Jurnal Harian', icon: Edit2 },
        { id: 'graf', label: 'Graf Gejala', icon: Activity },
      ],
    },
    {
      label: 'ANALITIK',
      items: [
        { id: 'ringkasan', label: 'Ringkasan Kitaran', icon: History },
        { id: 'perbandingan', label: 'Perbandingan Kitaran', icon: GitCompare },
      ],
    },
  ],
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  settings,
  role,
  isSampleData,
  recordedCycleCount,
}) => {
  const wifeInitial = (settings.wifeName || 'S')[0].toUpperCase();

  return (
    <aside
      style={{
        gridRow: '1 / -1',
        width: '228px',
        background: '#EEF1EC',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        borderRight: '1px solid #E2E5DE',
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
          borderBottom: '1px solid #E2E5DE',
          flexShrink: 0,
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            background: '#8C4A5E',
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
              fontFamily: 'var(--font-brand)',
              fontSize: '21px',
              fontWeight: 700,
              color: '#8C4A5E',
              letterSpacing: 0,
              lineHeight: 1.1,
            }}
          >
            KitaranKasih
          </span>
          {isSampleData && (
            <span
              style={{
                fontSize: '9.5px',
                fontWeight: 600,
                padding: '1px 6px',
                borderRadius: '6px',
                background: '#F7EDF0',
                color: '#8C4A5E',
                border: '1px solid #E3C7D0',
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
          padding: '12px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}
      >
        {SECTIONS[resolveRole(role)].map((section) => (
          <NavSection
            key={section.label}
            label={section.label}
            items={section.items}
            activeTab={activeTab}
            onSelectTab={onSelectTab}
          />
        ))}

        {/* Tetapan at bottom of nav */}
        <div style={{ marginTop: '6px', borderTop: '1px solid #E2E5DE', paddingTop: '8px' }}>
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
          padding: '10px',
          borderTop: '1px solid #E2E5DE',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '9px 10px',
            borderRadius: '10px',
            background: '#FFFFFF',
            border: '1px solid #E2E5DE',
          }}
        >
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: '#8C4A5E',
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
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#262422', lineHeight: 1.3 }}>
              {settings.wifeName} &amp; {settings.husbandName}
            </div>
            <div style={{ fontSize: '10px', color: '#5C5854' }}>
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
          fontSize: '10px',
          fontWeight: 700,
          color: '#857F79',
          letterSpacing: '0.06em',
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
        borderRadius: '10px',
        background: isActive ? '#F7EDF0' : 'transparent',
        color: isActive ? '#8C4A5E' : '#5C5854',
        fontSize: '12.5px',
        fontWeight: isActive ? 600 : 500,
        border: isActive ? '1px solid #E3C7D0' : '1px solid transparent',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all .15s',
      }}
      className={`group transition-all duration-150 ${!isActive ? 'hover:!bg-[#E5EAE1] hover:!text-[#262422]' : ''}`}
    >
      <Icon
        style={{
          width: '15px',
          height: '15px',
          flexShrink: 0,
          opacity: isActive ? 1 : 0.85,
        }}
      />
      {label}
    </button>
  );
}
