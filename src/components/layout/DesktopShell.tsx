import React from 'react';
import {
  CalculatedCycleStatus,
  DailyLog,
  PartnerNote,
  PeriodEntry,
  UserSettings,
} from '../../types/cycle';
import { ActiveTab } from './BottomNav';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { RightPanel } from './RightPanel';
import { AppFooter } from './AppFooter';

interface DesktopShellProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  settings: UserSettings;
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  partnerNotes: PartnerNote[];
  status: CalculatedCycleStatus;
  isSampleData: boolean;
  onOpenQuickLog: () => void;
  onOpenSettings: () => void;
  children: React.ReactNode;
}

/**
 * Desktop command-centre layout: sidebar | main | right panel under a top bar.
 * Sidebar and TopBar position themselves in the grid (rows/columns).
 */
export const DesktopShell: React.FC<DesktopShellProps> = ({
  activeTab,
  onSelectTab,
  settings,
  periods,
  dailyLogs,
  partnerNotes,
  status,
  isSampleData,
  onOpenQuickLog,
  onOpenSettings,
  children,
}) => (
  <div
    className="h-screen w-screen overflow-hidden bg-[#F8F7F4] text-[#262422]"
    style={{
      display: 'grid',
      gridTemplateColumns: '228px minmax(0, 1fr) 300px',
      gridTemplateRows: '56px minmax(0, 1fr)',
    }}
  >
    <Sidebar
      activeTab={activeTab}
      onSelectTab={onSelectTab}
      settings={settings}
      isSampleData={isSampleData}
      recordedCycleCount={status.recordedCycleCount}
    />

    <TopBar
      activeTab={activeTab}
      settings={settings}
      isSampleData={isSampleData}
      onOpenQuickLog={onOpenQuickLog}
      onOpenCalendar={() => onSelectTab('kalender')}
      onOpenSettings={onOpenSettings}
    />

    <main className="overflow-y-auto bg-[#F8F7F4]" style={{ gridRow: '2', gridColumn: '2' }}>
      <div className="max-w-3xl mx-auto w-full px-6 py-4">
        {children}
        <AppFooter showDisclaimer={activeTab === 'tetapan'} />
      </div>
    </main>

    <RightPanel
      periods={periods}
      dailyLogs={dailyLogs}
      partnerNotes={partnerNotes}
      settings={settings}
      status={status}
      onNavigateToCalendar={() => onSelectTab('kalender')}
      onOpenQuickLog={onOpenQuickLog}
    />
  </div>
);
