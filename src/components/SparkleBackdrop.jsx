import React, { useEffect, useRef } from 'react';

const DARK_COLORS = [
  'rgba(56, 189, 248, ',   // cyan-400
  'rgba(129, 140, 248, ',  // indigo-400
  'rgba(192, 132, 252, ',  // purple-400
  'rgba(244, 114, 182, ',  // pink-400
  'rgba(253, 230, 138, ',  // warm gold shimmer
  'rgba(255, 255, 255, ',  // crisp white sparkle
];

const LIGHT_COLORS = [
  'rgba(14, 165, 233, ',   // sky-500
  'rgba(99, 102, 241, ',   // indigo-500
  'rgba(168, 85, 247, ',   // purple-500
  'rgba(236, 72, 153, ',   // pink-500
  'rgba(20, 184, 166, ',   // teal-500
];

function drawStar(ctx, x, y, outerR, innerR, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

export default function SparkleBackdrop({ theme }) {
  const canvasRef = useRef(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
    const count = Math.min(72, Math.max(38, Math.floor((width * height) / 22000)));

    const particles = Array.from({ length: count }, (_, idx) => {
      const isStar = idx % 5 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isStar ? 2.4 + Math.random() * 2.8 : 0.9 + Math.random() * 2.0,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.08 - Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.012 + Math.random() * 0.022,
        baseAlpha: isDark
          ? isStar ? 0.55 + Math.random() * 0.35 : 0.22 + Math.random() * 0.42
          : isStar ? 0.34 + Math.random() * 0.26 : 0.16 + Math.random() * 0.25,
        colorPrefix: palette[idx % palette.length],
        isStar,
      };
    });

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.twinkleSpeed;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        const alpha = Math.max(0.05, Math.min(1, p.baseAlpha * twinkle));

        if (p.isStar) {
          // Soft outer glow halo
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.8);
          grad.addColorStop(0, `${p.colorPrefix}${(alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, `${p.colorPrefix}0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
          ctx.fill();

          drawStar(ctx, p.x, p.y, p.r, p.r * 0.32, `${p.colorPrefix}${alpha.toFixed(3)})`);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `${p.colorPrefix}${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div className="no-print fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Ambient Aurora Mesh Gradient Orbs */}
      <div
        className={`aurora-orb aurora-orb-1 ${
          isDark ? 'bg-cyan-500/20' : 'bg-sky-300/40'
        }`}
      />
      <div
        className={`aurora-orb aurora-orb-2 ${
          isDark ? 'bg-indigo-600/25' : 'bg-indigo-300/35'
        }`}
      />
      <div
        className={`aurora-orb aurora-orb-3 ${
          isDark ? 'bg-fuchsia-500/18' : 'bg-pink-300/32'
        }`}
      />
      <div
        className={`aurora-orb aurora-orb-4 ${
          isDark ? 'bg-violet-500/18' : 'bg-violet-300/30'
        }`}
      />

      {/* Subtle Luminous Dot Grid */}
      <div className="sparkle-grid absolute inset-0" />

      {/* Animated Floating Sparkle Sprinkles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
