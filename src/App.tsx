import React, { lazy, Suspense, useEffect, useState } from 'react';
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
import { TAB_TITLES } from './components/layout/tabTitles';
import { ViewportFrame } from './components/layout/ViewportFrame';
import { useBreakpoint } from './hooks/useBreakpoint';
import { useToday } from './hooks/useToday';
import { OnboardingModal } from './components/screens/OnboardingModal';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { LogScreen } from './components/screens/LogScreen';
import { PartnerNotesScreen } from './components/screens/PartnerNotesScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { SharedView } from './components/screens/SharedView';
import { parseShareHash } from './utils/shareLink';

const CalendarScreen = lazy(() => import('./components/screens/CalendarScreen').then((m) => ({ default: m.CalendarScreen })));
const SummaryScreen = lazy(() => import('./components/screens/SummaryScreen').then((m) => ({ default: m.SummaryScreen })));
const ChartsScreen = lazy(() => import('./components/screens/ChartsScreen').then((m) => ({ default: m.ChartsScreen })));
const GuideScreen = lazy(() => import('./components/screens/GuideScreen').then((m) => ({ default: m.GuideScreen })));
const ComparisonScreen = lazy(() => import('./components/screens/ComparisonScreen').then((m) => ({ default: m.ComparisonScreen })));

const ScreenFallback = () => (
  <div className="p-8 text-center text-sm text-ink-3" role="status">
    Memuatkan...
  </div>
);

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

  // A link from the wife ("#kongsi=...") opens a read-only view and never touches this device's own data.
  const [shared, setShared] = useState(() => parseShareHash(window.location.hash));
  useEffect(() => {
    const onHashChange = () => setShared(parseShareHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const closeSharedView = () => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setShared(null);
  };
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
    <Suspense fallback={<ScreenFallback />}>
      <h1 className="sr-only">{TAB_TITLES[activeTab]}</h1>
      {activeTab === 'hari-ini' && (
        <DashboardScreen
          status={status}
          settings={settings}
          todayLog={todayLog}
          periods={periods}
          partnerNotes={partnerNotes}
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
          periods={periods}
          partnerNotes={partnerNotes}
          today={today}
          isSampleData={isSampleData}
          onUpdateSettings={handleUpdateSettings}
          onLoadSampleData={handleLoadSampleData}
          onClearSampleData={handleClearSampleData}
          onClearAllData={handleClearAllData}
          onBack={() => setActiveTab('hari-ini')}
        />
      )}
    </Suspense>
  );

  if (shared) {
    return <SharedView snapshot={shared} today={today} onClose={closeSharedView} />;
  }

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
        <div className="bg-paper border-b border-line px-4 py-2 sticky top-[66px] z-20">
          <div role="tablist" aria-label="Analitik" className="flex bg-mist p-1 rounded-xl text-[13px] font-medium">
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
                className={`flex-1 min-h-11 rounded-lg text-center transition-all ${
                  activeTab === id
                    ? 'bg-white text-plum shadow-xs font-semibold'
                    : 'text-ink-3 hover:text-ink'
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