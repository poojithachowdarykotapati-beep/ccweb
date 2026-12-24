import React, { useEffect, useRef } from 'react';

export default function AuroraBackdrop({ theme }) {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);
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
    let time = 0;

    const mouse = { x: width * 0.5, y: height * 0.3, active: false };

    // Fine precision starlight / architectural nodes
    const nodeCount = Math.min(58, Math.max(30, Math.floor((width * height) / 26000)));
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24,
      r: 1.0 + Math.random() * 1.4,
      twinkle: Math.random() * Math.PI * 2,
      isAccent: idx % 4 === 0,
    }));

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    const drawContourWave = (baseY, amp, freq, phase, strokeStyle, lineWidth = 1) => {
      ctx.beginPath();
      const step = 22;
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq + phase) * amp +
          Math.cos(x * freq * 1.8 - phase * 0.7) * (amp * 0.35);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      // --- A. Refined Architectural Horizon Arc (subtle Vercel / Stripe planetary curve) ---
      const arcRadius = Math.max(width, 1200) * 1.08;
      const arcCenterX = width * 0.5;
      const arcCenterY = height + arcRadius - Math.min(180, height * 0.22);

      const arcGlow = ctx.createRadialGradient(
        arcCenterX,
        arcCenterY - arcRadius,
        0,
        arcCenterX,
        arcCenterY - arcRadius,
        Math.min(540, width * 0.45)
      );
      if (isDark) {
        arcGlow.addColorStop(0, 'rgba(99, 102, 241, 0.24)');
        arcGlow.addColorStop(0.5, 'rgba(129, 140, 248, 0.08)');
        arcGlow.addColorStop(1, 'rgba(9, 9, 11, 0)');
      } else {
        arcGlow.addColorStop(0, 'rgba(79, 70, 229, 0.1)');
        arcGlow.addColorStop(1, 'rgba(250, 250, 250, 0)');
      }
      ctx.fillStyle = arcGlow;
      ctx.beginPath();
      ctx.arc(arcCenterX, arcCenterY, arcRadius + 40, Math.PI * 1.1, Math.PI * 1.9);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(arcCenterX, arcCenterY, arcRadius, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = isDark ? 'rgba(165, 180, 252, 0.28)' : 'rgba(79, 70, 229, 0.18)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // --- B. Sleek Precision Vector Contour Ribbons (ultra-clean parallel lines) ---
      const lineCount = 5;
      for (let i = 0; i < lineCount; i++) {
        const y = height * 0.22 + i * 26;
        const alpha = isDark ? 0.08 + i * 0.025 : 0.06 + i * 0.018;
        drawContourWave(
          y,
          28 + i * 4,
          0.0022,
          time * (0.75 + i * 0.08) + i * 0.45,
          isDark
            ? i % 2 === 0
              ? `rgba(129, 140, 248, ${alpha.toFixed(3)})`
              : `rgba(228, 228, 231, ${(alpha * 0.85).toFixed(3)})`
            : i % 2 === 0
            ? `rgba(79, 70, 229, ${alpha.toFixed(3)})`
            : `rgba(113, 113, 122, ${(alpha * 0.9).toFixed(3)})`,
          1
        );
      }

      // Secondary lower sweeping silk contour group
      for (let i = 0; i < 4; i++) {
        const y = height * 0.64 + i * 22;
        const alpha = isDark ? 0.065 + i * 0.02 : 0.05 + i * 0.015;
        drawContourWave(
          y,
          22 + i * 3,
          0.0028,
          -time * (0.6 + i * 0.06) + i * 0.7,
          isDark
            ? `rgba(165, 180, 252, ${alpha.toFixed(3)})`
            : `rgba(82, 82, 91, ${alpha.toFixed(3)})`,
          0.9
        );
      }

      // --- C. Micro-Constellation Network (refined hairline connectors) ---
      const linkDist = Math.min(148, Math.max(100, width * 0.1));
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < linkDist) {
            const strength = 1 - d / linkDist;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.lineWidth = 0.75;
            ctx.strokeStyle =
              n.isAccent || m.isAccent
                ? isDark
                  ? `rgba(129, 140, 248, ${(strength * 0.28).toFixed(3)})`
                  : `rgba(79, 70, 229, ${(strength * 0.18).toFixed(3)})`
                : isDark
                ? `rgba(228, 228, 231, ${(strength * 0.16).toFixed(3)})`
                : `rgba(63, 63, 70, ${(strength * 0.12).toFixed(3)})`;
            ctx.stroke();
          }
        }

        // Subtle interactive cursor link
        if (mouse.active) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d < 165) {
            const strength = 1 - d / 165;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.lineWidth = 0.85;
            ctx.strokeStyle = isDark
              ? `rgba(165, 180, 252, ${(strength * 0.42).toFixed(3)})`
              : `rgba(79, 70, 229, ${(strength * 0.28).toFixed(3)})`;
            ctx.stroke();
          }
        }

        const twinkle = 0.55 + Math.sin(time * 2.1 + n.twinkle) * 0.35;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isAccent
          ? isDark
            ? `rgba(129, 140, 248, ${(twinkle * 0.9).toFixed(3)})`
            : `rgba(79, 70, 229, ${(twinkle * 0.65).toFixed(3)})`
          : isDark
          ? `rgba(244, 244, 245, ${(twinkle * 0.55).toFixed(3)})`
          : `rgba(82, 82, 91, ${(twinkle * 0.35).toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Crisp Architectural Grid Lines (subtle & unmistakably pro) */}
      <div
        className={`absolute inset-0 ${isDark ? 'opacity-[0.34]' : 'opacity-[0.55]'}`}
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(9,9,11,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, #000 55%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, #000 55%, transparent 100%)',
        }}
      />

      {/* Top Executive Soft Spotlight Wash */}
      <div
        className="absolute inset-x-0 top-0 h-[520px]"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 70% 60% at 50% -10%, rgba(99,102,241,0.22), transparent 72%)'
            : 'radial-gradient(ellipse 70% 55% at 50% -12%, rgba(79,70,229,0.09), transparent 72%)',
        }}
      />

      {/* Restrained Volumetric Ambient Glows */}
      <div className={`aurora-glow aurora-glow-emerald ${isDark ? 'opacity-100' : 'opacity-30'}`} />
      <div className={`aurora-glow aurora-glow-gold ${isDark ? 'opacity-90' : 'opacity-25'}`} />
      <div className={`aurora-glow aurora-glow-teal ${isDark ? 'opacity-80' : 'opacity-20'}`} />

      {/* Smooth Cursor Spotlight */}
      <div
        ref={spotlightRef}
        className="hidden lg:block fixed top-0 left-0 h-[600px] w-[600px] rounded-full transition-opacity duration-300"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(99,102,241,0.11), transparent 65%)'
            : 'radial-gradient(circle, rgba(79,70,229,0.06), transparent 65%)',
          willChange: 'transform',
        }}
      />

      {/* Live Canvas: Planetary Horizon Arc + Vector Contour Waves + Hairline Constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
