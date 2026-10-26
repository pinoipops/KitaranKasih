import React, { useEffect, useState } from 'react';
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
  setSampleDataActive,
} from './utils/storage';
import { calculateCycleStatus } from './utils/cycleCalculator';
import { getTodayISO } from './utils/dateUtils';
import { Header } from './components/layout/Header';
import { ActiveTab, BottomNav } from './components/layout/BottomNav';
import { ViewportFrame } from './components/layout/ViewportFrame';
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

  // Sub-navigation selector for views that share sections
  // E.g., when in Graf, allow switching between Graf, Ringkasan, and Perbandingan
  const [analyticsSubTab, setAnalyticsSubTab] = useState<'graf' | 'ringkasan' | 'perbandingan'>('graf');

  const today = getTodayISO();
  const status: CalculatedCycleStatus = calculateCycleStatus(periods, settings, today);
  const todayLog = dailyLogs.find((l) => l.date === today);

  // Period management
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

  // Daily log management
  const handleSaveDailyLog = (log: DailyLog) => {
    setDailyLogs((prev) => {
      const filtered = prev.filter((l) => l.date !== log.date);
      const updated = [...filtered, log];
      saveDailyLogs(updated);
      return updated;
    });
  };

  const handleDeleteDailyLog = (dateStr: string) => {
    setDailyLogs((prev) => {
      const updated = prev.filter((l) => l.date !== dateStr);
      saveDailyLogs(updated);
      return updated;
    });
  };

  // Partner note management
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

  // Settings update
  const handleUpdateSettings = (newSettings: Partial<UserSettings>) => {
    const merged = { ...settings, ...newSettings };
    setSettings(merged);
    saveSettings(merged);
  };

  const handleTogglePartnerConsent = (consent: boolean) => {
    handleUpdateSettings({ partnerSharingConsent: consent });
  };

  // Sample data loader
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

  // Onboarding completion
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

  // Quick navigation helpers
  const openQuickLogForDate = (dateStr: string = today) => {
    setSelectedDateForLog(dateStr);
    setActiveTab('catat');
  };

  // First-time users see the dedicated welcome landing screen
  if (isOnboardingOpen) {
    return (
      <ViewportFrame>
        <OnboardingModal
          isOpen={true}
          onComplete={handleCompleteOnboarding}
          onLoadSampleData={handleLoadSampleData}
        />
      </ViewportFrame>
    );
  }

  return (
    <ViewportFrame>
      {/* Top Header */}
      <Header
        settings={settings}
        isSampleData={isSampleData}
        onOpenQuickLog={() => openQuickLogForDate(today)}
        onOpenSettings={() => setActiveTab('tetapan')}
      />

      {/* Secondary Sub-Tabs for Analytics when in 'graf' or 'ringkasan' or 'perbandingan' */}
      {(activeTab === 'graf' || activeTab === 'ringkasan' || activeTab === 'perbandingan') && (
        <div className="bg-[#FAF8F5] border-b border-[#EAE3DA] px-4 py-2 sticky top-[57px] z-20">
          <div className="flex bg-[#F2ECE4] p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => {
                setAnalyticsSubTab('graf');
                setActiveTab('graf');
              }}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                activeTab === 'graf'
                  ? 'bg-white text-[#7A223B] shadow-xs font-semibold'
                  : 'text-[#696159] hover:text-[#242120]'
              }`}
            >
              Graf Gejala
            </button>
            <button
              onClick={() => {
                setAnalyticsSubTab('ringkasan');
                setActiveTab('ringkasan');
              }}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                activeTab === 'ringkasan'
                  ? 'bg-white text-[#7A223B] shadow-xs font-semibold'
                  : 'text-[#696159] hover:text-[#242120]'
              }`}
            >
              Ringkasan
            </button>
            <button
              onClick={() => {
                setAnalyticsSubTab('perbandingan');
                setActiveTab('perbandingan');
              }}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                activeTab === 'perbandingan'
                  ? 'bg-white text-[#7A223B] shadow-xs font-semibold'
                  : 'text-[#696159] hover:text-[#242120]'
              }`}
            >
              Perbandingan
            </button>
          </div>
        </div>
      )}

      {/* Screen Views */}
      <main className="flex-1 overflow-x-hidden">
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
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
      />

      {/* Onboarding Flow Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onComplete={handleCompleteOnboarding}
        onLoadSampleData={handleLoadSampleData}
      />
    </ViewportFrame>
  );
}

export default App;
