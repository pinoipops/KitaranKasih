import React, { useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

interface ViewportFrameProps {
  children: React.ReactNode;
}

export type ViewportMode = 'mobile-360' | 'mobile-390' | 'mobile-430' | 'tablet' | 'fluid';

export const ViewportFrame: React.FC<ViewportFrameProps> = ({ children }) => {
  const [mode, setMode] = useState<ViewportMode>('fluid');

  const widthClasses: Record<ViewportMode, string> = {
    'mobile-360': 'max-w-[360px] border-x border-[#E2D9CE] shadow-2xl my-4 rounded-3xl min-h-[800px]',
    'mobile-390': 'max-w-[390px] border-x border-[#E2D9CE] shadow-2xl my-4 rounded-3xl min-h-[844px]',
    'mobile-430': 'max-w-[430px] border-x border-[#E2D9CE] shadow-2xl my-4 rounded-3xl min-h-[932px]',
    'tablet': 'max-w-[768px] border-x border-[#E2D9CE] shadow-2xl my-4 rounded-2xl min-h-[900px]',
    'fluid': 'max-w-md w-full',
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#242120] flex flex-col items-center">
      {/* Top Reviewer Width Bar (visible on md+ screens to easily test 360, 390, 430, tablet) */}
      <div className="w-full bg-[#F5EDE6] border-b border-[#E0D5C7] px-4 py-1.5 hidden md:flex items-center justify-between text-xs text-[#6B645D] z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="font-serif font-medium text-[#7A223B]">KitaranKasih</span>
          <span className="text-[#A3998F]">•</span>
          <span>Pratonton Dimensi:</span>
        </div>
        <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#E3D8CB]">
          <button
            onClick={() => setMode('mobile-360')}
            className={`px-2 py-1 rounded text-xs flex items-center gap-1 transition-all ${
              mode === 'mobile-360' ? 'bg-[#7A223B] text-white shadow-xs' : 'text-[#6B645D] hover:bg-[#F2ECE4]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>360px</span>
          </button>
          <button
            onClick={() => setMode('mobile-390')}
            className={`px-2 py-1 rounded text-xs flex items-center gap-1 transition-all ${
              mode === 'mobile-390' ? 'bg-[#7A223B] text-white shadow-xs' : 'text-[#6B645D] hover:bg-[#F2ECE4]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>390px</span>
          </button>
          <button
            onClick={() => setMode('mobile-430')}
            className={`px-2 py-1 rounded text-xs flex items-center gap-1 transition-all ${
              mode === 'mobile-430' ? 'bg-[#7A223B] text-white shadow-xs' : 'text-[#6B645D] hover:bg-[#F2ECE4]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>430px</span>
          </button>
          <button
            onClick={() => setMode('tablet')}
            className={`px-2 py-1 rounded text-xs flex items-center gap-1 transition-all ${
              mode === 'tablet' ? 'bg-[#7A223B] text-white shadow-xs' : 'text-[#6B645D] hover:bg-[#F2ECE4]'
            }`}
          >
            <Tablet className="w-3 h-3" />
            <span>Tablet (768px)</span>
          </button>
          <button
            onClick={() => setMode('fluid')}
            className={`px-2 py-1 rounded text-xs flex items-center gap-1 transition-all ${
              mode === 'fluid' ? 'bg-[#7A223B] text-white shadow-xs' : 'text-[#6B645D] hover:bg-[#F2ECE4]'
            }`}
          >
            <Monitor className="w-3 h-3" />
            <span>Biasa (Auto)</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className={`w-full bg-[#FAF8F5] relative transition-all duration-200 overflow-hidden flex flex-col ${widthClasses[mode]}`}>
        {children}
      </div>
    </div>
  );
};
