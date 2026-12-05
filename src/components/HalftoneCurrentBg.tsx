import { useEffect, useRef } from 'react';

interface HalftoneCurrentBgProps {
  boosted?: boolean;
}

/**
 * Interactive 2D Canvas halftone current tuned for Midnight Navy Trust:
 * crisp ice-blue & royal-cobalt wave dots + subtle emerald upward momentum streaks
 * that respond smoothly to cursor movement and accelerate on pump bursts.
 */
export function HalftoneCurrentBg({ boosted = false }: HalftoneCurrentBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boostRef = useRef(boosted);

  useEffect(() => {
    boostRef.current = boosted;
  }, [boosted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pointer = { x: -9999, y: -9999, active: false };
    let w = 0;
    let h = 0;

    interface Streak {
      x: number;
      y: number;
      speed: number;
      len: number;
      emerald: boolean;
      alpha: number;
    }

    const streaks: Streak[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      streaks.length = 0;
      const count = Math.min(48, Math.max(22, Math.floor(w / 26)));
      for (let i = 0; i < count; i++) {
        streaks.push({
          x: Math.random() * w,
          y: Math.random() * h,
          speed: 0.4 + Math.random() * 0.95,
          len: 12 + Math.random() * 26,
          emerald: Math.random() < 0.28,
          alpha: 0.16 + Math.random() * 0.26,
        });
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    let time = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = () => {
      if (!reduceMotion) {
        rafId = requestAnimationFrame(render);
      }
      time += boostRef.current ? 0.05 : 0.016;

      ctx.clearRect(0, 0, w, h);

      const spacing = 22;
      const cols = Math.ceil(w / spacing);
      const rows = Math.ceil(h / spacing);

      for (let r = 0; r <= rows; r++) {
        const py = r * spacing;
        for (let c = 0; c <= cols; c++) {
          const px = c * spacing;

          const nx = (px - w * 0.5) / (w * 0.5);
          const ny = (py - h * 0.45) / (h * 0.55);
          const centerDist = Math.sqrt(nx * nx * 0.9 + ny * ny);
          const edgeMask = Math.min(1, Math.max(0.18, (centerDist - 0.18) * 1.15));

          const wave =
            Math.sin(c * 0.24 - time * 1.3 + r * 0.16) *
            Math.cos(r * 0.18 + time * 0.85);

          let radius = 0.85 + Math.max(0, wave) * 1.1;
          let color = `rgba(191, 219, 254, ${(0.07 + Math.max(0, wave) * 0.08) * edgeMask})`;

          if (wave > 0.42) {
            color = `rgba(59, 130, 246, ${(0.18 + wave * 0.28) * edgeMask})`;
            radius = 1.15 + wave * 1.05;
          }

          if (pointer.active) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 19000) {
              const force = 1 - Math.sqrt(d2) / 138;
              radius += force * 1.8;
              color = `rgba(96, 165, 250, ${0.26 + force * 0.52})`;
            }
          }

          ctx.fillStyle = color;
          ctx.fillRect(px - radius * 0.5, py - radius * 0.5, radius * 1.4, radius * 1.4);
        }
      }

      const speedMult = boostRef.current ? 4.2 : 1;
      for (const s of streaks) {
        s.y -= s.speed * speedMult;
        if (s.y + s.len < 0) {
          s.y = h + Math.random() * 40;
          s.x = Math.random() * w;
        }

        const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.len);
        const rgb = s.emerald ? '52, 211, 153' : '96, 165, 250';
        const alpha = boostRef.current ? Math.min(0.85, s.alpha * 2.1) : s.alpha;
        grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(s.x, s.y, 1.8, s.len * (boostRef.current ? 1.65 : 1));
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
