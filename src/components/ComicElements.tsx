import React from 'react';
import type { BadgeAccent } from '../utils/portfolioFilters';

const BADGE_CLASSES: Record<BadgeAccent, string> = {
  cyan: 'bg-[#06B6D4] text-[#111111]',
  crimson: 'bg-[#E63946] text-[#FAF7F0]',
  yellow: 'bg-[#FACC15] text-[#111111]',
  indigo: 'bg-[#4338CA] text-[#FAF7F0]',
};

export const CaptionBox: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <span
    className={`inline-block bg-[#FDE047] text-[#111111] border-[1.5px] border-[#111111] px-2 py-0.5 text-[10px] sm:text-[11px] font-mono-num font-semibold uppercase tracking-[0.06em] shadow-[2px_2px_0_#111111] leading-tight ${className}`}
  >
    {children}
  </span>
);

export const ComicBadge: React.FC<{
  label: string;
  accent: BadgeAccent;
  rotate?: number;
  className?: string;
}> = ({ label, accent, rotate = 6, className = '' }) => (
  <span
    className={`inline-block px-2 py-0.5 text-[10px] font-display font-extrabold uppercase tracking-[0.06em] border-2 border-[#111111] shadow-[2px_2px_0_#111111] whitespace-nowrap select-none ${BADGE_CLASSES[accent]} ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    {label}
  </span>
);

export const SpeechBubble: React.FC<{
  children: React.ReactNode;
  tail?: 'top-left' | 'top-right' | 'bottom-left';
  className?: string;
}> = ({ children, tail = 'top-left', className = '' }) => {
  const tailPos =
    tail === 'top-right'
      ? '-top-[7px] right-5 border-t-2 border-l-2'
      : tail === 'bottom-left'
        ? '-bottom-[7px] left-5 border-b-2 border-r-2'
        : '-top-[7px] left-5 border-t-2 border-l-2';

  return (
    <div
      className={`relative bg-[#FAF7F0] dark:bg-[#23202c] text-[#111111] dark:text-[#F6F1E7] border-2 border-[#111111] dark:border-[#F6F1E7] rounded-[10px] px-3 py-1.5 text-[11px] sm:text-xs font-medium leading-snug shadow-[2px_2px_0_#111111] dark:shadow-[2px_2px_0_#040305] ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute w-3 h-3 bg-[#FAF7F0] dark:bg-[#23202c] border-[#111111] dark:border-[#F6F1E7] rotate-45 ${tailPos}`}
      />
      <span className="relative z-10">{children}</span>
    </div>
  );
};

export const SfxBurst: React.FC<{
  text: string;
  accent?: BadgeAccent;
  className?: string;
}> = ({ text, accent = 'yellow', className = '' }) => (
  <span
    aria-hidden="true"
    className={`inline-block pointer-events-none select-none font-display font-extrabold italic text-[11px] uppercase tracking-wider px-2 py-0.5 border-2 border-[#111111] shadow-[2px_2px_0_#111111] -rotate-8 ${BADGE_CLASSES[accent]} ${className}`}
  >
    {text}
  </span>
);
