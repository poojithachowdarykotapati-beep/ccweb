import React, { useEffect, useRef } from 'react';

const DARK_COLORS = [
  'rgba(255, 255, 255, ', // crisp snow white
  'rgba(253, 164, 175, ', // rose-300
  'rgba(216, 180, 254, ', // purple-300
  'rgba(94, 234, 212, ',  // teal-300 (mint)
  'rgba(253, 224, 71, ',  // gold shimmer
  'rgba(253, 186, 116, ', // peach-300
];

const LIGHT_COLORS = [
  'rgba(255, 255, 255, ', // pearl snow
  'rgba(244, 63, 94, ',   // rose-500
  'rgba(168, 85, 247, ',  // purple-500
  'rgba(20, 184, 166, ',  // teal-500
  'rgba(245, 158, 11, ',  // amber-500
  'rgba(236, 72, 153, ',  // pink-500
];

function drawDiamondStar(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.28;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawSnowCrystal(ctx, x, y, r, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(0.8, r * 0.16);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const ex = Math.cos(a) * r;
    const ey = Math.sin(a) * r;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // tiny crystalline branch
    const bx = Math.cos(a) * r * 0.62;
    const by = Math.sin(a) * r * 0.62;
    const br = r * 0.28;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a + 0.65) * br, by + Math.sin(a + 0.65) * br);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - 0.65) * br, by + Math.sin(a - 0.65) * br);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSprinklePill(ctx, x, y, len, thick, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  const r = thick / 2;
  ctx.moveTo(-len / 2 + r, -r);
  ctx.lineTo(len / 2 - r, -r);
  ctx.arc(len / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(-len / 2 + r, r);
  ctx.arc(-len / 2 + r, 0, r, Math.PI / 2, -Math.PI / 2);
  ctx.closePath();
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
    const total = Math.min(165, Math.max(95, Math.floor((width * height) / 8500)));

    // 3-layer parallax falling snowfall + crystal stars + rotating sprinkles
    const flakes = Array.from({ length: total }, (_, idx) => {
      const layer = idx % 10 < 5 ? 0 : idx % 10 < 8 ? 1 : 2; // 0 far bokeh, 1 mid star/snow, 2 near crystal/sprinkle
      const kind =
        layer === 0
          ? 'snow'
          : layer === 1
          ? idx % 2 === 0
            ? 'star'
            : 'snow'
          : idx % 3 === 0
          ? 'crystal'
          : idx % 3 === 1
          ? 'sprinkle'
          : 'star';

      const size =
        layer === 0
          ? 1.1 + Math.random() * 1.9
          : layer === 1
          ? kind === 'star'
            ? 3.0 + Math.random() * 3.0
            : 2.0 + Math.random() * 2.2
          : kind === 'crystal'
          ? 5.0 + Math.random() * 4.5
          : kind === 'sprinkle'
          ? 6.5 + Math.random() * 6.0
          : 4.0 + Math.random() * 3.6;

      return {
        layer,
        kind,
        x: Math.random() * width,
        y: Math.random() * height,
        r: size,
        thick: 1.9 + Math.random() * 1.4,
        speedY:
          layer === 0
            ? 0.35 + Math.random() * 0.4
            : layer === 1
            ? 0.72 + Math.random() * 0.55
            : 1.05 + Math.random() * 0.75,
        swayAmp: 0.25 + layer * 0.22 + Math.random() * 0.3,
        swaySpeed: 0.008 + Math.random() * 0.015,
        swayPhase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * (kind === 'sprinkle' ? 0.032 : 0.015),
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.02 + Math.random() * 0.035,
        baseAlpha: isDark
          ? layer === 0
            ? 0.22 + Math.random() * 0.28
            : layer === 1
            ? 0.42 + Math.random() * 0.36
            : 0.52 + Math.random() * 0.38
          : layer === 0
          ? 0.2 + Math.random() * 0.2
          : layer === 1
          ? 0.32 + Math.random() * 0.25
          : 0.38 + Math.random() * 0.28,
        // Keep ~40% crisp snow white for that luxurious snowfall vibe!
        colorPrefix:
          idx % 5 === 0 || idx % 5 === 2 ? palette[0] : palette[idx % palette.length],
      };
    });

    // Shooting stars
    const shootingStars = [];
    let shootTimer = 95;

    // Interactive cursor sparkle shower
    const trail = [];
    let lastMouse = 0;

    const onMouseMove = (e) => {
      if (prefersReduced) return;
      const now = performance.now();
      if (now - lastMouse < 28) return;
      lastMouse = now;
      for (let k = 0; k < 2; k++) {
        if (trail.length > 44) trail.shift();
        trail.push({
          x: e.clientX + (Math.random() - 0.5) * 18,
          y: e.clientY + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.9,
          vy: 0.55 + Math.random() * 0.95,
          r: 2.2 + Math.random() * 3.0,
          life: 1,
          isStar: Math.random() > 0.35,
          colorPrefix: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Multi-layer falling snow-sparkles & rotating sprinkles
      for (const f of flakes) {
        if (!prefersReduced) {
          f.swayPhase += f.swaySpeed;
          f.twinklePhase += f.twinkleSpeed;
          f.y += f.speedY;
          f.x += Math.sin(f.swayPhase) * f.swayAmp + 0.14; // gentle diagonal breeze
          f.rot += f.spin;

          if (f.y > height + 22) {
            f.y = -22;
            f.x = Math.random() * width;
          }
          if (f.x > width + 22) f.x = -22;
          if (f.x < -22) f.x = width + 22;
        }

        const twinkle = 0.62 + 0.38 * Math.sin(f.twinklePhase);
        const alpha = Math.max(0.08, Math.min(1, f.baseAlpha * twinkle));

        if (f.kind === 'crystal') {
          const glow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
          glow.addColorStop(0, `${f.colorPrefix}${(alpha * 0.42).toFixed(3)})`);
          glow.addColorStop(1, `${f.colorPrefix}0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
          ctx.fill();
          drawSnowCrystal(ctx, f.x, f.y, f.r, f.rot, `${f.colorPrefix}${alpha.toFixed(3)})`);
        } else if (f.kind === 'star') {
          const glow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.9);
          glow.addColorStop(0, `${f.colorPrefix}${(alpha * 0.5).toFixed(3)})`);
          glow.addColorStop(1, `${f.colorPrefix}0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 2.9, 0, Math.PI * 2);
          ctx.fill();
          drawDiamondStar(ctx, f.x, f.y, f.r, `${f.colorPrefix}${alpha.toFixed(3)})`);
        } else if (f.kind === 'sprinkle') {
          drawSprinklePill(ctx, f.x, f.y, f.r, f.thick, f.rot, `${f.colorPrefix}${alpha.toFixed(3)})`);
        } else {
          // soft glowing snowfall circle
          if (f.layer >= 1) {
            const glow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.4);
            glow.addColorStop(0, `${f.colorPrefix}${(alpha * 0.95).toFixed(3)})`);
            glow.addColorStop(1, `${f.colorPrefix}0)`);
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 2.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `${f.colorPrefix}${alpha.toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      // 2. Smooth diagonal shooting stars
      if (!prefersReduced) {
        shootTimer -= 1;
        if (shootTimer <= 0 && shootingStars.length < 3) {
          shootingStars.push({
            x: Math.random() * width * 0.72,
            y: -15 + Math.random() * height * 0.35,
            len: 105 + Math.random() * 95,
            speed: 8.5 + Math.random() * 5,
            alpha: isDark ? 0.9 : 0.55,
            colorPrefix: palette[Math.floor(Math.random() * palette.length)],
          });
          shootTimer = 110 + Math.random() * 140;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const s = shootingStars[i];
          const tx = s.x - s.len;
          const ty = s.y - s.len * 0.48;
          const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
          grad.addColorStop(0, `${s.colorPrefix}${s.alpha.toFixed(3)})`);
          grad.addColorStop(1, `${s.colorPrefix}0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          drawDiamondStar(ctx, s.x, s.y, 4.8, `${s.colorPrefix}${s.alpha.toFixed(3)})`);

          s.x += s.speed;
          s.y += s.speed * 0.48;
          s.alpha -= 0.011;
          if (s.alpha <= 0 || s.x > width + 200 || s.y > height + 200) {
            shootingStars.splice(i, 1);
          }
        }
      }

      // 3. Interactive falling cursor sparkle trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.x += t.vx;
        t.y += t.vy;
        t.life -= 0.025;
        if (t.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const a = t.life * (isDark ? 0.9 : 0.6);
        if (t.isStar) {
          drawDiamondStar(ctx, t.x, t.y, t.r * t.life, `${t.colorPrefix}${a.toFixed(3)})`);
        } else {
          ctx.beginPath();
          ctx.arc(t.x, t.y, Math.max(0.6, t.r * 0.65 * t.life), 0, Math.PI * 2);
          ctx.fillStyle = `${t.colorPrefix}${a.toFixed(3)})`;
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
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div className="no-print fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Animated Prism Aurora Glow Orbs */}
      <div className={`prism-orb prism-orb-rose ${isDark ? 'opacity-100' : 'opacity-65'}`} />
      <div className={`prism-orb prism-orb-lavender ${isDark ? 'opacity-100' : 'opacity-60'}`} />
      <div className={`prism-orb prism-orb-mint ${isDark ? 'opacity-100' : 'opacity-55'}`} />
      <div className={`prism-orb prism-orb-peach ${isDark ? 'opacity-95' : 'opacity-55'}`} />

      {/* Undulating Silk Aurora Wave Curtain */}
      <div className={`aurora-wave-ribbon ${isDark ? 'opacity-45' : 'opacity-30'}`} />

      {/* Micro starlight dot overlay */}
      <div className="sparkle-grid absolute inset-0" />

      {/* Multi-Layer Falling Snow Crystals, Stars, Rotating Sprinkles & Shooting Stars */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
