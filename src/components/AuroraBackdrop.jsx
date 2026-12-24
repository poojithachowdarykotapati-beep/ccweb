import React, { useEffect, useRef } from 'react';

export default function AuroraBackdrop({ theme }) {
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
    let time = 0;

    // Subtle floating champagne/silver light motes
    const moteCount = Math.min(36, Math.max(18, Math.floor((width * height) / 38000)));
    const motes = Array.from({ length: moteCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.0 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.08 - Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
      isGold: idx % 3 === 0,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize);

    // Draw a smooth layered flowing silk ribbon wave
    const drawSilkWave = ({ baseY, amp1, amp2, freq1, freq2, speed, thickness, fillStops, crestStroke, crestWidth = 1.25 }) => {
      const step = 20;
      const topPts = [];
      const botPts = [];

      for (let x = 0; x <= width + step; x += step) {
        const yTop =
          baseY +
          Math.sin(x * freq1 + time * speed) * amp1 +
          Math.cos(x * freq2 - time * speed * 0.65) * amp2;
        const localThick =
          thickness +
          Math.sin(x * freq1 * 1.4 - time * speed * 0.5) * (thickness * 0.28);
        topPts.push({ x, y: yTop });
        botPts.push({ x, y: yTop + localThick });
      }

      // Filled silk band
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) {
        ctx.lineTo(topPts[i].x, topPts[i].y);
      }
      for (let i = botPts.length - 1; i >= 0; i--) {
        ctx.lineTo(botPts[i].x, botPts[i].y);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amp1, width, baseY + thickness);
      fillStops.forEach(([pos, color]) => grad.addColorStop(pos, color));
      ctx.fillStyle = grad;
      ctx.fill();

      // Delicate luminous silk crest edge
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) {
        ctx.lineTo(topPts[i].x, topPts[i].y);
      }
      ctx.strokeStyle = crestStroke;
      ctx.lineWidth = crestWidth;
      ctx.stroke();
    };

    const render = () => {
      time += 0.0085;
      ctx.clearRect(0, 0, width, height);

      if (isDark) {
        // --- Dark Mode: Deep Midnight Navy & Warm Champagne Gold Flowing Aurora Silk ---
        // Wave 1: Upper silver-navy veil
        drawSilkWave({
          baseY: height * 0.2,
          amp1: 42,
          amp2: 20,
          freq1: 0.0021,
          freq2: 0.0044,
          speed: 0.75,
          thickness: 190,
          fillStops: [
            [0, 'rgba(39, 71, 123, 0.08)'],
            [0.35, 'rgba(65, 99, 154, 0.22)'],
            [0.7, 'rgba(204, 166, 88, 0.14)'],
            [1, 'rgba(24, 50, 92, 0.05)'],
          ],
          crestStroke: 'rgba(222, 194, 128, 0.34)',
          crestWidth: 1.4,
        });

        // Wave 2: Central champagne gold silk ribbon
        drawSilkWave({
          baseY: height * 0.44,
          amp1: 52,
          amp2: 24,
          freq1: 0.0019,
          freq2: 0.0038,
          speed: -0.62,
          thickness: 165,
          fillStops: [
            [0, 'rgba(204, 166, 88, 0.04)'],
            [0.45, 'rgba(222, 194, 128, 0.18)'],
            [0.78, 'rgba(109, 138, 184, 0.16)'],
            [1, 'rgba(16, 32, 60, 0.02)'],
          ],
          crestStroke: 'rgba(235, 218, 176, 0.42)',
          crestWidth: 1.5,
        });

        // Wave 3: Lower executive slate-blue sweep
        drawSilkWave({
          baseY: height * 0.68,
          amp1: 46,
          amp2: 18,
          freq1: 0.0024,
          freq2: 0.0046,
          speed: 0.54,
          thickness: 220,
          fillStops: [
            [0, 'rgba(24, 50, 92, 0.26)'],
            [0.5, 'rgba(65, 99, 154, 0.2)'],
            [0.85, 'rgba(204, 166, 88, 0.1)'],
            [1, 'rgba(10, 21, 41, 0.04)'],
          ],
          crestStroke: 'rgba(182, 196, 219, 0.28)',
          crestWidth: 1.2,
        });
      } else {
        // --- Light Mode (Default): Pearl-White Canvas with Calm Navy, Silver & Gold Silk Waves ---
        // Wave 1: Soft champagne-gold ribbon sweeping across upper half
        drawSilkWave({
          baseY: height * 0.16,
          amp1: 40,
          amp2: 18,
          freq1: 0.0021,
          freq2: 0.0042,
          speed: 0.7,
          thickness: 195,
          fillStops: [
            [0, 'rgba(235, 218, 176, 0.16)'],
            [0.42, 'rgba(204, 166, 88, 0.14)'],
            [0.78, 'rgba(155, 176, 211, 0.14)'],
            [1, 'rgba(247, 248, 251, 0.04)'],
          ],
          crestStroke: 'rgba(184, 143, 63, 0.3)',
          crestWidth: 1.3,
        });

        // Wave 2: Graceful navy-mist & silver ribbon through middle
        drawSilkWave({
          baseY: height * 0.44,
          amp1: 48,
          amp2: 22,
          freq1: 0.0018,
          freq2: 0.0036,
          speed: -0.56,
          thickness: 185,
          fillStops: [
            [0, 'rgba(155, 176, 211, 0.08)'],
            [0.38, 'rgba(24, 50, 92, 0.095)'],
            [0.72, 'rgba(222, 194, 128, 0.14)'],
            [1, 'rgba(247, 248, 251, 0.02)'],
          ],
          crestStroke: 'rgba(24, 50, 92, 0.2)',
          crestWidth: 1.2,
        });

        // Wave 3: Calm grounding executive slate-navy wave along bottom
        drawSilkWave({
          baseY: height * 0.7,
          amp1: 38,
          amp2: 16,
          freq1: 0.0023,
          freq2: 0.0044,
          speed: 0.48,
          thickness: 240,
          fillStops: [
            [0, 'rgba(11, 26, 51, 0.055)'],
            [0.45, 'rgba(65, 99, 154, 0.10)'],
            [0.85, 'rgba(204, 166, 88, 0.11)'],
            [1, 'rgba(11, 26, 51, 0.03)'],
          ],
          crestStroke: 'rgba(184, 143, 63, 0.26)',
          crestWidth: 1.2,
        });
      }

      // Delicate fine silk thread accents (whisper-thin elegance)
      for (let i = 0; i < 3; i++) {
        const yBase = height * (0.28 + i * 0.22);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 24) {
          const y =
            yBase +
            Math.sin(x * 0.0026 + time * (0.9 - i * 0.15) + i * 1.4) * 32 +
            Math.cos(x * 0.0052 - time * 0.5) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = isDark
          ? i === 1
            ? 'rgba(235, 218, 176, 0.22)'
            : 'rgba(155, 176, 211, 0.16)'
          : i === 1
          ? 'rgba(184, 143, 63, 0.22)'
          : 'rgba(24, 50, 92, 0.11)';
        ctx.stroke();
      }

      // Subtle floating champagne gold & silver light motes
      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx + Math.sin(time + m.phase) * 0.1;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
        }
        const glow = 0.4 + Math.sin(time * 1.8 + m.phase) * 0.35;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.isGold
          ? isDark
            ? `rgba(222, 194, 128, ${(glow * 0.72).toFixed(3)})`
            : `rgba(184, 143, 63, ${(glow * 0.42).toFixed(3)})`
          : isDark
          ? `rgba(226, 232, 244, ${(glow * 0.5).toFixed(3)})`
          : `rgba(24, 50, 92, ${(glow * 0.25).toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Calm Executive Gradient Base */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-[linear-gradient(155deg,#081122_0%,#0C1A33_52%,#112547_100%)]'
            : 'bg-[linear-gradient(155deg,#FFFFFF_0%,#F6F8FC_52%,#F2EFE8_100%)]'
        }`}
      />

      {/* Soft Volumetric Glows */}
      <div className={`aurora-glow aurora-glow-emerald ${isDark ? 'opacity-90' : 'opacity-28'}`} />
      <div className={`aurora-glow aurora-glow-gold ${isDark ? 'opacity-80' : 'opacity-40'}`} />
      <div className={`aurora-glow aurora-glow-teal ${isDark ? 'opacity-75' : 'opacity-30'}`} />

      {/* Live Canvas: Calm Flowing Silk / Aurora Waves */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
