import React from 'react';

/**
 * Wide animated SVG visual banners for Subject cards (Cloud Computing & Data Science)
 * displayed on both HomeView and SubjectsView.
 * Zero transform conflicts — all translations wrap inner animated groups.
 */
export default function SubjectVisual({ subject = 'cc', className = '' }) {
  if (subject === 'cc') {
    return (
      <div className={`relative overflow-hidden bg-[#0E291A] ${className}`} aria-hidden="true">
        <svg viewBox="0 0 480 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="sv-cc-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0C2416" />
              <stop offset="52%" stopColor="#164E2B" />
              <stop offset="100%" stopColor="#6F5030" />
            </linearGradient>
            <linearGradient id="sv-cc-cloud" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFCF7" />
              <stop offset="100%" stopColor="#EDE2D0" />
            </linearGradient>
          </defs>
          <rect width="480" height="144" fill="url(#sv-cc-bg)" />

          {/* Subtle dot grid */}
          <g opacity="0.16" fill="#E8D9C3">
            {[30, 74, 118, 162, 206, 250, 294, 338, 382, 426].map((x) =>
              [22, 54, 86, 118].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />)
            )}
          </g>

          {/* Drifting distant wispy clouds */}
          <g transform="translate(36, 18)">
            <path className="mv-float-slow" d="M0 24h58c8 0 14-5 14-12 0-6-5-11-11-12-2-9-10-15-20-15-8 0-15 4-19 10-8 0-14 6-14 14 0 8-8 15-8 15z" fill="#FFFCF7" fillOpacity="0.14" />
          </g>
          <g transform="translate(358, 16)">
            <path className="mv-float-slow" style={{ animationDelay: '1.1s' }} d="M0 24h66c9 0 16-6 16-13 0-7-5-12-12-13-2-10-11-17-22-17-9 0-17 5-21 12-9 0-16 6-16 15 0 8-11 16-11 16z" fill="#FFFCF7" fillOpacity="0.16" />
          </g>

          {/* Flowing dashed architecture links */}
          <path d="M126 96 L240 66 L354 96" fill="none" stroke="#E8D9C3" strokeWidth="1.6" strokeDasharray="5 5" className="mv-dash-flow" />
          <path d="M240 66 L240 110" fill="none" stroke="#86EFAC" strokeWidth="1.6" strokeDasharray="4 4" className="mv-dash-flow" />

          {/* Live moving packets */}
          <circle r="3.6" fill="#FDE68A">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M240 66 L126 96" />
          </circle>
          <circle r="3.6" fill="#86EFAC">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M240 66 L354 96" />
          </circle>

          {/* Center floating hero cloud */}
          <g className="mv-float">
            <path
              d="M196 76h88c14 0 24-9 24-21 0-11-8-20-19-21-4-16-18-27-37-27-16 0-29 8-35 21-1-.1-2-.2-4-.2-13 0-24 10-24 23 0 12 4 25.2 7 25.2z"
              fill="url(#sv-cc-cloud)"
              stroke="#D9C2A3"
              strokeWidth="1.2"
            />
            <text x="240" y="59" textAnchor="middle" fill="#123F23" fontSize="11.5" fontWeight="800" fontFamily="monospace">CLOUD</text>
          </g>

          {/* Left / Center / Right Service Pills */}
          <g transform="translate(82, 92)">
            <g className="mv-node-glow">
              <rect width="84" height="30" rx="8" fill="#0B2216" fillOpacity="0.8" stroke="#D9C2A3" strokeOpacity="0.7" strokeWidth="1.2" />
              <circle cx="14" cy="15" r="3" fill="#4ADE80" className="mv-blink" />
              <text x="49" y="19" textAnchor="middle" fill="#F7F1E8" fontSize="9.5" fontWeight="700" fontFamily="monospace">IaaS · VMs</text>
            </g>
          </g>
          <g transform="translate(198, 102)">
            <g className="mv-node-glow" style={{ animationDelay: '0.6s' }}>
              <rect width="84" height="28" rx="8" fill="#287842" stroke="#E8D9C3" strokeWidth="1.2" />
              <text x="42" y="18" textAnchor="middle" fill="#FFFCF7" fontSize="9.5" fontWeight="700" fontFamily="monospace">PaaS · Apps</text>
            </g>
          </g>
          <g transform="translate(314, 92)">
            <g className="mv-node-glow" style={{ animationDelay: '1.1s' }}>
              <rect width="84" height="30" rx="8" fill="#F5EDE0" stroke="#C5A57E" strokeWidth="1.2" />
              <circle cx="14" cy="15" r="3" fill="#1D6135" className="mv-blink" />
              <text x="49" y="19" textAnchor="middle" fill="#13261C" fontSize="9.5" fontWeight="800" fontFamily="monospace">AWS · S3</text>
            </g>
          </g>

          {/* Subject tag */}
          <rect x="14" y="14" width="76" height="20" rx="6" fill="#FFFCF7" fillOpacity="0.16" />
          <text x="52" y="27.5" textAnchor="middle" fill="#F5EDE0" fontSize="9.2" fontWeight="700" fontFamily="monospace">SUBJECT 01</text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#13261C] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 480 144" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sv-ds-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#13261C" />
            <stop offset="52%" stopColor="#1D6135" />
            <stop offset="100%" stopColor="#8F6A42" />
          </linearGradient>
          <linearGradient id="sv-ds-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#86EFAC" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect width="480" height="144" fill="url(#sv-ds-bg)" />

        {/* Subtle grid */}
        <g stroke="#E8D9C3" strokeOpacity="0.12" strokeWidth="1">
          {[36, 68, 100, 128].map((y) => (
            <line key={y} x1="0" y1={y} x2="480" y2={y} />
          ))}
        </g>

        {/* Left animated histogram bars */}
        <g transform="translate(26, 38)">
          <rect width="128" height="84" rx="10" fill="#0B1E14" fillOpacity="0.6" stroke="#D9C2A3" strokeOpacity="0.55" />
          {[
            { x: 18, h: 32, c: '#E8D9C3', cls: 'mv-bar-1', d: '0s' },
            { x: 40, h: 48, c: '#86EFAC', cls: 'mv-bar-2', d: '0.3s' },
            { x: 62, h: 28, c: '#F5EDE0', cls: 'mv-bar-1', d: '0.6s' },
            { x: 84, h: 56, c: '#4ADE80', cls: 'mv-bar-2', d: '0.9s' },
            { x: 106, h: 40, c: '#D9C2A3', cls: 'mv-bar-1', d: '1.2s' },
          ].map((b) => (
            <rect key={b.x} x={b.x} y={70 - b.h} width="12" height={b.h} rx="3" fill={b.c} className={b.cls} style={{ animationDelay: b.d }} />
          ))}
        </g>

        {/* Center flowing analytics wave */}
        <path d="M174 102 L212 78 L250 86 L288 54 L326 64 L364 38 L452 28 L452 122 L174 122 Z" fill="url(#sv-ds-area)" />
        <path d="M174 102 L212 78 L250 86 L288 54 L326 64 L364 38 L452 28" fill="none" stroke="#86EFAC" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="5" fill="#FDE68A" stroke="#13261C" strokeWidth="1.8">
          <animateMotion dur="3.6s" repeatCount="indefinite" path="M174 102 L212 78 L250 86 L288 54 L326 64 L364 38 L452 28" />
        </circle>

        {/* Right drifting ML cluster dots */}
        <g transform="translate(384, 78)">
          <circle cx="0" cy="0" r="28" fill="#D9C2A3" fillOpacity="0.16" stroke="#E8D9C3" strokeOpacity="0.4" className="mv-pulse-ring" />
          <g className="mv-drift-a">
            <circle cx="-12" cy="-8" r="4" fill="#F5EDE0" />
            <circle cx="10" cy="-10" r="3.6" fill="#86EFAC" />
            <circle cx="-4" cy="12" r="4" fill="#D9C2A3" />
            <circle cx="14" cy="8" r="3.6" fill="#FDE68A" />
          </g>
        </g>

        {/* Tech mini pills */}
        <g transform="translate(176, 102)">
          <rect width="154" height="22" rx="6" fill="#FFFCF7" fillOpacity="0.92" />
          <text x="77" y="14.5" textAnchor="middle" fill="#13261C" fontSize="8.8" fontWeight="800" fontFamily="monospace">Python · Pandas · ML</text>
        </g>

        <rect x="14" y="14" width="76" height="20" rx="6" fill="#FFFCF7" fillOpacity="0.16" />
        <text x="52" y="27.5" textAnchor="middle" fill="#F5EDE0" fontSize="9.2" fontWeight="700" fontFamily="monospace">SUBJECT 02</text>
      </svg>
    </div>
  );
}
