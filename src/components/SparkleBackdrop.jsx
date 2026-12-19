import React, { useEffect, useRef } from 'react';

// Cubic Bezier point evaluation
function cubicPoint(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  const x =
    mt * mt * mt * p0.x +
    3 * mt * mt * t * p1.x +
    3 * mt * t * t * p2.x +
    t * t * t * p3.x;
  const y =
    mt * mt * mt * p0.y +
    3 * mt * mt * t * p1.y +
    3 * mt * t * t * p2.y +
    t * t * t * p3.y;
  return { x, y };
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
    let time = 0;

    // 1. Living snow-drift height map along the bottom edge (just like real falling snow!)
    const BIN = 8;
    let bins = Math.ceil(width / BIN) + 2;
    let snowPile = new Float32Array(bins);

    const initSnowBase = () => {
      bins = Math.ceil(width / BIN) + 2;
      snowPile = new Float32Array(bins);
      for (let i = 0; i < bins; i++) {
        // Gentle starting snow ridge (6px to 14px undulating like user's screenshot)
        snowPile[i] =
          7 +
          Math.sin(i * 0.14) * 3.2 +
          Math.cos(i * 0.31) * 1.8 +
          Math.random() * 1.2;
      }
    };
    initSnowBase();

    // 2. Crisp falling snowflakes + tiny icy-cyan / pearl sparkles
    const snowCount = Math.min(130, Math.max(70, Math.floor((width * height) / 11500)));
    const flakes = Array.from({ length: snowCount }, (_, idx) => {
      const layer = idx % 3; // 0 far, 1 mid, 2 near
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 0 ? 1.0 + Math.random() * 1.1 : layer === 1 ? 1.6 + Math.random() * 1.4 : 2.3 + Math.random() * 1.8,
        vy: layer === 0 ? 0.45 + Math.random() * 0.4 : layer === 1 ? 0.8 + Math.random() * 0.5 : 1.15 + Math.random() * 0.75,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.25 + layer * 0.2,
        swaySpeed: 0.01 + Math.random() * 0.015,
        alpha: isDark
          ? layer === 0 ? 0.32 + Math.random() * 0.2 : layer === 1 ? 0.55 + Math.random() * 0.25 : 0.78 + Math.random() * 0.2
          : layer === 0 ? 0.28 + Math.random() * 0.15 : layer === 1 ? 0.45 + Math.random() * 0.2 : 0.65 + Math.random() * 0.2,
        tint: idx % 5 === 0 ? 'ice' : idx % 7 === 0 ? 'berry' : 'white',
      };
    });

    // 3. Polisync Flowing Bezier Threads with traveling luminous pulse nodes
    const threadCount = 6;
    const pulses = Array.from({ length: threadCount * 2 }, (_, i) => ({
      threadIdx: i % threadCount,
      t: Math.random(),
      speed: 0.0014 + Math.random() * 0.0016,
      isIce: i % 2 === 0,
    }));

    // 4. Subtle mouse snow-shimmer trail
    const trail = [];
    let lastMouse = 0;
    const onMouseMove = (e) => {
      if (prefersReduced) return;
      const now = performance.now();
      if (now - lastMouse < 34) return;
      lastMouse = now;
      if (trail.length > 28) trail.shift();
      trail.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 10,
        r: 1.5 + Math.random() * 2.0,
        vy: 0.45 + Math.random() * 0.55,
        life: 1,
        isIce: Math.random() > 0.45,
      });
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initSnowBase();
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      // --- A. Polisync Flowing Bezier Connection Curves ---
      const anchorLeft = { x: -40, y: height * 0.36 };
      const anchorRight = { x: width + 40, y: height * 0.52 };
      const threads = [];

      for (let i = 0; i < threadCount; i++) {
        const spread = (i - (threadCount - 1) / 2) * (height * 0.13);
        const wave = Math.sin(time * 0.9 + i * 0.75) * 28;
        const p0 = { x: anchorLeft.x, y: anchorLeft.y + spread * 0.35 };
        const p1 = { x: width * 0.3, y: height * 0.28 + spread + wave };
        const p2 = { x: width * 0.7, y: height * 0.58 - spread * 0.85 - wave };
        const p3 = { x: anchorRight.x, y: anchorRight.y + spread * 0.45 };
        threads.push([p0, p1, p2, p3]);

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        ctx.lineWidth = 1;
        ctx.strokeStyle = isDark
          ? i % 2 === 0
            ? 'rgba(150, 233, 239, 0.16)'
            : 'rgba(229, 142, 181, 0.16)'
          : i % 2 === 0
          ? 'rgba(146, 57, 97, 0.14)'
          : 'rgba(28, 124, 136, 0.14)';
        ctx.stroke();
      }

      // Traveling glowing nodes along the Bezier splines
      for (const pulse of pulses) {
        if (!prefersReduced) {
          pulse.t += pulse.speed;
          if (pulse.t > 1) pulse.t = 0;
        }
        const [p0, p1, p2, p3] = threads[pulse.threadIdx];
        const pt = cubicPoint(p0, p1, p2, p3, pulse.t);
        const color = pulse.isIce
          ? isDark ? 'rgba(150, 233, 239, ' : 'rgba(28, 124, 136, '
          : isDark ? 'rgba(242, 166, 196, ' : 'rgba(146, 57, 97, ';

        const glow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 14);
        glow.addColorStop(0, `${color}0.7)`);
        glow.addColorStop(1, `${color}0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(250, 248, 249, 0.95)' : `${color}0.9)`;
        ctx.fill();
      }

      // --- B. Polisync Halftone Dot-Matrix Wave Silhouette (bottom third) ---
      const dotSpacingX = 22;
      const dotSpacingY = 14;
      const cols = Math.ceil(width / dotSpacingX) + 1;
      const rows = 9;
      for (let c = 0; c < cols; c++) {
        const x = c * dotSpacingX;
        const crest =
          height -
          38 -
          Math.sin(c * 0.12 + time * 1.1) * 32 -
          Math.cos(c * 0.055 - time * 0.7) * 20;

        for (let r = 0; r < rows; r++) {
          const y = crest + r * dotSpacingY;
          if (y > height - 4) continue;
          const depthRatio = 1 - r / rows;
          const radius = Math.max(1.0, (1.1 + depthRatio * 2.5));
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(150, 233, 239, ${(0.08 + depthRatio * 0.14).toFixed(3)})`
            : `rgba(146, 57, 97, ${(0.07 + depthRatio * 0.11).toFixed(3)})`;
          ctx.fill();
        }
      }

      // --- C. Crisp Falling Snowfall (accumulating onto the bottom snow ridge!) ---
      for (const f of flakes) {
        if (!prefersReduced) {
          f.swayPhase += f.swaySpeed;
          f.y += f.vy;
          f.x += Math.sin(f.swayPhase) * f.swayAmp + 0.12;

          if (f.x < -8) f.x = width + 8;
          if (f.x > width + 8) f.x = -8;

          const binIdx = Math.max(0, Math.min(bins - 1, Math.floor(f.x / BIN)));
          const groundY = height - snowPile[binIdx];

          if (f.y >= groundY) {
            // Softly accumulate snow where the flake landed (capped at 28px so UI stays crisp!)
            if (snowPile[binIdx] < 26) {
              snowPile[binIdx] += f.r * 0.12;
              if (binIdx > 0 && snowPile[binIdx - 1] < 26) snowPile[binIdx - 1] += f.r * 0.06;
              if (binIdx < bins - 1 && snowPile[binIdx + 1] < 26) snowPile[binIdx + 1] += f.r * 0.06;
            }
            // Respawn from top
            f.y = -10 - Math.random() * 20;
            f.x = Math.random() * width;
          }
        }

        const fill =
          f.tint === 'ice'
            ? isDark
              ? `rgba(150, 233, 239, ${f.alpha.toFixed(3)})`
              : `rgba(28, 124, 136, ${(f.alpha * 0.8).toFixed(3)})`
            : f.tint === 'berry'
            ? isDark
              ? `rgba(242, 166, 196, ${f.alpha.toFixed(3)})`
              : `rgba(146, 57, 97, ${(f.alpha * 0.75).toFixed(3)})`
            : isDark
            ? `rgba(250, 248, 249, ${f.alpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${Math.min(0.95, f.alpha + 0.2).toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      // Gently smooth snow ridge & prevent infinite growth
      if (!prefersReduced) {
        for (let i = 1; i < bins - 1; i++) {
          snowPile[i] = snowPile[i] * 0.996 + ((snowPile[i - 1] + snowPile[i + 1]) * 0.5) * 0.004;
          if (snowPile[i] > 22) snowPile[i] -= 0.008;
        }
      }

      // --- D. Draw the Living Snow-Drift Ridge along bottom edge (like user's screenshot!) ---
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < bins; i++) {
        const x = i * BIN;
        const y = height - snowPile[i];
        if (i === 0) ctx.lineTo(x, y);
        else {
          const prevX = (i - 1) * BIN;
          const prevY = height - snowPile[i - 1];
          ctx.quadraticCurveTo(prevX, prevY, (prevX + x) * 0.5, (prevY + y) * 0.5);
        }
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      const snowGrad = ctx.createLinearGradient(0, height - 26, 0, height);
      if (isDark) {
        snowGrad.addColorStop(0, 'rgba(214, 244, 248, 0.92)');
        snowGrad.addColorStop(0.5, 'rgba(244, 248, 252, 0.96)');
        snowGrad.addColorStop(1, 'rgba(150, 233, 239, 0.9)');
      } else {
        snowGrad.addColorStop(0, 'rgba(150, 233, 239, 0.65)');
        snowGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
        snowGrad.addColorStop(1, 'rgba(235, 230, 235, 0.95)');
      }
      ctx.fillStyle = snowGrad;
      ctx.fill();

      // --- E. Interactive Cursor Snow-Sparkle Trail ---
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.y += t.vy;
        t.life -= 0.03;
        if (t.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(t.x, t.y, Math.max(0.5, t.r * t.life), 0, Math.PI * 2);
        ctx.fillStyle = t.isIce
          ? `rgba(150, 233, 239, ${(t.life * 0.85).toFixed(3)})`
          : `rgba(250, 248, 249, ${(t.life * 0.85).toFixed(3)})`;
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
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Subtle Polisync Berry / Icy-Cyan / Plum Depth Glows */}
      <div className={`poli-glow poli-glow-berry ${isDark ? 'opacity-100' : 'opacity-28'}`} />
      <div className={`poli-glow poli-glow-ice ${isDark ? 'opacity-100' : 'opacity-45'}`} />
      <div className={`poli-glow poli-glow-plum ${isDark ? 'opacity-100' : 'opacity-20'}`} />

      {/* Live Canvas: Flowing Bezier Lines + Pulses + Halftone Waves + Falling Snow Ridge */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
