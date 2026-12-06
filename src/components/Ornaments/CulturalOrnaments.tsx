import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Faint Rajasthani carved sandstone jaali lattice watermark for royal depth.
 */
export const JaaliWatermark: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
    viewBox="0 0 240 240"
    fill="none"
  >
    <defs>
      <pattern
        id="royal-jaali-pattern"
        width="60"
        height="60"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M30 4L56 30L30 56L4 30Z"
          stroke="#A67F3E"
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        <circle
          cx="30"
          cy="30"
          r="11"
          stroke="#A67F3E"
          strokeWidth="0.6"
          strokeOpacity="0.4"
        />
        <path
          d="M30 14C34 22 38 26 46 30C38 34 34 38 30 46C26 38 22 34 14 30C22 26 26 22 30 14Z"
          stroke="#A67F3E"
          strokeWidth="0.6"
          strokeOpacity="0.35"
        />
      </pattern>
    </defs>
    <rect width="240" height="240" fill="url(#royal-jaali-pattern)" />
  </svg>
);

/**
 * Joint Royal Monogram Crest ("S & R") blending Rajasthani lotus petals
 * with Maharashtrian filigree arches.
 */
export const RoyalMonogramCrest: React.FC<{
  className?: string;
  variant?: 'gold' | 'seal';
}> = ({ className = 'w-16 h-16', variant = 'gold' }) => {
  const strokeMain = variant === 'seal' ? '#F6E8C3' : '#A67F3E';
  const strokeSoft = variant === 'seal' ? 'rgba(246, 232, 195, 0.55)' : 'rgba(166, 127, 62, 0.45)';

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 120 120"
      fill="none"
    >
      <circle cx="60" cy="60" r="54" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="46" stroke={strokeMain} strokeWidth="1.2" />
      {/* 8-petal lotus / royal medallion crown points */}
      <path
        d="M60 8C64 15 68 18 75 17C73 24 76 29 82 31C78 37 79 42 84 46C77 50 76 55 79 60C76 65 77 70 84 74C79 78 78 83 82 89C76 91 73 96 75 103C68 102 64 105 60 112C56 105 52 102 45 103C47 96 44 91 38 89C42 83 41 78 36 74C43 70 44 65 41 60C44 55 43 50 36 46C41 42 42 37 38 31C44 29 47 24 45 17C52 18 56 15 60 8Z"
        stroke={strokeSoft}
        strokeWidth="0.8"
      />
        <image href="/images/couple/sr-monogram.png" x="24" y="24" width="72" height="72" preserveAspectRatio="xMidYMid meet" />
    </svg>
  );
};

/**
 * Maharashtrian Toran-inspired delicate floral and lotus divider rule.
 */
export const ToranDivider: React.FC<MotifProps> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent via-gold-antique/55 to-gold-antique/80" />
    <svg className="w-16 h-6 text-gold-antique shrink-0" viewBox="0 0 64 24" fill="none">
      <path
        d="M2 12H18M46 12H62"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Central lotus blossom */}
      <path
        d="M32 3C34.5 7 36.5 10 36.5 13C36.5 16 34.5 19 32 20.5C29.5 19 27.5 16 27.5 13C27.5 10 29.5 7 32 3Z"
        stroke="currentColor"
        strokeWidth="1.05"
        fill="rgba(201,168,106,0.14)"
      />
      <path
        d="M27.5 14C24.5 12 22.5 9.5 22.5 7.5C25.5 8 27.5 10 29 12.5M36.5 14C39.5 12 41.5 9.5 41.5 7.5C38.5 8 36.5 10 35 12.5"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="19" cy="12" r="1.4" fill="currentColor" fillOpacity="0.7" />
      <circle cx="45" cy="12" r="1.4" fill="currentColor" fillOpacity="0.7" />
    </svg>
    <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent via-gold-antique/55 to-gold-antique/80" />
  </div>
);

/**
 * Rajasthani Jharokha scalloped arch frame SVG overlay for the hero portrait.
 */
export const JharokhaFrameOverlay: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
    viewBox="0 0 360 460"
    fill="none"
    preserveAspectRatio="none"
  >
    {/* Outer gilded border */}
    <path
      d="M20 444V164C20 112 52 72 96 56C118 48 136 32 156 18C167 10 193 10 204 18C224 32 242 48 264 56C308 72 340 112 340 164V444H20Z"
      stroke="url(#jharokha-gold)"
      strokeWidth="1.5"
    />
    {/* Inner scalloped cusps */}
    <path
      d="M32 432V168C32 132 48 104 72 86C84 77 96 74 106 66C116 58 124 46 138 39C152 32 166 28 180 20C194 28 208 32 222 39C236 46 244 58 254 66C264 74 276 77 288 86C312 104 328 132 328 168V432H32Z"
      stroke="url(#jharokha-gold)"
      strokeWidth="0.9"
      strokeOpacity="0.75"
    />
    {/* Crown kalash / finial accent */}
    <circle cx="180" cy="12" r="3" fill="#C9A86A" />
    <defs>
      <linearGradient id="jharokha-gold" x1="20" y1="12" x2="340" y2="444" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#825F27" />
        <stop offset="35%" stopColor="#EAD39C" />
        <stop offset="68%" stopColor="#A67F3E" />
        <stop offset="100%" stopColor="#705221" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Maharashtrian Paithani-inspired peacock & Rajasthani jharokha fusion crest
 * used specifically in the Story section to symbolize two traditions uniting.
 */
export const HeritageFusionEmblem: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 280 88"
    fill="none"
  >
    {/* Left path: Rajasthani Jharokha arch */}
    <path
      d="M24 68V42C24 27 36 18 52 14C56 12 60 9 64 6C68 9 72 12 76 14C92 18 104 27 104 42V68"
      stroke="#A67F3E"
      strokeWidth="1.2"
    />
    <path
      d="M36 68V45C36 33 46 26 64 20C82 26 92 33 92 45V68"
      stroke="#C9A86A"
      strokeWidth="0.8"
      strokeDasharray="2 2"
    />
    {/* Center connecting golden thread & lotus */}
    <path
      d="M104 48C122 48 128 38 140 38C152 38 158 48 176 48"
      stroke="#A67F3E"
      strokeWidth="1.2"
    />
    <circle cx="140" cy="38" r="6" fill="#F6EFE2" stroke="#A67F3E" strokeWidth="1.1" />
    <circle cx="140" cy="38" r="2.2" fill="#762837" />

    {/* Right path: Maharashtrian Paithani peacock plume arc */}
    <path
      d="M176 68C178 44 194 22 218 16C236 12 252 24 252 44C252 58 242 68 228 68"
      stroke="#A67F3E"
      strokeWidth="1.2"
    />
    {/* Stylized Paithani peacock feather eye */}
    <ellipse cx="220" cy="38" rx="11" ry="15" stroke="#78856C" strokeWidth="1.1" />
    <ellipse cx="220" cy="39" rx="6.5" ry="9" stroke="#A67F3E" strokeWidth="1" />
    <circle cx="220" cy="40" r="3" fill="#5D1B28" />
    <path d="M188 54C198 42 208 32 220 23" stroke="#C9A86A" strokeWidth="0.85" />
    <path d="M196 62C206 50 214 44 228 38" stroke="#78856C" strokeWidth="0.85" />
  </svg>
);

/**
 * Subtle Leheriya-inspired diagonal gold ripple hairline accent.
 */
export const LeheriyaBorderAccent: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 320 14"
    fill="none"
    preserveAspectRatio="none"
  >
    <path
      d="M0 7C20 1 40 13 60 7C80 1 100 13 120 7C140 1 160 13 180 7C200 1 220 13 240 7C260 1 280 13 300 7C310 4 316 5.5 320 7"
      stroke="#A67F3E"
      strokeWidth="0.9"
      strokeOpacity="0.55"
    />
  </svg>
);
