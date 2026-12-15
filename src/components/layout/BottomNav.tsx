import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Calendar,
  GitCompare,
  History,
  Home,
  MessageCircle,
  MoreHorizontal,
  Edit2,
  Settings,
  X,
} from 'lucide-react';
import type { UserRole } from '../../types/cycle';
import { getNavigation, getTabLabel } from '../../utils/navigation';
import type { ActiveTab, PrimaryTab } from '../../utils/navigation';

export type { ActiveTab };

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  role?: UserRole;
}

const PRIMARY_META: Record<PrimaryTab, { label: string; icon: React.ElementType }> = {
  'hari-ini': { label: 'Hari ini', icon: Home },
  kalender: { label: 'Kalendar', icon: Calendar },
  catat: { label: 'Jurnal', icon: Edit2 },
  graf: { label: 'Graf', icon: BarChart3 },
  situasi: { label: 'Situasi', icon: MessageCircle },
  panduan: { label: 'Panduan', icon: BookOpen },
  ringkasan: { label: 'Ringkasan', icon: History },
  perbandingan: { label: 'Perbandingan', icon: GitCompare },
  tetapan: { label: 'Tetapan', icon: Settings },
  lagi: { label: 'Lagi', icon: MoreHorizontal },
};

const MORE_META: Partial<Record<ActiveTab, { label: string; description: string }>> = {
  tetapan: {
    label: 'Tetapan & Privasi',
    description: 'Peranan, profil kitaran & sandaran',
  },
  perbandingan: {
    label: 'Perbandingan Kitaran',
    description: 'Pola berulang merentasi beberapa kitaran',
  },
  ringkasan: {
    label: 'Ringkasan Kitaran',
    description: 'Statistik purata 3-kitaran & sejarah lengkap',
  },
};

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  role,
}) => {
  const navigation = getNavigation(role);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMoreMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMoreMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMoreMenuOpen]);

  const primaryTabs = navigation.primary.map((id) => ({
    id,
    label: id === 'lagi' ? PRIMARY_META[id].label : getTabLabel(role, id, PRIMARY_META[id].label),
    icon: PRIMARY_META[id].icon,
  }));

  // Secondary destinations accessible via the "Lagi" sheet
  const moreItems = navigation.more.map((id) => ({
    id,
    label: MORE_META[id]?.label ?? PRIMARY_META[id].label,
    description: MORE_META[id]?.description ?? '',
    icon: PRIMARY_META[id].icon,
  }));

  const handleTabClick = (tabId: PrimaryTab) => {
    if (tabId === 'lagi') {
      setIsMoreMenuOpen(!isMoreMenuOpen);
    } else {
      setIsMoreMenuOpen(false);
      onSelectTab(tabId);
    }
  };

  const handleSelectMoreItem = (itemTab: ActiveTab) => {
    setIsMoreMenuOpen(false);
    onSelectTab(itemTab);
  };

  // Determine if active screen belongs to secondary "Lagi" menu
  const isSecondaryActive = navigation.more.includes(activeTab);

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
          <div className="relative w-full max-w-md bg-[#F8F7F4] rounded-t-2xl border-t border-x border-[#E2E5DE] shadow-[0_-4px_24px_-4px_rgba(45,40,36,0.12)] p-5 mb-[58px] z-10 animate-in slide-in-from-bottom-5">
            <div className="flex items-center justify-between border-b border-[#E2E5DE] pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#8C4A5E]" />
                <h3 className="text-sm font-serif font-bold text-[#262422]">Menu Lain & Tetapan</h3>
              </div>
              <button
                onClick={() => setIsMoreMenuOpen(false)}
                className="p-1 rounded-full text-[#8C847D] hover:bg-[#EEF1EC] transition-colors"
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
                        ? 'bg-[#F7EDF0] border-[#E3C7D0] text-[#8C4A5E]'
                        : 'bg-white border-[#E2E5DE] text-[#423D38] hover:bg-[#FDFBF7]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-xl ${
                          isItemActive ? 'bg-[#8C4A5E] text-white' : 'bg-[#EEF1EC] text-[#8C4A5E]'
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
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#8C4A5E] text-white font-medium">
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

      {/* Main Persistent Bottom Navigation */}
      <nav
        aria-label="Navigasi Utama"
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E2E5DE] safe-area-pb shadow-[0_-2px_12px_-2px_rgba(45,40,36,0.08)]"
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
                  isTabActive ? 'text-[#8C4A5E]' : 'text-[#857E77] hover:text-[#423D38]'
                }`}
                aria-expanded={tab.id === 'lagi' ? isMoreMenuOpen : undefined}
              >
                <div
                  className={`p-1 rounded-full transition-transform ${
                    isTabActive ? 'bg-[#F7EDF0] scale-110' : 'group-hover:scale-105'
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
                    isTabActive ? 'font-semibold text-[#8C4A5E]' : ''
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
