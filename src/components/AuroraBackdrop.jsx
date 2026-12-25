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

// Delicate deterministic positions for subtle executive sprinkles & glints
const SPRINKLES = [
  { x: '6%', y: '18%', size: 4, tone: 'sage', dur: '15s', delay: '0s' },
  { x: '13%', y: '62%', size: 3.5, tone: 'gold', dur: '18s', delay: '-4s' },
  { x: '21%', y: '34%', size: 3, tone: 'cream', dur: '13s', delay: '-7s' },
  { x: '29%', y: '78%', size: 4.5, tone: 'sage', dur: '17s', delay: '-2s' },
  { x: '37%', y: '14%', size: 3.5, tone: 'gold', dur: '14s', delay: '-9s' },
  { x: '45%', y: '52%', size: 3, tone: 'sage', dur: '19s', delay: '-5s' },
  { x: '54%', y: '24%', size: 4, tone: 'gold', dur: '16s', delay: '-11s' },
  { x: '61%', y: '72%', size: 3.5, tone: 'cream', dur: '15s', delay: '-3s' },
  { x: '68%', y: '40%', size: 3, tone: 'sage', dur: '13s', delay: '-6s' },
  { x: '76%', y: '16%', size: 4.5, tone: 'gold', dur: '18s', delay: '-1s' },
  { x: '82%', y: '66%', size: 3.5, tone: 'sage', dur: '16s', delay: '-8s' },
  { x: '89%', y: '30%', size: 4, tone: 'gold', dur: '14s', delay: '-12s' },
  { x: '94%', y: '56%', size: 3, tone: 'cream', dur: '17s', delay: '-4s' },
  { x: '18%', y: '88%', size: 3.5, tone: 'gold', dur: '15s', delay: '-10s' },
  { x: '48%', y: '86%', size: 4, tone: 'sage', dur: '19s', delay: '-6s' },
  { x: '73%', y: '84%', size: 3, tone: 'gold', dur: '14s', delay: '-2s' },
  { x: '33%', y: '44%', size: 3, tone: 'gold', dur: '16s', delay: '-13s' },
  { x: '85%', y: '44%', size: 3.5, tone: 'sage', dur: '15s', delay: '-7s' },
];

const GLINTS = [
  { x: '11%', y: '26%', size: 10, dur: '6.5s', delay: '0s' },
  { x: '27%', y: '58%', size: 8, dur: '7.5s', delay: '-2s' },
  { x: '43%', y: '20%', size: 9, dur: '6.8s', delay: '-4s' },
  { x: '59%', y: '64%', size: 8, dur: '8s', delay: '-1s' },
  { x: '78%', y: '28%', size: 10, dur: '6.2s', delay: '-3.5s' },
  { x: '91%', y: '72%', size: 8, dur: '7.2s', delay: '-5s' },
  { x: '66%', y: '12%', size: 7, dur: '6.9s', delay: '-2.8s' },
];

export default function AuroraBackdrop({ theme, activeRoute = 'home' }) {
  const isDark = theme === 'dark';
  const isCloudComputing = activeRoute === 'subjects/cc';
  const isDataScience = activeRoute === 'subjects/ds' || activeRoute.startsWith('experiment/');

  return (
    <div
      className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Base Warm Foundation & Botanical Forest Canvas (soft misty sky tint on Cloud Computing) */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isCloudComputing
            ? isDark
              ? 'bg-[linear-gradient(180deg,#0A1C16_0%,#112921_48%,#162A22_100%)]'
              : 'bg-[linear-gradient(180deg,#E5EFEA_0%,#EFF2EC_44%,#F7F1E8_100%)]'
            : isDark
            ? 'bg-[linear-gradient(160deg,#0B1610_0%,#0F1E16_55%,#132219_100%)]'
            : 'bg-[linear-gradient(160deg,#FAF5EC_0%,#F6EFE4_52%,#EFE5D6_100%)]'
        }`}
      />

      {/* Subtle architectural botanical dot-grid */}
      <div
        className={`bg-arch-grid absolute inset-0 transition-opacity duration-500 ${
          isCloudComputing ? 'opacity-40' : 'opacity-100'
        }`}
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 0%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 0%, #000 30%, transparent 100%)',
        }}
      />

      {/* Soft Ambient Glows (Warm Foundation + Forest Sage) */}
      <div
        className={`absolute -top-28 left-1/4 h-[440px] w-[660px] rounded-full blur-[130px] ${
          isDark ? 'bg-emerald-700/[0.18]' : 'bg-[#8FBE9D]/[0.20]'
        }`}
      />
      <div
        className={`absolute top-12 -right-24 h-[420px] w-[540px] rounded-full blur-[130px] ${
          isDark ? 'bg-[#C5A57E]/[0.12]' : 'bg-[#DFC6A6]/[0.35]'
        }`}
      />
      <div
        className={`absolute -bottom-24 left-0 h-[360px] w-[520px] rounded-full blur-[130px] ${
          isDark ? 'bg-[#1D6135]/[0.16]' : 'bg-[#D6E6DA]/[0.45]'
        }`}
      />

      {/* Light Professional Sprinkles & Delicate 4-Point Glints (All Pages) */}
      <div className="absolute inset-0 overflow-hidden">
        {SPRINKLES.map((s, idx) => {
          const colorClass =
            s.tone === 'sage'
              ? isDark
                ? 'bg-[#86EFAC]/60'
                : 'bg-[#287842]/35'
              : s.tone === 'gold'
              ? isDark
                ? 'bg-[#E8D9C3]/65'
                : 'bg-[#AD865B]/40'
              : isDark
              ? 'bg-[#FFFCF7]/55'
              : 'bg-[#C5A57E]/45';
          return (
            <span
              key={`sp-${idx}`}
              className={`bg-sprinkle absolute rounded-full ${colorClass}`}
              style={{
                left: s.x,
                top: s.y,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--dur': s.dur,
                '--delay': s.delay,
              }}
            />
          );
        })}

        {GLINTS.map((g, idx) => (
          <svg
            key={`gl-${idx}`}
            viewBox="0 0 24 24"
            className="bg-glint absolute"
            style={{
              left: g.x,
              top: g.y,
              width: `${g.size}px`,
              height: `${g.size}px`,
              '--dur': g.dur,
              '--delay': g.delay,
            }}
            fill={isDark ? '#E8D9C3' : '#9B754B'}
          >
            <path d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z" />
          </svg>
        ))}
      </div>

      {/* Live Drifting Clouds — Shown when Cloud Computing is open! */}
      {isCloudComputing && (
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-700">
          {/* Soft sun / warm glow behind clouds */}
          <div
            className={`absolute top-10 right-[12%] h-52 w-52 rounded-full blur-3xl ${
              isDark ? 'bg-[#D9C2A3]/[0.12]' : 'bg-[#F5E1C3]/[0.65]'
            }`}
          />

          {/* Layer 1: Upper distant wispy clouds */}
          <CloudShape
            className="cc-cloud-drift-1 absolute top-[6%] left-0 w-[290px] sm:w-[370px] drop-shadow-sm"
            fill={isDark ? '#86B89A' : '#FFFFFF'}
            opacity={isDark ? 0.12 : 0.85}
          />
          <CloudShape
            className="cc-cloud-drift-3 absolute top-[14%] left-0 w-[230px] sm:w-[300px]"
            fill={isDark ? '#D9C2A3' : '#FFFCF7'}
            opacity={isDark ? 0.09 : 0.72}
          />

          {/* Layer 2: Mid-height fluffy drifting clouds */}
          <CloudShape
            className="cc-cloud-drift-2 absolute top-[34%] left-0 w-[320px] sm:w-[420px]"
            fill={isDark ? '#6EA383' : '#FFFFFF'}
            opacity={isDark ? 0.10 : 0.78}
          />
          <CloudShape
            className="cc-cloud-drift-5 absolute top-[48%] left-0 w-[250px] sm:w-[330px]"
            fill={isDark ? '#D9C2A3' : '#FAF3E7'}
            opacity={isDark ? 0.08 : 0.72}
          />

          {/* Layer 3: Lower calm horizon clouds */}
          <CloudShape
            className="cc-cloud-drift-4 absolute top-[68%] left-0 w-[360px] sm:w-[460px]"
            fill={isDark ? '#548C6A' : '#FFFFFF'}
            opacity={isDark ? 0.10 : 0.75}
          />
          <CloudShape
            className="cc-cloud-drift-6 absolute bottom-[6%] left-0 w-[240px] sm:w-[320px]"
            fill={isDark ? '#A9D2B4' : '#FFFBF3'}
            opacity={isDark ? 0.09 : 0.78}
          />

          {/* Soft bottom horizon cloud bank */}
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

      {/* Subtle Animated Data Science Constellation Backdrop */}
      {isDataScience && (
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-700">
          <svg viewBox="0 0 1200 720" className="w-full h-full opacity-55" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g stroke={isDark ? '#86EFAC' : '#1D6135'} strokeOpacity={isDark ? '0.18' : '0.12'} strokeWidth="1.2" strokeDasharray="5 7" className="mv-dash-flow">
              <path d="M120 160 L340 240 L580 140 L840 260 L1080 160" fill="none" />
              <path d="M220 480 L460 390 L700 520 L980 410" fill="none" />
              <path d="M340 240 L460 390 M580 140 L700 520 M840 260 L980 410" fill="none" />
            </g>
            {[
              [120, 160, '0s'], [340, 240, '0.4s'], [580, 140, '0.8s'], [840, 260, '1.2s'], [1080, 160, '1.6s'],
              [220, 480, '0.3s'], [460, 390, '0.7s'], [700, 520, '1.1s'], [980, 410, '1.5s'],
            ].map(([cx, cy, delay], i) => (
              <g key={i} className="mv-float-slow" style={{ animationDelay: delay }}>
                <circle cx={cx} cy={cy} r="6" fill={isDark ? '#4ADE80' : '#287842'} fillOpacity={isDark ? '0.28' : '0.18'} />
                <circle cx={cx} cy={cy} r="2.6" fill={isDark ? '#D9C2A3' : '#164E2B'} fillOpacity={isDark ? '0.55' : '0.35'} />
              </g>
            ))}
          </svg>
        </div>
      )}
    </div>
  );
}
