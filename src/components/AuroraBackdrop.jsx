import React, { useEffect, useRef } from 'react';

// Helper to draw a smooth tilted rounded rectangle (Zenbase brand geometry!)
function drawRoundedBlock(ctx, cx, cy, w, h, radius, angle, fillStyle, strokeStyle = null, lineWidth = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  const x = -w / 2;
  const y = -h / 2;
  const r = Math.min(radius, w / 2, h / 2);

  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();

  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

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

    // Smooth parallax cursor state
    const mouse = { x: -999, y: -999, nx: 0, ny: 0, targetNx: 0, targetNy: 0, active: false };

    // 1. Floating Zenbase Palette Constellation Nodes (Aqua #1ECDCB, Peach #FDB9A9, Cream #FFF2D2)
    const nodeCount = Math.min(64, Math.max(34, Math.floor((width * height) / 24000)));
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.32,
      r: 2.0 + Math.random() * 2.2,
      pulseOffset: Math.random() * Math.PI * 2,
      kind: idx % 4 === 0 ? 'peach' : idx % 3 === 0 ? 'cream' : 'aqua',
    }));

    // 2. Floating Bokeh Orbs
    const orbCount = Math.min(28, Math.max(16, Math.floor(width / 62)));
    const orbs = Array.from({ length: orbCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4 + Math.random() * 10,
      vy: 0.2 + Math.random() * 0.36,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.012,
      twinkle: Math.random() * Math.PI * 2,
      tone: idx % 3 === 0 ? 'peach' : idx % 3 === 1 ? 'aqua' : 'cream',
    }));

    // 3. Expanding click ripples
    const ripples = [];

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.targetNx = (e.clientX / width - 0.5) * 2;
      mouse.targetNy = (e.clientY / height - 0.5) * 2;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -999;
      mouse.y = -999;
      mouse.targetNx = 0;
      mouse.targetNy = 0;
    };

    const onClick = (e) => {
      if (prefersReduced) return;
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, life: 1 });
      if (ripples.length > 5) ripples.shift();
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick, { passive: true });

    const drawRibbon = (baseY, amp1, amp2, freq1, freq2, speed, bandHeight, stops) => {
      ctx.beginPath();
      ctx.moveTo(0, baseY + bandHeight);
      const step = 30;
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq1 + time * speed) * amp1 +
          Math.cos(x * freq2 - time * speed * 0.68) * amp2;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, baseY + bandHeight + 130);
      ctx.lineTo(0, baseY + bandHeight + 130);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amp1, width, baseY + bandHeight);
      stops.forEach(([pos, color]) => grad.addColorStop(pos, color));
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq1 + time * speed) * amp1 +
          Math.cos(x * freq2 - time * speed * 0.68) * amp2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = stops[1][1].replace(/[\d.]+\)$/, isDark ? '0.45)' : '0.35)');
      ctx.stroke();
    };

    const render = () => {
      time += 0.011;
      mouse.nx += (mouse.targetNx - mouse.nx) * 0.05;
      mouse.ny += (mouse.targetNy - mouse.ny) * 0.05;
      ctx.clearRect(0, 0, width, height);

      const px = mouse.nx * 24;
      const py = mouse.ny * 18;
      const minDim = Math.min(width, height);

      // --- A. Iconic Zenbase Rounded Layered Geometric Blocks (drifting with parallax!) ---
      if (isDark) {
        // Warm Cream corner swoop (top-right)
        drawRoundedBlock(
          ctx,
          width * 0.94 + Math.sin(time * 0.4) * 14 - px * 0.6,
          height * 0.24 + Math.cos(time * 0.35) * 12 - py * 0.6,
          minDim * 0.68,
          minDim * 0.68,
          minDim * 0.14,
          -0.38 + Math.sin(time * 0.22) * 0.04,
          'rgba(255, 242, 210, 0.16)',
          'rgba(255, 242, 210, 0.28)',
          1.4
        );

        // Soft Peach Coral rounded block (top-right / mid-right)
        drawRoundedBlock(
          ctx,
          width * 0.78 + Math.cos(time * 0.42) * 16 + px * 0.5,
          height * 0.16 + Math.sin(time * 0.38) * 12 + py * 0.4,
          minDim * 0.52,
          minDim * 0.44,
          minDim * 0.11,
          0.32 + Math.cos(time * 0.25) * 0.04,
          'rgba(253, 185, 169, 0.26)',
          'rgba(253, 185, 169, 0.45)',
          1.5
        );

        // Bright Aqua Turquoise rounded block (lower center-right)
        drawRoundedBlock(
          ctx,
          width * 0.66 + Math.sin(time * 0.36) * 18 - px * 0.8,
          height * 0.86 + Math.cos(time * 0.32) * 14 - py * 0.5,
          minDim * 0.64,
          minDim * 0.58,
          minDim * 0.13,
          -0.28 + Math.sin(time * 0.2) * 0.035,
          'rgba(30, 205, 203, 0.28)',
          'rgba(30, 205, 203, 0.52)',
          1.6
        );

        // Deep Petrol Teal hero anchor block (left side)
        drawRoundedBlock(
          ctx,
          width * 0.16 + Math.cos(time * 0.28) * 12 + px * 0.35,
          height * 0.48 + Math.sin(time * 0.3) * 14 + py * 0.35,
          minDim * 0.92,
          minDim * 0.96,
          minDim * 0.16,
          0.26 + Math.sin(time * 0.18) * 0.025,
          'rgba(11, 99, 117, 0.62)',
          'rgba(30, 205, 203, 0.26)',
          1.6
        );
      } else {
        // Light Mode: Exact Zenbase Poster Composition on Warm Cream #FFF2D2!
        // Deep Petrol Teal left hero block
        drawRoundedBlock(
          ctx,
          width * 0.08 + Math.cos(time * 0.28) * 10 + px * 0.35,
          height * 0.36 + Math.sin(time * 0.3) * 12 + py * 0.35,
          minDim * 0.86,
          minDim * 0.92,
          minDim * 0.16,
          0.34 + Math.sin(time * 0.18) * 0.02,
          'rgba(11, 99, 117, 0.24)',
          'rgba(11, 99, 117, 0.36)',
          1.6
        );

        // Peach Coral top-right block
        drawRoundedBlock(
          ctx,
          width * 0.82 + Math.cos(time * 0.42) * 14 + px * 0.45,
          height * 0.1 + Math.sin(time * 0.38) * 10 + py * 0.4,
          minDim * 0.64,
          minDim * 0.5,
          minDim * 0.13,
          -0.36 + Math.cos(time * 0.25) * 0.03,
          'rgba(253, 185, 169, 0.72)',
          'rgba(232, 124, 100, 0.35)',
          1.4
        );

        // Bright Aqua Turquoise bottom-center-right block
        drawRoundedBlock(
          ctx,
          width * 0.68 + Math.sin(time * 0.36) * 16 - px * 0.65,
          height * 0.88 + Math.cos(time * 0.32) * 12 - py * 0.5,
          minDim * 0.66,
          minDim * 0.58,
          minDim * 0.13,
          -0.25 + Math.sin(time * 0.2) * 0.03,
          'rgba(30, 205, 203, 0.52)',
          'rgba(11, 99, 117, 0.24)',
          1.5
        );
      }

      // --- B. Flowing Aqua & Peach Silk Ribbons ---
      drawRibbon(
        height * 0.34,
        32,
        18,
        0.0026,
        0.0048,
        0.8,
        120,
        isDark
          ? [
              [0, 'rgba(30, 205, 203, 0.03)'],
              [0.4, 'rgba(30, 205, 203, 0.16)'],
              [0.75, 'rgba(253, 185, 169, 0.12)'],
              [1, 'rgba(255, 242, 210, 0.04)'],
            ]
          : [
              [0, 'rgba(11, 99, 117, 0.03)'],
              [0.4, 'rgba(30, 205, 203, 0.14)'],
              [0.75, 'rgba(253, 185, 169, 0.16)'],
              [1, 'rgba(255, 242, 210, 0.04)'],
            ]
      );

      // --- C. Subtle Rotating Rounded-Square Architectural Frames ---
      const frames = [
        { x: width * 0.88, y: height * 0.56, s: minDim * 0.22, dir: 1, color: isDark ? 'rgba(255, 242, 210, 0.22)' : 'rgba(11, 99, 117, 0.2)' },
        { x: width * 0.22, y: height * 0.78, s: minDim * 0.16, dir: -1, color: isDark ? 'rgba(253, 185, 169, 0.28)' : 'rgba(232, 124, 100, 0.26)' },
      ];
      frames.forEach((f, idx) => {
        drawRoundedBlock(
          ctx,
          f.x,
          f.y,
          f.s,
          f.s,
          f.s * 0.26,
          time * 0.28 * f.dir + idx,
          null,
          f.color,
          1.4
        );
        drawRoundedBlock(
          ctx,
          f.x,
          f.y,
          f.s * 0.62,
          f.s * 0.62,
          f.s * 0.16,
          -time * 0.36 * f.dir + idx,
          null,
          isDark ? 'rgba(30, 205, 203, 0.32)' : 'rgba(11, 99, 117, 0.18)',
          1.1
        );
      });

      // --- D. Interactive Zenbase Constellation Network ---
      const linkDist = Math.min(160, Math.max(110, width * 0.11));
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -12) n.x = width + 12;
          if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          if (n.y > height + 12) n.y = -12;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < linkDist) {
            const strength = 1 - d / linkDist;
            const usePeach = n.kind === 'peach' || m.kind === 'peach';
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.lineWidth = 0.8 + strength * 0.85;
            ctx.strokeStyle = usePeach
              ? isDark
                ? `rgba(253, 185, 169, ${(strength * 0.42).toFixed(3)})`
                : `rgba(232, 124, 100, ${(strength * 0.3).toFixed(3)})`
              : isDark
              ? `rgba(30, 205, 203, ${(strength * 0.4).toFixed(3)})`
              : `rgba(11, 99, 117, ${(strength * 0.24).toFixed(3)})`;
            ctx.stroke();
          }
        }

        // Link to cursor
        if (mouse.active) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d < 190) {
            const strength = 1 - d / 190;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.lineWidth = 1.3 * strength + 0.4;
            ctx.strokeStyle = isDark
              ? `rgba(255, 242, 210, ${(strength * 0.72).toFixed(3)})`
              : `rgba(11, 99, 117, ${(strength * 0.5).toFixed(3)})`;
            ctx.stroke();
          }
        }

        const pulse = 0.85 + Math.sin(time * 2.3 + n.pulseOffset) * 0.25;
        const glowBase =
          n.kind === 'peach'
            ? isDark ? 'rgba(253, 185, 169,' : 'rgba(232, 124, 100,'
            : n.kind === 'cream'
            ? isDark ? 'rgba(255, 242, 210,' : 'rgba(11, 99, 117,'
            : isDark ? 'rgba(30, 205, 203,' : 'rgba(22, 178, 176,';

        const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
        halo.addColorStop(0, `${glowBase}${isDark ? '0.68' : '0.42'})`);
        halo.addColorStop(1, `${glowBase}0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(255, 247, 229, 0.95)' : `${glowBase}0.9)`;
        ctx.fill();
      }

      // --- E. Rising Bokeh Orbs (Aqua / Peach / Cream) ---
      for (const orb of orbs) {
        if (!prefersReduced) {
          orb.y -= orb.vy;
          orb.driftPhase += orb.driftSpeed;
          orb.x += Math.sin(orb.driftPhase) * 0.35;
          if (orb.y < -orb.r * 3) {
            orb.y = height + orb.r * 3;
            orb.x = Math.random() * width;
          }
        }
        const twinkle = 0.45 + Math.sin(time * 1.8 + orb.twinkle) * 0.35;
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r * 2.2);
        if (orb.tone === 'peach') {
          grad.addColorStop(0, `rgba(253, 185, 169, ${(twinkle * (isDark ? 0.52 : 0.45)).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(253, 185, 169, 0)');
        } else if (orb.tone === 'aqua') {
          grad.addColorStop(0, `rgba(30, 205, 203, ${(twinkle * (isDark ? 0.48 : 0.38)).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(30, 205, 203, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 242, 210, ${(twinkle * (isDark ? 0.44 : 0.5)).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 242, 210, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- F. Click Ripples ---
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2;
        rp.life -= 0.022;
        if (rp.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = isDark
          ? `rgba(253, 185, 169, ${(rp.life * 0.6).toFixed(3)})`
          : `rgba(11, 99, 117, ${(rp.life * 0.48).toFixed(3)})`;
        ctx.stroke();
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
      window.removeEventListener('click', onClick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div className="no-print fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Subtle Ambient Base Gradient */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-[linear-gradient(135deg,#06333D_0%,#08424F_52%,#0B6375_100%)]'
            : 'bg-[linear-gradient(135deg,#FFF7E2_0%,#FFF2D2_58%,#FFE8E2_100%)]'
        }`}
      />

      {/* Drifting Blurred Zenbase Glows */}
      <div className={`aurora-glow aurora-glow-emerald ${isDark ? 'opacity-90' : 'opacity-45'}`} />
      <div className={`aurora-glow aurora-glow-gold ${isDark ? 'opacity-75' : 'opacity-55'}`} />
      <div className={`aurora-glow aurora-glow-teal ${isDark ? 'opacity-85' : 'opacity-30'}`} />

      {/* Subtle Geometric Dot Texture */}
      <div
        className={`absolute inset-0 ${isDark ? 'opacity-[0.18]' : 'opacity-[0.16]'}`}
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(255,242,210,0.45) 1px, transparent 1px)'
            : 'radial-gradient(rgba(11,99,117,0.32) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Live Canvas: Zenbase Rounded Layered Blocks + Aqua/Peach Ribbons + Constellation Network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
