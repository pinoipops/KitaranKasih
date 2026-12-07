import React from 'react';
import { CyclePhase } from '../../types/cycle';
import { PHASE_CONFIG } from '../../utils/cycleCalculator';

interface PhaseBadgeProps {
  phase: CyclePhase | null;
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
  className?: string;
  /** Overrides the default phase label, e.g. to mark an estimate with an asterisk. */
  label?: string;
}

export const PhaseBadge: React.FC<PhaseBadgeProps> = ({
  phase,
  size = 'md',
  showDot = true,
  className = '',
  label,
}) => {
  if (!phase) {
    return (
      <span className={`inline-flex items-center rounded-full bg-[#EFEAE2] text-[#6E6862] border border-[#DDD5CB] ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : size === 'lg' ? 'px-3.5 py-1 text-sm' : 'px-2.5 py-1 text-xs'
      } font-medium ${className}`}>
        Belum Direkod
      </span>
    );
  }

  const config = PHASE_CONFIG[phase];

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[11px] font-semibold',
    md: 'px-2.5 py-0.5 text-xs font-semibold',
    lg: 'px-3.5 py-1 text-sm font-semibold',
  };

  return (
    <span
      style={{
        backgroundColor: config.bgColor,
        color: config.textColor,
        borderColor: config.borderColor,
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors ${sizeClasses[size]} ${className}`}
    >
      {showDot && (
        <span
          className={`rounded-full shrink-0 ${size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'}`}
          style={{ backgroundColor: config.accentColor }}
        />
      )}
      <span>{label ?? config.label}</span>
    </span>
  );
};
