import React from 'react';

/**
 * Compact animated SVG visual artwork for every experiment card
 * across Cloud Computing (CC Exp 1 + template for new labs)
 * and Data Science (all 10 real experiments).
 */
export default function ExperimentVisual({ subject = 'ds', num = 1, className = '' }) {
  const key = `${subject}-${num}`;

  const renderArtwork = () => {
    switch (key) {
      /* ==================== CLOUD COMPUTING EXPERIMENTS ==================== */
      case 'cc-1':
        return (
          <svg viewBox="0 0 280 112" className="h-full w-full" role="img" aria-label="Animated VirtualBox Ubuntu VM setup">
            <defs>
              <linearGradient id="exp-cc1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D2F1B" />
                <stop offset="100%" stopColor="#287842" />
              </linearGradient>
            </defs>
            <rect width="280" height="112" fill="url(#exp-cc1)" />
            {/* VM Box */}
            <g className="mv-float-slow">
              <rect x="22" y="24" width="136" height="68" rx="9" fill="#0B1F14" stroke="#D9C2A3" strokeOpacity="0.7" strokeWidth="1.3" />
              <circle cx="36" cy="37" r="3" fill="#FCA5A5" />
              <circle cx="46" cy="37" r="3" fill="#FDE68A" />
              <circle cx="56" cy="37" r="3" fill="#4ADE80" className="mv-blink" />
              <text x="98" y="40" textAnchor="middle" fill="#D9C2A3" fontSize="8" fontWeight="700" fontFamily="monospace">Ubuntu 14.04</text>
              <text x="34" y="59" fill="#86EFAC" fontSize="8.5" fontFamily="monospace">$ mkdir sathya</text>
              <text x="34" y="73" fill="#F5EDE0" fontSize="8.5" fontFamily="monospace">$ find ./index</text>
              <rect x="114" y="66" width="5" height="9" rx="1" fill="#4ADE80" className="mv-blink" />
            </g>
            {/* Resource bars */}
            <g transform="translate(174, 28)">
              <text x="0" y="10" fill="#E8D9C3" fontSize="7.8" fontWeight="700" fontFamily="monospace">RAM · 2GB</text>
              <rect x="0" y="15" width="84" height="7" rx="3.5" fill="#0B1F14" />
              <rect x="0" y="15" width="58" height="7" rx="3.5" fill="#4ADE80" className="mv-cell-pulse" />
              <text x="0" y="38" fill="#E8D9C3" fontSize="7.8" fontWeight="700" fontFamily="monospace">DISK · 200GB</text>
              <rect x="0" y="43" width="84" height="7" rx="3.5" fill="#0B1F14" />
              <rect x="0" y="43" width="68" height="7" rx="3.5" fill="#D9C2A3" className="mv-cell-pulse" style={{ animationDelay: '0.5s' }} />
              <text x="0" y="65" fill="#86EFAC" fontSize="7.5" fontWeight="700" fontFamily="monospace">● RUNNING</text>
            </g>
          </svg>
        );

      case 'ds-1':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated Pandas CSV and JSON processing">
            <rect width="280" height="100" fill="#132F20" />
            {[
              { x: 20, label: 'CSV', d: '0s', bg: '#F5EDE0' },
              { x: 70, label: 'TSV', d: '0.3s', bg: '#D9C2A3' },
              { x: 120, label: 'JSON', d: '0.6s', bg: '#86EFAC' },
            ].map((f) => (
              <g key={f.label} className="mv-float-slow" style={{ animationDelay: f.d }}>
                <rect x={f.x} y="30" width="40" height="38" rx="6" fill={f.bg} />
                <text x={f.x + 20} y="53" textAnchor="middle" fill="#13261C" fontSize="8.5" fontWeight="800" fontFamily="monospace">{f.label}</text>
              </g>
            ))}
            <path d="M168 49 L194 49" stroke="#D9C2A3" strokeWidth="2" strokeDasharray="4 4" className="mv-dash-flow" />
            <g className="mv-node-glow">
              <rect x="200" y="24" width="62" height="50" rx="8" fill="#287842" stroke="#E8D9C3" />
              <text x="231" y="47" textAnchor="middle" fill="#FFFCF7" fontSize="9.5" fontWeight="800" fontFamily="monospace">pd.DF</text>
              <text x="231" y="61" textAnchor="middle" fill="#D4E8D9" fontSize="7" fontFamily="monospace">Excel / I/O</text>
            </g>
          </svg>
        );

      case 'ds-2':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated REST API and SQL database flow">
            <rect width="280" height="100" fill="#163526" />
            <rect x="24" y="28" width="68" height="44" rx="8" fill="#F5EDE0" className="mv-float" />
            <text x="58" y="48" textAnchor="middle" fill="#13261C" fontSize="9.5" fontWeight="800" fontFamily="monospace">API</text>
            <text x="58" y="61" textAnchor="middle" fill="#6F5030" fontSize="7.2" fontFamily="monospace">GitHub REST</text>
            <path d="M98 50 L182 50" stroke="#86EFAC" strokeWidth="2" strokeDasharray="5 5" className="mv-dash-flow" />
            <circle r="4" fill="#FDE68A">
              <animateMotion dur="2s" repeatCount="indefinite" path="M98 50 L182 50" />
            </circle>
            <g className="mv-node-glow">
              <rect x="188" y="26" width="68" height="48" rx="8" fill="#0B2216" stroke="#D9C2A3" strokeWidth="1.3" />
              <ellipse cx="222" cy="36" rx="22" ry="5" fill="#287842" />
              <text x="222" y="59" textAnchor="middle" fill="#F5EDE0" fontSize="9.5" fontWeight="800" fontFamily="monospace">SQL DB</text>
            </g>
          </svg>
        );

      case 'ds-3':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated data cleaning and regex transformation">
            <rect width="280" height="100" fill="#1E3D2D" />
            <rect x="20" y="26" width="54" height="12" rx="6" fill="#FCA5A5" className="mv-pill-slide" />
            <rect x="28" y="45" width="46" height="12" rx="6" fill="#FDE68A" className="mv-pill-slide" style={{ animationDelay: '0.5s' }} />
            <rect x="18" y="64" width="58" height="12" rx="6" fill="#E8D9C3" className="mv-pill-slide" style={{ animationDelay: '1s' }} />
            <polygon points="104,24 142,40 142,62 104,78" fill="#D9C2A3" fillOpacity="0.25" stroke="#D9C2A3" />
            <text x="122" y="54" textAnchor="middle" fill="#FFFCF7" fontSize="7.5" fontWeight="800" fontFamily="monospace">REGEX</text>
            <rect x="158" y="22" width="100" height="56" rx="8" fill="#FFFCF7" />
            {[34, 48, 62].map((y, idx) => (
              <rect key={y} x="172" y={y} width="72" height="7" rx="3.5" fill={idx === 1 ? '#AD865B' : '#287842'} className="mv-row-hi" style={{ animationDelay: `${idx * 0.45}s` }} />
            ))}
          </svg>
        );

      case 'ds-4':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated dataframe merge and stacking">
            <rect width="280" height="100" fill="#143222" />
            <g className="mv-layer-shift">
              <rect x="28" y="22" width="84" height="24" rx="6" fill="#E8D9C3" />
              <text x="70" y="37" textAnchor="middle" fill="#13261C" fontSize="8.5" fontWeight="800" fontFamily="monospace">df_left</text>
            </g>
            <g className="mv-layer-shift" style={{ animationDelay: '0.8s' }}>
              <rect x="28" y="56" width="84" height="24" rx="6" fill="#86EFAC" />
              <text x="70" y="71" textAnchor="middle" fill="#13261C" fontSize="8.5" fontWeight="800" fontFamily="monospace">df_right</text>
            </g>
            <path d="M122 34 L162 50 M122 68 L162 50" stroke="#D9C2A3" strokeWidth="2" strokeDasharray="4 4" className="mv-dash-flow" />
            <g className="mv-node-glow">
              <rect x="166" y="26" width="88" height="48" rx="8" fill="#0B2216" stroke="#86EFAC" strokeWidth="1.4" />
              <text x="210" y="48" textAnchor="middle" fill="#FDE68A" fontSize="9.2" fontWeight="800" fontFamily="monospace">pd.merge()</text>
              <text x="210" y="61" textAnchor="middle" fill="#D4E8D9" fontSize="7.2" fontFamily="monospace">stack • join</text>
            </g>
          </svg>
        );

      case 'ds-5':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated data visualization charts">
            <rect width="280" height="100" fill="#164E2B" />
            {[
              { x: 30, h: 36, c: '#F5EDE0', cls: 'mv-bar-1' },
              { x: 54, h: 52, c: '#86EFAC', cls: 'mv-bar-2' },
              { x: 78, h: 28, c: '#D9C2A3', cls: 'mv-bar-1' },
              { x: 102, h: 60, c: '#4ADE80', cls: 'mv-bar-2' },
            ].map((b) => (
              <rect key={b.x} x={b.x} y={80 - b.h} width="16" height={b.h} rx="4" fill={b.c} className={b.cls} />
            ))}
            <path d="M142 74 L170 50 L198 58 L226 32 L254 24" fill="none" stroke="#FFFCF7" strokeWidth="2.6" strokeLinecap="round" />
            <circle r="4.5" fill="#FDE68A">
              <animateMotion dur="2.8s" repeatCount="indefinite" path="M142 74 L170 50 L198 58 L226 32 L254 24" />
            </circle>
          </svg>
        );

      case 'ds-6':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated time series wave">
            <rect width="280" height="100" fill="#102C1E" />
            <path d="M16 68 Q48 24, 80 56 T144 48 T208 38 T264 26 L264 84 L16 84 Z" fill="#86EFAC" fillOpacity="0.18" />
            <path d="M16 68 Q48 24, 80 56 T144 48 T208 38 T264 26" fill="none" stroke="#86EFAC" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M16 60 Q48 48, 80 54 T144 46 T208 42 T264 34" fill="none" stroke="#D9C2A3" strokeWidth="1.6" strokeDasharray="5 5" className="mv-dash-flow" />
            <circle r="4.5" fill="#FDE68A">
              <animateMotion dur="3.4s" repeatCount="indefinite" path="M16 68 Q48 24, 80 56 T144 48 T208 38 T264 26" />
            </circle>
          </svg>
        );

      case 'ds-7':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated aggregation and groupby summary">
            <rect width="280" height="100" fill="#1C3A29" />
            {[[28, 22, '#E8D9C3'], [28, 44, '#86EFAC'], [28, 66, '#D9C2A3']].map(([x, y, c], i) => (
              <rect key={i} x={x} y={y} width="54" height="14" rx="4" fill={c} className="mv-pill-slide" style={{ animationDelay: `${i * 0.4}s` }} />
            ))}
            <path d="M116 50 L158 50" stroke="#F5EDE0" strokeWidth="2" strokeDasharray="4 4" className="mv-dash-flow" />
            <g className="mv-float">
              <rect x="166" y="24" width="90" height="52" rx="9" fill="#FFFCF7" />
              <text x="211" y="47" textAnchor="middle" fill="#164E2B" fontSize="9.5" fontWeight="800" fontFamily="monospace">GROUP BY</text>
              <text x="211" y="61" textAnchor="middle" fill="#6F5030" fontSize="7.8" fontFamily="monospace">sum • mean • agg</text>
            </g>
          </svg>
        );

      case 'ds-8':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated web scraping and product reviews EDA">
            <rect width="280" height="100" fill="#142C20" />
            <rect x="24" y="20" width="110" height="62" rx="8" fill="#0A1D13" stroke="#D9C2A3" strokeOpacity="0.6" />
            <text x="36" y="42" fill="#86EFAC" fontSize="8.5" fontFamily="monospace">&lt;div class=&quot;rev&quot;&gt;</text>
            <text x="36" y="56" fill="#F5EDE0" fontSize="8.2" fontFamily="monospace">BeautifulSoup()</text>
            <text x="36" y="70" fill="#FDE68A" fontSize="8" fontFamily="monospace">★ ★ ★ ★ ☆</text>
            <g className="mv-slide-right">
              <circle cx="206" cy="48" r="22" fill="#287842" fillOpacity="0.35" stroke="#86EFAC" strokeWidth="2.5" />
              <line x1="222" y1="64" x2="238" y2="80" stroke="#E8D9C3" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </svg>
        );

      case 'ds-9':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated customer personality K-Means clusters">
            <rect width="280" height="100" fill="#0F261A" />
            <circle cx="84" cy="50" r="28" fill="#86EFAC" fillOpacity="0.16" stroke="#86EFAC" strokeOpacity="0.4" className="mv-pulse-ring" />
            <g className="mv-drift-a">
              <circle cx="72" cy="42" r="4" fill="#86EFAC" />
              <circle cx="94" cy="38" r="4" fill="#86EFAC" />
              <circle cx="82" cy="62" r="4" fill="#86EFAC" />
              <circle cx="98" cy="56" r="4" fill="#86EFAC" />
            </g>
            <circle cx="196" cy="52" r="28" fill="#D9C2A3" fillOpacity="0.18" stroke="#E8D9C3" strokeOpacity="0.45" className="mv-pulse-ring" style={{ animationDelay: '1s' }} />
            <g className="mv-drift-b">
              <circle cx="182" cy="42" r="4" fill="#E8D9C3" />
              <circle cx="208" cy="44" r="4" fill="#E8D9C3" />
              <circle cx="192" cy="64" r="4" fill="#E8D9C3" />
              <circle cx="212" cy="58" r="4" fill="#E8D9C3" />
            </g>
            <text x="140" y="90" textAnchor="middle" fill="#F5EDE0" fontSize="8" fontWeight="700" fontFamily="monospace">K-MEANS CLUSTERING</text>
          </svg>
        );

      case 'ds-10':
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated NLP text emotion detection">
            <rect width="280" height="100" fill="#183827" />
            <g className="mv-float">
              <rect x="24" y="26" width="110" height="44" rx="10" fill="#FFFCF7" />
              <polygon points="44,70 56,70 42,82" fill="#FFFCF7" />
              <text x="79" y="51" textAnchor="middle" fill="#13261C" fontSize="9.5" fontWeight="700" fontFamily="monospace">&quot;Great Lab!&quot;</text>
            </g>
            <g transform="translate(152, 24)">
              <text x="0" y="10" fill="#86EFAC" fontSize="7.8" fontWeight="700" fontFamily="monospace">JOY · 92%</text>
              <rect x="0" y="15" width="104" height="8" rx="4" fill="#0B2216" />
              <rect x="0" y="15" width="90" height="8" rx="4" fill="#4ADE80" className="mv-cell-pulse" />
              <text x="0" y="38" fill="#E8D9C3" fontSize="7.8" fontWeight="700" fontFamily="monospace">NLP SCORE</text>
              <rect x="0" y="43" width="104" height="8" rx="4" fill="#0B2216" />
              <rect x="0" y="43" width="66" height="8" rx="4" fill="#D9C2A3" className="mv-cell-pulse" style={{ animationDelay: '0.5s' }} />
            </g>
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 280 100" className="h-full w-full" role="img" aria-label="Animated cloud computing lab">
            <rect width="280" height="100" fill="#164E2B" />
            <path className="mv-float" d="M108 62h64c10 0 18-7 18-16 0-8-6-15-15-16-2-12-13-20-26-20-11 0-21 6-26 15-10 0-18 8-18 18 0 10 1 19 3 19z" fill="#FFFCF7" />
            <text x="140" y="49" textAnchor="middle" fill="#123F23" fontSize="10" fontWeight="800" fontFamily="monospace">EXP {String(num).padStart(2, '0')}</text>
            <path d="M40 80 L240 80" stroke="#D9C2A3" strokeWidth="1.5" strokeDasharray="5 5" className="mv-dash-flow" />
          </svg>
        );
    }
  };

  return (
    <div className={`relative overflow-hidden bg-[#13261C] ${className}`}>
      {renderArtwork()}
    </div>
  );
}
