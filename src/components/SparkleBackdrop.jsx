import React, { useEffect, useRef } from 'react';

const DARK_PALETTE = [
  'rgba(251, 113, 133, ', // rose-400
  'rgba(192, 132, 252, ', // purple-400
  'rgba(94, 234, 212, ',  // teal-300 (mint)
  'rgba(253, 186, 116, ', // orange-300 (peach-gold)
  'rgba(254, 240, 138, ', // yellow-200 (sparkle gold)
  'rgba(255, 255, 255, ', // crisp diamond white
];

const LIGHT_PALETTE = [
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

    const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
    const count = Math.min(82, Math.max(46, Math.floor((width * height) / 18000)));

    // Ambient particles: mix of rotating sprinkle pills, twinkling stars & bokeh dots
    const particles = Array.from({ length: count }, (_, idx) => {
      const kind = idx % 4 === 0 ? 'star' : idx % 3 === 0 ? 'sprinkle' : 'dot';
      return {
        kind,
        x: Math.random() * width,
        y: Math.random() * height,
        r: kind === 'star' ? 3.2 + Math.random() * 3.4 : kind === 'sprinkle' ? 6 + Math.random() * 6 : 1.1 + Math.random() * 2.2,
        thick: 1.8 + Math.random() * 1.4,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.018,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.14 - Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.018 + Math.random() * 0.028,
        baseAlpha: isDark
          ? kind === 'star' ? 0.65 + Math.random() * 0.3 : kind === 'sprinkle' ? 0.28 + Math.random() * 0.28 : 0.24 + Math.random() * 0.42
          : kind === 'star' ? 0.42 + Math.random() * 0.28 : kind === 'sprinkle' ? 0.24 + Math.random() * 0.22 : 0.18 + Math.random() * 0.25,
        colorPrefix: palette[idx % palette.length],
      };
    });

    // Shooting stars
    const shootingStars = [];
    let shootCooldown = 140;

    // Interactive cursor sparkle trail
    const trail = [];
    let lastMouseTs = 0;

    const onMouseMove = (e) => {
      if (prefersReduced) return;
      const now = performance.now();
      if (now - lastMouseTs < 40) return;
      lastMouseTs = now;
      if (trail.length > 26) trail.shift();
      trail.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        r: 2.2 + Math.random() * 2.6,
        life: 1,
        vy: -0.35 - Math.random() * 0.35,
        colorPrefix: palette[Math.floor(Math.random() * palette.length)],
      });
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Ambient sprinkles, stars & bokeh dots
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spin;
          p.phase += p.twinkleSpeed;
          if (p.y < -18) {
            p.y = height + 18;
            p.x = Math.random() * width;
          }
          if (p.x < -18) p.x = width + 18;
          if (p.x > width + 18) p.x = -18;
        }

        const twinkle = 0.5 + 0.5 * Math.sin(p.phase);
        const alpha = Math.max(0.05, Math.min(1, p.baseAlpha * (0.55 + 0.55 * twinkle)));

        if (p.kind === 'star') {
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
          glow.addColorStop(0, `${p.colorPrefix}${(alpha * 0.5).toFixed(3)})`);
          glow.addColorStop(1, `${p.colorPrefix}0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
          ctx.fill();
          drawDiamondStar(ctx, p.x, p.y, p.r, `${p.colorPrefix}${alpha.toFixed(3)})`);
        } else if (p.kind === 'sprinkle') {
          drawSprinklePill(ctx, p.x, p.y, p.r, p.thick, p.angle, `${p.colorPrefix}${alpha.toFixed(3)})`);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `${p.colorPrefix}${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 2. Smooth diagonal shooting stars
      if (!prefersReduced) {
        shootCooldown -= 1;
        if (shootCooldown <= 0 && shootingStars.length < 2) {
          shootingStars.push({
            x: Math.random() * width * 0.65,
            y: Math.random() * height * 0.35,
            len: 95 + Math.random() * 85,
            speed: 8 + Math.random() * 4.5,
            alpha: isDark ? 0.85 : 0.45,
            colorPrefix: palette[Math.floor(Math.random() * palette.length)],
          });
          shootCooldown = 190 + Math.random() * 210;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const s = shootingStars[i];
          const tx = s.x - s.len;
          const ty = s.y - s.len * 0.52;
          const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
          grad.addColorStop(0, `${s.colorPrefix}${s.alpha.toFixed(3)})`);
          grad.addColorStop(1, `${s.colorPrefix}0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          drawDiamondStar(ctx, s.x, s.y, 4.2, `${s.colorPrefix}${s.alpha.toFixed(3)})`);

          s.x += s.speed;
          s.y += s.speed * 0.52;
          s.alpha -= 0.013;
          if (s.alpha <= 0 || s.x > width + 180 || s.y > height + 180) {
            shootingStars.splice(i, 1);
          }
        }
      }

      // 3. Interactive cursor stardust trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.y += t.vy;
        t.life -= 0.032;
        if (t.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        drawDiamondStar(ctx, t.x, t.y, t.r * t.life, `${t.colorPrefix}${(t.life * (isDark ? 0.85 : 0.55)).toFixed(3)})`);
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
      {/* Animated Prism Aurora Ribbons */}
      <div className={`prism-orb prism-orb-rose ${isDark ? 'opacity-100' : 'opacity-65'}`} />
      <div className={`prism-orb prism-orb-lavender ${isDark ? 'opacity-100' : 'opacity-60'}`} />
      <div className={`prism-orb prism-orb-mint ${isDark ? 'opacity-100' : 'opacity-55'}`} />
      <div className={`prism-orb prism-orb-peach ${isDark ? 'opacity-90' : 'opacity-50'}`} />

      {/* Micro starlight dot overlay */}
      <div className="sparkle-grid absolute inset-0" />

      {/* Interactive Confetti Sprinkles + Shooting Stars + Cursor Shimmer Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
