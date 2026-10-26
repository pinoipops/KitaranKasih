import React from 'react';
import { Info } from 'lucide-react';

interface DisclaimerBoxProps {
  compact?: boolean;
  className?: string;
}

export const DisclaimerBox: React.FC<DisclaimerBoxProps> = ({ compact = false, className = '' }) => {
  if (compact) {
    return (
      <div className={`flex items-start gap-2 py-2 px-3 rounded-lg bg-[#FAF3EE] border border-[#ECD4C4] text-xs text-[#7A4B2A] ${className}`}>
        <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#965636]" />
        <span>Anggaran kitaran & panduan empati — bukan nasihat atau diagnosis perubatan.</span>
      </div>
    );
  }

  return (
    <div className={`p-3.5 rounded-xl bg-[#FAF5F0] border border-[#EBE1D5] text-[#6E5A4E] text-xs leading-relaxed flex items-start gap-3 ${className}`}>
      <div className="p-1 rounded-full bg-[#EFE3D5] text-[#7A5A43] shrink-0 mt-0.5">
        <Info className="w-3.5 h-3.5" />
      </div>
      <div>
        <p className="font-medium text-[#4D3C33] mb-0.5">Penafian & Batasan Prototype</p>
        <p>
          Teman Kitaran direka untuk memupuk kefahaman pasangan dan komunikasi yang membina. Ia <strong>bukan</strong> penentu kesuburan, perancang kehamilan, atau alat diagnostik klinikal. Gejala dan kitaran setiap individu adalah unik.
        </p>
      </div>
    </div>
  );
};
