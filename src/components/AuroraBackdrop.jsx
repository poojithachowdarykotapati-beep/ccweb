import React, { useEffect, useRef } from 'react';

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

// Clearly visible yet refined 4-point star glints
const GLINTS = [
  { x: '8%', y: '16%', size: 15, dur: '5.5s', delay: '0s' },
  { x: '24%', y: '48%', size: 13, dur: '6.5s', delay: '-2s' },
  { x: '41%', y: '10%', size: 14, dur: '5.8s', delay: '-3.4s' },
  { x: '58%', y: '72%', size: 13, dur: '7s', delay: '-1.2s' },
  { x: '76%', y: '20%', size: 16, dur: '5.2s', delay: '-3s' },
  { x: '92%', y: '56%', size: 14, dur: '6.2s', delay: '-4.2s' },
  { x: '67%', y: '88%', size: 12, dur: '6.8s', delay: '-2.1s' },
  { x: '16%', y: '82%', size: 13, dur: '5.9s', delay: '-1.6s' },
  { x: '86%', y: '12%', size: 12, dur: '6.4s', delay: '-3.8s' },
];

export default function AuroraBackdrop({ theme, activeRoute = 'home' }) {
  const canvasRef = useRef(null);
  const isDark = theme === 'dark';
  const isCloudComputing = activeRoute === 'subjects/cc';
  const isDataScience = activeRoute === 'subjects/ds' || activeRoute.startsWith('experiment/');

  // Live subtle executive sprinkle particles + delicate proximity threads
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const count = Math.min(58, Math.max(32, Math.floor((w * h) / 22000)));
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: i % 5 === 0 ? 2.8 + Math.random() * 1.4 : 1.6 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.14 - Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
      kind: i % 3 === 0 ? 'gold' : i % 3 === 1 ? 'green' : 'cream',
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let tick = 0;
    const draw = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, w, h);

      // Update & draw delicate connecting sheen lines (executive constellation feel)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(tick + p.phase) * 0.08;
          p.y += p.vy;
          if (p.y < -16) {
            p.y = h + 16;
            p.x = Math.random() * w;
          }
          if (p.x < -16) p.x = w + 16;
          if (p.x > w + 16) p.x = -16;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * (isDark ? 0.16 : 0.12);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isDark
              ? `rgba(217, 194, 163, ${alpha.toFixed(3)})`
              : `rgba(29, 97, 53, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw crisp glowing sprinkles
      for (const p of particles) {
        const twinkle = 0.55 + Math.sin(tick * 2.1 + p.phase) * 0.35;
        let fill;
        if (p.kind === 'gold') {
          fill = isDark
            ? `rgba(232, 217, 195, ${(twinkle * 0.85).toFixed(3)})`
            : `rgba(173, 134, 91, ${(twinkle * 0.68).toFixed(3)})`;
        } else if (p.kind === 'green') {
          fill = isDark
            ? `rgba(134, 239, 172, ${(twinkle * 0.78).toFixed(3)})`
            : `rgba(29, 97, 53, ${(twinkle * 0.52).toFixed(3)})`;
        } else {
          fill = isDark
            ? `rgba(255, 252, 247, ${(twinkle * 0.7).toFixed(3)})`
            : `rgba(197, 165, 126, ${(twinkle * 0.58).toFixed(3)})`;
        }

        // Soft outer halo on larger sprinkles
        if (p.r > 2.5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(134, 239, 172, ${(twinkle * 0.14).toFixed(3)})`
            : `rgba(173, 134, 91, ${(twinkle * 0.14).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div
      className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Rich Warm Foundation & Botanical Forest Base */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isCloudComputing
            ? isDark
              ? 'bg-[linear-gradient(180deg,#0A1C16_0%,#112921_48%,#162A22_100%)]'
              : 'bg-[linear-gradient(180deg,#E1ECE6_0%,#ECF1EB_44%,#F6EEE2_100%)]'
            : isDark
            ? 'bg-[linear-gradient(155deg,#09150F_0%,#0E1D15_50%,#14261B_100%)]'
            : 'bg-[linear-gradient(155deg,#FAF4EA_0%,#F4EBDD_52%,#EADDC8_100%)]'
        }`}
      />

      {/* Crisp Executive Dot-Grid */}
      <div
        className={`bg-arch-grid absolute inset-0 transition-opacity duration-500 ${
          isCloudComputing ? 'opacity-45' : 'opacity-90'
        }`}
        style={{
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 0%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 0%, #000 40%, transparent 100%)',
        }}
      />

      {/* Refined Architectural Contour Curves (Immediately noticeable luxury texture) */}
      <svg
        viewBox="0 0 1440 900"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-120 220 C240 60, 540 340, 920 180 C1180 70, 1340 160, 1560 90"
          stroke={isDark ? '#86EFAC' : '#1D6135'}
          strokeOpacity={isDark ? '0.14' : '0.11'}
          strokeWidth="1.5"
        />
        <path
          d="M-120 260 C260 110, 560 390, 940 230 C1200 120, 1360 210, 1560 140"
          stroke={isDark ? '#D9C2A3' : '#AD865B'}
          strokeOpacity={isDark ? '0.16' : '0.14'}
          strokeWidth="1.2"
          strokeDasharray="6 8"
          className="mv-dash-flow"
        />
        <path
          d="M-100 680 C280 540, 620 790, 1020 620 C1260 520, 1400 610, 1560 560"
          stroke={isDark ? '#D9C2A3' : '#8F6A42'}
          strokeOpacity={isDark ? '0.14' : '0.12'}
          strokeWidth="1.4"
        />
        <path
          d="M-100 725 C300 585, 640 835, 1040 665 C1280 565, 1420 655, 1560 605"
          stroke={isDark ? '#86EFAC' : '#164E2B'}
          strokeOpacity={isDark ? '0.12' : '0.09'}
          strokeWidth="1.1"
        />

        {/* Delicate Geometric Corner Arcs */}
        <circle
          cx="1380"
          cy="110"
          r="210"
          stroke={isDark ? '#D9C2A3' : '#AD865B'}
          strokeOpacity={isDark ? '0.12' : '0.13'}
          strokeWidth="1.2"
        />
        <circle
          cx="1380"
          cy="110"
          r="270"
          stroke={isDark ? '#86EFAC' : '#1D6135'}
          strokeOpacity={isDark ? '0.10' : '0.09'}
          strokeWidth="1"
          strokeDasharray="5 7"
        />
        <circle
          cx="80"
          cy="820"
          r="190"
          stroke={isDark ? '#86EFAC' : '#164E2B'}
          strokeOpacity={isDark ? '0.11' : '0.10'}
          strokeWidth="1.2"
        />
      </svg>

      {/* Soft Ambient Depth Glows */}
      <div
        className={`absolute -top-28 left-1/4 h-[460px] w-[680px] rounded-full blur-[130px] ${
          isDark ? 'bg-emerald-700/[0.20]' : 'bg-[#85B895]/[0.24]'
        }`}
      />
      <div
        className={`absolute top-12 -right-24 h-[440px] w-[560px] rounded-full blur-[130px] ${
          isDark ? 'bg-[#C5A57E]/[0.15]' : 'bg-[#D8B991]/[0.38]'
        }`}
      />
      <div
        className={`absolute -bottom-24 left-0 h-[380px] w-[540px] rounded-full blur-[130px] ${
          isDark ? 'bg-[#1D6135]/[0.18]' : 'bg-[#CBE0D1]/[0.48]'
        }`}
      />

      {/* Live Canvas: Shimmering Sprinkles & Delicate Proximity Sheen Lines */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Crisp Floating 4-Point Diamond Glints */}
      <div className="absolute inset-0 overflow-hidden">
        {GLINTS.map((g, idx) => (
          <svg
            key={`gl-${idx}`}
            viewBox="0 0 24 24"
            className="bg-glint absolute drop-shadow-sm"
            style={{
              left: g.x,
              top: g.y,
              width: `${g.size}px`,
              height: `${g.size}px`,
              '--dur': g.dur,
              '--delay': g.delay,
            }}
            fill={isDark ? '#E8D9C3' : '#9B7246'}
          >
            <path d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z" />
          </svg>
        ))}
      </div>

      {/* Live Drifting Clouds — Shown when Cloud Computing is open! */}
      {isCloudComputing && (
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-700">
          <div
            className={`absolute top-10 right-[12%] h-52 w-52 rounded-full blur-3xl ${
              isDark ? 'bg-[#D9C2A3]/[0.14]' : 'bg-[#F5E1C3]/[0.72]'
            }`}
          />
          <CloudShape
            className="cc-cloud-drift-1 absolute top-[6%] left-0 w-[290px] sm:w-[380px] drop-shadow-sm"
            fill={isDark ? '#86B89A' : '#FFFFFF'}
            opacity={isDark ? 0.14 : 0.88}
          />
          <CloudShape
            className="cc-cloud-drift-3 absolute top-[15%] left-0 w-[230px] sm:w-[300px]"
            fill={isDark ? '#D9C2A3' : '#FFFCF7'}
            opacity={isDark ? 0.11 : 0.78}
          />
          <CloudShape
            className="cc-cloud-drift-2 absolute top-[35%] left-0 w-[330px] sm:w-[430px]"
            fill={isDark ? '#6EA383' : '#FFFFFF'}
            opacity={isDark ? 0.12 : 0.82}
          />
          <CloudShape
            className="cc-cloud-drift-5 absolute top-[49%] left-0 w-[250px] sm:w-[330px]"
            fill={isDark ? '#D9C2A3' : '#FAF3E7'}
            opacity={isDark ? 0.10 : 0.76}
          />
          <CloudShape
            className="cc-cloud-drift-4 absolute top-[68%] left-0 w-[360px] sm:w-[460px]"
            fill={isDark ? '#548C6A' : '#FFFFFF'}
            opacity={isDark ? 0.12 : 0.78}
          />
          <CloudShape
            className="cc-cloud-drift-6 absolute bottom-[6%] left-0 w-[240px] sm:w-[320px]"
            fill={isDark ? '#A9D2B4' : '#FFFBF3'}
            opacity={isDark ? 0.11 : 0.82}
          />
          <svg
            viewBox="0 0 1440 160"
            className="absolute bottom-0 left-0 w-full h-28 sm:h-36 opacity-85"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,105 C120,65 210,115 340,92 C470,68 560,35 720,76 C880,118 980,55 1130,82 C1260,104 1360,65 1440,92 L1440,160 L0,160 Z"
              fill={isDark ? '#1A3428' : '#FFFFFF'}
              fillOpacity={isDark ? '0.48' : '0.56'}
            />
            <path
              d="M0,126 C160,96 290,136 440,112 C590,88 730,122 900,102 C1080,82 1260,128 1440,108 L1440,160 L0,160 Z"
              fill={isDark ? '#13261D' : '#FBF4E9'}
              fillOpacity={isDark ? '0.62' : '0.75'}
            />
          </svg>
        </div>
      )}

      {/* Subtle Animated Data Science Constellation Backdrop */}
      {isDataScience && (
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-700">
          <svg viewBox="0 0 1200 720" className="w-full h-full opacity-75" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g stroke={isDark ? '#86EFAC' : '#1D6135'} strokeOpacity={isDark ? '0.24' : '0.16'} strokeWidth="1.3" strokeDasharray="5 7" className="mv-dash-flow">
              <path d="M120 160 L340 240 L580 140 L840 260 L1080 160" fill="none" />
              <path d="M220 480 L460 390 L700 520 L980 410" fill="none" />
              <path d="M340 240 L460 390 M580 140 L700 520 M840 260 L980 410" fill="none" />
            </g>
            {[
              [120, 160, '0s'], [340, 240, '0.4s'], [580, 140, '0.8s'], [840, 260, '1.2s'], [1080, 160, '1.6s'],
              [220, 480, '0.3s'], [460, 390, '0.7s'], [700, 520, '1.1s'], [980, 410, '1.5s'],
            ].map(([cx, cy, delay], i) => (
              <g key={i} className="mv-float-slow" style={{ animationDelay: delay }}>
                <circle cx={cx} cy={cy} r="7" fill={isDark ? '#4ADE80' : '#287842'} fillOpacity={isDark ? '0.32' : '0.22'} />
                <circle cx={cx} cy={cy} r="3" fill={isDark ? '#D9C2A3' : '#164E2B'} fillOpacity={isDark ? '0.68' : '0.45'} />
              </g>
            ))}
          </svg>
        </div>
      )}
    </div>
  );
}
