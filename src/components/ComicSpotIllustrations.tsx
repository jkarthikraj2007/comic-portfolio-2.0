import React from 'react';
import type { ProjectItem } from '../utils/portfolioFilters';

interface SpotProps {
  kind: NonNullable<ProjectItem['illustrationKey']>;
  className?: string;
}

export const ComicSpotIllustration: React.FC<SpotProps> = ({ kind, className = '' }) => {
  switch (kind) {
    case 'vault':
      return (
        <svg
          viewBox="0 0 320 200"
          className={`w-full h-full ${className}`}
          aria-hidden="true"
        >
          <rect width="320" height="200" fill="var(--paper-alt)" />
          <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="64" y="34" width="192" height="132" rx="4" fill="var(--paper)" />
            <rect x="80" y="48" width="160" height="104" rx="2" fill="none" strokeDasharray="5 5" opacity="0.45" />
            <circle cx="160" cy="100" r="36" fill="var(--cobalt)" opacity="0.18" />
            <circle cx="160" cy="100" r="30" fill="var(--paper)" />
            <rect x="148" y="96" width="24" height="20" rx="2" fill="var(--cobalt)" />
            <path d="M153 96 v-8 a7 7 0 0 1 14 0 v8" fill="none" />
            <circle cx="160" cy="106" r="2.5" fill="var(--paper)" />
            <path d="M100 100 h22 M198 100 h22 M160 56 v12 M160 132 v12" />
            <circle cx="96" cy="100" r="4" fill="var(--ochre)" />
            <circle cx="224" cy="100" r="4" fill="var(--ochre)" />
          </g>
        </svg>
      );
    case 'kabadiwala':
      return (
        <svg
          viewBox="0 0 320 200"
          className={`w-full h-full ${className}`}
          aria-hidden="true"
        >
          <rect width="320" height="200" fill="var(--paper-alt)" />
          <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="108" y="24" width="104" height="152" rx="10" fill="var(--paper)" />
            <rect x="118" y="42" width="84" height="114" fill="var(--cobalt)" opacity="0.12" />
            <path d="M160 66 l20 34 h-40 z" fill="none" stroke="var(--vermilion)" strokeWidth="2.5" />
            <path d="M148 92 l12 20 l12 -20" fill="none" stroke="var(--cobalt)" />
            <rect x="130" y="122" width="60" height="18" rx="2" fill="var(--ochre)" opacity="0.85" />
            <line x1="146" y1="33" x2="174" y2="33" />
            <circle cx="160" cy="166" r="4" fill="var(--ink)" />
            <path d="M58 148 h32 M64 134 h26 M230 74 h30 M230 88 h20" strokeDasharray="4 4" opacity="0.6" />
          </g>
        </svg>
      );
    case 'safarsmart':
      return (
        <svg
          viewBox="0 0 320 200"
          className={`w-full h-full ${className}`}
          aria-hidden="true"
        >
          <rect width="320" height="200" fill="var(--paper-alt)" />
          <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M36 144 C92 70, 148 164, 210 86 S264 62, 286 54" fill="none" strokeDasharray="6 6" />
            <circle cx="48" cy="134" r="8" fill="var(--ochre)" />
            <circle cx="152" cy="128" r="7" fill="var(--cobalt)" />
            <path d="M250 42 c-10 0 -18 8 -18 18 c0 14 18 30 18 30 s18 -16 18 -30 c0 -10 -8 -18 -18 -18z" fill="var(--vermilion)" />
            <circle cx="250" cy="60" r="6" fill="var(--paper)" />
            <circle cx="96" cy="58" r="22" fill="var(--paper)" />
            <path d="M96 42 l6 16 l-6 16 l-6 -16 z" fill="var(--cobalt)" />
          </g>
        </svg>
      );
    case 'earthworm':
      return (
        <svg
          viewBox="0 0 320 200"
          className={`w-full h-full ${className}`}
          aria-hidden="true"
        >
          <rect width="320" height="200" fill="var(--paper-alt)" />
          <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 148 Q160 128 296 148 L296 182 L24 182 Z" fill="var(--ochre)" opacity="0.32" />
            <path d="M40 162 Q160 146 280 162" fill="none" opacity="0.5" />
            <line x1="160" y1="142" x2="160" y2="74" strokeWidth="2.5" />
            <path d="M160 108 C132 108 118 88 124 68 C144 68 160 84 160 108 Z" fill="var(--cobalt)" opacity="0.8" />
            <path d="M160 94 C188 94 202 74 196 54 C176 54 160 70 160 94 Z" fill="var(--ochre)" />
            <circle cx="242" cy="56" r="16" fill="var(--vermilion)" opacity="0.8" />
          </g>
        </svg>
      );
    case 'wildshield':
      return (
        <svg
          viewBox="0 0 320 200"
          className={`w-full h-full ${className}`}
          aria-hidden="true"
        >
          <rect width="320" height="200" fill="var(--paper-alt)" />
          <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="160" cy="100" r="64" fill="var(--paper)" />
            <circle cx="160" cy="100" r="44" fill="none" opacity="0.4" />
            <circle cx="160" cy="100" r="24" fill="none" opacity="0.4" />
            <line x1="96" y1="100" x2="224" y2="100" opacity="0.35" />
            <line x1="160" y1="36" x2="160" y2="164" opacity="0.35" />
            <path d="M160 100 L204 54 A64 64 0 0 1 224 100 Z" fill="var(--cobalt)" opacity="0.28" />
            <circle cx="188" cy="76" r="5" fill="var(--vermilion)" />
            <circle cx="136" cy="122" r="4" fill="var(--ochre)" />
            <circle cx="160" cy="100" r="5" fill="var(--ink)" />
          </g>
        </svg>
      );
    case 'shardeum':
      return (
        <svg
          viewBox="0 0 320 200"
          className={`w-full h-full ${className}`}
          aria-hidden="true"
        >
          <rect width="320" height="200" fill="var(--paper-alt)" />
          <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="160,34 206,60 206,112 160,138 114,112 114,60" fill="var(--cobalt)" opacity="0.2" />
            <polygon points="160,50 192,68 192,104 160,122 128,104 128,68" fill="var(--paper)" />
            <polygon points="74,104 100,118 100,148 74,162 48,148 48,118" fill="var(--ochre)" opacity="0.7" />
            <polygon points="246,104 272,118 272,148 246,162 220,148 220,118" fill="var(--vermilion)" opacity="0.75" />
            <line x1="100" y1="128" x2="128" y2="108" />
            <line x1="220" y1="128" x2="192" y2="108" />
          </g>
        </svg>
      );
    case 'water':
      return (
        <svg
          viewBox="0 0 320 200"
          className={`w-full h-full ${className}`}
          aria-hidden="true"
        >
          <rect width="320" height="200" fill="var(--paper-alt)" />
          <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="112" y="34" width="96" height="132" rx="4" fill="var(--paper)" />
            <path d="M114 98 Q138 88 160 98 T206 98 L206 164 L114 164 Z" fill="var(--cobalt)" opacity="0.65" />
            <line x1="214" y1="62" x2="238" y2="62" stroke="var(--vermilion)" strokeWidth="2.5" />
            <line x1="214" y1="98" x2="232" y2="98" />
            <line x1="214" y1="134" x2="232" y2="134" />
            <rect x="148" y="20" width="24" height="14" rx="2" fill="var(--ochre)" />
            <path d="M74 70 q12 10 0 20 M62 60 q18 20 0 40" fill="none" opacity="0.55" />
          </g>
        </svg>
      );
  }
};
