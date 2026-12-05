import { useEffect, useState } from 'react';
import { BrandMark } from './Navbar';

interface IgnitionLoaderProps {
  visible: boolean;
  onComplete: () => void;
}

const STAGES = [
  'SYNCING TG RAID SQUADS',
  'ARMING X ENGAGERS',
  'LOADING HYPE AI COPY',
  'TARGET LOCKED · NEW ATH',
];

export function IgnitionLoader({ visible, onComplete }: IgnitionLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setProgress(0);
    setExiting(false);

    const start = performance.now();
    const duration = 1250; // Crisp, snappy ~1.25s ignition

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Fast ease-out curve that hits 100% cleanly
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 360);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, onComplete]);

  if (!visible) return null;

  const stageIdx = Math.min(
    STAGES.length - 1,
    Math.floor((progress / 100) * STAGES.length)
  );

  // 24 precision halftone ignition segments
  const totalBlocks = 24;
  const filledBlocks = Math.round((progress / 100) * totalBlocks);

  return (
    <div
      className={`fixed inset-0 z-[100] flex h-[100dvh] flex-col items-center justify-center bg-canvas transition-all duration-350 ease-out ${
        exiting ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
      aria-label="Loading CoinPumper"
    >
      {/* Subtle blueprint + halftone backdrop */}
      <div
        aria-hidden="true"
        className="bg-halftone pointer-events-none absolute inset-0 opacity-50"
        style={{
          maskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 65%)',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 50%, black 10%, transparent 65%)',
        }}
      />

      <div className="relative w-full max-w-[440px] px-6">
        {/* Top brand row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-7" />
            <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-ink">
              coinpumper
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setExiting(true);
              setTimeout(onComplete, 200);
            }}
            className="cursor-pointer font-mono-tech text-[11px] uppercase tracking-[0.14em] text-ink/40 hover:text-ink"
          >
            Skip
          </button>
        </div>

        {/* Custom kinetic bonding-curve SVG sweep */}
        <div className="mt-8 rounded-xl border border-ink/[0.1] bg-panel p-5">
          <div className="flex items-end justify-between">
            <div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-ink/45">
                Bonding Curve Ignition
              </div>
              <div className="mt-1 font-mono-tech text-[12px] font-medium text-pump-text">
                {STAGES[stageIdx]}
              </div>
            </div>
            <div className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-ink">
              {String(progress).padStart(2, '0')}
              <span className="text-[22px] text-pump-text">%</span>
            </div>
          </div>

          {/* Animated upward sparkline drawing across as % climbs */}
          <svg viewBox="0 0 360 64" className="mt-4 h-14 w-full" aria-hidden="true">
            <path
              d="M 4 56 L 56 50 L 104 52 L 154 38 L 208 32 L 266 18 L 316 14 L 354 6"
              fill="none"
              stroke="rgba(191,219,254,0.12)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 4 56 L 56 50 L 104 52 L 154 38 L 208 32 L 266 18 L 316 14 L 354 6"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.6"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 - progress}
            />
          </svg>

          {/* 24-block mechanical LED meter */}
          <div className="mt-3 grid grid-cols-24 gap-[3px] sm:gap-1">
            {Array.from({ length: totalBlocks }).map((_, i) => {
              const active = i < filledBlocks;
              const isHot = i >= totalBlocks - 4;
              return (
                <span
                  key={i}
                  className={`h-2.5 rounded-[1.5px] transition-colors duration-100 ${
                    active
                      ? isHot
                        ? 'bg-gain'
                        : 'bg-pump'
                      : 'bg-well'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
