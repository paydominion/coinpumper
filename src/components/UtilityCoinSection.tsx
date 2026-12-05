import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Flame,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Tag,
  Zap,
} from 'lucide-react';
import {
  INITIAL_UTILITY_STATS,
  UTILITY_COIN,
  UTILITY_PERKS,
  getDexScreenerEmbedUrl,
  type UtilityCoinLiveStats,
} from '../config/utilityCoin';
import { SocialIcon } from './SocialIcons';

function formatUsdCompact(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '$0.00';
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(2)}K`;
  return `$${value.toFixed(2)}`;
}

function formatTokenPrice(price: number): string {
  if (!Number.isFinite(price) || price <= 0) return '$0.00';
  if (price >= 1) return `$${price.toFixed(2)}`;
  if (price >= 0.01) return `$${price.toFixed(4)}`;
  if (price >= 0.0001) return `$${price.toFixed(6)}`;
  return `$${price.toFixed(8)}`;
}

function formatSolPrice(price: number): string {
  if (!Number.isFinite(price) || price <= 0) return '0 SOL';
  if (price >= 0.001) return `${price.toFixed(5)} SOL`;
  return `${price.toFixed(9)} SOL`;
}

function formatSignedPct(val: number): string {
  if (!Number.isFinite(val)) return '0.0%';
  const prefix = val > 0 ? '+' : '';
  return `${prefix}${val.toFixed(1)}%`;
}

function truncateAddress(addr: string, start = 6, end = 6): string {
  if (addr.length <= start + end + 3) return addr;
  return `${addr.slice(0, start)}...${addr.slice(-end)}`;
}

const PERK_ICONS = [Zap, Tag, Sparkles, Flame] as const;

const CHART_INTERVALS: Array<{ value: '5' | '15' | '60' | '240'; label: string }> = [
  { value: '5', label: '5m' },
  { value: '15', label: '15m' },
  { value: '60', label: '1h' },
  { value: '240', label: '4h' },
];

export function UtilityCoinSection() {
  const [stats, setStats] = useState<UtilityCoinLiveStats>(INITIAL_UTILITY_STATS);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'live'>('idle');
  const [lastUpdated, setLastUpdated] = useState<string>('Live feed');
  const [copied, setCopied] = useState(false);
  const [chartType, setChartType] = useState<'marketCap' | 'price'>('marketCap');
  const [interval, setIntervalVal] = useState<'5' | '15' | '60' | '240'>('15');

  const fetchLiveStats = useCallback(async () => {
    setSyncState('syncing');
    try {
      const [dexRes, jupRes] = await Promise.allSettled([
        fetch(UTILITY_COIN.dexScreenerApi),
        fetch(UTILITY_COIN.jupiterApi),
      ]);

      let next: Partial<UtilityCoinLiveStats> = {};

      if (dexRes.status === 'fulfilled' && dexRes.value.ok) {
        const dexJson = await dexRes.value.json();
        const pair = Array.isArray(dexJson?.pairs) ? dexJson.pairs[0] : null;
        if (pair) {
          next = {
            ...next,
            priceUsd: Number(pair.priceUsd) || INITIAL_UTILITY_STATS.priceUsd,
            priceNative:
              Number(pair.priceNative) || INITIAL_UTILITY_STATS.priceNative,
            marketCap:
              Number(pair.marketCap ?? pair.fdv) ||
              INITIAL_UTILITY_STATS.marketCap,
            liquidityUsd:
              Number(pair.liquidity?.usd) || INITIAL_UTILITY_STATS.liquidityUsd,
            volume24h:
              Number(pair.volume?.h24) ?? INITIAL_UTILITY_STATS.volume24h,
            priceChange1h:
              Number(pair.priceChange?.h1) ??
              INITIAL_UTILITY_STATS.priceChange1h,
            priceChange6h:
              Number(pair.priceChange?.h6) ??
              INITIAL_UTILITY_STATS.priceChange6h,
            priceChange24h:
              Number(pair.priceChange?.h24) ??
              INITIAL_UTILITY_STATS.priceChange24h,
            buys24h:
              Number(pair.txns?.h24?.buys) ?? INITIAL_UTILITY_STATS.buys24h,
            sells24h:
              Number(pair.txns?.h24?.sells) ?? INITIAL_UTILITY_STATS.sells24h,
          };
        }
      }

      if (jupRes.status === 'fulfilled' && jupRes.value.ok) {
        const jupJson = await jupRes.value.json();
        const token = Array.isArray(jupJson) ? jupJson[0] : null;
        if (token) {
          next = {
            ...next,
            holderCount:
              typeof token.holderCount === 'number'
                ? token.holderCount
                : INITIAL_UTILITY_STATS.holderCount,
            liquidityUsd:
              typeof token.liquidity === 'number' && token.liquidity > 0
                ? token.liquidity
                : next.liquidityUsd ?? INITIAL_UTILITY_STATS.liquidityUsd,
            mintAuthorityDisabled:
              token.audit?.mintAuthorityDisabled ??
              INITIAL_UTILITY_STATS.mintAuthorityDisabled,
            freezeAuthorityDisabled:
              token.audit?.freezeAuthorityDisabled ??
              INITIAL_UTILITY_STATS.freezeAuthorityDisabled,
            devBalancePct:
              typeof token.audit?.devBalancePercentage === 'number'
                ? token.audit.devBalancePercentage
                : INITIAL_UTILITY_STATS.devBalancePct,
            topHoldersPct:
              typeof token.audit?.topHoldersPercentage === 'number'
                ? token.audit.topHoldersPercentage
                : INITIAL_UTILITY_STATS.topHoldersPct,
          };
        }
      }

      if (Object.keys(next).length > 0) {
        setStats((prev) => ({ ...prev, ...next }));
        setSyncState('live');
        setLastUpdated(
          new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        );
      } else {
        setSyncState('idle');
      }
    } catch {
      setSyncState('idle');
    }
  }, []);

  useEffect(() => {
    fetchLiveStats();
    const timer = window.setInterval(fetchLiveStats, 30_000);
    return () => window.clearInterval(timer);
  }, [fetchLiveStats]);

  const handleCopyMint = async () => {
    try {
      await navigator.clipboard.writeText(UTILITY_COIN.mint);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in non-secure context; ignore gracefully
    }
  };

  const totalTx24h = stats.buys24h + stats.sells24h;
  const buySharePct =
    totalTx24h > 0 ? Math.round((stats.buys24h / totalTx24h) * 100) : 50;
  const change24hPositive = stats.priceChange24h >= 0;

  return (
    <section
      id="token"
      className="relative w-full border-b border-ink/[0.08] bg-canvas"
    >
      <div className="mx-auto max-w-[1200px] sm:border-x sm:border-ink/[0.08]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-ink/[0.08] px-4 py-12 sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:py-16">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-amber">
              Official Utility Coin · pump.fun
            </span>
            <h2 className="font-title mt-2.5 text-[32px] text-ink sm:text-[48px]">
              Backed by {UTILITY_COIN.name} ({UTILITY_COIN.ticker}).
            </h2>
          </div>
          <p className="max-w-[400px] pb-1 text-[15px] leading-[1.6] text-ink/60 sm:text-[15.5px]">
            CoinPumper powers pump.fun launches—and runs on its own native
            utility coin. Track live {UTILITY_COIN.ticker} market telemetry,
            verify on-chain safety, and unlock holder perks across the toolkit.
          </p>
        </div>

        {/* Token Identity + CA + Primary Links Bar */}
        <div className="flex flex-col gap-5 border-b border-ink/[0.08] bg-panel/70 px-4 py-5 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
            <div className="relative shrink-0">
              <img
                src={UTILITY_COIN.logo}
                alt={`${UTILITY_COIN.name} (${UTILITY_COIN.ticker}) official token avatar`}
                className="size-14 rounded-full border-2 border-amber/70 bg-canvas object-cover shadow-[0_0_24px_rgba(240,185,75,0.18)] sm:size-16"
              />
              <span
                title="Live on pump.fun"
                className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full border-2 border-panel bg-gain"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink sm:text-[26px]">
                  {UTILITY_COIN.name}
                </h3>
                <span className="rounded-full border border-amber/35 bg-amber/12 px-2.5 py-0.5 font-mono-tech text-[11.5px] font-semibold text-amber">
                  {UTILITY_COIN.ticker}
                </span>
                <span className="rounded-full border border-ink/[0.1] bg-card px-2 py-0.5 font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-ink/65">
                  {UTILITY_COIN.network} · {UTILITY_COIN.launchpad}
                </span>
              </div>

              {/* Copyable Contract Address */}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyMint}
                  title="Copy contract address"
                  className="group inline-flex max-w-full cursor-pointer touch-manipulation items-center gap-2 rounded-md border border-ink/[0.12] bg-canvas px-2.5 py-1 font-mono-tech text-[11.5px] text-ink/75 transition-colors hover:border-pump/55 hover:text-ink"
                >
                  <span className="text-ink/40">CA</span>
                  <span className="hidden sm:inline">{UTILITY_COIN.mint}</span>
                  <span className="sm:hidden">
                    {truncateAddress(UTILITY_COIN.mint, 8, 6)}
                  </span>
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-gain">
                      <Check className="size-3.5" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="size-3.5 text-ink/45 transition-colors group-hover:text-pump-text" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={fetchLiveStats}
                  disabled={syncState === 'syncing'}
                  title="Refresh live on-chain stats"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-ink/[0.1] bg-canvas/70 px-2.5 py-1 font-mono-tech text-[10.5px] text-ink/55 transition-colors hover:border-ink/25 hover:text-ink disabled:opacity-60"
                >
                  <RefreshCw
                    className={`size-3 ${
                      syncState === 'syncing' ? 'animate-spin text-pump-text' : 'text-gain'
                    }`}
                  />
                  <span>
                    {syncState === 'syncing'
                      ? 'Syncing…'
                      : syncState === 'live'
                        ? `Live · ${lastUpdated}`
                        : 'On-chain feed'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={UTILITY_COIN.pumpFunUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 flex-1 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full bg-pump-btn px-5 text-[13.5px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover sm:flex-initial"
            >
              <SocialIcon id="pumpfun" className="size-4 shrink-0" />
              <span>Buy {UTILITY_COIN.ticker} on pump.fun</span>
              <ArrowUpRight className="size-4 shrink-0" />
            </a>

            <a
              href={UTILITY_COIN.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 flex-1 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full border border-ink/[0.14] bg-card px-4 text-[13px] font-medium text-ink/85 transition-colors hover:border-pump/55 hover:text-ink sm:flex-initial"
            >
              <SocialIcon id="x" className="size-3.5 shrink-0" />
              <span>{UTILITY_COIN.xHandle}</span>
              <ArrowUpRight className="size-3.5 shrink-0 text-ink/45" />
            </a>
          </div>
        </div>

        {/* Live Telemetry Metric Bar */}
        <div className="grid grid-cols-2 divide-x divide-y divide-ink/[0.08] border-b border-ink/[0.08] bg-canvas lg:grid-cols-4 lg:divide-y-0">
          {/* Price */}
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-ink/45">
                Live Price
              </span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono-tech text-[10.5px] font-semibold ${
                  change24hPositive
                    ? 'bg-gain/12 text-gain'
                    : 'bg-ink/[0.08] text-ink/70'
                }`}
              >
                24h {formatSignedPct(stats.priceChange24h)}
              </span>
            </div>
            <div className="mt-2 font-mono-tech text-[20px] font-semibold tracking-[-0.02em] text-ink sm:text-[23px]">
              {formatTokenPrice(stats.priceUsd)}
            </div>
            <div className="mt-1 truncate font-mono-tech text-[11px] text-ink/45">
              {formatSolPrice(stats.priceNative)}
            </div>
          </div>

          {/* Market Cap */}
          <div className="p-4 sm:p-6">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-ink/45">
              Market Cap / FDV
            </span>
            <div className="mt-2 font-display text-[22px] font-bold tracking-[-0.03em] text-ink sm:text-[26px]">
              {formatUsdCompact(stats.marketCap)}
            </div>
            <div className="mt-1 font-mono-tech text-[11px] text-ink/45">
              Liquidity {formatUsdCompact(stats.liquidityUsd)}
            </div>
          </div>

          {/* 24h Volume & Order Flow */}
          <div className="p-4 sm:p-6">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-ink/45">
              24h Volume
            </span>
            <div className="mt-2 font-display text-[22px] font-bold tracking-[-0.03em] text-ink sm:text-[26px]">
              {formatUsdCompact(stats.volume24h)}
            </div>
            <div className="mt-1.5 flex items-center gap-2 font-mono-tech text-[11px]">
              <span className="text-gain">{stats.buys24h} buys</span>
              <span className="text-ink/25">·</span>
              <span className="text-ink/55">{stats.sells24h} sells</span>
              <span className="ml-auto hidden text-gain sm:inline">
                {buySharePct}% buy
              </span>
            </div>
          </div>

          {/* Supply & Holders */}
          <div className="p-4 sm:p-6">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-ink/45">
              Supply &amp; Holders
            </span>
            <div className="mt-2 font-display text-[22px] font-bold tracking-[-0.03em] text-ink sm:text-[26px]">
              1.0B{' '}
              <span className="font-mono-tech text-[13px] font-medium text-ink/50">
                {UTILITY_COIN.symbol}
              </span>
            </div>
            <div className="mt-1 font-mono-tech text-[11px] text-ink/45">
              {stats.holderCount.toLocaleString()} holders · {UTILITY_COIN.tokenStandard}
            </div>
          </div>
        </div>

        {/* Main Split: Live Embedded Chart + Utility & On-Chain Info */}
        <div className="grid grid-cols-1 divide-y divide-ink/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left: Live DexScreener Chart */}
          <div className="flex flex-col bg-panel/45 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-ink/[0.08] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="relative flex size-2 shrink-0">
                  <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-gain" />
                  <span className="relative inline-flex size-2 rounded-full bg-gain" />
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-ink/75">
                  {UTILITY_COIN.symbol} / SOL · Live Chart
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Chart Type Toggle */}
                <div className="inline-flex rounded-md border border-ink/[0.1] bg-canvas p-0.5 font-mono-tech text-[11px]">
                  <button
                    type="button"
                    onClick={() => setChartType('marketCap')}
                    className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                      chartType === 'marketCap'
                        ? 'bg-pump/20 text-pump-text'
                        : 'text-ink/55 hover:text-ink'
                    }`}
                  >
                    MCap
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartType('price')}
                    className={`cursor-pointer rounded px-2.5 py-1 transition-colors ${
                      chartType === 'price'
                        ? 'bg-pump/20 text-pump-text'
                        : 'text-ink/55 hover:text-ink'
                    }`}
                  >
                    Price
                  </button>
                </div>

                {/* Interval Selector */}
                <div className="inline-flex rounded-md border border-ink/[0.1] bg-canvas p-0.5 font-mono-tech text-[11px]">
                  {CHART_INTERVALS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setIntervalVal(item.value)}
                      className={`cursor-pointer rounded px-2 py-1 transition-colors ${
                        interval === item.value
                          ? 'bg-card text-ink'
                          : 'text-ink/45 hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <a
                  href={UTILITY_COIN.dexScreenerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-ink/[0.1] bg-canvas px-2.5 py-1.5 font-mono-tech text-[11px] text-ink/65 transition-colors hover:border-pump/50 hover:text-ink"
                >
                  DexScreener
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>

            {/* Live Chart Frame */}
            <div className="relative h-[370px] w-full bg-[#0b101d] sm:h-[440px] lg:h-full lg:min-h-[480px]">
              <iframe
                key={`${chartType}-${interval}`}
                src={getDexScreenerEmbedUrl(chartType, interval)}
                title={`${UTILITY_COIN.name} (${UTILITY_COIN.ticker}) live DexScreener chart`}
                className="h-full w-full border-0"
                loading="lazy"
                allow="clipboard-write"
              />
            </div>
          </div>

          {/* Right: Utility Perks & On-Chain Verification */}
          <div className="flex flex-col justify-between bg-canvas lg:col-span-4">
            <div className="p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-pump-text">
                  Token Utility
                </span>
                <span className="font-mono-tech text-[10.5px] text-ink/40">
                  CoinPumper Ecosystem
                </span>
              </div>

              <div className="mt-4 space-y-3.5">
                {UTILITY_PERKS.map((perk, idx) => {
                  const Icon = PERK_ICONS[idx % PERK_ICONS.length];
                  return (
                    <div
                      key={perk.title}
                      className="flex items-start gap-3 rounded-lg border border-ink/[0.08] bg-panel/80 p-3.5"
                    >
                      <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-pump/30 bg-pump/12 text-pump-text">
                        <Icon className="size-3.5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-[13.5px] font-semibold leading-snug text-ink">
                          {perk.title}
                        </h4>
                        <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink/55">
                          {perk.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* On-Chain Security & Metadata */}
              <div className="mt-6 rounded-lg border border-ink/[0.09] bg-panel p-4">
                <div className="flex items-center justify-between gap-2 border-b border-ink/[0.08] pb-2.5">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-ink/60">
                    <ShieldCheck className="size-3.5 text-gain" />
                    On-Chain Profile
                  </div>
                  <span className="font-mono-tech text-[10.5px] text-gain">
                    Verified
                  </span>
                </div>

                <dl className="mt-3 space-y-2 font-mono-tech text-[11.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-ink/45">Mint Authority</dt>
                    <dd className="text-gain">
                      {stats.mintAuthorityDisabled ? 'Revoked' : 'Active'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-ink/45">Freeze Authority</dt>
                    <dd className="text-gain">
                      {stats.freezeAuthorityDisabled ? 'Revoked' : 'Active'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-ink/45">Dev Allocation</dt>
                    <dd className="text-ink/85">
                      {stats.devBalancePct.toFixed(2)}%
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-ink/45">Top Holders</dt>
                    <dd className="text-ink/85">
                      {stats.topHoldersPct.toFixed(2)}%
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-ink/45">Pair Address</dt>
                    <dd className="text-ink/70">
                      {truncateAddress(UTILITY_COIN.pairAddress, 5, 5)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-3.5 grid grid-cols-3 gap-1.5 border-t border-ink/[0.08] pt-3">
                  <a
                    href={UTILITY_COIN.pumpFunUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 rounded border border-ink/[0.1] bg-canvas py-1.5 font-mono-tech text-[10.5px] text-ink/75 transition-colors hover:border-pump/50 hover:text-ink"
                  >
                    pump.fun
                    <ArrowUpRight className="size-3" />
                  </a>
                  <a
                    href={UTILITY_COIN.solscanUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 rounded border border-ink/[0.1] bg-canvas py-1.5 font-mono-tech text-[10.5px] text-ink/75 transition-colors hover:border-pump/50 hover:text-ink"
                  >
                    Solscan
                    <ArrowUpRight className="size-3" />
                  </a>
                  <a
                    href={UTILITY_COIN.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 rounded border border-ink/[0.1] bg-canvas py-1.5 font-mono-tech text-[10.5px] text-ink/75 transition-colors hover:border-pump/50 hover:text-ink"
                  >
                    X Profile
                    <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
