import React, { useState } from 'react';
import {
  BarChart3,
  Calendar,
  GitCompare,
  HeartHandshake,
  History,
  Home,
  Lightbulb,
  MoreHorizontal,
  Settings,
  X,
} from 'lucide-react';

export type ActiveTab =
  | 'hari-ini'
  | 'kalender'
  | 'ringkasan'
  | 'graf'
  | 'panduan'
  | 'catat'
  | 'perbandingan'
  | 'pasangan'
  | 'tetapan';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  // Five approved primary tabs matching mockup
  const primaryTabs: Array<{
    id: 'hari-ini' | 'kalender' | 'graf' | 'panduan' | 'lagi';
    label: string;
    icon: React.ElementType;
  }> = [
    { id: 'hari-ini', label: 'Hari ini', icon: Home },
    { id: 'kalender', label: 'Kalendar', icon: Calendar },
    { id: 'graf', label: 'Graf', icon: BarChart3 },
    { id: 'panduan', label: 'Panduan', icon: Lightbulb },
    { id: 'lagi', label: 'Lagi', icon: MoreHorizontal },
  ];

  // Secondary destinations accessible via the "Lagi" sheet
  const moreItems: Array<{
    id: ActiveTab;
    label: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
  }> = [
    {
      id: 'tetapan',
      label: 'Tetapan & Privasi',
      description: 'Profil kitaran, kawalan perkongsian & sandaran',
      icon: Settings,
    },
    {
      id: 'pasangan',
      label: 'Catatan Pasangan',
      description: 'Refleksi peribadi & penghargaan kasih',
      icon: HeartHandshake,
    },
    {
      id: 'perbandingan',
      label: 'Perbandingan Kitaran',
      description: 'Pola berulang merentasi beberapa kitaran',
      icon: GitCompare,
    },
    {
      id: 'ringkasan',
      label: 'Ringkasan Kitaran',
      description: 'Statistik purata 3-kitaran & sejarah lengkap',
      icon: History,
    },
  ];

  const handleTabClick = (tabId: 'hari-ini' | 'kalender' | 'graf' | 'panduan' | 'lagi') => {
    if (tabId === 'lagi') {
      setIsMoreMenuOpen(!isMoreMenuOpen);
    } else {
      setIsMoreMenuOpen(false);
      onSelectTab(tabId as ActiveTab);
    }
  };

  const handleSelectMoreItem = (itemTab: ActiveTab) => {
    setIsMoreMenuOpen(false);
    onSelectTab(itemTab);
  };

  // Determine if active screen belongs to secondary "Lagi" menu
  const isSecondaryActive = ['tetapan', 'pasangan', 'perbandingan', 'ringkasan'].includes(activeTab);

  return (
    <>
      {/* Secondary Bottom Sheet for "Lagi" */}
      {isMoreMenuOpen && (
        <div className="fixed inset-0 z-45 flex items-end justify-center bg-black/30 backdrop-blur-xs animate-in fade-in">
          <div
            className="fixed inset-0"
            onClick={() => setIsMoreMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-md bg-[#FAF8F5] rounded-t-2xl border-t border-x border-[#EAE3DA] shadow-[0_-4px_24px_-4px_rgba(45,40,36,0.12)] p-5 mb-[58px] z-10 animate-in slide-in-from-bottom-5">
            <div className="flex items-center justify-between border-b border-[#EFE7DC] pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#7A223B]" />
                <h3 className="text-sm font-serif font-bold text-[#242120]">Menu Lain & Tetapan</h3>
              </div>
              <button
                onClick={() => setIsMoreMenuOpen(false)}
                className="p-1 rounded-full text-[#8C847D] hover:bg-[#F2ECE4] transition-colors"
                aria-label="Tutup menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const isItemActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectMoreItem(item.id)}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all shadow-sm ${
                      isItemActive
                        ? 'bg-[#FAF0F3] border-[#E8CCD6] text-[#7A223B]'
                        : 'bg-white border-[#EAE3DA] text-[#423D38] hover:bg-[#FDFBF7]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-xl ${
                          isItemActive ? 'bg-[#7A223B] text-white' : 'bg-[#FAF5F0] text-[#7A223B]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold block">{item.label}</span>
                        <span className="text-[10px] text-[#78716A]">{item.description}</span>
                      </div>
                    </div>
                    {isItemActive && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#7A223B] text-white font-medium">
                        Aktif
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Persistent Bottom Navigation (5 tabs) */}
      <nav
        aria-label="Navigasi Utama"
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#ECE4DB] safe-area-pb shadow-[0_-2px_12px_-2px_rgba(45,40,36,0.08)]"
      >
        <div className="max-w-md mx-auto flex items-center justify-around px-2 py-1.5 sm:py-2">
          {primaryTabs.map((tab) => {
            const Icon = tab.icon;
            const isTabActive =
              tab.id === 'lagi'
                ? isMoreMenuOpen || isSecondaryActive
                : activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex flex-col items-center justify-center flex-1 py-1 px-1 transition-all rounded-lg group ${
                  isTabActive ? 'text-[#7A223B]' : 'text-[#857E77] hover:text-[#423D38]'
                }`}
                aria-expanded={tab.id === 'lagi' ? isMoreMenuOpen : undefined}
              >
                <div
                  className={`p-1 rounded-full transition-transform ${
                    isTabActive ? 'bg-[#FAF0F3] scale-110' : 'group-hover:scale-105'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${
                      isTabActive ? 'stroke-[2.2px]' : 'stroke-[1.6px]'
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] sm:text-[11px] mt-0.5 tracking-tight font-medium ${
                    isTabActive ? 'font-semibold text-[#7A223B]' : ''
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
