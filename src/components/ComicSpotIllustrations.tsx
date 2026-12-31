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
        <svg viewBox="0 0 360 225" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <pattern id="ht-vault" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#06B6D4" opacity="0.45" />
            </pattern>
          </defs>
          <rect width="360" height="225" fill="#4338CA" />
          <g opacity="0.22" fill="#FACC15">
            <polygon points="180,112 0,0 75,0" />
            <polygon points="180,112 160,0 215,0" />
            <polygon points="180,112 290,0 360,0" />
            <polygon points="180,112 360,70 360,155" />
            <polygon points="180,112 300,225 360,225" />
            <polygon points="180,112 85,225 160,225" />
            <polygon points="180,112 0,145 0,225" />
            <polygon points="180,112 0,40 0,95" />
          </g>
          <rect width="360" height="225" fill="url(#ht-vault)" />
          <g stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {/* Heavy vault door offset shadow */}
            <rect x="82" y="34" width="204" height="162" rx="10" fill="#111111" />
            <rect x="76" y="28" width="204" height="162" rx="10" fill="#FAF7F0" />
            <rect x="92" y="44" width="172" height="130" rx="6" fill="#06B6D4" />
            {/* Vault dial */}
            <circle cx="178" cy="109" r="46" fill="#FACC15" />
            <circle cx="178" cy="109" r="34" fill="#FAF7F0" />
            {/* Padlock */}
            <rect x="162" y="102" width="32" height="26" rx="3" fill="#E63946" />
            <path d="M169 102 v-10 a9 9 0 0 1 18 0 v10" fill="none" strokeWidth="4" />
            <circle cx="178" cy="115" r="3.5" fill="#FACC15" stroke="none" />
            {/* Encrypted chain nodes */}
            <rect x="18" y="88" width="44" height="16" rx="4" fill="#FACC15" />
            <rect x="294" y="114" width="48" height="16" rx="4" fill="#E63946" />
            <circle cx="40" cy="48" r="10" fill="#06B6D4" />
            <circle cx="318" cy="52" r="12" fill="#FACC15" />
          </g>
        </svg>
      );

    case 'kabadiwala':
      return (
        <svg viewBox="0 0 360 225" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <pattern id="ht-kab" width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#4338CA" opacity="0.28" />
            </pattern>
          </defs>
          <rect width="360" height="225" fill="#06B6D4" />
          <g fill="#FACC15">
            <polygon points="0,165 360,92 360,225 0,225" />
          </g>
          <rect width="360" height="225" fill="url(#ht-kab)" />
          <g stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {/* Background floating boxes */}
            <rect x="26" y="42" width="66" height="54" rx="4" fill="#E63946" transform="rotate(-10 59 69)" />
            <rect x="266" y="34" width="68" height="54" rx="4" fill="#4338CA" transform="rotate(9 300 61)" />
            <path d="M286 58 l12 -14 l12 14 h-24 z" fill="#FACC15" transform="rotate(9 300 61)" />
            {/* Mobile Phone */}
            <rect x="128" y="20" width="114" height="190" rx="14" fill="#111111" />
            <rect x="122" y="14" width="114" height="190" rx="14" fill="#FAF7F0" />
            <rect x="134" y="36" width="90" height="134" rx="4" fill="#4338CA" />
            {/* Recycle Emblem */}
            <polygon points="179,58 206,104 152,104" fill="#FACC15" />
            <polygon points="179,72 194,96 164,96" fill="#06B6D4" strokeWidth="2" />
            {/* Price Card */}
            <rect x="142" y="118" width="74" height="36" rx="4" fill="#FAF7F0" />
            <rect x="150" y="128" width="38" height="8" rx="2" fill="#E63946" strokeWidth="1.5" />
            <rect x="150" y="140" width="54" height="6" rx="2" fill="#111111" stroke="none" />
            {/* Notch & Home */}
            <line x1="164" y1="25" x2="194" y2="25" />
            <circle cx="179" cy="187" r="6" fill="#E63946" />
            {/* Speed lines */}
            <line x1="28" y1="142" x2="96" y2="142" strokeWidth="4" />
            <line x1="48" y1="158" x2="98" y2="158" strokeWidth="3" />
            <line x1="264" y1="138" x2="328" y2="138" strokeWidth="4" />
          </g>
        </svg>
      );

    case 'safarsmart':
      return (
        <svg viewBox="0 0 360 225" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <pattern id="ht-safar" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#E63946" opacity="0.28" />
            </pattern>
          </defs>
          <rect width="360" height="225" fill="#FACC15" />
          <g fill="#06B6D4" opacity="0.55">
            <circle cx="288" cy="54" r="96" />
          </g>
          <rect width="360" height="225" fill="url(#ht-safar)" />
          <g stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {/* Stylized mountain peaks */}
            <polygon points="0,225 68,128 148,225" fill="#4338CA" />
            <polygon points="102,225 196,108 292,225" fill="#06B6D4" />
            <polygon points="222,225 304,136 360,225" fill="#FAF7F0" />
            {/* Route curve */}
            <path d="M40 182 C104 72, 168 188, 266 76" fill="none" stroke="#111111" strokeWidth="5" strokeDasharray="10 8" />
            <path d="M40 182 C104 72, 168 188, 266 76" fill="none" stroke="#FAF7F0" strokeWidth="2" strokeDasharray="10 8" />
            {/* Compass rose */}
            <circle cx="72" cy="64" r="34" fill="#FAF7F0" />
            <polygon points="72,38 82,64 72,90 62,64" fill="#E63946" />
            <polygon points="46,64 72,54 98,64 72,74" fill="#4338CA" />
            {/* Waypoints */}
            <circle cx="40" cy="182" r="10" fill="#E63946" />
            <circle cx="162" cy="140" r="10" fill="#FACC15" />
            {/* Location pin */}
            <path d="M276 28 c-20 0 -34 15 -34 34 c0 26 34 54 34 54 s34 -28 34 -54 c0 -19 -14 -34 -34 -34 z" fill="#E63946" />
            <circle cx="276" cy="62" r="12" fill="#FACC15" />
          </g>
        </svg>
      );

    case 'earthworm':
      return (
        <svg viewBox="0 0 360 225" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <pattern id="ht-earth" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#111111" opacity="0.16" />
            </pattern>
          </defs>
          <rect width="360" height="225" fill="#FDE047" />
          <g fill="#E63946" opacity="0.9">
            <circle cx="278" cy="56" r="36" stroke="#111111" strokeWidth="3" />
          </g>
          {/* Sunburst rays */}
          <g opacity="0.35" stroke="#111111" strokeWidth="3">
            <line x1="278" y1="6" x2="278" y2="14" />
            <line x1="234" y1="22" x2="240" y2="28" />
            <line x1="322" y1="22" x2="316" y2="28" />
            <line x1="326" y1="56" x2="338" y2="56" />
          </g>
          <rect width="360" height="225" fill="url(#ht-earth)" />
          <g stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {/* Layered hills */}
            <path d="M0 156 Q96 108 196 154 T360 132 L360 225 L0 225 Z" fill="#06B6D4" />
            <path d="M0 176 Q178 134 360 176 L360 225 L0 225 Z" fill="#4338CA" />
            {/* Furrow stripes */}
            <path d="M24 202 Q180 166 336 202" fill="none" stroke="#FACC15" strokeWidth="4" />
            {/* Bold Sprout */}
            <line x1="176" y1="168" x2="176" y2="70" strokeWidth="6" />
            <path d="M176 128 C120 128 96 86 112 52 C148 52 176 88 176 128 Z" fill="#FAF7F0" />
            <path d="M176 110 C228 110 250 74 236 42 C202 42 176 74 176 110 Z" fill="#06B6D4" />
            <path d="M176 128 L128 74" strokeWidth="2.5" />
            <path d="M176 110 L218 62" strokeWidth="2.5" />
            {/* Data pill tag */}
            <rect x="26" y="34" width="76" height="32" rx="4" fill="#FAF7F0" />
            <rect x="36" y="45" width="56" height="10" rx="2" fill="#E63946" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'wildshield':
      return (
        <svg viewBox="0 0 360 225" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <pattern id="ht-wild" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#06B6D4" opacity="0.35" />
            </pattern>
          </defs>
          <rect width="360" height="225" fill="#181526" />
          <rect width="360" height="225" fill="url(#ht-wild)" />
          <g stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {/* Radar rings */}
            <circle cx="180" cy="112" r="88" fill="#4338CA" stroke="#FAF7F0" strokeWidth="3" />
            <circle cx="180" cy="112" r="64" fill="#06B6D4" opacity="0.88" />
            <circle cx="180" cy="112" r="38" fill="#FAF7F0" />
            {/* Radar sweep */}
            <path d="M180 112 L242 48 A88 88 0 0 1 268 112 Z" fill="#FACC15" opacity="0.92" />
            {/* Crosshair */}
            <line x1="84" y1="112" x2="276" y2="112" stroke="#111111" strokeWidth="2.5" />
            <line x1="180" y1="16" x2="180" y2="208" stroke="#111111" strokeWidth="2.5" />
            {/* Target pings */}
            <circle cx="218" cy="78" r="10" fill="#E63946" />
            <circle cx="132" cy="144" r="9" fill="#FACC15" />
            <circle cx="180" cy="112" r="8" fill="#111111" />
            {/* Side alert bars */}
            <rect x="20" y="34" width="44" height="16" fill="#E63946" stroke="#FAF7F0" strokeWidth="2" />
            <rect x="20" y="58" width="32" height="12" fill="#FACC15" stroke="#FAF7F0" strokeWidth="2" />
            <rect x="296" y="156" width="44" height="16" fill="#06B6D4" stroke="#FAF7F0" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'shardeum':
      return (
        <svg viewBox="0 0 360 225" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <pattern id="ht-shard" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#111111" opacity="0.18" />
            </pattern>
          </defs>
          <rect width="360" height="225" fill="#E63946" />
          <g fill="#4338CA">
            <polygon points="0,0 175,0 100,225 0,225" />
          </g>
          <rect width="360" height="225" fill="url(#ht-shard)" />
          <g stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {/* Connector beams */}
            <line x1="78" y1="146" x2="180" y2="108" stroke="#FAF7F0" strokeWidth="7" />
            <line x1="282" y1="146" x2="180" y2="108" stroke="#FAF7F0" strokeWidth="7" />
            <line x1="78" y1="146" x2="180" y2="108" strokeWidth="3" />
            <line x1="282" y1="146" x2="180" y2="108" strokeWidth="3" />
            {/* Center hex token */}
            <polygon points="186,34 244,68 244,134 186,168 128,134 128,68" fill="#111111" />
            <polygon points="180,28 238,62 238,128 180,162 122,128 122,62" fill="#FACC15" />
            <polygon points="180,50 218,72 218,118 180,140 142,118 142,72" fill="#06B6D4" />
            <polygon points="180,70 202,82 202,108 180,120 158,108 158,82" fill="#FAF7F0" />
            {/* Side nodes */}
            <polygon points="78,108 108,126 108,162 78,180 48,162 48,126" fill="#FAF7F0" />
            <polygon points="282,108 312,126 312,162 282,180 252,162 252,126" fill="#06B6D4" />
            <circle cx="78" cy="144" r="10" fill="#E63946" />
            <circle cx="282" cy="144" r="10" fill="#FACC15" />
          </g>
        </svg>
      );

    case 'water':
      return (
        <svg viewBox="0 0 360 225" className={`w-full h-full ${className}`} aria-hidden="true">
          <defs>
            <pattern id="ht-water" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#4338CA" opacity="0.26" />
            </pattern>
          </defs>
          <rect width="360" height="225" fill="#06B6D4" />
          <g fill="#FAF7F0" opacity="0.8">
            <circle cx="180" cy="112" r="95" />
          </g>
          <rect width="360" height="225" fill="url(#ht-water)" />
          <g stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {/* Water Tank */}
            <rect x="122" y="34" width="124" height="162" rx="10" fill="#111111" />
            <rect x="116" y="28" width="124" height="162" rx="10" fill="#FAF7F0" />
            {/* Animated wave fill */}
            <path d="M120 100 Q148 84 178 100 T236 100 L236 186 L120 186 Z" fill="#4338CA" />
            <path d="M120 116 Q148 102 178 116 T236 116 L236 186 L120 186 Z" fill="#06B6D4" />
            {/* Ultrasonic Sensor cap */}
            <rect x="156" y="14" width="44" height="20" rx="4" fill="#FACC15" />
            <circle cx="169" cy="24" r="3" fill="#111111" />
            <circle cx="187" cy="24" r="3" fill="#111111" />
            {/* Level Threshold Gauges */}
            <line x1="252" y1="62" x2="294" y2="62" stroke="#E63946" strokeWidth="5" />
            <line x1="252" y1="104" x2="286" y2="104" stroke="#FACC15" strokeWidth="5" />
            <line x1="252" y1="146" x2="282" y2="146" stroke="#111111" strokeWidth="5" />
            {/* Signal waves */}
            <path d="M84 68 q18 18 0 36" fill="none" stroke="#E63946" strokeWidth="4" />
            <path d="M64 56 q28 30 0 60" fill="none" stroke="#111111" strokeWidth="3.5" />
          </g>
        </svg>
      );
  }
};
