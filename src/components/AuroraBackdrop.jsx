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

    // Interactive cursor position
    const mouse = { x: -999, y: -999, active: false };

    // 1. Cloud Constellation Network Nodes
    const nodeCount = Math.min(72, Math.max(38, Math.floor((width * height) / 22000)));
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.36,
      r: 1.8 + Math.random() * 2.2,
      pulseOffset: Math.random() * Math.PI * 2,
      kind: idx % 5 === 0 ? 'gold' : idx % 3 === 0 ? 'teal' : 'emerald',
    }));

    // 2. Floating Luminous Bokeh Fireflies / Data Orbs
    const orbCount = Math.min(34, Math.max(18, Math.floor(width / 52)));
    const orbs = Array.from({ length: orbCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 3 + Math.random() * 8,
      vy: 0.22 + Math.random() * 0.42,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.012,
      twinkle: Math.random() * Math.PI * 2,
      isGold: idx % 3 === 0,
    }));

    // 3. Soft expanding click/cursor ripples
    const ripples = [];

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -999;
      mouse.y = -999;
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

    const drawHexagon = (cx, cy, radius, rotation, strokeStyle, lineWidth = 1) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = rotation + (Math.PI / 3) * i;
        const px = cx + Math.cos(angle) * radius;
        const py = cy + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const drawAuroraRibbon = (baseY, amp1, amp2, freq1, freq2, speed, heightBand, stops) => {
      ctx.beginPath();
      ctx.moveTo(0, baseY + heightBand);
      const step = 28;
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq1 + time * speed) * amp1 +
          Math.cos(x * freq2 - time * speed * 0.72) * amp2;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, baseY + heightBand + 140);
      ctx.lineTo(0, baseY + heightBand + 140);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amp1 - amp2, width, baseY + heightBand);
      stops.forEach(([pos, color]) => grad.addColorStop(pos, color));
      ctx.fillStyle = grad;
      ctx.fill();

      // Crisp luminous ribbon crest highlight
      ctx.beginPath();
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq1 + time * speed) * amp1 +
          Math.cos(x * freq2 - time * speed * 0.72) * amp2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = isDark ? stops[1][1].replace(/[\d.]+\)$/, '0.45)') : stops[1][1].replace(/[\d.]+\)$/, '0.32)');
      ctx.stroke();
    };

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // --- A. Subtle Architectural Orbital Rings & Hex Clusters ---
      const orbCluster = [
        { x: width * 0.88, y: height * 0.2, r: Math.min(width, height) * 0.22, dir: 1 },
        { x: width * 0.14, y: height * 0.62, r: Math.min(width, height) * 0.17, dir: -1 },
      ];

      orbCluster.forEach((c, idx) => {
        ctx.save();
        // Outer dashed orbital ring
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.setLineDash([6, 12]);
        ctx.lineDashOffset = -time * 28 * c.dir;
        ctx.strokeStyle = isDark
          ? idx === 0
            ? 'rgba(52, 211, 153, 0.22)'
            : 'rgba(251, 191, 36, 0.18)'
          : idx === 0
          ? 'rgba(5, 150, 105, 0.18)'
          : 'rgba(217, 119, 6, 0.16)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.setLineDash([]);

        // Rotating inner hexagons
        drawHexagon(
          c.x,
          c.y,
          c.r * 0.72,
          time * 0.22 * c.dir,
          isDark ? 'rgba(52, 211, 153, 0.16)' : 'rgba(5, 150, 105, 0.14)',
          1.1
        );
        drawHexagon(
          c.x,
          c.y,
          c.r * 0.44,
          -time * 0.34 * c.dir,
          isDark ? 'rgba(252, 211, 77, 0.18)' : 'rgba(217, 119, 6, 0.15)',
          1.0
        );

        // Orbiting glowing beacon
        const bx = c.x + Math.cos(time * 0.65 * c.dir + idx) * c.r;
        const by = c.y + Math.sin(time * 0.65 * c.dir + idx) * c.r;
        const bGlow = ctx.createRadialGradient(bx, by, 0, bx, by, 14);
        bGlow.addColorStop(0, isDark ? 'rgba(252, 211, 77, 0.85)' : 'rgba(217, 119, 6, 0.65)');
        bGlow.addColorStop(1, 'rgba(252, 211, 77, 0)');
        ctx.fillStyle = bGlow;
        ctx.beginPath();
        ctx.arc(bx, by, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // --- B. Flowing Northern-Lights Aurora Silk Ribbons ---
      drawAuroraRibbon(
        height * 0.28,
        36,
        22,
        0.0028,
        0.0052,
        0.85,
        150,
        isDark
          ? [
              [0, 'rgba(16, 185, 129, 0.04)'],
              [0.35, 'rgba(52, 211, 153, 0.14)'],
              [0.7, 'rgba(20, 184, 166, 0.11)'],
              [1, 'rgba(245, 158, 11, 0.08)'],
            ]
          : [
              [0, 'rgba(16, 185, 129, 0.05)'],
              [0.35, 'rgba(16, 185, 129, 0.12)'],
              [0.7, 'rgba(20, 184, 166, 0.09)'],
              [1, 'rgba(245, 158, 11, 0.08)'],
            ]
      );

      drawAuroraRibbon(
        height * 0.46,
        44,
        24,
        0.0022,
        0.0046,
        -0.68,
        130,
        isDark
          ? [
              [0, 'rgba(245, 158, 11, 0.06)'],
              [0.45, 'rgba(251, 191, 36, 0.11)'],
              [0.8, 'rgba(16, 185, 129, 0.12)'],
              [1, 'rgba(16, 185, 129, 0.02)'],
            ]
          : [
              [0, 'rgba(245, 158, 11, 0.05)'],
              [0.45, 'rgba(245, 158, 11, 0.09)'],
              [0.8, 'rgba(5, 150, 105, 0.09)'],
              [1, 'rgba(5, 150, 105, 0.02)'],
            ]
      );

      // --- C. Perspective Topographic Horizon Grid (bottom area) ---
      const horizonY = height * 0.72;
      const gridRows = 9;
      const gridCols = 18;
      ctx.save();
      ctx.lineWidth = 1;

      // Horizontal curved wave lines
      for (let r = 0; r < gridRows; r++) {
        const t = r / (gridRows - 1);
        const yBase = horizonY + Math.pow(t, 1.55) * (height - horizonY + 10);
        const alpha = (isDark ? 0.08 : 0.06) + t * (isDark ? 0.24 : 0.16);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          const wave =
            Math.sin(x * 0.0065 + time * 1.1 + r * 0.45) * (6 + t * 14) +
            Math.cos(x * 0.003 - time * 0.7) * (4 + t * 6);
          const py = yBase + wave;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.strokeStyle =
          r % 3 === 0
            ? isDark
              ? `rgba(251, 191, 36, ${(alpha * 0.8).toFixed(3)})`
              : `rgba(217, 119, 6, ${(alpha * 0.7).toFixed(3)})`
            : isDark
            ? `rgba(52, 211, 153, ${alpha.toFixed(3)})`
            : `rgba(5, 150, 105, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }

      // Vertical perspective meridian rays
      const vanishX = width * 0.5;
      const vanishY = horizonY - 120;
      for (let c = -gridCols; c <= gridCols; c++) {
        const bottomX = vanishX + c * (width / 12);
        const topX = vanishX + c * (width / 44);
        const rayAlpha = isDark ? 0.12 : 0.08;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(bottomX, height + 20);
        ctx.strokeStyle = `rgba(16, 185, 129, ${rayAlpha})`;
        ctx.stroke();
      }
      ctx.restore();

      // --- D. Interactive Cloud Constellation Network ---
      const linkDist = Math.min(165, Math.max(115, width * 0.11));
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

        // Link nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const strength = 1 - d / linkDist;
            const useGold = n.kind === 'gold' || m.kind === 'gold';
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.lineWidth = 0.8 + strength * 0.8;
            ctx.strokeStyle = useGold
              ? isDark
                ? `rgba(252, 211, 77, ${(strength * 0.34).toFixed(3)})`
                : `rgba(217, 119, 6, ${(strength * 0.24).toFixed(3)})`
              : isDark
              ? `rgba(52, 211, 153, ${(strength * 0.36).toFixed(3)})`
              : `rgba(5, 150, 105, ${(strength * 0.25).toFixed(3)})`;
            ctx.stroke();
          }
        }

        // Link node to cursor
        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 190) {
            const strength = 1 - d / 190;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.lineWidth = 1.2 * strength + 0.4;
            ctx.strokeStyle = isDark
              ? `rgba(252, 211, 77, ${(strength * 0.65).toFixed(3)})`
              : `rgba(217, 119, 6, ${(strength * 0.48).toFixed(3)})`;
            ctx.stroke();
          }
        }

        // Draw glowing node dot
        const pulse = 0.85 + Math.sin(time * 2.4 + n.pulseOffset) * 0.25;
        const glowColor =
          n.kind === 'gold'
            ? isDark ? 'rgba(252, 211, 77,' : 'rgba(217, 119, 6,'
            : n.kind === 'teal'
            ? isDark ? 'rgba(45, 212, 191,' : 'rgba(13, 148, 136,'
            : isDark ? 'rgba(52, 211, 153,' : 'rgba(5, 150, 105,';

        const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5.2);
        halo.addColorStop(0, `${glowColor}${isDark ? '0.65' : '0.42'})`);
        halo.addColorStop(1, `${glowColor}0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(241, 250, 245, 0.92)' : `${glowColor}0.88)`;
        ctx.fill();
      }

      // --- E. Rising Bokeh Fireflies / Data Orbs ---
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
        const twinkle = 0.45 + Math.sin(time * 1.9 + orb.twinkle) * 0.35;
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r * 2.4);
        if (orb.isGold) {
          grad.addColorStop(0, isDark ? `rgba(253, 224, 71, ${(twinkle * 0.52).toFixed(3)})` : `rgba(245, 158, 11, ${(twinkle * 0.32).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        } else {
          grad.addColorStop(0, isDark ? `rgba(52, 211, 153, ${(twinkle * 0.48).toFixed(3)})` : `rgba(16, 185, 129, ${(twinkle * 0.28).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r * 2.4, 0, Math.PI * 2);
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
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = isDark
          ? `rgba(252, 211, 77, ${(rp.life * 0.55).toFixed(3)})`
          : `rgba(5, 150, 105, ${(rp.life * 0.45).toFixed(3)})`;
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
            ? 'bg-[radial-gradient(circle_at_15%_15%,rgba(16,185,129,0.16),transparent_42%),radial-gradient(circle_at_85%_18%,rgba(245,158,11,0.12),transparent_40%),radial-gradient(circle_at_50%_95%,rgba(20,184,166,0.18),transparent_45%)]'
            : 'bg-[radial-gradient(circle_at_12%_14%,rgba(16,185,129,0.14),transparent_44%),radial-gradient(circle_at_88%_16%,rgba(245,158,11,0.12),transparent_40%),radial-gradient(circle_at_52%_96%,rgba(20,184,166,0.14),transparent_46%)]'
        }`}
      />

      {/* Drifting Blurred Aurora Glows */}
      <div className={`aurora-glow aurora-glow-emerald ${isDark ? 'opacity-100' : 'opacity-45'}`} />
      <div className={`aurora-glow aurora-glow-gold ${isDark ? 'opacity-100' : 'opacity-40'}`} />
      <div className={`aurora-glow aurora-glow-teal ${isDark ? 'opacity-100' : 'opacity-38'}`} />

      {/* Crisp Subtle Dot Matrix Texture */}
      <div
        className={`absolute inset-0 ${isDark ? 'opacity-[0.22]' : 'opacity-[0.18]'}`}
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(110,231,183,0.45) 1px, transparent 1px)'
            : 'radial-gradient(rgba(5,150,105,0.35) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />

      {/* Live Canvas: Orbitals + Hexagons + Aurora Ribbons + Perspective Grid + Constellation Network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
