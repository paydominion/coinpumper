import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { PUMP_COMMENTS } from '../data/pumpfunData';

const HYPE_PACKS = [
  {
    tab: 'X Thread',
    coin: '$Jellykit',
    logo: './coins/jellykit.webp',
    caption: 'FADED AT $4K. CHASING AT $745K.',
    copy: 'Everyone laughed at $Jellykit at $4.6K MC. Dev claimed fees, dropped CA, and 12 Telegram raid squads locked chat. 4,500+ holders and pushing for a new ATH.',
  },
  {
    tab: 'Raid Script',
    coin: '$SIE',
    logo: './coins/sie.jpg',
    caption: '15 GREEN CANDLES. CHAT LOCKED.',
    copy: 'RAID ACTIVE — Flood the pinned X thread right now. Drop $SIE + chart screenshot, quote with lore, zero spam links. Chat unlocks at 150 verified hits.',
  },
  {
    tab: 'Meme Copy',
    coin: '$BURNIE',
    logo: './coins/burnie.jpg',
    caption: 'I AM ONCE AGAIN ASKING YOU TO SEND IT.',
    copy: 'POV: You jeeted your $BURNIE bag at 45% bonding curve right before Auto Raids + X Engagers carried the chart straight onto Raydium.',
  },
];

const SQUAD_NODES = [
  { name: 'TG Alpha', x: 64, y: 26 },
  { name: 'Trenches', x: 296, y: 26 },
  { name: 'Sol Cult', x: 42, y: 84 },
  { name: 'Raid HQ', x: 318, y: 84 },
  { name: 'Degen Hub', x: 68, y: 140 },
  { name: 'Discord', x: 292, y: 140 },
];

export function ToolsSection() {
  const [raidCount, setRaidCount] = useState(114);
  const [activeSquad, setActiveSquad] = useState(0);
  const [views, setViews] = useState(14820);
  const [hypeIdx, setHypeIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(999);
  const [curveIdx, setCurveIdx] = useState(2);

  useEffect(() => {
    const raidTimer = setInterval(() => {
      setRaidCount((n) => (n >= 150 ? 102 : n + 6));
      setActiveSquad((s) => (s + 1) % SQUAD_NODES.length);
    }, 1100);

    const viewsTimer = setInterval(() => {
      setViews((v) => (v > 48000 ? 14820 : v + 640));
    }, 900);

    const curveTimer = setInterval(() => {
      setCurveIdx((i) => (i + 1) % 3);
    }, 2400);

    return () => {
      clearInterval(raidTimer);
      clearInterval(viewsTimer);
      clearInterval(curveTimer);
    };
  }, []);

  const currentHype = HYPE_PACKS[hypeIdx];
  useEffect(() => {
    if (typedLen >= currentHype.copy.length) return;
    const t = setTimeout(() => {
      setTypedLen((n) => Math.min(currentHype.copy.length, n + 4));
    }, 18);
    return () => clearTimeout(t);
  }, [typedLen, currentHype.copy.length]);

  const selectHypeTab = (idx: number) => {
    setHypeIdx(idx);
    setTypedLen(0);
  };

  return (
    <section id="tools" className="w-full border-b border-ink/[0.08]">
      <div className="mx-auto max-w-[1200px] sm:border-x sm:border-ink/[0.08]">
        {/* Section Header — exact TinyFish rhythm */}
        <div className="flex flex-col justify-between gap-4 border-b border-ink/[0.08] px-4 py-12 sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:py-16">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-pump-text">
              Core Tools
            </span>
            <h2 className="font-title mt-2.5 text-[32px] text-ink sm:text-[50px]">
              What CoinPumper can do.
            </h2>
          </div>
          <p className="max-w-[370px] pb-1 text-[15px] leading-[1.6] text-ink/55 sm:text-[16px]">
            Four reliable growth tools creators run together to build real
            momentum and push pump.fun coins to new ATHs.
          </p>
        </div>

        {/* 2x2 Architectural Grid with Custom 2D Animated Graphics */}
        <div className="grid grid-cols-1 gap-px bg-ink/[0.08] lg:grid-cols-2">
          {/* CARD 1: Auto Group Raiding — Bespoke 2D Swarm Broadcast Graphic */}
          <div className="flex flex-col justify-between bg-canvas p-5 sm:p-11">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] text-ink/45">
                  01 / AUTO GROUP RAIDING
                </span>
                <span className="rounded-full bg-pump/12 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-pump-text">
                  {raidCount >= 150 ? 'CHAT UNLOCKED' : '12 SQUADS LOCKED'}
                </span>
              </div>
              <h3 className="font-title-card mt-3 text-[23px] text-ink sm:text-[26px]">
                Auto group raiding
              </h3>
              <p className="mt-2 max-w-[430px] text-[14.5px] leading-[1.58] text-ink/60 sm:text-[15.5px]">
                Broadcast one target tweet across 20+ Telegram &amp; Discord
                groups, lock chat until replies hit the goal, and reward top
                raiders automatically.
              </p>
            </div>

            <div className="bg-halftone mt-7 overflow-hidden rounded-xl border border-ink/[0.1] bg-panel p-3 sm:mt-8 sm:p-4">
              <div className="rounded-lg border border-ink/[0.08] bg-card p-3.5 sm:p-4">
                <svg
                  viewBox="0 0 360 166"
                  className="h-[155px] w-full"
                  role="img"
                  aria-label="Animated Telegram and Discord raid swarm network"
                >
                  {SQUAD_NODES.map((node, idx) => {
                    const isHot = idx === activeSquad || idx === (activeSquad + 2) % 6;
                    return (
                      <g key={node.name}>
                        <line
                          x1="180"
                          y1="83"
                          x2={node.x}
                          y2={node.y}
                          stroke={isHot ? '#3B82F6' : 'rgba(191,219,254,0.14)'}
                          strokeWidth={isHot ? '1.8' : '1'}
                          strokeDasharray="5 5"
                          className={isHot ? 'animate-dash-flow' : ''}
                        />
                        <rect
                          x={node.x - 36}
                          y={node.y - 12}
                          width="72"
                          height="24"
                          rx="12"
                          fill={isHot ? '#16284C' : '#0D1426'}
                          stroke={isHot ? '#60A5FA' : 'rgba(191,219,254,0.15)'}
                          strokeWidth="1"
                        />
                        <text
                          x={node.x}
                          y={node.y + 3.5}
                          textAnchor="middle"
                          fill={isHot ? '#93C5FD' : 'rgba(243,246,252,0.68)'}
                          fontSize="9.5"
                          fontWeight="600"
                          fontFamily='"Geist Mono", monospace'
                        >
                          {node.name}
                        </text>
                      </g>
                    );
                  })}

                  <circle
                    cx="180"
                    cy="83"
                    r="30"
                    fill="none"
                    stroke="rgba(59,130,246,0.35)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx="180"
                    cy="83"
                    r="22"
                    fill="#080D19"
                    stroke="#3B82F6"
                    strokeWidth="2"
                  />
                  <clipPath id="hubClip">
                    <circle cx="180" cy="83" r="18" />
                  </clipPath>
                  <image
                    href="./coins/jellykit.webp"
                    x="162"
                    y="65"
                    width="36"
                    height="36"
                    clipPath="url(#hubClip)"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </svg>

                <div className="mt-3 border-t border-ink/[0.07] pt-3">
                  <div className="flex items-center justify-between font-mono-tech text-[11.5px]">
                    <span className="text-ink/60">RAID PROGRESS</span>
                    <span className="font-semibold text-gain">
                      {Math.min(raidCount, 150)} / 150 HITS
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-15 gap-1">
                    {Array.from({ length: 15 }).map((_, i) => {
                      const lit = i < Math.round((Math.min(raidCount, 150) / 150) * 15);
                      return (
                        <span
                          key={i}
                          className={`h-2 rounded-[1.5px] transition-colors ${
                            lit ? (i >= 12 ? 'bg-gain' : 'bg-pump') : 'bg-well'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: Twitter / X Engagers — Radar Sweep + Live View Counter Graphic */}
          <div className="flex flex-col justify-between bg-canvas p-5 sm:p-11">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] text-ink/45">
                  02 / TWITTER &amp; X ENGAGERS
                </span>
                <span className="rounded-full bg-gain/12 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-gain">
                  {(views / 1000).toFixed(1)}K VIEWS LIVE
                </span>
              </div>
              <h3 className="font-title-card mt-3 text-[23px] text-ink sm:text-[26px]">
                Twitter / X engagers
              </h3>
              <p className="mt-2 max-w-[430px] text-[14.5px] leading-[1.58] text-ink/60 sm:text-[15.5px]">
                Intercept trending Solana KOL tweets in under a second and flood
                the top replies with human-paced mentions that pull buyers in.
              </p>
            </div>

            <div className="bg-diagonal-hatch mt-7 overflow-hidden rounded-xl border border-ink/[0.1] bg-panel p-3 sm:mt-8 sm:p-4">
              <div className="relative overflow-hidden rounded-lg border border-ink/[0.08] bg-card p-3.5 sm:p-4">
                <div className="relative overflow-hidden rounded-md border border-ink/[0.08] bg-canvas p-3">
                  <div
                    aria-hidden="true"
                    className="animate-scan pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-pump/22 to-transparent"
                  />
                  <div className="relative flex flex-wrap items-center justify-between gap-1 text-[12px]">
                    <span className="font-semibold text-ink">@CookerFlips</span>
                    <span className="font-mono-tech text-[10.5px] text-pump-text">
                      INTERCEPTED · 0.9s
                    </span>
                  </div>
                  <p className="relative mt-1 text-[13px] text-ink/70">
                    “Most bookmarked post on X and dev just claimed and posted CA.
                    ENGAGE.”
                  </p>
                </div>

                <div className="ml-2.5 mt-2.5 space-y-2 border-l-2 border-pump/50 pl-3 sm:ml-4 sm:pl-3.5">
                  <div className="rounded-md border border-pump/35 bg-panel p-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11.5px]">
                      <span className="flex items-center gap-1.5 font-semibold text-pump-text">
                        <img
                          src="./coins/sie.jpg"
                          alt="SIE"
                          className="size-4 rounded-full object-cover"
                        />
                        @sol_momentum
                      </span>
                      <span className="font-mono-tech text-[10.5px] text-amber">
                        #1 Top Reply
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] text-ink/90">
                      “$SIE + $Jellykit squads moving nonstop—15 green candles
                      straight on pump.fun.”
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-md border border-ink/[0.07] bg-canvas/80 px-3 py-2 font-mono-tech text-[11px]">
                    <span className="text-ink/60">
                      +19 organic quote-tweets queued
                    </span>
                    <span className="font-semibold text-gain">
                      {views.toLocaleString()} imp.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3: Hype AI — Interactive Kinetic Typewriter + Halftone Meme Card */}
          <div className="flex flex-col justify-between bg-canvas p-5 sm:p-11">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] text-ink/45">
                  03 / HYPE AI
                </span>
                <span className="rounded-full bg-well px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-ink/70">
                  TAP TABS TO GENERATE
                </span>
              </div>
              <h3 className="font-title-card mt-3 text-[23px] text-ink sm:text-[26px]">
                Hype AI
              </h3>
              <p className="mt-2 max-w-[430px] text-[14.5px] leading-[1.58] text-ink/60 sm:text-[15.5px]">
                Drop your ticker and joke. Hype AI writes punchy CT threads,
                Telegram raid copy, and shareable meme templates in one click.
              </p>
            </div>

            <div className="bg-halftone mt-7 overflow-hidden rounded-xl border border-ink/[0.1] bg-panel p-3 sm:mt-8 sm:p-4">
              <div className="rounded-lg border border-ink/[0.08] bg-card p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.07] pb-3">
                  <div className="flex flex-wrap gap-1">
                    {HYPE_PACKS.map((p, idx) => (
                      <button
                        key={p.tab}
                        type="button"
                        onClick={() => selectHypeTab(idx)}
                        className={`cursor-pointer touch-manipulation rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:py-1 sm:text-[11.5px] ${
                          idx === hypeIdx
                            ? 'bg-pump-btn font-semibold text-pump-ink'
                            : 'text-ink/65 hover:bg-well hover:text-ink'
                        }`}
                      >
                        {p.tab}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => selectHypeTab((hypeIdx + 1) % HYPE_PACKS.length)}
                    className="inline-flex cursor-pointer touch-manipulation items-center gap-1 rounded-full px-2 py-1 font-mono-tech text-[11px] text-ink/55 hover:text-pump-text"
                    title="Regenerate hype copy"
                  >
                    <RefreshCw className="size-3" />
                    Spin
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                  <div className="bg-halftone-mint relative flex flex-col items-center justify-between overflow-hidden rounded-lg border border-ink/[0.1] bg-canvas p-3 text-center sm:col-span-4">
                    <span className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-pump-text">
                      {currentHype.coin}
                    </span>
                    <img
                      src={currentHype.logo}
                      alt={currentHype.coin}
                      className="my-2 size-14 rounded-xl border-2 border-pump/70 object-cover"
                    />
                    <span className="font-display text-[10px] font-extrabold leading-tight tracking-tight text-ink">
                      {currentHype.caption}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between rounded-lg border border-ink/[0.07] bg-canvas p-3.5 sm:col-span-8">
                    <p className="text-[13px] leading-[1.6] text-ink/90">
                      “{currentHype.copy.slice(0, typedLen)}”
                      {typedLen < currentHype.copy.length && (
                        <span className="ml-0.5 inline-block h-3.5 w-1.5 bg-pump align-middle" />
                      )}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-ink/[0.06] pt-2 font-mono-tech text-[10.5px] text-ink/45">
                      <span>Meme-tuned LLM</span>
                      <span className="text-pump-text">Ready to raid →</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 4: Push Past the Curve to ATH — Bespoke Blueprint Breakout + Live Comments */}
          <div className="flex flex-col justify-between bg-canvas p-5 sm:p-11">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] text-ink/45">
                  04 / ATH &amp; THREAD IGNITION
                </span>
                <span className="rounded-full bg-gain/12 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-gain">
                  RAYDIUM BREAKOUT
                </span>
              </div>
              <h3 className="font-title-card mt-3 text-[23px] text-ink sm:text-[26px]">
                Push past the curve to ATH
              </h3>
              <p className="mt-2 max-w-[430px] text-[14.5px] leading-[1.58] text-ink/60 sm:text-[15.5px]">
                Keep your pump.fun comments loud while escalating raid bursts
                automatically at 50%, 75%, and 95% until you blast past ATH.
              </p>
            </div>

            <div className="bg-grid-blueprint mt-7 overflow-hidden rounded-xl border border-ink/[0.1] bg-panel p-3 sm:mt-8 sm:p-4">
              <div className="rounded-lg border border-ink/[0.08] bg-card p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11.5px]">
                  <span className="flex items-center gap-2 text-ink/80">
                    <img
                      src="./coins/warren.webp"
                      alt="Warren"
                      className="size-5 rounded-full object-cover"
                    />
                    ATH Trajectory
                  </span>
                  <span className="font-semibold text-gain">
                    {curveIdx === 0
                      ? '50% · TG RAID'
                      : curveIdx === 1
                        ? '75% · X WAVE'
                        : '100% · NEW ATH'}
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 108"
                  className="mt-2 h-[100px] w-full"
                  role="img"
                  aria-label="Bonding curve breakout toward new ATH"
                >
                  <defs>
                    <linearGradient id="athArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34D399" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <line
                    x1="8"
                    x2="344"
                    y1="22"
                    y2="22"
                    stroke="rgba(240,185,75,0.35)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="12"
                    y="16"
                    fill="#F0B94B"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily='"Geist Mono", monospace'
                  >
                    ATH BREAKOUT ZONE
                  </text>

                  <path
                    d="M 8 92 C 70 88, 110 74, 154 62 C 205 48, 245 38, 282 28 C 308 20, 326 15, 340 12 L 340 96 L 8 96 Z"
                    fill="url(#athArea)"
                  />
                  <path
                    d="M 8 92 C 70 88, 110 74, 154 62 C 205 48, 245 38, 282 28 C 308 20, 326 15, 340 12"
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {[
                    { x: 154, y: 62, label: '50%' },
                    { x: 262, y: 34, label: '75%' },
                    { x: 340, y: 12, label: 'ATH' },
                  ].map((pt, idx) => {
                    const active = idx === curveIdx;
                    return (
                      <g key={pt.label}>
                        {active && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="10"
                            fill="rgba(52,211,153,0.22)"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={active ? 5 : 3.5}
                          fill={idx === 2 ? '#F0B94B' : '#34D399'}
                        />
                        <text
                          x={pt.x}
                          y={pt.y + 16}
                          textAnchor="middle"
                          fill={active ? '#F3F6FC' : 'rgba(243,246,252,0.5)'}
                          fontSize="9.5"
                          fontWeight="600"
                          fontFamily='"Geist Mono", monospace'
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2.5 flex items-center justify-between gap-2.5 rounded-md border border-ink/[0.07] bg-canvas px-3 py-2 text-[12px]">
                  <span className="min-w-0 truncate text-ink/80">
                    <strong className="font-semibold text-ink">
                      {PUMP_COMMENTS[curveIdx + 2].user}:
                    </strong>{' '}
                    “{PUMP_COMMENTS[curveIdx + 2].text}”
                  </span>
                  <span className="shrink-0 font-mono-tech text-[11px] font-semibold text-gain">
                    {PUMP_COMMENTS[curveIdx + 2].profit}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-ink/[0.08] bg-panel px-4 py-4 sm:flex-row sm:items-center sm:px-12">
          <span className="text-[15px] font-semibold text-ink">
            And much more.
          </span>
          <span className="font-mono-tech text-[12px] text-ink/50">
            DexScreener bumps · Whale buy pings · Raid leaderboards · Zero wallet custody
          </span>
        </div>
      </div>
    </section>
  );
}
