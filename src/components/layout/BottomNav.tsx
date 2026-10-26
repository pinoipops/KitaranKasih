import React from 'react';
import { BarChart3, BookOpen, Calendar, HeartHandshake, Home, MoreHorizontal } from 'lucide-react';

export type ActiveTab = 'hari-ini' | 'kalender' | 'ringkasan' | 'graf' | 'panduan' | 'catat' | 'perbandingan' | 'pasangan' | 'tetapan';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  unreadCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const primaryTabs: Array<{ id: ActiveTab; label: string; icon: React.ElementType }> = [
    { id: 'hari-ini', label: 'Hari Ini', icon: Home },
    { id: 'kalender', label: 'Kalender', icon: Calendar },
    { id: 'panduan', label: 'Panduan', icon: BookOpen },
    { id: 'graf', label: 'Graf', icon: BarChart3 },
    { id: 'pasangan', label: 'Pasangan', icon: HeartHandshake },
  ];

  return (
    <nav
      aria-label="Navigasi Utama"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#ECE4DB] safe-area-pb"
    >
      <div className="max-w-md mx-auto flex items-center justify-around px-2 py-1.5 sm:py-2">
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 px-1 transition-all rounded-lg group ${
                isActive ? 'text-[#7A223B]' : 'text-[#857E77] hover:text-[#423D38]'
              }`}
            >
              <div
                className={`p-1 rounded-full transition-transform ${
                  isActive ? 'bg-[#FAF0F3] scale-110' : 'group-hover:scale-105'
                }`}
              >
                <Icon
                  className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${
                    isActive ? 'stroke-[2.2px]' : 'stroke-[1.6px]'
                  }`}
                />
              </div>
              <span
                className={`text-[10px] sm:text-[11px] mt-0.5 tracking-tight font-medium ${
                  isActive ? 'font-semibold text-[#7A223B]' : ''
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
