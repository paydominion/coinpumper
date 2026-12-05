import { useEffect, useState } from 'react';
import { ArrowRight, Flame, Zap } from 'lucide-react';
import { PUMP_COINS, EXTRA_TRENDING_COINS } from '../data/pumpfunData';
import { UTILITY_COIN } from '../config/utilityCoin';
import { HalftoneCurrentBg } from './HalftoneCurrentBg';

interface HeroProps {
  onOpenAccess: (source?: string) => void;
}

const RUNNER_STRIP = [
  ...PUMP_COINS.map((c) => ({
    name: c.name,
    logo: c.logo,
    gain: c.changeLabel,
    mc: c.marketCap,
  })),
  ...EXTRA_TRENDING_COINS.map((c) => ({
    name: c.name,
    logo: c.logo,
    gain: c.changeLabel,
    mc: c.marketCap,
  })),
];

const LEFT_PINGS = [
  {
    logo: './coins/jellykit.webp',
    title: 'Jellykit · Raid cleared',
    sub: '150/150 replies in 72s',
    badge: '+24,591%',
  },
  {
    logo: './coins/sie.jpg',
    title: 'SIE · X Wave live',
    sub: '18.4K views on CT replies',
    badge: '+5,326%',
  },
  {
    logo: './coins/burnie.jpg',
    title: 'Burnie · Hype AI',
    sub: '12 meme captions queued',
    badge: '$586K MC',
  },
];

const RIGHT_PINGS = [
  {
    logo: './coins/warren.webp',
    title: 'Warren · NEW ATH',
    sub: '95% curve trigger fired',
    badge: '+18,032%',
  },
  {
    logo: './coins/veil.jpg',
    title: 'Veilbound · Breakout',
    sub: '14 TG squads synced',
    badge: '+40.8%',
  },
  {
    logo: './coins/dcty.webp',
    title: 'DacityCoin · Raydium',
    sub: 'Graduated & trending',
    badge: '$1.61M MC',
  },
];

export function Hero({ onOpenAccess }: HeroProps) {
  const [pumping, setPumping] = useState(false);
  const [multiplier, setMultiplier] = useState(1.0);
  const [pingIdx, setPingIdx] = useState(0);

  // Rotate live FOMO edge pings smoothly
  useEffect(() => {
    const id = setInterval(() => {
      setPingIdx((i) => (i + 1) % LEFT_PINGS.length);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  // Live multiplier climbs while holding/clicking "Ignite a pump"
  useEffect(() => {
    if (!pumping) return;
    const id = setInterval(() => {
      setMultiplier((m) => Math.min(99.9, Number((m + 0.7 + m * 0.08).toFixed(1))));
    }, 60);
    return () => clearInterval(id);
  }, [pumping]);

  const startPump = () => setPumping(true);
  const stopPump = () => setPumping(false);

  const triggerQuickBurst = () => {
    setPumping(true);
    setTimeout(() => {
      setPumping(false);
    }, 1200);
  };

  const leftPing = LEFT_PINGS[pingIdx];
  const rightPing = RIGHT_PINGS[pingIdx];

  return (
    <section className="relative w-full overflow-hidden border-b border-ink/[0.08]">
      {/* Bespoke Interactive 2D Halftone Liquidity Current Background */}
      <HalftoneCurrentBg boosted={pumping} />

      {/* Framed vertical rails matching tinyfish.ai */}
      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center justify-center px-4 pb-14 pt-14 text-center sm:border-x sm:border-ink/[0.08] sm:px-12 sm:pb-24 sm:pt-24 lg:min-h-[610px] lg:py-24">
        {/* Left floating live FOMO ping (desktop xl) */}
        <div
          key={`l-${leftPing.title}`}
          className="animate-float-slow animate-fade-in pointer-events-none absolute left-8 top-24 hidden w-[235px] rounded-xl border border-ink/[0.12] bg-card/90 p-3 text-left backdrop-blur-md xl:block"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img
                src={leftPing.logo}
                alt={leftPing.title}
                className="size-6 rounded-full border border-ink/15 object-cover"
              />
              <span className="truncate text-[12px] font-semibold text-ink">
                {leftPing.title}
              </span>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px]">
            <span className="text-ink/55">{leftPing.sub}</span>
            <span className="font-semibold text-gain">{leftPing.badge}</span>
          </div>
        </div>

        {/* Right floating live FOMO ping (desktop xl) */}
        <div
          key={`r-${rightPing.title}`}
          className="animate-float-delayed animate-fade-in pointer-events-none absolute bottom-24 right-8 hidden w-[235px] rounded-xl border border-ink/[0.12] bg-card/90 p-3 text-left backdrop-blur-md xl:block"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img
                src={rightPing.logo}
                alt={rightPing.title}
                className="size-6 rounded-full border border-ink/15 object-cover"
              />
              <span className="truncate text-[12px] font-semibold text-ink">
                {rightPing.title}
              </span>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px]">
            <span className="text-ink/55">{rightPing.sub}</span>
            <span className="font-semibold text-gain">{rightPing.badge}</span>
          </div>
        </div>

        {/* Clean FOMO Live Counter Strip */}
        <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-ink/[0.12] bg-card/85 px-3 py-1.5 backdrop-blur-sm sm:mb-7 sm:gap-2.5 sm:px-3.5">
          <span className="relative flex size-2 shrink-0">
            <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-gain" />
            <span className="relative inline-flex size-2 rounded-full bg-gain" />
          </span>
          <span className="truncate font-mono-tech text-[10px] uppercase tracking-[0.09em] text-ink/80 sm:text-[11px] sm:tracking-[0.14em]">
            {pumping
              ? `IGNITION ACTIVE · ${multiplier.toFixed(1)}× MOMENTUM`
              : '100% FREE GROWTH ENGINE FOR PUMP.FUN'}
          </span>
        </div>

        {/* Oversized Editorial Headline with Bespoke SVG Trajectory Stroke */}
        <h1 className="font-title-hero relative max-w-[860px] text-[40px] leading-[0.98] text-ink sm:text-[68px] lg:text-[90px]">
          <span className="block">Pump your coin</span>
          <span className="relative inline-block">
            to a{' '}
            <span className="relative inline-block text-pump-text">
              new ATH.
              <svg
                viewBox="0 0 320 18"
                fill="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 w-full sm:-bottom-3"
                aria-hidden="true"
              >
                <path
                  d="M 4 14 Q 95 4, 185 8 T 316 3"
                  stroke="#3B82F6"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 296 1 L 316 3 L 304 14"
                  stroke="#34D399"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        </h1>

        <p className="mt-6 max-w-[540px] text-[15.5px] leading-[1.6] text-ink/65 sm:mt-7 sm:text-[18.5px]">
          Auto group raiding, X engagers, and Hype AI on one platform—flood your
          chart with buyers and break past the bonding curve.
        </p>

        {/* Primary CTA + Visceral Interactive "Hold to Pump" Button */}
        <div className="mt-8 flex w-full max-w-[400px] flex-col items-center justify-center gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row">
          <button
            type="button"
            onClick={() => onOpenAccess('Hero CTA')}
            className="group inline-flex h-12 w-full cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full bg-pump-btn px-7 text-[14.5px] font-semibold text-pump-ink transition-all hover:bg-pump-hover active:scale-[0.98] sm:w-auto"
          >
            Start pumping
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onPointerDown={startPump}
            onPointerUp={stopPump}
            onPointerLeave={stopPump}
            onPointerCancel={stopPump}
            onContextMenu={(e) => e.preventDefault()}
            onClick={triggerQuickBurst}
            className={`inline-flex h-12 w-full cursor-pointer touch-manipulation select-none items-center justify-center gap-2 rounded-full border px-6 font-mono-tech text-[12.5px] font-medium transition-all active:scale-[0.97] sm:w-auto ${
              pumping
                ? 'border-pump bg-pump/18 text-pump-text'
                : 'border-ink/[0.16] bg-card/85 text-ink/85 backdrop-blur-sm hover:border-pump/60 hover:text-pump-text'
            }`}
          >
            {pumping ? (
              <Flame className="size-4 text-gain" />
            ) : (
              <Zap className="size-3.5 text-pump-text" />
            )}
            {pumping
              ? `PUMPING ${multiplier.toFixed(1)}×`
              : multiplier > 1
                ? `Hold to pump (${multiplier.toFixed(1)}×)`
                : 'Hold to test pump'}
          </button>
        </div>

        {/* Compact live FOMO card on mobile/tablet where floating flank cards hide */}
        <div
          key={`m-${leftPing.title}`}
          className="animate-fade-in mt-7 flex w-full max-w-[360px] items-center justify-between gap-3 rounded-xl border border-ink/[0.12] bg-card/85 px-3.5 py-2.5 text-left backdrop-blur-sm xl:hidden"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={leftPing.logo}
              alt={leftPing.title}
              className="size-7 shrink-0 rounded-full border border-ink/15 object-cover"
            />
            <div className="min-w-0">
              <div className="truncate text-[12px] font-semibold text-ink">
                {leftPing.title}
              </div>
              <div className="truncate font-mono-tech text-[10.5px] text-ink/55">
                {leftPing.sub}
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-gain/12 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-gain">
            {leftPing.badge}
          </span>
        </div>

        {/* Quiet compatibility line + Official Utility Coin anchor */}
        <div className="mt-8 flex flex-col items-center gap-3.5 sm:mt-10">
          <a
            href="#token"
            className="group inline-flex max-w-full items-center gap-2.5 rounded-full border border-amber/30 bg-card/90 py-1.5 pl-1.5 pr-3.5 text-left backdrop-blur-sm transition-colors hover:border-amber/60 hover:bg-card"
          >
            <img
              src={UTILITY_COIN.logo}
              alt={`${UTILITY_COIN.name} (${UTILITY_COIN.ticker})`}
              className="size-6 shrink-0 rounded-full border border-amber/60 object-cover"
            />
            <span className="truncate font-mono-tech text-[11px] text-ink/85 sm:text-[11.5px]">
              Utility Coin:{' '}
              <strong className="font-semibold text-amber">
                {UTILITY_COIN.name} ({UTILITY_COIN.ticker})
              </strong>
              <span className="hidden text-ink/50 sm:inline">
                {' '}
                · Live chart &amp; info
              </span>
            </span>
            <ArrowRight className="size-3.5 shrink-0 text-amber transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>

          <p className="font-mono-tech text-[11px] leading-relaxed tracking-[0.04em] text-ink/45 sm:text-[11.5px] sm:tracking-[0.06em]">
            Works with pump.fun · Raydium · Telegram · X · Discord · 100% free
          </p>
        </div>
      </div>

      {/* Single kinetic marquee of real pump.fun runners (ONLY coin strip on the page) */}
      <div className="overflow-hidden border-t border-ink/[0.08] bg-panel py-3.5">
        <div className="animate-ticker flex items-center gap-8">
          {[...RUNNER_STRIP, ...RUNNER_STRIP].map((coin, idx) => (
            <div
              key={`${coin.name}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 text-[13px]"
            >
              <img
                src={coin.logo}
                alt={coin.name}
                className="size-5 rounded-full border border-ink/15 object-cover"
              />
              <span className="font-semibold text-ink/90">{coin.name}</span>
              <span className="font-mono-tech text-[11.5px] text-ink/45">
                {coin.mc}
              </span>
              <span className="rounded-full bg-gain/12 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-gain">
                {coin.gain}
              </span>
              <span className="ml-3 text-ink/15">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
