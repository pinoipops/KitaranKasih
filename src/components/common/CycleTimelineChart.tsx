import React, { useId } from 'react';
import { CycleTimeline, PHASE_CONFIG } from '../../utils/cycleCalculator';
import { formatShortMalayDate } from '../../utils/dateUtils';

interface CycleTimelineChartProps {
  timeline: CycleTimeline;
}

const W = 340;
const BAR_Y = 34;
const BAR_H = 16;
const PAD_X = 8;
const GAP = 2;

/** Phase name without the legacy "(Anggaran)" tag; the page footnote covers the estimate. */
const phaseName = (phase: CycleTimeline['currentPhase']) =>
  PHASE_CONFIG[phase].shortLabel.replace(/\s*\(Anggaran\)/, '');
const phaseLabel = (phase: CycleTimeline['currentPhase']) => `${phaseName(phase)}*`;

/**
 * One cycle drawn as a bar split into phases. Days already lived are solid,
 * days still ahead are faded, and a pin marks today.
 */
export const CycleTimelineChart: React.FC<CycleTimelineChartProps> = ({ timeline }) => {
  const clipId = useId();
  const { cycleLength, segments, todayDay, todayDate, currentPhase } = timeline;

  const innerW = W - PAD_X * 2;
  const dayW = innerW / cycleLength;
  const xForDayStart = (day: number) => PAD_X + (day - 1) * dayW;
  const markerDay = Math.min(todayDay, cycleLength);
  const markerX = PAD_X + (markerDay - 0.5) * dayW;

  const anchor: 'start' | 'middle' | 'end' =
    markerX < 70 ? 'start' : markerX > W - 70 ? 'end' : 'middle';
  const labelX = anchor === 'start' ? Math.max(markerX - 8, PAD_X) : anchor === 'end' ? Math.min(markerX + 8, W - PAD_X) : markerX;

  const summary = `Hari ke-${todayDay} daripada ${cycleLength} hari kitaran, ${phaseName(currentPhase)}.`;

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} 74`}
        className="w-full max-w-[560px] mx-auto block h-auto overflow-visible"
        role="img"
        aria-label={summary}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={markerX} height={74} />
          </clipPath>
        </defs>

        <g>
          {segments.map((seg) => {
            const x = xForDayStart(seg.startDay);
            const w = (seg.endDay - seg.startDay + 1) * dayW - GAP;
            return (
              <rect
                key={`ahead-${seg.phase}`}
                x={x}
                y={BAR_Y}
                width={Math.max(w, 2)}
                height={BAR_H}
                rx={5}
                fill={PHASE_CONFIG[seg.phase].accentColor}
                opacity={0.28}
              />
            );
          })}
        </g>
        <g clipPath={`url(#${clipId})`}>
          {segments.map((seg) => {
            const x = xForDayStart(seg.startDay);
            const w = (seg.endDay - seg.startDay + 1) * dayW - GAP;
            return (
              <rect
                key={`lived-${seg.phase}`}
                x={x}
                y={BAR_Y}
                width={Math.max(w, 2)}
                height={BAR_H}
                rx={5}
                fill={PHASE_CONFIG[seg.phase].accentColor}
              />
            );
          })}
        </g>

        {/* Today pin */}
        <line
          x1={markerX}
          x2={markerX}
          y1={BAR_Y - 8}
          y2={BAR_Y + BAR_H + 6}
          stroke="#262422"
          strokeWidth={1.5}
        />
        <circle cx={markerX} cy={BAR_Y - 10} r={4} fill="#262422" stroke="#FFFDFB" strokeWidth={1.5} />
        <text
          x={labelX}
          y={12}
          textAnchor={anchor}
          fontSize={11.5}
          fontWeight={600}
          fill="#262422"
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {`Hari ke-${todayDay} · ${formatShortMalayDate(todayDate)}`}
        </text>

        {/* Day scale: first day, today, last day */}
        {[1, cycleLength].map((day) => (
          <text
            key={`d-${day}`}
            x={day === 1 ? PAD_X : W - PAD_X}
            y={BAR_Y + BAR_H + 18}
            textAnchor={day === 1 ? 'start' : 'end'}
            fontSize={10.5}
            fill="#6B645D"
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            {`H${day}`}
          </text>
        ))}
      </svg>

      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 mt-1" aria-label="Fasa dalam kitaran">
        {segments.map((seg) => {
          const cfg = PHASE_CONFIG[seg.phase];
          const isNow = seg.phase === currentPhase;
          return (
            <li
              key={seg.phase}
              className={`flex items-center gap-1.5 text-xs ${
                isNow ? 'font-semibold text-[#262422]' : 'text-[#5C564F]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: cfg.accentColor }}
                aria-hidden="true"
              />
              <span>
                {phaseLabel(seg.phase)}
                <span className="text-[#6B645D] font-normal">
                  {' '}
                  H{seg.startDay}
                  {seg.endDay > seg.startDay ? `–${seg.endDay}` : ''}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
