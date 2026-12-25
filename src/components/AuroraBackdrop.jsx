import React from 'react';

function CloudShape({ className, fill = '#FFFFFF', opacity = 0.85 }) {
  return (
    <svg viewBox="0 0 280 120" className={className} fill="none" aria-hidden="true">
      <path
        d="M52 102h174c24 0 42-16 42-37 0-19-14-35-33-38-6-17-23-29-43-29-14 0-27 6-35 16-5-3-11-5-18-5-19 0-35 14-38 32-3-.5-6-.8-9-.8-24 0-43 18-43 40 0 11 4 21 11 21h-8z"
        fill={fill}
        fillOpacity={opacity}
      />
    </svg>
  );
}

/**
 * Refined Executive Architectural Linen Backdrop.
 * Calm, editorial, zero distracting particles or star glints:
 * - Warm paper-linen base with subtle architectural drafting grid
 * - Soft sun-dappled diagonal light wash
 * - Hairline sage & sand framing arcs
 * - Route-aware drifting clouds on Cloud Computing
 */
export default function AuroraBackdrop({ theme, activeRoute = 'home' }) {
  const isDark = theme === 'dark';
  const isCloudComputing = activeRoute === 'subjects/cc';
  const isDataScience = activeRoute === 'subjects/ds' || activeRoute.startsWith('experiment/');

  return (
    <div
      className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Clean Warm Linen / Deep Pine Base */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isCloudComputing
            ? isDark
              ? 'bg-[linear-gradient(180deg,#0A1B14_0%,#11271F_50%,#14261E_100%)]'
              : 'bg-[linear-gradient(180deg,#E5EFE9_0%,#EEF2EC_45%,#F6EFE5_100%)]'
            : isDark
            ? 'bg-[linear-gradient(160deg,#0B1610_0%,#0F1E16_58%,#132219_100%)]'
            : 'bg-[linear-gradient(160deg,#FAF6EE_0%,#F5EDE0_58%,#EFE3D0_100%)]'
        }`}
      />

      {/* Subtle Fine Architectural Drafting Grid (fades smoothly to edges) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(217,194,163,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,194,163,0.05) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(22,78,43,0.048) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,78,43,0.048) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 15%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 15%, #000 35%, transparent 100%)',
        }}
      />

      {/* Calm Diagonal Sun-Dappled Light Beams (luxury stationery feel) */}
      <div
        className="absolute -top-40 right-[8%] h-[780px] w-[280px] rotate-[28deg]"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(134,239,172,0.06) 0%, rgba(217,194,163,0.03) 55%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(255,252,247,0.72) 0%, rgba(255,252,247,0.22) 55%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-48 right-[26%] h-[700px] w-[140px] rotate-[28deg]"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(217,194,163,0.045) 0%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(255,252,247,0.52) 0%, transparent 100%)',
        }}
      />

      {/* Minimal Top-Right & Bottom-Left Editorial Hairline Arcs */}
      <svg
        viewBox="0 0 1440 900"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <circle
          cx="1320"
          cy="80"
          r="300"
          stroke={isDark ? '#D9C2A3' : '#9B754B'}
          strokeOpacity={isDark ? '0.10' : '0.12'}
          strokeWidth="1"
        />
        <circle
          cx="1320"
          cy="80"
          r="360"
          stroke={isDark ? '#86EFAC' : '#164E2B'}
          strokeOpacity={isDark ? '0.07' : '0.07'}
          strokeWidth="1"
        />
        <circle
          cx="110"
          cy="850"
          r="260"
          stroke={isDark ? '#86EFAC' : '#164E2B'}
          strokeOpacity={isDark ? '0.08' : '0.08'}
          strokeWidth="1"
        />
      </svg>

      {/* Soft Grounded Ambient Tints */}
      <div
        className={`absolute -top-32 left-[18%] h-[420px] w-[620px] rounded-full blur-[130px] ${
          isDark ? 'bg-emerald-800/[0.14]' : 'bg-[#A5CBB0]/[0.20]'
        }`}
      />
      <div
        className={`absolute bottom-0 right-0 h-[360px] w-[540px] rounded-full blur-[130px] ${
          isDark ? 'bg-[#AD865B]/[0.10]' : 'bg-[#E2CAAA]/[0.32]'
        }`}
      />

      {/* Subtle Paper Grain Texture (SVG noise filter — ultra light editorial finish) */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.032] dark:opacity-[0.04]" aria-hidden="true">
        <filter id="linen-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#linen-grain)" />
      </svg>

      {/* Route-Aware Drifting Clouds — Cloud Computing Page */}
      {isCloudComputing && (
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-700">
          <div
            className={`absolute top-10 right-[12%] h-52 w-52 rounded-full blur-3xl ${
              isDark ? 'bg-[#D9C2A3]/[0.12]' : 'bg-[#F5E1C3]/[0.68]'
            }`}
          />
          <CloudShape
            className="cc-cloud-drift-1 absolute top-[6%] left-0 w-[290px] sm:w-[370px]"
            fill={isDark ? '#86B89A' : '#FFFFFF'}
            opacity={isDark ? 0.13 : 0.85}
          />
          <CloudShape
            className="cc-cloud-drift-3 absolute top-[15%] left-0 w-[230px] sm:w-[300px]"
            fill={isDark ? '#D9C2A3' : '#FFFCF7'}
            opacity={isDark ? 0.09 : 0.74}
          />
          <CloudShape
            className="cc-cloud-drift-2 absolute top-[35%] left-0 w-[320px] sm:w-[420px]"
            fill={isDark ? '#6EA383' : '#FFFFFF'}
            opacity={isDark ? 0.11 : 0.78}
          />
          <CloudShape
            className="cc-cloud-drift-5 absolute top-[50%] left-0 w-[250px] sm:w-[330px]"
            fill={isDark ? '#D9C2A3' : '#FAF3E7'}
            opacity={isDark ? 0.09 : 0.72}
          />
          <CloudShape
            className="cc-cloud-drift-4 absolute top-[69%] left-0 w-[360px] sm:w-[460px]"
            fill={isDark ? '#548C6A' : '#FFFFFF'}
            opacity={isDark ? 0.10 : 0.76}
          />
          <CloudShape
            className="cc-cloud-drift-6 absolute bottom-[6%] left-0 w-[240px] sm:w-[320px]"
            fill={isDark ? '#A9D2B4' : '#FFFBF3'}
            opacity={isDark ? 0.10 : 0.80}
          />
          <svg
            viewBox="0 0 1440 160"
            className="absolute bottom-0 left-0 w-full h-28 sm:h-36 opacity-80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,105 C120,65 210,115 340,92 C470,68 560,35 720,76 C880,118 980,55 1130,82 C1260,104 1360,65 1440,92 L1440,160 L0,160 Z"
              fill={isDark ? '#1A3428' : '#FFFFFF'}
              fillOpacity={isDark ? '0.45' : '0.52'}
            />
            <path
              d="M0,126 C160,96 290,136 440,112 C590,88 730,122 900,102 C1080,82 1260,128 1440,108 L1440,160 L0,160 Z"
              fill={isDark ? '#13261D' : '#FBF4E9'}
              fillOpacity={isDark ? '0.6' : '0.72'}
            />
          </svg>
        </div>
      )}

      {/* Subtle Editorial Trend Curve — Data Science Pages */}
      {isDataScience && (
        <svg
          viewBox="0 0 1440 900"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-40 620 C220 560, 420 420, 680 460 C940 500, 1180 320, 1480 280"
            stroke={isDark ? '#86EFAC' : '#1D6135'}
            strokeOpacity={isDark ? '0.13' : '0.11'}
            strokeWidth="1.4"
          />
          <path
            d="M-40 660 C240 600, 460 470, 720 505 C980 540, 1200 370, 1480 330"
            stroke={isDark ? '#D9C2A3' : '#9B754B'}
            strokeOpacity={isDark ? '0.12' : '0.11'}
            strokeWidth="1.1"
            strokeDasharray="6 8"
          />
        </svg>
      )}
    </div>
  );
}
