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
import { DesktopShell } from './components/layout/DesktopShell';
import { AppFooter } from './components/layout/AppFooter';
import { ViewportFrame } from './components/layout/ViewportFrame';
import { useBreakpoint } from './hooks/useBreakpoint';
import { useToday } from './hooks/useToday';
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

  const today = useToday();
  const status: CalculatedCycleStatus = calculateCycleStatus(periods, settings, today);
  const todayLog =
    dailyLogs.find((l) => l.date === today && l.author === 'isteri') ||
    dailyLogs.find((l) => l.date === today);

  // State updaters stay pure; each handler computes the next list once, then sets and persists it.
  const handleSavePeriod = (entry: PeriodEntry) => {
    const existingIdx = periods.findIndex((p) => p.id === entry.id);
    const updated =
      existingIdx >= 0 ? periods.map((p, i) => (i === existingIdx ? entry : p)) : [...periods, entry];
    setPeriods(updated);
    savePeriods(updated);
  };

  const handleDeletePeriod = (id: string) => {
    const updated = periods.filter((p) => p.id !== id);
    setPeriods(updated);
    savePeriods(updated);
  };

  const handleSaveDailyLog = (log: DailyLog) => {
    const updated = [...dailyLogs.filter((l) => !(l.date === log.date && l.author === log.author)), log];
    setDailyLogs(updated);
    saveDailyLogs(updated);
  };

  const handleDeleteDailyLog = (dateStr: string, author?: 'isteri' | 'suami') => {
    const updated = author
      ? dailyLogs.filter((l) => !(l.date === dateStr && l.author === author))
      : dailyLogs.filter((l) => l.date !== dateStr);
    setDailyLogs(updated);
    saveDailyLogs(updated);
  };

  const handleSavePartnerNote = (note: PartnerNote) => {
    const existingIdx = partnerNotes.findIndex((n) => n.id === note.id);
    const updated =
      existingIdx >= 0 ? partnerNotes.map((n, i) => (i === existingIdx ? note : n)) : [note, ...partnerNotes];
    setPartnerNotes(updated);
    savePartnerNotes(updated);
  };

  const handleDeletePartnerNote = (id: string) => {
    const updated = partnerNotes.filter((n) => n.id !== id);
    setPartnerNotes(updated);
    savePartnerNotes(updated);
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
    initialPeriod?: PeriodEntry,
    destination?: ActiveTab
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
    if (destination) setActiveTab(destination);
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
          onSaveLog={handleSaveDailyLog}
          onNavigateToGuide={() => setActiveTab('panduan')}
          onNavigateToSummary={() => setActiveTab('ringkasan')}
          onNavigateToCalendar={() => setActiveTab('kalender')}
          today={today}
          isSampleData={isSampleData}
          recordCount={periods.length + dailyLogs.length}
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
      <DesktopShell
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        settings={settings}
        periods={periods}
        dailyLogs={dailyLogs}
        partnerNotes={partnerNotes}
        status={status}
        isSampleData={isSampleData}
        onOpenQuickLog={() => openQuickLogForDate(today)}
        onOpenSettings={() => setActiveTab('tetapan')}
      >
        {renderActiveScreen()}
      </DesktopShell>
    );
  }

  return (
    <ViewportFrame>
      <Header
        settings={settings}
        isSampleData={isSampleData}
        onOpenQuickLog={() => openQuickLogForDate(today)}
        onOpenCalendar={() => setActiveTab('kalender')}
        onOpenSettings={() => setActiveTab('tetapan')}
      />

      {(activeTab === 'graf' || activeTab === 'ringkasan' || activeTab === 'perbandingan') && (
        <div className="bg-[#F8F7F4] border-b border-[#E2E5DE] px-4 py-2 sticky top-[66px] z-20">
          <div role="tablist" aria-label="Analitik" className="flex bg-[#EEF1EC] p-1 rounded-xl text-[13px] font-medium">
            {(
              [
                ['graf', 'Graf Gejala'],
                ['ringkasan', 'Ringkasan'],
                ['perbandingan', 'Perbandingan'],
              ] as Array<[ActiveTab, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 min-h-10 rounded-lg text-center transition-all ${
                  activeTab === id
                    ? 'bg-white text-[#8C4A5E] shadow-xs font-semibold'
                    : 'text-[#5C564F] hover:text-[#262422]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="flex-1 overflow-x-hidden">
        {renderActiveScreen()}
        <AppFooter showDisclaimer={activeTab === 'tetapan'} />
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
      />
    </ViewportFrame>
  );
}

export default App;