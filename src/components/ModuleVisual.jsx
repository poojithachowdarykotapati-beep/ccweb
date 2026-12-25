import React from 'react';

/**
 * Bespoke, crisp SVG graphic visuals (illustrations/diagrams — not stock photos)
 * for Cloud Computing (5 modules) and Data Science (5 modules).
 * Renders reliably at any resolution with zero external image dependencies.
 */
export default function ModuleVisual({ subject = 'cc', num = 1, className = '' }) {
  const key = `${subject}-${num}`;

  const renderArtwork = () => {
    switch (key) {
      /* ==================== CLOUD COMPUTING ==================== */
      case 'cc-1':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Cloud computing and virtualization diagram">
            <defs>
              <linearGradient id="cc1-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="55%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="cc1-cloud" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#cc1-bg)" />
            {/* subtle dot grid */}
            <g opacity="0.18" fill="#93C5FD">
              {[24, 56, 88, 120, 152, 184, 216, 248, 280, 312, 344].map((x) =>
                [20, 48, 76, 104, 132].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />)
              )}
            </g>
            {/* concentric signal rings */}
            <circle cx="180" cy="54" r="68" fill="none" stroke="#60A5FA" strokeOpacity="0.18" strokeDasharray="4 6" />
            <circle cx="180" cy="54" r="46" fill="none" stroke="#93C5FD" strokeOpacity="0.28" />
            {/* connector lines from cloud to VMs */}
            <path d="M180 68 L108 98 M180 68 L180 98 M180 68 L252 98" stroke="#93C5FD" strokeWidth="1.6" strokeOpacity="0.7" strokeDasharray="3 3" />
            {/* Cloud shape */}
            <path
              d="M148 68h65c11 0 20-8 20-18 0-9-7-17-16-18-3-14-16-24-31-24-13 0-24 7-29 18-1-.1-2-.2-3-.2-11 0-20 8.5-20 19.5 0 11 6.3 22.7 14 22.7z"
              fill="url(#cc1-cloud)"
            />
            <text x="180" y="54" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700" fontFamily="monospace">CLOUD HOST</text>
            {/* 3 Hypervisor VMs */}
            {[
              { x: 74, label: 'VM · Xen' },
              { x: 146, label: 'VM · ESXi' },
              { x: 218, label: 'Hyper-V' },
            ].map((vm) => (
              <g key={vm.label}>
                <rect x={vm.x} y="96" width="68" height="32" rx="7" fill="#FFFFFF" fillOpacity="0.14" stroke="#93C5FD" strokeWidth="1.2" />
                <circle cx={vm.x + 11} cy="112" r="3" fill="#34D399" />
                <text x={vm.x + 39} y="115" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontWeight="600" fontFamily="monospace">{vm.label}</text>
              </g>
            ))}
            {/* Corner badge */}
            <rect x="14" y="14" width="46" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="37" y="27" textAnchor="middle" fill="#E0F2FE" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO1</text>
          </svg>
        );

      case 'cc-2':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Cloud service models and architecture layers">
            <defs>
              <linearGradient id="cc2-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="55%" stopColor="#312E81" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#cc2-bg)" />
            {/* Isometric Cloud Cube on left */}
            <g transform="translate(86, 75)">
              <polygon points="0,-38 36,-19 0,0 -36,-19" fill="#A5B4FC" fillOpacity="0.9" stroke="#FFFFFF" strokeWidth="1.2" />
              <polygon points="-36,-19 0,0 0,38 -36,19" fill="#6366F1" fillOpacity="0.88" stroke="#E0E7FF" strokeWidth="1.2" />
              <polygon points="36,-19 0,0 0,38 36,19" fill="#3730A3" fillOpacity="0.95" stroke="#C7D2FE" strokeWidth="1.2" />
              <text x="0" y="-14" textAnchor="middle" fill="#1E1B4B" fontSize="8" fontWeight="800" fontFamily="monospace">NIST</text>
              <text x="-18" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="700" fontFamily="monospace">CUBE</text>
              <text x="18" y="13" textAnchor="middle" fill="#E0E7FF" fontSize="7" fontWeight="700" fontFamily="monospace">MODEL</text>
            </g>
            {/* Stacked service layers on right */}
            {[
              { y: 26, w: 168, label: 'SaaS  ·  Applications', bg: '#E0E7FF', text: '#1E1B4B' },
              { y: 60, w: 168, label: 'PaaS  ·  Runtime & APIs', bg: '#818CF8', text: '#FFFFFF' },
              { y: 94, w: 168, label: 'IaaS  ·  Compute / Net', bg: '#1E1B4B', text: '#E0E7FF' },
            ].map((layer) => (
              <g key={layer.label}>
                <rect x="160" y={layer.y} width={layer.w} height="26" rx="7" fill={layer.bg} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
                <text x="244" y={layer.y + 16.5} textAnchor="middle" fill={layer.text} fontSize="10" fontWeight="700" fontFamily="monospace">{layer.label}</text>
              </g>
            ))}
            <rect x="14" y="14" width="46" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="37" y="27" textAnchor="middle" fill="#E0E7FF" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO2</text>
          </svg>
        );

      case 'cc-3':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Cloud capacity planning and auto-scaling metrics">
            <defs>
              <linearGradient id="cc3-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="55%" stopColor="#0F4C5C" />
                <stop offset="100%" stopColor="#0D9488" />
              </linearGradient>
              <linearGradient id="cc3-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#cc3-bg)" />
            {/* Grid lines */}
            {[36, 64, 92, 120].map((y) => (
              <line key={y} x1="28" y1={y} x2="232" y2={y} stroke="#99F6E4" strokeOpacity="0.15" strokeWidth="1" />
            ))}
            {/* Load wave area */}
            <path d="M28 118 L58 98 L88 104 L118 72 L148 78 L178 46 L208 58 L232 34 L232 120 L28 120 Z" fill="url(#cc3-area)" />
            <path d="M28 118 L58 98 L88 104 L118 72 L148 78 L178 46 L208 58 L232 34" fill="none" stroke="#5EEAD4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="28" y1="54" x2="232" y2="54" stroke="#FDE047" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.85" />
            <text x="32" y="49" fill="#FEF08A" fontSize="8" fontWeight="700" fontFamily="monospace">AUTO-SCALE CEILING</text>
            {/* Right-hand IDaaS / CaaS pods */}
            {[
              { y: 28, title: 'IDaaS · SSO' },
              { y: 64, title: 'Pod Cluster' },
              { y: 100, title: 'CaaS Audit' },
            ].map((p) => (
              <g key={p.title}>
                <rect x="252" y={p.y} width="88" height="26" rx="7" fill="#FFFFFF" fillOpacity="0.14" stroke="#99F6E4" strokeOpacity="0.55" strokeWidth="1.2" />
                <circle cx="264" cy={p.y + 13} r="3" fill="#5EEAD4" />
                <text x="302" y={p.y + 16.5} textAnchor="middle" fill="#F0FDFA" fontSize="8.8" fontWeight="600" fontFamily="monospace">{p.title}</text>
              </g>
            ))}
            <rect x="14" y="14" width="46" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="37" y="27" textAnchor="middle" fill="#CCFBF1" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO3</text>
          </svg>
        );

      case 'cc-4':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Platform as a Service developer deployment pipeline">
            <defs>
              <linearGradient id="cc4-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#172554" />
                <stop offset="55%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#cc4-bg)" />
            {/* Code editor card */}
            <rect x="30" y="38" width="122" height="82" rx="9" fill="#0F172A" fillOpacity="0.9" stroke="#7DD3FC" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="44" cy="50" r="3" fill="#F87171" />
            <circle cx="54" cy="50" r="3" fill="#FBBF24" />
            <circle cx="64" cy="50" r="3" fill="#34D399" />
            <rect x="42" y="66" width="54" height="5" rx="2" fill="#38BDF8" />
            <rect x="42" y="78" width="84" height="5" rx="2" fill="#94A3B8" />
            <rect x="42" y="90" width="66" height="5" rx="2" fill="#818CF8" />
            <rect x="42" y="102" width="44" height="5" rx="2" fill="#34D399" />
            {/* Arrow */}
            <path d="M162 79 L198 79 M190 71 L199 79 L190 87" stroke="#E0F2FE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Managed PaaS targets */}
            <g>
              <rect x="210" y="28" width="122" height="32" rx="8" fill="#FFFFFF" fillOpacity="0.95" />
              <text x="271" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontWeight="800" fontFamily="monospace">Google App Engine</text>
              <rect x="210" y="68" width="122" height="32" rx="8" fill="#E0F2FE" fillOpacity="0.95" />
              <text x="271" y="88" textAnchor="middle" fill="#0C4A6E" fontSize="9.5" fontWeight="800" fontFamily="monospace">Windows Azure</text>
              <rect x="210" y="108" width="122" height="24" rx="7" fill="#FFFFFF" fillOpacity="0.16" stroke="#BAE6FD" strokeWidth="1" />
              <text x="271" y="124" textAnchor="middle" fill="#F0F9FF" fontSize="8.5" fontWeight="600" fontFamily="monospace">GWT · Drupal · Wolf</text>
            </g>
            <rect x="14" y="14" width="46" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="37" y="27" textAnchor="middle" fill="#E0F2FE" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO4</text>
          </svg>
        );

      case 'cc-5':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Infrastructure as a Service AWS EC2, S3, CloudFront and RDS">
            <defs>
              <linearGradient id="cc5-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="60%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#1E40AF" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#cc5-bg)" />
            {/* Global links */}
            <path d="M84 82 C130 28, 220 28, 276 82" fill="none" stroke="#60A5FA" strokeWidth="1.4" strokeDasharray="4 4" strokeOpacity="0.7" />
            <path d="M84 82 L180 112 L276 82" fill="none" stroke="#93C5FD" strokeWidth="1.4" strokeOpacity="0.65" />
            {/* EC2 */}
            <rect x="44" y="60" width="80" height="44" rx="10" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.3" />
            <text x="84" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="monospace">EC2</text>
            <text x="84" y="94" textAnchor="middle" fill="#DBEAFE" fontSize="7.8" fontFamily="monospace">AMI · Compute</text>
            {/* S3 */}
            <rect x="140" y="30" width="80" height="40" rx="10" fill="#059669" stroke="#6EE7B7" strokeWidth="1.3" />
            <text x="180" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="monospace">S3</text>
            <text x="180" y="62" textAnchor="middle" fill="#D1FAE5" fontSize="7.8" fontFamily="monospace">EBS · Storage</text>
            {/* CloudFront */}
            <rect x="236" y="60" width="86" height="44" rx="10" fill="#4F46E5" stroke="#A5B4FC" strokeWidth="1.3" />
            <text x="279" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800" fontFamily="monospace">CloudFront</text>
            <text x="279" y="94" textAnchor="middle" fill="#E0E7FF" fontSize="7.8" fontFamily="monospace">Edge CDN</text>
            {/* RDS */}
            <rect x="136" y="98" width="88" height="32" rx="9" fill="#0F172A" stroke="#FBBF24" strokeWidth="1.3" />
            <text x="180" y="118" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700" fontFamily="monospace">RDS · SimpleDB</text>
            <rect x="14" y="14" width="46" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="37" y="27" textAnchor="middle" fill="#DBEAFE" fontSize="9.5" fontWeight="700" fontFamily="monospace">CO5</text>
          </svg>
        );

      /* ==================== DATA SCIENCE ==================== */
      case 'ds-1':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Python fundamentals and NumPy matrix visual">
            <defs>
              <linearGradient id="ds1-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="60%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#ds1-bg)" />
            {/* NumPy matrix blocks */}
            <g transform="translate(198, 28)">
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const val = (r * 3 + c * 2) % 5;
                  const colors = ['#60A5FA', '#38BDF8', '#818CF8', '#34D399', '#DBEAFE'];
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={c * 32}
                      y={r * 24}
                      width="26"
                      height="18"
                      rx="4"
                      fill={colors[val]}
                      fillOpacity={0.28 + val * 0.14}
                      stroke="#BFDBFE"
                      strokeOpacity="0.35"
                    />
                  );
                })
              )}
            </g>
            {/* Left Python code emblem */}
            <rect x="28" y="42" width="140" height="74" rx="10" fill="#0F172A" fillOpacity="0.88" stroke="#60A5FA" strokeOpacity="0.45" />
            <text x="42" y="66" fill="#93C5FD" fontSize="10" fontWeight="700" fontFamily="monospace">import numpy as np</text>
            <text x="42" y="84" fill="#E2E8F0" fontSize="9.5" fontFamily="monospace">arr = np.array([...])</text>
            <text x="42" y="102" fill="#34D399" fontSize="9.5" fontFamily="monospace">arr.mean(axis=0)</text>
            <rect x="14" y="14" width="54" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="41" y="27" textAnchor="middle" fill="#DBEAFE" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT I</text>
          </svg>
        );

      case 'ds-2':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Data preprocessing and Pandas dataframe pipeline">
            <defs>
              <linearGradient id="ds2-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#064E3B" />
                <stop offset="55%" stopColor="#047857" />
                <stop offset="100%" stopColor="#0D9488" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#ds2-bg)" />
            {/* Raw scattered pills */}
            {[
              { x: 30, y: 42, w: 58, c: '#FCA5A5' },
              { x: 42, y: 66, w: 46, c: '#FDE68A' },
              { x: 26, y: 90, w: 62, c: '#A7F3D0' },
              { x: 38, y: 112, w: 50, c: '#FCA5A5' },
            ].map((p, i) => (
              <rect key={i} x={p.x} y={p.y} width={p.w} height="12" rx="6" fill={p.c} fillOpacity="0.88" />
            ))}
            {/* Funnel / clean arrow */}
            <polygon points="108,42 152,66 152,96 108,120" fill="#FFFFFF" fillOpacity="0.18" stroke="#A7F3D0" strokeWidth="1.2" />
            <text x="128" y="84" textAnchor="middle" fill="#ECFDF5" fontSize="8" fontWeight="700" fontFamily="monospace">CLEAN</text>
            {/* Structured Pandas Table */}
            <g transform="translate(172, 34)">
              <rect width="160" height="90" rx="8" fill="#FFFFFF" fillOpacity="0.95" />
              <rect width="160" height="22" rx="8" fill="#065F46" />
              <text x="80" y="14.5" textAnchor="middle" fill="#ECFDF5" fontSize="9" fontWeight="700" fontFamily="monospace">pd.DataFrame (Clean)</text>
              {[34, 52, 70].map((y) => (
                <g key={y}>
                  <rect x="12" y={y} width="38" height="8" rx="3" fill="#059669" fillOpacity="0.35" />
                  <rect x="58" y={y} width="46" height="8" rx="3" fill="#0D9488" fillOpacity="0.35" />
                  <rect x="112" y={y} width="36" height="8" rx="3" fill="#10B981" fillOpacity="0.55" />
                </g>
              ))}
            </g>
            <rect x="14" y="14" width="60" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="44" y="27" textAnchor="middle" fill="#D1FAE5" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT II</text>
          </svg>
        );

      case 'ds-3':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Data visualization charts using Matplotlib and Seaborn">
            <defs>
              <linearGradient id="ds3-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E1B4B" />
                <stop offset="55%" stopColor="#4338CA" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#ds3-bg)" />
            {/* Left bar chart card */}
            <rect x="26" y="40" width="144" height="84" rx="10" fill="#FFFFFF" fillOpacity="0.12" stroke="#C4B5FD" strokeOpacity="0.4" />
            {[
              { x: 44, h: 36, c: '#A5B4FC' },
              { x: 66, h: 52, c: '#60A5FA' },
              { x: 88, h: 28, c: '#C4B5FD' },
              { x: 110, h: 60, c: '#38BDF8' },
              { x: 132, h: 46, c: '#34D399' },
            ].map((b) => (
              <rect key={b.x} x={b.x} y={110 - b.h} width="14" height={b.h} rx="4" fill={b.c} />
            ))}
            {/* Right trend line card */}
            <rect x="188" y="40" width="146" height="84" rx="10" fill="#FFFFFF" fillOpacity="0.95" />
            <path d="M204 106 L228 88 L252 94 L276 68 L300 74 L320 52" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {[
              [204, 106], [228, 88], [252, 94], [276, 68], [300, 74], [320, 52],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
            ))}
            <rect x="14" y="14" width="66" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="47" y="27" textAnchor="middle" fill="#EDE9FE" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT III</text>
          </svg>
        );

      case 'ds-4':
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Machine learning clustering and decision boundary">
            <defs>
              <linearGradient id="ds4-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="55%" stopColor="#0C4A6E" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#ds4-bg)" />
            {/* Decision boundary */}
            <path d="M180 18 Q152 75 186 134" fill="none" stroke="#F8FAFC" strokeWidth="1.8" strokeDasharray="5 5" strokeOpacity="0.7" />
            {/* Cluster A */}
            <circle cx="96" cy="76" r="40" fill="#38BDF8" fillOpacity="0.14" stroke="#38BDF8" strokeOpacity="0.35" />
            {[
              [78, 64], [108, 56], [88, 92], [116, 86], [100, 74], [74, 82],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4.5" fill="#38BDF8" />
            ))}
            <circle cx="96" cy="76" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
            {/* Cluster B */}
            <circle cx="256" cy="78" r="44" fill="#34D399" fillOpacity="0.14" stroke="#34D399" strokeOpacity="0.35" />
            {[
              [236, 62], [268, 58], [248, 94], [278, 86], [260, 76], [234, 88], [274, 68],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4.5" fill="#34D399" />
            ))}
            <circle cx="256" cy="78" r="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
            <text x="96" y="132" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontWeight="700" fontFamily="monospace">CLUSTER A</text>
            <text x="256" y="132" textAnchor="middle" fill="#A7F3D0" fontSize="9" fontWeight="700" fontFamily="monospace">CLUSTER B</text>
            <rect x="14" y="14" width="66" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="47" y="27" textAnchor="middle" fill="#E0F2FE" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT IV</text>
          </svg>
        );

      case 'ds-5':
      default:
        return (
          <svg viewBox="0 0 360 150" className="h-full w-full" role="img" aria-label="Time series forecasting and predictive modeling">
            <defs>
              <linearGradient id="ds5-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="60%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#0F766E" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#ds5-bg)" />
            {/* Forecast band */}
            <path d="M210 72 L336 32 L336 86 L210 92 Z" fill="#5EEAD4" fillOpacity="0.18" />
            {/* Split line */}
            <line x1="210" y1="22" x2="210" y2="130" stroke="#F8FAFC" strokeOpacity="0.35" strokeDasharray="3 4" />
            <text x="216" y="34" fill="#CCFBF1" fontSize="8" fontWeight="700" fontFamily="monospace">FORECAST</text>
            {/* Historical line */}
            <path d="M28 106 L58 84 L88 94 L118 68 L148 80 L178 62 L210 78" fill="none" stroke="#60A5FA" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Predicted line */}
            <path d="M210 78 L244 68 L278 72 L310 54 L336 52" fill="none" stroke="#5EEAD4" strokeWidth="2.8" strokeDasharray="6 4" strokeLinecap="round" />
            <circle cx="210" cy="78" r="5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <rect x="14" y="14" width="62" height="19" rx="5" fill="#FFFFFF" fillOpacity="0.14" />
            <text x="45" y="27" textAnchor="middle" fill="#DBEAFE" fontSize="9" fontWeight="700" fontFamily="monospace">UNIT V</text>
          </svg>
        );
    }
  };

  return (
    <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
      {renderArtwork()}
    </div>
  );
}
