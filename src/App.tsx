import { ArrowLeft } from 'lucide-react';
import React, { useState } from 'react';
import {
  CalculatedCycleStatus,
  DailyLog,
  HusbandNote,
  PeriodEntry,
  UserSettings,
} from './types/cycle';
import {
  clearAllLocalData,
  DEFAULT_SETTINGS,
  getStoredDailyLogs,
  getStoredHusbandNotes,
  getStoredPeriods,
  getStoredSettings,
  isSampleDataActive,
  loadSampleEvaluationData,
  saveDailyLogs,
  saveHusbandNotes,
  savePeriods,
  saveSettings,
} from './utils/storage';
import { calculateCycleStatus } from './utils/cycleCalculator';
import { getUpcomingReminder } from './utils/patterns';
import { ActiveTab, canLogDaily, isTabAllowed, resolveRole } from './utils/navigation';
import { getTodayISO } from './utils/dateUtils';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { DesktopShell } from './components/layout/DesktopShell';
import { AppFooter } from './components/layout/AppFooter';
import { ViewportFrame } from './components/layout/ViewportFrame';
import { useBreakpoint } from './hooks/useBreakpoint';
import { OnboardingModal } from './components/screens/OnboardingModal';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { CalendarScreen } from './components/screens/CalendarScreen';
import { SummaryScreen } from './components/screens/SummaryScreen';
import { ChartsScreen } from './components/screens/ChartsScreen';
import { GuideScreen } from './components/screens/GuideScreen';
import { HusbandHomeScreen } from './components/screens/HusbandHomeScreen';
import { HusbandSituationScreen } from './components/screens/HusbandSituationScreen';
import { LogScreen } from './components/screens/LogScreen';
import { ComparisonScreen } from './components/screens/ComparisonScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';

export function App() {
  const [settings, setSettings] = useState<UserSettings>(getStoredSettings);
  const [periods, setPeriods] = useState<PeriodEntry[]>(getStoredPeriods);
  const [dailyLogs, setDailyLogs] = useState<DailyLog[]>(getStoredDailyLogs);
  const [husbandNotes, setHusbandNotes] = useState<HusbandNote[]>(getStoredHusbandNotes);
  const [isSampleData, setIsSampleData] = useState<boolean>(isSampleDataActive);

  const [requestedTab, setActiveTab] = useState<ActiveTab>('hari-ini');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(() => {
    const s = getStoredSettings();
    const p = getStoredPeriods();
    return !s.hasCompletedOnboarding && p.length === 0;
  });

  const [selectedDateForLog, setSelectedDateForLog] = useState<string>(getTodayISO());
  const { isDesktop } = useBreakpoint();

  const role = resolveRole(settings.role);
  const canLog = canLogDaily(settings.role);
  // A tab that the current role may not open (e.g. after switching role) falls back to the home screen.
  const activeTab: ActiveTab = isTabAllowed(settings.role, requestedTab) ? requestedTab : 'hari-ini';

  const today = getTodayISO();
  const status: CalculatedCycleStatus = calculateCycleStatus(periods, settings, today);
  const reminder =
    role === 'suami'
      ? getUpcomingReminder(status, husbandNotes, settings.remindersEnabled ?? true)
      : null;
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

  const handleSaveHusbandNote = (note: HusbandNote) => {
    setHusbandNotes((prev) => {
      const updated = [note, ...prev.filter((n) => n.id !== note.id)];
      saveHusbandNotes(updated);
      return updated;
    });
  };

  const handleDeleteHusbandNote = (id: string) => {
    setHusbandNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      saveHusbandNotes(updated);
      return updated;
    });
  };

  const handleUpdateSettings = (newSettings: Partial<UserSettings>) => {
    const merged = { ...settings, ...newSettings };
    setSettings(merged);
    saveSettings(merged);
  };

  const handleLoadSampleData = () => {
    const sample = loadSampleEvaluationData();
    setSettings(sample.settings);
    setPeriods(sample.periods);
    setDailyLogs(sample.dailyLogs);
    setIsSampleData(true);
    setIsOnboardingOpen(false);
  };

  const handleClearSampleData = () => {
    clearAllLocalData();
    setSettings(DEFAULT_SETTINGS);
    setPeriods([]);
    setDailyLogs([]);
    setHusbandNotes([]);
    setIsSampleData(false);
  };

  const handleClearAllData = () => {
    clearAllLocalData();
    setSettings(DEFAULT_SETTINGS);
    setPeriods([]);
    setDailyLogs([]);
    setHusbandNotes([]);
    setIsSampleData(false);
    setActiveTab('hari-ini');
    setIsOnboardingOpen(true);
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
      {role === 'suami' && activeTab !== 'hari-ini' && (
        <div className="px-4 pt-3">
          <button
            type="button"
            onClick={() => setActiveTab('hari-ini')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#8C4A5E] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Kembali ke Perjalanan
          </button>
        </div>
      )}

      {activeTab === 'hari-ini' && role === 'suami' && (
        <HusbandHomeScreen
          status={status}
          settings={settings}
          reminder={reminder}
          onNavigateToCalendar={() => setActiveTab('kalender')}
          onNavigateToSituation={() => setActiveTab('situasi')}
          onNavigateToGuide={() => setActiveTab('panduan')}
        />
      )}

      {activeTab === 'hari-ini' && role !== 'suami' && (
        <DashboardScreen
          status={status}
          settings={settings}
          todayLog={todayLog}
          periods={periods}
          onOpenQuickLog={() => openQuickLogForDate(today)}
          canLog={canLog}
          onNavigateToCalendar={() => setActiveTab('kalender')}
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
          canLog={canLog}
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

      {activeTab === 'situasi' && (
        <HusbandSituationScreen
          periods={periods}
          settings={settings}
          status={status}
          notes={husbandNotes}
          onSaveNote={handleSaveHusbandNote}
          onDeleteNote={handleDeleteHusbandNote}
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
        status={status}
        isSampleData={isSampleData}
        canLog={canLog}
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
        canLog={canLog}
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
        <AppFooter />
      </main>

      <BottomNav
        role={role}
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
      />
    </ViewportFrame>
  );
}

export default App;