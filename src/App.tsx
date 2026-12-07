import React, { useState } from 'react';
import {
  CalculatedCycleStatus,
  DailyLog,
  PartnerNote,
  PeriodEntry,
  UserSettings,
} from './types/cycle';
import {
  clearAllLocalData,
  DEFAULT_SETTINGS,
  getStoredDailyLogs,
  getStoredPartnerNotes,
  getStoredPeriods,
  getStoredSettings,
  isSampleDataActive,
  loadSampleEvaluationData,
  saveDailyLogs,
  savePartnerNotes,
  savePeriods,
  saveSettings,
} from './utils/storage';
import { calculateCycleStatus } from './utils/cycleCalculator';
import { getTodayISO } from './utils/dateUtils';
import { Header } from './components/layout/Header';
import { ActiveTab, BottomNav } from './components/layout/BottomNav';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { ViewportFrame } from './components/layout/ViewportFrame';
import { useBreakpoint } from './hooks/useBreakpoint';
import { OnboardingModal } from './components/screens/OnboardingModal';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { CalendarScreen } from './components/screens/CalendarScreen';
import { SummaryScreen } from './components/screens/SummaryScreen';
import { ChartsScreen } from './components/screens/ChartsScreen';
import { GuideScreen } from './components/screens/GuideScreen';
import { LogScreen } from './components/screens/LogScreen';
import { ComparisonScreen } from './components/screens/ComparisonScreen';
import { PartnerNotesScreen } from './components/screens/PartnerNotesScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';

export function App() {
  const [settings, setSettings] = useState<UserSettings>(getStoredSettings);
  const [periods, setPeriods] = useState<PeriodEntry[]>(getStoredPeriods);
  const [dailyLogs, setDailyLogs] = useState<DailyLog[]>(getStoredDailyLogs);
  const [partnerNotes, setPartnerNotes] = useState<PartnerNote[]>(getStoredPartnerNotes);
  const [isSampleData, setIsSampleData] = useState<boolean>(isSampleDataActive);

  const [activeTab, setActiveTab] = useState<ActiveTab>('hari-ini');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(() => {
    const s = getStoredSettings();
    const p = getStoredPeriods();
    return !s.hasCompletedOnboarding && p.length === 0;
  });

  const [selectedDateForLog, setSelectedDateForLog] = useState<string>(getTodayISO());
  const { isDesktop } = useBreakpoint();

  const today = getTodayISO();
  const status: CalculatedCycleStatus = calculateCycleStatus(periods, settings, today);
  const todayLog =
    dailyLogs.find((l) => l.date === today && l.author === 'isteri') ||
    dailyLogs.find((l) => l.date === today);

  const handleSavePeriod = (entry: PeriodEntry) => {
    setPeriods((prev) => {
      const existingIdx = prev.findIndex((p) => p.id === entry.id);
      let updated: PeriodEntry[];
      if (existingIdx >= 0) {
        updated = [...prev];
        updated[existingIdx] = entry;
      } else {
        updated = [...prev, entry];
      }
      savePeriods(updated);
      return updated;
    });
  };

  const handleDeletePeriod = (id: string) => {
    setPeriods((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      savePeriods(updated);
      return updated;
    });
  };

  const handleSaveDailyLog = (log: DailyLog) => {
    setDailyLogs((prev) => {
      const filtered = prev.filter((l) => !(l.date === log.date && l.author === log.author));
      const updated = [...filtered, log];
      saveDailyLogs(updated);
      return updated;
    });
  };

  const handleDeleteDailyLog = (dateStr: string, author?: 'isteri' | 'suami') => {
    setDailyLogs((prev) => {
      const updated = author
        ? prev.filter((l) => !(l.date === dateStr && l.author === author))
        : prev.filter((l) => l.date !== dateStr);
      saveDailyLogs(updated);
      return updated;
    });
  };

  const handleSavePartnerNote = (note: PartnerNote) => {
    setPartnerNotes((prev) => {
      const existingIdx = prev.findIndex((n) => n.id === note.id);
      let updated: PartnerNote[];
      if (existingIdx >= 0) {
        updated = [...prev];
        updated[existingIdx] = note;
      } else {
        updated = [note, ...prev];
      }
      savePartnerNotes(updated);
      return updated;
    });
  };

  const handleDeletePartnerNote = (id: string) => {
    setPartnerNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      savePartnerNotes(updated);
      return updated;
    });
  };

  const handleUpdateSettings = (newSettings: Partial<UserSettings>) => {
    const merged = { ...settings, ...newSettings };
    setSettings(merged);
    saveSettings(merged);
  };

  const handleTogglePartnerConsent = (consent: boolean) => {
    handleUpdateSettings({ partnerSharingConsent: consent });
  };

  const handleLoadSampleData = () => {
    const sample = loadSampleEvaluationData();
    setSettings(sample.settings);
    setPeriods(sample.periods);
    setDailyLogs(sample.dailyLogs);
    setPartnerNotes(sample.partnerNotes);
    setIsSampleData(true);
    setIsOnboardingOpen(false);
  };

  const handleClearSampleData = () => {
    clearAllLocalData();
    setSettings(DEFAULT_SETTINGS);
    setPeriods([]);
    setDailyLogs([]);
    setPartnerNotes([]);
    setIsSampleData(false);
  };

  const handleClearAllData = () => {
    clearAllLocalData();
    setSettings(DEFAULT_SETTINGS);
    setPeriods([]);
    setDailyLogs([]);
    setPartnerNotes([]);
    setIsSampleData(false);
  };

  const handleCompleteOnboarding = (
    newSettings: Partial<UserSettings>,
    initialPeriod?: PeriodEntry
  ) => {
    const merged = { ...settings, ...newSettings, hasCompletedOnboarding: true };
    setSettings(merged);
    saveSettings(merged);

    if (initialPeriod) {
      const updatedPeriods = [initialPeriod];
      setPeriods(updatedPeriods);
      savePeriods(updatedPeriods);
    }
    setIsOnboardingOpen(false);
  };

  const openQuickLogForDate = (dateStr: string = today) => {
    setSelectedDateForLog(dateStr);
    setActiveTab('catat');
  };

  const renderActiveScreen = () => (
    <>
      {activeTab === 'hari-ini' && (
        <DashboardScreen
          status={status}
          settings={settings}
          todayLog={todayLog}
          periods={periods}
          onOpenQuickLog={() => openQuickLogForDate(today)}
          onNavigateToCalendar={() => setActiveTab('kalender')}
          onNavigateToGuide={() => setActiveTab('panduan')}
          onNavigateToSummary={() => setActiveTab('ringkasan')}
        />
      )}

      {activeTab === 'kalender' && (
        <CalendarScreen
          periods={periods}
          dailyLogs={dailyLogs}
          settings={settings}
          onSavePeriod={handleSavePeriod}
          onDeletePeriod={handleDeletePeriod}
          onSelectDateToLog={(dateStr) => openQuickLogForDate(dateStr)}
        />
      )}

      {activeTab === 'ringkasan' && (
        <SummaryScreen
          periods={periods}
          settings={settings}
          onNavigateToCalendar={() => setActiveTab('kalender')}
        />
      )}

      {activeTab === 'graf' && (
        <ChartsScreen
          dailyLogs={dailyLogs}
          periods={periods}
          settings={settings}
          isSampleData={isSampleData}
          onOpenQuickLog={() => openQuickLogForDate(today)}
          onLoadSampleData={handleLoadSampleData}
          onClearSampleData={handleClearSampleData}
        />
      )}

      {activeTab === 'perbandingan' && (
        <ComparisonScreen
          periods={periods}
          dailyLogs={dailyLogs}
          settings={settings}
          onNavigateToCalendar={() => setActiveTab('kalender')}
        />
      )}

      {activeTab === 'panduan' && (
        <GuideScreen
          currentPhase={status.currentPhase}
          settings={settings}
        />
      )}

      {activeTab === 'catat' && (
        <LogScreen
          initialDate={selectedDateForLog}
          existingLogs={dailyLogs}
          settings={settings}
          onSaveLog={handleSaveDailyLog}
          onDeleteLog={handleDeleteDailyLog}
          onBack={() => setActiveTab('hari-ini')}
        />
      )}

      {activeTab === 'pasangan' && (
        <PartnerNotesScreen
          notes={partnerNotes}
          settings={settings}
          onSaveNote={handleSavePartnerNote}
          onDeleteNote={handleDeletePartnerNote}
          onToggleConsent={handleTogglePartnerConsent}
        />
      )}

      {activeTab === 'tetapan' && (
        <SettingsScreen
          settings={settings}
          isSampleData={isSampleData}
          onUpdateSettings={handleUpdateSettings}
          onLoadSampleData={handleLoadSampleData}
          onClearSampleData={handleClearSampleData}
          onClearAllData={handleClearAllData}
          onBack={() => setActiveTab('hari-ini')}
        />
      )}
    </>
  );

  if (isOnboardingOpen) {
    return (
      <ViewportFrame>
        <OnboardingModal
          isOpen={true}
          onComplete={handleCompleteOnboarding}
        />
      </ViewportFrame>
    );
  }

  if (isDesktop) {
    return (
      <div
        className="h-screen w-screen overflow-hidden bg-[#F8F7F4] text-[#262422]"
        style={{
          display: 'grid',
          gridTemplateColumns: '228px 1fr',
          gridTemplateRows: '56px 1fr',
        }}
      >
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          settings={settings}
          isSampleData={isSampleData}
          recordedCycleCount={status.recordedCycleCount}
        />

        <TopBar
          activeTab={activeTab}
          settings={settings}
          isSampleData={isSampleData}
          onOpenQuickLog={() => openQuickLogForDate(today)}
          onOpenSettings={() => setActiveTab('tetapan')}
        />

        <main className="overflow-y-auto bg-[#F8F7F4]">
          <div className="max-w-4xl mx-auto w-full px-6 py-4">
            {renderActiveScreen()}
          </div>
        </main>
      </div>
    );
  }

  return (
    <ViewportFrame>
      <Header
        settings={settings}
        isSampleData={isSampleData}
        onOpenQuickLog={() => openQuickLogForDate(today)}
        onOpenSettings={() => setActiveTab('tetapan')}
      />

      {(activeTab === 'graf' || activeTab === 'ringkasan' || activeTab === 'perbandingan') && (
        <div className="bg-[#F8F7F4] border-b border-[#E2E5DE] px-4 py-2 sticky top-[57px] z-20">
          <div className="flex bg-[#EEF1EC] p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => setActiveTab('graf')}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                activeTab === 'graf'
                  ? 'bg-white text-[#8C4A5E] shadow-xs font-semibold'
                  : 'text-[#696159] hover:text-[#262422]'
              }`}
            >
              Graf Gejala
            </button>
            <button
              onClick={() => setActiveTab('ringkasan')}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                activeTab === 'ringkasan'
                  ? 'bg-white text-[#8C4A5E] shadow-xs font-semibold'
                  : 'text-[#696159] hover:text-[#262422]'
              }`}
            >
              Ringkasan
            </button>
            <button
              onClick={() => setActiveTab('perbandingan')}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                activeTab === 'perbandingan'
                  ? 'bg-white text-[#8C4A5E] shadow-xs font-semibold'
                  : 'text-[#696159] hover:text-[#262422]'
              }`}
            >
              Perbandingan
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-x-hidden">
        {renderActiveScreen()}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
      />
    </ViewportFrame>
  );
}

export default App;