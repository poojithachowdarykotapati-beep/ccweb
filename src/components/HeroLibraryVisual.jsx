import React from 'react';

/**
 * Animated bespoke SVG centerpiece visual placed beside
 * "Poojitha's Digital Library" inside the Home Hero.
 * Outer <g transform="translate(...)"> wraps inner animated <g className="mv-...">
 * so CSS transforms NEVER override SVG positioning.
 */
export default function HeroLibraryVisual({ className = '' }) {
  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 240 200"
        className="w-full h-auto drop-shadow-sm"
        fill="none"
      >
        <defs>
          <radialGradient id="hv-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A9D2B4" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#E8D9C3" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F7F1E8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hv-book-l" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFCF7" />
            <stop offset="100%" stopColor="#F1E6D6" />
          </linearGradient>
          <linearGradient id="hv-book-r" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFCF7" />
            <stop offset="100%" stopColor="#E8D9C3" />
          </linearGradient>
          <linearGradient id="hv-cover" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0D2F1B" />
            <stop offset="100%" stopColor="#287842" />
          </linearGradient>
        </defs>

        {/* Soft botanical warm aura */}
        <circle cx="120" cy="100" r="88" fill="url(#hv-aura)" />

        {/* Orbital dashed tracks */}
        <ellipse
          cx="120"
          cy="102"
          rx="90"
          ry="58"
          stroke="#287842"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeDasharray="5 6"
          className="mv-dash-flow"
        />
        <ellipse
          cx="120"
          cy="102"
          rx="66"
          ry="42"
          stroke="#AD865B"
          strokeOpacity="0.34"
          strokeWidth="1.1"
          strokeDasharray="3 5"
          className="mv-dash-flow"
        />

        {/* Orbiting data/knowledge beacons */}
        <circle r="4.2" fill="#287842" stroke="#FFFCF7" strokeWidth="1.4">
          <animateMotion dur="9s" repeatCount="indefinite" path="M30,102 a90,58 0 1,0 180,0 a90,58 0 1,0 -180,0" />
        </circle>
        <circle r="3.6" fill="#C5A57E" stroke="#FFFCF7" strokeWidth="1.2">
          <animateMotion dur="6.8s" repeatCount="indefinite" path="M186,102 a66,42 0 1,0 -132,0 a66,42 0 1,0 132,0" />
        </circle>

        {/* Centerpiece Floating Open Digital Library Book */}
        <g className="mv-float">
          <rect x="64" y="90" width="112" height="58" rx="9" fill="url(#hv-cover)" />
          <path
            d="M120 142 C104 134, 82 135, 70 138 L70 84 C84 80, 106 82, 120 90 Z"
            fill="url(#hv-book-l)"
            stroke="#C5A57E"
            strokeWidth="1.2"
          />
          <path
            d="M120 142 C136 134, 158 135, 170 138 L170 84 C156 80, 134 82, 120 90 Z"
            fill="url(#hv-book-r)"
            stroke="#C5A57E"
            strokeWidth="1.2"
          />
          <line x1="120" y1="90" x2="120" y2="142" stroke="#164E2B" strokeWidth="2" />
          <rect x="78" y="96" width="32" height="4" rx="2" fill="#164E2B" fillOpacity="0.7" className="mv-cell-pulse" />
          <rect x="78" y="106" width="26" height="3.5" rx="1.75" fill="#4E6357" fillOpacity="0.45" className="mv-cell-pulse" style={{ animationDelay: '0.3s' }} />
          <rect x="78" y="115" width="30" height="3.5" rx="1.75" fill="#4E6357" fillOpacity="0.45" className="mv-cell-pulse" style={{ animationDelay: '0.6s' }} />
          <rect x="78" y="124" width="22" height="3.5" rx="1.75" fill="#AD865B" fillOpacity="0.7" className="mv-cell-pulse" style={{ animationDelay: '0.9s' }} />
          <rect x="132" y="118" width="6" height="12" rx="2" fill="#287842" className="mv-bar-1" />
          <rect x="142" y="108" width="6" height="22" rx="2" fill="#164E2B" className="mv-bar-2" />
          <rect x="152" y="114" width="6" height="16" rx="2" fill="#AD865B" className="mv-bar-1" style={{ animationDelay: '0.4s' }} />
          <rect x="130" y="96" width="30" height="4" rx="2" fill="#AD865B" fillOpacity="0.75" />
          <path d="M127 89 L127 110 L131 106 L135 110 L135 89 Z" fill="#C5A57E" />
        </g>

        {/* Top-right: Mini Cloud Badge (correctly nested!) */}
        <g transform="translate(158, 24)">
          <g className="mv-float-slow">
            <rect width="58" height="34" rx="10" fill="#FFFCF7" stroke="#DFD1BC" strokeWidth="1.2" />
            <path
              d="M18 24h22c4 0 7-3 7-6 0-3-2-6-5-6-1-5-5-8-10-8-4 0-8 2-10 6-4 0-7 3-7 7 0 4 1 7 3 7z"
              fill="#1D6135"
            />
            <circle cx="46" cy="9" r="2.8" fill="#4ADE80" className="mv-blink" />
          </g>
        </g>

        {/* Top-left: Code Tile (correctly nested!) */}
        <g transform="translate(22, 28)">
          <g className="mv-float" style={{ animationDelay: '0.7s' }}>
            <rect width="52" height="34" rx="9" fill="#164E2B" stroke="#E8D9C3" strokeWidth="1.2" />
            <text x="26" y="21.5" textAnchor="middle" fill="#F7F1E8" fontSize="11.5" fontWeight="800" fontFamily="monospace">&lt;/&gt;</text>
          </g>
        </g>

        {/* Bottom-right: Live Mini Chart Badge (correctly nested!) */}
        <g transform="translate(158, 140)">
          <g className="mv-float-slow" style={{ animationDelay: '0.9s' }}>
            <rect width="58" height="34" rx="9" fill="#13261C" stroke="#D9C2A3" strokeWidth="1.2" />
            <rect x="11" y="18" width="6" height="9" rx="1.5" fill="#86EFAC" className="mv-bar-1" />
            <rect x="21" y="12" width="6" height="15" rx="1.5" fill="#FDE68A" className="mv-bar-2" />
            <rect x="31" y="15" width="6" height="12" rx="1.5" fill="#4ADE80" className="mv-bar-1" style={{ animationDelay: '0.3s' }} />
            <rect x="41" y="9" width="6" height="18" rx="1.5" fill="#E8D9C3" className="mv-bar-2" style={{ animationDelay: '0.5s' }} />
          </g>
        </g>

        {/* Bottom-left: Sleek Animated Database / Analytics Icon Badge (replaces old DS pill!) */}
        <g transform="translate(22, 138)">
          <g className="mv-float" style={{ animationDelay: '0.4s' }}>
            <rect width="52" height="34" rx="9" fill="#F5EDE0" stroke="#C5A57E" strokeWidth="1.2" />
            {/* Stacked DB cylinders */}
            <path d="M16 14 v10 c0 2.2 4.5 4 10 4 s10-1.8 10-4 V14" fill="#164E2B" />
            <path d="M16 19 c0 2.2 4.5 4 10 4 s10-1.8 10-4" fill="none" stroke="#E8D9C3" strokeWidth="1.3" />
            <ellipse cx="26" cy="14" rx="10" ry="3.8" fill="#287842" stroke="#E8D9C3" strokeWidth="1.2" />
            <circle cx="42" cy="9" r="2.6" fill="#AD865B" className="mv-blink" />
          </g>
        </g>
      </svg>
    </div>
  );
}
