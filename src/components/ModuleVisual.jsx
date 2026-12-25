import React from 'react';

/**
 * Animated bespoke SVG graphic visuals for every module across
 * Cloud Computing (5 modules) and Data Science (5 modules).
 * Styled in the Forest Green & Warm Foundation palette with live
 * CSS + SVG object motion (floating clouds, flowing packets, breathing charts,
 * drifting ML clusters, shimmering matrices).
 */
export default function ModuleVisual({ subject = 'cc', num = 1, className = '' }) {
  const key = `${subject}-${num}`;

  const renderArtwork = () => {
    switch (key) {
      /* ==================== CLOUD COMPUTING ==================== */
      case 'cc-1':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated cloud computing and virtualization diagram">
            <defs>
              <linearGradient id="cc1-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D2F1B" />
                <stop offset="55%" stopColor="#164E2B" />
                <stop offset="100%" stopColor="#287842" />
              </linearGradient>
              <linearGradient id="cc1-cloud" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFCF7" />
                <stop offset="100%" stopColor="#EFE6D8" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#cc1-bg)" />
            {/* subtle dot field */}
            <g opacity="0.2" fill="#D9C2A3">
              {[24, 58, 92, 126, 160, 194, 228, 262, 296, 330].map((x) =>
                [22, 52, 82, 112, 138].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />)
              )}
            </g>
            {/* Pulsing signal rings */}
            <circle cx="180" cy="52" r="46" fill="none" stroke="#D9C2A3" strokeOpacity="0.35" className="mv-pulse-ring" />
            <circle cx="180" cy="52" r="62" fill="none" stroke="#86EFAC" strokeOpacity="0.24" strokeDasharray="4 6" className="mv-pulse-ring" style={{ animationDelay: '1.1s' }} />

            {/* Dashed flowing connector lines */}
            <path d="M180 68 L108 100" stroke="#D9C2A3" strokeWidth="1.6" strokeDasharray="5 5" className="mv-dash-flow" />
            <path d="M180 68 L180 100" stroke="#D9C2A3" strokeWidth="1.6" strokeDasharray="5 5" className="mv-dash-flow" />
            <path d="M180 68 L252 100" stroke="#D9C2A3" strokeWidth="1.6" strokeDasharray="5 5" className="mv-dash-flow" />

            {/* Live moving data packets */}
            <circle r="3.2" fill="#FDE68A">
              <animateMotion dur="2.1s" repeatCount="indefinite" path="M180 68 L108 100" />
            </circle>
            <circle r="3.2" fill="#86EFAC">
              <animateMotion dur="1.7s" repeatCount="indefinite" path="M180 68 L180 100" />
            </circle>
            <circle r="3.2" fill="#FDE68A">
              <animateMotion dur="2.3s" repeatCount="indefinite" path="M180 68 L252 100" />
            </circle>

            {/* Floating Cloud */}
            <g className="mv-float">
              <path
                d="M144 68h72c12 0 21-8 21-18 0-10-7-17-17-18-3-14-16-24-32-24-13 0-25 7-30 18-1-.1-2-.2-3-.2-11 0-21 8.5-21 19.5 0 11 4.5 22.7 10 22.7z"
                fill="url(#cc1-cloud)"
                stroke="#D9C2A3"
                strokeWidth="1"
              />
              <text x="180" y="54" textAnchor="middle" fill="#123F23" fontSize="10.5" fontWeight="800" fontFamily="monospace">CLOUD HOST</text>
            </g>

            {/* Small background drifting mini cloud */}
            <path className="mv-float-slow" d="M276 34h28c5 0 9-3 9-7s-3-7-7-7c-1-5-6-9-12-9-5 0-9 3-11 7-4 0-7 3-7 8 0 4 0 8 0 8z" fill="#FFFCF7" fillOpacity="0.22" />

            {/* 3 Hypervisor VMs */}
            {[
              { x: 70, label: 'VM · Xen', delay: '0s' },
              { x: 144, label: 'VM · ESXi', delay: '0.5s' },
              { x: 218, label: 'Hyper-V', delay: '1s' },
            ].map((vm) => (
              <g key={vm.label} className="mv-node-glow" style={{ animationDelay: vm.delay }}>
                <rect x={vm.x} y="100" width="72" height="34" rx="8" fill="#0B2415" fillOpacity="0.72" stroke="#D9C2A3" strokeOpacity="0.65" strokeWidth="1.2" />
                <circle cx={vm.x + 12} cy="117" r="3.2" fill="#4ADE80" className="mv-blink" style={{ animationDelay: vm.delay }} />
                <text x={vm.x + 42} y="120.5" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="700" fontFamily="monospace">{vm.label}</text>
              </g>
            ))}

            <rect x="12" y="12" width="44" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="34" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO1</text>
          </svg>
        );

      case 'cc-2':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated cloud models and architecture layers">
            <defs>
              <linearGradient id="cc2-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#13261C" />
                <stop offset="55%" stopColor="#1F4B35" />
                <stop offset="100%" stopColor="#6F5030" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#cc2-bg)" />
            {/* Orbiting mini satellites */}
            <circle cx="88" cy="78" r="54" fill="none" stroke="#E8D9C3" strokeOpacity="0.24" strokeDasharray="4 6" className="mv-dash-flow" />
            <circle r="3.5" fill="#FDE68A">
              <animateMotion dur="7s" repeatCount="indefinite" path="M34,78 a54,54 0 1,0 108,0 a54,54 0 1,0 -108,0" />
            </circle>

            {/* Floating Isometric Cloud Cube */}
            <g transform="translate(88, 78)">
              <g className="mv-float">
                <polygon points="0,-38 36,-19 0,0 -36,-19" fill="#E8D9C3" stroke="#FFFCF7" strokeWidth="1.2" />
                <polygon points="-36,-19 0,0 0,38 -36,19" fill="#287842" stroke="#D4E8D9" strokeWidth="1.2" />
                <polygon points="36,-19 0,0 0,38 36,19" fill="#123F23" stroke="#A9D2B4" strokeWidth="1.2" />
                <text x="0" y="-14" textAnchor="middle" fill="#13261C" fontSize="8.5" fontWeight="800" fontFamily="monospace">NIST</text>
                <text x="-18" y="13" textAnchor="middle" fill="#FFFCF7" fontSize="7" fontWeight="700" fontFamily="monospace">CUBE</text>
                <text x="18" y="13" textAnchor="middle" fill="#E8D9C3" fontSize="7" fontWeight="700" fontFamily="monospace">MODEL</text>
              </g>
            </g>

            {/* Animated stacked service layers */}
            {[
              { y: 26, label: 'SaaS  ·  Applications', bg: '#F5EDE0', text: '#13261C', delay: '0s' },
              { y: 63, label: 'PaaS  ·  Runtime & APIs', bg: '#287842', text: '#FFFCF7', delay: '0.55s' },
              { y: 100, label: 'IaaS  ·  Compute / Net', bg: '#13261C', text: '#E8D9C3', delay: '1.1s' },
            ].map((layer) => (
              <g key={layer.label} className="mv-layer-shift" style={{ animationDelay: layer.delay }}>
                <rect x="164" y={layer.y} width="170" height="28" rx="8" fill={layer.bg} stroke="#FFFCF7" strokeOpacity="0.4" strokeWidth="1.1" />
                <circle cx="180" cy={layer.y + 14} r="3" fill={layer.text} fillOpacity="0.65" className="mv-blink" style={{ animationDelay: layer.delay }} />
                <text x="255" y={layer.y + 17.5} textAnchor="middle" fill={layer.text} fontSize="9.8" fontWeight="700" fontFamily="monospace">{layer.label}</text>
              </g>
            ))}

            <rect x="12" y="12" width="44" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="34" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO2</text>
          </svg>
        );

      case 'cc-3':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated capacity planning and auto-scaling graph">
            <defs>
              <linearGradient id="cc3-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0C261A" />
                <stop offset="55%" stopColor="#1A4D38" />
                <stop offset="100%" stopColor="#8F6A42" />
              </linearGradient>
              <linearGradient id="cc3-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D9C2A3" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#D9C2A3" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#cc3-bg)" />
            {[38, 66, 94, 122].map((y) => (
              <line key={y} x1="24" y1={y} x2="232" y2={y} stroke="#E8D9C3" strokeOpacity="0.18" strokeWidth="1" />
            ))}
            {/* Area + animated flowing graph line */}
            <path d="M24 120 L54 100 L84 106 L114 72 L144 80 L174 48 L204 60 L232 36 L232 122 L24 122 Z" fill="url(#cc3-area)" />
            <path d="M24 120 L54 100 L84 106 L114 72 L144 80 L174 48 L204 60 L232 36" fill="none" stroke="#86EFAC" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Moving telemetry beacon along load line */}
            <circle r="4.5" fill="#FDE68A" stroke="#13261C" strokeWidth="1.5">
              <animateMotion dur="3.6s" repeatCount="indefinite" path="M24 120 L54 100 L84 106 L114 72 L144 80 L174 48 L204 60 L232 36" />
            </circle>
            {/* Dashed ceiling line */}
            <line x1="24" y1="54" x2="232" y2="54" stroke="#FDE68A" strokeWidth="1.3" strokeDasharray="5 4" className="mv-dash-flow" />
            <text x="28" y="48" fill="#FEF08A" fontSize="8" fontWeight="700" fontFamily="monospace">AUTO-SCALE CEILING</text>

            {/* Pods */}
            {[
              { y: 28, title: 'IDaaS · SSO', delay: '0s' },
              { y: 66, title: 'Pod Cluster', delay: '0.6s' },
              { y: 104, title: 'CaaS Audit', delay: '1.2s' },
            ].map((p) => (
              <g key={p.title} className="mv-float-slow" style={{ animationDelay: p.delay }}>
                <rect x="250" y={p.y} width="94" height="28" rx="8" fill="#0D2417" fillOpacity="0.65" stroke="#D9C2A3" strokeOpacity="0.6" strokeWidth="1.2" />
                <circle cx="264" cy={p.y + 14} r="3.2" fill="#4ADE80" className="mv-blink" style={{ animationDelay: p.delay }} />
                <text x="304" y={p.y + 17.5} textAnchor="middle" fill="#FAF5EE" fontSize="8.8" fontWeight="700" fontFamily="monospace">{p.title}</text>
              </g>
            ))}

            <rect x="12" y="12" width="44" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="34" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO3</text>
          </svg>
        );

      case 'cc-4':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated PaaS developer deployment pipeline">
            <defs>
              <linearGradient id="cc4-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#164E2B" />
                <stop offset="55%" stopColor="#287842" />
                <stop offset="100%" stopColor="#8F6A42" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#cc4-bg)" />
            {/* Code editor card with blinking code lines */}
            <rect x="26" y="40" width="124" height="84" rx="10" fill="#0E2016" stroke="#D9C2A3" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="40" cy="52" r="3" fill="#FCA5A5" />
            <circle cx="50" cy="52" r="3" fill="#FDE68A" />
            <circle cx="60" cy="52" r="3" fill="#4ADE80" />
            <rect x="38" y="68" width="54" height="5" rx="2.5" fill="#86EFAC" className="mv-cell-pulse" />
            <rect x="38" y="80" width="88" height="5" rx="2.5" fill="#D9C2A3" className="mv-cell-pulse" style={{ animationDelay: '0.4s' }} />
            <rect x="38" y="92" width="68" height="5" rx="2.5" fill="#74B587" className="mv-cell-pulse" style={{ animationDelay: '0.8s' }} />
            <rect x="38" y="104" width="44" height="5" rx="2.5" fill="#FDE68A" className="mv-cell-pulse" style={{ animationDelay: '1.2s' }} />
            <rect x="86" y="103" width="5" height="7" rx="1" fill="#FFFCF7" className="mv-blink" />

            {/* Animated sliding deploy arrow */}
            <g className="mv-slide-right">
              <path d="M162 82 L196 82 M188 73 L197 82 L188 91" stroke="#F5EDE0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>

            {/* Managed PaaS targets floating */}
            <g className="mv-float" style={{ animationDelay: '0s' }}>
              <rect x="208" y="28" width="128" height="33" rx="9" fill="#FFFCF7" />
              <text x="272" y="48.5" textAnchor="middle" fill="#123F23" fontSize="9.8" fontWeight="800" fontFamily="monospace">Google App Engine</text>
            </g>
            <g className="mv-float" style={{ animationDelay: '0.6s' }}>
              <rect x="208" y="69" width="128" height="33" rx="9" fill="#E8D9C3" />
              <text x="272" y="89.5" textAnchor="middle" fill="#3D2B17" fontSize="9.8" fontWeight="800" fontFamily="monospace">Windows Azure</text>
            </g>
            <g className="mv-float-slow">
              <rect x="208" y="110" width="128" height="25" rx="7" fill="#0B2415" fillOpacity="0.45" stroke="#D9C2A3" strokeOpacity="0.6" strokeWidth="1" />
              <text x="272" y="126" textAnchor="middle" fill="#FAF5EE" fontSize="8.5" fontWeight="700" fontFamily="monospace">GWT · Drupal · Wolf</text>
            </g>

            <rect x="12" y="12" width="44" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="34" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO4</text>
          </svg>
        );

      case 'cc-5':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated AWS IaaS network with EC2, S3, CloudFront and RDS">
            <defs>
              <linearGradient id="cc5-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0D2417" />
                <stop offset="58%" stopColor="#164E2B" />
                <stop offset="100%" stopColor="#6F5030" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#cc5-bg)" />
            {/* Animated dashed network routes */}
            <path d="M84 82 C130 22, 226 22, 278 82" fill="none" stroke="#D9C2A3" strokeWidth="1.5" strokeDasharray="5 5" className="mv-dash-flow" />
            <path d="M84 82 L180 116 L278 82" fill="none" stroke="#86EFAC" strokeWidth="1.5" strokeDasharray="5 5" className="mv-dash-flow" />

            {/* Moving packets between AWS services */}
            <circle r="3.6" fill="#FDE68A">
              <animateMotion dur="2.8s" repeatCount="indefinite" path="M84 82 C130 22, 226 22, 278 82" />
            </circle>
            <circle r="3.2" fill="#86EFAC">
              <animateMotion dur="2.4s" repeatCount="indefinite" path="M278 82 L180 116 L84 82" />
            </circle>

            {/* Nodes */}
            <g className="mv-node-glow">
              <rect x="40" y="60" width="84" height="44" rx="10" fill="#1D6135" stroke="#A9D2B4" strokeWidth="1.4" />
              <text x="82" y="80" textAnchor="middle" fill="#FFFCF7" fontSize="11" fontWeight="800" fontFamily="monospace">EC2</text>
              <text x="82" y="94" textAnchor="middle" fill="#D4E8D9" fontSize="7.8" fontFamily="monospace">AMI · Compute</text>
            </g>
            <g className="mv-float">
              <rect x="138" y="28" width="84" height="40" rx="10" fill="#F5EDE0" stroke="#C5A57E" strokeWidth="1.4" />
              <text x="180" y="47" textAnchor="middle" fill="#13261C" fontSize="11" fontWeight="800" fontFamily="monospace">S3</text>
              <text x="180" y="60" textAnchor="middle" fill="#5A4226" fontSize="7.8" fontFamily="monospace">EBS · Storage</text>
            </g>
            <g className="mv-node-glow" style={{ animationDelay: '0.8s' }}>
              <rect x="236" y="60" width="88" height="44" rx="10" fill="#6F5030" stroke="#E8D9C3" strokeWidth="1.4" />
              <text x="280" y="80" textAnchor="middle" fill="#FFFCF7" fontSize="9.8" fontWeight="800" fontFamily="monospace">CloudFront</text>
              <text x="280" y="94" textAnchor="middle" fill="#F5EDE0" fontSize="7.8" fontFamily="monospace">Edge CDN</text>
            </g>
            <g className="mv-node-glow" style={{ animationDelay: '1.3s' }}>
              <rect x="134" y="102" width="92" height="32" rx="9" fill="#0B1F14" stroke="#FDE68A" strokeWidth="1.3" />
              <text x="180" y="121.5" textAnchor="middle" fill="#FDE68A" fontSize="9.2" fontWeight="700" fontFamily="monospace">RDS · SimpleDB</text>
            </g>

            <rect x="12" y="12" width="44" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="34" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO5</text>
          </svg>
        );

      /* ==================== DATA SCIENCE ==================== */
      case 'ds-1':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated Python fundamentals and NumPy matrix">
            <defs>
              <linearGradient id="ds1-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0E2618" />
                <stop offset="58%" stopColor="#1D6135" />
                <stop offset="100%" stopColor="#74B587" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#ds1-bg)" />
            {/* Animated shimmering NumPy matrix */}
            <g transform="translate(198, 28)">
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const idx = r + c;
                  const colors = ['#F5EDE0', '#D9C2A3', '#86EFAC', '#4ADE80', '#E8D9C3'];
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={c * 32}
                      y={r * 25}
                      width="26"
                      height="19"
                      rx="4"
                      fill={colors[idx % colors.length]}
                      stroke="#FFFCF7"
                      strokeOpacity="0.35"
                      className="mv-cell-pulse"
                      style={{ animationDelay: `${idx * 0.28}s` }}
                    />
                  );
                })
              )}
            </g>
            <rect x="26" y="42" width="144" height="78" rx="10" fill="#0B1E14" fillOpacity="0.9" stroke="#D9C2A3" strokeOpacity="0.55" />
            <text x="40" y="66" fill="#86EFAC" fontSize="9.8" fontWeight="700" fontFamily="monospace">import numpy as np</text>
            <text x="40" y="85" fill="#F5EDE0" fontSize="9.5" fontFamily="monospace">arr = np.array([...])</text>
            <text x="40" y="104" fill="#FDE68A" fontSize="9.5" fontFamily="monospace">arr.mean(axis=0)</text>
            <rect x="138" y="96" width="5" height="9" rx="1" fill="#86EFAC" className="mv-blink" />
            <rect x="12" y="12" width="54" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="39" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT I</text>
          </svg>
        );

      case 'ds-2':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated Pandas data preprocessing pipeline">
            <defs>
              <linearGradient id="ds2-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#13261C" />
                <stop offset="55%" stopColor="#164E2B" />
                <stop offset="100%" stopColor="#8F6A42" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#ds2-bg)" />
            {/* Sliding messy rows moving into funnel */}
            {[
              { x: 24, y: 42, w: 56, c: '#FCA5A5', d: '0s' },
              { x: 34, y: 67, w: 46, c: '#FDE68A', d: '0.5s' },
              { x: 22, y: 92, w: 58, c: '#A9D2B4', d: '1s' },
              { x: 32, y: 117, w: 48, c: '#E8D9C3', d: '1.5s' },
            ].map((p, i) => (
              <rect key={i} x={p.x} y={p.y} width={p.w} height="13" rx="6.5" fill={p.c} className="mv-pill-slide" style={{ animationDelay: p.d }} />
            ))}
            {/* Funnel */}
            <polygon points="108,42 152,66 152,100 108,124" fill="#F5EDE0" fillOpacity="0.2" stroke="#D9C2A3" strokeWidth="1.3" />
            <text x="128" y="86" textAnchor="middle" fill="#FFFCF7" fontSize="8" fontWeight="800" fontFamily="monospace">CLEAN</text>
            {/* Structured Pandas Table with sequential row highlight */}
            <g transform="translate(172, 34)">
              <rect width="162" height="94" rx="9" fill="#FFFCF7" />
              <rect width="162" height="23" rx="9" fill="#164E2B" />
              <text x="81" y="15" textAnchor="middle" fill="#F5EDE0" fontSize="9" fontWeight="700" fontFamily="monospace">pd.DataFrame (Clean)</text>
              {[36, 54, 72].map((y, idx) => (
                <g key={y} className="mv-row-hi" style={{ animationDelay: `${idx * 0.6}s` }}>
                  <rect x="12" y={y} width="40" height="9" rx="3" fill="#287842" />
                  <rect x="60" y={y} width="46" height="9" rx="3" fill="#AD865B" />
                  <rect x="114" y={y} width="36" height="9" rx="3" fill="#164E2B" />
                </g>
              ))}
            </g>
            <rect x="12" y="12" width="60" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="42" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT II</text>
          </svg>
        );

      case 'ds-3':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated Matplotlib and Seaborn charts">
            <defs>
              <linearGradient id="ds3-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#123F23" />
                <stop offset="55%" stopColor="#287842" />
                <stop offset="100%" stopColor="#AD865B" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#ds3-bg)" />
            {/* Animated breathing histogram bars */}
            <rect x="24" y="40" width="146" height="88" rx="10" fill="#0D2417" fillOpacity="0.45" stroke="#D9C2A3" strokeOpacity="0.45" />
            {[
              { x: 42, h: 36, c: '#E8D9C3', cls: 'mv-bar-1', d: '0s' },
              { x: 65, h: 52, c: '#86EFAC', cls: 'mv-bar-2', d: '0.3s' },
              { x: 88, h: 32, c: '#F5EDE0', cls: 'mv-bar-1', d: '0.6s' },
              { x: 111, h: 60, c: '#4ADE80', cls: 'mv-bar-2', d: '0.9s' },
              { x: 134, h: 46, c: '#D9C2A3', cls: 'mv-bar-1', d: '1.2s' },
            ].map((b) => (
              <rect key={b.x} x={b.x} y={114 - b.h} width="15" height={b.h} rx="4" fill={b.c} className={b.cls} style={{ animationDelay: b.d }} />
            ))}

            {/* Right line chart card with moving point */}
            <rect x="188" y="40" width="148" height="88" rx="10" fill="#FFFCF7" />
            <path d="M204 108 L228 88 L252 95 L276 68 L300 76 L320 52" fill="none" stroke="#164E2B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {[
              [204, 108], [228, 88], [252, 95], [276, 68], [300, 76], [320, 52],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3.4" fill="#AD865B" stroke="#FFFCF7" strokeWidth="1.5" />
            ))}
            <circle r="5" fill="#287842" stroke="#FFFCF7" strokeWidth="2">
              <animateMotion dur="3.4s" repeatCount="indefinite" path="M204 108 L228 88 L252 95 L276 68 L300 76 L320 52" />
            </circle>

            <rect x="12" y="12" width="66" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="45" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT III</text>
          </svg>
        );

      case 'ds-4':
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated K-Means machine learning clusters">
            <defs>
              <linearGradient id="ds4-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0C1F14" />
                <stop offset="55%" stopColor="#164E2B" />
                <stop offset="100%" stopColor="#6F5030" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#ds4-bg)" />
            <path d="M180 18 Q154 78 186 138" fill="none" stroke="#F5EDE0" strokeWidth="1.8" strokeDasharray="6 6" className="mv-dash-flow" />

            {/* Cluster A drifting dots */}
            <circle cx="96" cy="78" r="42" fill="#86EFAC" fillOpacity="0.14" stroke="#86EFAC" strokeOpacity="0.38" className="mv-pulse-ring" />
            <g className="mv-drift-a">
              {[[78, 66], [108, 58], [88, 94], [116, 88], [100, 74], [74, 84]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="4.5" fill="#86EFAC" />
              ))}
            </g>
            <circle cx="96" cy="78" r="6" fill="#FFFCF7" stroke="#164E2B" strokeWidth="2.5" />

            {/* Cluster B drifting dots */}
            <circle cx="258" cy="80" r="44" fill="#D9C2A3" fillOpacity="0.18" stroke="#E8D9C3" strokeOpacity="0.42" className="mv-pulse-ring" style={{ animationDelay: '1.2s' }} />
            <g className="mv-drift-b">
              {[[238, 64], [270, 60], [250, 96], [280, 88], [262, 78], [236, 90], [276, 70]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="4.5" fill="#E8D9C3" />
              ))}
            </g>
            <circle cx="258" cy="80" r="6" fill="#FFFCF7" stroke="#6F5030" strokeWidth="2.5" />

            <text x="96" y="136" textAnchor="middle" fill="#D4E8D9" fontSize="9" fontWeight="700" fontFamily="monospace">CLUSTER A</text>
            <text x="258" y="136" textAnchor="middle" fill="#F5EDE0" fontSize="9" fontWeight="700" fontFamily="monospace">CLUSTER B</text>
            <rect x="12" y="12" width="66" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="45" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT IV</text>
          </svg>
        );

      case 'ds-5':
      default:
        return (
          <svg viewBox="0 0 360 156" className="h-full w-full" role="img" aria-label="Animated time series forecast wave">
            <defs>
              <linearGradient id="ds5-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#13261C" />
                <stop offset="55%" stopColor="#1F4B35" />
                <stop offset="100%" stopColor="#8F6A42" />
              </linearGradient>
            </defs>
            <rect width="360" height="156" fill="url(#ds5-bg)" />
            {/* Forecast confidence band shimmering */}
            <path d="M210 74 L338 30 L338 88 L210 94 Z" fill="#D9C2A3" fillOpacity="0.22" className="mv-cell-pulse" />
            <line x1="210" y1="22" x2="210" y2="136" stroke="#F5EDE0" strokeOpacity="0.4" strokeDasharray="3 4" />
            <text x="218" y="34" fill="#FDE68A" fontSize="8" fontWeight="700" fontFamily="monospace">FORECAST</text>
            {/* Historical line */}
            <path d="M24 110 L56 88 L88 98 L118 70 L148 82 L178 62 L210 80" fill="none" stroke="#86EFAC" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Animated dashed predicted curve */}
            <path d="M210 80 L244 68 L278 72 L310 54 L338 50" fill="none" stroke="#F5EDE0" strokeWidth="2.8" strokeDasharray="6 5" strokeLinecap="round" className="mv-dash-flow" />
            {/* Traveling forecast beacon */}
            <circle r="4.8" fill="#FDE68A" stroke="#13261C" strokeWidth="1.5">
              <animateMotion dur="3.8s" repeatCount="indefinite" path="M24 110 L56 88 L88 98 L118 70 L148 82 L178 62 L210 80 L244 68 L278 72 L310 54 L338 50" />
            </circle>
            <circle cx="210" cy="80" r="5" fill="#FFFCF7" stroke="#287842" strokeWidth="2" />
            <rect x="12" y="12" width="62" height="19" rx="5" fill="#FFFCF7" fillOpacity="0.16" />
            <text x="43" y="25" textAnchor="middle" fill="#F5EDE0" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT V</text>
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
